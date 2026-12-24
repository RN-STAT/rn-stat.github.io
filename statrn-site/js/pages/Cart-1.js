/* Cart page logic, from design/Cart.dc.html */
DC.define('Cart', class Component extends DCLogic {
  componentDidMount() {
    try { const c = JSON.parse(window.localStorage.getItem('statrn-cart') || '[]'); this.setState({ cart: Array.isArray(c) ? c : [] }); } catch (e) {}
  }
  renderVals() {
    const CATALOG = window.STATRN_CATALOG;
    const BUNDLES = window.STATRN_BUNDLES;

    const readCart = () => { try { const c = JSON.parse(window.localStorage.getItem('statrn-cart') || '[]'); return Array.isArray(c) ? c : []; } catch (e) { return []; } };
    const writeCart = (c) => { try { window.localStorage.setItem('statrn-cart', JSON.stringify(c)); window.dispatchEvent(new Event('statrn-cart')); } catch (e) {} };
    const bundleOf = (id) => BUNDLES.find((b) => b.id === id);
    const covered = (cart, id) => cart.some((c) => { const b = bundleOf(c); return b && b.items.includes(id); });
    const addToCart = (cart, id) => {
      if (cart.includes(id) || covered(cart, id)) return cart;
      const b = bundleOf(id);
      const next = b ? cart.filter((c) => !b.items.includes(c) && !(bundleOf(c) && bundleOf(c).items.every((i) => b.items.includes(i)))) : cart.slice();
      next.push(id); writeCart(next); return next;
    };

    const st = this.state || {};
    const cart = st.cart || [];
    const find = (id) => CATALOG.find((x) => x.id === id) || BUNDLES.find((x) => x.id === id);
    const lines = cart.map(find).filter(Boolean);
    const total = lines.reduce((s, x) => s + x.price, 0);
    const codeBlue = () => {
      return; /* Owner: no sound in the shop or cart. */
      try {
        if (window.localStorage.getItem('statrn-sound') === '0') return;
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        const ctx = window.__statrnCodeCtx || (window.__statrnCodeCtx = new AC());
        if (ctx.state === 'suspended') ctx.resume();
        const t0 = ctx.currentTime + 0.02;
        window.__statrnCodeOsc = [];
        for (let i = 0; i < 4; i++) {
          const o = ctx.createOscillator(); const g = ctx.createGain();
          o.type = 'square'; o.frequency.value = i % 2 ? 660 : 880;
          const t = t0 + i * 0.25;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
          g.gain.setValueAtTime(0.07, t + 0.22); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
          o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.27); window.__statrnCodeOsc.push(o);
        }
      } catch (e) {}
    };
    const silence = () => { try { (window.__statrnCodeOsc || []).forEach((o) => { try { o.stop(); } catch (e) {} }); window.__statrnCodeOsc = []; } catch (e) {} this.setState({ ccMuted: true }); };
    const startCode = () => { this.setState({ ccCode: true, ccMuted: false }); clearTimeout(window.__statrnCodeT); window.__statrnCodeT = setTimeout(() => this.setState({ ccCode: false }), 3000); };
    const code = !!st.ccCode;
    const save = (next) => { writeCart(next); this.setState({ cart: next }); };
    const nProd = lines.reduce((n, x) => n + (x.items ? x.items.length : 1), 0);
    const ccLevel = nProd === 0 ? 0 : (cart.includes('b-all') || nProd >= CATALOG.length) ? 5 : Math.max(1, Math.min(4, Math.ceil(nProd * 4 / CATALOG.length)));
    return {
      ccCode: code, silence, cc0: !code && ccLevel === 0, cc1: !code && ccLevel === 1, cc2: !code && ccLevel === 2, cc3: !code && ccLevel === 3, cc4: !code && ccLevel === 4, cc5: !code && ccLevel === 5,
      ccLine: code ? (st.ccMuted ? 'Alarm silenced. Now restock that cart!' : 'Code blue! Tap the defib to silence the alarm.') : ccLevel === 0 ? 'Patient stable. Your crash cart is empty. Stock it up.' : ccLevel === 5 ? 'Fully stocked. You are ready for anything.' : 'You\u2019ve got this. Keep stocking your cart.',
      empty: lines.length === 0,
      full: lines.length > 0,
      lines: lines.map((x) => {
        const b = !!x.items;
        const first = b ? CATALOG.find((c) => c.id === x.items[0]) : x;
        return { name: x.name, img: first.cover, priceText: '$' + x.price, detail: b ? x.items.length + ' products, save $' + (x.was - x.price).toFixed(2) : x.format, remove: () => { save(cart.filter((c) => c !== x.id)); codeBlue(); startCode(); } };
      }),
      countText: lines.length === 1 ? '1 item' : lines.length + ' items',
      totalText: '$' + total.toFixed(2),
      showUpsell: BUNDLES.some((x) => x.id === 'b-all') && total > 99 && !cart.includes('b-all'),
      switchAll: () => save(['b-all'])
    };
  }
});
(function (C) { const base = C.prototype.renderVals; C.prototype.renderVals = function () {
  const v = base.call(this); const st = this.state || {};
  const S = window.STATRN_SHOP;
  v.paying = !!st.paying; v.payErr = !!st.payErr; v.payErrText = st.payErr || '';
  const pay = (ids) => { if (!S || st.paying) return; this.setState({ paying: true, payErr: '' }); S.start(ids).then((msg) => this.setState({ paying: false, payErr: msg })); };
  const all = window.STATRN_CATALOG.concat(window.STATRN_BUNDLES);
  const lines = (st.cart || []).map((id) => all.find((x) => x.id === id)).filter(Boolean);
  const notReady = lines.filter((x) => !(S && S.isReady(x.id)));
  const ready = lines.length > 0 && notReady.length === 0;
  v.oneCheckout = ready; v.noCheckout = !ready;
  v.payLabel = st.paying ? 'Opening secure checkout…' : 'Check out · ' + v.totalText;
  v.checkoutAll = () => pay(lines.map((x) => x.id));
  const someReady = S && S.ready && S.ready.length && notReady.length < lines.length;
  v.checkoutNote = ready ? 'You pay once for everything on Stripe’s secure checkout page. Your download links appear as soon as you pay.'
    : (S && S.ready && S.ready.length) ? 'Not on sale yet: ' + notReady.map((x) => x.name).join(', ') + '. ' + (someReady ? 'Remove ' + (notReady.length > 1 ? 'them' : 'it') + ' to check out the rest, or join the waitlist below.' : 'Join the waitlist below and we will email you when it opens.')
    : 'Checkout opens when the STAT-RN store launches. Join the waitlist and we will email you.';
  v.wlProduct = (notReady.length ? notReady : lines).map((x) => x.name).join(', ');
  v.wlOpen = !st.wlDone; v.wlDone = !!st.wlDone;
  v.joinWaitlist = () => this.setState({ wlDone: true });
  return v; }; })(DC.registry('Cart'));
(function (C) { const dm = C.prototype.componentDidMount; C.prototype.componentDidMount = function () {
  if (dm) dm.call(this); this._shop = () => this.forceUpdate(); window.addEventListener('statrn-shop', this._shop); }; })(DC.registry('Cart'));
