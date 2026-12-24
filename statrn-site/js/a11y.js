/* STAT-RN: "Skip to content" link for keyboard and screen reader users (WCAG 2.4.1). */
(function () {
  function add() {
    if (document.getElementById('srn-skip')) return;
    var h = document.querySelector('h1');
    if (!h) return;
    if (!h.id) h.id = 'srn-content';
    if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
    var a = document.createElement('a');
    a.id = 'srn-skip'; a.href = '#' + h.id; a.textContent = 'Skip to content';
    a.style.cssText = 'position:fixed;left:12px;top:-60px;z-index:10000;padding:12px 18px;background:#0F1B2D;color:#FFFFFF;font:600 16px/1.2 Inter,Arial,sans-serif;border-radius:10px;outline:3px solid #FFD84D;text-decoration:none;transition:top .15s';
    a.addEventListener('focus', function () { a.style.top = '12px'; });
    a.addEventListener('blur', function () { a.style.top = '-60px'; });
    a.addEventListener('click', function (e) { var t = document.getElementById(h.id) || document.querySelector('h1'); if (t) { e.preventDefault(); t.setAttribute('tabindex', '-1'); t.focus(); } });
    document.body.insertBefore(a, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(add, 0); });
  else setTimeout(add, 0);
})();
