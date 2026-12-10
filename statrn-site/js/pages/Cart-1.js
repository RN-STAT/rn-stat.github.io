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
      const next = b ? cart.filter((c) => !b.items.includes(c) && !(id === 'b-all' && bundleOf(c))) : cart.slice();
      next.push(id); writeCart(next); return next;
    };

    const st = this.state || {};
    const cart = st.cart || [];
    const find = (id) => CATALOG.find((x) => x.id === id) || BUNDLES.find((x) => x.id === id);
    const lines = cart.map(find).filter(Boolean);
    const total = lines.reduce((s, x) => s + x.price, 0);
    const save = (next) => { writeCart(next); this.setState({ cart: next }); };
    return {
      empty: lines.length === 0,
      full: lines.length > 0,
      lines: lines.map((x) => {
        const b = !!x.items;
        const first = b ? CATALOG.find((c) => c.id === x.items[0]) : x;
        return { name: x.name, img: first.cover, priceText: '$' + x.price, detail: b ? x.items.length + ' products, save $' + (x.was - x.price) : x.format, remove: () => save(cart.filter((c) => c !== x.id)) };
      }),
      countText: lines.length === 1 ? '1 item' : lines.length + ' items',
      totalText: '$' + total,
      showUpsell: total > 99 && !cart.includes('b-all'),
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
    : someReady ? 'Not on sale yet: ' + notReady.map((x) => x.name).join(', ') + '. Remove ' + (notReady.length > 1 ? 'them' : 'it') + ' to check out the rest, or join the waitlist below.'
    : 'Checkout opens when the STAT-RN store launches. Join the waitlist and we will email you.';
  v.wlProduct = (notReady.length ? notReady : lines).map((x) => x.name).join(', ');
  v.wlOpen = !st.wlDone; v.wlDone = !!st.wlDone;
  v.joinWaitlist = () => this.setState({ wlDone: true });
  return v; }; })(DC.registry('Cart'));
(function (C) { const dm = C.prototype.componentDidMount; C.prototype.componentDidMount = function () {
  if (dm) dm.call(this); this._shop = () => this.forceUpdate(); window.addEventListener('statrn-shop', this._shop); }; })(DC.registry('Cart'));
