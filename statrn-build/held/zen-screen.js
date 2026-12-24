/* Home page Zen screen: a silent looping clip of a Zen Room scene.
   The clip has preload="none", so nothing downloads until the card scrolls into view.
   It plays muted while on screen and pauses when it leaves. Reduced motion or
   Data Saver keeps the still poster. No Zen Room code runs on the home page. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var still = function () { var c = navigator.connection; return (rm && rm.matches) || !!(c && c.saveData); };
  var io = null, v = null, seen = false;
  function play() {
    if (!v || still() || document.hidden) return;
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  function pause() { if (v && !v.paused) v.pause(); }
  function bind() {
    var el = document.querySelector('video.zs-v');
    if (!el || el === v) return;
    if (v && io) io.unobserve(v);
    v = el; v.muted = true; seen = false;
    io = io || new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.target !== v) return; seen = e.isIntersecting; if (seen) play(); else pause(); });
    }, { threshold: 0.2 });
    io.observe(v);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else if (seen) play(); });
  if (rm) { var onRm = function () { if (rm.matches) pause(); else if (seen) play(); }; if (rm.addEventListener) rm.addEventListener('change', onRm); else if (rm.addListener) rm.addListener(onRm); }
  function start() {
    bind();
    /* the page renders itself again on start; follow the card if it is replaced */
    var root = document.getElementById('dc-root');
    if (root && window.MutationObserver) new MutationObserver(function () { if (!v || !v.isConnected) bind(); }).observe(root, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
