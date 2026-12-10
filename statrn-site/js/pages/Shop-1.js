/* Shop page logic, from design/Shop.dc.html */
DC.define('Shop', class Component extends DCLogic {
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
    const pick = st.stage || 'all';
    const cart = st.cart || [];
    const STAGES = [['all', 'Everything'], ['pre', 'Pre-nursing and A&P'], ['fund', 'Fundamentals and med-surg'], ['clin', 'OB and peds clinicals'], ['nclex', 'NCLEX prep']];
    const base = 'min-height: 44px; padding: 0 16px; border-radius: 999px; font: inherit; font-size: 14.5px; font-weight: 600; cursor: pointer; ';
    const open = (id) => () => { try { window.localStorage.setItem('statrn-product', id); } catch (e) {} };
    const bun = (id) => { const inCart = cart.includes(id); const b = BUNDLES.find((x) => x.id === id); return { added: inCart, label: inCart ? 'In your cart' : (id === 'b-all' ? 'Add the library' : 'Add the bundle'), add: () => this.setState({ cart: addToCart(cart, id) }) }; };
    return {
      stages: STAGES.map(([id, label]) => ({
        label,
        pressed: pick === id ? 'true' : 'false',
        style: base + (pick === id ? 'background: #0F1B2D; color: #FFFFFF; border: 1.5px solid #0F1B2D' : 'background: #FFFFFF; color: #0F1B2D; border: 1.5px solid #C5CCD6'),
        pick: () => this.setState({ stage: id })
      })),
      products: CATALOG.filter((p) => pick === 'all' || p.stage.split(' ').includes(pick)).map((p) => {
        const added = cart.includes(p.id) || covered(cart, p.id);
        return {
          ...p,
          price: '$' + p.price,
          hasBadge: !!p.badge,
          viewLabel: 'View ' + p.name,
          sampleLabel: 'See a free page from the ' + p.name + ' (opens in a new tab)',
          devAlt: p.name + ' shown on a laptop and a phone',
          bandColor: p.kind.startsWith('NCLEX') ? '#C8102E' : p.kind === 'FLASHCARDS' ? '#FFE58A' : '#0F1B2D',
          open: open(p.id),
          added,
          addLabel: added ? 'In cart' : 'Add to cart',
          addStyle: 'min-height: 44px; padding: 0 16px; border-radius: 10px; border: 0; font: inherit; font-weight: 600; cursor: pointer; ' + (added ? 'background: #E1E5EB; color: #3D4757' : 'background: #0F1B2D; color: #FFFFFF'),
          add: () => this.setState({ cart: addToCart(cart, p.id) })
        };
      }),
      bundle_clin: bun('b-clinical'),
      bundle_nclex: bun('b-nclex'),
      bundle_aplab: bun('b-aplab'),
      bundle_all: bun('b-all'),
      hasCart: cart.length > 0,
      cartPill: 'Cart (' + cart.length + ') · Check out',
      cartLinkText: cart.length ? 'Go to cart (' + cart.length + ')' : 'Go to cart'
    };
  }
});
(function (C) { const base = C.prototype.renderVals; C.prototype.renderVals = function () {
  const v = base.call(this); const st = this.state || {}; v.wlProduct = 'Merch';
  v.wlOpen = !st.wlDone; v.wlDone = !!st.wlDone;
  v.joinWaitlist = () => this.setState({ wlDone: true });
  return v; }; })(DC.registry('Shop'));
