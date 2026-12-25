/* Home page Zen Room scenes: short silent loops of a Zen Room scene, in the Zen Room card and, on phones, the small
   square Zen window in the hero. Each video has preload="none" and no autoplay, so nothing downloads until it is on
   screen (the hero window is display:none on computers, so it never loads there).
   Each plays muted while on screen and pauses when it leaves or the tab is hidden.
   Reduced motion or Data Saver: no video at all, the still picture stays. A video stays hidden (CSS) until it has really
   started (html.zs-play for the card, html.zw-play for the window), so the picture shows meanwhile and browsers without
   script never show bare video controls.
   The page re-renders itself after load and would undo changed attributes, so videos are bound again when replaced. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var still = function () { var c = navigator.connection; return (rm && rm.matches) || !!(c && c.saveData); };
  var vids = [], seen = [];
  function play(v) {
    var i = vids.indexOf(v);
    if (i < 0 || !seen[i] || still() || document.hidden) return;
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  function pause(v) { if (v && !v.paused) v.pause(); }
  function playAll() { vids.forEach(play); }
  function pauseAll() { vids.forEach(pause); }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var i = vids.indexOf(e.target); if (i < 0) return;
      seen[i] = e.isIntersecting; if (seen[i]) play(e.target); else pause(e.target);
    });
  }, { threshold: 0.25 });
  function bind() {
    /* forget videos the page has replaced, then follow the current ones */
    for (var i = vids.length - 1; i >= 0; i--) if (!vids[i].isConnected) { io.unobserve(vids[i]); vids.splice(i, 1); seen.splice(i, 1); }
    var els = document.querySelectorAll('video.zs-v');
    for (var j = 0; j < els.length; j++) {
      var el = els[j];
      if (vids.indexOf(el) >= 0) continue;
      el.muted = true; vids.push(el); seen.push(false);
      (function (cls) { el.addEventListener('playing', function () { document.documentElement.classList.add(cls); }); })(el.classList.contains('zw-v') ? 'zw-play' : 'zs-play');
      if (el.classList.contains('zw-v')) rotate(el);
      io.observe(el);
    }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pauseAll(); else playAll(); });
  if (rm) { var onRm = function () { if (rm.matches) pauseAll(); else playAll(); }; if (rm.addEventListener) rm.addEventListener('change', onRm); else if (rm.addListener) rm.addListener(onRm); }
  /* the hero window shows one scene after another: when a clip ends, the next scene's still is put under the video,
     the video fades out over it, then the next clip starts on top (its first frame matches the still) */
  var ZW = ['northern-lights', 'three-am-window', 'golden-water', 'sunset-shore', 'moonrise-meadow', 'fireside'], ZB = '/files/zen/window/zw-';
  /* the same scenes' names in the Zen Room's own list (its SCENES[].name). The room opens on the scene saved under
     statrn-zen-view, so tapping the window opens the scene it was showing */
  var ZN = ['northern lights', '3 a.m. window', 'golden water', 'sunset shore', 'moonrise meadow', 'fireplace'], zwK = 0;
  function rotate(v) {
    var k = 0, busy = false, dog = null, img = v.parentNode && v.parentNode.querySelector('img'), ext = v.canPlayType('video/webm; codecs="vp9"') ? '.webm' : '.mp4';
    zwK = 0; v.loop = false;
    function next() {
      if (busy || !v.isConnected) return; busy = true; clearTimeout(dog);
      k = (k + 1) % ZW.length; zwK = k;
      var still = new Image(), swap = function () {
        v.style.transition = 'opacity .9s ease'; v.style.opacity = '0';
        setTimeout(function () { busy = false; if (!v.isConnected) return; v.src = ZB + ZW[k] + ext; play(v); }, 900);
      };
      still.onload = function () { if (img) img.src = still.src; swap(); };
      still.onerror = swap;
      still.src = ZB + ZW[k] + '.jpg';
    }
    v.addEventListener('playing', function () {
      v.style.transition = 'none'; v.style.opacity = '1';
      /* move on even if a clip never reports its end */
      clearTimeout(dog); dog = setTimeout(function () { if (!v.paused) next(); }, 12000);
    });
    v.addEventListener('pause', function () { clearTimeout(dog); });
    v.addEventListener('ended', next);
    /* a clip that fails to load is skipped, so the window never gets stuck */
    v.addEventListener('error', function () { if (v.src) next(); });
  }
  /* tapping the hero window opens the Zen Room on the scene it was showing, with a smooth zoom: the window's current
     picture grows to fill the screen, then the Zen Room loads. Not under reduced motion, and not for a new-tab or modified click. */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.zw') : null;
    if (!a || e.defaultPrevented || e.button !== 0) return;
    try { localStorage.setItem('statrn-zen-view', ZN[zwK]); } catch (x) {}
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (rm && rm.matches)) return;
    e.preventDefault();
    var r = a.getBoundingClientRect(), href = a.href, ov = document.createElement('div'), v = a.querySelector('video'), pic = null;
    if (v && !v.paused && v.readyState >= 2 && v.videoWidth) {
      try { pic = document.createElement('canvas'); pic.width = v.videoWidth; pic.height = v.videoHeight; pic.getContext('2d').drawImage(v, 0, 0); } catch (x) { pic = null; }
    }
    if (!pic) { var im = a.querySelector('img'); if (im) { pic = new Image(); pic.src = im.currentSrc || im.src; } }
    ov.setAttribute('aria-hidden', 'true');
    ov.style.cssText = 'position:fixed;z-index:2147483000;overflow:hidden;background:#0F1B2D;pointer-events:none;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;border-radius:12px'
      + (document.documentElement.classList.contains('statrn-dark') ? ';filter:invert(1) hue-rotate(180deg)' : '');
    if (pic) { pic.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block'; ov.appendChild(pic); }
    document.body.appendChild(ov);
    /* the zoom is the transition, so switch off the site's own page-change fade for this one step */
    var vt = document.createElement('style'); vt.textContent = '@view-transition{navigation:none}'; document.head.appendChild(vt);
    var done = false, goTo = function () { if (done) return; done = true; location.assign(href); };
    var W = innerWidth, H = innerHeight;
    if (ov.animate) {
      var an = ov.animate([{ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '12px' },
        { left: '0px', top: '0px', width: W + 'px', height: H + 'px', borderRadius: '0px' }], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' });
      an.onfinish = goTo;
      /* the Zen Room opens on its dark welcome panel: the picture melts into the same navy as it fills the screen */
      if (pic && pic.animate) pic.animate([{ opacity: 1 }, { opacity: 1, offset: .5 }, { opacity: 0 }], { duration: 520, easing: 'ease-in', fill: 'forwards' });
    }
    setTimeout(goTo, 650);
    /* coming back with the Back button: take the overlay away */
    addEventListener('pageshow', function ps(ev) { if (ev.persisted) { if (ov.parentNode) ov.parentNode.removeChild(ov); if (vt.parentNode) vt.parentNode.removeChild(vt); } removeEventListener('pageshow', ps); });
  });
  /* on computers the Postcard button and the Zen Room card open the Zen Room in a new tab, so the study page stays
     open beside it. Phones keep one tab. Modified clicks keep their own meaning. */
  var wide = window.matchMedia ? window.matchMedia('(min-width: 700px)') : null;
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.zb-pc, a.zs-card') : null;
    if (!a || !wide || !wide.matches || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    /* if the browser blocks the new tab, the link simply opens here */
    /* one named Zen tab: a second click brings it back instead of stacking tabs, and the Zen Room can tell it was
       opened from here (window.name), so its "Back to STAT-RN" can close itself and land back on this tab */
    var w = window.open(a.href, 'statrn-zen');
    if (w) { try { w.opener = null; } catch (x) {} e.preventDefault(); }
  });
  function start() {
    bind();
    /* the page draws itself again after load; follow the videos if they are replaced */
    var root = document.getElementById('dc-root') || document.body;
    if (window.MutationObserver) new MutationObserver(function () {
      for (var i = 0; i < vids.length; i++) if (!vids[i].isConnected) { bind(); return; }
      if (document.querySelectorAll('video.zs-v').length !== vids.length) bind();
    }).observe(root, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
