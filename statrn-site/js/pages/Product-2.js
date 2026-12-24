/* Product page logic, from design/Product.dc.html */
DC.define('Product', class Component extends DCLogic {
  componentDidMount() {
    try { const id = window.localStorage.getItem('statrn-product'); const c = JSON.parse(window.localStorage.getItem('statrn-cart') || '[]'); this.setState({ id: id || null, cart: Array.isArray(c) ? c : [] }); } catch (e) {}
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
    const id = (st.id && CATALOG.some((x) => x.id === st.id)) ? st.id : (this.props.product ?? 'disease');
    const p = CATALOG.find((x) => x.id === id) || CATALOG[0];
    const img = st.img || 'cover';
    const open = (nid) => () => { try { window.localStorage.setItem('statrn-product', nid); } catch (e) {} this.setState({ id: nid, img: 'cover' }); };
    const added = cart.includes(p.id) || covered(cart, p.id);
    const b = BUNDLES.filter((x) => x.items.includes(p.id) && x.id !== 'bundle-complete')[0] || BUNDLES.find((x) => x.id === 'bundle-complete' && x.items.includes(p.id));
    const names = !b ? [] : b.items.map((i) => (CATALOG.find((x) => x.id === i) || {}).name).filter(Boolean);
    const bAdded = !!b && cart.includes(b.id);
    const stages = p.stage.split(' ');
    const related = CATALOG.filter((x) => x.id !== p.id && x.stage.split(' ').some((s) => stages.includes(s))).slice(0, 4);
    const thumbStyle = (on) => 'width: 100%; aspect-ratio: 1 / 1; height: auto; padding: 0; border-radius: 10px; overflow: hidden; cursor: pointer; background: #FFFFFF; border: ' + (on ? '2.5px solid #C8102E' : '1.5px solid #C5CCD6');
    return {
      p,
      hasBadge: !!p.badge,
      hasPitch: !!p.pitch,
      showTopPrice: !p.pitch,
      lead: p.story || p.what,
      points: p.pagePoints || p.points,
      hasMission: !!p.mission,
      priceText: '$' + p.price,
      printText: /cards/.test(p.format || '') && p.id === 'apcards' ? 'One card per page, fits 3 × 5 index cards' : 'Letter size, prints double-sided',
      mainImg: img === 'sample' ? p.sample : img === 'devices' ? p.devices : img === 'contents' ? p.contents : img === 'more' ? p.more : p.cover,
      mainAlt: p.name + (img === 'sample' ? ', sample page' : img === 'devices' ? ', shown on a laptop and a phone' : img === 'contents' ? ', ' + p.contentsLabel : img === 'more' ? ', ' + p.moreLabel : ', cover'),
      thumbs: [['cover', p.cover, 'Show cover'], ['devices', p.devices, 'Show it on a laptop and phone'], ['sample', p.sample, 'Show a sample page'], ['contents', p.contents, 'Show the ' + p.contentsLabel], ['more', p.more, 'Show the ' + p.moreLabel]].map(([k, src, label]) => ({ src, label, pressed: img === k ? 'true' : 'false', style: thumbStyle(img === k), pick: () => this.setState({ img: k }) })),
      added,
      addLabel: added ? (cart.includes(p.id) ? 'In your crash cart' : 'Included in a bundle in your crash cart') : 'Add to cart · $' + p.price,
      addStyle: 'min-height: 52px; padding: 0 28px; border-radius: 12px; border: 0; font: inherit; font-size: 17px; font-weight: 600; cursor: pointer; ' + (added ? 'background: #E1E5EB; color: #3D4757' : 'background: #C8102E; color: #FFFFFF'),
      add: () => this.setState({ cart: addToCart(cart, p.id) }),
      hasBundle: !!b,
      bundle: !b ? { add: () => {} } : { name: b.name, priceText: '$' + b.price, wasText: '$' + Number(b.was).toFixed(2), list: b.id === 'bundle-complete' ? 'All 10 STAT-RN PDFs' : names.join(', '), label: bAdded ? 'Bundle in cart' : 'Add bundle', add: () => this.setState({ cart: addToCart(cart, b.id) }) },
      related: related.map((x) => ({ name: x.name, cover: x.cover, priceText: '$' + x.price, open: open(x.id) }))
    };
  }
});
(function (C) { const base = C.prototype.renderVals; C.prototype.renderVals = function () {
  { const pid = !(this.state && this.state.id) && window.DC_PAGE && window.DC_PAGE.identity && window.DC_PAGE.identity['statrn-product']; if (pid) this.props = Object.assign({}, this.props, { product: pid }); }
  const v = base.call(this); const st = this.state || {}; const p = v.p;
  const S = window.STATRN_SHOP;
  v.paying = !!st.paying; v.payErr = !!st.payErr; v.payErrText = st.payErr || '';
  const pay = (ids) => { if (!S || st.paying) return; this.setState({ paying: true, payErr: '' }); S.start(ids).then((msg) => this.setState({ paying: false, payErr: msg })); };

  const soonOf = (o) => (o && o.available && Date.now() < Date.parse(o.available)) ? 'Incoming shift' : '';
  v.soonLabel = soonOf(p); v.canAdd = !v.soonLabel; v.isSoon = !!v.soonLabel;
  const ok = !!(S && S.isReady(p.id));
  v.hasCheckout = ok; v.noCheckout = !ok;
  v.buyLabel = st.paying ? 'Opening secure checkout…' : 'Check out now · $' + p.price;
  v.buyNow = () => pay([p.id]); v.wlProduct = p.name;
  v.wlOpen = !st.wlDone; v.wlDone = !!st.wlDone;
  v.joinWaitlist = () => this.setState({ wlDone: true });
  return v; }; })(DC.registry('Product'));
(function (C) { const dm = C.prototype.componentDidMount; C.prototype.componentDidMount = function () {
  if (dm) dm.call(this); this._shop = () => this.forceUpdate(); window.addEventListener('statrn-shop', this._shop); }; })(DC.registry('Product'));
