/*
 * Page-visit counting (privacy-friendly, no cookies).
 *
 * Netlify Analytics counts visits on the server, so it needs nothing here. If you'd
 * rather use GoatCounter (free for personal sites): sign up at goatcounter.com, then
 * paste your site code below, for example GOATCOUNTER_CODE = 'statrn'.
 */
var GOATCOUNTER_CODE = '';

(function () {
  if (!GOATCOUNTER_CODE) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
