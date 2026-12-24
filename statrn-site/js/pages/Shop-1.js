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
      const next = b ? cart.filter((c) => !b.items.includes(c) && !(bundleOf(c) && bundleOf(c).items.every((i) => b.items.includes(i)))) : cart.slice();
      next.push(id); writeCart(next); return next;
    };

    const st = this.state || {};
    const pick = st.stage || 'all';
    const cart = st.cart || [];
    const STAGES = [];
    const base = 'min-height: 44px; padding: 0 16px; border-radius: 999px; font: inherit; font-size: 14.5px; font-weight: 600; cursor: pointer; ';
    const open = (id) => () => { try { window.localStorage.setItem('statrn-product', id); } catch (e) {} };
    const bun = (id) => { const inCart = cart.includes(id); const b = BUNDLES.find((x) => x.id === id); return { added: inCart, label: inCart ? 'In your crash cart' : 'Add bundle to cart', add: () => this.setState({ cart: addToCart(cart, id) }) }; };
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
    const find = (id) => CATALOG.find((x) => x.id === id) || BUNDLES.find((x) => x.id === id);
    const lines = cart.map(find).filter(Boolean);
    const total = lines.reduce((n, x) => n + x.price, 0);
    const save = (next) => { writeCart(next); this.setState({ cart: next, coNote: false }); };
    const nProd = lines.reduce((n, x) => n + (x.items ? x.items.length : 1), 0);
    const ccLevel = nProd === 0 ? 0 : (cart.includes('b-all') || nProd >= CATALOG.length) ? 5 : Math.max(1, Math.min(4, Math.ceil(nProd * 4 / CATALOG.length)));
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
      bundle_cs: bun('bundle-clinical-survival'),
      bundle_cmp: bun('bundle-complete'),
      hasCart: cart.length > 0,
      ccCode: code, silence, cc0: !code && ccLevel === 0, cc1: !code && ccLevel === 1, cc2: !code && ccLevel === 2, cc3: !code && ccLevel === 3, cc4: !code && ccLevel === 4, cc5: !code && ccLevel === 5,
      ccLine: code ? (st.ccMuted ? 'Alarm silenced. Now restock that cart!' : 'Code blue! Tap the defib to silence the alarm.') : ccLevel === 0 ? 'Patient stable. Your crash cart is empty. Stock it up.' : ccLevel === 5 ? 'Fully stocked. You are ready for anything.' : 'You\u2019ve got this. Keep stocking your cart.',
      empty: lines.length === 0,
      full: lines.length > 0,
      lines: lines.map((x) => { const bb = !!x.items; const first = bb ? CATALOG.find((c) => c.id === x.items[0]) : x; return { name: x.name, img: first.cover, priceText: '$' + x.price, detail: bb ? x.items.length + ' products, save $' + (x.was - x.price).toFixed(2) : x.format, remove: () => { save(cart.filter((c) => c !== x.id)); codeBlue(); startCode(); } }; }),
      countText: lines.length === 1 ? '1 item' : lines.length + ' items',
      totalText: '$' + total.toFixed(2),
      showUpsell: BUNDLES.some((x) => x.id === 'b-all') && total > 99 && !cart.includes('b-all'),
      switchAll: () => save(['b-all']),
      checkout: () => this.setState({ coNote: true }),
      coNote: !!st.coNote,
      mbarText: 'Crash cart: ' + (lines.length === 1 ? '1 item' : lines.length + ' items') + ' · $' + total.toFixed(2),
      cartLinkText: 'See your crash cart'
    };
  }
});
(function (C) { const base = C.prototype.renderVals; C.prototype.renderVals = function () {
  const v = base.call(this); const st = this.state || {}; v.wlProduct = 'Merch';
  v.wlOpen = !st.wlDone; v.wlDone = !!st.wlDone;
  v.joinWaitlist = () => this.setState({ wlDone: true });
  const S = window.STATRN_SHOP;
  v.paying = !!st.paying; v.payErr = !!st.payErr; v.payErrText = st.payErr || '';
  const pay = (ids) => { if (!S || st.paying) return; this.setState({ paying: true, payErr: '' }); S.start(ids).then((msg) => this.setState({ paying: false, payErr: msg })); };
  const soonOf = (o) => (o && o.available && Date.now() < Date.parse(o.available)) ? 'Incoming shift' : '';
  v.products = (v.products || []).map((p) => { const sl = soonOf(p); return sl ? Object.assign({}, p, { added: true, addLabel: sl, add: () => {},
    addStyle: 'min-height: 44px; padding: 0 16px; border-radius: 10px; border: 1.5px solid #E0B800; font: inherit; font-weight: 700; background: #FFF3C4; color: #0F1B2D; cursor: default' }) : p; });
  let ids = []; try { ids = JSON.parse(localStorage.getItem('statrn-cart') || '[]'); } catch (e) {}
  const all = window.STATRN_CATALOG.concat(window.STATRN_BUNDLES);
  const notReady = ids.filter((id) => !(S && S.isReady(id))).map((id) => (all.find((x) => x.id === id) || {}).name).filter(Boolean);
  const ready = ids.length > 0 && notReady.length === 0;
  v.coLabel = st.paying ? 'Opening secure checkout…' : 'Check out · ' + v.totalText;
  v.checkout = ready ? () => pay(ids) : () => this.setState({ coNote: true });
  v.coNoteText = (S && S.ready && S.ready.length)
    ? 'Not on sale yet: ' + notReady.join(', ') + '. ' + (notReady.length < ids.length ? 'Remove ' + (notReady.length > 1 ? 'them' : 'it') + ' to check out the rest.' : 'Remove it to check out.')
    : 'Checkout opens when the STAT-RN store launches. Your crash cart is saved on this device.';
  return v; }; })(DC.registry('Shop'));
(function (C) { const dm = C.prototype.componentDidMount; C.prototype.componentDidMount = function () {
  if (dm) dm.call(this); this._shop = () => this.forceUpdate(); window.addEventListener('statrn-shop', this._shop); }; })(DC.registry('Shop'));
