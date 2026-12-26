/* STAT-RN: export and import study progress (localStorage) so it can move to another device.
 * Nothing leaves the device unless you save the file yourself. */
(function () {
  'use strict';
  var SKIP = /^statrn-(cart|pay|jump|section|tools-tab|product|shop|chapter|course)$/;
  function keep(k) { return /^statrn-/.test(k) && !SKIP.test(k); }
  var CSS = '.bkp{margin:0 auto 28px;max-width:1200px;padding:0 clamp(16px,4vw,48px);box-sizing:border-box}' +
    '.bkp-box{padding:20px 22px;border:1px solid #E1E5EB;border-radius:14px;background:#F7F8FA;display:flex;flex-direction:column;gap:12px}' +
    '.bkp h2{margin:0;font-family:"Space Grotesk",sans-serif;font-size:22px;color:#0F1B2D}.bkp p{margin:0;font-size:15px;line-height:1.55;color:#3D4757}' +
    '.bkp-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
    '.bkp button,.bkp label.bkp-b{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:10px;border:1.5px solid #0F1B2D;background:#0F1B2D;color:#fff;font:inherit;font-size:15px;font-weight:600;cursor:pointer}' +
    '.bkp label.bkp-b{background:#fff;color:#0F1B2D}.bkp input[type=file]{position:absolute;width:1px;height:1px;opacity:0}' +
    '.bkp label.bkp-b:focus-within,.bkp button:focus-visible{outline:3px solid #C8102E;outline-offset:2px}' +
    '.bkp-msg{font-size:14.5px;font-weight:600}.bkp-msg.bad{color:#9B0E24}.bkp-msg.ok{color:#1E7B4F}';

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function msg(t, ok) { var m = document.getElementById('bkp-msg'); if (m) { m.textContent = t; m.className = 'bkp-msg ' + (ok ? 'ok' : 'bad'); } }

  function exportIt() {
    var data = {}, n = 0;
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (keep(k)) { data[k] = localStorage.getItem(k); n++; } } } catch (e) { msg('Your browser blocked access to saved progress.'); return; }
    if (!n) { msg('Nothing to export yet. Study a little first.'); return; }
    var blob = new Blob([JSON.stringify({ app: 'STAT-RN', v: 1, saved: new Date().toISOString(), data: data })], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'statrn-progress-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    msg('Exported ' + n + ' saved items. Keep the file somewhere safe.', true);
  }

  function importIt(file) {
    if (!file) return;
    if (file.size > 3e6) { msg('That file is too big to be a STAT-RN backup.'); return; }
    var r = new FileReader();
    r.onload = function () {
      var j; try { j = JSON.parse(r.result); } catch (e) { msg('That file isn\'t a STAT-RN backup.'); return; }
      if (!j || j.app !== 'STAT-RN' || !j.data || typeof j.data !== 'object') { msg('That file isn\'t a STAT-RN backup.'); return; }
      var keys = Object.keys(j.data).filter(function (k) { return keep(k) && typeof j.data[k] === 'string'; });
      if (!keys.length) { msg('No progress found in that file.'); return; }
      if (!confirm('Replace the progress on this device with the ' + keys.length + ' items in this backup?')) return;
      try { keys.forEach(function (k) { localStorage.setItem(k, j.data[k]); }); } catch (e) { msg('Your browser ran out of space or blocked saving.'); return; }
      msg('Imported ' + keys.length + ' items. Reloading…', true);
      setTimeout(function () { location.reload(); }, 900);
    };
    r.readAsText(file);
  }

  function section() {
    var s = el('section', 'bkp'); s.__dcKeep = 1; /* the page redraws every second in a timed exam: without this the card blinks */ s.id = 'progress-backup'; s.setAttribute('aria-labelledby', 'bkp-h');
    var b = el('div', 'bkp-box');
    var h = el('h2', null, 'Back up your progress'); h.id = 'bkp-h'; b.appendChild(h);
    b.appendChild(el('p', null, 'Your scores, missed questions, flashcard schedule and case results are saved on this device only. Clearing your browser data erases them. Export a backup file, then import it here or on another device.'));
    var row = el('div', 'bkp-row');
    var ex = el('button', null, 'Export progress'); ex.type = 'button'; ex.setAttribute('data-bkp', 'export'); row.appendChild(ex);
    var lb = el('label', 'bkp-b', 'Import progress'); var f = el('input'); f.type = 'file'; f.accept = '.json,application/json'; f.setAttribute('data-bkp', 'import'); lb.appendChild(f); row.appendChild(lb);
    var m = el('span', 'bkp-msg'); m.id = 'bkp-msg'; m.setAttribute('role', 'status'); row.appendChild(m);
    b.appendChild(row); s.appendChild(b);
    return s;
  }

  function run() {
    if (document.getElementById('progress-backup')) return;
    var foot = document.querySelector('footer');
    if (!foot || !foot.parentNode) return;
    foot.parentNode.insertBefore(section(), foot);
  }

  /* document-level handlers survive a page re-render */
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-bkp="export"]'); if (t) exportIt(); });
  document.addEventListener('change', function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute('data-bkp') === 'import') { importIt(t.files && t.files[0]); t.value = ''; } });

  function boot() {
    if (!document.getElementById('bkp-css')) { var st = el('style'); st.id = 'bkp-css'; st.textContent = CSS; document.head.appendChild(st); }
    setTimeout(run, 0);
    var t = null;
    new MutationObserver(function () { if (t) return; t = setTimeout(function () { t = null; run(); }, 60); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
