/*
 * Quiz each other rooms: two phones share one game by a 5-letter code.
 * POST /.netlify/functions/room                 { state }        -> create  { code, rev, state }
 * GET  /.netlify/functions/room?code=ABCDE                        -> read    { code, rev, state }
 * POST /.netlify/functions/room?code=ABCDE      { rev, state }   -> update  (409 + current game if rev is stale)
 * Games hold only the quiz setup, score and optional first names, and are deleted after 24 hours.
 */
const crypto = require('crypto');
const { setEnvironmentContext, getStore } = require('@netlify/blobs');

const ALPH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const TTL = 24 * 3600 * 1000, MAX = 20000;
const H = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
const out = (s, b) => ({ statusCode: s, headers: H, body: JSON.stringify(b) });
const newCode = () => Array.from({ length: 5 }, () => ALPH[crypto.randomInt(ALPH.length)]).join('');

exports.handler = async (event) => {
  let store;
  try {
    /* Like connectLambda, plus the uncached URL that strong (always up to date) reads need. */
    const c = JSON.parse(Buffer.from(event.blobs || '', 'base64').toString('utf8'));
    const h = event.headers || {};
    setEnvironmentContext({ deployID: h['x-nf-deploy-id'], siteID: h['x-nf-site-id'], edgeURL: c.url, uncachedEdgeURL: c.url_uncached, primaryRegion: c.primary_region, token: c.token });
    store = getStore({ name: 'quiz-rooms', consistency: 'strong' });
  }
  catch (e) { return out(503, { error: 'Two-phone games are not available right now. Try one phone.' }); }
  const q = event.queryStringParameters || {};
  const code = String(q.code || '').toUpperCase();
  if (code && !/^[A-Z2-9]{5}$/.test(code)) return out(400, { error: 'That code does not look right. It has 5 letters and numbers.' });
  const load = async () => {
    const r = await store.getWithMetadata(code, { type: 'json' });
    if (!r || !r.data) return null;
    if (Date.now() - (r.data.created || 0) > TTL) { await store.delete(code); return null; }
    return r;
  };
  try {
    if (event.httpMethod === 'GET') {
      if (q.ready) { await store.get('_ping'); return out(200, { ok: true }); }
      if (!code) return out(400, { error: 'Missing code.' });
      const r = await load();
      return r ? out(200, r.data) : out(404, { error: 'No game with that code. Ask your partner for a new one.' });
    }
    if (event.httpMethod !== 'POST') return out(405, { error: 'Method not allowed.' });
    const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '');
    if (raw.length > MAX) return out(413, { error: 'Too much data.' });
    let d; try { d = JSON.parse(raw); } catch (e) { return out(400, { error: 'Bad request.' }); }
    if (!d || typeof d.state !== 'object' || Array.isArray(d.state)) return out(400, { error: 'Bad request.' });
    if (!code) {
      for (let i = 0; i < 8; i++) {
        const c = newCode(), rec = { code: c, created: Date.now(), rev: 1, state: d.state };
        const res = await store.setJSON(c, rec, { onlyIfNew: true });
        if (!res || res.modified !== false) return out(200, rec);
      }
      return out(503, { error: 'Could not make a code. Try again.' });
    }
    const r = await load();
    if (!r) return out(404, { error: 'This game ended or expired.' });
    if (d.rev !== r.data.rev) return out(409, r.data);
    const rec = Object.assign({}, r.data, { rev: r.data.rev + 1, state: d.state, updated: Date.now() });
    const res = await store.setJSON(code, rec, { onlyIfMatch: r.etag });
    if (res && res.modified === false) { const cur = await load(); return out(409, cur ? cur.data : rec); }
    return out(200, rec);
  } catch (e) {
    console.error('room error', e && e.message);
    return out(500, { error: 'Something went wrong. Try again.' });
  }
};
