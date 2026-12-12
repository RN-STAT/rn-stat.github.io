/* Pathopharm page logic, from design/Pathopharm.dc.html */
DC.define('Pathopharm', class Component extends DCLogic {
  renderVals() {
    return {
      openPatho: () => { try { window.localStorage.setItem('statrn-course', 'Pathophysiology'); } catch (e) {} }
    };
  }
});
(function () {
  function go() {
    var h = location.hash; if (!/^#v-[a-z0-9-]+$/.test(h)) return;
    var n = 0, t = setInterval(function () {
      var el = document.getElementById(h.slice(1));
      if (el || ++n > 40) { clearInterval(t); if (!el) return;
        el.style.scrollMarginTop = '110px';
        el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        el.style.transition = 'box-shadow .4s'; el.style.boxShadow = '0 0 0 4px #FF5A6E';
        setTimeout(function () { el.style.boxShadow = ''; }, 2600); }
    }, 100);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('hashchange', go);
  // Weekly Friday releases: a card with data-rel shows its drop date until then (same schedule as Study tools).
  function gate() {
    var cs = document.querySelectorAll('.pp-card[data-rel]'); if (!cs.length) return false;
    cs.forEach(function (c) {
      var t = Date.parse(c.getAttribute('data-rel')); if (!(t > Date.now()) || c.getAttribute('data-gated')) return;
      c.setAttribute('data-gated', '1');
      var v = c.querySelector('video'), d = new Date(t).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'America/New_York' });
      if (v) { var b = document.createElement('div'); var p = v.getAttribute('poster');
        b.setAttribute('role', 'img'); b.setAttribute('aria-label', 'Video coming ' + d);
        b.style.cssText = 'aspect-ratio:9/16;max-height:420px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#fff;text-align:center;background:#0F1B2D' + (p ? ' url(' + p + ') center/cover' : '') + ';background-blend-mode:multiply;font-family:Space Grotesk,sans-serif';
        b.innerHTML = '<span style="background:#C8102E;border-radius:999px;padding:6px 14px;font-weight:700;letter-spacing:1px;font-size:13px;text-transform:uppercase">New video drops</span><span style="font-size:24px;font-weight:700;background:rgba(15,27,45,.8);padding:2px 10px;border-radius:8px">' + d + ' · 12 pm ET</span>';
        v.replaceWith(b); }
      c.querySelectorAll('details').forEach(function (x) { x.style.display = 'none'; });
    });
    return true;
  }
  var gn = 0, gt = setInterval(function () { if (gate() || ++gn > 60) clearInterval(gt); }, 100);
})();

(function () {
  var mq = window.matchMedia('(min-width: 900px)'), dlg = null, opener = null;
  function build() {
    var st = document.createElement('style');
    st.textContent = '.ppm{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(15,27,45,.8);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:ppmIn .18s ease-out}.ppm[hidden]{display:none}'
      + '.ppm-box{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px}'
      + '.ppm-v video{display:block;height:min(80vh,880px);width:auto;max-width:86vw;aspect-ratio:9/16;object-fit:contain;background:#000;border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.45)}'
      + '.ppm-t{margin:0;color:#fff;font:600 17px Inter,system-ui,sans-serif;text-align:center}'
      + '.ppm-x{position:absolute;top:0;right:-60px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#0F1B2D;font:700 22px/44px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}'
      + '.ppm-x:hover{background:#FDECEE;color:#B3192E}.ppm-x:focus-visible{outline:3px solid #FF5A6E;outline-offset:3px}'
      + 'html.statrn-dark .ppm{filter:invert(1) hue-rotate(180deg)}html.statrn-dark .ppm video{filter:none}'
      + '@keyframes ppmIn{from{opacity:0}to{opacity:1}}@media (prefers-reduced-motion:reduce){.ppm{animation:none}}';
    document.head.appendChild(st);
    dlg = document.createElement('div');
    dlg.className = 'ppm'; dlg.hidden = true;
    dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
    dlg.innerHTML = '<div class="ppm-box"><button type="button" class="ppm-x" aria-label="Close video" title="Close (Esc)">\u2715</button><div class="ppm-v"></div><p class="ppm-t"></p></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    dlg.querySelector('.ppm-x').addEventListener('click', close);
  }
  function open(v) {
    if (!dlg) build();
    opener = v;
    var c = v.cloneNode(true);
    c.removeAttribute('preload'); c.setAttribute('autoplay', ''); c.autoplay = true; c.setAttribute('playsinline', '');
    var box = dlg.querySelector('.ppm-v'); box.innerHTML = ''; box.appendChild(c);
    var card = v.closest('.pp-card'), h = card && card.querySelector('h2, h3');
    dlg.querySelector('.ppm-t').textContent = h ? h.textContent : (v.getAttribute('data-title') || '');
    dlg.setAttribute('aria-label', v.getAttribute('aria-label') || 'Video');
    dlg.hidden = false; document.documentElement.style.overflow = 'hidden';
    dlg.querySelector('.ppm-x').focus();
    var pr = c.play(); if (pr && pr.catch) pr.catch(function () {});
  }
  function close() {
    if (!dlg || dlg.hidden) return;
    var c = dlg.querySelector('video'); if (c) c.pause();
    dlg.querySelector('.ppm-v').innerHTML = '';
    dlg.hidden = true; document.documentElement.style.overflow = '';
    if (opener && opener.focus) opener.focus();
  }
  document.addEventListener('click', function (e) {
    var v = e.target;
    if (!mq.matches || !v || v.tagName !== 'VIDEO' || !v.closest || !v.closest('.pp-card, .pp-vid')) return;
    e.preventDefault(); e.stopPropagation(); v.pause(); open(v);
  }, true);
  document.addEventListener('play', function (e) {
    var v = e.target;
    if (v && v.tagName === 'VIDEO') {
      var all = document.querySelectorAll('video');
      for (var i = 0; i < all.length; i++) if (all[i] !== v && !all[i].paused && !all[i].loop) all[i].pause();
    }
    if (!mq.matches || !v || v.tagName !== 'VIDEO' || !v.closest || !v.closest('.pp-card, .pp-vid')) return;
    v.pause(); open(v);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (!dlg || dlg.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      var x = dlg.querySelector('.ppm-x'), v = dlg.querySelector('video');
      if (e.shiftKey && document.activeElement === x) { e.preventDefault(); v.focus(); }
      else if (!e.shiftKey && document.activeElement === v) { e.preventDefault(); x.focus(); }
    }
  });
})();
/* Pause a playing video once it scrolls mostly off the screen (inline videos only, not the pop-up or looping ones). */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      var v = en.target;
      if (en.intersectionRatio < 0.25 && !v.paused) v.pause();
      if (v.paused) io.unobserve(v);
    });
  }, { threshold: [0, 0.25] });
  document.addEventListener('play', function (e) {
    var v = e.target;
    if (!v || v.tagName !== 'VIDEO' || v.loop || (v.closest && v.closest('.ppm'))) return;
    io.observe(v);
  }, true);
})();
