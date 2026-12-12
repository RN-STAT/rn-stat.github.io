/* Quiz each other: a study game on every page. Play alone, pass one phone, or join two phones with a code.
   Setup: courses, chapters or a topic, question style, how many questions, game mode and timer.
   Questions come from the site's own question bank (js/quizbank.json, loaded when the game opens).
   Two-phone games sync through /.netlify/functions/room. */
(function () {
  if (window.__statrnPQ) return; window.__statrnPQ = 1;
  var API = '/.netlify/functions/room', BANK_URL = '/js/quizbank.json?v=6f4119928d', SLUG = {"Anatomy & Physiology I":"anatomy-physiology-1","Anatomy & Physiology II":"anatomy-physiology-2","Pathophysiology":"pathophysiology","Pharmacology":"pharmacology","OB / Maternal-Newborn":"ob-maternal-newborn","Med-Surg I":"med-surg-1","Med-Surg II":"med-surg-2","Critical Care":"critical-care","Pediatrics":"pediatrics"};
  var COURSES = Object.keys(SLUG);
  var SHORT = { 'Anatomy & Physiology I': 'A&P I', 'Anatomy & Physiology II': 'A&P II', 'Pathophysiology': 'Patho', 'Pharmacology': 'Pharm',
    'OB / Maternal-Newborn': 'OB', 'Med-Surg I': 'Med-Surg I', 'Med-Surg II': 'Med-Surg II', 'Critical Care': 'Critical Care', 'Pediatrics': 'Peds' };
  var L = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  var CODE_RE = /^[A-HJ-NP-Z2-9]{5}$/, NET_MAX = 100, SAVE_KEY = 'statrn-pq-setup';
  document.documentElement.classList.add('pq-on');

  var css = [
    '.pq{color-scheme:light;position:fixed;inset:0;z-index:1100;background:#F6F8FB;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:Inter,system-ui,sans-serif;color:#0F1B2D}',
    '.pq-in{max-width:680px;margin:0 auto;padding:16px 18px 48px;display:flex;flex-direction:column;gap:16px;box-sizing:border-box}',
    '.pq-top{display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '.pq-k{margin:0;font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#B3192E}',
    '.pq h2{margin:0;font-family:"Space Grotesk",sans-serif;font-size:26px;line-height:1.15;letter-spacing:-.5px}',
    '.pq h3{margin:0;font-size:15px;font-weight:700}',
    '.pq p{margin:0;font-size:16px;line-height:1.55;color:#3A4657}',
    '.pq-x{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:1px solid #C5CCD6;background:#fff;color:#0F1B2D;font:700 20px/1 Inter,sans-serif;cursor:pointer}',
    '.pq-card{display:flex;flex-direction:column;gap:12px;padding:20px;border:1px solid #E1E5EB;border-radius:16px;background:#fff;box-shadow:0 6px 18px rgba(15,27,45,.06)}',
    '.pq-q{margin:0;font-family:"Space Grotesk",sans-serif;font-size:20px;font-weight:600;line-height:1.35;color:#0F1B2D}',
    '.pq-opt{display:flex;gap:10px;width:100%;padding:10px 12px;border:1px solid #C5CCD6;border-radius:10px;background:#fff;color:#0F1B2D;font:inherit;font-size:16px;line-height:1.4;text-align:left;box-sizing:border-box}',
    'button.pq-opt{cursor:pointer;min-height:48px}.pq-opt b{flex:0 0 auto}',
    '.pq-opt.sel{border:2px solid #0F1B2D;background:#EEF2F7;font-weight:600}',
    '.pq-opt.ok{border:2px solid #1F7A4D;background:#EAF6EF;font-weight:600}.pq-opt.bad{border:2px solid #B3192E;background:#FDECEE}',
    '.pq-who{margin-left:auto;flex:0 0 auto;font-size:13px;font-weight:700;color:#3A4657}',
    '.pq-key{padding:12px 14px;border-radius:10px;background:#FFF8D6;border:1px solid #F1D77A;font-size:15px;line-height:1.55}',
    '.pq-row{display:flex;flex-wrap:wrap;gap:10px}',
    '.pq-b{flex:1 1 140px;min-height:52px;padding:0 18px;border-radius:12px;border:0;font:inherit;font-size:17px;font-weight:700;cursor:pointer}',
    '.pq-in>.pq-b,.pq-card>.pq-b{flex:0 0 auto;width:100%}',
    '.pq-dark{background:#0F1B2D;color:#fff}.pq-red{background:#C8102E;color:#fff}.pq-green{background:#1F7A4D;color:#fff}.pq-line{background:#fff;color:#0F1B2D;border:1.5px solid #C5CCD6}',
    '.pq-b:disabled{opacity:.45;cursor:not-allowed}',
    '.pq button:focus-visible,.pq input:focus-visible,.pq summary:focus-visible{outline:3px solid #FF5A6E;outline-offset:2px}',
    '.pq-score{display:flex;gap:10px}.pq-s{flex:1;padding:10px 12px;border-radius:12px;background:#fff;border:1px solid #E1E5EB;font-size:14px;line-height:1.35}',
    '.pq-s.on{border:2px solid #C8102E}.pq-s strong{display:block;font-size:22px;font-family:"Space Grotesk",sans-serif}.pq-s small{display:block;color:#5A6678;font-size:13px}',
    '.pq-turn,.pq p.pq-turn{padding:10px 14px;border-radius:10px;background:#0F1B2D;color:#fff;font-size:15px;font-weight:600}',
    '.pq-bar{height:8px;border-radius:99px;background:#E1E5EB;overflow:hidden}.pq-bar i{display:block;height:100%;background:#C8102E;border-radius:99px;transition:width .25s linear}',
    '.pq-time{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:700;color:#0F1B2D}.pq-time .pq-bar{flex:1}.pq-time.low i{background:#B3192E}.pq-time:not(.low) i{background:#1F7A4D}',
    '.pq label.pq-f{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;flex:1 1 200px}',
    '.pq input[type=text],.pq input[type=number],.pq input[type=search]{background:#fff;color:#0F1B2D;min-height:48px;padding:0 12px;border:1px solid #C5CCD6;border-radius:10px;font:inherit;font-size:16px;box-sizing:border-box;width:100%}',
    '.pq-chips{display:flex;flex-wrap:wrap;gap:8px}',
    '.pq-chips button{min-height:44px;padding:0 14px;border-radius:999px;border:1.5px solid #C5CCD6;background:#fff;color:#0F1B2D;font:inherit;font-size:15px;font-weight:600;cursor:pointer}',
    '.pq-chips button[aria-pressed=true]{border:2px solid #C8102E;background:#FDECEE;color:#8A1023}',
    '.pq-chips button:disabled{opacity:.4;cursor:not-allowed}',
    '.pq-list{display:flex;flex-direction:column;gap:2px;max-height:300px;overflow-y:auto;padding:4px 8px;border:1px solid #E1E5EB;border-radius:12px;background:#fff}',
    '.pq-list label{display:flex;align-items:center;gap:10px;min-height:44px;font-size:15px;cursor:pointer}',
    '.pq-list input{flex:0 0 auto;width:20px;height:20px;accent-color:#C8102E}',
    '.pq-gh{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 0 2px;font-size:13px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;color:#5A6678}',
    '.pq-gh button{min-height:36px;padding:0 10px;border:1px solid #C5CCD6;border-radius:8px;background:#fff;color:#0F1B2D;font:inherit;font-size:13px;font-weight:600;cursor:pointer;text-transform:none;letter-spacing:0}',
    '.pq-sec{display:flex;flex-direction:column;gap:10px;padding:16px;border-radius:14px;background:#fff;border:1px solid #E1E5EB}',
    '.pq-code{font-family:"Space Grotesk",monospace;font-size:44px;font-weight:700;letter-spacing:8px;text-align:center;color:#0F1B2D}',
    '.pq-ol{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}',
    '.pq-ol details{border:1px solid #E1E5EB;border-radius:12px;background:#fff;padding:10px 14px}',
    '.pq-ol summary{cursor:pointer;font-size:15px;line-height:1.45;font-weight:600;color:#0F1B2D}',
    '.pq-ol .pq-key{margin-top:8px}',
    '.pq-note{font-size:14px!important;color:#5A6678!important}',
    '.pq-big{font-family:"Space Grotesk",sans-serif;font-size:22px;font-weight:700;color:#1F7A4D}',
    '.pq-err{padding:10px 14px;border-radius:10px;background:#FDECEE;border:1px solid #F3B8C0;color:#8A1023!important;font-size:15px!important}'
  ].join('');

  /* ---------- state ---------- */
  var root = null, opener = null, BANK = null, bankP = null;
  var cfg = load();
  var G = null;                 /* the game on screen: { net, s (local state), me, sel, t0, fired, lockAt, reveal } */
  var net = { code: '', rec: null, timer: null, seenRev: 0, err: '' };
  var ticker = null;

  function load() {
    var d = { courses: [], chapters: 'all', picked: {}, topic: '', style: 'all', count: 10, play: 'one', mode: 'turns', timer: 0, names: ['', ''], ctx: '' };
    try { var v = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (v && typeof v === 'object') for (var k in d) if (v[k] != null) d[k] = v[k]; } catch (e) {}
    d.courses = (d.courses || []).filter(function (c) { return SLUG[c]; }); d.picked = d.picked || {}; d.names = (d.names || ['', '']).slice(0, 2);
    return d;
  }
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(cfg)); } catch (e) {} }
  function loadBank() {
    if (BANK) return Promise.resolve(BANK);
    if (!bankP) bankP = fetch(BANK_URL).then(function (r) { if (!r.ok) throw new Error('bank'); return r.json(); }).then(function (j) { BANK = j; return j; }).catch(function (e) { bankP = null; throw e; });
    return bankP;
  }

  /* ---------- helpers ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function btn(text, cls, fn) { var b = el('button', 'pq-b ' + cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function chip(text, on, fn, off) { var b = el('button', null, text); b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = !!off; b.addEventListener('click', fn); return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function isMulti(q) { return Array.isArray(q[2]); }
  function correctOf(q) { return isMulti(q) ? q[2].slice().sort() : [q[2]]; }
  function sameSet(a, b) { a = a.slice().sort(); b = b.slice().sort(); return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
  function findCh(course, num) { var l = BANK && BANK[course]; if (!l) return null; for (var i = 0; i < l.length; i++) if (l[i].num === num) return l[i]; return null; }
  function item(ref) {
    var c = COURSES[ref[0]], ch = findCh(c, ref[1]); if (!ch) return null;
    var x = ref[2] === 'q' ? ch.qs[ref[3]] : ch.cards[ref[3]]; if (!x) return null;
    return ref[2] === 'q' ? { t: 'q', course: c, ch: ch, q: x } : { t: 'c', course: c, ch: ch, card: x };
  }
  function tag(it) { return (SHORT[it.course] || it.course) + ' · ' + it.ch.num + (it.t === 'c' ? ' · Flashcard' : isMulti(it.q) ? ' · Select all that apply' : ''); }
  function itemLabel(it) { return it.t === 'q' ? it.q[0] : 'Flashcard: ' + it.card[0]; }
  function name(s, i) { return ((s.names && s.names[i]) || '').trim() || (s.players === 1 ? 'You' : 'Player ' + (i + 1)); }
  function focusFirst(sel) { var b = root && root.querySelector(sel); if (b) b.focus(); }
  function here() {
    var p = window.__statrnPartner;
    if (p && SLUG[p.course] && p.curNum) return { course: p.course, num: p.curNum };
    var seg = location.pathname.split('/')[1] || '';
    for (var c in SLUG) if (SLUG[c] === seg) return { course: c, num: null };
    return { course: null, num: null };
  }
  /* Match a typed topic against the question, options, rationale and flashcard text. */
  function topicWords() { return String(cfg.topic || '').toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1; }); }
  function matches(text, words) { if (!words.length) return true; text = text.toLowerCase(); return words.every(function (w) { return text.indexOf(w) >= 0; }); }

  var STYLES = [['all', 'All question types'], ['mc', 'Multiple choice'], ['sata', 'Select all that apply'], ['c', 'Flashcards'], ['mix', 'Questions + flashcards']];
  function styleName(s) { for (var i = 0; i < STYLES.length; i++) if (STYLES[i][0] === s) return STYLES[i][1]; return ''; }
  function styleOk(s) { return !(cfg.play === 'two' && cfg.mode === 'h2h' && (s === 'c' || s === 'mix')); }

  /* The chapters in play, as { c: course, ch: chapter } */
  function chosen() {
    if (!BANK) return [];
    var h = here(), out = [];
    if (cfg.chapters === 'this' && h.num) { var one = findCh(h.course, h.num); return one ? [{ c: h.course, ch: one }] : []; }
    cfg.courses.forEach(function (c) { (BANK[c] || []).forEach(function (ch) { if (cfg.chapters !== 'pick' || cfg.picked[c + '|' + ch.num]) out.push({ c: c, ch: ch }); }); });
    return out;
  }
  /* Every item is a reference [course index, chapter, 'q' or 'c', index], grouped by chapter. */
  function poolBy(style, list, words) {
    return list.map(function (x) {
      var ci = COURSES.indexOf(x.c), out = [];
      if (style !== 'c') x.ch.qs.forEach(function (q, i) {
        if (style === 'mc' && isMulti(q)) return; if (style === 'sata' && !isMulti(q)) return;
        if (words.length && !matches(q[0] + ' ' + q[1].join(' ') + ' ' + (q[3] || '') + ' ' + x.ch.title, words)) return;
        out.push([ci, x.ch.num, 'q', i]);
      });
      if (style === 'c' || style === 'mix') x.ch.cards.forEach(function (k, i) { if (!words.length || matches(k[0] + ' ' + k[1] + ' ' + x.ch.title, words)) out.push([ci, x.ch.num, 'c', i]); });
      return out;
    }).filter(function (g) { return g.length; });
  }
  function countAll(style, list, words) { return poolBy(style, list, words).reduce(function (a, g) { return a + g.length; }, 0); }
  /* Spread the questions evenly over the chapters: take one from each chapter in turn, in random order. */
  function draw(groups, n) {
    var gs = shuffle(groups.map(function (g) { return shuffle(g); })), out = [];
    while (out.length < n && gs.length) { gs = gs.filter(function (g) { if (out.length < n && g.length) out.push(g.pop()); return g.length; }); }
    return shuffle(out);
  }
  function maxFor(play) { return play === 'two' ? NET_MAX : 1e9; }
  function wanted(avail) { var n = +cfg.count || 0; if (n <= 0) n = avail; return Math.max(0, Math.min(n, avail, maxFor(cfg.play))); }
  function chaptersLabel() {
    var list = chosen(), courses = [], t = cfg.topic && cfg.topic.trim();
    list.forEach(function (x) { if (courses.indexOf(x.c) < 0) courses.push(x.c); });
    var s;
    if (cfg.chapters === 'this' && list.length === 1) s = (SHORT[list[0].c] || list[0].c) + ' ' + list[0].ch.num + ': ' + list[0].ch.title;
    else if (courses.length === 1) s = courses[0] + (cfg.chapters === 'pick' ? ' · ' + list.length + ' chapter' + (list.length === 1 ? '' : 's') : ' · all chapters');
    else s = courses.length + ' courses · ' + list.length + ' chapters';
    return (t ? 'Topic “' + t.slice(0, 40) + '” · ' : '') + s;
  }

  /* ---------- overlay ---------- */
  function ensure() {
    if (root) return;
    var st = el('style'); st.textContent = css; document.head.appendChild(st);
    root = el('div', 'pq'); root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Quiz each other');
    document.body.appendChild(root);
    document.addEventListener('keydown', function (e) {
      if (root.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') {
        var f = [].filter.call(root.querySelectorAll('button,input,summary'), function (x) { return !x.disabled; }); if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && net.code && !root.hidden) poll(); });
  }
  var lastKicker = '';
  function frame(kicker) {
    /* Same screen redrawn (a chip or an answer tapped): keep the scroll. New screen or question: back to the top. */
    var y = root.scrollTop; root.innerHTML = '';
    var w = el('div', 'pq-in'), top = el('div', 'pq-top'), k = el('p', 'pq-k', kicker);
    var x = el('button', 'pq-x', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Close quiz game'); x.addEventListener('click', close);
    top.appendChild(k); top.appendChild(x); w.appendChild(top); root.appendChild(w);
    root.scrollTop = kicker === lastKicker ? y : 0; lastKicker = kicker; return w;
  }
  function show(from) { ensure(); opener = from || opener; lastKicker = ''; root.hidden = false; document.documentElement.style.overflow = 'hidden'; }
  function close() {
    if (!root || root.hidden) return;
    stopPoll(); stopTick(); root.hidden = true; root.innerHTML = ''; document.documentElement.style.overflow = '';
    if (/^#play=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    if (opener && opener.focus) opener.focus();
  }
  function loading(then) {
    if (BANK) return then();
    var w = frame('Quiz game'); w.appendChild(el('p', null, 'Loading questions…'));
    loadBank().then(then).catch(function () {
      var w2 = frame('Quiz game'); w2.appendChild(el('p', 'pq-err', 'Could not load the questions. Check your connection and try again.'));
      w2.appendChild(btn('Try again', 'pq-red', function () { loading(then); })); w2.appendChild(btn('Close', 'pq-line', close));
    });
  }

  /* ---------- setup ---------- */
  function setup() {
    stopPoll(); stopTick(); net.code = ''; net.rec = null; G = null; var errMsg = net.err; net.err = '';
    var h = here();
    /* Start from where the student is: this chapter, or this course. */
    var key = (h.course || '') + '|' + (h.num || '');
    if (h.course && cfg.ctx !== key) { cfg.ctx = key; cfg.courses = [h.course]; cfg.chapters = h.num ? 'this' : 'all'; cfg.picked = {}; }
    if (!cfg.courses.length && !h.num) { var last = null; try { last = localStorage.getItem('statrn-course'); } catch (e) {} if (SLUG[last]) cfg.courses = [last]; }
    if (cfg.chapters === 'this' && !h.num) cfg.chapters = 'all';
    if (!styleOk(cfg.style)) cfg.style = 'all';
    save();

    var w = frame('Quiz game');
    w.appendChild(el('h2', null, 'Set up your game'));

    /* Join with a code */
    var j = el('div', 'pq-sec'); j.appendChild(el('h3', null, 'Have a code from your partner?'));
    var jr = el('div', 'pq-row'), jl = el('label', 'pq-f', 'Game code'), ji = el('input'); ji.type = 'text'; ji.maxLength = 5; ji.autocomplete = 'off'; ji.setAttribute('autocapitalize', 'characters'); ji.setAttribute('spellcheck', 'false'); ji.placeholder = 'e.g. 3WJYY';
    jl.appendChild(ji); jr.appendChild(jl);
    var jb = btn('Join game', 'pq-dark', function () { joinScreen(ji.value); }); jb.style.alignSelf = 'flex-end'; jb.style.flex = '0 0 auto'; jr.appendChild(jb);
    ji.addEventListener('keydown', function (e) { if (e.key === 'Enter') joinScreen(ji.value); });
    j.appendChild(jr); w.appendChild(j);

    /* Courses */
    var s0 = el('div', 'pq-sec'); s0.appendChild(el('h3', null, 'Courses'));
    s0.appendChild(el('p', 'pq-note', 'Pick one or more. Mix them for a review game.'));
    var c0 = el('div', 'pq-chips'); c0.setAttribute('role', 'group'); c0.setAttribute('aria-label', 'Courses');
    COURSES.forEach(function (c) {
      var on = cfg.courses.indexOf(c) >= 0 && cfg.chapters !== 'this';
      c0.appendChild(chip(SHORT[c] || c, on, function () {
        if (cfg.chapters === 'this') { cfg.chapters = 'all'; cfg.courses = []; }
        var i = cfg.courses.indexOf(c); if (i >= 0) cfg.courses.splice(i, 1); else cfg.courses.push(c);
        cfg.courses.sort(function (a, b) { return COURSES.indexOf(a) - COURSES.indexOf(b); });
        save(); setup(); focusChip('Courses', SHORT[c] || c);
      }));
    });
    var allOn = cfg.courses.length === COURSES.length && cfg.chapters !== 'this';
    c0.appendChild(chip(allOn ? 'Clear all' : 'All courses', false, function () { cfg.courses = allOn ? [] : COURSES.slice(); if (cfg.chapters === 'this') cfg.chapters = 'all'; save(); setup(); focusChip('Courses', allOn ? 'All courses' : 'Clear all'); }));
    s0.appendChild(c0); w.appendChild(s0);

    /* Chapters */
    var s1 = el('div', 'pq-sec'); s1.appendChild(el('h3', null, 'Chapters'));
    var c1 = el('div', 'pq-chips'); c1.setAttribute('role', 'group'); c1.setAttribute('aria-label', 'Chapters');
    var opts = [];
    if (h.num) opts.push(['this', 'This chapter (' + (SHORT[h.course] || h.course) + ' ' + h.num + ')']);
    var nAll = 0; cfg.courses.forEach(function (c) { nAll += (BANK[c] || []).length; });
    opts.push(['all', 'All chapters' + (cfg.courses.length ? ' (' + nAll + ')' : '')]);
    opts.push(['pick', 'Choose chapters']);
    opts.forEach(function (o) {
      c1.appendChild(chip(o[1], cfg.chapters === o[0], function () {
        if (o[0] === 'this') { cfg.courses = [h.course]; }
        if (o[0] !== 'this' && cfg.chapters === 'this') { cfg.courses = [h.course]; }
        if (o[0] === 'pick' && h.num && !Object.keys(cfg.picked).some(function (k) { return cfg.picked[k]; })) cfg.picked[h.course + '|' + h.num] = true;
        cfg.chapters = o[0]; save(); setup(); focusChip('Chapters', o[1]);
      }, o[0] !== 'this' && !cfg.courses.length && cfg.chapters !== 'this'));
    });
    s1.appendChild(c1);
    if (cfg.chapters === 'pick' && cfg.courses.length) {
      var list = el('div', 'pq-list'), idx = 0;
      cfg.courses.forEach(function (c) {
        var gh = el('div', 'pq-gh'); gh.appendChild(el('span', null, c));
        var allc = (BANK[c] || []).every(function (ch) { return cfg.picked[c + '|' + ch.num]; });
        var gb = el('button', null, allc ? 'None' : 'All'); gb.type = 'button'; gb.setAttribute('aria-label', (allc ? 'Unselect all ' : 'Select all ') + c + ' chapters');
        gb.addEventListener('click', function () { (BANK[c] || []).forEach(function (ch) { cfg.picked[c + '|' + ch.num] = !allc; }); save(); setup(); });
        gh.appendChild(gb); list.appendChild(gh);
        (BANK[c] || []).forEach(function (ch) {
          var lb = el('label'), cb = el('input'), my = idx++; cb.type = 'checkbox'; cb.checked = !!cfg.picked[c + '|' + ch.num];
          cb.addEventListener('change', function () { cfg.picked[c + '|' + ch.num] = cb.checked; save(); var y = root.scrollTop, ly = root.querySelector('.pq-list').scrollTop; setup(); root.scrollTop = y; var l2 = root.querySelector('.pq-list'); if (l2) { l2.scrollTop = ly; var again = l2.querySelectorAll('input')[my]; if (again) again.focus({ preventScroll: true }); } });
          lb.appendChild(cb); lb.appendChild(el('span', null, ch.num + ': ' + ch.title)); list.appendChild(lb);
        });
      });
      s1.appendChild(list);
    }
    w.appendChild(s1);

    /* Topic */
    var s5 = el('div', 'pq-sec'); s5.appendChild(el('h3', null, 'Topic (optional)'));
    var tl = el('label', 'pq-f', 'Only questions about'), ti = el('input'); ti.type = 'search'; ti.maxLength = 40; ti.autocomplete = 'off'; ti.placeholder = 'e.g. heart failure, insulin, preeclampsia'; ti.value = cfg.topic || '';
    var tTimer = null;
    ti.addEventListener('input', function () { cfg.topic = ti.value; save(); clearTimeout(tTimer); tTimer = setTimeout(function () { var pos = ti.selectionStart; setup(); var t2 = root.querySelector('input[type=search]'); if (t2) { t2.focus(); try { t2.setSelectionRange(pos, pos); } catch (e) {} } }, 350); });
    tl.appendChild(ti); s5.appendChild(tl); w.appendChild(s5);

    /* Question style */
    var list2 = chosen(), words = topicWords();
    var s2 = el('div', 'pq-sec'); s2.appendChild(el('h3', null, 'Question style'));
    var c2 = el('div', 'pq-chips'); c2.setAttribute('role', 'group'); c2.setAttribute('aria-label', 'Question style');
    STYLES.forEach(function (o) { var n = countAll(o[0], list2, words); c2.appendChild(chip(o[1] + ' (' + n.toLocaleString() + ')', cfg.style === o[0], function () { cfg.style = o[0]; save(); setup(); focusChip('Question style', o[1]); }, !n || !styleOk(o[0]))); });
    s2.appendChild(c2);
    if (cfg.play === 'two' && cfg.mode === 'h2h') s2.appendChild(el('p', 'pq-note', 'Head to head uses questions with answer choices, so flashcards are off.'));
    w.appendChild(s2);
    var avail = countAll(cfg.style, list2, words);

    /* Number of questions */
    var s3 = el('div', 'pq-sec'); s3.appendChild(el('h3', null, 'Number of questions'));
    var cap = Math.min(avail, maxFor(cfg.play));
    var nr0 = el('div', 'pq-row'), nl = el('label', 'pq-f', 'How many? (1 to ' + cap.toLocaleString() + ')'), ni = el('input');
    ni.type = 'number'; ni.min = 1; ni.max = cap; ni.step = 1; ni.inputMode = 'numeric'; ni.value = cfg.count > 0 ? cfg.count : '';
    ni.placeholder = String(cap);
    ni.addEventListener('input', function () { var v = parseInt(ni.value, 10); cfg.count = v > 0 ? v : 0; save(); note.textContent = countNote(); go.disabled = !wanted(avail); [].forEach.call(c3.querySelectorAll('button'), function (b) { var t = b.textContent; b.setAttribute('aria-pressed', (t.indexOf('All') === 0 ? (cfg.count === 0 || cfg.count >= cap) : +t === cfg.count) ? 'true' : 'false'); }); });
    nl.appendChild(ni); nr0.appendChild(nl); s3.appendChild(nr0);
    var c3 = el('div', 'pq-chips'); c3.setAttribute('role', 'group'); c3.setAttribute('aria-label', 'Quick picks');
    [10, 25, 50, 100].forEach(function (n) { c3.appendChild(chip(String(n), +cfg.count === n, function () { cfg.count = n; save(); setup(); focusChip('Quick picks', String(n)); }, n > cap && cap > 0)); });
    c3.appendChild(chip('All (' + cap.toLocaleString() + ')', +cfg.count === 0 || +cfg.count >= cap, function () { cfg.count = 0; save(); setup(); focusChip('Quick picks', 'All'); }, !cap));
    s3.appendChild(c3);
    var note = el('p', 'pq-note'); note.setAttribute('aria-live', 'polite');
    function countNote() {
      if (!avail) return 'No questions match yet. Pick a course, or try a different topic.';
      var n = wanted(avail), msg = 'You get ' + n + ' question' + (n === 1 ? '' : 's') + ', drawn at random from ' + avail.toLocaleString() + ' and spread across your chapters. New mix every game.';
      if (cfg.play === 'two' && (+cfg.count > NET_MAX || (+cfg.count === 0 && avail > NET_MAX))) msg += ' Two-phone games hold up to ' + NET_MAX + '.';
      else if (+cfg.count > avail) msg += ' That is all there is for this setup.';
      return msg;
    }
    note.textContent = countNote(); s3.appendChild(note); w.appendChild(s3);

    /* Who plays */
    var s4 = el('div', 'pq-sec'); s4.appendChild(el('h3', null, 'Play'));
    var c4 = el('div', 'pq-chips'); c4.setAttribute('role', 'group'); c4.setAttribute('aria-label', 'Play');
    [['solo', 'Just me'], ['one', 'Two players, one phone'], ['two', 'Two phones (share a code)']].forEach(function (o) {
      c4.appendChild(chip(o[1], cfg.play === o[0], function () { cfg.play = o[0]; save(); setup(); focusChip('Play', o[1]); }));
    });
    s4.appendChild(c4);
    if (cfg.play === 'two') {
      var c6 = el('div', 'pq-chips'); c6.setAttribute('role', 'group'); c6.setAttribute('aria-label', 'Game mode');
      [['turns', 'Take turns'], ['h2h', 'Head to head']].forEach(function (o) { c6.appendChild(chip(o[1], cfg.mode === o[0], function () { cfg.mode = o[0]; save(); setup(); focusChip('Game mode', o[1]); })); });
      s4.appendChild(el('h3', null, 'Game mode')); s4.appendChild(c6);
    }
    s4.appendChild(el('p', 'pq-note',
      cfg.play === 'solo' ? 'Practice on your own. Points, streaks and a review of what you missed.'
      : cfg.play === 'one' ? 'One person reads the question out loud, the other taps the answer, then you swap. Nothing is saved.'
      : cfg.mode === 'h2h' ? 'You both answer the same question at the same time on your own phones. Right answers score, faster right answers score more.'
      : 'You take turns answering. The other phone sees the answer key. Names and scores are kept for 24 hours so both phones stay in step, then deleted.'));
    if (cfg.play !== 'solo') {
      var nr = el('div', 'pq-row');
      (cfg.play === 'two' ? [0] : [0, 1]).forEach(function (i) {
        var lb = el('label', 'pq-f', (cfg.play === 'two' ? 'Your first name' : 'Player ' + (i + 1) + ' first name') + ' (optional)');
        var inp = el('input'); inp.type = 'text'; inp.maxLength = 20; inp.autocomplete = 'off'; inp.value = cfg.names[i] || ''; inp.addEventListener('input', function () { cfg.names[i] = inp.value; save(); });
        lb.appendChild(inp); nr.appendChild(lb);
      });
      s4.appendChild(nr);
    }
    w.appendChild(s4);

    /* Timer */
    var s6 = el('div', 'pq-sec'); s6.appendChild(el('h3', null, 'Timer per question'));
    var c7 = el('div', 'pq-chips'); c7.setAttribute('role', 'group'); c7.setAttribute('aria-label', 'Timer per question');
    [[0, 'Off'], [15, '15 s'], [30, '30 s'], [60, '60 s']].forEach(function (o) { c7.appendChild(chip(o[1], +cfg.timer === o[0], function () { cfg.timer = o[0]; save(); setup(); focusChip('Timer per question', o[1]); })); });
    s6.appendChild(c7);
    s6.appendChild(el('p', 'pq-note', 'Right answer: 100 points. With a timer, a fast answer earns up to 50 more. Every answer in a row after the first adds 10 more (up to 50).'));
    w.appendChild(s6);

    if (errMsg) { var em = el('p', 'pq-err', errMsg); em.setAttribute('role', 'alert'); w.insertBefore(em, w.children[2] || null); }
    var go = btn(cfg.play === 'two' ? 'Create game and get code' : 'Start game', 'pq-red', function () {
      var n = wanted(avail); if (!n) return;
      cfg.play === 'two' ? createGame(n) : startLocal(newState(n));
    });
    go.disabled = !wanted(avail); w.appendChild(go);
    if (!avail) w.appendChild(el('p', 'pq-note', 'Pick at least one course with questions in this style.'));
  }
  function focusChip(group, startsWith) {
    var g = root.querySelector('[aria-label="' + group + '"]'); if (!g) return;
    var b = [].filter.call(g.querySelectorAll('button'), function (x) { return x.textContent.indexOf(startsWith) === 0; })[0]; if (b) b.focus({ preventScroll: true });
  }

  /* ---------- game state (the same shape on one phone and two) ---------- */
  function specNow() {
    return { ch: chosen().map(function (x) { return [COURSES.indexOf(x.c), x.ch.num]; }), style: cfg.style, topic: (cfg.topic || '').trim().slice(0, 40) };
  }
  function itemsFor(spec, n) {
    var list = spec.ch.map(function (p) { var c = COURSES[p[0]], ch = findCh(c, p[1]); return ch ? { c: c, ch: ch } : null; }).filter(Boolean);
    var words = String(spec.topic || '').toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1; });
    return draw(poolBy(spec.style, list, words), n);
  }
  function newState(n, items) {
    var players = cfg.play === 'solo' ? 1 : 2, spec = specNow();
    return { v: 2, label: chaptersLabel(), style: styleName(cfg.style), mode: cfg.play === 'two' ? cfg.mode : 'turns', timer: +cfg.timer || 0, players: players,
      spec: spec, n: n, items: items || itemsFor(spec, n), i: 0, round: 0, status: 'play', joined: false,
      names: [(cfg.names[0] || '').trim().slice(0, 20), players === 2 && cfg.play === 'one' ? (cfg.names[1] || '').trim().slice(0, 20) : ''],
      result: null, picks: [null, null], pts: [0, 0], right: [0, 0], asked: [0, 0], streak: [0, 0], best: [0, 0], missed: [] };
  }
  function resetScores(x) { x.i = 0; x.result = null; x.picks = [null, null]; x.pts = [0, 0]; x.right = [0, 0]; x.asked = [0, 0]; x.streak = [0, 0]; x.best = [0, 0]; x.missed = []; x.status = 'play'; }
  function award(x, who, ok, ms) {
    x.asked[who]++; var g = 0;
    if (ok) {
      x.right[who]++; x.streak[who]++; if (x.streak[who] > x.best[who]) x.best[who] = x.streak[who];
      g = 100; if (x.timer && ms != null) g += Math.max(0, Math.round(50 * (1 - ms / (x.timer * 1000))));
      g += Math.min(50, 10 * (x.streak[who] - 1));
    } else x.streak[who] = 0;
    x.pts[who] += g; return g;
  }
  function miss(x, who, pick) { if (x.missed.length < 120) x.missed.push([x.items[x.i], who, pick || null]); }
  function answerer(x) { return x.players === 1 ? 0 : x.i % 2; }
  function gradeQ(ref, pick, timeout) { var it = item(ref); if (!it || it.t !== 'q') return !timeout; return !timeout && sameSet(pick, correctOf(it.q)); }
  /* Game moves. Each changes a copy of the game and returns false if the game has moved on. */
  function opAnswer(idx, pick, ms, timeout) { return function (x) {
    if (x.i !== idx || x.result || x.status !== 'play') return false; var who = answerer(x), ok = gradeQ(x.items[x.i], pick, timeout);
    var g = award(x, who, ok, ms); if (!ok) miss(x, who, pick); x.result = { who: who, ok: ok, pick: pick, g: g, timeout: !!timeout }; return true;
  }; }
  function opCard(idx, ok, timeout) { return function (x) {
    if (x.i !== idx || x.result || x.status !== 'play') return false; var who = answerer(x);
    var g = award(x, who, ok, null); if (!ok) miss(x, who, null); x.result = { who: who, ok: ok, g: g, timeout: !!timeout }; return true;
  }; }
  function opH2H(idx, who, pick, ms, timeout) { return function (x) {
    if (x.i !== idx || x.result || x.picks[who] || x.status !== 'play') return false;
    x.picks[who] = { pick: pick, ok: gradeQ(x.items[x.i], pick, timeout), ms: ms, timeout: !!timeout };
    if (x.picks[0] && x.picks[1]) {
      var p = x.picks, g = [award(x, 0, p[0].ok, p[0].ms), award(x, 1, p[1].ok, p[1].ms)];
      if (!x.timer && p[0].ok && p[1].ok && p[0].ms != null && p[1].ms != null && p[0].ms !== p[1].ms) { var f = p[0].ms < p[1].ms ? 0 : 1; x.pts[f] += 25; g[f] += 25; }
      [0, 1].forEach(function (w) { if (!p[w].ok) miss(x, w, p[w].pick); });
      x.result = { h2h: 1, g: g };
    }
    return true;
  }; }
  function opNext(idx) { return function (x) { if (x.i !== idx || !x.result) return false; x.i++; x.result = null; x.picks = [null, null]; if (x.i >= x.items.length) x.status = 'done'; return true; }; }
  function opEnd() { return function (x) { if (x.status === 'done') return false; x.status = 'done'; return true; }; }

  /* ---------- running a game ---------- */
  function startLocal(s) { G = { net: false, s: s, me: 0, sel: [], t0: {}, fired: {}, lockAt: {}, reveal: false, k: '' }; draw0(); }
  function cur() { return G ? (G.net ? net.rec && net.rec.state : G.s) : null; }
  function doMove(fn) {
    if (!G) return;
    if (G.net) return act(fn);
    if (fn(G.s) !== false) draw0();
  }
  function draw0(force) {
    var s = cur(); if (!s) return;
    if (G.net) { if (!force && net.seenRev === net.rec.rev) return; net.seenRev = net.rec.rev; }
    var k = s.round + ':' + s.i + ':' + (s.result ? 1 : 0) + ':' + (s.picks && s.picks[G.me] ? 1 : 0);
    var newQ = G.k.split(':').slice(0, 2).join(':') !== s.round + ':' + s.i;
    if (newQ) { G.sel = []; G.reveal = false; }
    G.k = k;
    if (s.status === 'done' || s.i >= s.items.length) return endScreen(s);
    if (s.status === 'lobby') return lobby(s);
    roundView(s);
  }
  function qKey(s) { return s.round + ':' + s.i; }
  function startedAt(s) { var k = qKey(s); if (!G.t0[k]) G.t0[k] = Date.now(); return G.t0[k]; }

  function scores(w, s, on) {
    var sc = el('div', 'pq-score');
    for (var p = 0; p < s.players; p++) {
      var d = el('div', 'pq-s' + (p === on && s.players > 1 ? ' on' : ''), name(s, p) + (G && G.net && p === G.me ? ' (you)' : ''));
      d.appendChild(el('strong', null, s.pts[p].toLocaleString() + ' pts'));
      d.appendChild(el('small', null, s.right[p] + ' of ' + s.asked[p] + ' right' + (s.streak[p] > 1 ? ' · 🔥 ' + s.streak[p] + ' in a row' : '')));
      sc.appendChild(d);
    }
    w.appendChild(sc);
  }
  function optRow(i, text, cls, button, who) {
    var r = el(button ? 'button' : 'div', 'pq-opt' + (cls ? ' ' + cls : ''));
    if (button) r.type = 'button';
    r.appendChild(el('b', null, L[i] + '.')); r.appendChild(el('span', null, text));
    if (who) r.appendChild(el('span', 'pq-who', who));
    return r;
  }
  function keyBox(it, prefix) {
    var k = el('div', 'pq-key');
    if (it.t === 'q') { k.appendChild(el('strong', null, (prefix || '') + 'Answer: ' + correctOf(it.q).map(function (i) { return L[i]; }).join(', ') + '. ')); k.appendChild(document.createTextNode(it.q[3] || '')); }
    else k.appendChild(document.createTextNode(it.card[1]));
    return k;
  }

  function roundView(s) {
    var n = s.items.length, it = item(s.items[s.i]), me = G.me, res = s.result, h2h = s.mode === 'h2h';
    var w = frame('Question ' + (s.i + 1) + ' of ' + n + (G.net ? ' · Code ' + net.code : ''));
    var pb = el('div', 'pq-bar'), pi = el('i'); pi.style.width = Math.round(100 * s.i / n) + '%'; pb.appendChild(pi); pb.setAttribute('aria-hidden', 'true'); w.appendChild(pb);
    var ans = answerer(s);
    scores(w, s, h2h ? -1 : ans);
    if (!it) { w.appendChild(el('p', 'pq-err', 'This question could not be found. Refresh the page on both phones and try again.')); w.appendChild(btn('Skip it', 'pq-dark', function () { doMove(function (x) { if (x.i !== s.i) return false; x.i++; x.result = null; x.picks = [null, null]; if (x.i >= x.items.length) x.status = 'done'; return true; }); })); return; }
    var canAnswer = h2h ? !s.picks[me] : (!G.net || me === ans);
    var t0 = startedAt(s);

    /* Who does what */
    var msg;
    if (h2h) {
      var other = 1 - me;
      msg = res ? 'Round result' : s.picks[me] ? 'Locked in. Waiting for ' + name(s, other) + '…' : 'Answer before ' + name(s, other) + ' does';
    } else if (res) msg = res.timeout ? 'Time’s up! ' + (s.players > 1 ? name(s, res.who) + ' ran out of time' : 'Out of time') : res.ok ? (s.players > 1 ? name(s, res.who) + ' got it! +' + res.g : 'Right! +' + res.g) : (s.players > 1 ? name(s, res.who) + ' missed this one' : 'Not quite');
    else if (s.players === 1) msg = it.t === 'c' ? 'Think of the answer, then flip the card' : 'Your question';
    else if (!G.net) msg = name(s, 1 - ans) + ' reads it out loud · ' + name(s, ans) + ' answers';
    else msg = me === ans ? 'Your turn to answer' : name(s, ans) + ' is answering. You have the answer key.';
    var turn = el('div', 'pq-turn', msg); turn.setAttribute('role', 'status'); turn.setAttribute('aria-live', 'polite'); w.appendChild(turn);

    if (s.timer && !res) {
      var tm = el('div', 'pq-time'), tb = el('div', 'pq-bar'), ti = el('i'), tt = el('span', null, '');
      tm.id = 'pq-timer'; tb.appendChild(ti); tm.appendChild(tb); tm.appendChild(tt); tm.setAttribute('aria-hidden', 'true'); w.appendChild(tm);
    }

    var card = el('div', 'pq-card');
    card.appendChild(el('p', 'pq-k', tag(it)));
    if (it.t === 'q') {
      var corr = correctOf(it.q), multi = isMulti(it.q);
      card.appendChild(el('p', 'pq-q', it.q[0]));
      if (multi && !res) card.appendChild(el('p', 'pq-note', 'Pick every answer that is right.'));
      var seeKey = !!res || (G.net && !h2h && me !== ans);
      var mine = h2h && s.picks[me] ? s.picks[me].pick : G.sel;
      it.q[1].forEach(function (o, i) {
        var cls = '', who = '';
        if (res && h2h) {
          var a0 = s.picks[0].pick || [], a1 = s.picks[1].pick || [];
          who = [a0.indexOf(i) >= 0 ? name(s, 0) : '', a1.indexOf(i) >= 0 ? name(s, 1) : ''].filter(Boolean).join(' · ');
          cls = corr.indexOf(i) >= 0 ? 'ok' : who ? 'bad' : '';
        } else if (res) { cls = corr.indexOf(i) >= 0 ? 'ok' : (res.pick || []).indexOf(i) >= 0 ? 'bad' : ''; }
        else if (seeKey && corr.indexOf(i) >= 0) cls = 'ok';
        else if (mine.indexOf(i) >= 0) cls = 'sel';
        var live = !res && canAnswer;
        var r = optRow(i, o, cls, live, who);
        if (live) {
          r.setAttribute('aria-pressed', mine.indexOf(i) >= 0 ? 'true' : 'false');
          r.addEventListener('click', function () {
            if (multi) { var k = G.sel.indexOf(i); if (k >= 0) G.sel.splice(k, 1); else G.sel.push(i); } else G.sel = [i];
            draw0(true); var b = root.querySelectorAll('button.pq-opt')[i]; if (b) b.focus();
          });
        }
        card.appendChild(r);
      });
      if (seeKey) card.appendChild(keyBox(it, res ? '' : 'Answer key, just for you. '));
      if (res && h2h) {
        var sum = el('p', null, [0, 1].map(function (p) { var x = s.picks[p]; return name(s, p) + ': ' + (x.timeout ? 'out of time' : x.ok ? 'right, +' + res.g[p] : 'wrong'); }).join(' · '));
        card.insertBefore(sum, card.children[1]);
      }
      if (!res && canAnswer) {
        var lock = btn('Lock in answer', 'pq-dark', function () { var pick = G.sel.slice().sort(); G.lockAt[qKey(s)] = Date.now(); doMove(h2h ? opH2H(s.i, me, pick, Date.now() - t0, false) : opAnswer(s.i, pick, Date.now() - t0, false)); });
        lock.disabled = !G.sel.length; card.appendChild(lock);
      }
      if (!res && G.net && !h2h && me !== ans) card.appendChild(el('p', 'pq-note', 'Read it out loud if you like. Their pick shows up here when they lock it in.'));
      if (!res && h2h && s.picks[me]) {
        var since = Date.now() - (G.lockAt[qKey(s)] || Date.now());
        if (!s.timer && since > 20000) card.appendChild(btn('Move on without ' + name(s, 1 - me), 'pq-line', function () { doMove(opH2H(s.i, 1 - me, [], null, true)); }));
      }
    } else {
      card.appendChild(el('p', 'pq-q', it.card[0]));
      var flipped = !!res || G.reveal || (G.net && me !== ans);
      if (flipped) card.appendChild(keyBox(it, ''));
      if (!res) {
        if (!G.net && !G.reveal) card.appendChild(btn(s.players === 1 ? 'Flip the card' : 'Show answer', 'pq-dark', function () { G.reveal = true; draw0(true); focusFirst('.pq-green'); }));
        else if (!G.net || me !== ans) {
          card.appendChild(el('p', 'pq-note', s.players === 1 ? 'Be honest. Did you know it?' : 'Did ' + name(s, ans) + ' get it?'));
          var row = el('div', 'pq-row');
          row.appendChild(btn('✓ Got it', 'pq-green', function () { doMove(opCard(s.i, true, false)); }));
          row.appendChild(btn('✗ Missed it', 'pq-red', function () { doMove(opCard(s.i, false, false)); }));
          card.appendChild(row);
        } else card.appendChild(el('p', null, 'Say your answer out loud. ' + name(s, 1 - ans) + ' checks it on their phone.'));
      }
    }
    w.appendChild(card);

    if (res) {
      var idx = s.i;
      w.appendChild(btn(s.i + 1 >= n ? 'See final score' : 'Next question', 'pq-dark', function () { doMove(opNext(idx)); }));
      focusFirst('.pq-in>.pq-dark');
    }
    if (net.err && G.net) w.appendChild(el('p', 'pq-err', net.err));
    w.appendChild(btn(G.net ? 'End game for both' : 'End game', 'pq-line', function () { doMove(opEnd()); }));
    startTick();
  }

  /* The clock: draws the timer bar and handles time running out. */
  function startTick() { if (!ticker) ticker = setInterval(tick, 250); }
  function stopTick() { if (ticker) clearInterval(ticker); ticker = null; }
  function tick() {
    var s = cur(); if (!G || !s || s.status !== 'play' || s.result || !root || root.hidden) return;
    var k = qKey(s), t0 = G.t0[k]; if (!t0) return;
    var el0 = Date.now() - t0, me = G.me, h2h = s.mode === 'h2h';
    if (h2h && !s.timer && s.picks[me] && !s.picks[1 - me] && !G.fired[k + 'mv'] && Date.now() - (G.lockAt[k] || Date.now()) > 20000) { G.fired[k + 'mv'] = 1; draw0(true); }
    if (!s.timer) return;
    var lim = s.timer * 1000, left = Math.max(0, lim - el0), tm = root.querySelector('#pq-timer');
    if (tm) { tm.querySelector('i').style.width = (100 * left / lim) + '%'; tm.querySelector('span').textContent = Math.ceil(left / 1000) + ' s'; tm.classList.toggle('low', left < 5000); }
    if (left > 0) return;
    var it = item(s.items[s.i]), ans = answerer(s), grace = el0 > lim + 6000;
    if (h2h) {
      if (!s.picks[me] && !G.fired[k + 'me']) { G.fired[k + 'me'] = 1; doMove(opH2H(s.i, me, [], lim, true)); }
      else if (s.picks[me] && !s.picks[1 - me] && grace && !G.fired[k + 'op']) { G.fired[k + 'op'] = 1; doMove(opH2H(s.i, 1 - me, [], lim, true)); }
      return;
    }
    var mine = !G.net || me === ans;
    if ((mine || grace) && !G.fired[k]) { G.fired[k] = 1; doMove(it && it.t === 'c' ? opCard(s.i, false, true) : opAnswer(s.i, [], lim, true)); }
  }

  function endScreen(s) {
    stopPoll(); stopTick();
    var w = frame('Game over'), two = s.players === 2;
    var win = !two ? -1 : s.pts[0] === s.pts[1] ? (s.right[0] === s.right[1] ? -1 : s.right[0] > s.right[1] ? 0 : 1) : s.pts[0] > s.pts[1] ? 0 : 1;
    var played = s.asked[0] + s.asked[1];
    w.appendChild(el('h2', null, !played ? 'No questions answered' : !two ? s.pts[0].toLocaleString() + ' points' : win < 0 ? 'It’s a tie!' : name(s, win) + ' wins! 🏆'));
    if (played) {
      var sc = el('div', 'pq-score');
      for (var p = 0; p < s.players; p++) {
        var d = el('div', 'pq-s' + (p === win ? ' on' : ''), name(s, p));
        d.appendChild(el('strong', null, s.pts[p].toLocaleString() + ' pts'));
        var acc = s.asked[p] ? Math.round(100 * s.right[p] / s.asked[p]) : 0;
        d.appendChild(el('small', null, s.right[p] + ' of ' + s.asked[p] + ' right (' + acc + '%)'));
        d.appendChild(el('small', null, 'Best streak: ' + s.best[p]));
        sc.appendChild(d);
      }
      w.appendChild(sc);
    }
    if (!two && played) {
      var bk = 'statrn-pq-best', best = 0; try { best = +localStorage.getItem(bk) || 0; } catch (e) {}
      if (s.pts[0] > best && !G.bestSaved) { try { localStorage.setItem(bk, String(s.pts[0])); } catch (e) {} G.bestSaved = 1; if (best) w.appendChild(el('p', 'pq-big', 'New personal best!')); }
      else if (best) w.appendChild(el('p', 'pq-note', 'Your best solo score: ' + Math.max(best, s.pts[0]).toLocaleString() + ' points'));
    }
    var mineMissed = s.missed.filter(function (m) { return !G.net || !two || m[1] === G.me; });
    if (s.missed.length) {
      w.appendChild(el('h3', null, 'Review what was missed'));
      var ol = el('ul', 'pq-ol');
      s.missed.forEach(function (m) {
        var it = item(m[0]); if (!it) return;
        var li = el('li'), dt = el('details'), su = el('summary', null, (two ? name(s, m[1]) + ': ' : '') + itemLabel(it));
        dt.appendChild(su);
        if (it.t === 'q' && m[2] && m[2].length) dt.appendChild(el('p', 'pq-note', 'Picked ' + m[2].map(function (i) { return L[i]; }).join(', ') + ' · ' + tag(it)));
        else dt.appendChild(el('p', 'pq-note', tag(it)));
        dt.appendChild(keyBox(it, '')); li.appendChild(dt); ol.appendChild(li);
      });
      w.appendChild(ol);
    } else if (played) w.appendChild(el('p', null, two ? 'No misses. Nice work, both of you.' : 'No misses. Nice work.'));

    var row = el('div', 'pq-row');
    if (G.net) row.appendChild(btn('Rematch', 'pq-red', function () {
      var items = itemsFor(s.spec, s.n || s.items.length); if (!items.length) return;
      act(function (x) { if (x.status !== 'done') return false; x.items = items; x.round = (x.round || 0) + 1; resetScores(x); return true; });
    }));
    else row.appendChild(btn('Play again', 'pq-red', function () { var x = JSON.parse(JSON.stringify(s)); x.items = itemsFor(s.spec, s.n || s.items.length); x.round++; resetScores(x); startLocal(x); }));
    if (mineMissed.length) row.appendChild(btn('Practice my misses', 'pq-dark', function () {
      var seen = {}, items = [];
      mineMissed.forEach(function (m) { var k = m[0].join('|'); if (!seen[k]) { seen[k] = 1; items.push(m[0]); } });
      stopPoll(); net.code = ''; net.rec = null;
      var x = { v: 2, label: 'Practice misses', style: s.style, mode: 'turns', timer: s.timer, players: 1, spec: s.spec, n: items.length, items: shuffle(items), i: 0, round: 0, status: 'play', joined: false,
        names: [G.net ? s.names[G.me] : s.names[0], ''], result: null, picks: [null, null], pts: [0, 0], right: [0, 0], asked: [0, 0], streak: [0, 0], best: [0, 0], missed: [] };
      startLocal(x);
    }));
    row.appendChild(btn(G.net ? 'New game' : 'Change setup', 'pq-line', setup));
    row.appendChild(btn('Close', 'pq-line', close));
    w.appendChild(row);
    if (G.net) { w.appendChild(el('p', 'pq-note', 'Rematch deals a fresh set of questions with the same setup on both phones.')); startPoll(); }
    focusFirst('.pq-row .pq-b');
  }

  /* ---------- two phones ---------- */
  function api(method, code, body) {
    return fetch(API + (code ? '?code=' + encodeURIComponent(code) : ''), {
      method: method, cache: 'no-store', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, data: j }; }); });
  }
  function remember(code, me) { try { sessionStorage.setItem('statrn-pq-' + code, String(me)); } catch (e) {} }
  function recall(code) { try { var v = sessionStorage.getItem('statrn-pq-' + code); return v === null ? null : +v; } catch (e) { return null; } }
  function netGame(code, me, rec) { net.code = code; net.rec = rec; net.seenRev = 0; G = { net: true, s: null, me: me, sel: [], t0: {}, fired: {}, lockAt: {}, reveal: false, k: '' }; }
  function createGame(n) {
    var st = newState(n); st.status = 'lobby'; st.names[1] = '';
    var w = frame('Two phones'); w.appendChild(el('p', null, 'Making your game…'));
    api('POST', '', { state: st }).then(function (r) {
      if (r.status !== 200 || !r.data.code) { net.err = (r.data && r.data.error) || 'Could not start a two-phone game. Try one phone.'; return setup(); }
      netGame(r.data.code, 0, r.data); remember(net.code, 0);
      history.replaceState(null, '', location.pathname + location.search + '#play=' + net.code);
      draw0(true); startPoll();
    }).catch(function () { net.err = 'No connection. Check your signal and try again.'; setup(); });
  }
  function joinScreen(raw) {
    var code = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!CODE_RE.test(code)) { net.err = 'That code does not look right. It has 5 letters and numbers.'; setup(); return; }
    var w = frame('Joining ' + code); w.appendChild(el('p', null, 'Finding the game…'));
    api('GET', code).then(function (r) {
      if (r.status !== 200) { net.err = (r.data && r.data.error) || 'Could not find that game.'; return setup(); }
      var st = r.data.state || {};
      if (st.v !== 2) { net.err = 'That code is from an older version of the game. Ask your partner for a new code.'; return setup(); }
      var mine = recall(code);
      if (mine !== null) { netGame(code, mine, r.data); draw0(true); startPoll(); return; }
      if (st.joined) { net.err = 'Two players are already in that game. Ask for a new code.'; return setup(); }
      var w2 = frame('Join game ' + code);
      w2.appendChild(el('h2', null, name(st, 0) + ' invited you'));
      w2.appendChild(el('p', null, st.label + ' · ' + st.style + ' · ' + st.items.length + ' questions'));
      w2.appendChild(el('p', 'pq-note', (st.mode === 'h2h' ? 'Head to head: you both answer every question.' : 'Take turns: you answer every other question.') + (st.timer ? ' ' + st.timer + ' seconds per question.' : ' No timer.')));
      var lb = el('label', 'pq-f', 'Your first name (optional)'), inp = el('input'); inp.type = 'text'; inp.maxLength = 20; inp.autocomplete = 'off'; inp.value = cfg.names[1] || '';
      lb.appendChild(inp); w2.appendChild(lb);
      w2.appendChild(el('p', 'pq-note', 'Names and scores are kept for 24 hours so both phones stay in step, then deleted.'));
      w2.appendChild(btn('Join', 'pq-red', function () {
        cfg.names[1] = inp.value; save(); netGame(code, 1, r.data); remember(code, 1);
        act(function (s) { if (s.joined) return false; s.joined = true; s.status = 'play'; s.names[1] = (inp.value || '').trim().slice(0, 20); return true; }, function (ok) {
          if (!ok) { net.err = 'Two players are already in that game. Ask for a new code.'; try { sessionStorage.removeItem('statrn-pq-' + code); } catch (e) {} setup(); return; }
          history.replaceState(null, '', location.pathname + location.search + '#play=' + code); startPoll();
        });
      }));
      w2.appendChild(btn('Back', 'pq-line', setup));
      inp.focus();
    }).catch(function () { net.err = 'No connection. Check your signal and try again.'; setup(); });
  }
  /* Change the game: apply fn to a copy of the latest state and save it; on a clash, reload and try again. */
  function act(fn, done, tries) {
    tries = tries || 0;
    if (!net.rec) return;
    var s = JSON.parse(JSON.stringify(net.rec.state));
    if (fn(s) === false) { if (done) done(false); return; }
    var code = net.code;
    api('POST', code, { rev: net.rec.rev, state: s }).then(function (r) {
      if (code !== net.code) return;
      if (r.status === 200) { net.err = ''; net.rec = r.data; draw0(); if (done) done(true); return; }
      if (r.status === 409 && r.data && r.data.state) { net.rec = r.data; if (tries < 3) return act(fn, done, tries + 1); draw0(); if (done) done(false); return; }
      net.err = (r.data && r.data.error) || 'Could not save. Check your signal.'; draw0(true); if (done) done(false);
    }).catch(function () { net.err = 'No connection. Check your signal.'; draw0(true); if (done) done(false); });
  }
  function startPoll() { stopPoll(); net.timer = setInterval(poll, 2000); }
  function stopPoll() { if (net.timer) clearInterval(net.timer); net.timer = null; }
  function poll() {
    if (!net.code || document.hidden || !root || root.hidden) return;
    var code = net.code;
    api('GET', code).then(function (r) {
      if (code !== net.code) return;
      if (r.status === 200) { if (net.err) net.err = ''; if (!net.rec || r.data.rev !== net.rec.rev) { net.rec = r.data; draw0(); } }
      else if (r.status === 404) { stopPoll(); net.err = 'This game ended or expired.'; draw0(true); }
    }).catch(function () {});
  }
  function lobby(s) {
    var w = frame('Two phones');
    w.appendChild(el('h2', null, 'Send this code to your partner'));
    w.appendChild(el('div', 'pq-code', net.code));
    var link = location.origin + location.pathname + '#play=' + net.code;
    var row = el('div', 'pq-row');
    row.appendChild(btn(navigator.share ? 'Share link' : 'Copy link', 'pq-red', function () {
      if (navigator.share) navigator.share({ title: 'Quiz game on STAT-RN', text: 'Join my STAT-RN quiz game. Code: ' + net.code, url: link }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(link).then(function () { msg.textContent = 'Link copied.'; });
    }));
    w.appendChild(row);
    var msg = el('p', 'pq-note', 'Or they can open any page on the site, tap the game button at the top, and type the code.'); msg.setAttribute('role', 'status'); w.appendChild(msg);
    w.appendChild(el('p', null, s.label + ' · ' + s.style + ' · ' + s.items.length + ' questions'));
    w.appendChild(el('p', 'pq-note', (s.mode === 'h2h' ? 'Head to head' : 'Take turns') + (s.timer ? ' · ' + s.timer + ' s per question' : ' · No timer')));
    var wait = el('p', 'pq-turn', 'Waiting for your partner to join…'); wait.setAttribute('role', 'status'); w.appendChild(wait);
    if (net.err) w.appendChild(el('p', 'pq-err', net.err));
    w.appendChild(btn('Cancel', 'pq-line', function () { act(opEnd()); setup(); }));
  }

  /* ---------- entry points ---------- */
  function open(from) {
    show(from);
    var s = cur();
    if (G && s && s.status !== 'done') { if (G.net) startPoll(); return draw0(true); }
    loading(setup); focusFirst('.pq-x');
  }
  document.addEventListener('click', function (e) { var t = e.target && e.target.closest ? e.target.closest('[data-partner]') : null; if (t) { e.preventDefault(); open(t); } });
  function fromHash() {
    var m = /^#play=([A-Za-z0-9]{5})$/.exec(location.hash); if (!m) return;
    if (G && G.net && net.code === m[1].toUpperCase()) return;
    show(null); loading(function () { joinScreen(m[1]); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromHash); else fromHash();
  window.addEventListener('hashchange', fromHash);
})();
