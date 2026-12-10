/*
 * GET /.netlify/functions/order?session_id=cs_...        -> { email, items, paidIds }
 * GET /.netlify/functions/order?session_id=cs_...&id=ap1 -> the PDF (only if that order paid for it)
 * What a buyer may download is worked out from Stripe's record of the paid line items.
 */
const fs = require('fs');
const path = require('path');
const S = require('./_stripe');

const DAYS = 30;

exports.handler = async (event) => {
  const q = event.queryStringParameters || {};
  const sid = q.session_id || '';
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid)) return S.json(400, { error: 'This link is missing its order number.' });
  if (!S.configured()) return S.json(503, { error: 'The shop isn’t set up yet.' });

  let session, lines;
  try {
    session = await S.stripe('GET', '/checkout/sessions/' + sid);
    lines = await S.stripe('GET', '/checkout/sessions/' + sid + '/line_items', { limit: '100' });
  } catch (e) {
    return S.json(e.status === 404 ? 404 : 502, { error: e.status === 404 ? 'We couldn’t find that order.' : 'We couldn’t reach the payment service. Refresh in a minute.' });
  }
  if (session.payment_status !== 'paid' && session.payment_status !== 'no_payment_required') return S.json(402, { error: 'Payment not confirmed yet.' });
  if (Date.now() / 1000 - session.created > DAYS * 86400) return S.json(410, { error: 'These download links have expired. Contact us from the About page with your receipt and we’ll send new ones.' });

  const paidIds = lines.data.map((l) => l.price && l.price.lookup_key).filter(Boolean);
  const ids = S.entitled(paidIds);

  if (q.id) {
    if (!ids.includes(q.id)) return S.json(403, { error: 'That file isn’t part of this order.' });
    const file = S.data.products[q.id].file;
    const buf = fs.readFileSync(path.join(__dirname, 'private', file));
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="' + file.replace(/[^\w .&()-]/g, '') + '"',
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex'
      },
      body: buf.toString('base64'),
      isBase64Encoded: true
    };
  }
  return S.json(200, {
    email: (session.customer_details && session.customer_details.email) || '',
    items: ids.map((id) => ({ id, name: S.data.products[id].name })),
    paidIds
  });
};
