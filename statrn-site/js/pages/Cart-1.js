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
  const all = window.STATRN_CATALOG.concat(window.STATRN_BUNDLES);
  const lines = (st.cart || []).map((id) => all.find((x) => x.id === id)).filter(Boolean);
  const ready = lines.length > 0 && lines.every((x) => x.checkoutUrl);
  v.oneCheckout = ready && lines.length === 1; v.multiCheckout = ready && lines.length > 1; v.noCheckout = !ready;
  v.checkoutUrl = v.oneCheckout ? lines[0].checkoutUrl : '';
  v.checkoutLines = lines.map((x) => ({ url: x.checkoutUrl, label: 'Check out ' + x.name + ' · $' + x.price }));
  v.checkoutNote = ready ? (lines.length > 1 ? 'Each item checks out on its own secure page, then you download it right away.' : 'You check out on a secure payment page, then download your PDFs right away.') : 'Checkout opens when the STAT-RN store launches. Join the waitlist and we will email you.';
  v.wlProduct = lines.map((x) => x.name).join(', ');
  v.wlOpen = !st.wlDone; v.wlDone = !!st.wlDone;
  v.joinWaitlist = () => this.setState({ wlDone: true });
  return v; }; })(DC.registry('Cart'));
