/*
 * Study library access codes.
 *
 * An order that includes a product listed in videoCodeIds (products.json) gets one code. The code works one time:
 * the student enters it with their email, confirms the email with a 6-digit code, and the library opens for 6 months.
 * The code is then bound to that email and can't be used again. A returning student signs in with the same email and
 * a new 6-digit code. Nothing unlocks from an email address alone.
 *
 * GET  ?session_id=cs_...                  -> { code }               the same code every time for that order
 * POST { action: 'start', code, email }    -> { sent, to }           first use: emails a 6-digit code
 * POST { action: 'signin', email }         -> { sent, to }           returning student; the same answer whether or not the email has access
 * POST { action: 'verify', email, otp }    -> { ok, expiresAt }      starts a session on this device (up to 3 devices)
 * POST { action: 'signout' }    (session)   -> { ok }
 * Face ID or fingerprint (passkeys), as well as the email code, never instead of the first email check:
 * POST { action: 'pk-reg-options' } (session) / { action: 'pk-reg-verify', response } (session)   turn it on for this account
 * POST { action: 'pk-options' } / { action: 'pk-verify', response }                         -> { ok, expiresAt }
 *
 * Sessions: a random token in an HttpOnly, Secure, SameSite=Strict cookie that only this function receives, so page
 * scripts never see it. Storage keeps only its SHA-256 hash. Every POST must come from the site's own pages (Origin).
 * GET  ?ping=1                  (session)   -> { ok, expiresAt }      keeps an active session open
 * GET  ?list=1                  (session)   -> { expiresAt, videos: [{ id, ch, chname, k, name, url, poster }], practice, intro }
 * GET  ?q=<set>                 (session)   -> one practice set (questions, answers, rationales)
 *
 * Videos are static files under an unlisted path (videoBase in index.json): this function only hands out their URLs.
 * Practice sets and codes live only in Netlify Blobs, never in the published site.
 *   store "video-codes":   s/<order> c/<code> e/<email hash> o/<email hash> (pending 6-digit code) p/<session token> rl/<bucket>/<hash>
 *                          k/<passkey id hash> (public key only) rc/<session token> ac/<challenge hash> (one-time passkey challenges)
 *   store "video-library": index.json q/<set>.json
 *
 * Email: set RESEND_API_KEY and LIBRARY_EMAIL_FROM (an address on a domain verified in Resend) in Netlify;
 * LIBRARY_EMAIL_REPLY_TO is optional. Test hook: only in builds made with LIBRARY_TEST_INBOX=1 (or local tests), and
 * only for addresses ending in @example.test (a domain that can't receive mail), the 6-digit code is returned in the
 * response instead of emailed.
 */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const S = require('./_stripe');
const { setEnvironmentContext, getStore, getDeployStore } = require('@netlify/blobs');
const WA = require('@simplewebauthn/server');
if (!globalThis.crypto) globalThis.crypto = crypto.webcrypto;

const ALPH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';           // no 0/O, 1/I/L
const LEN = 10, DAYS = 14, MONTHS = 6, DEVICES = 3;
const KEYS = 6, PK_MIN = 5;
const MIN = 60 * 1000, OTP_MIN = 10, OTP_TRIES = 5, RESEND_S = 60;
/* The library page signs out after 30 minutes without activity and pings every few minutes while the student is active.
   The server ends any session unused for 35 minutes (30 plus room for the ping interval). */
const IDLE_MIN = 35;
const H = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer', 'Cross-Origin-Resource-Policy': 'same-origin' };
const COOKIE = '__Secure-statrn_lib', CPATH = '/.netlify/functions/vcode';
const setCookie = (v, maxAge) => COOKIE + '=' + v + '; Path=' + CPATH + '; Max-Age=' + maxAge + '; Secure; HttpOnly; SameSite=Strict';
const withCookie = (r, c) => Object.assign(r, { headers: Object.assign({}, r.headers, { 'Set-Cookie': c }) });
const readCookie = (h) => { const m = new RegExp('(?:^|;\\s*)' + COOKIE.replace(/[-_]/g, '\\$&') + '=([A-Za-z0-9_-]{43})(?:;|$)').exec(String(h.cookie || '')); return m ? m[1] : ''; };
const out = (s, b) => ({ statusCode: s, headers: H, body: JSON.stringify(b) });
const OFF = 'This code is no longer active. Email help@statrneducation.com with your receipt.';
const TOO_MANY = () => out(429, { error: 'Too many tries. Wait 15 minutes, then try again.' });
/* Keyed hash (HMAC-SHA-256) for every stored lookup key and 6-digit code. The secret lives only in Netlify's
   LIBRARY_HASH_SECRET, so a copy of the stored data alone can't be matched to email addresses or used to test codes. */
/* Private trial drafts only (a build made with LIBRARY_TEST_INBOX=1, never the live site): codes live in a store that
   belongs to that one deploy and is deleted with it, the library content ships inside this function's private bundle,
   and with no LIBRARY_HASH_SECRET set the draft makes its own random key on first use and keeps it in that deploy store. */
const TRIAL_DRAFT = () => !!S.data.libraryTestInbox && !process.env.VCODE_FILE_STORE;
let draftKey = '';
const hashKey = () => {
  const k = String(process.env.LIBRARY_HASH_SECRET || '');
  return k.length >= 32 ? k : (process.env.VCODE_FILE_STORE ? 'local-test-only-key-local-test-only' : (TRIAL_DRAFT() ? draftKey : ''));
};
const sha = (s) => crypto.createHmac('sha256', hashKey()).update(String(s)).digest('hex');
const newCode = () => Array.from({ length: LEN }, () => ALPH[crypto.randomInt(ALPH.length)]).join('');
const newPass = () => crypto.randomBytes(32).toString('base64url');
const show = (c) => c.slice(0, 5) + '-' + c.slice(5);
const norm = (c) => { const x = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return x.length === LEN && [...x].every((ch) => ALPH.includes(ch)) ? x : ''; };
const normEmail = (e) => String(e || '').trim().toLowerCase();
const okEmail = (e) => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const mask = (e) => { const [u, d] = e.split('@'); return u.slice(0, 1) + '•••@' + d; };
const testInbox = (email) => !!(S.data.libraryTestInbox || process.env.VCODE_FILE_STORE) && /@example\.test$/.test(email);
/* 6 calendar months later; Aug 31 + 6 months is Feb 28 (or 29), not March. */
function addMonths(t, n) {
  const d = new Date(t), day = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n);
  d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
  return d.getTime();
}

/* Local tests only: VCODE_FILE_STORE=<dir> keeps both stores as files, with the same calls the Blobs client has. */
function fileStore(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const fp = (k) => path.join(dir, encodeURIComponent(k));
  const tag = (b) => crypto.createHash('md5').update(b).digest('hex');
  const read = (k) => (fs.existsSync(fp(k)) ? fs.readFileSync(fp(k)) : null);
  const put = (k, buf, o = {}) => {
    const cur = read(k);
    if (o.onlyIfNew && cur) return { modified: false };
    if (o.onlyIfMatch && (!cur || tag(cur) !== o.onlyIfMatch)) return { modified: false };
    fs.writeFileSync(fp(k), buf); return { modified: true, etag: tag(buf) };
  };
  return {
    async get(k, o = {}) { const b = read(k); if (!b) return null; return o.type === 'json' ? JSON.parse(b) : o.type === 'arrayBuffer' ? b.buffer.slice(b.byteOffset, b.byteOffset + b.length) : b.toString(); },
    async getWithMetadata(k) { const b = read(k); return b ? { data: JSON.parse(b), etag: tag(b), metadata: {} } : null; },
    async setJSON(k, v, o) { return put(k, Buffer.from(JSON.stringify(v)), o); },
    async delete(k) { fs.rmSync(fp(k), { force: true }); },
    async list(o = {}) { return { blobs: fs.readdirSync(dir).map(decodeURIComponent).filter((k) => k.startsWith(o.prefix || '')).map((key) => ({ key })) }; }
  };
}
function stores(event) {
  if (process.env.VCODE_FILE_STORE) return [fileStore(path.join(process.env.VCODE_FILE_STORE, 'codes')), fileStore(path.join(process.env.VCODE_FILE_STORE, 'library'))];
  /* Like connectLambda, plus the uncached URL that strong (always up to date) reads need. */
  const c = JSON.parse(Buffer.from(event.blobs || '', 'base64').toString('utf8'));
  const h = event.headers || {};
  setEnvironmentContext({ deployID: h['x-nf-deploy-id'], siteID: h['x-nf-site-id'], edgeURL: c.url, uncachedEdgeURL: c.url_uncached, primaryRegion: c.primary_region, token: c.token });
  if (TRIAL_DRAFT()) return [getStore({ name: 'video-codes-trial', consistency: 'strong' }), fileStore(path.join(__dirname, 'lib'))];   // trial previews only: kept apart from real codes, kept across trial uploads
  return [getStore({ name: 'video-codes', consistency: 'strong' }), getStore({ name: 'video-library', consistency: 'strong' })];
}

/* Basic rate limit: at most max hits per window for one id (an IP address, a code or an email). */
async function limited(codes, bucket, id, max, win) {
  const k = 'rl/' + bucket + '/' + sha(id);
  /* Conditional write: two requests at the same moment can't both count as the same hit. */
  for (let i = 0; i < 5; i++) {
    const now = Date.now(), r = await codes.getWithMetadata(k, { type: 'json' });
    const cur = r && r.data && r.data.reset > now ? r.data : { n: 0, reset: now + win };
    if (cur.n >= max) return true;
    const res = await codes.setJSON(k, { n: cur.n + 1, reset: cur.reset }, r ? { onlyIfMatch: r.etag } : { onlyIfNew: true });
    if (!res || res.modified !== false) return false;
  }
  return true;                                                            // heavy contention on one id: treat as over the limit
}
/* Take a one-time record (6-digit code, passkey challenge) so only one request can use it, then delete it. */
async function claim(codes, k) {
  const r = await codes.getWithMetadata(k, { type: 'json' });
  if (!r || !r.data || r.data.used) return null;
  const res = await codes.setJSON(k, Object.assign({}, r.data, { used: true }), { onlyIfMatch: r.etag });
  if (res && res.modified === false) return null;
  await codes.delete(k);
  return r.data;
}

/* What a paid order bought, worked out the same way as the order function. */
async function paidOrder(sid) {
  const session = await S.stripe('GET', '/checkout/sessions/' + sid);
  const lines = await S.stripe('GET', '/checkout/sessions/' + sid + '/line_items', { limit: '100', 'expand[0]': 'data.price.product' });
  const fromMeta = ((session.metadata && session.metadata.ids) || '').split(',').filter((id) => S.data.products[id] || S.data.bundles[id]);
  const fromLines = lines.data.map((l) => {
    const p = l.price || {}; const prod = p.product && typeof p.product === 'object' ? p.product : { id: p.product || '' };
    return p.lookup_key || (/^statrn_/.test(prod.id) ? prod.id.slice(7) : '') || (/^statrn_/.test(prod.name || '') ? prod.name.slice(7) : '');
  }).filter(Boolean);
  return { session, ids: S.entitled(fromMeta.length ? fromMeta : fromLines) };
}
/* A refunded or disputed (chargeback) order's code stops working. If Stripe can't be reached, the student is not blocked. */
async function refunded(sid) {
  if (!sid || !S.configured()) return false;
  try {
    const s = await S.stripe('GET', '/checkout/sessions/' + sid, { 'expand[0]': 'payment_intent.latest_charge' });
    const ch = s.payment_intent && typeof s.payment_intent === 'object' ? s.payment_intent.latest_charge : null;
    return !!(ch && typeof ch === 'object' && (ch.refunded || ch.disputed || (ch.amount_refunded && ch.amount_refunded >= ch.amount)));
  } catch (e) { console.log('refund check skipped: ' + e.message); return false; }
}

async function issue(codes, sid) {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid)) return out(400, { error: 'This link is missing its order number.' });
  const want = S.data.videoCodeIds || [];
  if (!want.length) return out(404, { error: 'This order doesn’t include a library code.' });
  const have = await codes.get('s/' + sid, { type: 'json' });
  if (have && have.code) return out(200, { code: show(have.code) });
  if (!S.configured()) return out(503, { error: 'The shop isn’t set up yet.' });
  let o;
  try { o = await paidOrder(sid); } catch (e) {
    return out(e.status === 404 ? 404 : 502, { error: e.status === 404 ? 'We couldn’t find that order.' : 'We couldn’t reach the payment service. Refresh in a minute.' });
  }
  const { session, ids } = o;
  if (session.payment_status !== 'paid' && session.payment_status !== 'no_payment_required') return out(402, { error: 'Payment not confirmed yet.' });
  if (Date.now() / 1000 - session.created > DAYS * 86400) return out(410, { error: 'This order is more than 14 days old. Email help@statrneducation.com with your receipt.' });
  const mine = ids.filter((id) => want.includes(id));
  if (!mine.length) return out(404, { error: 'This order doesn’t include a library code.' });
  const orderEmail = normEmail(session.customer_details && session.customer_details.email);
  for (let i = 0; i < 8; i++) {
    const code = newCode();
    const made = await codes.setJSON('c/' + code, { code, session: sid, orderEmail, ids: mine, created: Date.now(), email: null, redeemedAt: null, expiresAt: null, passes: [] }, { onlyIfNew: true });
    if (made && made.modified === false) continue;                       // that code exists: pick another
    const link = await codes.setJSON('s/' + sid, { code }, { onlyIfNew: true });
    if (link && link.modified === false) {                                // the same order loaded twice at once: keep the first code
      await codes.delete('c/' + code);
      const won = await codes.get('s/' + sid, { type: 'json' });
      return out(200, { code: show(won.code) });
    }
    await mailCode(orderEmail, show(code));
    return out(200, { code: show(code) });
  }
  return out(503, { error: 'We couldn’t make your code. Refresh this page.' });
}

/* ---------- 6-digit email codes ---------- */
async function mailRaw(to, subject, text, html) {
  const key = (process.env.RESEND_API_KEY || '').trim(), from = (process.env.LIBRARY_EMAIL_FROM || '').trim();
  if (!key || !from) throw Object.assign(new Error('email not set up'), { code: 'NOMAIL' });
  const body = { from, to: [to], subject, text, html };
  if (process.env.LIBRARY_EMAIL_REPLY_TO) body.reply_to = process.env.LIBRARY_EMAIL_REPLY_TO.trim();
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw Object.assign(new Error('email failed: HTTP ' + r.status), { code: 'MAILFAIL' });
}
async function mail(to, otp) {
  const text = 'Your STAT-RN sign-in code is ' + otp + '.\n\nIt works once and expires in ' + OTP_MIN + ' minutes.\n\nDidn’t ask for this? You can ignore this email. Questions: help@statrneducation.com';
  const html = '<div style="font-family:Arial,sans-serif;color:#0F1B2D;font-size:16px;line-height:1.5"><p>Your STAT-RN sign-in code is:</p><p style="font-size:32px;font-weight:700;letter-spacing:6px;margin:8px 0">' + otp + '</p><p>It works once and expires in ' + OTP_MIN + ' minutes.</p><p style="color:#3A4657;font-size:14px">Didn’t ask for this? You can ignore this email. Questions: help@statrneducation.com</p></div>';
  await mailRaw(to, 'Your STAT-RN sign-in code: ' + otp, text, html);
}
/* A copy of the new library code goes to the email on the order (the receipt address). Best effort: the order page shows it too. */
async function mailCode(to, code) {
  if (!okEmail(to) || /@example\.(test|com)$/.test(to)) return;
  const text = 'Thanks for your order. Your STAT-RN study library code is ' + code + '.\n\nRedeem it at https://www.statrneducation.com/redeem/ to open the topic videos and practice questions for 6 months, starting the day you redeem it. The code works one time.\n\nQuestions: help@statrneducation.com';
  const html = '<div style="font-family:Arial,sans-serif;color:#0F1B2D;font-size:16px;line-height:1.5"><p>Thanks for your order. Your STAT-RN study library code is:</p><p style="font-family:Menlo,Consolas,monospace;font-size:28px;font-weight:700;letter-spacing:3px;margin:8px 0">' + code + '</p><p>Redeem it at <a href="https://www.statrneducation.com/redeem/?code=' + encodeURIComponent(code) + '" style="color:#B3192E;font-weight:700">statrneducation.com/redeem</a> to open the topic videos and practice questions for 6 months, starting the day you redeem it. The code works one time.</p><p style="color:#3A4657;font-size:14px">Questions: help@statrneducation.com</p></div>';
  try { await mailRaw(to, 'Your STAT-RN study library code', text, html); } catch (e) { console.log('code email skipped: ' + e.message); }
}
async function send(codes, email, purpose, code) {
  if (await limited(codes, 'send-email', email, 5, 60 * MIN)) return TOO_MANY();
  const k = 'o/' + sha(email), now = Date.now();
  const prev = await codes.get(k, { type: 'json' });
  if (prev && now - prev.sentAt < RESEND_S * 1000) {
    const wait = Math.ceil((RESEND_S * 1000 - (now - prev.sentAt)) / 1000);
    return out(429, { wait, error: 'We just sent a code. You can ask for another in ' + wait + ' seconds.' });
  }
  const otp = String(crypto.randomInt(0, 1000000)).padStart(6, '0'), salt = crypto.randomBytes(16).toString('hex');
  await codes.setJSON(k, { purpose, code, salt, hash: sha(salt + otp), exp: now + OTP_MIN * MIN, tries: 0, sentAt: now });
  if (testInbox(email)) return out(200, { sent: true, to: mask(email), testCode: otp });
  try { await mail(email, otp); } catch (e) {
    await codes.delete(k);
    if (e.code === 'NOMAIL') return out(503, { error: 'Email codes aren’t set up yet. Email help@statrneducation.com and we’ll get you in.' });
    console.log('email error: ' + e.message);
    return out(502, { error: 'We couldn’t send the email. Try again in a minute.' });
  }
  return out(200, { sent: true, to: mask(email) });
}

/* First use: the code is real and unused, then a 6-digit code goes to the student's email. */
async function start(codes, ip, code, email) {
  if (await limited(codes, 'start-ip', ip, 10, 15 * MIN)) return TOO_MANY();
  if (!code) return out(400, { error: 'That code doesn’t look right. It has 10 letters and numbers, like ABCDE-FGHJK.' });
  if (!okEmail(email)) return out(400, { error: 'Enter a valid email address.' });
  const rec = await codes.get('c/' + code, { type: 'json' });
  if (!rec) return out(404, { error: 'We couldn’t find that code. Check it and try again.' });
  if (rec.revoked) return out(403, { error: OFF });
  if (rec.redeemedAt) return out(409, { used: true, error: 'This code was already used. Returning student? Sign in with your email.' });
  if (await limited(codes, 'start-code', code, 5, 60 * MIN)) return TOO_MANY();
  /* A code bought online works only with the email on the Stripe receipt, so someone who sees the code can't claim it.
     Codes made ahead of time (printed, not bought online) have no order email and work with any email. */
  if (rec.orderEmail && email !== rec.orderEmail) return out(403, { wrongEmail: true, error: 'This code was bought online, so it works only with the email on your receipt (' + mask(rec.orderEmail) + '). Enter that email.' });
  if (await refunded(rec.session)) return out(403, { error: 'This order was refunded, so its code no longer works.' });
  return send(codes, email, 'redeem', code);
}
/* Returning student: a code goes out only if the email has a library. The answer is the same either way. */
async function signin(codes, ip, email) {
  if (await limited(codes, 'signin-ip', ip, 10, 15 * MIN)) return TOO_MANY();
  if (!okEmail(email)) return out(400, { error: 'Enter a valid email address.' });
  const link = await codes.get('e/' + sha(email), { type: 'json' });
  const rec = link ? await codes.get('c/' + link.code, { type: 'json' }) : null;
  if (!rec || rec.email !== email || !rec.redeemedAt || rec.revoked) return out(200, { sent: true, to: mask(email) });
  return send(codes, email, 'signin', rec.code);
}
async function verify(codes, ip, email, otp) {
  if (await limited(codes, 'verify-ip', ip, 20, 15 * MIN)) return TOO_MANY();
  otp = String(otp || '').replace(/\D/g, '');
  if (!okEmail(email) || otp.length !== 6) return out(400, { error: 'Enter the 6-digit code from the email.' });
  const k = 'o/' + sha(email);
  const NOMATCH = out(400, { error: 'That code doesn’t match. Check the email, or ask for a new code.' });
  /* Count this try first, with a conditional write, so many guesses sent at once still use up the 5 tries. */
  let o = null;
  for (let i = 0; i < 5 && !o; i++) {
    const r = await codes.getWithMetadata(k, { type: 'json' });
    if (!r || !r.data || r.data.used) return NOMATCH;
    if (Date.now() > r.data.exp) { await codes.delete(k); return out(400, { expired: true, error: 'That code expired. Ask for a new one.' }); }
    if (r.data.tries >= OTP_TRIES) { await codes.delete(k); return out(429, { error: 'Too many wrong codes. Ask for a new one.' }); }
    const next = Object.assign({}, r.data, { tries: r.data.tries + 1 });
    const res = await codes.setJSON(k, next, { onlyIfMatch: r.etag });
    if (!res || res.modified !== false) o = next;
  }
  if (!o) return out(429, { error: 'Too many tries at once. Wait a moment and try again.' });
  if (!crypto.timingSafeEqual(Buffer.from(sha(o.salt + otp), 'hex'), Buffer.from(o.hash, 'hex'))) {
    if (o.tries >= OTP_TRIES) { await codes.delete(k); return out(429, { error: 'Too many wrong codes. Ask for a new one.' }); }
    return out(400, { error: 'That code doesn’t match. ' + (OTP_TRIES - o.tries) + (OTP_TRIES - o.tries === 1 ? ' try' : ' tries') + ' left.' });
  }
  if (!(await claim(codes, k))) return NOMATCH;                           // each 6-digit code works once, even if sent twice at once
  return o.purpose === 'redeem' ? bind(codes, o.code, email) : session(codes, o.code, email);
}
/* The email is confirmed: mark the code used, bind it to this email, start the 6 months. */
async function bind(codes, code, email) {
  for (let i = 0; i < 3; i++) {
    const r = await codes.getWithMetadata('c/' + code, { type: 'json' });
    if (!r || !r.data) return out(404, { error: 'We couldn’t find that code.' });
    const rec = r.data;
    if (rec.revoked) return out(403, { error: OFF });
    if (rec.redeemedAt) return rec.email === email ? session(codes, code, email) : out(409, { used: true, error: 'This code was already used. Returning student? Sign in with your email.' });
    const now = Date.now();
    const next = Object.assign({}, rec, { email, redeemedAt: now, expiresAt: addMonths(now, MONTHS), passes: [] });
    const res = await codes.setJSON('c/' + code, next, { onlyIfMatch: r.etag });
    if (res && res.modified === false) continue;                          // changed at the same moment: read again
    await codes.setJSON('e/' + sha(email), { code });
    return session(codes, code, email);
  }
  return out(409, { error: 'Please try again.' });
}
/* A session token for this device. A 4th device signs out the oldest. */
async function session(codes, code, email) {
  for (let i = 0; i < 3; i++) {
    const r = await codes.getWithMetadata('c/' + code, { type: 'json' });
    if (!r || !r.data || r.data.email !== email) return out(403, { error: 'We couldn’t open your library. Email help@statrneducation.com.' });
    const rec = r.data;
    if (rec.revoked) return out(403, { error: OFF });
    if (Date.now() >= rec.expiresAt) return out(410, { expired: true, expiresAt: rec.expiresAt, error: 'Your 6 months of access has ended.' });
    if (await refunded(rec.session)) return out(403, { error: 'This order was refunded, so its code no longer works.' });
    const pass = newPass(), all = (rec.passes || []).concat(sha(pass));
    const drop = all.slice(0, Math.max(0, all.length - DEVICES));
    const res = await codes.setJSON('c/' + code, Object.assign({}, rec, { passes: all.slice(-DEVICES) }), { onlyIfMatch: r.etag });
    if (res && res.modified === false) continue;
    await codes.setJSON('p/' + sha(pass), { code, expiresAt: rec.expiresAt, created: Date.now(), seen: Date.now() });
    for (const d of drop) await codes.delete('p/' + d);
    return withCookie(out(200, { ok: true, expiresAt: rec.expiresAt }), setCookie(pass, 12 * 3600));
  }
  return out(409, { error: 'Please try again.' });
}

/* ---------- Face ID or fingerprint (passkeys) ----------
   The face or fingerprint check happens on the student's device; the server keeps only a public key per device.
   Passkeys belong to statrneducation.com in production (www or not), and to the exact host on test deploys. */
function site(h) {
  const host = String(h['x-forwarded-host'] || h.host || '').split(',')[0].trim().toLowerCase();
  const name = host.replace(/:\d+$/, '');
  const local = name === 'localhost' || name === '127.0.0.1';
  return { rpID: /(^|\.)statrneducation\.com$/.test(name) ? 'statrneducation.com' : name, origin: (local ? 'http://' : 'https://') + host, ok: !!name };
}
const NOPK = 'Face ID or fingerprint sign-in didn’t work. Sign in with your email instead.';
async function pkRegOptions(codes, a, h) {
  const s = site(h); if (!s.ok) return out(400, { error: 'Bad request.' });
  const rec = await codes.get('c/' + a.p.code, { type: 'json' });
  if (!rec || !rec.email) return out(403, { error: 'Sign in again with your email.' });
  const opts = await WA.generateRegistrationOptions({
    rpName: 'STAT-RN study library', rpID: s.rpID, userName: rec.email, userDisplayName: rec.email,
    userID: new Uint8Array(crypto.createHash('sha256').update('statrn-library:' + rec.email).digest().subarray(0, 16)),
    attestationType: 'none', timeout: 120000,
    excludeCredentials: (rec.keys || []).filter((k) => k.rpID === s.rpID).map((k) => ({ id: k.id })),
    authenticatorSelection: { residentKey: 'required', userVerification: 'required', authenticatorAttachment: 'platform' }
  });
  await codes.setJSON('rc/' + a.pass, { challenge: opts.challenge, rpID: s.rpID, exp: Date.now() + PK_MIN * MIN });
  return out(200, opts);
}
async function pkRegVerify(codes, a, h, resp) {
  const ch = await claim(codes, 'rc/' + a.pass);
  if (!ch || Date.now() > ch.exp) return out(400, { stale: true, error: 'That took too long. Try again.' });
  let v;
  try { v = await WA.verifyRegistrationResponse({ response: resp, expectedChallenge: ch.challenge, expectedOrigin: site(h).origin, expectedRPID: ch.rpID, requireUserVerification: true }); }
  catch (e) { console.log('passkey setup failed: ' + e.message); return out(400, { error: 'Setup didn’t finish. Try again.' }); }
  if (!v.verified || !v.registrationInfo) return out(400, { error: 'Setup didn’t finish. Try again.' });
  const c = v.registrationInfo.credential;
  await codes.setJSON('k/' + sha(c.id), { id: c.id, code: a.p.code, rpID: ch.rpID, publicKey: Buffer.from(c.publicKey).toString('base64url'), counter: c.counter, transports: c.transports || [], created: Date.now() });
  for (let i = 0; i < 3; i++) {
    const r = await codes.getWithMetadata('c/' + a.p.code, { type: 'json' });
    const keys = ((r.data.keys) || []).filter((k) => k.id !== c.id).concat({ id: c.id, rpID: ch.rpID, created: Date.now() });
    const drop = keys.slice(0, Math.max(0, keys.length - KEYS));
    const res = await codes.setJSON('c/' + a.p.code, Object.assign({}, r.data, { keys: keys.slice(-KEYS) }), { onlyIfMatch: r.etag });
    if (res && res.modified === false) continue;
    for (const d of drop) await codes.delete('k/' + sha(d.id));
    return out(200, { ok: true });
  }
  return out(409, { error: 'Please try again.' });
}
async function pkOptions(codes, ip, h) {
  if (await limited(codes, 'pk-ip', ip, 30, 15 * MIN)) return TOO_MANY();
  const s = site(h); if (!s.ok) return out(400, { error: 'Bad request.' });
  const opts = await WA.generateAuthenticationOptions({ rpID: s.rpID, userVerification: 'required', timeout: 120000 });
  await codes.setJSON('ac/' + sha(opts.challenge), { rpID: s.rpID, exp: Date.now() + PK_MIN * MIN });
  return out(200, opts);
}
async function pkVerify(codes, ip, h, resp) {
  if (await limited(codes, 'pkv-ip', ip, 20, 15 * MIN)) return TOO_MANY();
  let challenge;
  try { challenge = JSON.parse(Buffer.from(String(resp.response.clientDataJSON), 'base64url').toString('utf8')).challenge; } catch (e) { return out(400, { error: NOPK }); }
  const ch = await claim(codes, 'ac/' + sha(String(challenge)));          // each challenge works once, even if sent twice at once
  if (!ch || Date.now() > ch.exp) return out(400, { stale: true, error: 'That took too long. Try again.' });
  const k = await codes.get('k/' + sha(String(resp.id || '')), { type: 'json' });
  if (!k || k.rpID !== ch.rpID) return out(400, { nokey: true, error: 'We don’t recognize this sign-in. Sign in with your email, then turn Face ID or fingerprint back on in your library.' });
  let v;
  try {
    v = await WA.verifyAuthenticationResponse({ response: resp, expectedChallenge: challenge, expectedOrigin: site(h).origin, expectedRPID: ch.rpID, requireUserVerification: true,
      credential: { id: k.id, publicKey: new Uint8Array(Buffer.from(k.publicKey, 'base64url')), counter: k.counter, transports: k.transports } });
  } catch (e) { console.log('passkey sign-in failed: ' + e.message); return out(400, { error: NOPK }); }
  if (!v.verified) return out(400, { error: NOPK });
  const rec = await codes.get('c/' + k.code, { type: 'json' });
  if (!rec || !rec.email || !(rec.keys || []).some((x) => x.id === k.id)) return out(400, { nokey: true, error: 'We don’t recognize this sign-in. Sign in with your email, then turn Face ID or fingerprint back on in your library.' });
  await codes.setJSON('k/' + sha(k.id), Object.assign({}, k, { counter: v.authenticationInfo.newCounter, used: Date.now() }));
  return session(codes, k.code, rec.email);
}

async function access(codes, h) {
  const pass = readCookie(h);
  if (!pass) return { fail: out(401, { signedOut: true, error: 'Sign in to open your study library.' }) };
  const key = sha(pass);
  const p = await codes.get('p/' + key, { type: 'json' });
  if (!p) return { fail: out(401, { signedOut: true, error: 'This device was signed out. Sign in again with your email.' }) };
  const now = Date.now();
  if (now >= p.expiresAt) return { fail: out(410, { expired: true, expiresAt: p.expiresAt, error: 'Your 6 months of access has ended.' }) };
  if (now - (p.seen || p.created) > IDLE_MIN * MIN) {
    await codes.delete('p/' + key);
    return { fail: out(401, { signedOut: true, idle: true, error: 'You were signed out after 30 minutes without activity. Sign in again with your email.' }) };
  }
  if (now - (p.seen || p.created) > MIN) { p.seen = now; await codes.setJSON('p/' + key, p); }
  return { p, pass: key };
}

/* ---------- Bunny Stream (optional) ----------
   Set BUNNY_STREAM_LIBRARY_ID and BUNNY_STREAM_TOKEN_AUTH_KEY in Netlify, turn on "Embed view token authentication"
   in the Bunny library's Security page, and list each video's Bunny ID in index.json under "stream": { "<id>": "<guid>" }.
   Token = SHA256_HEX(token key + video GUID + expires), per bunny.net/docs/stream/token-authentication. The key never
   leaves this function. */
const STREAM_TTL = 300;
function streamOn() {
  return /^\d{1,12}$/.test(String(process.env.BUNNY_STREAM_LIBRARY_ID || '')) && String(process.env.BUNNY_STREAM_TOKEN_AUTH_KEY || '').length >= 16;
}
function streamId(idx, id) {
  const g = idx && idx.stream && Object.prototype.hasOwnProperty.call(idx.stream, id) ? String(idx.stream[id]) : '';
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(g) ? g.toLowerCase() : null;
}
function signEmbed(guid, start, now) {
  const expires = Math.floor((now || Date.now()) / 1000) + STREAM_TTL;
  const token = crypto.createHash('sha256').update(process.env.BUNNY_STREAM_TOKEN_AUTH_KEY + guid + expires).digest('hex');
  const qs = new URLSearchParams({ token, expires: String(expires), autoplay: start ? 'true' : 'false', preload: 'false', responsive: 'true' });
  return 'https://player.mediadelivery.net/embed/' + process.env.BUNNY_STREAM_LIBRARY_ID + '/' + guid + '?' + qs;
}

/* ---------- Stripe webhook ----------
   Stripe tells this function about each finished checkout, so the library code is made and emailed even if the buyer
   closes the tab before the download page loads. Set STRIPE_WEBHOOK_SECRET (whsec_...) in Netlify and point a Stripe
   webhook for checkout.session.completed and checkout.session.async_payment_succeeded at /.netlify/functions/vcode.
   The signature check follows Stripe's scheme: HMAC-SHA-256 of "<t>.<raw body>" with the secret, within 5 minutes.
   Making the code is the same step as the download page's, and an order only ever gets one code. */
function stripeSigned(raw, header, secret, now) {
  if (!secret || !raw) return false;
  const parts = String(header).split(',').map((x) => x.trim().split('='));
  const t = Number((parts.find((p) => p[0] === 't') || [])[1]);
  if (!t || Math.abs((now || Date.now()) / 1000 - t) > 300) return false;
  const want = Buffer.from(crypto.createHmac('sha256', secret).update(t + '.' + raw).digest('hex'), 'hex');
  return parts.filter((p) => p[0] === 'v1' && /^[0-9a-f]{64}$/.test(p[1] || '')).some((p) => crypto.timingSafeEqual(want, Buffer.from(p[1], 'hex')));
}
async function webhook(codes, event, sig) {
  const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : String(event.body || '');
  if (!stripeSigned(raw, sig, String(process.env.STRIPE_WEBHOOK_SECRET || '').trim())) return out(400, { error: 'Bad signature.' });
  let ev; try { ev = JSON.parse(raw); } catch (e) { return out(400, { error: 'Bad body.' }); }
  const o = ev && ev.data && ev.data.object;
  if (!o || !/^checkout\.session\.(completed|async_payment_succeeded)$/.test(ev.type || '')) return out(200, { received: true });
  if (o.payment_status && o.payment_status !== 'paid' && o.payment_status !== 'no_payment_required') return out(200, { received: true, waiting: true });
  const r = await issue(codes, String(o.id || ''));
  return r.statusCode >= 500 ? out(500, { error: 'Try again.' }) : out(200, { received: true });   // 5xx: Stripe retries later
}

/* ---------- Book reader ----------
   Each page is a private WebP in the library store. A signed-in student gets it wrapped in an SVG that carries a
   watermark with their own email, so a shared screenshot or saved image points back to them. Pages are counted
   against a per-code limit, so the whole book can't be pulled by a script in one go. There is no download. */
const BOOK_PER_HOUR = 300;
const xml = (t) => String(t).replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
async function bookPage(codes, lib, a, q) {
  const book = await lib.get('book/index.json', { type: 'json' });
  const n = Number(q.page || q.ptext);
  if (!book || !Number.isInteger(n) || n < 1 || n > book.pages || !/^\d{1,4}$/.test(String(q.page || q.ptext))) return out(404, { error: 'That page isn’t available.' });
  if (await limited(codes, 'book', a.p.code, BOOK_PER_HOUR, 60 * MIN)) return out(429, { error: 'You’ve turned a lot of pages in the last hour. Take a short break, then keep reading.' });
  const key = String(n).padStart(3, '0');
  if (q.ptext) {
    const t = await lib.get('book/t/' + key + '.txt');
    return out(200, { page: n, text: t || '' });
  }
  const img = await lib.get('book/p/' + key + '.webp', { type: 'arrayBuffer' });
  if (!img) return out(404, { error: 'That page isn’t available.' });
  const rec = (await codes.get('c/' + a.p.code, { type: 'json' })) || {};
  const who = xml((rec.email || 'licensed student') + ' · ' + new Date().toISOString().slice(0, 10));
  const W = book.w, Hh = book.h, rows = [];
  // Watermark: the buyer's email tiled across the whole page (2 per row, rows offset), so a screenshot can't be cropped clean.
  for (let y = 120, i = 0; y < Hh + 200; y += 190, i++) for (let c = 0; c < 2; c++) { const x = c * W / 2 + (i % 2 ? W / 4 : 0) - 60; rows.push('<text x="' + x + '" y="' + y + '" transform="rotate(-28 ' + (x + 150) + ' ' + y + ')">' + who + '</text>'); }
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" height="' + Hh + '">'
    + '<image href="data:image/webp;base64,' + Buffer.from(img).toString('base64') + '" width="' + W + '" height="' + Hh + '"/>'
    + '<g font-family="Arial,sans-serif" font-size="24" fill="#0F1B2D" fill-opacity="0.12">' + rows.join('') + '</g>'
    + '<text x="' + W / 2 + '" y="' + (Hh - 10) + '" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#0F1B2D" fill-opacity="0.45">Licensed to ' + who + ' · Not for sharing</text></svg>';
  return { statusCode: 200, headers: Object.assign({}, H, { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'private, max-age=1800',
    'Content-Security-Policy': "default-src 'none'; img-src data:; style-src 'unsafe-inline'", 'Content-Disposition': 'inline' }), body: svg };
}

/* ---------- Owner's desk: look up, issue, revoke, restore and extend codes ----------
   POST { action: 'admin', key, op, ... }. The key is ADMIN_KEY (32+ characters), set only in Netlify. With no key set,
   every admin request is refused. Wrong keys are counted per address (5 an hour), and every change is written to a log.
   ops: ping | find { q } | issue { n, email, note, send } | revoke | restore | extend { months } | signout | email { email } | log */
async function adminKey(codes) {
  const k = String(process.env.ADMIN_KEY || '');
  if (k.length >= 32) return k;
  if (process.env.VCODE_FILE_STORE) return 'local-test-only-admin-key-local-test-only';
  if (TRIAL_DRAFT()) { const r = await codes.get('meta/ak', { type: 'json' }); return r && r.key ? r.key : ''; }
  return '';
}
const sameKey = (a, b) => crypto.timingSafeEqual(crypto.createHash('sha256').update(String(a)).digest(), crypto.createHash('sha256').update(String(b)).digest());
const source = (rec) => rec.source || (rec.session ? 'order' : ((rec.ids || []).includes('trial') ? 'trial' : 'made by hand'));
const view = (rec) => ({ code: show(rec.code), source: source(rec), created: rec.created || null, lockedTo: rec.orderEmail || '', email: rec.email || '', redeemedAt: rec.redeemedAt || null,
  expiresAt: rec.expiresAt || null, revoked: !!rec.revoked, revokedAt: rec.revokedAt || null, devices: (rec.passes || []).length, note: rec.note || '' });
/* Change one code record safely: read, change, write only if nobody else changed it meanwhile. */
async function edit(codes, code, fn) {
  for (let i = 0; i < 4; i++) {
    const r = await codes.getWithMetadata('c/' + code, { type: 'json' });
    if (!r || !r.data) return null;
    const next = fn(Object.assign({}, r.data));
    if (next && next.error) return next;
    const res = await codes.setJSON('c/' + code, next, { onlyIfMatch: r.etag });
    if (!res || res.modified !== false) return { before: r.data, rec: next };
  }
  return { error: 'That code changed at the same moment. Try again.' };
}
async function admin(codes, ip, d) {
  const want = await adminKey(codes);
  if (!want) return out(403, { error: 'Request refused.' });
  const bad = await codes.get('rl/admin-bad/' + sha(ip), { type: 'json' });
  if (bad && bad.reset > Date.now() && bad.n >= 5) return TOO_MANY();
  if (typeof d.key !== 'string' || d.key.length < 32 || d.key.length > 200 || !sameKey(d.key, want)) {
    await limited(codes, 'admin-bad', ip, 5, 60 * MIN);
    return out(403, { error: 'Request refused.' });
  }
  if (await limited(codes, 'admin-ip', ip, 300, 60 * MIN)) return TOO_MANY();
  const op = String(d.op || ''), now = Date.now();
  const log = (code, extra) => codes.setJSON('a/' + now + '-' + crypto.randomBytes(4).toString('hex'), Object.assign({ op, code: code ? show(code) : '', at: now }, extra || {}));
  if (op === 'ping') return out(200, { ok: true, email: !!((process.env.RESEND_API_KEY || '').trim() && (process.env.LIBRARY_EMAIL_FROM || '').trim()) });
  if (op === 'log') {
    const l = await codes.list({ prefix: 'a/' });
    const keys = (l.blobs || []).map((b) => b.key).sort().reverse().slice(0, 40);
    const rows = []; for (const k of keys) { const r = await codes.get(k, { type: 'json' }); if (r) rows.push(r); }
    return out(200, { log: rows });
  }
  if (op === 'find') {
    const q = String(d.q || '').trim();
    let code = norm(q);
    if (!code && okEmail(normEmail(q))) { const link = await codes.get('e/' + sha(normEmail(q)), { type: 'json' }); code = link ? link.code : ''; if (!code) return out(404, { error: 'No library is tied to that email. (A code that hasn’t been redeemed yet can only be found by the code itself.)' }); }
    if (!code) return out(400, { error: 'Enter a 10-character code or an email address.' });
    const rec = await codes.get('c/' + code, { type: 'json' });
    return rec ? out(200, { rec: view(rec) }) : out(404, { error: 'No code like that exists.' });
  }
  if (op === 'issue') {
    const n = Math.floor(Number(d.n) || 1), lock = normEmail(d.email), note = String(d.note || '').slice(0, 120);
    if (n < 1 || n > 50) return out(400, { error: 'Make 1 to 50 codes at a time.' });
    if (lock && !okEmail(lock)) return out(400, { error: 'That email doesn’t look right.' });
    if (lock && n !== 1) return out(400, { error: 'A code locked to an email is made one at a time.' });
    const made = [];
    while (made.length < n) {
      const code = newCode();
      const res = await codes.setJSON('c/' + code, { code, session: null, orderEmail: lock, ids: S.data.videoCodeIds || [], source: 'made by hand', note, created: now, email: null, redeemedAt: null, expiresAt: null, passes: [] }, { onlyIfNew: true });
      if (!res || res.modified !== false) made.push(show(code));
    }
    let mailed = false;
    if (lock && d.send) { try { await mailCode(lock, made[0]); mailed = !!((process.env.RESEND_API_KEY || '').trim() && (process.env.LIBRARY_EMAIL_FROM || '').trim()); } catch (e) { mailed = false; } }
    await log('', { n, note, first: made[0] });
    return out(200, { codes: made, mailed });
  }
  const code = norm(d.code);
  if (!code) return out(400, { error: 'Pick a code first.' });
  const drop = async (passes) => { for (const p of passes || []) await codes.delete('p/' + p); };
  let r;
  if (op === 'revoke') {
    r = await edit(codes, code, (rec) => Object.assign(rec, { revoked: true, revokedAt: now, passes: [] }));
    if (r && r.before) await drop(r.before.passes);
  } else if (op === 'restore') {
    r = await edit(codes, code, (rec) => Object.assign(rec, { revoked: false, revokedAt: null }));
  } else if (op === 'signout') {
    r = await edit(codes, code, (rec) => Object.assign(rec, { passes: [] }));
    if (r && r.before) await drop(r.before.passes);
  } else if (op === 'extend') {
    const m = Math.floor(Number(d.months));
    if (!(m >= 1 && m <= 12)) return out(400, { error: 'Add 1 to 12 months.' });
    r = await edit(codes, code, (rec) => (rec.redeemedAt ? Object.assign(rec, { expiresAt: addMonths(Math.max(now, rec.expiresAt || 0), m) }) : { error: 'This code hasn’t been redeemed yet. Its 6 months start the day the student redeems it.' }));
    if (r && r.rec) for (const p of r.rec.passes || []) { const s = await codes.get('p/' + p, { type: 'json' }); if (s) await codes.setJSON('p/' + p, Object.assign(s, { expiresAt: r.rec.expiresAt })); }
  } else if (op === 'email') {
    const to = normEmail(d.email);
    if (to && !okEmail(to)) return out(400, { error: 'That email doesn’t look right.' });
    const cur = await codes.get('c/' + code, { type: 'json' });
    if (!cur) return out(404, { error: 'No code like that exists.' });
    if (!cur.redeemedAt) {
      r = await edit(codes, code, (rec) => (rec.redeemedAt ? { error: 'That code was just redeemed. Look it up again.' } : Object.assign(rec, { orderEmail: to })));
    } else {
      if (!to) return out(400, { error: 'Enter the new email address.' });
      if (to === cur.email) return out(400, { error: 'That’s already the email on this library.' });
      if (await codes.get('e/' + sha(to), { type: 'json' })) return out(409, { error: 'That email already has its own library.' });
      r = await edit(codes, code, (rec) => Object.assign(rec, { email: to, passes: [] }));
      if (r && r.before) { await codes.setJSON('e/' + sha(to), { code }); await codes.delete('e/' + sha(r.before.email)); await drop(r.before.passes); }
    }
  } else return out(400, { error: 'Bad request.' });
  if (!r) return out(404, { error: 'No code like that exists.' });
  if (r.error) return out(409, { error: r.error });
  await log(code, op === 'extend' ? { months: Math.floor(Number(d.months)) } : {});
  return out(200, { rec: view(r.rec) });
}

exports.handler = async (event) => {
  let codes, lib;
  if (TRIAL_DRAFT() && !hashKey()) {
    try {
      const [c0] = stores(event);
      await c0.set('meta/hk', crypto.randomBytes(32).toString('hex'), { onlyIfNew: true });
      draftKey = String((await c0.get('meta/hk')) || '');
    } catch (e) { console.log('trial key: ' + e.message); }
  }
  if (!hashKey()) { console.log('LIBRARY_HASH_SECRET is missing or shorter than 32 characters'); return out(503, { error: 'The study library isn’t available right now. Try again soon.' }); }
  try { [codes, lib] = stores(event); } catch (e) { return out(503, { error: 'The study library isn’t available right now. Try again soon.' }); }
  const q = event.queryStringParameters || {};
  const h = {}; for (const k of Object.keys(event.headers || {})) h[k.toLowerCase()] = event.headers[k];
  const ip = String(h['x-nf-client-connection-ip'] || h['client-ip'] || String(h['x-forwarded-for'] || '').split(',')[0] || 'unknown').trim();
  try {
    if (event.httpMethod === 'GET') {
      if (q.session_id) return await issue(codes, q.session_id);
      if (!q.list && !q.q && !q.ping && !q.embed && !q.page && !q.ptext) return out(400, { error: 'Bad request.' });
      const a = await access(codes, h);
      if (a.fail) return a.fail.statusCode === 401 ? withCookie(a.fail, setCookie('', 0)) : a.fail;
      if (q.ping) return out(200, { ok: true, expiresAt: a.p.expiresAt });
      if (q.list) {
        const idx = (await lib.get('index.json', { type: 'json' })) || {};
        const base = idx.videoBase || '';
        const url = (id) => (base ? base + id + '.mp4' : null);
        const poster = (id) => (base && idx.posters ? base + id + '.jpg' : null);
        /* With Bunny Stream set up, a video that has a Bunny ID is streamed instead: no file URL is listed, and the
           page asks for a signed link (?embed=) only when the student taps it. */
        const bunny = (id) => !!(streamOn() && streamId(idx, id));
        const item = (id) => (bunny(id) ? { stream: true, url: null, poster: poster(id) } : { url: streamOn() ? null : url(id), poster: poster(id) });  // with Bunny on, no file links at all
        const book = await lib.get('book/index.json', { type: 'json' });
        return out(200, {
          expiresAt: a.p.expiresAt, practice: idx.practice || [],
          book: book ? { title: book.title, pages: book.pages, w: book.w, h: book.h, toc: book.toc } : null,
          videos: (idx.videos || []).map((v) => Object.assign({}, v, item(v.id))),
          intro: idx.intro && (base || bunny(idx.intro)) ? Object.assign({ id: idx.intro }, item(idx.intro)) : null
        });
      }
      if (q.page || q.ptext) return await bookPage(codes, lib, a, q);
      if (q.embed) {
        /* A signed Bunny Stream player link for one video, good for a few minutes (only to open the player). */
        if (!/^[a-z0-9-]{1,60}$/.test(q.embed)) return out(400, { error: 'Unknown video.' });
        if (await limited(codes, 'embed', a.p.code, 120, 60 * MIN)) return out(429, { error: 'Too many video requests. Try again later.' });
        const idx = (await lib.get('index.json', { type: 'json' })) || {};
        const known = q.embed === idx.intro || (idx.videos || []).some((v) => v.id === q.embed);
        const guid = known && streamOn() ? streamId(idx, q.embed) : null;
        if (!guid) return out(404, { error: 'This video isn’t available yet.' });
        return out(200, { embed: signEmbed(guid, q.start === '1') });
      }
      if (!/^[a-z0-9-]{1,40}$/.test(q.q)) return out(400, { error: 'Unknown practice set.' });
      const set = await lib.get('q/' + q.q + '.json', { type: 'json' });
      return set ? out(200, set) : out(404, { error: 'That practice set isn’t available yet.' });
    }
    if (event.httpMethod !== 'POST') return out(405, { error: 'Method not allowed.' });
    if (h['stripe-signature']) return await webhook(codes, event, h['stripe-signature']);
    /* Only the site's own pages may post here (a forged request from another site is refused). */
    if (!h.origin || h.origin !== site(h).origin || !/^application\/json\b/i.test(String(h['content-type'] || ''))) return out(403, { error: 'Request refused.' });
    const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '');
    if (raw.length > 12000) return out(413, { error: 'Too much data.' });
    let d; try { d = JSON.parse(raw); } catch (e) { return out(400, { error: 'Bad request.' }); }
    if (!d || typeof d !== 'object') return out(400, { error: 'Bad request.' });
    const email = normEmail(d.email);
    if (d.action === 'trial') {
      /* Trial drafts only: hands out two codes in all (one to check the draft, one for the owner), right after the deploy. */
      if (!TRIAL_DRAFT()) return out(400, { error: 'Bad request.' });
      let slot = false;
      for (const n of [1, 2]) { const r = await codes.setJSON('meta/trial' + n, { at: Date.now() }, { onlyIfNew: true }); if (!(r && r.modified === false)) { slot = true; break; } }
      if (!slot) return out(403, { error: 'Request refused.' });
      const code = newCode();
      await codes.setJSON('c/' + code, { code, session: null, orderEmail: '', ids: ['trial'], created: Date.now(), email: null, redeemedAt: null, expiresAt: null, passes: [] }, { onlyIfNew: true });
      return out(200, { code: show(code) });
    }
    if (d.action === 'admin') return await admin(codes, ip, d);
    if (d.action === 'trial-admin') {
      /* Trial drafts only: makes the draft's own admin key and hands it out one time, right after the deploy. */
      if (!TRIAL_DRAFT()) return out(400, { error: 'Bad request.' });
      const key = crypto.randomBytes(30).toString('base64url');
      const r = await codes.setJSON('meta/ak', { key }, { onlyIfNew: true });
      return r && r.modified === false ? out(403, { error: 'Request refused.' }) : out(200, { key });
    }
    if (d.action === 'start') return await start(codes, ip, norm(d.code), email);
    if (d.action === 'signin') return await signin(codes, ip, email);
    if (d.action === 'verify') return await verify(codes, ip, email, d.otp);
    if (d.action === 'pk-options') return await pkOptions(codes, ip, h);
    if (d.action === 'pk-verify') return d.response && typeof d.response === 'object' ? await pkVerify(codes, ip, h, d.response) : out(400, { error: 'Bad request.' });
    if (d.action === 'pk-reg-options' || d.action === 'pk-reg-verify') {
      const a = await access(codes, h);
      if (a.fail) return a.fail;
      if (d.action === 'pk-reg-options') return await pkRegOptions(codes, a, h);
      return d.response && typeof d.response === 'object' ? await pkRegVerify(codes, a, h, d.response) : out(400, { error: 'Bad request.' });
    }
    if (d.action === 'signout') {
      const a = await access(codes, h);
      if (a.p) {
        await codes.delete('p/' + a.pass);
        const r = await codes.getWithMetadata('c/' + a.p.code, { type: 'json' });
        if (r && r.data) await codes.setJSON('c/' + a.p.code, Object.assign({}, r.data, { passes: (r.data.passes || []).filter((x) => x !== a.pass) }), { onlyIfMatch: r.etag });
      }
      return withCookie(out(200, { ok: true }), setCookie('', 0));
    }
    return out(400, { error: 'Bad request.' });
  } catch (e) {
    console.log('vcode error: ' + e.message);
    return out(502, { error: 'Something went wrong on our end. Try again in a minute.' });
  }
};
