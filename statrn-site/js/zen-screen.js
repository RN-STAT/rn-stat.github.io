/* Home page Zen Room card: a short silent loop of a Zen Room scene.
   The video has preload="none" and no autoplay, so nothing downloads until the card is on screen.
   It plays muted while on screen and pauses when it leaves or the tab is hidden.
   Reduced motion or Data Saver: no video at all, the still picture stays. The video stays hidden (CSS) until it
   has really started, so the picture shows meanwhile and browsers without script never show bare video controls.
   Only play() and pause() are used: the page re-renders itself and would undo changed attributes. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var still = function () { var c = navigator.connection; return (rm && rm.matches) || !!(c && c.saveData); };
  var io = null, v = null, seen = false;
  function play() {
    if (!v || !seen || still() || document.hidden) return;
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
    v.addEventListener('playing', function () { document.documentElement.classList.add('zs-play'); });
    io = io || new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.target !== v) return; seen = e.isIntersecting; if (seen) play(); else pause(); });
    }, { threshold: 0.25 });
    io.observe(v);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else play(); });
  if (rm) { var onRm = function () { if (rm.matches) pause(); else play(); }; if (rm.addEventListener) rm.addEventListener('change', onRm); else if (rm.addListener) rm.addListener(onRm); }
  function start() {
    bind();
    /* the page draws itself again after load; follow the card if its video is replaced */
    var root = document.getElementById('dc-root') || document.body;
    if (window.MutationObserver) new MutationObserver(function () { if (!v || !v.isConnected) bind(); }).observe(root, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
