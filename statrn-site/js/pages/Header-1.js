/* Header page logic, from design/Header.dc.html */
DC.define('Header', class Component extends DCLogic {
  componentDidMount() {
    try {
      if (!window.__statrnSnd) {
        window.__statrnSnd = 1;
        const tone = (C, f, at, dur, type, vol) => { const o = C.createOscillator(), g = C.createGain(), t = C.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.006); g.gain.setValueAtTime(vol, t + dur - 0.012); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(g); g.connect(C.destination); o.start(t); o.stop(t + dur + 0.02); };
        const play = (kind) => {
          try {
            if (window.localStorage.getItem('statrn-sound') === '0') return;
            const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
            const C = window.__statrnAC || (window.__statrnAC = new AC()); if (C.state === 'suspended') C.resume();
            if (kind === 'monitor') { [0, 0.5, 1.0].forEach((at) => tone(C, 988, at, 0.13, 'sine', 0.09)); }
            else { tone(C, 2350, 0, 0.06, 'square', 0.025); tone(C, 2350, 0.1, 0.06, 'square', 0.025); }
          } catch (e) {}
        };
        document.addEventListener('click', (e) => {
          const el = e.target && e.target.closest ? e.target.closest('a, button, [role="button"], [role="tab"], summary') : null;
          if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true') return;
          const t = (el.textContent || '') + ' ' + (el.getAttribute('aria-label') || '');
          if (/check\s*-?\s*out|place (my )?order|pay now|complete (purchase|order)/i.test(t)) play('monitor');
        }, true);
      }
    } catch (e) {}
    /* "Find a topic": the search (js/topic-search.js) loads on first use, so pages do not wait for it */
    try {
      if (!window.__statrnFind) {
        window.__statrnFind = 1;
        const SRC = '/js/topic-search.js?v=224b6615cf';
        const need = (ok, no) => {
          if (window.STATRN_FIND) { if (ok) ok(); return; }
          let s = document.getElementById('srn-find-js');
          if (!s) { s = document.createElement('script'); s.id = 'srn-find-js'; s.src = SRC; s.addEventListener('error', () => s.remove()); document.head.appendChild(s); }
          if (ok) s.addEventListener('load', ok); if (no) s.addEventListener('error', no);
        };
        const at = (e) => (e.target && e.target.closest ? e.target.closest('[data-find]') : null);
        const MSG = 'Topic search did not load. Check your connection and try again.';
        document.addEventListener('pointerover', (e) => { if (at(e)) need(); });
        document.addEventListener('click', (e) => {
          const b = at(e); if (!b) return;
          if (window.STATRN_FIND || document.getElementById('crs-find-i')) { const i = document.getElementById('crs-find-i'); if (window.STATRN_FIND) window.STATRN_FIND.open(b); else i.focus({ preventScroll: true }); return; }
          /* phones open the keyboard only for a box that gets the focus in the tap itself: hold the typing until the search is here */
          const old = document.getElementById('srn-find-hold'); if (old) { old.focus(); return; }
          const h = document.createElement('input'); h.id = 'srn-find-hold'; h.setAttribute('aria-label', 'Find a topic');
          h.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px'; document.body.appendChild(h); h.focus();
          need(() => { window.STATRN_FIND.open(b, h.value); h.remove(); }, () => {
            h.remove(); const p = document.createElement('p'); p.setAttribute('role', 'alert'); p.textContent = MSG;
            p.style.cssText = 'position:fixed;left:16px;right:16px;top:16px;z-index:1100;max-width:440px;margin:0 auto;padding:14px 18px;border-radius:12px;background:#0F1B2D;color:#FFFFFF;font:600 16px/1.4 Inter,system-ui,sans-serif';
            document.body.appendChild(p); setTimeout(() => p.remove(), 7000); /* the row in the phone menu closes with the menu */ const f = b.classList.contains('hdr-find') ? document.querySelector('.hdr-menu') : b; if (f) f.focus();
          });
        });
        document.addEventListener('focusin', (e) => { if (e.target && e.target.id === 'crs-find-i') need(null, () => { const n = document.getElementById('crs-find-n'); if (n) n.textContent = MSG; }); });
        const hs = window.history.state; if (hs && (hs.crsPanel || hs.crsFind)) need(); /* back from a result: show the search again */
      }
    } catch (e) {}
    this._navClose = (e) => { try { const a = e.target && e.target.closest ? e.target.closest('a, [data-find]') : null; if (a && a.closest('.hdr-nav') && (this.state || {}).menu) this.setState({ menu: false, open: false }); } catch (err) {} };
    try { document.addEventListener('click', this._navClose); } catch (e) {}
    this._cart = () => { try { const c = JSON.parse(window.localStorage.getItem('statrn-cart') || '[]'); this.setState({ cartN: Array.isArray(c) ? c.length : 0 }); } catch (e) {} };
    this._cart();
    try { window.addEventListener('statrn-cart', this._cart); window.addEventListener('storage', this._cart); } catch (e) {}
    try { const on = window.localStorage.getItem('statrn-dark') === '1'; document.documentElement.classList.toggle('statrn-dark', on); if (on) this.setState({ dark: true }); } catch (e) {}
  }
  componentWillUnmount() {
    try { document.removeEventListener('click', this._navClose); } catch (e) {}
    try { window.removeEventListener('statrn-cart', this._cart); window.removeEventListener('storage', this._cart); } catch (e) {}
  }
  renderVals() {
    const st = this.state || {};
    const dark = !!st.dark;
    const open = !!st.open;
    const current = this.props.current ?? 'home';
    const course = this.props.course ?? '';
    const names = ['Anatomy & Physiology I', 'Anatomy & Physiology II', 'Pathophysiology', 'Pharmacology', 'Fundamentals', 'OB / Maternal-Newborn', 'Med-Surg I', 'Med-Surg II', 'Critical Care', 'Pediatrics', 'Mental Health'];
    const link = 'text-decoration: none; display: inline-flex; align-items: center; min-height: 44px; ';
    const active = link + 'color: #B3192E; font-weight: 600';
    const idle = link + 'color: #0F1B2D';
    const isCourse = current === 'course';
    return {
      open,
      toggle: () => this.setState({ open: !open }),
      menuOpen: !!st.menu,
      navClass: st.menu ? 'hdr-nav open' : 'hdr-nav',
      toggleMenu: () => this.setState({ menu: !st.menu }),
      homeStyle: current === 'home' ? active : idle,
      aboutStyle: current === 'about' ? active : idle,
      futureStyle: 'text-decoration: none; background: #FFFFFF; color: #0F1B2D; border: 1.5px solid ' + (current === 'futurern' ? '#C8102E' : '#C5CCD6') + '; padding: 8px 8px 8px 14px; border-radius: 8px; min-height: 44px; box-sizing: border-box; display: inline-flex; align-items: center; gap: 7px; font-weight: 700',
      futureCurrent: current === 'futurern' ? 'page' : 'false',
      shopStyle: current === 'shop' ? active : idle,
      shopCurrent: current === 'shop' ? 'page' : 'false',
      hasCart: !!st.cartN,
      cartCount: String(st.cartN || 0),
      cartLabel: st.cartN ? 'Cart, ' + st.cartN + (st.cartN === 1 ? ' item' : ' items') : 'Cart, empty',
      downloadsStyle: current === 'downloads' ? active : idle,
      toolsStyle: current === 'tools' ? active : idle,
      ppStyle: current === 'pathopharm' ? active : idle,
      ppCurrent: current === 'pathopharm' ? 'page' : 'false',
      dark, light: !dark,
      darkOn: dark ? 'true' : 'false',
      darkLabel: dark ? 'Switch to light mode' : 'Switch to dark mode',
      darkText: dark ? 'Light' : 'Dark',
      toggleDark: () => { const next = !dark; try { window.localStorage.setItem('statrn-dark', next ? '1' : '0'); document.documentElement.classList.toggle('statrn-dark', next); } catch (e) {} this.setState({ dark: next }); },
      coursesLabel: isCourse && course ? 'Courses: ' + ({ 'Anatomy & Physiology I': 'A&P I', 'Anatomy & Physiology II': 'A&P II', 'Pathophysiology': 'Patho', 'Pharmacology': 'Pharm', 'OB / Maternal-Newborn': 'OB', 'Pediatrics': 'Peds', 'Critical Care': 'Crit Care', 'Fundamentals': 'Fundamentals', 'Mental Health': 'Mental Health' }[course] || course) : 'Courses',
      coursesAria: isCourse && course ? 'Courses: ' + ({ 'Anatomy & Physiology I': 'A&P I', 'Anatomy & Physiology II': 'A&P II', 'Pathophysiology': 'Patho', 'Pharmacology': 'Pharm', 'OB / Maternal-Newborn': 'OB', 'Pediatrics': 'Peds', 'Critical Care': 'Crit Care', 'Fundamentals': 'Fundamentals', 'Mental Health': 'Mental Health' }[course] || course) + ' (' + course + ')' : 'Courses',
      coursesStyle: 'display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0; border: 0; background: transparent; font: inherit; font-size: 15px; cursor: pointer; ' + (isCourse ? 'color: #B3192E; font-weight: 600' : 'color: #0F1B2D; font-weight: 500'),
      courses: names.map((name) => {
        const here = isCourse && name === course;
        return {
          name,
          label: ({ 'Anatomy & Physiology I': 'A&P 1', 'Anatomy & Physiology II': 'A&P 2' })[name] || name,
          current: here ? 'page' : 'false',
          style: 'display: block; padding: 10px 16px; font-size: 15px; line-height: 1.4; text-decoration: none; ' + (here ? 'background: #FDECEE; color: #B3192E; font-weight: 600' : 'color: #0F1B2D'),
          pick: () => {
            try { window.localStorage.setItem('statrn-course', name); } catch (e) {}
            this.setState({ open: false });
            if (this.props.onPickCourse) this.props.onPickCourse(name);
          }
        };
      })
    };
  }
});
/* Courses menu: close on a click or tap outside it, and on Escape */
(function () { function openBtn() { return document.querySelector('.hdr-courses > button[aria-expanded="true"]'); }
  document.addEventListener('pointerdown', function (e) { var b = openBtn(); if (!b) return; var t = e.target; if (t && t.closest && t.closest('.hdr-courses')) return; b.click(); }, true);
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var b = openBtn(); if (b) { b.click(); b.focus(); } }); })();
document.addEventListener('pointerdown', function (e) { var a = e.target && e.target.closest && e.target.closest('.ppw'); if (!a) return; a.classList.remove('ppw-go'); void a.offsetWidth; a.classList.add('ppw-go'); setTimeout(function () { a.classList.remove('ppw-go'); }, 2200); });
(function (C) { const base = C.prototype.renderVals; C.prototype.renderVals = function () {
  const v = base.call(this); const n = Date.now();
  /* No sale bars. Holiday logos still show. */
  v.launchOn = false; v.launchNY = false; v.launchXmas = false;
  const ny = n >= Date.parse('2027-01-01T00:00:00-05:00') && n < Date.parse('2027-01-02T00:00:00-05:00');
  v.logoXmas = n >= Date.parse('2026-12-25T00:00:00-05:00') && n < Date.parse('2026-12-26T00:00:00-05:00'); v.logoNY = ny; v.logoHoliday = v.logoXmas || v.logoNY; v.logoNormal = !v.logoHoliday;
  return v; }; })(DC.registry('Header'));
