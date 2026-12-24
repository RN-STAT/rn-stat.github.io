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

/* Landmark: mark the page content (around the h1, outside header and footer) as main (WCAG 1.3.1). */
(function () {
  function mark() {
    if (document.querySelector('main,[role="main"]')) return;
    var h = document.querySelector('h1'); if (!h) return;
    var hd = document.querySelector('header'), ft = document.querySelector('footer'), n = h;
    while (n.parentElement && n.parentElement !== document.body && !(hd && n.parentElement.contains(hd)) && !(ft && n.parentElement.contains(ft))) n = n.parentElement;
    if (n !== document.body && !(hd && n.contains(hd)) && !(ft && n.contains(ft))) n.setAttribute('role', 'main');
  }
  /* Enter or Space works on custom buttons (role=button), like the cart alarm. */
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('role') === 'button' && !/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) {
      e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    }
  });
  function go() { mark(); var r = document.getElementById('dc-root'); if (r && window.MutationObserver) { var q; new MutationObserver(function () { clearTimeout(q); q = setTimeout(mark, 50); }).observe(r, { childList: true, subtree: false }); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 0); });
  else setTimeout(go, 0);
})();
