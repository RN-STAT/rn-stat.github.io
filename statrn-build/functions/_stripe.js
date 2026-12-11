/* Shared helpers for the STAT-RN shop functions. No npm packages: plain fetch to the Stripe API. */
const data = require('./products.json');

const API = 'https://api.stripe.com/v1';

function flat(obj, prefix, out) {
  out = out || [];
  for (const k of Object.keys(obj)) {
    const v = obj[k], key = prefix ? prefix + '[' + k + ']' : k;
    if (v === undefined || v === null) continue;
    if (typeof v === 'object') flat(v, key, out);
    else out.push([key, String(v)]);
  }
  return out;
}

async function stripe(method, path, params) {
  const body = new URLSearchParams(flat(params || {}));
  const url = API + path + (method === 'GET' && params ? '?' + body : '');
  const r = await fetch(url, {
    method,
    headers: { Authorization: 'Bearer ' + KEY(), 'Content-Type': 'application/x-www-form-urlencoded' },
    body: method === 'GET' ? undefined : body
  });
  const d = await r.json();
  if (!r.ok) { const e = new Error((d.error && d.error.message) || 'Stripe error ' + r.status); e.status = r.status; throw e; }
  return d;
}

const KEY = () => (process.env.STRIPE_SECRET_KEY || process.env.STATRN || '').trim().replace(/^["']|["']$/g, '');
const configured = () => /^(sk|rk)_(test|live)_/.test(KEY());
/* Safe to log: the key's type and length, never the key. */
const keyInfo = () => { const k = KEY(); return k ? 'starts "' + k.slice(0, 3) + '", ' + k.length + ' characters' : 'not set'; };

/* Scheduled launches and sales (dates in the catalog, ISO with time zone). The server's clock decides. */
const now = () => Date.now();
const released = (o) => !o || !o.available || now() >= Date.parse(o.available);
const saleOf = (id) => { const o = data.products[id] || data.bundles[id]; const s = o && o.sale; return s && s.price && now() >= Date.parse(s.start) && now() < Date.parse(s.end) ? s : null; }; // a sale with its own price; code-only sales (Stripe promo codes) leave the price alone
/* A product is sellable when its PDF is deployed and its launch date has come; a bundle when all its products are. */
function sellable(id) {
  const p = data.products[id];
  if (p) return !!p.file && released(p);
  const b = data.bundles[id];
  return !!b && released(b) && b.items.every((i) => data.products[i] && data.products[i].file && released(data.products[i]));
}
const allIds = () => Object.keys(data.products).concat(Object.keys(data.bundles));
const nameOf = (id) => (data.products[id] || data.bundles[id] || {}).name || id;
const priceOf = (id) => { const s = saleOf(id); return s ? s.price : (data.products[id] || data.bundles[id] || {}).price; };
/* Stripe lookup key: the id, or id + '__sale' while a sale runs (its own Stripe price). */
const lookupOf = (id) => saleOf(id) ? id + '__sale' : id;

/* id -> active one-time USD Stripe price for that product. Looked up by the price's lookup key (= id),
   else by a Stripe product whose ID or name is "statrn_<id>" (the products the sync script made). */
async function pricesFor(ids) {
  const out = {};
  const usdPrice = async (prod, id) => {
    const pr = await stripe('GET', '/prices', { product: prod.id, active: 'true', type: 'one_time', limit: '10' });
    const usd = pr.data.filter((p) => p.currency === 'usd');
    return usd.find((p) => p.id === prod.default_price) || usd[0] || null;
  };
  for (let i = 0; i < ids.length; i += 10) {
    const chunk = ids.slice(i, i + 10);
    const q = { active: 'true', limit: '100', type: 'one_time' };
    chunk.forEach((id, n) => { q['lookup_keys[' + n + ']'] = lookupOf(id); });
    const d = await stripe('GET', '/prices', q);
    for (const p of d.data) { const id = chunk.find((x) => lookupOf(x) === p.lookup_key); if (id) out[id] = p; }
  }
  for (const id of ids.filter((x) => !out[x] && !saleOf(x))) {
    let prod = null;
    try { prod = await stripe('GET', '/products/statrn_' + id); } catch (e) { if (e.status !== 404) throw e; }
    if (!prod || !prod.active) {
      const r = await stripe('GET', '/products/search', { query: "active:'true' AND name:'statrn_" + id + "'", limit: '1' });
      prod = r.data[0] || null;
    }
    if (prod) { const p = await usdPrice(prod, id); if (p) out[id] = p; continue; }
    // A product made by hand in Stripe with the store's exact name, e.g. "A&P I Lab Booklet".
    // Used only when its price matches the store price, so nobody is charged a different amount.
    const name = nameOf(id), want = Math.round(Number(priceOf(id)) * 100);
    if (!name || !want) continue;
    const r = await stripe('GET', '/products/search', { query: "active:'true' AND name:'" + name.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'", limit: '10' });
    const norm = (x) => String(x || '').trim().toLowerCase();
    for (const pd of r.data.filter((x) => norm(x.name) === norm(name))) {
      const p = await usdPrice(pd, id);
      if (p && p.unit_amount === want) { out[id] = p; break; }
      if (p) console.log('price mismatch for ' + id + ': Stripe ' + p.unit_amount + ' cents, store ' + want + ' cents');
    }
  }
  return out;
}
/* products a set of paid ids gives access to (bundles expanded) */
function entitled(ids) {
  const set = new Set();
  for (const id of ids) {
    if (data.products[id]) set.add(id);
    else if (data.bundles[id]) data.bundles[id].items.forEach((i) => set.add(i));
  }
  return [...set].filter((id) => data.products[id] && data.products[id].file);
}

const json = (status, obj, headers) => ({
  statusCode: status,
  headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, headers || {}),
  body: JSON.stringify(obj)
});

const siteUrl = () => (process.env.URL || 'https://statrneducation.com').replace(/\/$/, '');

module.exports = { data, stripe, configured, keyInfo, sellable, allIds, nameOf, priceOf, pricesFor, entitled, json, siteUrl };
