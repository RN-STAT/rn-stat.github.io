// Netlify digest deploy: send file hashes, then upload only the files Netlify asks for.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const SITE = process.argv[3];
const ROOT = process.argv[2];
const API = 'https://api.netlify.com/api/v1';
const H = { Authorization: 'Bearer proxy-injected' };
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

async function api(method, url, body, headers = {}) {
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(API + url, { method, headers: { ...H, ...headers }, body });
      if (r.status === 429 || r.status >= 500) throw new Error('HTTP ' + r.status);
      const t = await r.text();
      if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status + ' ' + t.slice(0, 300)), { fatal: true });
      return t ? JSON.parse(t) : {};
    } catch (e) {
      if (e.fatal || i === 4) throw e;
      await new Promise((r) => setTimeout(r, 2000 * (i + 1)));
    }
  }
}

(async () => {
  const files = {}, byHash = {};
  for (const f of walk(ROOT)) {
    const rel = '/' + path.relative(ROOT, f).split(path.sep).join('/');
    const sha = crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex');
    files[rel] = sha; (byHash[sha] = byHash[sha] || []).push(rel);
  }
  console.log('files', Object.keys(files).length);
  const dep = await api('POST', `/sites/${SITE}/deploys`, JSON.stringify({ files, async: false }), { 'Content-Type': 'application/json' });
  console.log('deploy', dep.id, 'state', dep.state, 'required', (dep.required || []).length);
  const todo = (dep.required || []).map((h) => byHash[h][0]);
  let done = 0;
  const worker = async () => {
    while (todo.length) {
      const rel = todo.shift();
      const buf = fs.readFileSync(path.join(ROOT, rel));
      await api('PUT', `/deploys/${dep.id}/files${rel.split('/').map(encodeURIComponent).join('/')}`, buf, { 'Content-Type': 'application/octet-stream' });
      if (++done % 50 === 0) console.log('uploaded', done);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log('uploaded', done);
  for (let i = 0; i < 60; i++) {
    const d = await api('GET', `/deploys/${dep.id}`);
    if (d.state === 'ready' || d.state === 'error') { console.log('final', d.state, d.error_message || '', d.ssl_url || d.url); break; }
    await new Promise((r) => setTimeout(r, 5000));
  }
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
