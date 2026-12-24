// Local test server: static site + Netlify functions, with a fake Stripe API.
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const [SITE, FN, PORT] = [process.argv[2], process.argv[3], +process.argv[4]];
process.env.STRIPE_SECRET_KEY = 'sk_test_fake';
if (!process.env.NO_PK) process.env.STRIPE_PUBLISHABLE_KEY = 'pk_test_fake';
process.env.URL = 'http://localhost:' + PORT;

// fake Stripe: prices exist for ap1, ap2, apcards, b-aplab, and also 'disease' (no PDF -> must stay off)
const PRICES = { ap1: 1200, ap2: 1200, disease: 2200 };          // found by lookup key
const PRODS = { apcards: 1400, 'b-aplab': 3900, apwork: 1400 };   // only as Stripe products statrn_<id> (like the sync script made)
const sessions = {};
const realFetch = global.fetch;
global.fetch = async (u, o = {}) => {
  if (!String(u).startsWith('https://api.stripe.com/')) return realFetch(u, o);
  const p = new URL(u); const body = new URLSearchParams(o.body ? String(o.body) : '');
  const res = (s, d) => new Response(JSON.stringify(d), { status: s });
  if (p.pathname === '/v1/prices' && p.searchParams.get('product')) {
    const id = p.searchParams.get('product').replace('statrn_', '');
    return res(200, { data: PRODS[id] ? [{ id: 'price_p_' + id, currency: 'usd', unit_amount: PRODS[id], product: 'statrn_' + id }] : [] });
  }
  let pm;
  if ((pm = /^\/v1\/products\/statrn_(.+)$/.exec(p.pathname))) {
    const id = pm[1]; return PRODS[id] ? res(200, { id: 'statrn_' + id, name: 'statrn_' + id, active: true, default_price: 'price_p_' + id }) : res(404, { error: { message: 'No such product' } });
  }
  if (p.pathname === '/v1/products/search') return res(200, { data: [] });
  if (p.pathname === '/v1/prices') {
    const keys = [...p.searchParams].filter(([k]) => k.startsWith('lookup_keys')).map(([, v]) => v);
    return res(200, { data: keys.filter((k) => PRICES[k]).map((k) => ({ id: 'price_' + k, lookup_key: k, unit_amount: PRICES[k] })) });
  }
  if (p.pathname === '/v1/checkout/sessions' && o.method === 'POST') {
    const id = 'cs_test_' + Math.random().toString(36).slice(2);
    const items = [...body].filter(([k]) => /line_items\[\d+\]\[price\]/.test(k)).map(([, v]) => v);
    sessions[id] = { id, items, metadata: { ids: body.get('metadata[ids]') || '' }, created: Math.floor(Date.now() / 1000), payment_status: 'paid', customer_details: { email: process.env.FAKE_BUYER || 'buyer@example.test' }, success_url: body.get('success_url') };
    if (body.get('ui_mode') === 'embedded') { sessions[id].embedded = true; return res(200, { id, client_secret: id + '_secret_fake' }); }
    return res(200, { id, url: 'http://localhost:' + PORT + '/__fake_stripe/' + id });
  }
  let m;
  if ((m = /^\/v1\/checkout\/sessions\/([^/]+)\/line_items$/.exec(p.pathname))) {
    const s = sessions[m[1]]; if (!s) return res(404, { error: { message: 'No such session' } });
    return res(200, { data: s.items.map((pid) => pid.startsWith('price_p_') ? { price: { id: pid, lookup_key: null, product: { id: 'statrn_' + pid.slice(8), name: 'statrn_' + pid.slice(8) } } } : { price: { id: pid, lookup_key: pid.replace('price_', '') } }) });
  }
  if ((m = /^\/v1\/checkout\/sessions\/([^/]+)$/.exec(p.pathname))) {
    const s = sessions[m[1]]; return s ? res(200, s) : res(404, { error: { message: 'No such session' } });
  }
  return res(404, { error: { message: 'unmocked ' + p.pathname } });
};
const fns = { checkout: require(path.join(FN, 'checkout.js')), order: require(path.join(FN, 'order.js')) };
fns.order2 = fns.order3 = fns.order;   // deployed, the PDFs are split over order, order2, order3; locally order holds them all
if (fs.existsSync(path.join(FN, 'vcode.js'))) fns.vcode = require(path.join(FN, 'vcode.js')); // needs VCODE_FILE_STORE=<dir>

/* The site's _headers rules (like Netlify applies them), so local tests see the same security headers. */
const RULES = [];
if (fs.existsSync(path.join(SITE, '_headers'))) {
  let cur = null;
  for (const line of fs.readFileSync(path.join(SITE, '_headers'), 'utf8').split('\n')) {
    if (/^\//.test(line)) { cur = { pat: line.trim(), h: {} }; RULES.push(cur); }
    else if (cur && /^\s+[\w-]+:/.test(line)) { const i = line.indexOf(':'); cur.h[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  }
}
const headersFor = (p) => Object.assign({}, ...RULES.filter((r) => r.pat.endsWith('/*') ? p.startsWith(r.pat.slice(0, -1)) : p === r.pat).map((r) => r.h));
http.createServer(async (req, res) => {
  const u = url.parse(req.url, true);
  if (u.pathname.startsWith('/__fake_stripe/')) {           // "pay" then return like Stripe does
    const id = u.pathname.split('/').pop();
    res.writeHead(302, { Location: sessions[id].success_url.replace('{CHECKOUT_SESSION_ID}', id) }); return res.end();
  }
  const m = /^\/\.netlify\/functions\/(\w+)$/.exec(u.pathname);
  if (m && fns[m[1]]) {
    let body = ''; for await (const c of req) body += c;
    const r = await fns[m[1]].handler({ httpMethod: req.method, body, headers: req.headers, queryStringParameters: u.query });
    res.writeHead(r.statusCode, r.headers); return res.end(r.isBase64Encoded ? Buffer.from(r.body, 'base64') : r.body);
  }
  for (const [k, v] of Object.entries(headersFor(u.pathname))) res.setHeader(k, v);
  let f = path.join(SITE, decodeURIComponent(u.pathname));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end('nf'); }
  const ext = path.extname(f), type = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4' }[ext] || 'application/octet-stream';
  const size = fs.statSync(f).size, rg = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (rg) {                                                   // byte ranges, as a CDN serves video
    const a = rg[1] ? +rg[1] : size - +rg[2], b = rg[1] && rg[2] ? Math.min(+rg[2], size - 1) : size - 1;
    res.writeHead(206, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes ' + a + '-' + b + '/' + size, 'Content-Length': b - a + 1 });
    return fs.createReadStream(f, { start: a, end: b }).pipe(res);
  }
  res.writeHead(200, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': size });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log('up', PORT));
