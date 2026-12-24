/*
 * GET  /.netlify/functions/checkout  -> { ready: [ids on sale] }
 * POST /.netlify/functions/checkout  { ids: [...] } -> { url } (Stripe Checkout, one payment for the cart)
 * Needs the STRIPE_SECRET_KEY environment variable in Netlify. Amounts come from products.json
 * on the server (Stripe product found by lookup key = product id), never from the browser.
 */
const S = require('./_stripe');

exports.handler = async (event) => {
  if (event.httpMethod === 'GET') {
    if (!S.configured()) { console.log('ready check: STRIPE_SECRET_KEY not usable (' + S.keyInfo() + '); expected sk_live_/rk_live_'); return S.json(200, { ready: [], status: 'key not usable', key: S.keyInfo() }); }
    try {
      const ids = S.allIds().filter(S.sellable);
      const prices = await S.pricesFor(ids);
      const mismatch = ids.filter((id) => prices[id] && prices[id].unit_amount !== Math.round(Number(S.priceOf(id)) * 100));
      // A Stripe price that differs from the store price is fine: checkout charges the store price (price_data).
      const ready = ids.filter((id) => prices[id]);
      if (mismatch.length) console.log('store price differs from Stripe price (charging store price): ' + mismatch.map((id) => id + ' stripe ' + prices[id].unit_amount + ' store ' + Math.round(Number(S.priceOf(id)) * 100)).join(', '));
      console.log('ready check: sellable=' + ids.join(',') + ' | found=' + ready.map((id) => id + ':' + prices[id].id + (prices[id].lookup_key ? '(lookup)' : '(product ' + prices[id].product + ')')).join(',') + ' | missing=' + ids.filter((id) => !prices[id]).join(','));
      const missing = ids.filter((id) => !prices[id]);
      let inStripe;
      if (missing.length) {
        // Names and prices only (they're public on the store anyway), to spot typos.
        try {
          const pr = await S.stripe('GET', '/products', { active: 'true', limit: '30', 'expand[]': 'data.default_price' });
          inStripe = pr.data.map((x) => x.name + ' = ' + (x.default_price && x.default_price.unit_amount != null ? '$' + (x.default_price.unit_amount / 100).toFixed(2) + ' ' + String(x.default_price.currency).toUpperCase() + (x.default_price.type === 'recurring' ? ' (recurring)' : '') : 'no default price'));
        } catch (e) { inStripe = 'could not list: ' + String(e.message || '').slice(0, 120); }
      }
      const amounts = {}; for (const id of ready.concat(mismatch)) amounts[id] = { stripe: prices[id].unit_amount / 100, store: Number(S.priceOf ? S.priceOf(id) : NaN) };
      return S.json(200, { ready, amounts, mismatch, status: 'ok', key: S.keyInfo(), missing, inStripe, mode: /_test_/.test(process.env.STRIPE_SECRET_KEY || process.env.STATRN || '') ? 'test' : 'live' }, { 'Cache-Control': 'public, max-age=60' });
    } catch (e) {
      console.log('ready check failed (key ' + S.keyInfo() + '): ' + e.message);
      return S.json(200, { ready: [], status: 'stripe error', key: S.keyInfo(), error: String(e.message || '').replace(/(sk|rk|pk)_(live|test)_[A-Za-z0-9*]+/g, '[key]').slice(0, 200) });
    }
  }
  if (event.httpMethod !== 'POST') return S.json(405, { error: 'Method not allowed' });
  if (!S.configured()) return S.json(503, { error: 'Checkout isn’t open yet. Join the waitlist and we’ll email you.' });

  let ids, embedded = false;
  try { const b = JSON.parse(event.body || '{}'); ids = b.ids; embedded = b.embedded === true; } catch (e) { ids = null; }
  if (!Array.isArray(ids) || !ids.length || ids.length > 30 || !ids.every((x) => typeof x === 'string')) return S.json(400, { error: 'Your cart is empty.' });
  ids = [...new Set(ids)];
  const unknown = ids.filter((id) => !S.data.products[id] && !S.data.bundles[id]);
  if (unknown.length) return S.json(400, { error: 'Some cart items no longer exist. Remove them and try again.' });

  // Don't charge twice for a product that's also inside a bundle in the cart.
  for (const b of ids.filter((id) => S.data.bundles[id])) {
    const dup = ids.filter((id) => id !== b && (S.data.bundles[b].items.includes(id) || (S.data.bundles[id] && S.data.bundles[id].items.some((i) => S.data.bundles[b].items.includes(i)))));
    if (dup.length) return S.json(409, { error: 'The ' + S.nameOf(b) + ' already includes ' + dup.map(S.nameOf).join(', ') + '. Remove ' + (dup.length > 1 ? 'those' : 'it') + ' from your cart so you don’t pay twice.' });
  }

  try {
    const prices = await S.pricesFor(ids.filter(S.sellable));
    const cents = (id) => Math.round(Number(S.priceOf(id)) * 100);
    const bad = ids.filter((id) => prices[id] && !(cents(id) >= 50 && cents(id) <= 50000));
    if (bad.length) { console.log('checkout blocked, bad store price: ' + bad.join(',')); return S.json(409, { error: 'We’re updating prices right now. Please try again in a few minutes.' }); }
    const missing = ids.filter((id) => !prices[id]);
    if (missing.length) return S.json(409, { error: 'Not on sale yet: ' + missing.map(S.nameOf).join(', ') + '. Remove ' + (missing.length > 1 ? 'them' : 'it') + ' to check out the rest.' });
    const base = S.siteUrl();
    const pk = (process.env.STRIPE_PUBLISHABLE_KEY || '').trim();
    const onSite = embedded && /^pk_(live|test)_/.test(pk);
    const params = {
      mode: 'payment',
      // The amount always comes from the server's own price list (products.json), never from the browser.
      // Same Stripe product as before; a matching Stripe price is used as-is, otherwise the store price is sent.
      line_items: ids.map((id) => prices[id].unit_amount === cents(id) && prices[id].currency === 'usd'
        ? { price: prices[id].id, quantity: 1 }
        : { price_data: { currency: 'usd', product: prices[id].product, unit_amount: cents(id) }, quantity: 1 }),
      allow_promotion_codes: 'true',
      payment_intent_data: { description: ('STAT-RN: ' + ids.map(S.nameOf).join(', ')).slice(0, 1000) },
      metadata: { ids: ids.join(',').slice(0, 500) }
    };
    if (onSite) {
      // Embedded Checkout: Stripe's secure payment form inside statrneducation.com/checkout/.
      params.ui_mode = 'embedded';
      params.return_url = base + '/order-complete/?session_id={CHECKOUT_SESSION_ID}';
    } else {
      params.success_url = base + '/order-complete/?session_id={CHECKOUT_SESSION_ID}';
      params.cancel_url = base + '/cart/';
    }
    const session = await S.stripe('POST', '/checkout/sessions', params);
    return S.json(200, onSite ? { clientSecret: session.client_secret, pk, ids } : { url: session.url });
  } catch (e) {
    console.error('checkout failed:', e.message);
    return S.json(502, { error: 'Checkout could not start. Please try again in a minute.' });
  }
};
// deployed 2026-12-11T08:59:01.343283
