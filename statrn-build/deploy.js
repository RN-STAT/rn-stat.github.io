// Netlify digest deploy: send file hashes, then upload only the files Netlify asks for.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const SITE = process.argv[3];
const ROOT = process.argv[2];
const FNDIR = process.argv[4] ? path.resolve(process.argv[4]) : null;
const { execFileSync } = require('child_process'), os = require('os');
const API = 'https://api.netlify.com/api/v1';
const H = { Authorization: 'Bearer proxy-injected' };
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

/* Functions that send files: streamed so responses can exceed the 6 MB buffered limit (order, order2, ...). */
const STREAM = (n) => /^order\d*$/.test(n) || n === 'dltest';
/* Netlify allows 50 MB per function zip: refuse anything over 45 MB. */
const MAX_ZIP = 45e6;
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
  // Functions: one zip each, with the shared helper and product data. The paid PDFs are split over
  // order, order2, order3 (products.json "fn", default "order"): each runs order.js as <name>.js,
  // knows its own name from _fn.json and holds only its own PDFs; order redirects to the others.
  const functions = {}, fnZip = {};
  if (FNDIR) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fn-'));
    process.on('exit', () => fs.rmSync(tmp, { recursive: true, force: true }));   // also when a check below fails
    const PROD = JSON.parse(fs.readFileSync(path.join(FNDIR, 'products.json'), 'utf8')).products, fnOf = (p) => p.fn || 'order';
    const ORDER = fs.existsSync(path.join(FNDIR, 'order.js')) ? [...new Set(['order', ...Object.values(PROD).filter((p) => p.file).map(fnOf)])] : [];
    for (const n of ORDER) if (!/^order\d*$/.test(n)) throw new Error('products.json: bad "fn" ' + n);
    for (const name of ['checkout', 'dltest', 'emailcheck', 'room', 'vcode'].filter((n) => fs.existsSync(path.join(FNDIR, n + '.js'))).concat(ORDER)) {
      const src = ORDER.includes(name) ? 'order' : name;
      const dir = path.join(tmp, name); fs.mkdirSync(dir);
      fs.copyFileSync(path.join(FNDIR, src + '.js'), path.join(dir, name + '.js'));
      for (const f of ['_stripe.js', 'products.json']) fs.copyFileSync(path.join(FNDIR, f), path.join(dir, f));
      if (src === 'order') {
        fs.writeFileSync(path.join(dir, '_fn.json'), JSON.stringify({ name }) + '\n');
        fs.mkdirSync(path.join(dir, 'private'));
        for (const p of Object.values(PROD)) {
          if (!p.file || fnOf(p) !== name) continue;
          const s = path.join(FNDIR, 'private', p.file);
          if (!fs.existsSync(s)) throw new Error('missing PDF ' + s);
          fs.copyFileSync(s, path.join(dir, 'private', p.file));
        }
      }
      if (name === 'vcode' && fs.existsSync(path.join(FNDIR, 'vcode-hls'))) fs.cpSync(path.join(FNDIR, 'vcode-hls'), path.join(dir, 'vcode-hls'), { recursive: true });   // encrypted video keys: private, function only
      if (name === 'vcode' && fs.existsSync(path.join(FNDIR, 'vcode-lib'))) fs.cpSync(path.join(FNDIR, 'vcode-lib'), path.join(dir, 'lib'), { recursive: true });   // private trial drafts only
      const zip = path.join(tmp, name + '.zip');
      execFileSync('zip', ['-qrX', zip, '.'], { cwd: dir });
      fnZip[name] = fs.readFileSync(zip);
      functions[name] = crypto.createHash('sha256').update(fnZip[name]).digest('hex');
      if (fnZip[name].length > MAX_ZIP) throw new Error('function ' + name + ' zip is ' + (fnZip[name].length / 1e6).toFixed(1) + ' MB, over the 45 MB limit: move a PDF to another order function ("fn" in products.json). Nothing deployed.');
    }
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log('functions', Object.keys(functions).map((n) => n + ' ' + (fnZip[n].length / 1e6).toFixed(1) + 'MB').join(', '));
  }
  const dep = await api('POST', `/sites/${SITE}/deploys`, JSON.stringify(Object.assign({ files, functions, async: false }, process.env.DRAFT === '1' ? Object.assign({ draft: true }, process.env.BRANCH ? { branch: process.env.BRANCH } : {}) : {})), { 'Content-Type': 'application/json' });
  for (const name of Object.keys(functions)) {
    if ((dep.required_functions || []).includes(functions[name])) {
      if (fnZip[name].length > MAX_ZIP) throw new Error('refusing to upload ' + name + ': over 45 MB');
      await api('PUT', `/deploys/${dep.id}/functions/${name}?runtime=js${STREAM(name) ? '&invocation_mode=stream' : ''}`, fnZip[name], { 'Content-Type': 'application/octet-stream' });
      console.log('uploaded function', name);
    }
  }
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
})().catch((e) => { console.error('FAILED', e.message, e.cause && (e.cause.code || e.cause.message)); process.exit(1); });
