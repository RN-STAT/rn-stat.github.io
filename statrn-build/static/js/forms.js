/* Netlify Forms: send the waitlist and feedback forms without leaving the page,
   then show the design's own thank-you message. */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-nf-submit]') : null;
    if (!btn) return;
    var form = btn.closest('form');
    if (!form) return;
    e.preventDefault();
    e.stopPropagation();
    if (form.reportValidity && !form.reportValidity()) return;
    var err = form.querySelector('.nf-error');
    if (err) err.remove();
    btn.disabled = true;
    fetch(form.getAttribute('action') || '/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      if (form.getAttribute('name') === 'waitlist') { window.location.href = new URL(form.getAttribute('action'), window.location.href).href; return; }
      btn.disabled = false;
      var done = btn.__dcOn && btn.__dcOn.click;
      if (done) done({ target: btn, currentTarget: btn, preventDefault: function () {}, stopPropagation: function () {} });
    }).catch(function () {
      btn.disabled = false;
      var p = document.createElement('p');
      p.className = 'nf-error';
      p.setAttribute('role', 'alert');
      p.textContent = "That didn't go through. Check your connection and try again.";
      form.appendChild(p);
    });
  }, true);
})();
