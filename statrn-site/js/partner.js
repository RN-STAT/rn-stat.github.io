/* Quiz each other: a study game on every page. Play alone, pass one phone, or join two phones with a code.
   Setup: courses, chapters or a topic, question style, how many questions, game mode and timer.
   Questions come from the site's own question bank (js/quizbank.json, loaded when the game opens).
   Two-phone games sync through /.netlify/functions/room. */
(function () {
  if (window.__statrnPQ) return; window.__statrnPQ = 1;
  var API = '/.netlify/functions/room', BANK_URL = '/js/quizbank.json?v=7af140b346', SLUG = {"Anatomy & Physiology I":"anatomy-physiology-1","Anatomy & Physiology II":"anatomy-physiology-2","Pathophysiology":"pathophysiology","Pharmacology":"pharmacology","OB / Maternal-Newborn":"ob-maternal-newborn","Med-Surg I":"med-surg-1","Med-Surg II":"med-surg-2","Critical Care":"critical-care","Pediatrics":"pediatrics","Fundamentals":"fundamentals","Mental Health":"mental-health"};
  var COURSES = Object.keys(SLUG);
  var SHORT = { 'Anatomy & Physiology I': 'A&P I', 'Anatomy & Physiology II': 'A&P II', 'Pathophysiology': 'Patho', 'Pharmacology': 'Pharm',
    'OB / Maternal-Newborn': 'OB', 'Med-Surg I': 'Med-Surg I', 'Med-Surg II': 'Med-Surg II', 'Critical Care': 'Critical Care', 'Pediatrics': 'Peds', 'Fundamentals': 'Fundamentals', 'Mental Health': 'Mental Health' };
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
    '.pq .pq-sec>.pq-b,.pq .pq-sec>label.pq-f{flex:0 0 auto}.pq-main{gap:16px}.pq-main>div{display:flex;flex-direction:column;gap:8px}',
    '.pq-adv{border:1px solid #E1E5EB;border-radius:14px;background:#fff}.pq-adv>summary{cursor:pointer;padding:14px 16px;min-height:44px;box-sizing:border-box;font-size:15px;font-weight:700;color:#0F1B2D}.pq-adv>summary small{display:block;margin-top:2px;font-size:14px;font-weight:400;color:#5A6678}',
    '.pq-adv .pq-sec{border:0;border-top:1px solid #E1E5EB;border-radius:0;background:none}',
    '.pq-gobar{position:sticky;bottom:0;z-index:2;margin:0 -4px;padding:10px 4px calc(10px + env(safe-area-inset-bottom,0px));background:#F6F8FB;border-top:1px solid #E1E5EB}.pq-gobar .pq-b{display:block;width:100%}',
    '.pq{scroll-padding:12px 0 104px}html.statrn-dark .pq-qr{filter:hue-rotate(180deg) invert(1)}', /* a barcode must stay dark on white, or some cameras cannot read it */
    '.pq-joinrow{display:flex;gap:10px;align-items:flex-end}.pq-joinrow .pq-f{flex:1 1 0!important;min-width:0}.pq-joinrow .pq-b{flex:0 0 auto;min-height:48px}',
    '.pq-ol{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}',
    '.pq-ol details{border:1px solid #E1E5EB;border-radius:12px;background:#fff;padding:10px 14px}',
    '.pq-ol summary{cursor:pointer;font-size:15px;line-height:1.45;font-weight:600;color:#0F1B2D}',
    '.pq-ol .pq-key{margin-top:8px}',
    '.pq-note{font-size:14px!important;color:#5A6678!important}',
    '.pq-big{font-family:"Space Grotesk",sans-serif;font-size:22px;font-weight:700;color:#1F7A4D}',
    '.pq-err{padding:10px 14px;border-radius:10px;background:#FDECEE;border:1px solid #F3B8C0;color:#8A1023!important;font-size:15px!important}',
    /* game feel */
    '.pq-top .pq-k{flex:1}.pq-snd{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:1px solid #C5CCD6;background:#fff;font-size:18px;cursor:pointer}',
    'button.pq-opt{transition:transform .12s,box-shadow .12s,border-color .12s}button.pq-opt:hover{border-color:#0F1B2D;box-shadow:0 4px 12px rgba(15,27,45,.10);transform:translateY(-1px)}button.pq-opt:active{transform:scale(.98)}',
    '.pq-opt b{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:#EEF2F7;font-size:14px}',
    '.pq-opt.sel b{background:#0F1B2D;color:#fff}.pq-opt.ok b{background:#1F7A4D;color:#fff}.pq-opt.bad b{background:#B3192E;color:#fff}',
    '.pq-card.good{animation:pqGood .7s ease}.pq-card.badfx{animation:pqShake .45s ease}',
    '@keyframes pqGood{0%{box-shadow:0 0 0 0 rgba(31,122,77,.55)}100%{box-shadow:0 0 0 18px rgba(31,122,77,0)}}',
    '@keyframes pqShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}}',
    '.pq-pop{position:fixed;left:50%;top:38%;z-index:1201;transform:translate(-50%,0);font-family:"Space Grotesk",sans-serif;font-size:44px;font-weight:700;color:#1F7A4D;text-shadow:0 2px 0 #fff,0 6px 18px rgba(15,27,45,.25);pointer-events:none;animation:pqPop 1.1s ease forwards}',
    '.pq-pop.bad{color:#B3192E}@keyframes pqPop{0%{opacity:0;transform:translate(-50%,20px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.1)}70%{opacity:1}100%{opacity:0;transform:translate(-50%,-40px) scale(1)}}',
    '.pq-hud{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.pq-pill{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:#0F1B2D;color:#fff;font-size:14px;font-weight:700}',
    '.pq-pill.hot{background:linear-gradient(90deg,#C8102E,#FF7A00);animation:pqHot 1s ease-in-out infinite alternate}@keyframes pqHot{to{box-shadow:0 0 14px rgba(255,122,0,.6)}}',
    '.pq-pill.lt{background:#fff;color:#0F1B2D;border:1px solid #C5CCD6}',
    '.pq-life{display:flex;flex-wrap:wrap;gap:8px}.pq-life button{min-height:40px;padding:0 14px;border-radius:999px;border:1.5px dashed #0F1B2D;background:#fff;color:#0F1B2D;font:inherit;font-size:14px;font-weight:700;cursor:pointer}.pq-life button:disabled{opacity:.35;border-style:solid;cursor:not-allowed;text-decoration:line-through}',
    '.pq-clock{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;background:#0F1B2D;color:#fff;font-weight:700}.pq-clock .pq-bar{flex:1;background:#33445C}.pq-clock .pq-bar i{background:#FFC93C}.pq-clock.low .pq-bar i{background:#FF5A6E}.pq-clock b{font-family:"Space Grotesk",sans-serif;font-size:22px;min-width:52px;text-align:right}',
    '.pq-lv{display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:16px;background:linear-gradient(135deg,#0F1B2D,#2A1A3A);color:#fff}',
    '.pq-lv p{color:#C9D2DE}.pq-lv strong{font-family:"Space Grotesk",sans-serif;font-size:20px}.pq-lvr{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}',
    '.pq-xp{height:10px;border-radius:99px;background:#33445C;overflow:hidden}.pq-xp i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#FFC93C,#FF5A6E);transition:width 1s ease}',
    '.pq-lv .pq-b{flex:0 0 auto;min-height:40px;font-size:14px;padding:0 14px;background:#fff;color:#0F1B2D}',
    '.pq-types{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}',
    '.pq-types button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px 14px;border-radius:14px;border:1.5px solid #C5CCD6;background:#fff;color:#0F1B2D;font:inherit;text-align:left;cursor:pointer;min-height:84px}',
    '.pq-types button span{font-size:22px}.pq-types button strong{font-size:15px}.pq-types button small{font-size:13px;color:#5A6678;line-height:1.35}',
    '.pq-types button[aria-pressed=true]{border:2px solid #C8102E;background:#FDECEE}',
    '.pq-more{margin-top:10px;font-size:14px}',
    '.pq-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}.pq-badge{display:flex;flex-direction:column;gap:4px;padding:12px;border-radius:14px;background:#FFF8D6;border:1px solid #F1D77A;font-size:13px;line-height:1.35;color:#3A4657}',
    '.pq-badge strong{font-size:14px;color:#0F1B2D}.pq-badge span{font-size:26px}.pq-badge.off{background:#F1F3F6;border-color:#E1E5EB;filter:grayscale(1);opacity:.6}',
    '.pq-stars{font-size:34px;letter-spacing:4px;text-align:center}.pq-gain{display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:16px;background:#0F1B2D;color:#fff}.pq-gain p{color:#C9D2DE}',
    '.pq-cbar{display:grid;grid-template-columns:110px 1fr 48px;align-items:center;gap:10px;font-size:14px}.pq-cbar .pq-bar{height:10px}.pq-cbar .pq-bar i{background:#1F7A4D}',
    '.pq-cbar.weak .pq-bar i{background:#B3192E}',
    '.pq-confetti{position:fixed;inset:0;z-index:1202;pointer-events:none}',
    '.pq-kbd{display:none}@media (hover:hover) and (pointer:fine){.pq-kbd{display:block}}',
    '@media (prefers-reduced-motion: reduce){.pq *,.pq-pop{animation:none!important;transition:none!important}}'
  ].join('');

  /* ---------- state ---------- */
  var root = null, opener = null, BANK = null, bankP = null;
  var cfg = load();
  var G = null;                 /* the game on screen: { net, s (local state), me, sel, t0, fired, lockAt, reveal } */
  var net = { code: '', rec: null, timer: null, seenRev: 0, err: '' };
  var ticker = null;

  function load() {
    var d = { courses: [], chapters: 'all', picked: {}, topic: '', style: 'all', count: 10, play: 'one', mode: 'turns', timer: 0, names: ['', ''], ctx: '', challenge: 'classic', lifelines: true, sound: false };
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
  /* The order the choices are shown in, the same on every phone (dc-runtime.js). Picks are kept, sent and graded by the choice's own index. */
  function orderOf(q) { return window.STATRN_ORDER ? window.STATRN_ORDER(q[0], q[1]) : q[1].map(function (_, i) { return i; }); }
  function lettersOf(q, picks) { return orderOf(q).map(function (i, k) { return picks.indexOf(i) >= 0 ? L[k] : ''; }).filter(Boolean).join(', '); }
  function sameSet(a, b) { a = a.slice().sort(); b = b.slice().sort(); return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
  function findCh(course, num) { var l = BANK && BANK[course]; if (!l) return null; for (var i = 0; i < l.length; i++) if (l[i].num === num) return l[i]; return null; }
  function item(ref) {
    var c = COURSES[ref[0]], ch = findCh(c, ref[1]); if (!ch) return null;
    var x = ref[2] === 'q' ? ch.qs[ref[3]] : ch.cards[ref[3]]; if (!x) return null;
    return ref[2] === 'q' ? { t: 'q', course: c, ch: ch, q: x } : { t: 'c', course: c, ch: ch, card: x };
  }
  /* "A&P I · Ch. 4 Human Development · Clinical tie-in": the chapter name says why a nursing question sits in a science chapter. */
  function chName(ch) { var t = String(ch.title || '').split(':')[0].trim(); if (t.length > 34) t = t.slice(0, 32).replace(/\s+\S*$/, '') + '…'; return String(ch.num).replace(/^Chapter\s+/, 'Ch. ') + (t ? ' ' + t : ''); }
  var SCI = { 'Anatomy & Physiology I': 1, 'Anatomy & Physiology II': 1 };
  function tieIn(it) { return it.t !== 'c' && SCI[it.course] && /\b(client|patient|nurse|newborn|infant|child|teen|pregnant)\b/i.test(it.q && it.q[0] || ''); }
  function tag(it) { return (SHORT[it.course] || it.course) + ' · ' + chName(it.ch) + (it.t === 'c' ? ' · Flashcard' : isMulti(it.q) ? ' · Select all that apply' : tieIn(it) ? ' · Clinical tie-in' : ''); }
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

  /* ---------- game types, lifelines, levels, badges ---------- */
  var moreTypes = false, moreSetup = false;
  var TYPES = [['classic', '🎯', 'Classic', 'Set your own count and timer.'], ['survival', '❤️', 'Survival', '3 lives. How far can you go?'],
    ['lightning', '⚡', 'Lightning', '90 seconds. Answer as many as you can.'], ['daily', '📅', 'Daily challenge', 'Same 10 for everyone today.']];
  var LIGHT_S = 90, LIVES = 3, DAILY_N = 10, BIG = 300, PROF_KEY = 'statrn-pq-profile';
  var LEVELS = [[0, 'Student nurse'], [1500, 'Skills lab regular'], [5000, 'Clinical rockstar'], [12000, 'Nursing school senior'], [25000, 'New grad RN'], [45000, 'Charge nurse'], [75000, 'Nurse educator'], [120000, 'NCLEX legend']];
  var BADGES = [
    ['first', '🩺', 'First shift', 'Finish your first game.'], ['perfect', '💯', 'Perfect shift', 'Get every one right in a game of 10 or more.'],
    ['streak10', '🔥', 'On fire', 'Get 10 right in a row.'], ['streak25', '🚀', 'Unstoppable', 'Get 25 right in a row.'],
    ['survivor', '❤️', 'Survivor', 'Get 20 right in one Survival game.'], ['lightning', '⚡', 'Rapid response', 'Get 15 right in one Lightning round.'],
    ['daily', '📅', 'Daily habit', 'Play a daily challenge.'], ['daily3', '📆', '3-day streak', 'Play the daily challenge 3 days in a row.'],
    ['daily7', '🗓️', 'Full week', 'Play the daily challenge 7 days in a row.'], ['century', '💪', 'Century', 'Answer 100 right in all.'],
    ['thousand', '🏅', 'Thousand club', 'Answer 1,000 right in all.'], ['h2h', '🤝', 'Head-to-head win', 'Win a two-phone game.'],
    ['allcourses', '🌎', 'Well rounded', 'Get a question right in every course.'], ['master', '🎓', 'Course master', 'Answer 50 right in one course at 80% or better.'],
    ['nolife', '🧠', 'No help needed', 'A perfect game of 10+ with lifelines on, and none used.']];
  function levelOf(xp) { var i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++; return { n: i + 1, name: LEVELS[i][1], at: LEVELS[i][0], next: LEVELS[i + 1] ? LEVELS[i + 1][0] : null }; }
  function loadProf() {
    var d = { xp: 0, games: 0, right: 0, asked: 0, course: {}, badges: {}, daily: {}, best: {} };
    try { var v = JSON.parse(localStorage.getItem(PROF_KEY) || 'null'); if (v && typeof v === 'object') for (var k in d) if (v[k] != null) d[k] = v[k]; } catch (e) {}
    try { var b = +localStorage.getItem('statrn-pq-best') || 0; if (b > (d.best.classic || 0)) d.best.classic = b; } catch (e) {}
    return d;
  }
  function saveProf(p) { try { localStorage.setItem(PROF_KEY, JSON.stringify(p)); } catch (e) {} }
  function dkey(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function today() { return dkey(new Date()); }
  function dailyStreak(P) { var n = 0, d = new Date(); if (!P.daily[dkey(d)]) d.setDate(d.getDate() - 1); while (P.daily[dkey(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }
  function rng(str) { var h = 1779033703 ^ str.length; for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  function dailyItems(key) {
    var all = []; COURSES.forEach(function (c) { (BANK[c] || []).forEach(function (ch) { all.push({ c: c, ch: ch }); }); });
    var pool = [].concat.apply([], poolBy('all', all, [])), r = rng('statrn-daily-' + key), out = [];
    for (var i = 0; i < DAILY_N && pool.length; i++) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
    return out;
  }
  function typeOf(s) { return (s && s.ch) || 'classic'; }
  function typeName(t) { for (var i = 0; i < TYPES.length; i++) if (TYPES[i][0] === t) return TYPES[i][2]; return 'Classic'; }
  /* Sound (off until you turn it on) and a little buzz on phones */
  var actx = null;
  function tone(seq) {
    if (!cfg.sound) return;
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); var t = actx.currentTime;
      seq.forEach(function (n) { var o = actx.createOscillator(), g = actx.createGain(); o.type = n[3] || 'sine'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.18, t + n[1] + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + n[2]);
        o.connect(g); g.connect(actx.destination); o.start(t + n[1]); o.stop(t + n[1] + n[2] + 0.05); }); } catch (e) {}
  }
  var SFX = { ok: [[660, 0, .12], [990, .09, .18]], bad: [[220, 0, .25, 'square']], tick: [[880, 0, .05, 'triangle']],
    win: [[523, 0, .15], [659, .12, .15], [784, .24, .15], [1047, .36, .35]], lvl: [[784, 0, .12], [988, .1, .12], [1175, .2, .12], [1568, .3, .4]] };
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  function calm() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function pop(text, bad) { if (!root) return; var p = el('div', 'pq-pop' + (bad ? ' bad' : ''), text); p.setAttribute('aria-hidden', 'true'); root.appendChild(p); setTimeout(function () { p.remove(); }, 1200); }
  function confetti() {
    if (calm() || !root) return;
    var c = el('canvas', 'pq-confetti'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, cols = ['#C8102E', '#FFC93C', '#1F7A4D', '#5AA9E6', '#FF5A6E', '#0F1B2D'], ps = [];
    for (var i = 0; i < 140; i++) ps.push({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: cols[i % cols.length], a: Math.random() * 6 });
    root.appendChild(c); var t0 = Date.now();
    (function f() { var t = Date.now() - t0; x.clearRect(0, 0, W, H);
      ps.forEach(function (p) { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); });
      if (t < 2600) requestAnimationFrame(f); else c.remove(); })();
  }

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
      var tg = e.target && e.target.tagName;
      if (G && tg !== 'INPUT' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var kk = e.key.toLowerCase(), n = '12345678'.indexOf(kk); if (n < 0) n = 'abcdefgh'.indexOf(kk);
        var ob = n < 0 ? null : root.querySelector('button.pq-opt[data-k="' + n + '"]');
        if (ob) { e.preventDefault(); ob.click(); return; }
        if (e.key === 'Enter' && (tg !== 'BUTTON' || document.activeElement.classList.contains('pq-opt'))) { var go = root.querySelector('.pq-go'); if (go && !go.disabled) { e.preventDefault(); go.click(); } }
      }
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
    var sn = el('button', 'pq-snd', cfg.sound ? '🔊' : '🔇'); sn.type = 'button'; sn.setAttribute('aria-pressed', cfg.sound ? 'true' : 'false'); sn.setAttribute('aria-label', 'Game sounds');
    sn.addEventListener('click', function () { cfg.sound = !cfg.sound; save(); sn.textContent = cfg.sound ? '🔊' : '🔇'; sn.setAttribute('aria-pressed', cfg.sound ? 'true' : 'false'); tone(SFX.ok); });
    top.appendChild(k); top.appendChild(sn); top.appendChild(x); w.appendChild(top); root.appendChild(w);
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

    if (cfg.challenge === 'lightning' && cfg.play !== 'solo') cfg.play = 'solo';
    var w = frame('Quiz game');
    w.appendChild(el('h2', null, 'Set up your game'));

    /* Game type */
    var sT = el('div', 'pq-sec'); sT.appendChild(el('h3', null, 'Game type'));
    var cT = el('div', 'pq-types'); cT.setAttribute('role', 'group'); cT.setAttribute('aria-label', 'Game type');
    /* Classic and Daily lead; Survival and Lightning sit under "More game types". */
    var moreOpen = moreTypes || cfg.challenge === 'survival' || cfg.challenge === 'lightning';
    [TYPES[0], TYPES[3]].concat(moreOpen ? [TYPES[1], TYPES[2]] : []).forEach(function (o) {
      var b = el('button'); b.type = 'button'; b.setAttribute('aria-pressed', cfg.challenge === o[0] ? 'true' : 'false');
      b.appendChild(el('span', null, o[1])); b.appendChild(el('strong', null, o[2])); b.appendChild(el('small', null, o[3]));
      b.addEventListener('click', function () { cfg.challenge = o[0]; save(); setup(); var f = root.querySelector('[aria-label="Game type"] [aria-pressed=true]'); if (f && f.offsetParent) f.focus({ preventScroll: true }); else focusFirst('.pq-x'); });
      cT.appendChild(b);
    });
    sT.appendChild(cT);
    if (!moreOpen) { var mt = btn('More game types: Survival, Lightning', 'pq-line pq-more', function () { moreTypes = true; setup(); var f = root.querySelector('[aria-label="Game type"] button:nth-child(3)'); if (f) f.focus({ preventScroll: true }); }); mt.setAttribute('aria-expanded', 'false'); sT.appendChild(mt); }
    w.appendChild(sT);
    if (cfg.challenge === 'daily') { w.insertBefore(levelCard(loadProf(), true), sT); dailySetup(w, errMsg); return; }

    /* Join with a code */
    var j = el('div', 'pq-sec'); 
    var jr = el('div', 'pq-joinrow'), jl = el('label', 'pq-f', 'Have a code from your partner?'), ji = el('input'); ji.type = 'text'; ji.maxLength = 5; ji.autocomplete = 'off'; ji.setAttribute('autocapitalize', 'characters'); ji.setAttribute('spellcheck', 'false'); ji.placeholder = 'e.g. 3WJYY';
    jl.appendChild(ji); jr.appendChild(jl);
    var jb = btn('Join', 'pq-dark', function () { joinScreen(ji.value); }); jb.setAttribute('aria-label', 'Join game'); jr.appendChild(jb);
    ji.addEventListener('keydown', function (e) { if (e.key === 'Enter') joinScreen(ji.value); });
    j.appendChild(jr); w.appendChild(j);

    /* Courses */
    var s0 = el('div', 'pq-sec'); s0.appendChild(el('h3', null, 'Courses (pick one or more)'));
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
    var endless = cfg.challenge === 'survival' || cfg.challenge === 'lightning';
    var s3 = el('div', 'pq-sec'); s3.appendChild(el('h3', null, 'Number of questions'));
    var cap = Math.min(avail, maxFor(cfg.play));
    var nr0 = el('div', 'pq-row'), nl = el('label', 'pq-f', 'Exact number of questions (1 to ' + cap.toLocaleString() + ')'), ni = el('input');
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
      if (!avail) return 'No questions match yet. Pick a course, or change the topic under More options.';
      var n = wanted(avail), msg = n + ' question' + (n === 1 ? '' : 's') + ', picked at random from ' + avail.toLocaleString() + '. New mix every game.';
      if (cfg.play === 'two' && (+cfg.count > NET_MAX || (+cfg.count === 0 && avail > NET_MAX))) msg += ' Two-device games hold up to ' + NET_MAX + '.';
      else if (+cfg.count > avail) msg += ' That is all there is for this setup.';
      return msg;
    }
    note.textContent = countNote(); s3.appendChild(note);
    if (endless) {
      s3.innerHTML = ''; s3.appendChild(el('h3', null, 'Questions'));
      s3.appendChild(el('p', 'pq-note', (cfg.challenge === 'survival' ? 'Keep going until you lose 3 lives' + (cfg.play !== 'solo' ? ' (each player has 3)' : '') : 'Answer as many as you can in 90 seconds') + '. Drawn from ' + avail.toLocaleString() + ' questions.'));
    }
    w.appendChild(s3);

    /* Who plays */
    var s4 = el('div', 'pq-sec'), s8 = el('div', 'pq-sec'); s4.appendChild(el('h3', null, 'Who is playing?'));
    var c4 = el('div', 'pq-chips'); c4.setAttribute('role', 'group'); c4.setAttribute('aria-label', 'Play');
    [['solo', 'Just me'], ['one', 'Two on one phone'], ['two', 'Two devices']].forEach(function (o) {
      c4.appendChild(chip(o[1], cfg.play === o[0], function () { cfg.play = o[0]; save(); setup(); focusChip('Play', o[1]); }, cfg.challenge === 'lightning' && o[0] !== 'solo'));
    });
    s4.appendChild(c4);
    if (cfg.challenge === 'lightning') s4.appendChild(el('p', 'pq-note', 'Lightning is a solo race against the clock.'));
    if (cfg.play === 'two') {
      var c6 = el('div', 'pq-chips'); c6.setAttribute('role', 'group'); c6.setAttribute('aria-label', 'Game mode');
      [['turns', 'Take turns'], ['h2h', 'Head to head']].forEach(function (o) { c6.appendChild(chip(o[1], cfg.mode === o[0], function () { cfg.mode = o[0]; save(); setup(); focusChip('Game mode', o[1]); })); });
      s8.appendChild(el('h3', null, 'Game mode')); s8.appendChild(c6);
    }
    if (cfg.play !== 'solo') s8.appendChild(el('p', 'pq-note',
      cfg.play === 'solo' ? 'Practice on your own. Points, streaks and a review of what you missed.'
      : cfg.play === 'one' ? 'One person reads the question out loud, the other taps the answer, then you swap. Nothing is saved.'
      : cfg.mode === 'h2h' ? 'You both answer the same question at the same time on your own devices. Right answers score, faster right answers score more.'
      : 'You take turns answering. The other screen shows the answer key. Names and scores are kept for 24 hours so both devices stay in step, then deleted.'));
    if (cfg.play !== 'solo') {
      var nr = el('div', 'pq-row');
      (cfg.play === 'two' ? [0] : [0, 1]).forEach(function (i) {
        var lb = el('label', 'pq-f', (cfg.play === 'two' ? 'Your first name' : 'Player ' + (i + 1) + ' first name') + ' (optional)');
        var inp = el('input'); inp.type = 'text'; inp.maxLength = 20; inp.autocomplete = 'off'; inp.value = cfg.names[i] || ''; inp.addEventListener('input', function () { cfg.names[i] = inp.value; save(); });
        lb.appendChild(inp); nr.appendChild(lb);
      });
      s8.appendChild(nr);
    }
    w.appendChild(s4);

    /* Lifelines */
    var sL = el('div', 'pq-sec'); sL.appendChild(el('h3', null, 'Lifelines'));
    var cL = el('div', 'pq-chips'); cL.setAttribute('role', 'group'); cL.setAttribute('aria-label', 'Lifelines');
    [[true, 'On'], [false, 'Off']].forEach(function (o) { cL.appendChild(chip(o[1], !!cfg.lifelines === o[0], function () { cfg.lifelines = o[0]; save(); setup(); focusChip('Lifelines', o[1]); })); });
    sL.appendChild(cL);
    sL.appendChild(el('p', 'pq-note', 'Each player gets one of each: 50/50 removes two wrong answers, +15 s adds time when a timer is on, and Skip passes a question with no penalty.'));
    w.appendChild(sL);

    /* Timer */
    var s6 = el('div', 'pq-sec'); s6.appendChild(el('h3', null, 'Timer per question'));
    var c7 = el('div', 'pq-chips'); c7.setAttribute('role', 'group'); c7.setAttribute('aria-label', 'Timer per question');
    [[0, 'Off'], [15, '15 s'], [30, '30 s'], [60, '60 s']].forEach(function (o) { c7.appendChild(chip(o[1], +cfg.timer === o[0], function () { cfg.timer = o[0]; save(); setup(); focusChip('Timer per question', o[1]); })); });
    s6.appendChild(c7);
    s6.appendChild(el('p', 'pq-note', 'Right answer: 100 points. With a timer, a fast answer earns up to 50 more. Every answer in a row after the first adds 10 more (up to 50).'));
    if (cfg.challenge !== 'lightning') w.appendChild(s6);

    /* The short version first: who, what, how many. Everything else has a sensible default and sits under "More options". */
    var main = el('div', 'pq-sec pq-main');
    [s4, s0, s1, s3].forEach(function (x) { x.className = ''; main.appendChild(x); });
    var adv = el('details', 'pq-adv'), ads = el('summary', null, 'More options'); adv.open = moreSetup || (!avail && !!(cfg.topic || '').trim());
    var tn = TYPES.filter(function (x) { return x[0] === cfg.challenge; })[0];
    ads.appendChild(el('small', null, [cfg.play === 'two' ? (cfg.mode === 'h2h' ? 'Head to head' : 'Take turns') : '', tn ? tn[2] : '', styleName(cfg.style), (cfg.topic || '').trim() ? 'Topic: ' + cfg.topic.trim() : '', cfg.challenge === 'lightning' ? '' : cfg.timer ? cfg.timer + ' s timer' : 'No timer', cfg.lifelines ? 'Lifelines on' : 'Lifelines off'].filter(Boolean).join(' \u00b7 ')));
    adv.appendChild(ads); adv.addEventListener('toggle', function () { moreSetup = adv.open; });
    var s9 = el('div', 'pq-sec'); if (!endless) s9.appendChild(nr0);
    [cfg.play !== 'solo' ? s8 : null, sT, s2, s5, endless ? null : s9, sL, cfg.challenge !== 'lightning' ? s6 : null].forEach(function (x) { if (x) adv.appendChild(x); });
    w.appendChild(main); w.appendChild(j); w.appendChild(adv); w.appendChild(levelCard(loadProf(), true));

    if (errMsg) { var em = el('p', 'pq-err', errMsg); em.setAttribute('role', 'alert'); w.insertBefore(em, w.children[2] || null); }
    function howMany() { return endless ? Math.min(avail, maxFor(cfg.play), BIG) : wanted(avail); }
    var go = btn(cfg.play === 'two' ? 'Get the barcode' : 'Start game', 'pq-red pq-go', function () {
      var n = howMany(); if (!n) return;
      cfg.play === 'two' ? createGame(n) : startLocal(newState(n));
    });
    if (!avail) w.appendChild(el('p', 'pq-note', 'Pick at least one course with questions in this style.'));
    var gb0 = el('div', 'pq-gobar'); go.disabled = !howMany(); gb0.appendChild(go); w.appendChild(gb0);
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
    return { v: 2, label: chaptersLabel(), style: styleName(cfg.style), mode: cfg.play === 'two' ? cfg.mode : 'turns', timer: cfg.challenge === 'lightning' ? 0 : (+cfg.timer || 0), players: players,
      spec: spec, n: n, items: items || itemsFor(spec, n), i: 0, round: 0, status: 'play', joined: false,
      names: [(cfg.names[0] || '').trim().slice(0, 20), players === 2 && cfg.play === 'one' ? (cfg.names[1] || '').trim().slice(0, 20) : ''],
      result: null, picks: [null, null], pts: [0, 0], right: [0, 0], asked: [0, 0], streak: [0, 0], best: [0, 0], missed: [],
      ch: cfg.challenge, lives: cfg.challenge === 'survival' ? [LIVES, LIVES] : null, clock: cfg.challenge === 'lightning' ? LIGHT_S : 0,
      lifeOn: !!cfg.lifelines, life: [{ f: 1, t: 1, s: 1 }, { f: 1, t: 1, s: 1 }], lifeUsed: 0, log: [] };
  }
  function resetScores(x) { x.i = 0; x.result = null; x.picks = [null, null]; x.pts = [0, 0]; x.right = [0, 0]; x.asked = [0, 0]; x.streak = [0, 0]; x.best = [0, 0]; x.missed = []; x.status = 'play';
    if (x.lives) x.lives = [LIVES, LIVES]; if (x.life) x.life = [{ f: 1, t: 1, s: 1 }, { f: 1, t: 1, s: 1 }]; x.lifeUsed = 0; x.log = []; x.half = null; x.plus = null; x.timeUp = 0; }
  function dailyState(practice) {
    var key = today(), items = dailyItems(key);
    return { v: 2, label: 'Daily challenge · ' + key, style: 'All question types', mode: 'turns', timer: 30, players: 1, spec: { ch: [], style: 'all', topic: '' }, n: items.length, items: items,
      i: 0, round: 0, status: 'play', joined: false, names: [(cfg.names[0] || '').trim().slice(0, 20), ''], result: null, picks: [null, null], pts: [0, 0], right: [0, 0], asked: [0, 0],
      streak: [0, 0], best: [0, 0], missed: [], ch: 'daily', daily: key, practice: !!practice, lives: null, clock: 0, lifeOn: false, life: null, lifeUsed: 0, log: [] };
  }
  function outOfLives(x) { return !!x.lives && (x.lives[0] <= 0 || (x.players > 1 && x.lives[1] <= 0)); }
  function award(x, who, ok, ms) {
    x.asked[who]++; var g = 0;
    if (ok) {
      x.right[who]++; x.streak[who]++; if (x.streak[who] > x.best[who]) x.best[who] = x.streak[who];
      g = 100; if (x.timer && ms != null) g += Math.max(0, Math.round(50 * (1 - ms / (x.timer * 1000))));
      g += Math.min(50, 10 * (x.streak[who] - 1));
    } else { x.streak[who] = 0; if (x.lives) x.lives[who] = Math.max(0, x.lives[who] - 1); }
    x.log = x.log || []; if (x.log.length < 400) x.log.push([x.items[x.i][0], who, ok ? 1 : 0]);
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
  function opNext(idx) { return function (x) { if (x.i !== idx || !x.result) return false; x.i++; x.result = null; x.picks = [null, null]; if (x.i >= x.items.length || outOfLives(x)) x.status = 'done'; return true; }; }
  /* Lifelines: f = 50/50, t = +15 s, s = skip. Saved in the game so both phones agree. */
  function opLife(idx, who, kind) { return function (x) {
    if (x.i !== idx || x.result || x.status !== 'play' || !x.lifeOn || !x.life || !x.life[who] || !x.life[who][kind]) return false;
    x.life[who][kind] = 0; x.lifeUsed = (x.lifeUsed || 0) + 1;
    var k = (x.round || 0) + ':' + x.i;
    if (kind === 't') x.plus = k;
    if (kind === 'f') { var it = item(x.items[x.i]); if (!it || it.t !== 'q') return false; var wrong = it.q[1].map(function (_, i) { return i; }).filter(function (i) { return correctOf(it.q).indexOf(i) < 0; }); x.half = { k: k, hide: shuffle(wrong).slice(0, Math.min(2, wrong.length - 1)) }; }
    if (kind === 's') { x.i++; x.picks = [null, null]; if (x.i >= x.items.length) x.status = 'done'; }
    return true;
  }; }
  function opEnd() { return function (x) { if (x.status === 'done') return false; x.status = 'done'; return true; }; }

  /* ---------- running a game ---------- */
  function startLocal(s) { G = { net: false, s: s, me: 0, sel: [], t0: {}, fired: {}, lockAt: {}, reveal: false, k: '', c0: s.clock ? Date.now() : 0 }; draw0(); }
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
    G.fx = (!newQ && G.k.split(':')[2] === '0' && s.result) ? s.result : null;
    G.k = k;
    if (s.status === 'done' || s.i >= s.items.length) return endScreen(s);
    if (s.status === 'lobby') return lobby(s);
    roundView(s);
  }
  function qKey(s) { return s.round + ':' + s.i; }
  function startedAt(s) { var k = qKey(s); if (!G.t0[k]) G.t0[k] = Date.now(); return G.t0[k]; }

  function scores(w, s, on) {
    if (s.players === 1) {
      var hd = el('div', 'pq-hud'); hd.setAttribute('aria-label', 'Score');
      var pt = el('span', 'pq-pill', '⭐ ' + s.pts[0].toLocaleString() + ' pts'); pt.style.fontSize = '17px'; hd.appendChild(pt);
      hd.appendChild(el('span', 'pq-pill lt', '✅ ' + s.right[0] + ' / ' + s.asked[0]));
      if (s.streak[0] > 1) hd.appendChild(el('span', 'pq-pill' + (s.streak[0] >= 3 ? ' hot' : ''), '🔥 ' + s.streak[0] + ' in a row'));
      if (s.lives) hd.appendChild(el('span', 'pq-pill lt', '❤️'.repeat(s.lives[0]) + '🤍'.repeat(Math.max(0, LIVES - s.lives[0]))));
      w.appendChild(hd); return;
    }
    var sc = el('div', 'pq-score');
    for (var p = 0; p < s.players; p++) {
      var d = el('div', 'pq-s' + (p === on && s.players > 1 ? ' on' : ''), name(s, p) + (G && G.net && p === G.me ? ' (you)' : ''));
      d.appendChild(el('strong', null, s.pts[p].toLocaleString() + ' pts'));
      d.appendChild(el('small', null, s.right[p] + ' of ' + s.asked[p] + ' right' + (s.streak[p] > 1 ? ' · 🔥 ' + s.streak[p] + ' in a row' : '')));
      if (s.lives) { var hl = el('small', null, '❤️'.repeat(s.lives[p]) + '🤍'.repeat(Math.max(0, LIVES - s.lives[p]))); hl.setAttribute('aria-label', s.lives[p] + ' lives left'); d.appendChild(hl); }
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
    if (it.t === 'q') { k.appendChild(el('strong', null, (prefix || '') + 'Answer: ' + lettersOf(it.q, correctOf(it.q)) + '. ')); k.appendChild(document.createTextNode(it.q[3] || '')); }
    else k.appendChild(document.createTextNode(it.card[1]));
    return k;
  }

  function roundView(s) {
    var n = s.items.length, it = item(s.items[s.i]), me = G.me, res = s.result, h2h = s.mode === 'h2h';
    var ty = typeOf(s), endless = ty === 'survival' || ty === 'lightning';
    var w = frame((ty !== 'classic' ? typeName(ty) + ' · ' : '') + 'Question ' + (s.i + 1) + (endless ? '' : ' of ' + n) + (G.net ? ' · Code ' + net.code : ''));
    if (s.clock) { var ck = el('div', 'pq-clock'), cb = el('div', 'pq-bar'), ci = el('i'), cs = el('b', null, ''); ck.id = 'pq-clock'; ck.appendChild(el('span', null, '⚡')); cb.appendChild(ci); ck.appendChild(cb); ck.appendChild(cs); ck.setAttribute('aria-hidden', 'true'); w.appendChild(ck); }
    if (!endless) { var pb = el('div', 'pq-bar'), pi = el('i'); pi.style.width = Math.round(100 * s.i / n) + '%'; pb.appendChild(pi); pb.setAttribute('aria-hidden', 'true'); w.appendChild(pb); }
    var ans = answerer(s);
    scores(w, s, h2h ? -1 : ans);
    if (!it) { w.appendChild(el('p', 'pq-err', 'This question could not be found. Refresh the page on both devices and try again.')); w.appendChild(btn('Skip it', 'pq-dark', function () { doMove(function (x) { if (x.i !== s.i) return false; x.i++; x.result = null; x.picks = [null, null]; if (x.i >= x.items.length) x.status = 'done'; return true; }); })); return; }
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
      var hid = (!res && s.half && s.half.k === qKey(s)) ? s.half.hide : [];
      orderOf(it.q).forEach(function (i, pos) {
        var o = it.q[1][i];
        if (hid.indexOf(i) >= 0) return;
        var cls = '', who = '';
        if (res && h2h) {
          var a0 = s.picks[0].pick || [], a1 = s.picks[1].pick || [];
          who = [a0.indexOf(i) >= 0 ? name(s, 0) : '', a1.indexOf(i) >= 0 ? name(s, 1) : ''].filter(Boolean).join(' · ');
          cls = corr.indexOf(i) >= 0 ? 'ok' : who ? 'bad' : '';
        } else if (res) { cls = corr.indexOf(i) >= 0 ? 'ok' : (res.pick || []).indexOf(i) >= 0 ? 'bad' : ''; }
        else if (seeKey && corr.indexOf(i) >= 0) cls = 'ok';
        else if (mine.indexOf(i) >= 0) cls = 'sel';
        var live = !res && canAnswer;
        var r = optRow(pos, o, cls, live, who);
        if (live) {
          r.setAttribute('data-k', pos);
          r.setAttribute('aria-pressed', mine.indexOf(i) >= 0 ? 'true' : 'false');
          r.addEventListener('click', function () {
            if (multi) { var k = G.sel.indexOf(i); if (k >= 0) G.sel.splice(k, 1); else G.sel.push(i); } else G.sel = [i];
            draw0(true); var b = root.querySelector('button.pq-opt[data-k="' + pos + '"]'); if (b) b.focus();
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
        var lock = btn('Lock in answer', 'pq-dark pq-go', function () { var pick = G.sel.slice().sort(); G.lockAt[qKey(s)] = Date.now(); doMove(h2h ? opH2H(s.i, me, pick, Date.now() - t0, false) : opAnswer(s.i, pick, Date.now() - t0, false)); });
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
    var lw = h2h ? me : ans;
    if (!res && s.lifeOn && s.life && s.life[lw] && (h2h ? !s.picks[me] : canAnswer)) {
      var lr = el('div', 'pq-life'); lr.setAttribute('role', 'group'); lr.setAttribute('aria-label', 'Lifelines');
      var L0 = s.life[lw], single = it.t === 'q' && !isMulti(it.q) && it.q[1].length > 2;
      [['f', '50/50', single && !(s.half && s.half.k === qKey(s))], ['t', '+15 s', !!s.timer && !s.clock], ['s', 'Skip', !h2h]].forEach(function (o) {
        if (o[0] === 't' && !s.timer) return; if (o[0] === 's' && h2h) return;
        var b = el('button', null, o[1]); b.type = 'button'; b.disabled = !L0[o[0]] || !o[2];
        b.setAttribute('aria-label', o[1] + (L0[o[0]] ? '' : ' (used)'));
        b.addEventListener('click', function () { tone(SFX.tick); doMove(opLife(s.i, lw, o[0])); });
        lr.appendChild(b);
      });
      if (lr.children.length) card.appendChild(lr);
    }
    w.appendChild(card);
    if (s.i < 2 && !G.net) { var kh = el('p', 'pq-note pq-kbd', 'Tip: press 1 to 4 to pick, then Enter.'); w.appendChild(kh); }

    if (G.fx && !h2h && (!G.net || G.fx.who === me)) {
      var good = G.fx.ok; card.classList.add(good ? 'good' : 'badfx');
      if (good) { pop('+' + G.fx.g + (s.streak[G.fx.who] > 2 ? ' 🔥' : '')); tone(SFX.ok); } else { pop(G.fx.timeout ? 'Time!' : (s.lives ? '−1 ❤️' : '✗'), true); tone(SFX.bad); buzz(120); }
    } else if (G.fx && h2h) { var mg = G.fx.g ? G.fx.g[me] : 0; if (mg) { pop('+' + mg); tone(SFX.ok); } else { tone(SFX.bad); buzz(120); } card.classList.add(mg ? 'good' : 'badfx'); }
    G.fx = null;

    if (res) {
      var idx = s.i, last = s.i + 1 >= n || outOfLives(s);
      w.appendChild(btn(last ? 'See final score' : 'Next question', 'pq-dark pq-go', function () { doMove(opNext(idx)); }));
      focusFirst('.pq-in>.pq-go');
      if (s.clock && !G.net) { var rk = qKey(s); setTimeout(function () { var c = cur(); if (c === s && c.result && qKey(c) === rk) doMove(opNext(idx)); }, res.ok ? 700 : 2200); }
    }
    if (net.err && G.net) w.appendChild(el('p', 'pq-err', net.err));
    w.appendChild(btn(G.net ? 'End game for both' : 'End game', 'pq-line', function () { doMove(opEnd()); }));
    startTick();
  }

  /* The clock: draws the timer bar and handles time running out. */
  function startTick() { if (!ticker) ticker = setInterval(tick, 250); }
  function stopTick() { if (ticker) clearInterval(ticker); ticker = null; }
  function tick() {
    var s = cur(); if (!G || !s || s.status !== 'play' || !root || root.hidden) return;
    if (s.clock && G.c0) {
      var cl = Math.max(0, s.clock * 1000 - (Date.now() - G.c0)), ck = root.querySelector('#pq-clock');
      if (ck) { ck.querySelector('i').style.width = (100 * cl / (s.clock * 1000)) + '%'; ck.querySelector('b').textContent = Math.ceil(cl / 1000) + ' s'; ck.classList.toggle('low', cl < 10000); }
      var sec = Math.ceil(cl / 1000); if (cl < 5500 && cl > 0 && G.lastTick !== sec) { G.lastTick = sec; tone(SFX.tick); }
      if (cl <= 0 && !G.fired.clock) { G.fired.clock = 1; doMove(function (x) { if (x.status !== 'play') return false; x.status = 'done'; x.timeUp = 1; return true; }); return; }
    }
    if (s.result) return;
    var k = qKey(s), t0 = G.t0[k]; if (!t0) return;
    var el0 = Date.now() - t0, me = G.me, h2h = s.mode === 'h2h';
    if (h2h && !s.timer && s.picks[me] && !s.picks[1 - me] && !G.fired[k + 'mv'] && Date.now() - (G.lockAt[k] || Date.now()) > 20000) { G.fired[k + 'mv'] = 1; draw0(true); }
    if (!s.timer) return;
    var lim = s.timer * 1000 + (s.plus === k ? 15000 : 0), left = Math.max(0, lim - el0), tm = root.querySelector('#pq-timer');
    var ts = Math.ceil(left / 1000); if (left < 3500 && left > 0 && G.lastQT !== k + ts) { G.lastQT = k + ts; tone(SFX.tick); }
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
    if (two && s.lives && (s.lives[0] <= 0) !== (s.lives[1] <= 0)) win = s.lives[0] <= 0 ? 1 : 0;
    var played = s.asked[0] + s.asked[1], ty = typeOf(s);
    var sub = ty === 'lightning' ? (s.timeUp ? 'Time! ' : '') + s.right[0] + ' right in 90 seconds' : ty === 'survival' ? (outOfLives(s) ? 'Out of lives after ' : 'You finished all ') + (s.asked[0] + s.asked[1]) + ' questions' : ty === 'daily' ? 'Daily challenge · ' + s.right[0] + ' of ' + s.items.length + ' right' + (s.practice ? ' (practice run)' : '') : '';
    var h2 = el('h2', null, !played ? 'No questions answered' : !two ? s.pts[0].toLocaleString() + ' points' : win < 0 ? 'It’s a tie!' : name(s, win) + ' wins! 🏆');
    w.appendChild(h2);
    if (sub && played) w.appendChild(el('p', 'pq-big', sub));
    var me = G.net ? G.me : 0, acc0 = s.asked[me] ? s.right[me] / s.asked[me] : 0;
    if (played && (!two || G.net)) { var st = el('div', 'pq-stars', (acc0 >= .9 ? '★★★' : acc0 >= .7 ? '★★☆' : acc0 >= .5 ? '★☆☆' : '☆☆☆')); st.setAttribute('aria-label', Math.round(acc0 * 100) + '% right'); st.style.color = '#F2A900'; w.appendChild(st); }
    /* Count the score up */
    if (played && !two && !calm() && !G.counted) { G.counted = 1; var to = s.pts[0], t0c = Date.now(); (function up() { var f = Math.min(1, (Date.now() - t0c) / 900); h2.textContent = Math.round(to * (1 - Math.pow(1 - f, 3))).toLocaleString() + ' points'; if (f < 1) requestAnimationFrame(up); })(); }
    /* XP, levels and badges (Just me and two-phone games) */
    if (played && (!two || G.net)) {
      var rk = (net.code || 'local') + ':' + (s.round || 0) + ':' + s.items.length;
      if (G.recKey !== rk) { G.recKey = rk; G.party = 0; G.rec = record(s, me, win); }
      w.appendChild(gainCard(G.rec));
      if (!G.party) { G.party = 1; if (G.rec.up || (two ? win === me : acc0 >= .9)) { confetti(); tone(G.rec.up ? SFX.lvl : SFX.win); } }
    }
    if (ty === 'daily' && played) {
      var share = 'STAT-RN daily challenge ' + s.daily + ': ' + s.right[0] + '/' + s.items.length + ' right, ' + s.pts[0].toLocaleString() + ' pts\n' + (s.log || []).map(function (l) { return l[2] ? '🟩' : '🟥'; }).join('') + '\nhttps://www.statrneducation.com/#daily';
      var shb = btn(navigator.share ? 'Share my score' : 'Copy my score', 'pq-red', function () {
        if (navigator.share) navigator.share({ title: 'STAT-RN daily challenge', text: share }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(share).then(function () { shb.textContent = 'Copied!'; });
      }); w.appendChild(shb);
    }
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
    if (!two && played && ty === 'classic') {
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
        if (it.t === 'q' && m[2] && m[2].length) dt.appendChild(el('p', 'pq-note', 'Picked ' + lettersOf(it.q, m[2]) + ' · ' + tag(it)));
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
    else if (ty === 'daily') row.appendChild(btn('Practice run', 'pq-dark', function () { startLocal(dailyState(true)); }));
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
    row.appendChild(btn('My stats', 'pq-line', statsScreen));
    row.appendChild(btn('Close', 'pq-line', close));
    w.appendChild(row);
    if (G.net) { w.appendChild(el('p', 'pq-note', 'Rematch deals a fresh set of questions with the same setup on both devices.')); startPoll(); }
    focusFirst('.pq-row .pq-b');
  }

  /* ---------- progress ---------- */
  function record(s, me, win) {
    var P = loadProf(), before = levelOf(P.xp), had = Object.assign({}, P.badges), ty = typeOf(s), two = s.players === 2;
    var gain = s.pts[me] + (ty === 'daily' && !s.practice ? 100 : 0);
    P.xp += gain; P.games++; P.right += s.right[me]; P.asked += s.asked[me];
    (s.log || []).forEach(function (l) { if (l[1] !== me) return; var c = COURSES[l[0]]; if (!c) return; var a = P.course[c] || [0, 0]; a[1]++; if (l[2]) a[0]++; P.course[c] = a; });
    var pb = false; if (s.pts[me] > (P.best[ty] || 0)) { pb = (P.best[ty] || 0) > 0; P.best[ty] = s.pts[me]; }
    if (ty === 'daily' && !s.practice && !P.daily[s.daily]) P.daily[s.daily] = [s.right[0], s.pts[0]];
    var perfect = s.asked[me] >= 10 && s.right[me] === s.asked[me], ds = dailyStreak(P);
    var got = { first: P.games >= 1, perfect: perfect, streak10: s.best[me] >= 10, streak25: s.best[me] >= 25, survivor: ty === 'survival' && s.right[me] >= 20,
      lightning: ty === 'lightning' && s.right[me] >= 15, daily: Object.keys(P.daily).length > 0, daily3: ds >= 3, daily7: ds >= 7, century: P.right >= 100, thousand: P.right >= 1000,
      h2h: !!G.net && two && win === me, allcourses: COURSES.every(function (c) { return P.course[c] && P.course[c][0] > 0; }),
      master: COURSES.some(function (c) { var a = P.course[c]; return a && a[0] >= 50 && a[0] / a[1] >= .8; }), nolife: perfect && s.lifeOn && !s.lifeUsed };
    var fresh = [];
    BADGES.forEach(function (b) { if (got[b[0]] && !had[b[0]]) { P.badges[b[0]] = today(); fresh.push(b); } });
    saveProf(P);
    var after = levelOf(P.xp);
    return { gain: gain, P: P, lvl: after, up: after.n > before.n, fresh: fresh, pb: pb, ty: ty, streak: ds };
  }
  function levelCard(P, withBtn) {
    var L0 = levelOf(P.xp), box = el('div', 'pq-lv'), r = el('div', 'pq-lvr'), t = el('div');
    t.appendChild(el('p', 'pq-k', 'Level ' + L0.n)); t.querySelector('p').style.color = '#FFC93C';
    t.appendChild(el('strong', null, L0.name)); r.appendChild(t);
    if (withBtn) r.appendChild(btn('My stats & badges', 'pq-line', statsScreen));
    box.appendChild(r);
    var bar = el('div', 'pq-xp'), bi = el('i'); bi.style.width = (L0.next ? Math.round(100 * (P.xp - L0.at) / (L0.next - L0.at)) : 100) + '%'; bar.appendChild(bi); bar.setAttribute('aria-hidden', 'true'); box.appendChild(bar);
    var nb = Object.keys(P.badges).length;
    box.appendChild(el('p', null, P.xp.toLocaleString() + ' XP' + (L0.next ? ' · ' + (L0.next - P.xp).toLocaleString() + ' to ' + levelOf(L0.next).name : ' · top level') + ' · ' + nb + ' of ' + BADGES.length + ' badges'));
    return box;
  }
  function gainCard(R) {
    var c = el('div', 'pq-gain');
    c.appendChild(el('strong', null, '+' + R.gain.toLocaleString() + ' XP' + (R.up ? ' · Level up! 🎉' : '')));
    if (R.pb) c.appendChild(el('p', null, 'New personal best for ' + typeName(R.ty) + '!'));
    c.appendChild(levelCard(R.P, false));
    if (R.fresh.length) {
      c.appendChild(el('p', null, 'New badge' + (R.fresh.length > 1 ? 's' : '') + ' unlocked:'));
      var g = el('div', 'pq-badges'); R.fresh.forEach(function (b) { var d = el('div', 'pq-badge'); d.appendChild(el('span', null, b[1])); d.appendChild(el('strong', null, b[2])); d.appendChild(el('div', null, b[3])); g.appendChild(d); }); c.appendChild(g);
    }
    if (R.ty === 'daily' && R.streak > 1) c.appendChild(el('p', null, '📅 Daily streak: ' + R.streak + ' days'));
    return c;
  }
  function statsScreen() {
    stopPoll(); stopTick(); var keepNet = G && G.net; if (!keepNet) { G = null; }
    var P = loadProf(), w = frame('My stats');
    w.appendChild(el('h2', null, 'Your progress'));
    w.appendChild(levelCard(P, false));
    var acc = P.asked ? Math.round(100 * P.right / P.asked) : 0;
    var hud = el('div', 'pq-hud');
    [['🎮', P.games + ' games'], ['✅', P.right.toLocaleString() + ' right'], ['🎯', acc + '% overall'], ['📅', dailyStreak(P) + '-day streak']].forEach(function (x) { hud.appendChild(el('span', 'pq-pill lt', x[0] + ' ' + x[1])); });
    w.appendChild(hud);
    var bs = el('div', 'pq-sec'); bs.appendChild(el('h3', null, 'Best scores'));
    bs.appendChild(el('p', null, TYPES.map(function (t) { return t[1] + ' ' + t[2] + ': ' + (P.best[t[0]] ? P.best[t[0]].toLocaleString() : '—'); }).join(' · ')));
    w.appendChild(bs);
    var cs = el('div', 'pq-sec'); cs.appendChild(el('h3', null, 'Accuracy by course'));
    var weak = null, wa = 2;
    COURSES.forEach(function (c) {
      var a = P.course[c] || [0, 0], pc = a[1] ? a[0] / a[1] : 0;
      if (a[1] >= 5 && pc < wa) { wa = pc; weak = c; }
    });
    COURSES.forEach(function (c) {
      var a = P.course[c] || [0, 0], pc = a[1] ? Math.round(100 * a[0] / a[1]) : 0;
      var r = el('div', 'pq-cbar' + (c === weak ? ' weak' : '')), b = el('div', 'pq-bar'), i = el('i'); i.style.width = pc + '%'; b.appendChild(i);
      r.appendChild(el('span', null, SHORT[c] || c)); r.appendChild(b); r.appendChild(el('span', null, a[1] ? pc + '%' : '—'));
      r.setAttribute('aria-label', (SHORT[c] || c) + ': ' + (a[1] ? pc + '% of ' + a[1] : 'not played yet')); cs.appendChild(r);
    });
    if (weak) cs.appendChild(btn('Practice my weakest: ' + (SHORT[weak] || weak), 'pq-red', function () {
      cfg.courses = [weak]; cfg.chapters = 'all'; cfg.topic = ''; cfg.style = 'all'; cfg.count = 10; cfg.play = 'solo'; cfg.challenge = 'classic'; save(); startLocal(newState(10));
    }));
    else cs.appendChild(el('p', 'pq-note', 'Answer 5 or more in a course to see your weakest one here.'));
    w.appendChild(cs);
    var bd = el('div', 'pq-sec'); bd.appendChild(el('h3', null, 'Badges'));
    var g = el('div', 'pq-badges');
    BADGES.forEach(function (b) { var on = !!P.badges[b[0]], d = el('div', 'pq-badge' + (on ? '' : ' off')); d.appendChild(el('span', null, b[1])); d.appendChild(el('strong', null, b[2] + (on ? '' : ' (locked)'))); d.appendChild(el('div', null, b[3])); g.appendChild(d); });
    bd.appendChild(g); w.appendChild(bd);
    w.appendChild(el('p', 'pq-note', 'Your progress is saved only on this device. To move it, use Export progress at the bottom of the Study tools page. XP counts in Just me and two-phone games.'));
    var row = el('div', 'pq-row');
    row.appendChild(btn('Back to setup', 'pq-dark', function () { loading(setup); }));
    row.appendChild(btn('Reset my stats', 'pq-line', function () { if (confirm('Reset your level, badges and stats on this device?')) { try { localStorage.removeItem(PROF_KEY); localStorage.removeItem('statrn-pq-best'); } catch (e) {} statsScreen(); } }));
    w.appendChild(row);
    focusFirst('.pq-row .pq-b');
  }
  function dailySetup(w, errMsg) {
    var P = loadProf(), key = today(), done = P.daily[key];
    var d = el('div', 'pq-sec');
    d.appendChild(el('h3', null, 'Today’s challenge · ' + key));
    d.appendChild(el('p', null, '10 questions from across every course. Everyone on STAT-RN gets the same 10 today. 30 seconds each. Your first run counts.'));
    var ds = dailyStreak(P); if (ds) d.appendChild(el('p', 'pq-big', '📅 ' + ds + '-day streak' + (done ? '' : '. Play today to keep it going!')));
    if (done) d.appendChild(el('p', 'pq-note', 'You already played today: ' + done[0] + ' of 10 right, ' + done[1].toLocaleString() + ' points. You can play a practice run. A new challenge starts at midnight.'));
    w.appendChild(d);
    if (errMsg) w.appendChild(el('p', 'pq-err', errMsg));
    var go = btn(done ? 'Play a practice run' : 'Start today’s challenge', 'pq-red pq-go', function () { var x = dailyState(!!done); if (!x.items.length) return; startLocal(x); });
    w.appendChild(go);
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
    var w = frame('Two devices'); w.appendChild(el('p', null, 'Making your game…'));
    api('POST', '', { state: st }).then(function (r) {
      if (r.status !== 200 || !r.data.code) { net.err = (r.data && r.data.error) || 'Could not start a two-device game. Try one phone.'; return setup(); }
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
      w2.appendChild(el('p', null, st.label + ' · ' + st.style + ' · ' + (st.ch === 'survival' ? 'up to ' : '') + st.items.length + ' questions'));
      w2.appendChild(el('p', 'pq-note', (st.ch === 'survival' ? 'Survival: 3 lives each. ' : '') + (st.mode === 'h2h' ? 'Head to head: you both answer every question.' : 'Take turns: you answer every other question.') + (st.timer ? ' ' + st.timer + ' seconds per question.' : ' No timer.') + (st.lifeOn ? ' Lifelines on.' : '')));
      var lb = el('label', 'pq-f', 'Your first name (optional)'), inp = el('input'); inp.type = 'text'; inp.maxLength = 20; inp.autocomplete = 'off'; inp.value = cfg.names[1] || '';
      lb.appendChild(inp); w2.appendChild(lb);
      w2.appendChild(el('p', 'pq-note', 'Names and scores are kept for 24 hours so both devices stay in step, then deleted.'));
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
    var w = frame('Two devices');
    var h = el('h2', null, 'Scan to join'); h.style.textAlign = 'center'; h.style.margin = '6px 0 0'; w.appendChild(h);
    var link = location.origin + location.pathname + '#play=' + net.code;
    /* The barcode comes first: a partner scans it with the phone camera. The code and the link are the backups. */
    var qbox = el('div', 'pq-qr'); qbox.setAttribute('role', 'img'); qbox.setAttribute('aria-label', 'QR code that opens this game. Scan it with your partner\u2019s phone camera.');
    qbox.style.cssText = 'width:min(240px,64vw,30vh);min-width:170px;box-sizing:border-box;margin:0 auto;padding:12px;background:#fff;border-radius:14px;border:1px solid rgba(0,0,0,.12);line-height:0';
    w.appendChild(qbox);
    var qcap = el('p', 'pq-note', 'Your partner points their phone camera at this.'); qcap.style.textAlign = 'center'; w.appendChild(qcap);
    var or = el('p', null, 'Or type this code'); or.style.textAlign = 'center';  or.style.fontWeight = '600'; w.appendChild(or);
    w.appendChild(el('div', 'pq-code', net.code));
    var noQr = function () { qbox.style.display = 'none'; qcap.style.display = 'none'; h.textContent = 'Send this code to your partner'; or.style.display = 'none'; };
    var drawQr = function () { try { var q = window.qrcode(0, 'M'); q.addData(link); q.make(); qbox.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }).replace(/fill="black"/g, 'fill="#0F1B2D"'); var sv = qbox.querySelector('svg'); if (sv) { sv.setAttribute('width', '100%'); sv.setAttribute('height', '100%'); sv.setAttribute('aria-hidden', 'true'); } } catch (e) { noQr(); } };
    if (window.qrcode) drawQr(); else { var qs = document.createElement('script'); qs.src = '/js/qr.js?v=a55c11a85f'; qs.onload = drawQr; qs.onerror = function () { noQr(); }; document.head.appendChild(qs); }
    var msg = el('p', 'pq-note', 'They tap the game button and type it in.'); msg.style.textAlign = 'center'; msg.setAttribute('role', 'status'); w.appendChild(msg);
    var row = el('div', 'pq-row'); row.style.justifyContent = 'center';
    row.appendChild(btn(navigator.share ? 'Share link' : 'Copy link', 'pq-line', function () {
      if (navigator.share) navigator.share({ title: 'Quiz game on STAT-RN', text: 'Join my STAT-RN quiz game. Code: ' + net.code, url: link }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(link).then(function () { msg.textContent = 'Link copied.'; });
    }));
    var inf = el('p', 'pq-note', s.label + ' \u00b7 ' + s.items.length + ' questions \u00b7 ' + (s.ch === 'survival' ? 'Survival, 3 lives each · ' : '') + (s.mode === 'h2h' ? 'Head to head' : 'Take turns') + (s.timer ? ' · ' + s.timer + ' s per question' : ' · No timer') + (s.lifeOn ? ' · Lifelines on' : '')); inf.style.textAlign = 'center';
    var wait = el('p', 'pq-turn', 'Waiting for your partner to join…'); wait.setAttribute('role', 'status'); w.appendChild(wait);
    if (net.err) w.appendChild(el('p', 'pq-err', net.err));
    row.appendChild(btn('Cancel', 'pq-line', function () { act(opEnd()); setup(); })); w.appendChild(row); w.appendChild(inf);
  }

  /* ---------- entry points ---------- */
  function open(from) {
    show(from);
    var s = cur();
    if (G && s && s.status !== 'done') { if (G.net) startPoll(); return draw0(true); }
    loading(from && from.getAttribute && from.getAttribute('data-partner') === 'stats' ? statsScreen : setup); focusFirst('.pq-x');
  }
  document.addEventListener('click', function (e) { var t = e.target && e.target.closest ? e.target.closest('[data-partner]') : null; if (t) { e.preventDefault(); open(t); } });
  function fromHash() {
    if (location.hash === '#daily') { history.replaceState(null, '', location.pathname + location.search); show(null); loading(function () { cfg.challenge = 'daily'; save(); setup(); }); return; }
    var m = /^#play=([A-Za-z0-9]{5})$/.exec(location.hash); if (!m) return;
    if (G && G.net && net.code === m[1].toUpperCase()) return;
    show(null); loading(function () { joinScreen(m[1]); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromHash); else fromHash();
  window.addEventListener('hashchange', fromHash);
})();
