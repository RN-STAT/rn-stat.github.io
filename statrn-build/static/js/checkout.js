/*
 * STAT-RN checkout (Stripe Checkout through a Netlify Function).
 * The function at /.netlify/functions/checkout says which products are on sale
 * (a Stripe price with a matching lookup key, and a PDF to deliver) and starts a
 * Stripe Checkout session for the whole cart. No card data ever touches this site.
 */
(function () {
  var FN = '/.netlify/functions/checkout';
  var KEY = 'statrn-ready';
  var shop = window.STATRN_SHOP = { ready: null };

  function done(ids) {
    shop.ready = ids || [];
    try { window.dispatchEvent(new Event('statrn-shop')); } catch (e) {}
  }

  shop.isReady = function (id) { return !!(shop.ready && shop.ready.indexOf(id) !== -1); };

  shop.load = function () {
    try {
      var c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (c && Date.now() - c.t < 5 * 60 * 1000) return done(c.ids);
    } catch (e) {}
    fetch(FN, { headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : { ready: [] }; })
      .then(function (d) {
        var ids = Array.isArray(d.ready) ? d.ready : [];
        try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), ids: ids })); } catch (e) {}
        done(ids);
      })
      .catch(function () { done([]); });
  };

  /* Resolves only on error (with a message); on success the page leaves for Stripe. */
  shop.start = function (ids) {
    return fetch(FN, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: ids }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (d) {
        if (d && d.url) { window.location.href = d.url; return new Promise(function () {}); }
        try { sessionStorage.removeItem(KEY); } catch (e) {}
        return (d && d.error) || 'Checkout could not start. Please try again in a minute.';
      })
      .catch(function () { return 'Checkout could not start. Check your connection and try again.'; });
  };

  shop.load();
})();
