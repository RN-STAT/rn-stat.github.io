/*
 * GET /.netlify/functions/order?session_id=cs_...        -> { email, items, paidIds }
 * GET /.netlify/functions/order?session_id=cs_...&id=ap1 -> the PDF (only if that order paid for it)
 * What a buyer may download is worked out from Stripe's record of the paid line items.
 *
 * The PDFs are split over several functions running this same file (order, order2, order3), because
 * Netlify allows 50 MB per function. products.json says which one holds each PDF ("fn", default
 * "order"). Asked for a PDF it doesn't hold, a function answers 302 to the one that does, and that
 * function checks the payment with Stripe again: the redirect itself proves nothing.
 */
const fs = require('fs');
const path = require('path');
const S = require('./_stripe');

/* This function's own name: the deploy script writes _fn.json into each zip. Without it (local tests), "order". */
let SELF = 'order';
try { SELF = require('./_fn.json').name || SELF; } catch (e) { /* no _fn.json: "order" */ }
const fnOf = (id) => { const f = S.data.products[id].fn; return /^order\d*$/.test(f || '') ? f : 'order'; };

/* Download links work for 14 days after purchase, the same as the refund window. */
const DAYS = 14;

/* Files are streamed (Netlify allows 20 MB streamed vs 6 MB buffered), so the larger guides download in full. */
const core = async (event) => {
  const q = event.queryStringParameters || {};
  const sid = q.session_id || '';
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid)) return S.json(400, { error: 'This link is missing its order number.' });
  if (!S.configured()) return S.json(503, { error: 'The shop isn’t set up yet.' });

  let session, lines;
  try {
    session = await S.stripe('GET', '/checkout/sessions/' + sid);
    lines = await S.stripe('GET', '/checkout/sessions/' + sid + '/line_items', { limit: '100', 'expand[0]': 'data.price.product' });
  } catch (e) {
    return S.json(e.status === 404 ? 404 : 502, { error: e.status === 404 ? 'We couldn’t find that order.' : 'We couldn’t reach the payment service. Refresh in a minute.' });
  }
  if (session.payment_status !== 'paid' && session.payment_status !== 'no_payment_required') return S.json(402, { error: 'Payment not confirmed yet.' });
  if (Date.now() / 1000 - session.created > DAYS * 86400) return S.json(410, { error: 'These download links expired 14 days after your purchase. Email help@statrneducation.com with your receipt if you need help.' });

  // What was bought: the ids our checkout function stored on the session (set server-side),
  // else each paid line's price lookup key or its "statrn_<id>" product.
  const fromMeta = ((session.metadata && session.metadata.ids) || '').split(',').filter((id) => S.data.products[id] || S.data.bundles[id]);
  const fromLines = lines.data.map((l) => {
    const p = l.price || {}; const prod = p.product && typeof p.product === 'object' ? p.product : { id: p.product || '' };
    return p.lookup_key || (/^statrn_/.test(prod.id) ? prod.id.slice(7) : '') || (/^statrn_/.test(prod.name || '') ? prod.name.slice(7) : '');
  }).filter(Boolean);
  const paidIds = fromMeta.length ? fromMeta : fromLines;
  const ids = S.entitled(paidIds);

  if (q.id) {
    if (!ids.includes(q.id)) return S.json(403, { error: 'That file isn’t part of this order.' });
    const file = S.data.products[q.id].file;
    const full = path.join(__dirname, 'private', file);
    if (!fs.existsSync(full) && fnOf(q.id) !== SELF) {
      return {
        statusCode: 302,
        headers: {
          Location: '/.netlify/functions/' + fnOf(q.id) + '?session_id=' + encodeURIComponent(sid) + '&id=' + encodeURIComponent(q.id),
          'Cache-Control': 'private, no-store',
          'X-Robots-Tag': 'noindex'
        },
        body: ''
      };
    }
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Length': String(fs.statSync(full).size),
        'Content-Disposition': 'attachment; filename="' + file.replace(/[^\w .&()-]/g, '') + '"',
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex'
      },
      file: full
    };
  }
  return S.json(200, {
    email: (session.customer_details && session.customer_details.email) || '',
    items: ids.map((id) => ({ id, name: S.data.products[id].name })),
    paidIds,
    expiresAt: new Date((session.created + DAYS * 86400) * 1000).toISOString()
  });
};

/* Deployed with invocation_mode=stream, Netlify runs this on AWS Lambda response streaming. */
if (typeof awslambda !== 'undefined' && awslambda.streamifyResponse) {
  const { pipeline } = require('stream/promises');
  exports.handler = awslambda.streamifyResponse(async (event, responseStream) => {
    const { body, file, ...meta } = await core(event);
    const out = awslambda.HttpResponseStream.from(responseStream, meta);
    if (file) await pipeline(fs.createReadStream(file), out);
    else { out.write(body || ''); out.end(); }
  });
} else {
  /* Buffered fallback (local tests). */
  exports.handler = async (event) => {
    const { file, ...r } = await core(event);
    return file ? Object.assign(r, { body: fs.readFileSync(file).toString('base64'), isBase64Encoded: true }) : r;
  };
}
