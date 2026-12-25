/* STAT-RN chapter pages: "Last updated" date and a "Report an error" form under the chapter title.
 * Reports go to Netlify Forms (form "error-report"); no email address is shown on the site.
 * The UPDATED map is filled in at build time: { course-slug: "Month YYYY" }. */
(function () {
  'use strict';
  var UPDATED = {"*":"December 2026"};
  var m = /^\/([a-z0-9-]+)\/chapter-(\d+)\/$/.exec(location.pathname);
  if (!m) return;
  var when = UPDATED[m[1]] || UPDATED['*'];
  var CSS = '.chx{display:flex;flex-direction:column;gap:10px}' +
    '.chx-line{display:flex;flex-wrap:wrap;align-items:center;gap:0 14px;font-size:14px;color:#4A5566}' +
    '.chx-line b{font-weight:600;color:#2A3546}' +
    '.chx button.chx-open,.chx a.chx-files{display:inline-flex;align-items:center;min-height:40px;padding:0 4px;border:0;background:none;font:inherit;font-size:14px;font-weight:600;color:#B3192E;text-decoration:underline;cursor:pointer}' +
    '.chx a.chx-files{display:none}' +
    '@media (max-width:1023px){.chx a.chx-files{display:inline-flex}}' +
    '.chx{scroll-margin-top:100px}.chx-form{display:flex;flex-direction:column;gap:10px;padding:16px;border:1px solid #E1E5EB;border-left:5px solid #C8102E;border-radius:12px;background:#fff}' +
    '.chx-form label{font-size:15px;font-weight:600;color:#0F1B2D}' +
    '.chx-form p{margin:0;font-size:14px;line-height:1.5;color:#4A5566}' +
    '.chx-form textarea{min-height:110px;padding:10px 12px;border:1.5px solid #C5CCD6;border-radius:8px;font:inherit;font-size:16px;color:#0F1B2D;background:#fff;resize:vertical;box-sizing:border-box;width:100%}' +
    '.chx-row{display:flex;flex-wrap:wrap;gap:10px}' +
    '.chx-form button{min-height:44px;padding:0 18px;border-radius:8px;font:inherit;font-size:15px;font-weight:600;cursor:pointer}' +
    '.chx-send{border:0;background:#C8102E;color:#fff}' +
    '.chx-cancel{border:1.5px solid #C5CCD6;background:#fff;color:#0F1B2D}' +
    '.chx-msg{font-size:15px;font-weight:600;color:#1E6B3A}' +
    '.chx-msg.err{color:#B3192E}' +
    '.chx button:focus-visible,.chx a:focus-visible,.chx textarea:focus-visible{outline:3px solid #C8102E;outline-offset:2px}';


  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var box = null;

  function build() {
    var b = el('div', 'chx'); b.id = 'chx';
    var line = el('div', 'chx-line');
    var d = el('span'); d.appendChild(document.createTextNode('Last updated: ')); d.appendChild(el('b', null, when)); line.appendChild(d);
    var fl = el('a', 'chx-files', 'Chapter files ↓'); fl.href = '#chx-files'; line.appendChild(fl);
    var open = el('button', 'chx-open', 'Report an error'); open.type = 'button';
    open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'chx-form');
    line.appendChild(open); b.appendChild(line);

    var f = el('form', 'chx-form'); f.id = 'chx-form'; f.hidden = true; f.setAttribute('name', 'error-report'); f.noValidate = true;
    var lab = el('label', null, 'What looks wrong?'); lab.htmlFor = 'chx-what'; f.appendChild(lab);
    f.appendChild(el('p', null, 'Tell us the section and what should change. A source helps (guideline, drug guide). Please don\'t include patient details or personal information.'));
    var ta = el('textarea'); ta.id = 'chx-what'; ta.name = 'what'; ta.maxLength = 1500; ta.required = true; f.appendChild(ta);
    var msg = el('div', 'chx-msg'); msg.setAttribute('role', 'status'); msg.setAttribute('aria-live', 'polite');
    var row = el('div', 'chx-row');
    var send = el('button', 'chx-send', 'Send report'); send.type = 'submit';
    var cancel = el('button', 'chx-cancel', 'Cancel'); cancel.type = 'button';
    row.appendChild(send); row.appendChild(cancel); f.appendChild(row); f.appendChild(msg);
    b.appendChild(f);

    function toggle(show) { f.hidden = !show; open.setAttribute('aria-expanded', String(show)); if (show) { msg.textContent = ''; msg.className = 'chx-msg'; ta.focus(); } }
    open.addEventListener('click', function () { toggle(f.hidden); });
    cancel.addEventListener('click', function () { toggle(false); open.focus(); });
    fl.addEventListener('click', function (e) {
      var t = document.querySelector('.ch-files'); if (!t) return;
      e.preventDefault(); t.id = 'chx-files'; t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = ta.value.trim();
      if (text.length < 5) { msg.className = 'chx-msg err'; msg.textContent = 'Please describe the error in a few words.'; ta.focus(); return; }
      var cur = document.querySelector('button[aria-current="step"]');
      var h1 = document.querySelector('h1');
      var data = { 'form-name': 'error-report', 'bot-field': '', page: location.pathname, chapter: h1 ? h1.textContent.trim() : '', section: cur ? cur.textContent.trim() : '', what: text };
      var body = Object.keys(data).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(data[k]); }).join('&');
      send.disabled = true; msg.className = 'chx-msg'; msg.textContent = 'Sending…';
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
        .then(function (r) { if (!r.ok) throw new Error(r.status); ta.value = ''; msg.textContent = 'Thank you! We\'ll check it and fix it if needed.'; })
        .catch(function () { msg.className = 'chx-msg err'; msg.textContent = 'That didn\'t send. Check your connection and try again.'; })
        .then(function () { send.disabled = false; });
    });
    return b;
  }

  function place() {
    var h1 = document.querySelector('#dc-root h1') || document.querySelector('h1');
    if (!h1) return;
    if (!box) box = build();
    var free = h1.parentNode.querySelector('.ch-free'), at = free || h1;
    if (at.nextElementSibling !== box) at.parentNode.insertBefore(box, at.nextSibling);
  }
  var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  /* The "Spot an error? Report it" link at the end of the chapter opens this same form. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('article a[href*="#feedback"]');
    if (!a || !box) return;
    e.preventDefault(); e.stopPropagation();
    var f = box.querySelector('form'), o = box.querySelector('.chx-open');
    box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (f.hidden) o.click(); else box.querySelector('textarea').focus({ preventScroll: true });
  }, true);
  function start() {
    place();
    var root = document.getElementById('dc-root') || document.body, busy = false;
    new MutationObserver(function () { if (busy) return; busy = true; setTimeout(function () { busy = false; if (!document.getElementById('chx')) place(); }, 50); })
      .observe(root, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* Notebook paper: pictures, tables and sticky notes end on a ruled line so the writing after them stays on the lines. */
(function () {
  var G = 34, SEL = '.svf, div[style*="overflow-x"], svg, div[style*="dashed"], div[style*="flex-wrap: wrap; gap: 24px"], section[style*="flex-wrap"]', busy = false, BASE = window.WeakMap ? new WeakMap() : null;
  function post(el, out) { for (var c = el.firstElementChild; c; c = c.nextElementSibling) { if (c.tagName !== 'TABLE' && c.tagName !== 'svg') post(c, out); if (c.matches(SEL) && !(c.parentElement.closest('.svf, svg, table, div[style*="dashed"], div[style*="FFF2A8"]'))) out.push(c); } return out; }
  function bottom(c, nb) { var y = c.offsetHeight, e = c; while (e && e !== nb) { y += e.offsetTop; e = e.offsetParent; } return y; }
  function snap(nb) {
    if (!BASE || !nb.offsetHeight) return;
    var cards = post(nb, []), i, c, cs, base, y, pad, need, now;
    pad = parseFloat(getComputedStyle(nb).paddingTop) || 0;
    for (i = 0; i < cards.length; i++) {
      c = cards[i];
      if (!BASE.has(c)) { if (c.style.marginBottom) c.style.marginBottom = ''; BASE.set(c, parseFloat(getComputedStyle(c).marginBottom) || 0); }
      base = BASE.get(c); cs = getComputedStyle(c); now = parseFloat(cs.marginBottom) || 0;
      if (c.tagName !== 'svg' && typeof c.offsetHeight === 'number' && cs.transform !== 'none') y = bottom(c, nb) - pad;
      else y = c.getBoundingClientRect().bottom - nb.getBoundingClientRect().top - pad;
      if (!(y > 0)) continue;
      need = base + ((G - ((y + base) % G)) % G);
      if (Math.abs(need - now) > 0.05) c.style.marginBottom = need.toFixed(2) + 'px';
    }
  }
  function run() {
    if (busy) return; busy = true;
    requestAnimationFrame(function () { busy = false; var n = document.querySelectorAll('.nb'); for (var i = 0; i < n.length; i++) snap(n[i]); });
  }
  window.STATRN_nbSnap = run;
  if (document.readyState !== 'loading') run(); else document.addEventListener('DOMContentLoaded', run);
  addEventListener('load', run); addEventListener('resize', run);
  document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IMG' && e.target.closest && e.target.closest('.nb')) run(); }, true);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  if (window.MutationObserver) new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) { var t = ms[i].target; if (t && t.nodeType === 1 && (t.classList.contains('nb') || t.closest('.nb') || (ms[i].type === 'childList' && t.querySelector && t.querySelector('.nb')))) { run(); return; } }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
})();

/* One quiet line at the very end of each free chapter: the matching printable guide in the shop.
 * No pop-up, no price, nothing before the student finishes the chapter. */
(function () {
  'use strict';
  var m = /^\/([a-z0-9-]+)\/chapter-(\d+)\/$/.exec(location.pathname);
  if (!m) return;
  var G = {
    disease: ['Disease Survival Guide', 'The 74 most-tested diseases, one page each, made to print.'],
    pharmguide: ['Pharm Survival Guide', '45 must-know drug classes, one page each, made to print.'],
    ap1: ['A&P I Lab Booklet', 'All 12 A&P I labs, 223 structures to find, plus a mock practical.'],
    ap2: ['A&P II Lab Booklet', 'All 12 A&P II labs, 183 structures to find, plus a mock practical.'],
    ob: ['OB Survival Guide', '73 must-know OB topics, from first visit to first feed, made to print.'],
    peds: ['Peds Survival Guide', '86 must-know peds topics by body system, made to print.'],
    priority: ['Priority Guide for the NCLEX-RN\u00AE', '31 strategy topics: who first, what first, who can do it.'],
    mh: ['Mental Health Survival Guide', '51 must-know psych topics, one page each, plus 8 NGN cases.'],
    templates: ['Clinical Templates pack', '23 fill-in sheets for clinical days: brain sheets, SBAR, head-to-toe and care plans.', 'Heading to clinical? The ']
  };
  /* Chapters where the clinical-day sheets fit better than the course guide. */
  var OV = { fundamentals: { 1: 'templates', 2: 'templates', 6: 'templates', 7: 'templates' }, 'med-surg-1': { 3: 'templates' }, 'ob-maternal-newborn': { 9: 'templates', 11: 'templates' }, pediatrics: { 4: 'templates', 19: 'templates', 20: 'templates' } };
  var BY = {
    'anatomy-physiology-1': 'ap1', 'anatomy-physiology-2': 'ap2', pathophysiology: 'disease',
    pharmacology: 'pharmguide', fundamentals: 'disease', 'med-surg-1': 'disease', 'med-surg-2': 'disease',
    'critical-care': 'priority', 'mental-health': 'mh', 'ob-maternal-newborn': 'ob', pediatrics: 'peds'
  };
  var id = (OV[m[1]] && OV[m[1]][+m[2]]) || BY[m[1]], g = id && G[id];
  if (!g) return;
  var CSS = '.chs{max-width:880px;margin:0 auto 48px;padding:0 32px;box-sizing:border-box}' +
    '.chs p{margin:0;padding:14px 16px;border:1px solid #E1E5EB;border-radius:12px;background:#F7F8FA;font-size:15px;line-height:1.5;color:#4A5566}' +
    '.chs b{color:#0F1B2D;font-weight:600}' +
    '.chs a{display:inline-flex;align-items:center;min-height:40px;font-weight:600;color:#B3192E;text-decoration:underline}' +
    '.chs a:focus-visible{outline:3px solid #C8102E;outline-offset:2px}' +
    '@media (max-width:600px){.chs{padding:0 16px}}';
  var box = null;
  function build() {
    var d = document.createElement('aside'); d.className = 'chs'; d.id = 'chs'; d.setAttribute('aria-label', 'Printable guide');
    var p = document.createElement('p');
    p.appendChild(document.createTextNode(g[2] || 'Want this course on paper? The '));
    var b = document.createElement('b'); b.textContent = g[0]; p.appendChild(b);
    p.appendChild(document.createTextNode(' has ' + g[1].charAt(0).toLowerCase() + g[1].slice(1) + ' '));
    var a = document.createElement('a'); a.href = '/shop/' + id + '/'; a.textContent = 'See sample pages \u2192'; p.appendChild(a);
    d.appendChild(p); return d;
  }
  function place() {
    var nav = document.querySelector('#dc-root nav[aria-label="Chapter navigation"]');
    if (!nav) return;
    if (!box) box = build();
    if (nav.nextElementSibling !== box) nav.parentNode.insertBefore(box, nav.nextSibling);
  }
  function start() {
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    place();
    var root = document.getElementById('dc-root') || document.body, busy = false;
    new MutationObserver(function () { if (busy) return; busy = true; setTimeout(function () { busy = false; if (!document.getElementById('chs') || (box && box.previousElementSibling !== document.querySelector('#dc-root nav[aria-label="Chapter navigation"]'))) place(); }, 50); })
      .observe(root, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* "Sections read": tells the page when the student reaches the end of the section on screen.
 * It counts when the end of the notes stays in view, or is passed after at least 15 seconds in the notes, so a jump to the quiz doesn't count. */
(function () {
  var used = false, since = 0, cur = '', t = null;
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (e) { addEventListener(e, function () { used = true; }, { passive: true }); });
  function look(still) {
    var nb = document.querySelector('.nb'); if (!nb || !used || !window.STATRN_secEnd) return;
    var tab = document.querySelector('.sec-tabs [aria-current="step"]'), key = tab ? tab.textContent : '';
    if (key !== cur) { cur = key; since = 0; }
    var r = nb.getBoundingClientRect(), h = innerHeight;
    if (!since && r.top < h && r.bottom > h) since = Date.now();
    if (r.bottom <= h && ((still && r.bottom > 0) || (since && Date.now() - since > 15000))) window.STATRN_secEnd();
  }
  addEventListener('scroll', function () { look(false); clearTimeout(t); t = setTimeout(function () { look(true); }, 600); }, { passive: true });
})();
