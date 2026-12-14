/* STAT-RN: links Next Gen case studies into course pages, chapter pages and the Videos page.
 * The case list is filled in at build time from ngn.js. */
(function () {
  'use strict';
  var D = [{"id":"sepsis","title":"Pneumonia that turns into sepsis","course":"Med-Surg I","video":"sepsis","links":[["med-surg-1",5],["med-surg-2",10]]},{"id":"preeclampsia","title":"Headache at 34 weeks","course":"OB","video":"ob-preeclampsia","links":[["ob-maternal-newborn",4]]},{"id":"bronchiolitis","title":"Infant with RSV bronchiolitis","course":"Peds","video":"peds-respiratory-distress","links":[["pediatrics",21]]},{"id":"dka","title":"Vomiting with type 1 diabetes","course":"Med-Surg II","video":"dka","links":[["med-surg-2",1]]},{"id":"pph","title":"Heavy bleeding after birth","course":"OB","video":"ob-postpartum-hemorrhage","links":[["ob-maternal-newborn",10]]},{"id":"digoxin","title":"Seeing halos on digoxin","course":"Pharmacology","video":"digoxin","links":[["pharmacology",4],["med-surg-1",6]]},{"id":"stroke","title":"Sudden slurred speech","course":"Critical Care","video":"stroke","links":[["med-surg-2",4],["critical-care",8]]},{"id":"aki","title":"Kidneys shutting down after a stomach bug","course":"Med-Surg I","video":"aki","links":[["med-surg-1",8],["critical-care",10]]},{"id":"heart-failure","title":"Can't breathe lying down","course":"Critical Care","video":"heart-failure","links":[["critical-care",5],["med-surg-1",6]]},{"id":"peds-dehydration","title":"Toddler with vomiting and diarrhea","course":"Peds","video":"peds-dehydration","links":[["pediatrics",22]]},{"id":"opioid-overdose","title":"Too sleepy on a PCA pump","course":"Pharmacology","video":"opioids","links":[["pharmacology",3],["med-surg-1",3]]},{"id":"warfarin","title":"Bruises and a high INR on warfarin","course":"Pharmacology","video":"anticoagulants","links":[["pharmacology",6]]},{"id":"pulmonary-embolism","title":"Sudden shortness of breath after hip surgery","course":"Med-Surg I","video":"ms1-pulmonary-embolism","links":[["med-surg-1",5],["pharmacology",6]]},{"id":"tbi","title":"Head injury with rising pressure","course":"Critical Care","video":"increased-icp","links":[["med-surg-2",3],["critical-care",8]]},{"id":"varices","title":"Vomiting blood with cirrhosis","course":"Critical Care","video":"cirrhosis","links":[["med-surg-1",10],["critical-care",10]]}];
  var NGN = '/study-tools/next-gen/';
  var CSS = '.ngx{margin:0 auto 28px;max-width:1200px;padding:0 clamp(16px,4vw,48px);box-sizing:border-box}' +
    '.ngx-box{padding:20px 22px;border:1px solid #E1E5EB;border-left:5px solid #C8102E;border-radius:14px;background:#fff;display:flex;flex-direction:column;gap:12px}' +
    '.ngx-k{font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#B3192E}' +
    '.ngx h2{margin:0;font-family:"Space Grotesk",sans-serif;font-size:22px;line-height:1.25;color:#0F1B2D}' +
    '.ngx p{margin:0;font-size:15px;line-height:1.55;color:#3D4757}' +
    '.ngx-list{display:flex;flex-wrap:wrap;gap:10px}' +
    '.crs-find{display:flex;flex-direction:column;gap:6px;margin-top:4px}.crs-find-l{font-size:14px;font-weight:600;color:#0F1B2D}' +
    '.crs-find input{width:100%;min-height:48px;padding:0 14px;border:1.5px solid #8A94A3;border-radius:10px;background:#fff;color:#0F1B2D;font:inherit;font-size:16px;box-sizing:border-box}.crs-find input:focus-visible{outline:3px solid #1F5FA8;outline-offset:2px}' +
    '.crs-find-n{margin:0;min-height:0;font-size:14px;color:#3A4657}' +
    '.dl-jump{display:flex;flex-direction:column;gap:10px;padding:18px 20px;border:1px solid #E1E5EB;border-radius:14px;background:#fff}.dl-jump-k{font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#B3192E}' +
    '.dl-jump-r{display:flex;flex-wrap:wrap;gap:8px}.dl-jump-r a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1.5px solid #C5CCD6;border-radius:999px;background:#fff;color:#0F1B2D;font-size:15px;font-weight:600;text-decoration:none}.dl-jump-r a:hover{border-color:#C8102E}.dl-jump-r a:focus-visible{outline:3px solid #C8102E;outline-offset:2px}' +
    '.crs-unit-s{display:flex;align-items:center;gap:10px;min-height:44px;margin-top:8px;cursor:pointer;list-style:none;border-radius:8px}.crs-unit-s::-webkit-details-marker{display:none}' +
    '.crs-unit-s::before{content:"";flex:none;width:8px;height:8px;border-right:2px solid #B3192E;border-bottom:2px solid #B3192E;transform:rotate(-45deg);transition:transform .15s}.crs-unit[open]>.crs-unit-s::before{transform:rotate(45deg)}' +
    '.crs-unit-s:focus-visible{outline:3px solid #C8102E;outline-offset:2px}.crs-unit-n{margin-left:auto;font-size:13px;color:#5B6676;white-space:nowrap}@media (prefers-reduced-motion:reduce){.crs-unit-s::before{transition:none}}' +
    '.ngx a.ngx-go{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:10px;background:#C8102E;color:#fff;font-weight:600;font-size:15px;text-decoration:none}' +
    '.ngx a.ngx-alt{background:#fff;color:#0F1B2D;border:1.5px solid #C5CCD6}' +
    '.ngx a:focus-visible,.ngx-try:focus-visible{outline:3px solid #C8102E;outline-offset:2px}' +
    '.ngx-try{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;font-size:14.5px;font-weight:600;color:#B3192E;text-decoration:underline}';

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function link(c, alt) { var a = el('a', 'ngx-go' + (alt ? ' ngx-alt' : ''), alt ? c.title + ' →' : 'Try the case: ' + c.title + ' →'); a.href = NGN + '#case-' + c.id; return a; }

  function box(id, kicker, title, text, cases) {
    var s = el('section', 'ngx'); s.id = id; s.setAttribute('aria-labelledby', id + '-h');
    var b = el('div', 'ngx-box');
    b.appendChild(el('span', 'ngx-k', kicker));
    var h = el('h2', null, title); h.id = id + '-h'; b.appendChild(h);
    b.appendChild(el('p', null, text));
    var l = el('div', 'ngx-list');
    cases.forEach(function (c) { l.appendChild(link(c, cases.length > 1)); });
    b.appendChild(l); s.appendChild(b);
    return s;
  }

  /* put a section before the anchor's top-level section, so it sits between page blocks */
  function place(node, anchor) {
    var top = (anchor.closest && anchor.closest('section')) || anchor;
    top.parentNode.insertBefore(node, top);
  }

  var unitState = {}, unitPath = '';
  function units() {
    var list = document.querySelectorAll('details.crs-unit');
    if (!list.length) return;
    if (unitPath !== location.pathname) { unitPath = location.pathname; unitState = {}; }
    var total = document.querySelectorAll('details.crs-unit li').length, long = total > 20;
    Array.prototype.forEach.call(list, function (d, i) {
      var h = d.querySelector('summary h3'), key = h ? h.textContent : String(i), n = d.querySelectorAll('li').length;
      var sm = d.querySelector('summary');
      if (sm && !sm.querySelector('.crs-unit-n')) sm.appendChild(el('span', 'crs-unit-n', n + (n === 1 ? ' chapter' : ' chapters')));
      if (!(key in unitState)) unitState[key] = !long || i === 0;
      if (!findQ.trim() && d.open !== unitState[key]) d.open = unitState[key];
      if (sm && !sm.__u) { sm.__u = 1; sm.addEventListener('click', function () { setTimeout(function () { if (!findQ.trim()) unitState[key] = d.open; }, 0); }); }
    });
  }

  /* course page: filter the chapter list as you type */
  var findQ = '';
  function applyFind() {
    var q = findQ.trim().toLowerCase(), shown = 0;
    Array.prototype.forEach.call(document.querySelectorAll('details.crs-unit'), function (d) {
      var n = 0;
      Array.prototype.forEach.call(d.querySelectorAll('li'), function (li) {
        var hit = !q || li.textContent.toLowerCase().indexOf(q) > -1;
        li.style.display = hit ? '' : 'none'; if (hit) n++;
      });
      d.style.display = n ? 'flex' : 'none'; shown += n;
      if (q && n && !d.open) d.open = true;
    });
    var m = document.getElementById('crs-find-n');
    if (m) m.textContent = !q ? '' : shown ? shown + (shown === 1 ? ' chapter matches' : ' chapters match') : 'No chapters match. Try a shorter word.';
  }
  function finder() {
    var first = document.querySelector('details.crs-unit');
    if (!first) return;
    if (!document.getElementById('crs-find')) {
      var w = el('div', 'crs-find'); w.id = 'crs-find';
      var lb = el('label', 'crs-find-l', 'Find a chapter'); lb.setAttribute('for', 'crs-find-i');
      var i = el('input'); i.id = 'crs-find-i'; i.type = 'search'; i.placeholder = 'Type a topic, like heart or diabetes'; i.autocomplete = 'off'; i.value = findQ;
      i.addEventListener('input', function () { findQ = i.value; applyFind(); if (!findQ.trim()) units(); });
      var m = el('p', 'crs-find-n'); m.id = 'crs-find-n'; m.setAttribute('role', 'status');
      w.appendChild(lb); w.appendChild(i); w.appendChild(m);
      first.parentNode.insertBefore(w, first);
    }
    if (findQ.trim()) applyFind();
  }

  /* downloads page: jump links to each course */
  function jumps() {
    if (location.pathname !== '/downloads/' || document.getElementById('dl-jump')) return;
    var hs = Array.prototype.filter.call(document.querySelectorAll('main h2, section h2'), function (h) { return h.parentNode && h.parentNode.querySelector('ol,ul'); });
    if (hs.length < 3) return;
    var nav = el('nav', 'dl-jump'); nav.id = 'dl-jump'; nav.setAttribute('aria-label', 'Jump to a course');
    nav.appendChild(el('span', 'dl-jump-k', 'Jump to a course'));
    var row = el('div', 'dl-jump-r');
    hs.forEach(function (h, k) {
      var card = h.parentNode; if (!card.id) card.id = 'dl-' + h.textContent.trim().toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      card.style.scrollMarginTop = '96px';
      var a = el('a', null, h.textContent.trim()); a.href = '#' + card.id; row.appendChild(a);
    });
    nav.appendChild(row);
    var list = hs[0].parentNode.parentNode; list.insertBefore(nav, list.firstChild);
  }

  function run() {
    units(); finder(); jumps();
    var m = /^\/([a-z0-9-]+)\/(?:chapter-(\d+)\/)?$/.exec(location.pathname);
    if (m && m[1] !== 'videos') {
      var course = m[1], ch = m[2] ? +m[2] : 0;
      var hits = D.filter(function (c) { return c.links.some(function (l) { return l[0] === course && (!ch || l[1] === ch); }); });
      if (!hits.length) return;
      var id = ch ? 'ngx-apply' : 'ngx-strip';
      if (document.getElementById(id)) return;
      var anchor = document.getElementById(ch ? 'flashcards' : 'quiz') || document.getElementById('quiz');
      if (!anchor) return;
      var n = ch ? box(id, 'Apply it', 'Next Gen case study for this chapter', 'Use what you just studied on a client: read the chart, then answer 6 NCLEX-style items (highlight, matrix, drop-down and bowtie).', hits)
        : box(id, 'Case studies for this course', 'Practice clinical judgment', 'Next Gen NCLEX-style cases built on this course. Each one takes about 10 minutes.', hits);
      place(n, anchor);
    }
    if (location.pathname === '/videos/') {
      Array.prototype.forEach.call(document.querySelectorAll('article.pp-card details > summary'), function (sm) {
        if (sm.getAttribute('aria-label')) return;
        var c = sm.closest('article.pp-card'), h = c && c.querySelector('h2,h3,h4');
        if (h && h.textContent.trim()) sm.setAttribute('aria-label', sm.textContent.trim() + ': ' + h.textContent.trim());
      });
      D.forEach(function (c) {
        if (!c.video) return;
        var card = document.getElementById('v-' + c.video);
        if (!card || card.querySelector('.ngx-try')) return;
        var a = el('a', 'ngx-try', 'Try the case study →'); a.href = NGN + '#case-' + c.id;
        a.setAttribute('aria-label', 'Try the case study: ' + c.title);
        var body = card.querySelector(':scope > div') || card;
        body.appendChild(a);
      });
    }
  }

  function boot() {
    if (!document.getElementById('ngx-css')) { var st = el('style'); st.id = 'ngx-css'; st.textContent = CSS; document.head.appendChild(st); }
    setTimeout(run, 0);
    var t = null;
    new MutationObserver(function () { if (t) return; t = setTimeout(function () { t = null; run(); }, 60); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
