/* STAT-RN study library (/library/): menu by chapter, topic videos, practice questions, practice exam,
   a welcome video and a guided tour on first use. Content comes from the vcode function with the
   access pass saved by /redeem/. Built into the page only when the build runs with VIDEO_CODES. */
(function () {
  'use strict';
  const KEY = 'statrn-vpass', FN = '/.netlify/functions/vcode', WKEY = 'statrn-lib-welcomed', LAST = 'statrn-lib-last', ACT = 'statrn-lib-active', PKEY = 'statrn-lib-pk', PKD = 'statrn-lib-pk-dismissed', RESUME = 'statrn-lib-resume';
  const L = 'ABCDEFGHIJKL';
  const TYPE = { mc: 'Multiple choice', sata: 'Select all that apply', order: 'Ordered response', matrix: 'Matrix', cloze: 'Drop-down', bowtie: 'Bowtie', highlight: 'Highlight', calc: 'Calculation' };
  const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
  const $ = (s, r) => (r || document).querySelector(s);
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  function el(tag, a, kids) {
    const e = document.createElement(tag);
    for (const k in a || {}) {
      const v = a[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'style') e.style.cssText = v;            // CSSOM, allowed under the page's strict CSP
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    (kids || []).forEach((c) => { if (c != null && c !== false) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  const day = (t) => new Date(t).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
  const say = (t) => { const s = $('#lb-say'); s.textContent = ''; setTimeout(() => { s.textContent = t; }, 30); };
  /* While a full-screen layer is open (the test view, the tour), the page behind it is inert, so Tab and screen
     readers stay in the layer. The announcer and dialogs stay live. Returns a function that undoes it. */
  function shut(layer) {
    const off = [];
    for (let n = layer; n && n.parentElement && n !== document.body; n = n.parentElement)
      [...n.parentElement.children].forEach((s) => { if (s !== n && !s.inert && !/^(SCRIPT|STYLE|DIALOG)$/.test(s.tagName) && !s.matches('[aria-live], .lb-idle')) { s.inert = true; off.push(s); } });
    return () => { off.forEach((s) => { s.inert = false; }); off.length = 0; };
  }

  /* The session itself is an HttpOnly cookie that only the vcode function sees; this page never holds the token. */
  const JSONH = { 'Content-Type': 'application/json' };
  let IDX = null, CH = [], MORE = [];
  const SETS = {}, VID = {};
  let ticker = null;

  /* ---------- server ---------- */
  function api(q) {
    return fetch(FN + '?' + q, { credentials: 'same-origin' }).then((r) => {
      if (r.ok) return r;
      return r.json().catch(() => ({})).then((d) => { throw { s: r.status, d }; });
    });
  }
  function denied(e) {
    if (e && e.s === 401) { store.del(KEY); lock(e.d.error || 'This device was signed out.', true); return true; }
    if (e && e.s === 410) { lock('Your 6 months of access ended on ' + day(e.d.expiresAt) + '.', false); return true; }
    return false;
  }
  function lock(text, link) {
    document.body.classList.add('lb-locked');
    const v = $('#lb-view'); v.textContent = '';
    v.appendChild(el('div', { class: 'lb-lock' }, [el('h1', { text: 'Your study library' }), el('p', { text }),
      link ? el('div', { class: 'lb-lockbtns' }, [el('a', { class: 'lb-btn lb-red', href: '../redeem/', text: 'Redeem a new code' }),
        el('a', { class: 'lb-btn lb-ghost', href: '../redeem/?signin=1', text: 'Returning student? Sign in' })]) : null]));
  }
  function loadSet(id) {
    if (SETS[id]) return Promise.resolve(SETS[id]);
    return api('q=' + encodeURIComponent(id)).then((r) => r.json()).then((s) => (SETS[id] = s));
  }
  function signOut(why) {
    const done = () => { store.del(KEY); store.del(ACT); location.replace('../redeem/?signin=1&' + (why === 'idle' ? 'idle=1' : 'out=1')); };
    fetch(FN, { method: 'POST', credentials: 'same-origin', headers: JSONH, body: JSON.stringify({ action: 'signout' }), keepalive: true }).then(done, done);
  }

  /* ---------- auto sign-out after 30 minutes without activity ----------
     Taps, keys, scrolling and a playing video count as activity, in any tab of the library. A warning shows for the
     last minute. While the student is active the page pings the server every 4 minutes; the server ends any session
     unused for 35 minutes, so a session left open on a shared computer can't be picked up later. */
  const idle = (function () {
    const LIMIT = 30 * 60 * 1000, WARN = 60 * 1000, PING = 4 * 60 * 1000;
    let last = Math.max(Date.now(), 0), pinged = Date.now(), box = null, prev = null, timer = null, gone = false;
    const latest = () => Math.max(last, Number(store.get(ACT, 0)) || 0);
    function mark() {
      const now = Date.now();
      if (gone || now - last < 2000) return;
      last = now; store.set(ACT, now);
      if (box) hide();
      if (now - pinged > PING) { pinged = now; api('ping=1').catch((e) => { denied(e); }); }
    }
    /* Focus goes back to where it was before the warning (or to the page), not to the top of the page. */
    function hide() { if (box) { const had = box.contains(document.activeElement); box.remove(); box = null; if (had) { const t = prev && prev.isConnected && !prev.closest('[inert]') ? prev : $('#lib-main'); if (t) t.focus({ preventScroll: true }); } } }
    function show(left) {
      const secs = Math.max(0, Math.ceil(left / 1000));
      if (!box) {
        /* Close the welcome box and the tour first: an open modal would sit on top and block "Stay signed in". */
        const d = $('#lb-welcome'); if (d && d.open) d.close();
        try { tour.end(); } catch (e) {}
        box = el('div', { class: 'lb-idle', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'lb-idh', 'aria-describedby': 'lb-idt' }, [
          el('h2', { id: 'lb-idh', text: 'Still studying?' }), el('p', { id: 'lb-idt' }),
          el('div', { class: 'lb-wbtns' }, [el('button', { type: 'button', class: 'lb-btn lb-red', onclick: () => { last = 0; mark(); }, text: 'Stay signed in' }),
            el('button', { type: 'button', class: 'lb-btn lb-ghost', onclick: () => out('out'), text: 'Sign out now' })])]);
        prev = document.activeElement; document.body.appendChild(box); $('button', box).focus();
      }
      $('#lb-idt', box).textContent = 'For your security, we’ll sign you out in ' + secs + ' second' + (secs === 1 ? '' : 's') + '. Your progress stays saved on this device. It doesn’t move to your other devices.';
    }
    function out(why) { if (gone) return; gone = true; clearInterval(timer); hide(); const d = $('#lb-welcome'); if (d && d.open) d.close(); signOut(why); }
    function check() {
      if (gone) return;
      const left = LIMIT - (Date.now() - latest());
      if (left <= 0) return out('idle');
      if (left <= WARN) show(left); else hide();
    }
    function start() {
      last = Date.now(); store.set(ACT, last);
      ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach((t) => addEventListener(t, mark, { capture: true, passive: true }));
      addEventListener('scroll', mark, { capture: true, passive: true });
      document.addEventListener('timeupdate', (e) => { if (e.target && !e.target.paused) mark(); }, true);
      addEventListener('message', (e) => {
        /* Only Bunny's player, only from our own player frame, only its documented events. */
        if (e.origin !== 'https://player.mediadelivery.net' || !e.source) return;
        const fr = [].find.call(document.querySelectorAll('.lb-iframe'), (f) => f.contentWindow === e.source);
        if (!fr) return;
        let m = e.data; if (typeof m === 'string') { try { m = JSON.parse(m); } catch (x) { return; } }
        if (m && m.context === 'player.js' && (m.event === 'play' || m.event === 'timeupdate' || m.event === 'ready')) mark();
        if (m && m.context === 'player.js' && m.event === 'timeupdate') { const t = m.value && (m.value.seconds != null ? m.value.seconds : m.value.currentTime); if (t == null || t > 1) markSeen(fr.dataset.vid); }
      });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
      addEventListener('storage', (e) => { if (e.key === ACT) check(); if (e.key === KEY && !e.newValue && !gone) { gone = true; location.replace('../redeem/?signin=1&out=1'); } });
      timer = setInterval(check, 1000);
    }
    /* Back after more than 30 minutes away (tab closed, phone asleep): sign out before showing anything. */
    function expired() { const a = Number(store.get(ACT, 0)) || 0; return !!a && Date.now() - a > LIMIT; }
    return { start, expired, out };
  })();

  /* ---------- watch progress (this device) ----------
     For each video: where the student stopped, its length, and whether they finished it (92% or more, or within the
     last 15 seconds). A finished video stays finished when it's watched again. */
  const POS = 'statrn-vid-pos', LASTVID = 'statrn-lib-lastvid', SPEED = 'statrn-lib-speed';
  const SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];
  const fmt = (s) => { s = Math.max(0, Math.round(Number(s) || 0)); const m = Math.floor(s / 60), x = s % 60; return m + ':' + (x < 10 ? '0' : '') + x; };
  const spoken = (s) => { s = Math.max(0, Math.round(Number(s) || 0)); const m = Math.floor(s / 60), x = s % 60, w = (n, u) => n + ' ' + u + (n === 1 ? '' : 's');
    return m && x ? w(m, 'minute') + ' ' + w(x, 'second') : m ? w(m, 'minute') : w(x, 'second'); };
  function posAll() { const a = store.get(POS, {}); return a && typeof a === 'object' && !Array.isArray(a) ? a : {}; }
  function posOf(id) { const p = posAll()[id]; return Array.isArray(p) ? { t: Number(p[0]) || 0, d: Number(p[1]) || 0, done: p[2] === 1, at: Number(p[3]) || 0 } : { t: 0, d: 0, done: false, at: 0 }; }
  const durOf = (x) => (x && (Number(x.dur) || posOf(x.id).d)) || 0;
  let posWrote = 0;
  function posSave(id, t, d, force) {
    if (!id || id === 'intro' || !VID[id] || !(t >= 0)) return;
    const now = Date.now();
    if (!force && now - posWrote < 4000) return;
    posWrote = now;
    const a = posAll(), was = posOf(id), dd = Number(d) > 0 ? Number(d) : was.d;
    const fin = was.done || (dd > 0 && (t >= dd * 0.92 || t >= dd - 15));
    a[id] = [Math.round(t), Math.round(dd), fin ? 1 : 0, now];
    store.set(POS, a);
    if (fin && !was.done) say('Finished: ' + (VID[id].name || 'this video') + '.');
    document.querySelectorAll('.lb-vbtn').forEach((b) => { if (b.dataset.vid === id) cardState(b); });
  }
  /* Where to pick up: the saved spot, unless it's near the start or the end. */
  function resumeAt(id) { const p = posOf(id); return p.t > 5 && (!p.d || p.t < p.d - 15) ? p.t : 0; }
  function fracOf(id) { const p = posOf(id); return p.done ? 1 : p.d ? Math.min(1, p.t / p.d) : 0; }

  /* ---------- video player ----------
     Videos are hosted files or Bunny Stream; the list gives each one's URL or marks it streamed. Nothing plays until
     the student taps play or a topic, and playsinline keeps iPhone Safari from forcing full screen.
     o.onTime(id, seconds) and o.onEnd(id) let the lesson view follow along. */
  function player(o) {
    o = o || {};
    const h = el('h2', { class: 'lb-ph', tabindex: '-1' }), st = el('p', { class: 'lb-pst', role: 'status' });
    const v = el('video', { controls: true, playsinline: true, 'webkit-playsinline': true, preload: 'metadata', class: 'lb-video' });
    v.playsInline = true;
    let vidNow = '', pending = 0, seekTo = null;
    /* Speed (files only; the Bunny player has its own speed menu). Kept for next time on this device. */
    const sp = el('select', { class: 'lb-spsel', 'aria-label': 'Playback speed' }, SPEEDS.map((s) => el('option', { value: String(s), text: s === 1 ? 'Normal (1×)' : s + '×' })));
    const rate = () => { const r = Number(store.get(SPEED, 1)); return SPEEDS.includes(r) ? r : 1; };
    sp.value = String(rate());
    sp.onchange = () => { const r = Number(sp.value); store.set(SPEED, r); v.playbackRate = r; v.defaultPlaybackRate = r; say('Speed ' + (r === 1 ? 'normal' : r + ' times') + '.'); };
    const again = el('button', { type: 'button', class: 'lb-link lb-again', hidden: true, text: 'Start from the beginning', onclick: () => { again.hidden = true; note.textContent = ''; seek(0, true); } });
    const note = el('span', { class: 'lb-pnote' });
    const tools = el('div', { class: 'lb-ptools' }, [el('span', { class: 'lb-resume' }, [note, again]), el('label', { class: 'lb-speed' }, [el('span', { text: 'Speed' }), sp])]);
    const resumed = (t) => { if (t > 0) { note.textContent = 'Picking up at ' + fmt(t) + '. '; again.hidden = false; } else { note.textContent = ''; again.hidden = true; } };
    const wide = (on) => box.classList.toggle('is-wide', !!on);
    v.addEventListener('loadedmetadata', () => {
      if (v.videoWidth && v.videoHeight) wide(v.videoWidth > v.videoHeight);
      v.playbackRate = v.defaultPlaybackRate = rate();
      if (seekTo != null) { v.currentTime = seekTo; seekTo = null; } else if (pending) { v.currentTime = pending; }
      pending = 0;
    });
    v.addEventListener('play', () => { v.playbackRate = rate(); });
    v.addEventListener('timeupdate', () => {
      if (v.currentTime > 1) markSeen(vidNow);   /* watched once it has really played, not on a tap */
      if (!v.paused) posSave(vidNow, v.currentTime, v.duration);
      if (o.onTime) o.onTime(vidNow, v.currentTime);
    });
    v.addEventListener('pause', () => { if (v.currentTime > 0) posSave(vidNow, v.currentTime, v.duration, true); });
    v.addEventListener('ended', () => { posSave(vidNow, v.duration, v.duration, true); if (o.onEnd) o.onEnd(vidNow); });
    v.addEventListener('error', () => { if (v.getAttribute('src')) st.textContent = 'This video didn’t load. Check your connection and try again.'; });
    /* Streamed videos (Bunny Stream): the server signs a player link that works for 5 minutes, asked for only when the
       student taps. The page shows a poster and play button until then. Bunny's player speaks player.js, so this page
       can follow the time (to save the spot) and jump to a part. */
    const SP = 'https://player.mediadelivery.net';
    const fw = el('div', { class: 'lb-frame', hidden: true });
    let want = 0, cur = '';
    const clearFrame = () => { fw.textContent = ''; fw.hidden = true; cur = ''; };
    const frame = () => $('iframe', fw);
    const tell = (method, value) => { const f = frame(); if (f && f.contentWindow) try { f.contentWindow.postMessage(JSON.stringify(value === undefined ? { context: 'player.js', method } : { context: 'player.js', method, value }), SP); } catch (e) {} };
    function onMsg(e) {
      if (!box.isConnected) { removeEventListener('message', onMsg); return; }
      const f = frame();
      if (e.origin !== SP || !f || e.source !== f.contentWindow) return;
      let m = e.data; if (typeof m === 'string') { try { m = JSON.parse(m); } catch (x) { return; } }
      if (!m || m.context !== 'player.js') return;
      if (m.event === 'ready') {
        ['play', 'pause', 'timeupdate', 'ended'].forEach((ev) => tell('addEventListener', ev));
        const t = seekTo != null ? seekTo : pending; seekTo = null; pending = 0;
        if (t) { tell('setCurrentTime', t); tell('play'); }
      } else if (m.event === 'timeupdate' && m.value) {
        const t = Number(m.value.seconds != null ? m.value.seconds : m.value.currentTime), d = Number(m.value.duration) || 0;
        if (t >= 0) { posSave(cur, t, d); if (o.onTime) o.onTime(cur, t); }
      } else if (m.event === 'ended') { const x = VID[cur]; const d = durOf(x); posSave(cur, d, d, true); if (o.onEnd) o.onEnd(cur); }
    }
    addEventListener('message', onMsg);
    function stream(id, x, start) {
      v.pause(); v.hidden = true; v.removeAttribute('src'); fw.hidden = false; wide(true);
      if (cur === id && frame()) return;
      fw.textContent = ''; cur = id; const n = ++want;
      const go = () => {
        fw.textContent = ''; st.textContent = 'Loading video…';
        api('embed=' + encodeURIComponent(x.id || id) + (start ? '&start=1' : '')).then((r) => r.json()).then((d) => {
          if (n !== want) return;
          if (!d.embed || d.embed.indexOf(SP + '/embed/') !== 0) throw {};
          st.textContent = '';
          const f = el('iframe', { title: 'Video: ' + h.textContent, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true,
            referrerpolicy: 'no-referrer', class: 'lb-iframe', 'data-vid': id });
          f.addEventListener('load', () => { ['ready', 'play', 'timeupdate', 'ended'].forEach((ev) => { try { f.contentWindow.postMessage(JSON.stringify({ context: 'player.js', method: 'addEventListener', value: ev }), SP); } catch (e) {} }); });
          f.src = d.embed; fw.appendChild(f);
        }).catch((e) => { if (n === want && !denied(e)) st.textContent = (e && e.s === 429) ? e.d.error : 'This video didn’t load. Check your connection and try again.'; });
      };
      if (start) return go();
      fw.appendChild(el('button', { type: 'button', class: 'lb-tap', 'aria-label': 'Play video' + (pending ? ' from ' + fmt(pending) : ''), onclick: () => { start = true; go(); } }, [
        x.poster ? el('img', { src: x.poster, alt: '' }) : null, el('span', { class: 'lb-tapbtn', 'aria-hidden': 'true', text: '▶' })]));
      fw.lbGo = () => { start = true; go(); };
    }
    /* Jump to a time (a part of the video) and play. From a tap, so playing is allowed. */
    function seek(t, play) {
      if (cur) {
        if (frame()) { tell('setCurrentTime', t); if (play) tell('play'); }
        else { seekTo = t; pending = 0; if (fw.lbGo) fw.lbGo(); }
        return;
      }
      if (!v.getAttribute('src')) return;
      if (v.readyState >= 1) { v.currentTime = t; pending = 0; } else seekTo = t;
      if (play) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    }
    const stage = el('div', { class: 'lb-stage' }, [v, fw]);
    const box = el('section', { class: 'lb-player', hidden: true, 'aria-label': 'Video player' }, [h, st, stage, tools]);
    return {
      node: box,
      /* load(id): show the video ready to play, at the student's saved spot. play(): also start it, only from a tap. */
      load(id, title, focus, start) {
        const x = VID[id]; box.hidden = false; h.textContent = title; st.textContent = '';
        pending = id === 'intro' ? 0 : resumeAt(id); seekTo = null; resumed(pending);
        if (x && x.wide != null) wide(x.wide);
        if (x && x.stream) { tools.classList.add('is-stream'); stream(id, x, start); if (focus) { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); h.focus({ preventScroll: true }); } return; }
        tools.classList.remove('is-stream');
        clearFrame(); want++; v.hidden = false; vidNow = id;
        if (!x || !x.url) { v.removeAttribute('src'); v.load(); st.textContent = 'This video isn’t available yet.'; resumed(0); return; }
        if (x.poster) v.poster = x.poster; else v.removeAttribute('poster');
        if (v.getAttribute('src') !== x.url) { v.src = x.url; v.load(); } else if (pending && v.readyState >= 1) { v.currentTime = pending; pending = 0; }
        if (start) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
        if (focus) { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); h.focus({ preventScroll: true }); }
      },
      play(id, title, focus) { this.load(id, title, focus, true); },
      seek,
      stop() { if (!v.paused && vidNow) posSave(vidNow, v.currentTime, v.duration, true); v.pause(); if (cur) clearFrame(); want++; }
    };
  }

  /* ---------- menu ---------- */
  /* An open book, drawn as SVG (el() makes HTML elements only). Attributes, not inline styles, so the CSP allows it. */
  function bookIcon() {
    const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    [['viewBox', '0 0 16 16'], ['width', '16'], ['height', '16'], ['fill', 'none'], ['aria-hidden', 'true'], ['focusable', 'false']].forEach(([k, v]) => s.setAttribute(k, v));
    [['d', 'M2 3.5c2-.8 4-.8 6 .6 2-1.4 4-1.4 6-.6v9c-2-.8-4-.8-6 .6-2-1.4-4-1.4-6-.6zM8 4.1v9.1'], ['stroke', 'currentColor'], ['stroke-width', '1.5'], ['stroke-linejoin', 'round']].forEach(([k, v]) => p.setAttribute(k, v));
    s.appendChild(p); return s;
  }
  function buildMenu() {
    const byCh = {};
    (IDX.videos || []).forEach((v) => { (byCh[v.ch] = byCh[v.ch] || { ch: v.ch, name: v.chname, videos: [] }).videos.push(v); });
    (IDX.practice || []).forEach((p) => {
      if (p.ch) Object.assign(byCh[p.ch] = byCh[p.ch] || { ch: p.ch, name: p.name, videos: [] }, { practice: p, color: p.color, name: p.name });
      else MORE.push(p);
    });
    CH = Object.keys(byCh).map(Number).sort((a, b) => a - b).map((n) => byCh[n]);
    CH.forEach((c) => c.videos.sort((a, b) => a.k - b.k));
    /* badge: text, or a node (the book icon). */
    const item = (sec, label, badge, color) => el('li', null, [el('a', { href: '#' + sec, 'data-sec': sec, 'data-label': label, class: 'lb-mi' }, [
      badge != null ? el('span', { class: 'lb-num', 'aria-hidden': 'true', style: color ? '--c:' + color : null, text: typeof badge === 'object' ? null : String(badge) }, typeof badge === 'object' ? [badge] : null) : null,
      el('span', { text: label })])]);
    const list = $('#lb-menu-list'); list.textContent = '';
    list.appendChild(el('ul', null, [item('start', 'Start here', '★')].concat(IDX.book ? [item('book', 'Read your book', bookIcon())] : [])));
    list.appendChild(el('h2', { class: 'lb-grp', text: 'Chapters' }));
    list.appendChild(el('ul', null, CH.map((c) => item('ch' + c.ch, c.name, c.ch, c.color))));
    if (MORE.length) {
      list.appendChild(el('h2', { class: 'lb-grp', text: 'More practice' }));
      list.appendChild(el('ul', null, MORE.map((p) => item(p.id, p.name, p.id === 'exam' ? '✓' : '+'))));
    }
  }
  function menuOpen(open) {
    const t = $('#lb-menu-toggle'); t.setAttribute('aria-expanded', open ? 'true' : 'false');
    $('#lb-menu').classList.toggle('is-open', open);
    menuCue();
  }
  /* Phones: a fade at the bottom of the open menu while more items are below it; it goes away at the end. */
  function menuCue() {
    const l = $('#lb-menu-list');
    $('#lb-menu').classList.toggle('is-more', l.scrollHeight - l.scrollTop - l.clientHeight > 4);
  }

  /* ---------- routing ---------- */
  function secOk(sec) { return sec === 'start' || (sec === 'book' && !!IDX.book) || CH.some((c) => 'ch' + c.ch === sec) || MORE.some((p) => p.id === sec); }
  function route(userNav) {
    clearInterval(ticker); ticker = null; tsClose();
    let h = decodeURIComponent(location.hash.slice(1));
    if (!h) h = store.get(LAST, 'start');
    let [sec, tab, vid] = h.split('/');
    if (!secOk(sec)) { sec = 'start'; tab = ''; vid = ''; }
    const at = sec + (tab ? '/' + tab : '') + (vid && tab === 'videos' ? '/' + vid : '');
    store.set(LAST, at);
    if (sec !== 'start') store.set(RESUME, at);
    document.querySelectorAll('.lb-mi').forEach((a) => { if (a.dataset.sec === sec) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const cur = $('.lb-mi[aria-current]');
    $('#lb-menu-now').textContent = cur ? cur.dataset.label : 'Menu';
    menuOpen(false);
    const v = $('#lb-view'); v.textContent = '';
    if (sec === 'start') renderStart(v);
    else if (/^ch\d+$/.test(sec)) renderChapter(v, CH.find((c) => 'ch' + c.ch === sec), tab === 'practice' ? 'practice' : 'videos', vid);
    else if (sec === 'exam') renderExam(v);
    else if (sec === 'book') renderBook(v, tab);
    else renderPractice(v, sec, null);
    if (userNav) { const h1 = $('h1', v); if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus(); } window.scrollTo(0, 0); }
  }
  const go = (h) => { if (location.hash.slice(1) === h) route(true); else location.hash = h; };

  /* ---------- start here ---------- */
  /* Where the student was last (not Start here), for the Continue button. */
  function where(h) {
    const [sec, tab, vid] = (h || '').split('/');
    const c = CH.find((x) => 'ch' + x.ch === sec), x = vid && c ? c.videos.find((y) => y.id === vid) : null;
    if (x) return 'Chapter ' + c.ch + ' · Topic ' + x.k + ': ' + x.name;
    if (c) return 'Chapter ' + c.ch + ' ' + (tab === 'practice' ? 'practice' : 'videos') + ' · ' + c.name;
    if (sec === 'book') return 'Your book, page ' + (Number(tab) || store.get(BKEY, 1));
    const m = MORE.find((x) => x.id === sec);
    return m ? m.name : '';
  }
  function renderStart(v) {
    const p = player(), resume = store.get(RESUME, ''), label = where(resume);
    v.appendChild(el('section', { class: 'lb-hero' }, [
      el('p', { class: 'lb-eyebrow', text: 'Your study library' }),
      el('h1', { text: 'Start here' }),
      el('p', { class: 'lb-herop', text: 'Topic videos and practice questions for every chapter, plus Next Gen practice and an 85-item practice exam. Your access lasts until ' + day(IDX.expiresAt) + '.' }),
      label ? el('button', { type: 'button', class: 'lb-btn lb-red lb-cont', onclick: () => go(resume) }, [el('span', { text: 'Continue: ' + label }), el('span', { 'aria-hidden': 'true', text: '→' })])
        : el('button', { type: 'button', class: 'lb-btn lb-red lb-cont', onclick: () => go('ch' + (CH[0] ? CH[0].ch : 1) + '/videos') }, [el('span', { text: 'Begin with Chapter ' + (CH[0] ? CH[0].ch : 1) }), el('span', { 'aria-hidden': 'true', text: '→' })])
    ]));
    const pkSlot = el('div'); v.appendChild(pkSlot); pkCard(pkSlot);
    const cw = keepWatching(); if (cw) v.appendChild(cw);
    v.appendChild(dashboard());
    v.appendChild(el('h2', { class: 'lb-h2', text: 'How it works' }));
    if (IDX.intro) { v.appendChild(p.node); p.load(IDX.intro, 'Intro: how to use your study library', false, false); }
    v.appendChild(el('ol', { class: 'lb-steps' }, [
      el('li', null, [el('b', { text: 'Pick a chapter' }), ' from the menu. Each chapter has its own videos and practice questions.']),
      el('li', null, [el('b', { text: 'Watch the videos.' }), ' Each one reviews one topic in a few minutes.']),
      el('li', null, [el('b', { text: 'Practice the questions.' }), ' Answer, then select Check answer to see why each option is right or wrong.']),
      el('li', null, [el('b', { text: 'Finish strong.' }), ' After the chapters, try Next Gen practice and the 85-item practice exam.'])
    ]));
    v.appendChild(el('button', { type: 'button', class: 'lb-btn lb-ghost', onclick: () => tour.start() }, ['Take the tour']));
    v.appendChild(el('p', { class: 'lb-note', text: 'Your progress is saved on this device only, so it doesn’t show on your other devices. For your security, you’re signed out after 30 minutes without activity. On another phone or computer, open statrneducation.com/redeem and select Returning student. You can stay signed in on up to 3 devices.' }));
    v.appendChild(el('button', { type: 'button', class: 'lb-link', onclick: () => signOut('out'), text: 'Sign out of this device' }));
  }
  /* The video watched most recently and not finished, to pick up in one tap. */
  function keepWatching() {
    let best = null;
    Object.keys(posAll()).forEach((id) => {
      const x = VID[id], pr = posOf(id);
      if (!x || id === 'intro' || pr.done || !resumeAt(id)) return;
      if (!best || pr.at > best.pr.at) best = { x, pr };
    });
    if (!best) return null;
    const { x, pr } = best, c = CH.find((y) => y.videos.includes(x)), d = durOf(x);
    if (!c) return null;
    return el('section', { class: 'lb-card lb-cw', 'aria-labelledby': 'lb-cwh' }, [el('h2', { class: 'lb-h2', id: 'lb-cwh', text: 'Continue watching' }),
      el('a', { class: 'lb-cwbtn', href: '#ch' + c.ch + '/videos/' + x.id, 'aria-label': 'Resume topic ' + x.k + ': ' + x.name + ', at ' + spoken(pr.t) + (d ? ' of ' + spoken(d) : '') }, [
        el('span', { class: 'lb-thumb', 'aria-hidden': 'true' }, [x.poster ? el('img', { src: x.poster, alt: '' }) : el('span', { class: 'lb-tnum', text: String(x.k) }),
          el('span', { class: 'lb-thbar' }, [el('span', { style: 'width:' + Math.round(100 * fracOf(x.id)) + '%' })])]),
        el('span', { class: 'lb-vtxt', 'aria-hidden': 'true' }, [el('span', { class: 'lb-vk', text: 'Chapter ' + c.ch + ' · Topic ' + x.k }), el('span', { class: 'lb-vn', text: x.name }),
          el('span', { class: 'lb-vst is-on', text: '▶ Resume at ' + fmt(pr.t) + (d ? ' of ' + fmt(d) : '') })])])]);
  }
  /* Progress for each practice set, from this device. */
  function dashboard() {
    const tile = (href, badge, color, name, stat, frac) => el('li', null, [el('a', { class: 'lb-tile', href }, [
      el('span', { class: 'lb-num', 'aria-hidden': 'true', style: color ? '--c:' + color : null, text: badge }),
      el('span', { class: 'lb-tbody' }, [el('span', { class: 'lb-tname', text: name }), el('span', { class: 'lb-tstat', text: stat }),
        el('span', { class: 'lb-tbar', 'aria-hidden': 'true' }, [el('span', { style: 'width:' + Math.round(100 * frac) + '%' })])])])]);
    const seen = seenSet(); let qAll = 0, qDone = 0, qOk = 0, vAll = 0, vSeen = 0;
    const answers = (id) => { const st = store.get('statrn-prac-' + id, null); return st && st.a ? Object.values(st.a) : []; };
    const pct = (ok, n) => Math.round(100 * ok / n) + '% right';
    const stat = (id, n) => {
      const a = answers(id), ok = a.filter((x) => x.ok).length;
      qAll += n; qDone += a.length; qOk += ok;
      return [a.length ? a.length + ' of ' + n + ' done · ' + pct(ok, a.length) : n + ' questions · not started', a.length / n];
    };
    const ul = el('ul', { class: 'lb-tiles' });
    /* Chapter tiles: videos watched (recorded when a video actually plays) and questions answered. */
    CH.forEach((c) => {
      const vids = c.videos.length, w = c.videos.filter((x) => seen.has(x.id)).length;
      vAll += vids; vSeen += w;
      if (!c.practice) return;
      const n = c.practice.count, a = answers(c.practice.id), ok = a.filter((x) => x.ok).length;
      qAll += n; qDone += a.length; qOk += ok;
      const t = (vids ? w + ' of ' + vids + ' videos · ' : '') + a.length + ' of ' + n + ' questions' + (a.length ? ' · ' + pct(ok, a.length) : '');
      ul.appendChild(tile('#ch' + c.ch + '/practice',String(c.ch), c.color, c.name, t, (w + a.length) / (vids + n)));
    });
    MORE.forEach((m) => {
      if (m.id === 'exam') {
        const e = store.get('statrn-exam', null), n = m.count || 85;
        const t = e && e.done ? 'Finished · see your score' : e && e.started ? 'In progress · item ' + (e.i + 1) + ' of ' + n : n + ' items · take it last';
        ul.appendChild(tile('#exam', '✓', '#0F1B2D', m.name, t, e && e.done ? 1 : e && e.started ? (Object.keys(e.a || {}).length / n) : 0));
      } else { const [t, f] = stat(m.id, m.count); ul.appendChild(tile('#' + m.id, '+', '#0F1B2D', m.name, t, f)); }
    });
    const all = 'Overall: ' + qDone + ' of ' + qAll + ' questions answered' + (qDone ? ', ' + pct(qOk, qDone) : '') + (vAll ? ', ' + vSeen + ' of ' + vAll + ' videos watched' : '') + '.';
    return el('section', { class: 'lb-dash', 'aria-labelledby': 'lb-dh' }, [el('h2', { class: 'lb-h2', id: 'lb-dh', text: 'Your progress' }), el('p', { class: 'lb-overall', text: all }), ul]);
  }
  /* Videos watched on this device: an id is added when its video starts playing (not when a topic is selected). */
  const SEEN = 'statrn-vid-seen';
  function seenSet() { const a = store.get(SEEN, []); return new Set(Array.isArray(a) ? a : []); }
  function markSeen(id) {
    if (!id || id === 'intro' || !VID[id]) return;
    const s = seenSet(); if (s.has(id)) return;
    s.add(id); store.set(SEEN, [...s]);
    document.querySelectorAll('.lb-vbtn').forEach((b) => { if (b.dataset.vid === id) cardState(b); });
  }

  /* Offer Face ID or fingerprint sign-in on devices that have it. The email code stays as the backup. */
  function pkCard(slot) {
    PK.available().then((ok) => {
      if (!ok || !slot.isConnected) return;
      const n = PK.name();
      if (store.get(PKEY, 0)) { slot.appendChild(el('p', { class: 'lb-note lb-pkon', text: '✓ ' + n.charAt(0).toUpperCase() + n.slice(1) + ' sign-in is on for this device.' })); return; }
      /* "Not now" hides the offer on this device for 30 days. */
      if (Date.now() - (Number(store.get(PKD, 0)) || 0) < 30 * 864e5) return;
      const pre = PK.prefetch(() => fetch(FN, { method: 'POST', credentials: 'same-origin', headers: JSONH, body: JSON.stringify({ action: 'pk-reg-options' }) })
        .then((r) => r.json().catch(() => ({})).then((d) => { if (!r.ok) throw { s: r.status, d }; return d; })));
      pre.warm();
      const msg = el('p', { class: 'lb-pkmsg', role: 'status' });
      const btn = el('button', { type: 'button', class: 'lb-btn lb-red', 'aria-describedby': 'lb-pkh', text: 'Turn on' });
      const later = el('button', { type: 'button', class: 'lb-btn lb-ghost', 'aria-describedby': 'lb-pkh', text: 'Not now', onclick: () => { store.set(PKD, Date.now()); slot.textContent = ''; say('Hidden for 30 days.'); const h = $('#lb-dh'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } } });
      const card = el('section', { class: 'lb-card lb-pk', 'aria-labelledby': 'lb-pkh' }, [
        el('div', { class: 'lb-pktxt' }, [el('h2', { id: 'lb-pkh', text: 'Sign in faster next time with ' + n }),
          el('p', { text: 'Skip the email code, even after you’re signed out for inactivity. Your face or fingerprint stays on your device.' })]),
        el('div', { class: 'lb-pkbtns' }, [btn, later]), msg]);
      const fail = (t) => { btn.disabled = false; btn.textContent = 'Turn on'; pre.warm(); msg.textContent = t; };
      const go = (o) => {
        btn.disabled = true; msg.textContent = '';
        PK.create(o).then((resp) => { btn.textContent = 'Saving…'; return fetch(FN, { method: 'POST', credentials: 'same-origin', headers: JSONH, body: JSON.stringify({ action: 'pk-reg-verify', response: resp }) })
          .then((r) => r.json().catch(() => ({})).then((d) => ({ s: r.status, d }))); })
          .then((x) => {
            if (x.s === 200 && x.d.ok) { store.set(PKEY, 1); card.textContent = ''; card.append(el('h2', { text: n.charAt(0).toUpperCase() + n.slice(1) + ' is on' }), el('p', { text: 'Next time, select Sign in with ' + n + ' on the sign-in page. You can still use your email any time.' })); say(n + ' sign-in is on.'); return; }
            if (denied(x)) return;
            fail((x.d && x.d.error) || 'Setup didn’t finish. Try again.');
          })
          .catch((e) => fail(PK.canceled(e) ? 'Setup was canceled. You can turn it on any time from Start here.' : e && e.name === 'InvalidStateError' ? n + ' is already on for this device.' : 'Setup didn’t finish. Try again.'));
      };
      btn.onclick = () => { if (pre.ready()) go(pre.take()); else pre.wait().then(() => go(pre.take()), (e) => { if (!denied(e)) fail('Check your connection and try again.'); }); };
      slot.appendChild(card);
    });
  }

  /* ---------- chapter: videos and practice ---------- */
  function renderChapter(v, c, tab, want) {
    v.appendChild(el('h1', { class: 'lb-chh' }, [el('span', { class: 'lb-num lb-big', 'aria-hidden': 'true', style: c.color ? '--c:' + c.color : null, text: String(c.ch) }), 'Chapter ' + c.ch + ': ' + c.name]));
    const tabs = [['videos', 'Videos', c.videos.length], ['practice', 'Practice questions', c.practice ? c.practice.count : 0]];
    const tl = el('div', { role: 'tablist', 'aria-label': 'Chapter ' + c.ch, class: 'lb-tabs' });
    tabs.forEach(([id, label, n]) => tl.appendChild(el('button', {
      type: 'button', role: 'tab', id: 'lbt-' + id, 'data-tab': id, 'aria-selected': id === tab ? 'true' : 'false', 'aria-controls': 'lb-panel', tabindex: id === tab ? '0' : '-1',
      onclick: () => go('ch' + c.ch + '/' + id),
      onkeydown: (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go('ch' + c.ch + '/' + (id === 'videos' ? 'practice' : 'videos')); setTimeout(() => { const t = $('[role=tab][aria-selected=true]'); if (t) t.focus(); }, 0); } }
    }, [label + ' ', el('span', { class: 'lb-count', text: String(n) })])));
    v.appendChild(tl);
    const panel = el('div', { role: 'tabpanel', id: 'lb-panel', 'aria-labelledby': 'lbt-' + tab, class: 'lb-panel' });
    v.appendChild(panel);
    if (tab === 'practice') {
      if (c.practice) renderPractice(panel, c.practice.id, c);
      else panel.appendChild(el('p', { text: 'Practice questions for this chapter are coming soon.' }));
      return;
    }
    if (!c.videos.length) { panel.appendChild(el('p', { text: 'Videos for this chapter are coming soon.' })); return; }
    renderLesson(panel, c, want);
  }

  /* ---------- chapter videos: the lesson view ----------
     The player with the topic's parts (jump to any part), its memory hook and Previous/Next; beside it on wide
     screens (below it on phones), the chapter's topics with a picture, length, and how much of each is watched.
     Opens on the topic named in the address, else the last one watched in this chapter, else the first unfinished. */
  function renderLesson(panel, c, want) {
    const vids = c.videos, n = vids.length;
    const lastMap = store.get(LASTVID, {}) || {};
    const byId = (id) => vids.find((x) => x.id === id);
    let cur = byId(want) || byId(lastMap[c.ch]) || vids.find((x) => !posOf(x.id).done) || vids[0];
    let partNow = -1;
    const p = player({
      onTime(id, t) {
        if (!cur || id !== cur.id || !cur.parts) return;
        let k = -1; cur.parts.forEach((pt, i) => { if (t + 0.25 >= pt[0]) k = i; });
        if (k === partNow) return; partNow = k;
        parts.querySelectorAll('.lb-part').forEach((b, i) => { if (i === k) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      },
      onEnd(id) {
        if (!cur || id !== cur.id) return;
        const i = vids.indexOf(cur), nx = vids[i + 1];
        upnext.textContent = ''; upnext.hidden = false;
        if (nx) {
          upnext.append(el('p', { class: 'lb-unk', text: 'Up next' }), el('p', { class: 'lb-unt', text: 'Topic ' + nx.k + ': ' + nx.name }),
            el('div', { class: 'lb-unb' }, [el('button', { type: 'button', class: 'lb-btn lb-red', onclick: () => pick(nx, true, true), text: 'Play next topic' }),
              c.practice ? el('a', { class: 'lb-btn lb-ghost', href: '#ch' + c.ch + '/practice', text: 'Practice questions' }) : null]));
          say('Video finished. Up next: topic ' + nx.k + ', ' + nx.name + '.');
        } else {
          upnext.append(el('p', { class: 'lb-unk', text: 'Chapter videos done' }), el('p', { class: 'lb-unt', text: 'You’ve reached the last topic in this chapter.' }),
            el('div', { class: 'lb-unb' }, [c.practice ? el('a', { class: 'lb-btn lb-red', href: '#ch' + c.ch + '/practice', text: 'Practice questions for this chapter' }) : null,
              el('button', { type: 'button', class: 'lb-btn lb-ghost', onclick: () => pick(vids[0], true, true), text: 'Back to the first topic' })]));
          say('Video finished. That was the last topic in this chapter.');
        }
      }
    });
    const upnext = el('div', { class: 'lb-upnext', hidden: true, role: 'region', 'aria-label': 'Up next' });
    const meta = el('p', { class: 'lb-lmeta' });
    const nav = el('div', { class: 'lb-lnav' });
    const parts = el('div', { class: 'lb-parts' });
    const extra = el('div', { class: 'lb-lextra' });
    const main = el('div', { class: 'lb-lmain' }, [p.node, el('div', { class: 'lb-linfo' }, [meta, upnext, nav, parts, extra])]);
    const list = el('ol', { class: 'lb-vlist' });
    const total = vids.reduce((s, x) => s + durOf(x), 0);
    const sum = el('p', { class: 'lb-plsum' });
    const side = el('aside', { class: 'lb-pl', 'aria-labelledby': 'lb-plh' }, [el('h2', { class: 'lb-plh', id: 'lb-plh', text: 'Topics in this chapter' }), sum, list]);
    const doneSum = () => { const f = vids.filter((x) => posOf(x.id).done).length; sum.textContent = n + ' video' + (n === 1 ? '' : 's') + (total ? ' · ' + Math.max(1, Math.round(total / 60)) + ' min' : '') + ' · ' + f + ' finished'; };
    panel.appendChild(el('div', { class: 'lb-lesson' }, [main, side]));

    vids.forEach((x) => {
      const thumb = el('span', { class: 'lb-thumb', 'aria-hidden': 'true' }, [x.poster ? el('img', { src: x.poster, alt: '', loading: 'lazy' }) : el('span', { class: 'lb-tnum', text: String(x.k) }),
        el('span', { class: 'lb-tdur' }), el('span', { class: 'lb-thbar' }, [el('span')])]);
      const b = el('button', { type: 'button', class: 'lb-vbtn', 'data-vid': x.id }, [thumb,
        el('span', { class: 'lb-vtxt' }, [el('span', { class: 'lb-vk', text: 'Topic ' + x.k }), el('span', { class: 'lb-vn', text: x.name }), el('span', { class: 'lb-vst' })])]);
      b.onclick = () => pick(x, true, true);
      cardState(b);
      list.appendChild(el('li', null, [b]));
    });
    doneSum();
    list.addEventListener('lbstate', doneSum);

    function pick(x, play, focus) {
      cur = x; partNow = -1; upnext.hidden = true; upnext.textContent = '';
      lastMap[c.ch] = x.id; store.set(LASTVID, lastMap);
      const h = 'ch' + c.ch + '/videos/' + x.id;
      if (location.hash.slice(1) !== h) { try { history.replaceState(null, '', '#' + h); } catch (e) {} }
      store.set(LAST, h); store.set(RESUME, h);
      list.querySelectorAll('.lb-vbtn').forEach((b) => { if (b.dataset.vid === x.id) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      const i = vids.indexOf(x), d = durOf(x);
      const title = 'Topic ' + x.k + ': ' + x.name;
      if (play) p.play(x.id, title, focus); else p.load(x.id, title, false, false);
      /* Under the video: where this topic sits, its length, and what's inside. */
      meta.textContent = 'Chapter ' + c.ch + ' · Topic ' + (i + 1) + ' of ' + n + (d ? ' · ' + fmt(d) : '') + (x.qs ? ' · ' + x.qs + ' practice question' + (x.qs === 1 ? '' : 's') + ' inside' : '');
      nav.textContent = '';
      const pv = vids[i - 1], nx = vids[i + 1];
      nav.append(
        el('button', { type: 'button', class: 'lb-btn lb-ghost lb-prev', disabled: !pv, 'aria-label': pv ? 'Previous topic: ' + pv.name : 'Previous topic', onclick: () => pv && pick(pv, true, true) }, [el('span', { 'aria-hidden': 'true', text: '←' }), ' Previous']),
        el('button', { type: 'button', class: 'lb-btn lb-ghost lb-next', disabled: !nx, 'aria-label': nx ? 'Next topic: ' + nx.name : 'Next topic', onclick: () => nx && pick(nx, true, true) }, ['Next ', el('span', { 'aria-hidden': 'true', text: '→' })]));
      parts.textContent = '';
      if (Array.isArray(x.parts) && x.parts.length) {
        parts.append(el('h3', { class: 'lb-h3', id: 'lb-parth', text: 'In this video' }),
          el('ol', { class: 'lb-partl', 'aria-labelledby': 'lb-parth' }, x.parts.map((pt) => el('li', null, [el('button', { type: 'button', class: 'lb-part', 'aria-label': 'Play from ' + spoken(pt[0]) + ': ' + pt[1], onclick: () => p.seek(Number(pt[0]) || 0, true) }, [
            el('span', { class: 'lb-ptime', text: fmt(pt[0]) }), el('span', { class: 'lb-pname', text: String(pt[1]) })])]))));
      }
      extra.textContent = '';
      if (x.hook) extra.appendChild(el('div', { class: 'lb-hook' }, [el('p', { class: 'lb-hookk', text: 'Memory hook' }), el('p', { class: 'lb-hookt', text: String(x.hook) })]));
      if (x.about) extra.appendChild(el('p', { class: 'lb-about', text: String(x.about) }));
      if (c.practice) extra.appendChild(el('a', { class: 'lb-btn lb-ghost lb-topq', href: '#ch' + c.ch + '/practice' }, ['Practice questions for this chapter ', el('span', { class: 'lb-count', text: String(c.practice.count) })]));
    }
    pick(cur, false, false);
  }
  /* A topic card: picture, length, how much is watched, and the same in words for screen readers. */
  function cardState(b) {
    const x = VID[b.dataset.vid]; if (!x) return;
    const pr = posOf(x.id), d = durOf(x), f = fracOf(x.id), seen = seenSet().has(x.id) || pr.t > 0;
    const left = pr.done ? 0 : d && pr.t ? Math.max(0, d - pr.t) : 0;
    const status = pr.done ? '✓ Finished' : left && pr.t > 5 ? fmt(left) + ' left' : seen ? 'Started' : 'Not started';
    $('.lb-tdur', b).textContent = d ? fmt(d) : '';
    $('.lb-tdur', b).hidden = !d;
    $('.lb-thbar > span', b).style.width = Math.round(100 * f) + '%';
    $('.lb-thbar', b).hidden = !(f > 0);
    const s = $('.lb-vst', b); s.textContent = status; s.className = 'lb-vst' + (pr.done ? ' is-done' : seen ? ' is-on' : '');
    b.classList.toggle('is-seen', seen);
    b.setAttribute('aria-label', 'Topic ' + x.k + ': ' + x.name + (d ? ', ' + spoken(d) : '') + ', ' + (pr.done ? 'finished' : left && pr.t > 5 ? spoken(left) + ' left' : seen ? 'started' : 'not started'));
    const l = b.closest('.lb-vlist'); if (l) l.dispatchEvent(new Event('lbstate'));
  }

  /* ---------- questions ---------- */
  const same = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  function blankResp(q) {
    if (q.type === 'order') return q.options.map((_, k) => k);
    if (q.type === 'sata' || q.type === 'highlight') return [];
    if (q.type === 'matrix') return q.rows.map(() => null);
    if (q.type === 'cloze') return q.blanks.map(() => null);
    if (q.type === 'bowtie') return { condition: null, actions: [], monitor: [] };
    if (q.type === 'calc') return '';
    return null;
  }
  function complete(q, r) {
    if (r == null) return false;
    if (q.type === 'sata' || q.type === 'highlight') return r.length > 0;
    if (q.type === 'matrix' || q.type === 'cloze') return r.every((x) => x != null);
    if (q.type === 'bowtie') return r.condition != null && r.actions.length === q.answer.actions.length && r.monitor.length === q.answer.monitor.length;
    if (q.type === 'calc') return String(r).trim() !== '' && !isNaN(Number(String(r).replace(/,/g, '')));
    return true;
  }
  function grade(q, r) {
    const a = q.answer;
    if (!complete(q, r)) return false;
    switch (q.type) {
      case 'mc': return r === a;
      case 'sata': case 'highlight': return same(r, a);
      case 'order': case 'matrix': case 'cloze': return JSON.stringify(r) === JSON.stringify(a);
      case 'bowtie': return r.condition === a.condition && same(r.actions, a.actions) && same(r.monitor, a.monitor);
      case 'calc': return Math.abs(Number(String(r).replace(/,/g, '')) - Number(a)) < 1e-9;
    }
    return false;
  }
  /* Tables with 3 or more columns turn into one card per row on phones (lb-stack), so nothing scrolls sideways. */
  function table(head, rows, cap) {
    const hd = head ? head.map((h, i) => h || (i === 0 ? 'Finding' : '')) : null;
    return el('div', { class: 'lb-tw' }, [el('table', { class: 'lb-table' + (hd && hd.length > 2 ? ' lb-stack' : '') }, [cap ? el('caption', { text: cap }) : null,
      hd ? el('thead', null, [el('tr', null, hd.map((h) => el('th', { scope: 'col', text: h })))]) : null,
      el('tbody', null, rows.map((r) => el('tr', null, r.map((c, i) => el(i === 0 ? 'th' : 'td', i === 0 ? { scope: 'row', text: c } : { text: c, 'data-th': hd ? hd[i] : null })))))])]);
  }
  function context(set, q) {
    const out = [];
    if (q.case != null && set.cases && set.cases[q.case]) {
      const c = set.cases[q.case];
      out.push(el('details', { class: 'lb-case', open: true }, [el('summary', { text: 'Case study ' + c.n + ': ' + c.title }),
        el('p', { class: 'lb-set', text: c.setting }), el('p', { text: c.story }), table(['Finding', 'Result'], c.data.map((d) => [d.label, d.value]))]));
    }
    if (q.scenario || q.trend || (q.data && q.case == null)) {
      const kids = [];
      if (q.title) kids.push(el('p', { class: 'lb-ctitle', text: q.title }));
      if (q.setting) kids.push(el('p', { class: 'lb-set', text: q.setting }));
      if (q.scenario) kids.push(el('p', { text: q.scenario }));
      if (q.data) kids.push(table(['Finding', 'Result'], q.data.map((d) => [d.label, d.value])));
      if (q.trend) kids.push(table([''].concat(q.trend.columns), q.trend.rows.map((r) => [r.label].concat(r.values)), 'Trend over time'));
      out.push(el('div', { class: 'lb-case' }, kids));
    }
    return out;
  }
  /* The answer area. r is the response (changed in place); locked shows right and wrong marks. */
  function inputs(q, r, locked, n, onChange) {
    const a = q.answer; let name = 'lbq' + n;
    const mark = (node, right, chosen) => { if (locked) { if (right) node.classList.add('is-right'); else if (chosen) node.classList.add('is-wrong'); } return node; };
    const opt = (type, k, text, checked, right, onc, lt) => mark(el('label', { class: 'lb-opt' }, [
      el('input', { type, name, value: String(k), checked: !!checked, disabled: locked, onchange: onc }), el('span', { class: 'lb-lt', 'aria-hidden': 'true', text: lt || L[k] }), el('span', { class: 'lb-ot', text })]), right, checked);
    const fsx = (legend, kids, cls) => el('fieldset', { class: 'lb-fs ' + (cls || '') }, [el('legend', { class: 'lb-sr', text: legend })].concat(kids));
    switch (q.type) {
      case 'mc': return fsx('Choose one answer', q.options.map((o, k) => opt('radio', k, o, r.v === k, k === a, () => { r.v = k; onChange(); })));
      case 'sata': return fsx('Select all that apply', q.options.map((o, k) => opt('checkbox', k, o, r.v.includes(k), a.includes(k), (e) => {
        if (e.target.checked) r.v.push(k); else r.v.splice(r.v.indexOf(k), 1); onChange(); })));
      case 'order': {
        const ol = el('ol', { class: 'lb-order', 'aria-label': 'Put the options in order. Use the move buttons.' });
        const draw = (focusK, dir) => {
          ol.textContent = '';
          r.v.forEach((k, pos) => {
            const li = mark(el('li', { class: 'lb-oi' }, [el('span', { class: 'lb-lt', 'aria-hidden': 'true', text: L[k] }), el('span', { class: 'lb-ot', text: q.options[k] })]), locked && a[pos] === k, locked);
            if (!locked) {
              const mv = (d) => () => { const t = pos + d; if (t < 0 || t >= r.v.length) return; [r.v[pos], r.v[t]] = [r.v[t], r.v[pos]]; draw(k, d); say(L[k] + ' moved to position ' + (t + 1) + '.'); onChange(); };
              li.appendChild(el('span', { class: 'lb-mv' }, [
                el('button', { type: 'button', 'aria-label': 'Move ' + L[k] + ' up', disabled: pos === 0, onclick: mv(-1), text: '↑' }),
                el('button', { type: 'button', 'aria-label': 'Move ' + L[k] + ' down', disabled: pos === r.v.length - 1, onclick: mv(1), text: '↓' })]));
            }
            ol.appendChild(li);
          });
          if (focusK != null) { const i = r.v.indexOf(focusK), b = ol.children[i].querySelectorAll('button'); const t = dir < 0 ? (b[0].disabled ? b[1] : b[0]) : (b[1].disabled ? b[0] : b[1]); t.focus(); }
        };
        draw(); return ol;
      }
      /* One group per row (fits a phone; each choice is a full-size tap target). */
      case 'matrix': return el('div', { class: 'lb-mx' }, q.rows.map((row, ri) => el('fieldset', { class: 'lb-mxr' }, [el('legend', { text: row }),
        el('div', { class: 'lb-mxo' }, q.columns.map((c, ci) => mark(el('label', { class: 'lb-mxc' }, [
          el('input', { type: 'radio', name: name + 'r' + ri, checked: r.v[ri] === ci, disabled: locked, onchange: () => { r.v[ri] = ci; onChange(); } }), el('span', { text: c })]), a[ri] === ci, r.v[ri] === ci)))])));
      case 'cloze': {
        const parts = q.text.split(/\{(\d+)\}/), p = el('p', { class: 'lb-cloze' });
        parts.forEach((t, i) => {
          if (i % 2 === 0) { if (t) p.appendChild(document.createTextNode(t)); return; }
          const k = Number(t) - 1;
          const s = el('select', { 'aria-label': 'Blank ' + (k + 1), disabled: locked, onchange: (e) => { r.v[k] = e.target.value === '' ? null : Number(e.target.value); onChange(); } },
            [el('option', { value: '', text: 'Select…' })].concat(q.blanks[k].map((o, j) => el('option', { value: String(j), text: o, selected: r.v[k] === j }))));
          p.appendChild(mark(el('span', { class: 'lb-blank' }, [s]), locked && r.v[k] === a[k], locked && r.v[k] !== a[k]));
        });
        return p;
      }
      case 'bowtie': {
        const grp = (key, title, list, limit, keyed) => {
          const kids = list.map((o, k) => {
            const chosen = key === 'condition' ? r.v.condition === k : r.v[key].includes(k);
            return opt(limit === 1 ? 'radio' : 'checkbox', k, o, chosen, keyed.includes(k), (e) => {
              if (key === 'condition') r.v.condition = k;
              else if (e.target.checked) { if (r.v[key].length >= limit) { e.target.checked = false; say('Choose only ' + limit + '. Clear one first.'); return; } r.v[key].push(k); }
              else r.v[key].splice(r.v[key].indexOf(k), 1);
              onChange();
            });
          });
          return el('fieldset', { class: 'lb-fs lb-bt-' + key }, [el('legend', { text: title + (limit > 1 ? ' (choose ' + limit + ')' : ' (choose 1)') })].concat(kids));
        };
        const nm = name; name = nm + 'c';
        const c1 = grp('condition', 'Condition most likely', q.conditions, 1, [a.condition]);
        name = nm + 'a'; const c2 = grp('actions', 'Actions to take', q.actions, a.actions.length, a.actions);
        name = nm + 'm'; const c3 = grp('monitor', 'Parameters to monitor', q.monitor, a.monitor.length, a.monitor);
        return el('div', { class: 'lb-bowtie' }, [c2, c1, c3]);
      }
      case 'calc': return el('p', { class: 'lb-calc' }, [el('label', { for: name, text: 'Your answer' }), el('span', { class: 'lb-calcrow' }, [
        mark(el('input', { id: name, type: 'text', inputmode: 'decimal', autocomplete: 'off', value: r.v || '', disabled: locked, oninput: (e) => { r.v = e.target.value; onChange(); } }), locked && grade(q, r.v), locked),
        el('span', { class: 'lb-unit', text: q.unit })])]);
      case 'highlight': {
        const p = el('p', { class: 'lb-hl', role: 'group', 'aria-label': 'Select phrases to highlight' });
        let k = -1;
        q.passage.split(/\[\[(.+?)\]\]/).forEach((t, i) => {
          if (i % 2 === 0) { if (t) p.appendChild(document.createTextNode(t)); return; }
          const idx = ++k, on = r.v.includes(idx);
          p.appendChild(mark(el('button', { type: 'button', class: 'lb-hb', 'aria-pressed': on ? 'true' : 'false', disabled: locked, onclick: (e) => {
            const b = e.currentTarget, now = b.getAttribute('aria-pressed') !== 'true';
            b.setAttribute('aria-pressed', now ? 'true' : 'false');
            if (now) r.v.push(idx); else r.v.splice(r.v.indexOf(idx), 1); onChange();
          } }, [t]), a.includes(idx), on));
        });
        return p;
      }
    }
    return el('p', { text: 'This item type isn’t supported yet.' });
  }
  /* Why each option is right or wrong: the same notes as the printed answers. */
  function explain(q, rv) {
    const ex = q.explain, a = q.answer, li = [];
    const chip = (t, c) => el('span', { class: 'lb-chip lb-' + c, text: t });
    const mine = (b) => (b ? el('span', { class: 'lb-chip lb-you', text: 'Your choice' }) : null);
    if (!ex) {
      if (q.type === 'matrix') return el('ul', { class: 'lb-ex' }, q.rows.map((row, i) => el('li', null, [el('b', { text: row }), ' ', chip(q.columns[a[i]], 'nv')])));
      return null;
    }
    if (q.type === 'calc') return el('ol', { class: 'lb-ex lb-steps2' }, ex.map((s) => el('li', { text: s })));
    const ok = (c, y, n) => chip(c ? (y || 'Correct') : (n || 'Wrong'), c ? 'ok' : 'no');
    if (q.type === 'mc') ex.forEach((s, i) => li.push(el('li', null, [el('span', { class: 'lb-lt', text: L[i] }), ok(i === a), mine(rv === i), ' ' + s])));
    else if (q.type === 'sata') ex.forEach((s, i) => li.push(el('li', null, [el('span', { class: 'lb-lt', text: L[i] }), ok(a.includes(i), 'Select', 'Skip'), mine(rv && rv.includes(i)), ' ' + s])));
    else if (q.type === 'order') a.forEach((i, p) => li.push(el('li', null, [el('span', { class: 'lb-lt', text: L[i] }), chip(ORD[p], 'nv'), ' ' + ex[i]])));
    else if (q.type === 'matrix') q.rows.forEach((row, i) => li.push(el('li', null, [el('b', { text: row }), ' ', chip(q.columns[a[i]], 'nv'), rv && rv[i] !== a[i] && rv[i] != null ? el('span', { class: 'lb-chip lb-you', text: 'You chose ' + q.columns[rv[i]] }) : null, ' ' + ex[i]])));
    else if (q.type === 'cloze') q.blanks.forEach((opts, k) => { li.push(el('li', { class: 'lb-gh', text: 'Blank ' + (k + 1) })); opts.forEach((o, i) => li.push(el('li', null, [ok(i === a[k]), mine(rv && rv[k] === i), ' ', el('b', { text: o + ':' }), ' ' + ex[k][i]]))); });
    else if (q.type === 'bowtie') [['Condition', 'conditions', [a.condition], 'condition'], ['Actions to take', 'actions', a.actions, 'actions'], ['Parameters to monitor', 'monitor', a.monitor, 'monitor']].forEach(([t, key, keyed, rk]) => {
      li.push(el('li', { class: 'lb-gh', text: t }));
      q[key].forEach((o, i) => li.push(el('li', null, [el('span', { class: 'lb-lt', text: L[i] }), ok(keyed.includes(i)), mine(rv && (rk === 'condition' ? rv.condition === i : rv[rk].includes(i))), ' ', el('b', { text: o + ':' }), ' ' + ex[key][i]])));
    });
    else if (q.type === 'highlight') { const ph = q.passage.match(/\[\[(.+?)\]\]/g).map((x) => x.slice(2, -2)); ph.forEach((p, i) => li.push(el('li', null, [el('span', { class: 'lb-lt', text: L[i] }), ok(a.includes(i), 'Highlight', 'Skip'), mine(rv && rv.includes(i)), ' ', el('b', { text: p + ':' }), ' ' + ex[i]]))); }
    return el('ul', { class: 'lb-ex' }, li);
  }
  function feedback(q, rv, live) {
    const right = grade(q, rv);
    return el('div', { class: 'lb-fb ' + (right ? 'is-ok' : 'is-no'), role: live ? 'status' : null }, [
      el('p', { class: 'lb-verdict', text: right ? '✓ Correct' : (complete(q, rv) ? '✗ Not quite' : '✗ Not answered') }),
      el('p', { class: 'lb-key' }, [el('b', { text: 'Answer: ' }), q.key]),
      el('p', { text: q.rationale }),
      explain(q, rv)
    ]);
  }
  function qcard(set, i, r, locked, onChange, live) {
    const q = set.items[i];
    const kind = q.kind === 'trend' ? 'Trend · ' + TYPE[q.type] : TYPE[q.type];
    const art = el('article', { class: 'lb-q', 'aria-labelledby': 'lbq-stem-' + i }, [
      el('p', { class: 'lb-meta' }, [el('span', { class: 'lb-chip lb-nv', text: kind }), q.label ? el('span', { class: 'lb-qlabel', text: q.label }) : null])]
      .concat(context(set, q)).concat([el('p', { class: 'lb-stem', id: 'lbq-stem-' + i, text: q.stem }), inputs(q, r, locked, i, onChange || (() => {}))]));
    if (locked) art.appendChild(feedback(q, r.v, live));
    return art;
  }

  /* ---------- test screen ----------
     Practice and the exam run full screen, laid out like a computer-based licensing exam (STAT-RN's own design):
     a top bar with the item number, timer, and case study screen; a case's chart in tabs on the left and the
     question on the right; a highlighter and a calculator; Back and Next at the bottom. Phones stack the panes. */
  let tsHL = false;
  let tsUndo = null;
  function tsClose() { const o = $('.lb-ts'); if (o) o.remove(); document.body.classList.remove('lb-ts-open'); if (tsUndo) { tsUndo(); tsUndo = null; } }
  /* Split text into word spans so the highlighter works by tap or drag (text selection is off in the library).
     Spaces get their own span so a run of highlighted words is painted as one stroke (see .lb-ws in library.css). */
  function wordify(node) {
    const tw = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), list = [];
    while (tw.nextNode()) list.push(tw.currentNode);
    list.forEach((t) => {
      if (!/\S/.test(t.nodeValue) || t.parentNode.closest('button, select, input, label, option, th, td')) return;
      const f = document.createDocumentFragment();
      t.nodeValue.split(/(\s+)/).forEach((w) => f.appendChild(/\S/.test(w) ? el('span', { class: 'lb-w', text: w }) : el('span', { class: 'lb-ws', text: w })));
      t.parentNode.replaceChild(f, t);
    });
  }
  function tabs(list, start) {
    const id = 'lbt' + Math.random().toString(36).slice(2, 8);
    const panels = list.map((t, k) => el('div', { class: 'lb-tpanel', role: 'tabpanel', id: id + 'p' + k, 'aria-labelledby': id + 't' + k, tabindex: '0', hidden: k !== start }, t.kids));
    const pick = (k, focus) => { btns.forEach((b, j) => { b.setAttribute('aria-selected', j === k ? 'true' : 'false'); b.tabIndex = j === k ? 0 : -1; panels[j].hidden = j !== k; }); if (focus) btns[k].focus(); };
    const btns = list.map((t, k) => el('button', { type: 'button', role: 'tab', id: id + 't' + k, 'aria-controls': id + 'p' + k, 'aria-selected': k === start ? 'true' : 'false', tabindex: k === start ? '0' : '-1', text: t.name,
      onclick: () => pick(k), onkeydown: (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); pick((k + d + list.length) % list.length, true); } } }));
    return el('div', { class: 'lb-chart' }, [el('div', { class: 'lb-tabs2', role: 'tablist', 'aria-label': 'Patient chart' }, btns)].concat(panels));
  }
  /* The client chart: a case study's notes and findings, plus any update, data, or trend that belongs to this item. */
  function chartFor(set, q) {
    const list = []; let start = 0;
    if (q.case != null && set.cases && set.cases[q.case]) {
      const c = set.cases[q.case];
      list.push({ name: 'Nurses’ notes', kids: [el('p', { class: 'lb-ctitle', text: 'Case study ' + c.n + ': ' + c.title }), el('p', { class: 'lb-set', text: c.setting }), el('p', { text: c.story })] });
      list.push({ name: 'Findings', kids: [table(['Finding', 'Result'], c.data.map((d) => [d.label, d.value]))] });
    }
    if (q.scenario || q.title || q.setting) {
      if (q.case != null) start = list.length;
      list.push({ name: q.case != null ? 'Update' : 'Client', kids: [q.title ? el('p', { class: 'lb-ctitle', text: q.title }) : null, q.setting ? el('p', { class: 'lb-set', text: q.setting }) : null, q.scenario ? el('p', { text: q.scenario }) : null] });
    }
    if (q.data && q.case == null) list.push({ name: 'Findings', kids: [table(['Finding', 'Result'], q.data.map((d) => [d.label, d.value]))] });
    if (q.trend) list.push({ name: 'Trend', kids: [table([''].concat(q.trend.columns), q.trend.rows.map((r) => [r.label].concat(r.values)), 'Trend over time')] });
    return list.length ? el('div', { class: 'lb-chartcard' }, [el('p', { class: 'lb-charth', text: 'Patient chart' }), tabs(list, start)]) : null;
  }
  /* A basic calculator, like the one on test day. Move puts it on the other side of the screen (desktop) so it
     doesn't cover answers; the side is kept for the next items. */
  let calcLeft = false;
  function calcPop(onClose) {
    let cur = '0', acc = null, op = null, fresh = true;
    const out = el('output', { class: 'lb-cdisp', 'aria-live': 'polite', text: '0' });
    const ap = (a, b, o) => (o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : b === 0 ? NaN : a / b);
    const fmt = (x) => (isFinite(x) ? String(Math.round(x * 1e10) / 1e10) : 'Error');
    const press = (k) => {
      if (cur === 'Error' && k !== 'C') return;
      if (/^[0-9]$/.test(k)) { cur = fresh || cur === '0' ? k : cur.length < 14 ? cur + k : cur; fresh = false; }
      else if (k === '.') { if (fresh) { cur = '0.'; fresh = false; } else if (!cur.includes('.')) cur += '.'; }
      else if (k === 'C') { cur = '0'; acc = null; op = null; fresh = true; }
      else if (k === '⌫') { if (!fresh) cur = cur.length > 1 && cur !== '-0' ? cur.slice(0, -1) : '0'; if (cur === '-') cur = '0'; }
      else if (k === '±') { if (cur !== '0') cur = cur.startsWith('-') ? cur.slice(1) : '-' + cur; }
      else if ('+−×÷'.includes(k)) { if (op && !fresh && acc != null) cur = fmt(ap(acc, Number(cur), op)); acc = Number(cur); op = k; fresh = true; }
      else if (k === '=') { if (op && acc != null) { cur = fmt(ap(acc, Number(cur), op)); acc = null; op = null; fresh = true; } }
      out.textContent = cur;
    };
    const KEYS = ['C', '⌫', '±', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '='];
    const NAMES = { 'C': 'Clear', '⌫': 'Delete', '±': 'Change sign', '÷': 'Divide', '×': 'Times', '−': 'Minus', '+': 'Plus', '=': 'Equals', '.': 'Point' };
    const pop = el('div', { class: 'lb-calcpop', role: 'dialog', 'aria-label': 'Calculator', tabindex: '-1', onkeydown: (e) => {
      if (e.target.closest && e.target.closest('.lb-chead') && e.key !== 'Escape') return;   /* Enter/Space on Move or Close press that button, not '=' */
      const m = { '*': '×', '/': '÷', '-': '−', '+': '+', Enter: '=', '=': '=', Backspace: '⌫', Delete: 'C', '.': '.', ',': '.' };
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); press(e.key); } else if (m[e.key]) { e.preventDefault(); press(m[e.key]); } else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    } }, [el('div', { class: 'lb-chead' }, [el('b', { text: 'Calculator' }), el('span', { class: 'lb-sp' }),
        el('button', { type: 'button', class: 'lb-cmove', onclick: () => { calcLeft = !calcLeft; pop.classList.toggle('is-left', calcLeft); moveText(); say(calcLeft ? 'Calculator moved to the left.' : 'Calculator moved to the right.'); } }),
        el('button', { type: 'button', class: 'lb-cx', 'aria-label': 'Close calculator', onclick: onClose, text: '×' })]), out,
      el('div', { class: 'lb-ckeys' }, KEYS.map((k) => el('button', { type: 'button', class: (k === '=' ? 'is-eq' : '') + ('+−×÷'.includes(k) ? ' is-op' : '') + (k === '0' ? ' is-zero' : ''), 'aria-label': NAMES[k] || k, onclick: () => press(k), text: k })))]);
    /* The button names the way it moves: "← Move left" while on the right, "Move right →" while on the left. */
    const mv = $('.lb-cmove', pop);
    const moveText = () => { mv.textContent = calcLeft ? 'Move right →' : '← Move left'; mv.setAttribute('aria-label', calcLeft ? 'Move right' : 'Move left'); };
    moveText();
    pop.classList.toggle('is-left', calcLeft);
    return pop;
  }
  /* o: name, set, i, prog (nodes for the top bar), clock (text or null), tools (nodes), nav (nodes), r, locked, onChange, live, showType, err, onExit */
  function tsOpen(o) {
    tsClose();
    const q = o.set.items[o.i];
    let scr = null;
    if (q.case != null && o.set.cases && o.set.cases[q.case]) {
      const same = o.set.items.filter((x) => x.case === q.case), at = same.indexOf(q);
      /* "Case study 2 · 3 of 6" (desktop) or "3/6" (phones, where the full text is kept for screen readers only). */
      scr = el('span', { class: 'lb-tscase' }, [el('span', { class: 'lb-tscl', text: 'Case study ' + o.set.cases[q.case].n + ' · ' + (at + 1) + ' of ' + same.length }),
        el('span', { class: 'lb-dots', 'aria-hidden': 'true' }, same.map((_, k) => el('i', { class: k < at ? 'is-past' : k === at ? 'is-now' : '' }))),
        el('span', { class: 'lb-tscs', 'aria-hidden': 'true', text: (at + 1) + '/' + same.length })]);
    }
    let pop = null;
    const cb = el('button', { type: 'button', class: 'lb-tool', 'aria-expanded': 'false', onclick: () => { if (pop) closeCalc(); else { pop = calcPop(closeCalc); ov.appendChild(pop); cb.setAttribute('aria-expanded', 'true'); pop.focus(); } }, text: 'Calculator' });
    function closeCalc() { if (pop) { pop.remove(); pop = null; cb.setAttribute('aria-expanded', 'false'); cb.focus(); } }
    /* Clear highlights: shown only while the highlighter is on. */
    const clr = el('button', { type: 'button', class: 'lb-tool lb-clrtool', hidden: !tsHL, onclick: () => { ov.querySelectorAll('.lb-w.is-hl').forEach((w) => w.classList.remove('is-hl')); say('Highlights cleared.'); }, text: 'Clear highlights' });
    const hl = el('button', { type: 'button', class: 'lb-tool lb-hltool', 'aria-pressed': String(tsHL), onclick: () => { tsHL = !tsHL; hl.setAttribute('aria-pressed', String(tsHL)); ov.classList.toggle('is-hl', tsHL); clr.hidden = !tsHL; say(tsHL ? 'Highlighter on. Tap or drag across words to highlight them.' : 'Highlighter off.'); }, text: 'Highlighter' });
    const kind = q.kind === 'trend' ? 'Trend · ' + TYPE[q.type] : TYPE[q.type];
    const art = el('article', { class: 'lb-q lb-tsq', 'aria-labelledby': 'lbq-stem-' + o.i }, [
      o.showType ? el('p', { class: 'lb-meta' }, [el('span', { class: 'lb-chip lb-nv', text: kind }), q.label ? el('span', { class: 'lb-qlabel', text: q.label }) : null]) : null,
      el('p', { class: 'lb-stem', id: 'lbq-stem-' + o.i, text: q.stem.replace(/^Use the case above\./, 'Use the patient chart.').replace(/the case above/g, 'the patient chart') }), inputs(q, o.r, o.locked, o.i, o.onChange || (() => {}))]);
    if (o.locked) art.appendChild(feedback(q, o.r.v, o.live));
    const chart = chartFor(o.set, q);
    const right = el('section', { class: 'lb-tsrt', 'aria-label': 'Question' }, [art, o.err || null]);
    const main = el('div', { class: 'lb-tsmain' + (chart ? ' is-split' : '') }, [chart ? el('section', { class: 'lb-tsl', 'aria-label': 'Patient chart' }, [chart]) : null, right]);
    const ov = el('div', { class: 'lb-ts' + (tsHL ? ' is-hl' : ''), role: 'region', 'aria-label': o.name }, [
      el('div', { class: 'lb-tsbar' }, [el('p', { class: 'lb-tsname' }, [el('span', { class: 'lb-tslogo' }, [el('img', { src: '../favicon.svg', alt: '', width: '26', height: '26' }), el('span', null, ['STAT', el('span', { class: 'srn-d', text: '-' }), 'RN', el('sup', { class: 'srn-tm', text: '™' })])]), el('span', { class: 'lb-tsdiv', 'aria-hidden': 'true' }), el('span', { class: 'lb-tsn', text: o.name })]),
        el('p', { class: 'lb-prog lb-tsr' }, [scr,
          o.clock != null ? el('span', { class: 'lb-tsclock' }, [el('span', { class: 'lb-sr', text: 'Time used ' }), el('span', { id: 'lb-clock', text: o.clock })]) : null].concat(o.prog))]),
      el('div', { class: 'lb-tsline', 'aria-hidden': 'true' }, [el('span', { style: 'width:' + (o.pct || 0) + '%' })]),
      /* With no extra tools (exam review) there is room on phones for the full exit label. */
      el('div', { class: 'lb-tstools' + ((o.tools || []).length ? '' : ' is-roomy') }, [hl, clr, cb].concat(o.tools || []).concat([el('button', { type: 'button', class: 'lb-tool lb-tsx', onclick: o.onExit, 'aria-label': o.exitText || 'Save and exit' }, [el('span', { class: 'lb-xl', text: o.exitText || 'Save and exit' }), el('span', { class: 'lb-xs', 'aria-hidden': 'true', text: o.exitShort || 'Save & exit' })])])),
      o.panel || null, main, el('div', { class: 'lb-nav lb-tsfoot' }, o.nav)]);
    wordify(art.querySelector('.lb-stem')); if (chart) chart.querySelectorAll('.lb-tpanel p').forEach(wordify);
    let paint = null, run = null, from = 0, before = null;
    const spread = (to) => { const a = Math.min(from, to), b = Math.max(from, to); run.forEach((w, k) => w.classList.toggle('is-hl', k >= a && k <= b ? paint : before[k])); };
    ov.addEventListener('pointerdown', (e) => {
      if (!tsHL) return; const w = e.target.closest && e.target.closest('.lb-w'); if (!w) return; e.preventDefault();
      run = [...w.closest('.lb-stem, .lb-tpanel').querySelectorAll('.lb-w')]; from = run.indexOf(w); before = run.map((x) => x.classList.contains('is-hl'));
      paint = !before[from]; spread(from);
    });
    ov.addEventListener('pointermove', (e) => { if (paint == null) return; const t = document.elementFromPoint(e.clientX, e.clientY); const k = t ? run.indexOf(t) : -1; if (k >= 0) spread(k); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => ov.addEventListener(t, () => { paint = null; }));
    $('#lb-view').appendChild(ov); document.body.classList.add('lb-ts-open'); tsUndo = shut(ov);
    return { ov, art, main };
  }
  const tsFocus = (t) => { const s = t.art.querySelector('.lb-stem'); t.main.scrollTop = 0; t.main.querySelectorAll('.lb-tsl, .lb-tsrt').forEach((p) => { p.scrollTop = 0; }); s.setAttribute('tabindex', '-1'); s.focus({ preventScroll: true }); };

  /* ---------- practice runner (chapters and Next Gen) ---------- */
  function renderPractice(root, id, chap) {
    if (!chap) {
      const m = MORE.find((p) => p.id === id);
      root.appendChild(el('h1', { text: m ? m.name : 'Practice' }));
      if (id === 'nextgen') root.appendChild(el('p', { class: 'lb-lead', text: 'Stand-alone bowtie, trend, and highlight items, then 6 case studies that walk through each step of clinical judgment.' }));
    }
    const box = el('div', { class: 'lb-runner' }, [el('p', { role: 'status', text: 'Loading questions…' })]);
    root.appendChild(box);
    loadSet(id).then((set) => runner(box, set)).catch((e) => { if (!denied(e)) box.textContent = (e && e.d && e.d.error) || 'We couldn’t load these questions. Refresh to try again.'; });
  }
  function runner(box, set) {
    const SK = 'statrn-prac-' + set.id, n = set.items.length;
    const st = store.get(SK, { i: 0, a: {} });
    const save = () => store.set(SK, st);
    const name = (MORE.find((p) => p.id === set.id) || {}).name || set.title || 'Practice';
    /* The page itself shows progress and a button that opens the test screen. */
    function card() {
      tsClose(); box.textContent = '';
      const done = Object.keys(st.a).length, right = Object.values(st.a).filter((x) => x.ok).length;
      box.appendChild(el('div', { class: 'lb-card lb-tscard' }, [
        el('h2', { text: done ? 'Pick up where you left off' : n + ' practice questions' }),
        el('p', { class: 'lb-prog' }, [el('b', { text: done + ' of ' + n + ' answered' }), el('span', { text: done ? ' · ' + right + ' correct (' + Math.round(100 * right / done) + '%)' : '' })]),
        el('div', { class: 'lb-bar', role: 'progressbar', 'aria-label': 'Answered', 'aria-valuemin': '0', 'aria-valuemax': String(n), 'aria-valuenow': String(done) }, [el('span', { style: 'width:' + (100 * done / n) + '%' })]),
        el('p', { class: 'lb-note', text: 'Questions open in a full-screen test view, laid out like the real exam: the chart on the left, the question on the right, with a highlighter and a calculator. After each answer you see the rationale.' }),
        el('div', { class: 'lb-nav' }, [el('button', { type: 'button', class: 'lb-btn lb-red lb-tsgo', onclick: () => show(st.i, true), text: done ? 'Resume practice' : 'Start practice' }),
          done ? el('button', { type: 'button', class: 'lb-link', onclick: () => { if (confirm('Clear your answers for this set and start over?')) { Object.keys(st.a).forEach((k) => delete st.a[k]); st.i = 0; save(); card(); } }, text: 'Start over' }) : null])]));
    }
    function show(i, focus) {
      st.i = Math.max(0, Math.min(n - 1, i)); save();
      const done = Object.keys(st.a).length, right = Object.values(st.a).filter((x) => x.ok).length;
      /* Phones: "Q9" so the number fits (the top bar already says "Question 9 of 40"). Read again on every item. */
      const narrow = matchMedia('(max-width: 599px)').matches;
      const pick = el('select', { class: 'lb-tsel', 'aria-label': 'Go to question', onchange: (e) => show(Number(e.target.value), true) },
        set.items.map((_, k) => el('option', { value: String(k), selected: k === st.i, text: (narrow ? 'Q' : 'Question ') + (k + 1) + (st.a[k] ? (st.a[k].ok ? ' ✓' : ' ✗') : '') })));
      const saved = st.a[st.i], r = { v: saved ? saved.r : blankResp(set.items[st.i]) };
      const err = el('p', { class: 'lb-err', role: 'alert' });
      /* The main action is always on the right: [Back, Skip, Check answer], then [Back, Next question]. */
      const nav = [el('button', { type: 'button', class: 'lb-btn lb-ghost', disabled: st.i === 0, onclick: () => show(st.i - 1, true), text: '← Back' })];
      if (!saved && st.i < n - 1) nav.push(el('button', { type: 'button', class: 'lb-link lb-skipq', onclick: () => show(st.i + 1, true), text: 'Skip' }));
      if (!saved) nav.push(el('button', { type: 'button', class: 'lb-btn lb-red', 'data-check': '1', onclick: () => {
        const q = set.items[st.i];
        if (!complete(q, r.v)) { err.textContent = q.type === 'bowtie' ? 'Choose 1 condition, then ' + q.answer.actions.length + ' actions and ' + q.answer.monitor.length + ' parameters.' : q.type === 'calc' ? 'Enter a number.' : 'Answer the question first.'; return; }
        st.a[st.i] = { r: r.v, ok: grade(q, r.v) }; save(); show(st.i, false);
        const fb = $('.lb-ts .lb-fb'); if (fb) { fb.setAttribute('tabindex', '-1'); fb.focus(); }
      }, text: 'Check answer' }));
      if (saved) nav.push(st.i === n - 1 ? el('button', { type: 'button', class: 'lb-btn lb-red', onclick: () => { card(); const b = $('.lb-tsgo', box); if (b) b.focus(); }, text: 'Finish' })
        : el('button', { type: 'button', class: 'lb-btn lb-red', onclick: () => show(st.i + 1, true), text: 'Next question →' }));
      const t = tsOpen({ name, set, i: st.i, r, locked: !!saved, live: false, showType: true, err,
        prog: [el('b', { class: 'lb-tsitem', text: 'Question ' + (st.i + 1) + ' of ' + n }), done ? el('span', { class: 'lb-tsscore', text: right + ' of ' + done + ' correct' }) : null],
        clock: null, pct: 100 * done / n, tools: [pick], nav, onChange: () => { err.textContent = ''; }, onExit: () => { card(); const b = $('.lb-tsgo', box); if (b) b.focus(); } });
      if (focus) tsFocus(t);
    }
    card();
  }

  /* ---------- book reader ----------
     Pages come from the function one at a time, each stamped with the student's email. Large screens show a
     two-page spread that turns like a real book; phones show one page and turn with a swipe. Text view gives the
     page text for screen readers. There is no download, and the page can't be dragged or saved with a long press. */
  const BKEY = 'statrn-book-page';
  function renderBook(v, tab) {
    const B = IDX.book, N = B.pages;
    const wide = () => matchMedia('(min-width: 900px)').matches;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (n) => Math.max(1, Math.min(N, Math.round(Number(n) || 1)));
    let page = clamp(tab || store.get(BKEY, 1)), busy = false, textOn = false, turnId = 0;
    /* Page 1 (the cover) shows alone, centered; then 2-3, 4-5, ... */
    const spread = (p) => (!wide() || p === 1 ? [p] : p % 2 === 0 ? [p, p + 1 <= N ? p + 1 : null] : [p - 1, p]);
    const src = (n) => FN + '?page=' + n;
    const img = (n) => n == null ? el('div', { class: 'lb-pg lb-pg-blank', 'aria-hidden': 'true' }) : el('div', { class: 'lb-pg' }, [
      el('img', { src: src(n), alt: 'Page ' + n, draggable: 'false', decoding: 'async', onerror: (e) => { e.target.closest('.lb-pg').classList.add('is-err'); say('Page ' + n + ' didn’t load. If you turned many pages quickly, wait a few minutes.'); } }),
      el('div', { class: 'lb-pgshield', 'aria-hidden': 'true' })]);
    // toolbar
    const chapters = B.toc.filter((t) => t.level === 1);
    const sel = el('select', { 'aria-label': 'Go to a chapter', class: 'lb-bsel', onchange: (e) => { if (e.target.value) turn(Number(e.target.value)); } },
      [el('option', { value: '', text: 'Contents' })].concat(chapters.map((t) => el('option', { value: String(t.page), text: t.title }))));
    const num = el('input', { type: 'text', inputmode: 'numeric', class: 'lb-bnum', 'aria-label': 'Page number', value: String(page),
      onchange: (e) => turn(clamp(e.target.value)), onkeydown: (e) => { if (e.key === 'Enter') turn(clamp(e.target.value)); } });
    const of = el('span', { class: 'lb-bof', text: 'of ' + N });
    const prev = el('button', { type: 'button', class: 'lb-btn lb-ghost lb-bnav', 'aria-label': 'Previous page', onclick: () => step(-1), text: '←' });
    const next = el('button', { type: 'button', class: 'lb-btn lb-ghost lb-bnav', 'aria-label': 'Next page', onclick: () => step(1), text: '→' });
    const tbtn = el('button', { type: 'button', class: 'lb-btn lb-ghost lb-btext', 'aria-pressed': 'false', onclick: () => { textOn = !textOn; tbtn.setAttribute('aria-pressed', String(textOn)); draw(); }, text: 'Text view' });
    const stage = el('div', { class: 'lb-book', role: 'region', 'aria-roledescription': 'book', 'aria-label': B.title, tabindex: '0' });
    const tx = el('div', { class: 'lb-btxt', hidden: true, 'aria-live': 'polite' });
    v.appendChild(el('h1', { class: 'lb-bh1', text: 'Your book' }));
    v.appendChild(el('div', { class: 'lb-btools' }, [sel, el('span', { class: 'lb-bpage' }, [prev, num, of, next]), tbtn]));
    v.appendChild(stage); v.appendChild(tx);
    v.appendChild(el('p', { class: 'lb-note', text: 'Your copy is licensed to you. Each page carries your email, so please don’t share screenshots. Use ← and → to turn pages; on a phone, swipe.' }));
    function tocTitle(p) { let t = ''; B.toc.forEach((x) => { if (x.page <= p) t = x.title; }); return t; }
    function draw() {
      const sp = spread(page);
      stage.textContent = ''; stage.classList.toggle('is-spread', sp.length === 2);
      sp.forEach((n) => stage.appendChild(img(n)));
      num.value = String(page); prev.disabled = page <= 1; next.disabled = sp[sp.length - 1] >= N || page >= N;
      store.set(BKEY, page); store.set(RESUME, 'book/' + page);
      if (location.hash.slice(1) !== 'book/' + page) history.replaceState(null, '', '#book/' + page);
      // read ahead one turn
      const ahead = wide() ? [sp[sp.length - 1] + 1, sp[sp.length - 1] + 2] : [page + 1];
      ahead.filter((n) => n && n <= N).forEach((n) => { const i = new Image(); i.src = src(n); });
      tx.hidden = !textOn; tx.textContent = '';
      if (textOn) Promise.all(sp.filter((n) => n).map((n) => api('ptext=' + n).then((r) => r.json()))).then((ds) => {
        tx.textContent = '';
        ds.forEach((d) => { tx.appendChild(el('h2', { class: 'lb-h2', text: 'Page ' + d.page + (tocTitle(d.page) ? ': ' + tocTitle(d.page) : '') })); d.text.split(/\n{2,}/).forEach((para) => tx.appendChild(el('p', { text: para.replace(/\n/g, ' ') }))); });
      }).catch((e) => { if (!denied(e)) tx.textContent = (e && e.d && e.d.error) || 'The text didn’t load.'; });
      say('Page ' + page + ' of ' + N + (tocTitle(page) ? ', ' + tocTitle(page) : ''));
    }
    function step(d) {
      const sp = spread(page);
      if (!wide()) return turn(page + d, d);
      const last = sp[sp.length - 1] || page, first = sp[0] || page;
      return turn(d > 0 ? last + 1 : Math.max(1, first - 1), d);
    }
    /* Page turn: a leaf flips over the spread on large screens; phones slide. */
    function turn(to, dir) {
      to = clamp(to);
      if (busy || to === page) { num.value = String(page); return; }
      dir = dir || (to > page ? 1 : -1);
      const old = spread(page), nu = spread(to);
      /* The leaf needs a two-page spread on both sides; to or from the cover, the page just changes. */
      if (calm || textOn || (wide() && (old.length < 2 || nu.length < 2))) { page = to; return draw(); }
      busy = true;
      if (!wide()) {
        stage.classList.add(dir > 0 ? 'is-out-l' : 'is-out-r');
        setTimeout(() => { page = to; draw(); stage.classList.remove('is-out-l', 'is-out-r'); stage.classList.add(dir > 0 ? 'is-in-r' : 'is-in-l');
          setTimeout(() => { stage.classList.remove('is-in-l', 'is-in-r'); busy = false; }, 220); }, 180);
        return;
      }
      const leaf = el('div', { class: 'lb-leaf ' + (dir > 0 ? 'is-fwd' : 'is-back') }, [
        el('div', { class: 'lb-leaf-front' }, [img(dir > 0 ? old[1] : old[0])]), el('div', { class: 'lb-leaf-backside' }, [img(dir > 0 ? nu[0] : nu[1])])]);
      // under the leaf: the far side already shows the new page
      const slots = stage.querySelectorAll(':scope > .lb-pg');
      const under = img(dir > 0 ? nu[1] : nu[0]);
      if (slots.length === 2) stage.replaceChild(under, slots[dir > 0 ? 1 : 0]);
      stage.appendChild(leaf);
      // finish once: on animationend, or by the backup timer if the animation never ends (a tab in the background)
      const id = ++turnId;
      const done = () => { if (id !== turnId || !busy) return; page = to; draw(); busy = false; };
      leaf.addEventListener('animationend', done, { once: true });
      setTimeout(done, 1200);
    }
    stage.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
    let sx = null, sy = 0;
    stage.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { sx = e.clientX; sy = e.clientY; } });
    stage.addEventListener('pointerup', (e) => {
      if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
    });
    stage.addEventListener('click', (e) => { if (!wide()) return; const r = stage.getBoundingClientRect(); step(e.clientX > r.left + r.width / 2 ? 1 : -1); });
    let wasWide = wide();
    const onResize = () => { if (wide() !== wasWide) { wasWide = wide(); draw(); } };
    addEventListener('resize', onResize);
    addEventListener('hashchange', () => removeEventListener('resize', onResize), { once: true });
    draw();
  }

  /* ---------- practice exam ---------- */
  function renderExam(root) {
    root.appendChild(el('h1', { text: 'Practice exam' }));
    const box = el('div', { class: 'lb-runner' }, [el('p', { role: 'status', text: 'Loading the exam…' })]);
    root.appendChild(box);
    loadSet('exam').then((set) => exam(box, set)).catch((e) => { if (!denied(e)) box.textContent = (e && e.d && e.d.error) || 'We couldn’t load the exam. Refresh to try again.'; });
  }
  const clock = (ms) => { const s = Math.floor(ms / 1000); return Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  function exam(box, set) {
    const SK = 'statrn-exam', n = set.items.length;
    let st = store.get(SK, null);
    const save = () => store.set(SK, st);
    const fresh = () => ({ started: false, ms: 0, i: 0, a: {}, done: false });
    if (!st) st = fresh();
    let last = Date.now();
    const tick = () => { if (!document.hidden && st.started && !st.done && $('.lb-ts')) { st.ms += Date.now() - last; save(); const t = $('#lb-clock'); if (t) t.textContent = clock(st.ms); } last = Date.now(); };
    const answered = () => set.items.filter((q, k) => st.a[k] != null && complete(q, st.a[k])).length;
    function intro() {
      box.textContent = '';
      box.appendChild(el('div', { class: 'lb-card' }, [el('h2', { text: 'Before you start' }), el('ul', null, [
        el('li', { text: '85 items: items 1 to 67 cover all 8 Client Needs categories, and items 68 to 85 are 3 case studies with 6 items each.' }),
        el('li', { text: 'Take all 85 items in one sitting, with no notes. The clock shows how long you take.' }),
        el('li', { text: 'Test-day rules: one item at a time, you must answer each item to go on, and you can’t go back. Use the highlighter and calculator like you would on test day.' }),
        el('li', { text: 'You won’t see answers until you finish. Then you get your score, a score for each category, and every rationale.' }),
        el('li', { text: 'The real NCLEX-RN allows up to 5 hours, breaks included, for 85 to 150 items.' }),
        el('li', { text: 'Your answers save on this device. Select Save and exit to take a break and finish later.' })])]));
      box.appendChild(el('button', { type: 'button', class: 'lb-btn lb-red', onclick: () => { st.started = true; last = Date.now(); save(); item(st.i, true); }, text: st.started ? 'Resume the exam' : 'Start the exam' }));
    }
    /* Test-day rules: one item at a time, no going back, and every item needs an answer before Next. */
    function item(i, focus) {
      st.i = Math.max(0, Math.min(n - 1, i)); save();
      box.textContent = '';
      box.appendChild(el('div', { class: 'lb-card' }, [el('h2', { text: 'Exam in progress' }), el('p', { text: 'Item ' + (st.i + 1) + ' of ' + n + '. Your answers save on this device.' }),
        el('button', { type: 'button', class: 'lb-btn lb-red lb-tsgo', onclick: () => item(st.i, true), text: 'Return to the exam' })]));
      const q = set.items[st.i];
      const r = { v: st.a[st.i] != null ? st.a[st.i] : blankResp(q) };
      if (q.type === 'order' && st.a[st.i] == null) { st.a[st.i] = r.v; save(); }   // an ordered list always has an answer
      const err = el('p', { class: 'lb-err', role: 'alert' });
      const next = () => {
        if (!complete(q, r.v)) { err.textContent = q.type === 'bowtie' ? 'Choose 1 condition, ' + q.answer.actions.length + ' actions, and ' + q.answer.monitor.length + ' parameters to go on.' : q.type === 'calc' ? 'Enter a number to go on.' : 'Answer this item to go on. Like test day, you can’t skip or go back.'; return; }
        st.a[st.i] = r.v; save();
        if (st.i === n - 1) { st.done = true; save(); tsClose(); results(true); } else item(st.i + 1, true);
      };
      /* Hide timer: the clock keeps counting, it just isn't shown. The choice is saved with the exam. */
      const tb = el('button', { type: 'button', class: 'lb-tool lb-clocktool' + (st.hideClock ? ' is-on' : ''), onclick: () => {
        st.hideClock = !st.hideClock; save(); tb.classList.toggle('is-on', !!st.hideClock);   /* the label says the action, so no aria-pressed */
        tb.textContent = st.hideClock ? 'Show timer' : 'Hide timer';
        if (t) t.ov.classList.toggle('is-noclock', !!st.hideClock); say(st.hideClock ? 'Timer hidden. It still counts your time.' : 'Timer shown.'); }, text: st.hideClock ? 'Show timer' : 'Hide timer' });
      const t = tsOpen({ name: 'Practice exam', set, i: st.i, r, locked: false, showType: false, err, clock: clock(st.ms), pct: 100 * st.i / n,
        prog: [el('b', { class: 'lb-tsitem', text: 'Item ' + (st.i + 1) + ' of ' + n })], tools: [tb],
        nav: [el('button', { type: 'button', class: 'lb-btn lb-red', onclick: next, text: st.i === n - 1 ? 'Finish exam' : 'Next →' })],
        onChange: () => { err.textContent = ''; st.a[st.i] = r.v; save(); },
        onExit: () => { tsClose(); const b = $('.lb-tsgo', box); if (b) b.focus(); } });
      t.ov.classList.toggle('is-noclock', !!st.hideClock);
      if (focus) tsFocus(t);
    }
    function results(focus) {
      box.textContent = '';
      const cats = {}; let right = 0;
      set.items.forEach((q, k) => { const ok = grade(q, st.a[k]); if (ok) right++; const c = cats[q.cat] = cats[q.cat] || [0, 0]; c[1]++; if (ok) c[0]++; });
      box.appendChild(el('h2', { class: 'lb-score', tabindex: '-1', text: 'Your score: ' + right + ' of ' + n + ' (' + Math.round(100 * right / n) + '%)' }));
      box.appendChild(el('p', { text: 'Time: ' + clock(st.ms) + '. Each item here is scored right or wrong. The real NCLEX gives partial credit on some Next Gen items.' }));
      /* Each category links to the chapter that teaches it (case studies: Next Gen practice). */
      const CAT = { Management: 1, Safety: 2, Promotion: 3, Psychosocial: 4, 'Basic care': 5, Pharm: 6, Risk: 7, Adaptation: 8, 'Case studies': 'nextgen' };
      const dest = (cat) => {
        const to = CAT[cat];
        if (to === 'nextgen') { const m = MORE.find((x) => x.id === 'nextgen'); return m ? ['#nextgen', m.name] : null; }
        const c = CH.find((x) => x.ch === to); return c ? ['#ch' + c.ch + '/practice', 'Chapter ' + c.ch + ': ' + c.name] : null;
      };
      const H = ['Category', 'Correct', 'Percent'];
      const rows = Object.keys(cats).sort((x, y) => cats[x][0] / cats[x][1] - cats[y][0] / cats[y][1]).map((c) => {
        const [ok, all] = cats[c], p = Math.round(100 * ok / all), d = dest(c);
        return el('tr', null, [
          el('th', { scope: 'row' }, [d ? el('a', { class: 'lb-catlink', href: d[0] }, [el('span', { text: d[1] }), p < 70 ? el('span', { class: 'lb-redo', text: 'Redo these practice questions' }) : null]) : c]),
          el('td', { 'data-th': H[1], text: ok + ' of ' + all }),
          el('td', { 'data-th': H[2] }, [el('span', { class: 'lb-pct' }, [el('span', { text: p + '%' }), el('span', { class: 'lb-tbar', 'aria-hidden': 'true' }, [el('span', { class: p < 70 ? 'is-low' : p < 80 ? 'is-mid' : null, style: 'width:' + p + '%' })])])])]);
      });
      box.appendChild(el('div', { class: 'lb-tw' }, [el('table', { class: 'lb-table lb-stack lb-cats' }, [el('caption', { text: 'Score by category' }),
        el('thead', null, [el('tr', null, H.map((h) => el('th', { scope: 'col', text: h })))]), el('tbody', null, rows)])]));
      box.appendChild(el('p', { class: 'lb-note', text: 'Your weakest categories are at the top. Bars: red is below 70% (review it), amber is 70 to 79% (close), green is 80% and up (strong). Select a category to redo its chapter’s practice questions.' }));
      box.appendChild(el('div', { class: 'lb-nav' }, [
        el('button', { type: 'button', class: 'lb-btn lb-red', onclick: () => review(0, false), text: 'Review answers' }),
        el('button', { type: 'button', class: 'lb-btn lb-ghost', onclick: () => review(0, true), text: 'Review missed items' }),
        el('button', { type: 'button', class: 'lb-btn lb-ghost', onclick: () => { if (confirm('Clear your answers and start the exam again?')) { st = fresh(); save(); intro(); } }, text: 'Retake the exam' })]));
      if (focus) $('.lb-score', box).focus();
    }
    function review(i, missed) {
      const list = set.items.map((q, k) => k).filter((k) => !missed || !grade(set.items[k], st.a[k]));
      if (!list.length) { say('No missed items. Nice work.'); return; }
      const pos = Math.max(0, Math.min(list.length - 1, i)), k = list[pos];
      const t = tsOpen({ name: 'Exam review', set, i: k, r: { v: st.a[k] != null ? st.a[k] : blankResp(set.items[k]) }, locked: true, showType: true, clock: null, pct: 100 * (pos + 1) / list.length,
        prog: [el('b', { class: 'lb-tsitem', text: 'Reviewing item ' + (k + 1) + ' of ' + n }), missed ? el('span', { class: 'lb-tsscore', text: 'missed item ' + (pos + 1) + ' of ' + list.length }) : null], tools: [],
        nav: [el('button', { type: 'button', class: 'lb-btn lb-ghost', disabled: pos === 0, onclick: () => review(pos - 1, missed), text: '← Back' }),
          el('button', { type: 'button', class: 'lb-btn lb-red', disabled: pos === list.length - 1, onclick: () => review(pos + 1, missed), text: 'Next →' })],
        exitText: 'Back to your score', exitShort: 'Back', onExit: () => { tsClose(); results(true); } });
      tsFocus(t);
    }
    ticker = setInterval(tick, 1000);
    if (st.done) results(false); else if (st.started) item(st.i, false); else intro();
  }

  /* ---------- welcome video and guided tour (first use, and from "How to use") ---------- */
  const tour = (function () {
    const STEPS = [
      { menu: true, target: '#lb-menu-list', title: 'Your menu', text: 'Pick a chapter here. Each chapter has its own topic videos and practice questions.' },
      /* The topic list and the practice card, not their tabs, so the card sits below them and covers nothing. */
      { go: () => 'ch' + (CH[0] ? CH[0].ch : 1) + '/videos', target: '.lb-vlist', alt: '[data-tab="videos"]', title: 'Topic videos', text: 'One short video for each topic. Select a topic to play it.' },
      { go: () => 'ch' + (CH[0] ? CH[0].ch : 1) + '/practice', target: '.lb-tscard', alt: '[data-tab="practice"]', title: 'Practice questions', text: 'Answer a question, then select Check answer. You’ll see why each option is right or wrong. Your progress is saved on this device.' },
      { menu: true, target: '[data-sec="nextgen"]', title: 'Next Gen practice', text: 'Case studies plus bowtie, trend, and highlight items, like the ones on the real exam.' },
      { menu: true, target: '[data-sec="exam"]', title: 'Practice exam', text: '85 items, scored when you finish, with a score for each category. Take it after the chapters.' },
      { target: '#lb-help', title: 'Need a refresher?', text: 'Select How to use any time to watch the intro video or take this tour again. On another device, sign in with your email and we’ll send you a 6-digit code.' }
    ];
    let k = 0, ov, spot, card, back, undo = null, seq = 0, tgt = '';
    const mobile = () => matchMedia('(max-width: 899px)').matches;
    /* The highlight and the card always stay inside the visible screen. */
    function place() {
      const t = tgt && $(tgt);
      if (!t) return;
      const W = document.documentElement.clientWidth, H = window.visualViewport ? Math.min(innerHeight, visualViewport.height) : innerHeight, M = 12;
      const r = t.getBoundingClientRect(), pad = 6;
      const sl = Math.max(4, r.left - pad), st = Math.max(4, r.top - pad), sr = Math.min(W - 4, r.right + pad), sb = Math.min(H - 4, r.bottom + pad);
      Object.assign(spot.style, { top: st + 'px', left: sl + 'px', width: Math.max(0, sr - sl) + 'px', height: Math.max(0, sb - st) + 'px' });
      const cw = Math.min(360, W - 2 * M);
      card.style.width = cw + 'px'; card.style.maxHeight = (H - 2 * M) + 'px';
      const ch = card.offsetHeight;
      let top = sb + 10; if (top + ch > H - M) top = st - ch - 10;
      if (top < M || sb - st > H * 0.55) top = H - ch - M;
      top = Math.max(M, Math.min(top, H - ch - M));
      let left = Math.min(Math.max(M, sl), W - cw - M);
      if (sb - st > H * 0.55 && sr + cw + 2 * M < W) left = sr + M;
      Object.assign(card.style, { top: top + 'px', left: left + 'px' });
    }
    function step(i) {
      k = i; const s = STEPS[k], n = ++seq;
      if (s.go) { const h = s.go(); if (location.hash.slice(1) !== h) { location.hash = h; } }
      menuOpen(!!s.menu && mobile());
      let tries = 0;
      const show = () => {
        if (!ov || n !== seq) return;
        /* The practice card appears once its questions load: wait up to 3 seconds, then point at the tab instead. */
        if (!$(s.target) && s.alt && ++tries < 30) return setTimeout(show, 100);
        tgt = $(s.target) ? s.target : s.alt || s.target;
        const t = $(tgt);
        if (!t) { if (k < STEPS.length - 1) return step(k + 1); return end(); }
        t.scrollIntoView({ block: 'center' });
        $('#lb-tt', card).textContent = s.title; $('#lb-tx', card).textContent = s.text;
        $('#lb-tn', card).textContent = 'Step ' + (k + 1) + ' of ' + STEPS.length;
        $('[data-t=back]', card).disabled = k === 0;
        $('.lb-link', card).hidden = k === STEPS.length - 1;   /* the last step has Done, so no Skip tour */
        $('[data-t=next]', card).textContent = k === STEPS.length - 1 ? 'Done' : 'Next';
        place(); card.focus();
      };
      setTimeout(show, s.go ? 120 : 30);
    }
    function end() {
      if (!ov) return;
      ov.remove(); ov = null; menuOpen(false); removeEventListener('resize', place); removeEventListener('scroll', place, true);
      store.set(WKEY, 1);
      if (undo) { undo(); undo = null; }
      /* On first visit the tour starts from the welcome box, so there is no button to go back to: use How to use. */
      const t = back && back !== document.body && back.isConnected && !back.closest('dialog:not([open])') ? back : $('#lb-help');
      if (t && t.focus) t.focus();
    }
    function start() {
      if (ov) return;
      back = document.activeElement;
      ov = el('div', { class: 'lb-tour', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'lb-tt', onkeydown: (e) => {
        if (e.key === 'Escape') { e.preventDefault(); end(); }
        if (e.key === 'Tab') { const f = [...card.querySelectorAll('button:not([disabled]):not([hidden])')]; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
      } });
      spot = el('div', { class: 'lb-spot' });
      card = el('div', { class: 'lb-tcard', tabindex: '-1' }, [el('p', { class: 'lb-tn', id: 'lb-tn' }), el('h2', { id: 'lb-tt' }), el('p', { id: 'lb-tx' }),
        el('div', { class: 'lb-tbtns' }, [el('button', { type: 'button', class: 'lb-link', onclick: end, text: 'Skip tour' }), el('span', { class: 'lb-sp' }),
          el('button', { type: 'button', class: 'lb-btn lb-ghost', 'data-t': 'back', onclick: () => step(k - 1), text: 'Back' }),
          el('button', { type: 'button', class: 'lb-btn lb-red', 'data-t': 'next', onclick: () => (k === STEPS.length - 1 ? end() : step(k + 1)), text: 'Next' })])]);
      ov.appendChild(spot); ov.appendChild(card); document.body.appendChild(ov); undo = shut(ov);
      addEventListener('resize', place); addEventListener('scroll', place, true);
      step(0);
    }
    return { start, end };
  })();

  function welcome() {
    const d = $('#lb-welcome'), p = player();
    const body = $('#lb-wbody'); body.textContent = '';
    if (IDX.intro) {
      body.appendChild(el('p', { text: 'Tap play to watch a short video on how everything works. Or take the tour, or skip both.' }));
      body.appendChild(p.node);
      p.load(IDX.intro, 'How to use your study library', false, false);
    } else body.appendChild(el('p', { text: 'Take a 1-minute tour to see how everything works.' }));
    const close = () => { p.stop(); store.set(WKEY, 1); if (d.open) d.close(); };
    $('#lb-wtour').onclick = () => { close(); tour.start(); };
    $('#lb-wskip').onclick = close;
    d.onclose = () => { p.stop(); store.set(WKEY, 1); };
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    $('#lb-wtour').focus();
  }

  /* ---------- screenshot and copy deterrents ----------
     A web page can't block screenshots. These make copying harder and leaks traceable: the library blurs while the
     window isn't in front (many desktop screenshot tools take focus first), printing shows nothing, and right-click,
     drag, and copy are off outside form fields. Book pages also carry the student's email. */
  (function shield() {
    const on = () => { const a = document.activeElement; if (a && a.tagName === 'IFRAME') return; document.body.classList.add('lb-shielded'); };
    const off = () => document.body.classList.remove('lb-shielded');
    addEventListener('blur', on); addEventListener('focus', off);
    document.addEventListener('visibilitychange', () => (document.hidden ? on() : off()));
    const field = (t) => t && t.closest && t.closest('input, textarea, select, [contenteditable]');
    document.addEventListener('contextmenu', (e) => { if (!field(e.target)) e.preventDefault(); });
    document.addEventListener('dragstart', (e) => { if (!field(e.target)) e.preventDefault(); });
    document.addEventListener('selectstart', (e) => { if (!field(e.target)) e.preventDefault(); });
    document.addEventListener('paste', (e) => { if (!field(e.target)) e.preventDefault(); });
    ['copy', 'cut'].forEach((t) => document.addEventListener(t, (e) => { if (!field(e.target)) { e.preventDefault(); say('Copying is turned off in your study library.'); } }));
    addEventListener('keydown', (e) => {
      const k = (e.key || '').toLowerCase(), mod = e.ctrlKey || e.metaKey;
      if (mod && (k === 's' || k === 'p')) { e.preventDefault(); say(k === 'p' ? 'Printing is turned off in your study library.' : 'Saving is turned off in your study library.'); return; }
      if (k === 'f12' || (mod && k === 'u') || (mod && !field(e.target) && (k === 'c' || k === 'x' || k === 'a')) ||
          (mod && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) || (e.metaKey && e.altKey && (k === 'i' || k === 'j' || k === 'u' || k === 'c'))) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    addEventListener('keyup', (e) => { if (e.key === 'PrintScreen') { on(); setTimeout(off, 1500); } });
    // Mac screenshot shortcuts (Cmd+Shift+3/4/5) and Windows Snipping Tool (Win+Shift+S): blank the page first.
    addEventListener('keydown', (e) => {
      const k = (e.key || '').toLowerCase();
      if ((e.metaKey && e.shiftKey && (k === '3' || k === '4' || k === '5' || e.code === 'Digit3' || e.code === 'Digit4' || e.code === 'Digit5')) || (e.shiftKey && e.metaKey && k === 's') || k === 'printscreen') { on(); setTimeout(off, 3000); }
      if (e.key === 'Meta' || e.key === 'OS') { on(); }
    }, true);
    addEventListener('keyup', (e) => { if ((e.key === 'Meta' || e.key === 'OS') && document.hasFocus()) off(); }, true);
    addEventListener('beforeprint', on); addEventListener('afterprint', off);
  })();

  /* ---------- start ---------- */
  $('#lb-menu-toggle').addEventListener('click', () => menuOpen($('#lb-menu-toggle').getAttribute('aria-expanded') !== 'true'));
  $('#lb-menu-list').addEventListener('scroll', menuCue, { passive: true }); addEventListener('resize', menuCue);
  $('#lb-help').addEventListener('click', () => { if (IDX) welcome(); });
  if (idle.expired()) { idle.out('idle'); return; }
  api('list=1').then((r) => r.json()).then((d) => {
    IDX = d;
    store.set(KEY, { expiresAt: d.expiresAt });
    idle.start();
    (d.videos || []).forEach((x) => { VID[x.id] = x; });
    if (d.intro && (d.intro.url || d.intro.stream)) { VID.intro = d.intro; IDX.intro = 'intro'; } else IDX.intro = null;
    $('#lb-access').textContent = 'Access until ' + day(d.expiresAt);
    buildMenu();
    document.body.classList.add('lb-ready');
    route(false);
    addEventListener('hashchange', () => route(true));
    if (!store.get(WKEY, 0)) welcome();
  }).catch((e) => { if (e && e.s === 401 && !store.get(KEY, null)) { lock('Redeem the code from your order page. Already redeemed it? Sign in.', true); return; } if (!denied(e)) lock('We couldn’t load your library. Check your connection and refresh this page.', false); });
})();
