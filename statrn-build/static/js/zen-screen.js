/* Home page Zen Room scenes: short silent loops of a Zen Room scene, in the Zen Room card and, on phones, the small
   square Zen window in the hero. Each video has preload="none" and no autoplay, so nothing downloads until it is on
   screen (the hero window is display:none on computers, so it never loads there).
   Each plays muted while on screen and pauses when it leaves or the tab is hidden.
   Reduced motion or Data Saver: no video at all, the still picture stays. A video stays hidden (CSS) until it has really
   started (html.zs-play for the card, html.zw-play for the window), so the picture shows meanwhile and browsers without
   script never show bare video controls.
   Only play() and pause() are used: the page re-renders itself and would undo changed attributes. */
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
      io.observe(el);
    }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pauseAll(); else playAll(); });
  if (rm) { var onRm = function () { if (rm.matches) pauseAll(); else playAll(); }; if (rm.addEventListener) rm.addEventListener('change', onRm); else if (rm.addListener) rm.addListener(onRm); }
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
