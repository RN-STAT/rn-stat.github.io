/*
 * STAT-RN page runtime. Plain JavaScript, no dependencies.
 *
 * Each page ships its markup as a <template> (holes {{name}}, <template data-sc="if">,
 * <template data-sc="for">, <template data-sc="import">) plus a small component class
 * whose renderVals() returns the values for the holes. This file renders the template
 * with those values and re-renders when setState() is called, patching the page in place.
 */
(function (global) {
  'use strict';
  var doc = global.document;
  var registry = {};
  var templates = {};
  var nextId = 1;

  /* ---------------------------------------------------------------- answer order */
  /*
   * One shared order for answer choices, used by every quiz on the site.
   * STATRN_ORDER(stem, options) returns the choices' own indexes in the order to show them:
   * [2,0,3,1] means "show choice 2 first". The order comes only from the question's own words, so it
   * is the same on every page, every visit and every phone. Answers are still saved, sent and scored
   * by the choice's own index, never by the letter on screen.
   * Choices with a natural order (doses, ages, times, stages, mild to severe) stay in order; plain number
   * lists run low to high or high to low. "Both", "Neither", "None" and "All of these" stay last.
   */
  var ORDER_SALT = 'a4817';
  var UNITS = [[/^(s|sec|seconds?)\b/i, 't', 1], [/^(min|minutes?)\b/i, 't', 60], [/^(h|hr|hours?)\b/i, 't', 3600], [/^days?\b/i, 't', 86400], [/^weeks?\b/i, 't', 604800],
    [/^months?\b/i, 't', 2629800], [/^years?\b/i, 't', 31557600], [/^mL\b/, 'v', 1], [/^L\b/, 'v', 1000], [/^mcg\b/, 'w', 0.001], [/^mg\b/, 'w', 1], [/^g\b/, 'w', 1000]];
  var STEPS = { normal: -2, elevated: -1, mild: 1, moderate: 2, severe: 3, panic: 4, first: 1, second: 2, third: 3, fourth: 4 };
  var LAST = /^(all (three|four|of|are|levels)\b|both$|both (equally|parents|of)\b|neither\b|either\b|none\b)/i;
  /* A choice as [kind, value], or null when it is not a number or a step on a scale. */
  function stepOf(text) {
    var t = String(text).trim(), m, kind = 'n', label = false;
    if (t.length > 40) return null;
    m = /^(normal|elevated|mild|moderate|severe|panic|first|second|third|fourth)( trimester| visit| hypertension)?$/i.exec(t);
    if (m) return ['step', STEPS[m[1].toLowerCase()]];
    if ((m = /^([CTLS])(\d+)\b/.exec(t))) return ['spine', 'CTLS'.indexOf(m[1]) * 100 + +m[2]];
    if ((m = /^stage (\d)\b/i.exec(t))) return ['step', +m[1]];
    if ((m = /^(type|grade|weeks?|age) (?=[\dIV])/i.exec(t))) { label = m[1].toLowerCase().replace(/s$/, ''); t = t.slice(m[0].length); }
    if (label === 'type' && (m = /^(III|II|IV|I)\b/.exec(t))) return ['type', { I: 1, II: 2, III: 3, IV: 4 }[m[1]]];
    t = t.replace(/^(at |about |up to |under |over |above |below |every |within |exactly )+/i, '').replace(/^[\u2212\u2013]/, '-');
    m = /^([+-]?(?:\d[\d,]*)?(?:\.\d+)?)(?:\s*[\u2013-]\s*[\d.,]+)?\s*(.*)$/.exec(t);
    if (!m || !/\d/.test(m[1])) return null;
    var v = parseFloat(m[1].replace(/,/g, '')), rest = m[2];
    if (/^(st|nd|rd|th)\b/.test(rest)) label = 'rank';
    for (var i = 0; i < UNITS.length; i++) if (UNITS[i][0].test(rest)) { kind = UNITS[i][1]; v *= UNITS[i][2]; break; }
    return [label || kind, v, !label];
  }
  /* plain numbers written out of order, alike in everything but the number ("18%", "27%", "36%", "9%") */
  function mixed(opts, s) {
    var seen = {}, like = function (o) { return String(o).replace(/\d[\d,.]*/g, '#').trim(); };
    return opts.length > 2 && opts.every(function (o, i) { if (!s[i] || !s[i][2] || like(o) !== like(opts[0]) || seen[s[i][1]]) return false; return (seen[s[i][1]] = 1); });
  }
  /* 0: no natural order. 1: a scale, keep as written. 2: plain numbers, may also run the other way. */
  function naturalOrder(opts) {
    if (opts.length && opts.every(function (o) { return /^(true|false|yes|no)[.,]?$/i.test(String(o).trim()); })) return 1;
    var s = opts.map(stepOf), n = opts.length, tail = n > 3 && !s[n - 1];
    var use = tail ? s.slice(0, n - 1) : s;
    if (use.length < 3) return 0;
    var up = 0, down = 0, plain = true;
    for (var i = 0; i < use.length; i++) {
      if (!use[i] || use[i][0] !== use[0][0]) return 0;
      if (!use[i][2]) plain = false;
      if (i) { if (use[i][1] > use[i - 1][1]) up++; else if (use[i][1] < use[i - 1][1]) down++; }
    }
    if (up !== use.length - 1 && down !== use.length - 1) return mixed(opts, s) ? 2 : 0;
    return plain && !tail ? 2 : 1;
  }
  function answerRandom(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  }
  global.STATRN_ORDER = function (stem, opts) {
    var ord = opts.map(function (_, i) { return i; }), nat = naturalOrder(opts);
    if (nat === 1) return ord;
    var r = answerRandom(ORDER_SALT + stem + '|' + opts.join('|'));
    if (nat === 2) { var st = opts.map(stepOf); if (mixed(opts, st) && !st.every(function (x, i) { return !i || x[1] < st[i - 1][1]; })) ord.sort(function (a, b) { return st[a][1] - st[b][1]; }); }
    if (nat === 2) return r() < 0.5 ? ord : ord.reverse();
    var free = ord.filter(function (i) { return !LAST.test(String(opts[i]).trim()); }), last = ord.filter(function (i) { return free.indexOf(i) < 0; });
    for (var i = free.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = free[i]; free[i] = free[j]; free[j] = t; }
    return free.concat(last);
  };
  global.STATRN_ORDER.kind = naturalOrder;
  /*
   * A whole short quiz: STATRN_ORDER.set(questions) gives one order for each question, [stem, options, correct index].
   * It starts from STATRN_ORDER and moves the right answer only where the quiz needs it, so that the letters are used evenly
   * (10 questions: each letter 2 or 3 times), the same letter never comes 3 times in a row, and there is no A B C D or A B A B run.
   * Scales, number lists and "None of these" keep their place. Select-all questions are left alone. The result depends only on
   * the questions, so it is the same on every visit.
   */
  var SET_CACHE = {};
  function setCost(at) {
    var c = 0, n = [0, 0, 0, 0], one = at.filter(function (x) { return x > -1; }), lo = Math.floor(one.length / 4), hi = Math.ceil(one.length / 4), i, d;
    one.forEach(function (x) { n[x] = (n[x] || 0) + 1; });
    n.forEach(function (x) { c += Math.max(0, x - hi, lo - x) * 4; });
    for (i = 2; i < at.length; i++) if (at[i] > -1 && at[i] === at[i - 1] && at[i] === at[i - 2]) c += 5;
    for (i = 3; i < at.length; i++) {
      if (Math.min(at[i], at[i - 1], at[i - 2], at[i - 3]) < 0) continue;
      d = at[i] - at[i - 1];
      if (at[i] === at[i - 2] && at[i - 1] === at[i - 3]) c += 1;
      if ((d === 1 || d === -1) && at[i - 1] - at[i - 2] === d && at[i - 2] - at[i - 3] === d) c += 1;
    }
    return c;
  }
  global.STATRN_ORDER.set = function (qs) {
    var id = qs.map(function (q) { return q[0]; }).join('|');
    if (SET_CACHE[id]) return SET_CACHE[id];
    var ords = qs.map(function (q) { return global.STATRN_ORDER(q[0], q[1]); });
    var at = qs.map(function (q, i) { return Array.isArray(q[2]) ? -1 : ords[i].indexOf(q[2]); });
    var can = qs.map(function (q, i) { /* the places the right answer may take */
      if (at[i] < 0) return [];
      var nat = naturalOrder(q[1]), n = q[1].length;
      if (nat === 1 || (!nat && LAST.test(String(q[1][q[2]]).trim()))) return [];
      if (nat === 2) return [at[i], n - 1 - at[i]];
      return q[1].map(function (_, k) { return k; }).filter(function (k) { return k < 4 && !LAST.test(String(q[1][ords[i][k]]).trim()); });
    });
    var best = at.slice(), cost = setCost(at), r = answerRandom(ORDER_SALT + id);
    for (var t = 0; cost && t < 40; t++) {
      var now = at.slice(), c = setCost(now);
      for (var s = 0; c && s < 150; s++) {
        var i = Math.floor(r() * qs.length), k = can[i][Math.floor(r() * can[i].length)], old = now[i];
        if (k === undefined || k === old) continue;
        now[i] = k; var c2 = setCost(now);
        if (c2 <= c) c = c2; else now[i] = old;
      }
      if (c < cost) { cost = c; best = now; }
    }
    return (SET_CACHE[id] = ords.map(function (o, i) {
      if (best[i] === at[i]) return o;
      if (naturalOrder(qs[i][1]) === 2) return o.slice().reverse();
      o = o.slice(); var x = o[best[i]]; o[best[i]] = o[at[i]]; o[at[i]] = x; return o;
    }));
  };

  /* ---------------------------------------------------------------- page routes */
  var CFG = global.DC_PAGE || {};
  var ROOT = CFG.root || '';
  var COURSE_SLUG = {
    'Anatomy & Physiology I': 'anatomy-physiology-1',
    'Anatomy & Physiology II': 'anatomy-physiology-2',
    'Pathophysiology': 'pathophysiology',
    'Pharmacology': 'pharmacology',
    'OB / Maternal-Newborn': 'ob-maternal-newborn',
    'Med-Surg I': 'med-surg-1',
    'Med-Surg II': 'med-surg-2',
    'Critical Care': 'critical-care',
    'Fundamentals': 'fundamentals',
    'Pediatrics': 'pediatrics',
    'Mental Health': 'mental-health'
  };
  var FIXED_COURSE = { PathoChapter: 'Pathophysiology', PharmChapter: 'Pharmacology', PedsChapter: 'Pediatrics',
    OBChapter: 'OB / Maternal-Newborn', MS1Chapter: 'Med-Surg I', MS2Chapter: 'Med-Surg II', CCChapter: 'Critical Care', FundChapter: 'Fundamentals', MHChapter: 'Mental Health' };
  var STATIC = { Main: '', About: 'about/', Donate: 'donate/', Downloads: 'downloads/', StudyTools: 'study-tools/', Shop: 'shop/', Cart: 'cart/', Legal: 'policies/', FutureRN: 'future-rn/', Pathopharm: 'videos/', PedsDose: 'study-tools/peds-dose/', NGN: 'study-tools/next-gen/', Compare: 'study-tools/compare/' };

  function ls(k) { try { return global.localStorage.getItem(k); } catch (e) { return null; } }
  function chapterSlug(num) {
    var m = /(\d+)\s*$/.exec(num || '');
    if (/^Atlas\s+(\w+)/i.test(num || '')) return 'atlas-' + /^Atlas\s+(\w+)/i.exec(num)[1].toLowerCase();
    return m ? 'chapter-' + (m[1].length < 2 ? '0' : '') + m[1] : 'chapter-01';
  }
  function courseUrl(course) { return COURSE_SLUG[course] ? COURSE_SLUG[course] + '/' : 'anatomy-physiology-1/'; }
  function chapterUrl(page) {
    var course = FIXED_COURSE[page] || ls('statrn-course');
    if (page === 'Chapter' && course !== 'Anatomy & Physiology II') course = 'Anatomy & Physiology I';
    return courseUrl(course) + chapterSlug(ls('statrn-chapter')) + '/';
  }
  /* "Chapter.dc.html#x" style links -> real URLs, read at click time from localStorage */
  function resolve(href) {
    var m = /^([A-Za-z0-9]+)\.dc\.html(#.*)?$/.exec(href || '');
    if (!m) return null;
    var page = m[1], hash = m[2] || '', path;
    if (page in STATIC) path = STATIC[page];
    else if (page === 'Course') path = courseUrl(ls('statrn-course'));
    else if (/Chapter$/.test(page)) path = chapterUrl(page);
    else if (page === 'Product') path = 'shop/' + (ls('statrn-product') || 'disease') + '/';
    else path = '';
    return ROOT + path;
  }
  function resolveFull(href) {
    var m = /^([A-Za-z0-9]+)\.dc\.html(#.*)?$/.exec(href || '');
    if (!m) return null;
    return (resolve(m[1] + '.dc.html') || './') + (m[2] || '');
  }
  /* If a page's own course/chapter/product changes in localStorage, go to that URL. */
  function identityUrl() {
    var id = CFG.identity;
    if (!id) return null;
    for (var k in id) {
      if (ls(k) !== null && ls(k) !== id[k]) {
        if (CFG.page === 'Course') return ROOT + courseUrl(ls('statrn-course'));
        if (CFG.page === 'Product') return ROOT + 'shop/' + ls('statrn-product') + '/';
        if (/Chapter$/.test(CFG.page)) {
          if (k === 'statrn-course' && !FIXED_COURSE[CFG.page] && ls('statrn-chapter') === id['statrn-chapter']) {
            // course switched without picking a chapter: open that course's page
            return ROOT + courseUrl(ls('statrn-course'));
          }
          return ROOT + chapterUrl(CFG.page);
        }
      }
    }
    return null;
  }

  /* ---------------------------------------------------------------- compile */
  function parts(s) {
    var out = [], re = /\{\{([^}]*)\}\}/g, last = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > last) out.push(s.slice(last, m.index));
      out.push({ e: m[1].trim() });
      last = re.lastIndex;
    }
    if (last < s.length) out.push(s.slice(last));
    return out;
  }
  function hasHole(p) { for (var i = 0; i < p.length; i++) if (typeof p[i] !== 'string') return true; return false; }

  function compileKids(parent) {
    var out = [];
    var kids = parent.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var c = compileNode(kids[i]);
      if (c) out.push(c);
    }
    return out;
  }
  function compileNode(n) {
    if (n.nodeType === 3) {
      var p = parts(n.data);
      return { t: 3, id: nextId++, p: p, dyn: hasHole(p), s: n.data };
    }
    if (n.nodeType !== 1) return null;
    if (n.localName === 'template' && n.getAttribute('data-sc')) {
      var kind = n.getAttribute('data-sc');
      var body = compileKids(n.content);
      if (kind === 'if') return { t: 'if', id: nextId++, e: parts(n.getAttribute('value'))[0].e, k: body };
      if (kind === 'for') return { t: 'for', id: nextId++, e: parts(n.getAttribute('list'))[0].e, as: n.getAttribute('as'), k: body };
      if (kind === 'import') {
        var props = [];
        for (var a = 0; a < n.attributes.length; a++) {
          var at = n.attributes[a];
          if (/^(data-sc|name|hint-.*)$/.test(at.name)) continue;
          props.push([at.name.replace(/-([a-z])/g, function (_, ch) { return ch.toUpperCase(); }), parts(at.value)]);
        }
        return { t: 'import', id: nextId++, name: n.getAttribute('name'), props: props };
      }
    }
    var attrs = [];
    for (var j = 0; j < n.attributes.length; j++) {
      var at2 = n.attributes[j];
      attrs.push([at2.name, parts(at2.value)]);
    }
    return { t: 1, id: nextId++, tag: n.localName, ns: n.namespaceURI, a: attrs, k: compileKids(n.localName === 'template' ? n.content : n) };
  }

  /* ---------------------------------------------------------------- render */
  function lookup(expr, scope, vals) {
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    var path = expr.split('.');
    var v = (scope && Object.prototype.hasOwnProperty.call(scope, path[0])) ? scope[path[0]] : (vals ? vals[path[0]] : undefined);
    for (var i = 1; i < path.length && v != null; i++) v = v[path[i]];
    return v;
  }
  function text(v) { return (v === null || v === undefined || v === false || v === true) ? '' : String(v); }
  function joinParts(p, scope, vals) {
    var s = '';
    for (var i = 0; i < p.length; i++) s += typeof p[i] === 'string' ? p[i] : text(lookup(p[i].e, scope, vals));
    return s;
  }

  function Ctx(root) { this.root = root; this.mounts = []; this.refs = []; }

  function buildList(nodes, scope, vals, ctx, key, out, comp) {
    for (var i = 0; i < nodes.length; i++) buildNode(nodes[i], scope, vals, ctx, key, out, comp);
    return out;
  }
  function buildNode(c, scope, vals, ctx, key, out, comp) {
    if (c.t === 3) {
      var tn = doc.createTextNode(c.dyn ? joinParts(c.p, scope, vals) : c.s);
      tn.__dcKey = key + c.id;
      out.push(tn);
      return;
    }
    if (c.t === 'if') {
      if (lookup(c.e, scope, vals)) buildList(c.k, scope, vals, ctx, key, out, comp);
      return;
    }
    if (c.t === 'for') {
      var list = lookup(c.e, scope, vals) || [];
      for (var i = 0; i < list.length; i++) {
        var sc = Object.create(scope || null);
        sc[c.as] = list[i];
        buildList(c.k, sc, vals, ctx, key + c.id + '.' + i + '/', out, comp);
      }
      return;
    }
    if (c.t === 'import') {
      var props = {};
      for (var p = 0; p < c.props.length; p++) {
        var pp = c.props[p][1];
        props[c.props[p][0]] = (pp.length === 1 && typeof pp[0] !== 'string') ? lookup(pp[0].e, scope, vals) : joinParts(pp, scope, vals);
      }
      var slot = key + c.id;
      comp.__kids = comp.__kids || {};
      var child = comp.__kids[slot];
      if (!child) {
        child = comp.__kids[slot] = new registry[c.name](props);
        child.__root = ctx.root;
        ctx.mounts.push(child);
      }
      child.props = props;
      var cv = child.renderVals();
      buildList(templates[c.name], null, cv, ctx, slot + '>', out, child);
      return;
    }
    var el = c.ns && c.ns !== 'http://www.w3.org/1999/xhtml' ? doc.createElementNS(c.ns, c.tag) : doc.createElement(c.tag);
    el.__dcKey = key + c.id;
    for (var a = 0; a < c.a.length; a++) {
      var name = c.a[a][0], pr = c.a[a][1];
      var single = pr.length === 1 && typeof pr[0] !== 'string';
      if (name.slice(0, 2) === 'on' && single) {
        var fn = lookup(pr[0].e, scope, vals);
        if (typeof fn === 'function') {
          var ev = name.slice(2);
          if (ev === 'change' && (c.tag === 'textarea' || (c.tag === 'input' && !/^(checkbox|radio|file)$/.test(attrOf(c, 'type'))))) ev = 'input';
          (el.__dcOn = el.__dcOn || {})[ev] = fn;
        }
        continue;
      }
      if (name === 'ref' && single) {
        var rf = lookup(pr[0].e, scope, vals);
        if (typeof rf === 'function') ctx.refs.push([el.__dcKey, rf]);
        continue;
      }
      var v;
      if (single) {
        v = lookup(pr[0].e, scope, vals);
        if (v === false || v === null || v === undefined) {
          if (name.slice(0, 5) === 'aria-' && v === false) v = 'false';
          else continue;
        } else if (v === true) v = name.slice(0, 5) === 'aria-' ? 'true' : '';
        else v = String(v);
      } else v = hasHole(pr) ? joinParts(pr, scope, vals) : pr[0] === undefined ? '' : pr.join('');
      if (name === 'href') {
        var r = resolveFull(v);
        if (r !== null) { el.__dcRoute = v; v = r; }
      }
      if (name === 'value' && single && /^(input|textarea|select)$/.test(c.tag)) el.__dcValue = v;
      el.setAttribute(name, v);
    }
    buildList(c.k, scope, vals, ctx, key, [], comp).forEach(function (k) { el.appendChild(k); });
    out.push(el);
  }
  function attrOf(c, n) { for (var i = 0; i < c.a.length; i++) if (c.a[i][0] === n) return c.a[i][1].join(''); return ''; }

  /* ---------------------------------------------------------------- patch */
  function same(o, n) {
    if (o.nodeType !== n.nodeType) return false;
    if (o.nodeType === 3) return true;
    return o.nodeName === n.nodeName && (o.nodeName !== 'INPUT' || o.type === n.type);
  }
  function patchNode(o, n) {
    if (o.__dcOwn) return; /* drawn by another script (a Next Gen case): opening the menu must not wipe it */
    if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; return; }
    var oa = o.attributes, na = n.attributes, i;
    for (i = oa.length - 1; i >= 0; i--) if (!n.hasAttribute(oa[i].name)) o.removeAttribute(oa[i].name);
    for (i = 0; i < na.length; i++) if (o.getAttribute(na[i].name) !== na[i].value) o.setAttribute(na[i].name, na[i].value);
    o.__dcOn = n.__dcOn; o.__dcRoute = n.__dcRoute; o.__dcValue = n.__dcValue;
    if (n.__dcValue !== undefined && o.value !== n.__dcValue && doc.activeElement !== o) o.value = n.__dcValue;
    else if (n.__dcValue !== undefined && o.value !== n.__dcValue && o.nodeName === 'SELECT') o.value = n.__dcValue;
    patchChildren(o, Array.prototype.slice.call(n.childNodes));
  }
  function patchChildren(parent, kids) {
    var old = {};
    for (var c = parent.firstChild; c; c = c.nextSibling) if (c.__dcKey) old[c.__dcKey] = c;
    var ref = parent.firstChild;
    for (var i = 0; i < kids.length; i++) {
      var n = kids[i];
      var o = n.__dcKey && old[n.__dcKey];
      while (ref && ref.__dcKeep) ref = ref.nextSibling; /* added by another script (the topic search): stays where it is */
      if (o && same(o, n)) { delete old[n.__dcKey]; patchNode(o, n); n = o; }
      if (n === ref) ref = ref.nextSibling;
      else parent.insertBefore(n, ref);
    }
    while (ref) { var nx = ref.nextSibling; if (!ref.__dcKeep) parent.removeChild(ref); ref = nx; }
  }
  function finishNew(root) {
    // properties the markup can't carry (muted video, controlled values)
    var vids = root.querySelectorAll ? root.querySelectorAll('video[muted]') : [];
    for (var i = 0; i < vids.length; i++) vids[i].muted = true;
  }

  /* ---------------------------------------------------------------- components */
  function Logic(props) { this.props = props || {}; this.state = undefined; }
  Logic.prototype.setState = function (patch) {
    if (typeof patch === 'function') patch = patch(this.state || {}, this.props);
    this.state = Object.assign({}, this.state || {}, patch || {});
    schedule(this.__root);
  };
  Logic.prototype.forceUpdate = function () { schedule(this.__root); };
  Logic.prototype.renderVals = function () { return {}; };

  function Root(name, mount) {
    this.name = name; this.mount = mount; this.comp = new registry[name]({}); this.comp.__root = this;
    this.pending = false; this.first = true;
  }

  /* Give each link a real, item-specific href (chapter rows, product cards), so
     new tabs, no-JS visitors and search engines get the right page. Clicks still
     resolve through __dcRoute. */
  function namesIn(text, names) {
    var hit = names.filter(function (n) { return text.indexOf(n) !== -1; });
    return hit.filter(function (n) { return !hit.some(function (o) { return o !== n && o.indexOf(n) !== -1; }); });
  }
  function fixLinks(rootEl) {
    var cat = window.STATRN_CATALOG || [];
    var names = cat.map(function (p) { return p.name; });
    var as = rootEl.querySelectorAll('a');
    for (var i = 0; i < as.length; i++) {
      var a = as[i], r = a.__dcRoute;
      if (!r) continue;
      var m = /^([A-Za-z0-9]+)\.dc\.html(#.*)?$/.exec(r);
      if (!m) continue;
      var page = m[1], hash = m[2] || '';
      if (/Chapter$/.test(page)) {
        var t = a.textContent;
        var c = /Atlas\s+([A-Z])/.exec(t), num = c ? 'Atlas ' + c[1] : null;
        if (!num) { c = /(?:Chapter|Ch\.)\s*(\d+)/.exec(t); num = c ? c[1] : null; }
        if (!num) continue;
        var course = FIXED_COURSE[page] || ls('statrn-course');
        if (page === 'Chapter') course = (parseInt(num, 10) >= 13) ? 'Anatomy & Physiology II' : 'Anatomy & Physiology I';
        a.setAttribute('href', ROOT + courseUrl(course) + chapterSlug(num) + '/' + hash);
      } else if (page === 'Course') {
        var lbl = a.textContent.trim(), cn = ({ 'A&P 1': 'Anatomy & Physiology I', 'A&P 2': 'Anatomy & Physiology II' })[lbl] || lbl;
        if (COURSE_SLUG[cn]) a.setAttribute('href', ROOT + COURSE_SLUG[cn] + '/' + hash);
      } else if (page === 'Product' && names.length) {
        var el = a, found = null;
        for (var up = 0; el && up < 6 && !found; up++, el = el.parentElement) {
          var txt = el.textContent + ' ' + [].map.call(el.querySelectorAll('img[alt]'), function (im) { return im.alt; }).join(' ');
          var h = namesIn(txt, names);
          if (h.length === 1) found = h[0]; else if (h.length > 1) break;
        }
        if (found) a.setAttribute('href', ROOT + 'shop/' + cat[names.indexOf(found)].id + '/' + hash);
      }
    }
  }
  Root.prototype.render = function (opts) {
    this.pending = false;
    var ctx = new Ctx(this);
    var vals = this.comp.renderVals();
    var nodes = buildList(templates[this.name], null, vals, ctx, '', [], this.comp);
    if (this.first) {
      while (this.mount.firstChild) this.mount.removeChild(this.mount.firstChild);
      nodes.forEach(function (n) { this.mount.appendChild(n); }, this);
      finishNew(this.mount);
    } else {
      patchChildren(this.mount, nodes);
      finishNew(this.mount);
    }
    try { fixLinks(this.mount); } catch (e) { console.error(e); }
    if (opts && opts.noLifecycle) { this.first = false; return; }
    var self = this;
    // refs: find the live element for each key
    if (ctx.refs.length) {
      var byKey = {};
      var walker = doc.createTreeWalker(this.mount, 1, null);
      for (var el = walker.currentNode; el; el = walker.nextNode()) if (el.__dcKey) byKey[el.__dcKey] = el;
      ctx.refs.forEach(function (r) { try { r[1](byKey[r[0]] || null); } catch (e) { console.error(e); } });
    }
    var mounts = ctx.mounts;
    if (this.first) mounts.push(this.comp);
    this.first = false;
    mounts.forEach(function (c) { if (c.componentDidMount) { try { c.componentDidMount(); } catch (e) { console.error(e); } } });
    if (self.pending) self.render();
  };
  var queue = [];
  function schedule(root) {
    if (!root || root.pending) return;
    root.pending = true;
    if (root.first) return;
    queue.push(root);
    Promise.resolve().then(function () {
      var q = queue; queue = [];
      q.forEach(function (r) { if (r.pending) r.render(); });
    });
  }

  /* ---------------------------------------------------------------- events */
  function dispatch(e) {
    var handled = false;
    for (var n = e.target; n && n !== doc; n = n.parentNode) {
      var fn = n.__dcOn && n.__dcOn[e.type];
      if (fn) {
        handled = true;
        try { fn(e); } catch (err) { console.error(err); }
        if (e.cancelBubble) break;
      }
    }
    if (e.type !== 'click') return;
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (a && a.__dcRoute && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0 && a.target !== '_blank') {
      e.preventDefault();
      var url = resolveFull(a.__dcRoute);
      var here = global.location.pathname;
      var dest = new URL(url, global.location.href);
      if (dest.pathname === here && dest.hash) { global.location.hash = dest.hash; var t = doc.getElementById(dest.hash.slice(1)); if (t) t.scrollIntoView(); return; }
      global.location.href = url;
      return;
    }
    if (handled) {
      var go = identityUrl();
      if (go) global.location.href = go;
    }
  }

  function start() {
    ['click', 'input', 'change', 'keydown', 'submit'].forEach(function (t) { doc.addEventListener(t, dispatch); });
    // page identity (course, chapter or product) for this URL
    if (CFG.identity) for (var k in CFG.identity) { try { global.localStorage.setItem(k, CFG.identity[k]); } catch (e) {} }
    var mount = doc.getElementById('dc-root');
    if (!mount || !CFG.page) return;
    var root = new Root(CFG.page, mount);
    global.DC.root = root;
    root.render();
  }

  function loadTemplates() {
    var ts = doc.querySelectorAll('template[data-dc-template]');
    for (var i = 0; i < ts.length; i++) templates[ts[i].getAttribute('data-dc-template')] = compileKids(ts[i].content);
  }

  global.DC = {
    registry: function (n) { return registry[n]; },
    Logic: Logic,
    define: function (name, cls) { registry[name] = cls; },
    loadTemplates: loadTemplates,
    templates: templates,
    Root: Root,
    resolve: resolveFull,
    start: function () { loadTemplates(); start(); },
    prerender: function (name, mount) {
      loadTemplates();
      if (CFG.identity) for (var k in CFG.identity) { try { global.localStorage.setItem(k, CFG.identity[k]); } catch (e) {} }
      var r = new Root(name, mount);
      r.render({ noLifecycle: true });
      return r;
    }
  };
  global.DCLogic = Logic;
})(window);
