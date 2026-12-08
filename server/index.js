// RN-STAT server: serves the site, renders the drug guide and care plans
// from SQLite, and exposes a JSON API with password-protected editing.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { timingSafeEqual, createHash } from 'node:crypto';
import path from 'node:path';
import { TYPES, all, one, save, remove, clean } from './db.js';
import { drugsIndex, drugPage, plansIndex, planPage } from './render.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
if (!ADMIN_PASSWORD) console.warn('ADMIN_PASSWORD is not set: editing through the API is turned off.');

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };
const BLOCKED = /^\/(server|data|scripts|node_modules)(\/|$)|\/\.|^\/(package(-lock)?\.json|render\.yaml)$/;

const send = (res, code, body, type = 'text/html; charset=utf-8', extra = {}) => {
  res.writeHead(code, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', ...extra });
  res.end(body);
};
const json = (res, code, obj) => send(res, code, JSON.stringify(obj), 'application/json', { 'Cache-Control': 'no-store' });

const hash = s => createHash('sha256').update(String(s)).digest();
const authed = req => {
  if (!ADMIN_PASSWORD) return false;
  const m = /^Bearer (.+)$/.exec(req.headers.authorization || '');
  return !!m && timingSafeEqual(hash(m[1]), hash(ADMIN_PASSWORD));
};

// Slow down password guessing: at most 10 failed attempts per IP per 15 minutes.
const fails = new Map();
const limited = ip => { const f = fails.get(ip); return f && f.n >= 10 && Date.now() - f.t < 15 * 60e3; };
const failed = ip => { const f = fails.get(ip); fails.set(ip, f && Date.now() - f.t < 15 * 60e3 ? { n: f.n + 1, t: f.t } : { n: 1, t: Date.now() }); };

const readBody = req => new Promise((ok, bad) => {
  let s = '';
  req.on('data', c => { s += c; if (s.length > 200_000) { bad(Object.assign(new Error('Body too large'), { status: 413 })); req.destroy(); } });
  req.on('end', () => { try { ok(JSON.parse(s || '{}')); } catch { bad(Object.assign(new Error('Invalid JSON'), { status: 400 })); } });
});

async function api(req, res, parts) {
  // parts: ['api', type(.json)?, slug(.json)?]
  const type = parts[1]?.replace(/\.json$/, '');
  if (parts[1] === 'login' && req.method === 'POST') {
    const ip = req.socket.remoteAddress;
    if (limited(ip)) return json(res, 429, { error: 'Too many attempts. Try again in 15 minutes.' });
    if (!authed(req)) { failed(ip); return json(res, 401, { error: ADMIN_PASSWORD ? 'Wrong password.' : 'Editing is turned off: set ADMIN_PASSWORD on the server.' }); }
    return json(res, 200, { ok: true });
  }
  if (!TYPES[type]) return json(res, 404, { error: 'Not found' });
  const slug = parts[2]?.replace(/\.json$/, '');

  if (req.method === 'GET') {
    if (!slug) return json(res, 200, all(type));
    const item = one(type, slug);
    return item ? json(res, 200, item) : json(res, 404, { error: 'Not found' });
  }
  if (!['POST', 'PUT', 'DELETE'].includes(req.method)) return json(res, 405, { error: 'Method not allowed' });
  const ip = req.socket.remoteAddress;
  if (limited(ip)) return json(res, 429, { error: 'Too many attempts. Try again in 15 minutes.' });
  if (!authed(req)) { failed(ip); return json(res, 401, { error: 'Sign in required.' }); }

  if (req.method === 'DELETE') return remove(type, slug) ? json(res, 200, { ok: true }) : json(res, 404, { error: 'Not found' });
  const item = clean(type, await readBody(req));
  if (req.method === 'POST' && one(type, item.slug)) return json(res, 409, { error: `"${item.slug}" already exists.` });
  if (req.method === 'PUT') {
    if (!slug || !one(type, slug)) return json(res, 404, { error: 'Not found' });
    if (item.slug !== slug) {
      if (one(type, item.slug)) return json(res, 409, { error: `"${item.slug}" already exists.` });
      remove(type, slug);
    }
  }
  return json(res, req.method === 'POST' ? 201 : 200, save(type, item));
}

async function serveStatic(res, urlPath) {
  if (BLOCKED.test(urlPath)) return send(res, 404, 'Not found', 'text/plain');
  let file = path.join(ROOT, path.normalize(urlPath).replace(/^(\.\.[/\\])+/, ''));
  if (!file.startsWith(ROOT)) return send(res, 403, 'Forbidden', 'text/plain');
  try {
    let s = await stat(file);
    if (s.isDirectory()) {
      if (!urlPath.endsWith('/')) return send(res, 301, '', 'text/plain', { Location: urlPath + '/' });
      file = path.join(file, 'index.html'); s = await stat(file);
    }
    send(res, 200, await readFile(file), MIME[path.extname(file)] || 'application/octet-stream');
  } catch { send(res, 404, 'Not found', 'text/plain'); }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const p = decodeURIComponent(url.pathname);
    const parts = p.split('/').filter(Boolean);
    if (parts[0] === 'api') return await api(req, res, parts);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed', 'text/plain');

    // Rendered pages (always live from the database)
    if (parts[0] === 'drugs' || parts[0] === 'care-plans') {
      if (!p.endsWith('/')) return send(res, 301, '', 'text/plain', { Location: p + '/' });
      const type = parts[0];
      if (parts.length === 1) return send(res, 200, type === 'drugs' ? drugsIndex(all(type)) : plansIndex(all(type)));
      if (parts.length === 2) {
        const item = one(type, parts[1]);
        if (item) return send(res, 200, type === 'drugs' ? drugPage(item) : planPage(item));
      }
      return send(res, 404, 'Not found', 'text/plain');
    }
    return await serveStatic(res, p);
  } catch (e) {
    if (!e.status) console.error(e);
    json(res, e.status || 500, { error: e.status ? e.message : 'Server error' });
  }
});

server.listen(PORT, () => console.log(`RN-STAT running at http://localhost:${PORT}`));
