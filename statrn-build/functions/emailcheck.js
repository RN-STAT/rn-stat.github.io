/* Email domain check for the "Join free" forms: can this domain receive email?
   GET /.netlify/functions/emailcheck?domain=example.com (the domain only, never the full address).
   Answers {"ok":true} or {"ok":false}. Only a definite answer is false: the domain does not exist
   (NXDOMAIN), says it takes no email (null MX), or has no MX, A or AAAA record. Anything unsure
   (a timeout, a DNS server failure) answers ok:true, so a real student is never blocked by a hiccup.
   Stores nothing and logs nothing. */
'use strict';
const dns = require('dns');

const LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const TLD = /^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/;
/* DNS answers that mean "no such record", not "try again later". */
const DEFINITE = new Set(['ENOTFOUND', 'ENODATA']);
const DEADLINE = 2500;   // the browser gives up after 3 seconds and sends the form anyway

function clean(raw) {
  if (typeof raw !== 'string') return null;
  const d = raw.trim().toLowerCase().replace(/\.$/, '');
  if (d.length < 4 || d.length > 253) return null;
  const parts = d.split('.');
  if (parts.length < 2 || parts.length > 20) return null;
  if (!parts.every((p) => LABEL.test(p))) return null;
  if (!TLD.test(parts[parts.length - 1])) return null;
  return d;
}

/* true: can receive email; false: definitely cannot; null: not sure. */
async function receives(d) {
  const r = new dns.promises.Resolver({ timeout: 1000, tries: 2 });
  let nx = false;   // the DNS said the name does not exist at all (NXDOMAIN)
  try {
    const mx = await r.resolveMx(d);
    if (mx.some((m) => m && m.exchange && m.exchange !== '.')) return true;
    if (mx.length) return false;   // null MX (RFC 7505): the domain says it accepts no email
  } catch (e) {
    if (!DEFINITE.has(e && e.code)) return null;
    nx = e.code === 'ENOTFOUND';
  }
  /* No MX record: mail goes to the domain's own address (A or AAAA), so check those too. */
  const has = (p) => p.then((x) => x.length > 0, (e) => { if (e && e.code === 'ENOTFOUND') nx = true; return DEFINITE.has(e && e.code) ? false : null; });
  const [a, aaaa] = await Promise.all([has(r.resolve4(d)), has(r.resolve6(d))]);
  if (a || aaaa) return true;
  if (a === null || aaaa === null) return null;
  /* Before saying no, make sure this DNS server is answering normally: for "does not exist" it must still
     know gmail.com, and for "no records" it must answer MX questions at all. Otherwise we are not sure. */
  const sane = await (nx ? r.resolve4('gmail.com') : r.resolveMx('gmail.com')).then((x) => x.length > 0, () => false);
  return sane ? false : null;
}

function withDeadline(p) {
  let t;
  return Promise.race([p.catch(() => null), new Promise((res) => { t = setTimeout(() => res(null), DEADLINE); })]).finally(() => clearTimeout(t));
}

exports.handler = async (event) => {
  const out = (status, body, cache) => ({
    statusCode: status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache || 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' },
    body: JSON.stringify(body)
  });
  const method = (event && event.httpMethod) || 'GET';
  if (method !== 'GET' && method !== 'HEAD') return out(405, { ok: false, error: 'Use GET.' });
  const d = clean(((event && event.queryStringParameters) || {}).domain);
  if (!d) return out(400, { ok: false, error: 'Send a domain like example.com.' });
  const v = await withDeadline(receives(d));
  if (v === null) return out(200, { ok: true, sure: false });   // not sure: let the form send
  return out(200, { ok: v }, 'public, max-age=300');
};
exports._clean = clean;
