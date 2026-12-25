  /* ---------- Sound (Web Audio: made live in code, with real recordings on top) ----------
     Every sound is a "part": looping noise beds plus events. Events are booked a few seconds ahead on the audio clock by one
     shared timer, so the sound stays even when the tab is in the background. Every level change is a ramp. */
  var AC = window.AudioContext || window.webkitAudioContext, ac = null, master = null, verb = null, layer = null;
  var SOUNDS = [['scene', 'Nature + music'], ['scenenat', 'Nature only'], ['drops', 'Water drops'], ['rain', 'Soft rain'], ['ocean', 'Ocean'], ['pad', 'Calm pad'], ['bowls', 'Singing bowls'], ['focus', 'Focus noise'], ['stream', 'Forest stream'], ['fire', 'Fireplace'], ['wind', 'Gentle wind'], ['chimes', 'Wind chimes'], ['piano', 'Slow piano'], ['birds', 'Dawn birds'], ['none', 'Silence']];
  var sound = 'scene'; try { var sv = localStorage.getItem('statrn-zen-sound'); if (SOUNDS.some(function (x) { return x[0] === sv; })) sound = sv; } catch (e) {}
  /* the student's own Spotify music: a playlist, album or track link kept on this device. While it is on ("mine"), Zen sound
     only mixes in quietly and never takes over the phone's audio. */
  function spotify(v) {
    v = String(v || '').trim(); var m = v.match(/^spotify:(playlist|album|track):([A-Za-z0-9]{22})$/i), u;
    if (!m) { if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = 'https://' + v; try { u = new URL(v); } catch (e) { return ''; }
      if (!/^https?:$/.test(u.protocol) || !/^(open|play)\.spotify\.com$/i.test(u.hostname)) return '';
      m = u.pathname.match(/^\/(?:intl-[a-z-]+\/)?(?:embed\/)?(playlist|album|track)\/([A-Za-z0-9]{22})\/?$/i); }
    return m ? 'https://open.spotify.com/' + m[1].toLowerCase() + '/' + m[2] : '';
  }
  var spLink = '', mine = false; try { spLink = spotify(localStorage.getItem('statrn-zen-spotify')); mine = !!spLink && localStorage.getItem('statrn-zen-own') === '1'; } catch (e) {}
  /* iPhone silent switch: while Zen sound is on, ask for media playback (Safari 16.4+), or on older iPhones keep a silent looping
     <audio> playing, which does the same. Called from the tap itself, before the audio clock starts. Back to normal when Zen
     sound is off, so a student's own music app is not paused, and never used with their own Spotify music. */
  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1), hush = null;
  function hushUrl() { var n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = function (o, t) { for (var i = 0; i < 4; i++) b[o + i] = t.charCodeAt(i); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); }
  function session(on) {
    var a = navigator.audioSession;
    if (a) { try { a.type = !on ? 'auto' : mine ? 'ambient' : 'playback'; } catch (e) {} }
    else if (IOS && on && !mine) { if (!hush) { hush = document.createElement('audio'); hush.setAttribute('x-webkit-airplay', 'deny'); hush.disableRemotePlayback = true; hush.loop = true; hush.src = hushUrl(); } var pr = hush.play(); if (pr && pr.catch) pr.catch(function () {}); }
    if (hush && (!on || mine)) hush.pause();
  }
  var AHEAD = 4 /* seconds booked ahead; more while the tab is hidden, where browsers slow timers down */, parts = [], pumpT = 0, bufs = {};
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  /* even out a buffer to a known loudness and join its end to its start without a seam */
  function seamless(make, secs, level) {
    var sr = ac.sampleRate, n = Math.floor(sr * secs), x = Math.floor(sr * .5), b = ac.createBuffer(2, n, sr);
    for (var ch = 0; ch < 2; ch++) {
      var d = b.getChannelData(ch), raw = new Float32Array(n + x), next = make(), sum = 0, i, m = 0;
      for (i = 0; i < n + x; i++) { raw[i] = next(); m += raw[i]; } m /= n + x;
      for (i = 0; i < n; i++) { var v = raw[i] - m; if (i < x) { var k = i / x; v = v * Math.sqrt(k) + (raw[n + i] - m) * Math.sqrt(1 - k); } d[i] = v; sum += v * v; }
      var g = level / Math.sqrt(sum / n); for (i = 0; i < n; i++) d[i] *= g;
    }
    return b;
  }
  function noiseBuf(kind) {
    if (bufs[kind]) return bufs[kind];
    if (kind === 'brown') return bufs[kind] = seamless(function () { var l = 0; return function () { return l = l * .975 + (Math.random() * 2 - 1) * .06; }; }, 11, .2);
    if (kind === 'pink') return bufs[kind] = seamless(function () { var a = 0, b = 0, c = 0; return function () { var w = Math.random() * 2 - 1; a = .99765 * a + w * .099; b = .963 * b + w * .2965; c = .57 * c + w * 1.0527; return a + b + c + w * .1848; }; }, 13, .2);
    /* patter: thousands of small soft drops, written round the end so the loop has no seam */
    var shape = new Float32Array(1024); for (var q = 0; q < 1024; q++) shape[q] = Math.sin(Math.PI * Math.pow(q / 1024, .4)) * (1 - q / 1024);
    var sr = ac.sampleRate, n = sr * 12, bf = ac.createBuffer(2, n, sr);
    for (var ch = 0; ch < 2; ch++) { var d = bf.getChannelData(ch), i, sum = 0;
      for (var k = 0; k < 1500; k++) { var at = Math.floor(Math.random() * n), f = R(320, 1250), len = Math.floor(sr * R(.012, .035)), am = Math.pow(Math.random(), 1.6) * .25 + .25;
        var w = 6.283 * f / sr, c = 2 * Math.cos(w), y1 = -Math.sin(w), y0 = 0, y, e = 1023 / len; for (i = 0; i < len; i++) { d[(at + i) % n] += am * y0 * shape[(i * e) | 0]; y = c * y0 - y1; y1 = y0; y0 = y; } }
      for (i = 0; i < n; i++) sum += d[i] * d[i]; var g = .1 / Math.sqrt(sum / n); for (i = 0; i < n; i++) d[i] *= g; }
    return bufs[kind] = bf;
  }
  /* wood pops: short, warm, all different */
  function pops() {
    if (bufs.pops) return bufs.pops; var out = [], sr = ac.sampleRate;
    for (var k = 0; k < 18; k++) { var n = Math.floor(sr * R(.02, .07)), b = ac.createBuffer(1, n, sr), d = b.getChannelData(0), l = 0, c = R(.12, .42), dec = R(4, 9), at = sr * R(.0012, .003), pk = 0, i;
      for (i = 0; i < n; i++) { l += c * ((Math.random() * 2 - 1) - l); d[i] = l * Math.min(1, i / at) * Math.exp(-dec * i / n) * (1 - i / n); pk = Math.max(pk, Math.abs(d[i])); }
      for (i = 0; i < n; i++) d[i] /= pk; out.push(b); }
    return bufs.pops = out;
  }
  function reverb() {
    var sr = ac.sampleRate, len = Math.floor(sr * 3.6), b = ac.createBuffer(2, len, sr);
    for (var ch = 0; ch < 2; ch++) { var d = b.getChannelData(ch), l = 0; for (var n = 0; n < len; n++) { var p = n / len; l += (.34 - .28 * p) * ((Math.random() * 2 - 1) - l); d[n] = l * Math.min(1, n / (sr * .012)) * Math.pow(1 - p, 3.2); } }
    var c = ac.createConvolver(); c.buffer = b; return c;
  }
  function gullVoice() { return bufs.gull = bufs.gull || ac.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0, 0]), new Float32Array([0, 1, .7, .45, .25, .12])); }
  function pump() {
    var now = ac.currentTime;
    parts.forEach(function (p) { p.seq.forEach(function (s) { if (s.at < now) s.at = now + .05; var guard = 0; while (s.at < now + AHEAD && guard++ < 1500) s.at += s.fn(s.at); }); });
  }
  /* one part: a fader into the master, a send to the room echo, its beds and its events */
  function newPart(wetLevel) {
    var fader = ac.createGain(), out = ac.createGain() /* everything made in code */, wet = ac.createGain(), send = ac.createGain(), src = [];
    fader.gain.value = 0; fader.connect(master); out.connect(fader); wet.gain.value = wetLevel; wet.connect(send); send.gain.value = 0; send.connect(verb);
    var P = { out: out, wet: wet, fader: fader, seq: [], lv: 1, born: ac.currentTime,
      /* the recording has taken over: let the code sound go */
      hushCode: function () { P.seq = []; src.forEach(function (s) { try { s.stop(); } catch (e) {} s.disconnect(); }); src = []; },
      gain: function (v, to) { var g = ac.createGain(); g.gain.value = v; g.connect(to || out); return g; },
      filt: function (type, f, q, to) { var b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q || .5; b.connect(to || out); return b; },
      bed: function (kind, to, rate) { var s = ac.createBufferSource(); s.buffer = noiseBuf(kind); s.loop = true; s.playbackRate.value = rate || 1; s.connect(to); s.start(0, Math.random() * s.buffer.duration); src.push(s); return s; },
      osc: function (f, to, type) { var o = ac.createOscillator(); o.type = type || 'sine'; o.frequency.value = f; o.connect(to); o.start(); src.push(o); return o; },
      every: function (wait, fn) { P.seq.push({ at: ac.currentTime + wait, fn: fn }); },
      /* a shaped event: rises for a, falls away over d; everything it made is let go when it ends */
      note: function (o, t, a, d, vol, opt) { opt = opt || {}; var e = ac.createGain(), chain = [e], tail = e; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(vol, t + a); e.gain.setTargetAtTime(0, t + a + (opt.hold || 0), d / 5);
        o.connect(e);
        if (opt.lp) { var f = ac.createBiquadFilter(); f.type = opt.type || 'lowpass'; f.frequency.setValueAtTime(opt.lp, t); if (opt.lp2) { f.frequency.linearRampToValueAtTime(opt.lp1 || opt.lp, t + a); f.frequency.setTargetAtTime(opt.lp2, t + a, d / 3); } f.Q.value = opt.q || .4; tail.connect(f); tail = f; chain.push(f); }
        if (opt.pan !== undefined && ac.createStereoPanner) { var p = ac.createStereoPanner(); p.pan.value = opt.pan; tail.connect(p); tail = p; chain.push(p); }
        if (!opt.wetOnly) tail.connect(out); if (!opt.dry) tail.connect(wet);
        var end = t + a + (opt.hold || 0) + d * 1.4; if (o.buffer) o.start(t, Math.random() * Math.max(0, o.buffer.duration - .1)); else o.start(t); o.stop(end);
        o.onended = function () { o.disconnect(); chain.forEach(function (n) { n.disconnect(); }); }; return e; },
      tone: function (f, t, a, d, vol, opt) { var o = ac.createOscillator(); o.type = (opt && opt.wave) || 'sine'; o.frequency.value = f; P.note(o, t, a, d, vol, opt); return o; },
      puff: function (kind, t, a, d, vol, opt) { var s = ac.createBufferSource(); s.buffer = noiseBuf(kind); s.loop = true; P.note(s, t, a, d, vol, opt); return s; },
      /* a level that wanders like weather: no two swells alike, never a steady pulse */
      wander: function (param, lo, hi, gapLo, gapHi, twin) { P.every(0, function (t) { var r = Math.random(), v = r * r * .75 + Math.random() * .25, tc = R(.35, .6) * R(gapLo, gapHi); param.setTargetAtTime(lo + (hi - lo) * v, t, tc); if (twin) twin.p.setTargetAtTime(twin.lo + (twin.hi - twin.lo) * v, t, tc); return R(gapLo, gapHi); }); },
      /* glide to a level in equal power, from wherever it is now */
      to: function (v, secs) { P.gl = glide([fader.gain, send.gain], P.gl ? P.gl() : 0, v, secs); },
      /* fade out and then let everything go; until then the same sound can be picked up again without a restart */
      leave: function (secs) { if (P.over) return; P.over = true; P.to(0, secs); if (P.untape) P.untape(); P.killT = setTimeout(P.free, secs * 1000 + 150); },
      stay: function () { if (!P.over) return; P.over = false; clearTimeout(P.killT); if (P.retape) P.retape(); },
      free: function () { parts.splice(parts.indexOf(P), 1); if (P.untape) P.untape(true); P.hushCode(); out.disconnect(); fader.disconnect(); wet.disconnect(); send.disconnect(); } };
    parts.push(P); if (!pumpT) pumpT = setInterval(pump, 1000);
    return P;
  }
  /* Equal-power glide of one or more levels from a to b: two sounds gliding opposite ways always add up to the same loudness.
     Returns a function that tells the level right now, so a glide can be turned round part way without a jump (reading it back
     from the browser is not reliable everywhere). */
  function glide(params, a, b, secs) {
    var t0 = ac.currentTime, N = 32, at = function (x) { if (x >= 1) return b; x = Math.max(0, x) * Math.PI / 2; var c = a * Math.cos(x), s = b * Math.sin(x); return Math.sqrt(c * c + s * s); };
    params.forEach(function (g) { g.cancelScheduledValues(t0); g.setValueAtTime(a, t0); for (var i = 1; i <= N; i++) g.linearRampToValueAtTime(at(i / N), t0 + secs * i / N); });
    return function () { return at((ac.currentTime - t0) / secs); };
  }

  /* ---------- Real recordings (snd/*.m4a) ----------
     The code sound starts at once. The recording is fetched only when its sound is picked, then takes over from the code sound in
     2 seconds (equal power), inside the same fader; one already in memory starts by itself. If it cannot be fetched or decoded,
     or the phone asks to save data, the code sound just stays. At most MAXT are in
     memory: one no longer playing makes room for the next, and a new one waits until there is room. */
  var LOOPS = /*LOOPS*/{}, MAXT = 3, tapes = [] /* oldest first: {name, users, buf, waiting, stop} */, line = [];
  /* recording level, matched by ear weighting to the code sounds (tools/levels.py) */
  var TAPE_LV = { 'birds-a': 0.557, 'birds-b': 0.453, 'birds-c': 0.537, 'birds-d': 0.361, 'bowl': 0.379, 'chimes': 0.48, 'crickets': 0.444, 'fire': 0.571, 'lake': 0.338, 'ocean': 0.368, 'pad': 0.653, 'rain': 0.457, 'rain-birds': 0.326, 'river': 0.407, 'wind': 0.594 };
  var REAL = { ocean: ['ocean'], stream: ['river'], wind: ['wind'], chimes: ['chimes'], rain: ['rain'], fire: ['fire'], birds: ['birds-a', 'birds-b', 'birds-c', 'birds-d'], bowls: ['bowl'], pad: ['pad'], crickets: ['crickets'], lapping: ['lake'] };
  var visit = 0; try { visit = (+localStorage.getItem('statrn-zen-visit') || 0) + 1; localStorage.setItem('statrn-zen-visit', visit); } catch (e) {}
  var LITE = false; try { LITE = !!(navigator.connection && navigator.connection.saveData) || matchMedia('(prefers-reduced-data: reduce)').matches; } catch (e) {}
  var BIRD_TURN = 270; /* seconds before the next birds recording fades in */
  function tapeFor(kind, turn) { var h = new Date().getHours(), l = kind === 'rain' && h >= 5 && h < 10 && visit % 2 && LOOPS['rain-birds'] ? ['rain-birds'] : (REAL[kind] || []).filter(function (n) { return LOOPS[n]; }); return l[(visit + (turn || 0)) % l.length]; }
  function askTape(name, P, cb) {
    var tp = tapes.filter(function (x) { return x.name === name; })[0];
    if (!tp) {
      if (tapes.length >= MAXT) { var idle = tapes.filter(function (x) { return !x.users.length; })[0]; if (!idle) { line.push([name, P, cb]); return; } tapes.splice(tapes.indexOf(idle), 1); idle.buf = null; }
      tp = { name: name, users: [], buf: null, waiting: [] }; tapes.push(tp); loadTape(tp);
    }
    tp.users.push(P); if (tp.buf) cb(tp.buf); else tp.waiting.push([P, cb]);
  }
  function loadTape(tp) {
    var ctl = window.AbortController ? new AbortController() : null; tp.stop = function () { if (ctl) ctl.abort(); };
    fetch('/zen/snd/' + tp.name + '.m4a', ctl ? { signal: ctl.signal } : {}).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
      .then(function (d) { return new Promise(function (yes, no) { var pr = ac.decodeAudioData(d, yes, no); if (pr && pr.catch) pr.catch(no); }); })
      .then(function (b) { if (tapes.indexOf(tp) < 0) return; tp.buf = b; tp.stop = null; var w = tp.waiting; tp.waiting = []; w.forEach(function (x) { if (!x[0].over) x[1](b); }); }, function () { dropTape(tp); });
  }
  function dropTape(tp) { var i = tapes.indexOf(tp); if (i >= 0) { tapes.splice(i, 1); nextInLine(); } }
  function nextInLine() { var l = line; line = []; l.forEach(function (x) { if (!x[1].over) askTape(x[0], x[1], x[2]); }); }
  function giveBack(name, P) { var tp = tapes.filter(function (x) { return x.name === name; })[0], i = tp ? tp.users.indexOf(P) : -1; if (i < 0) return; tp.users.splice(i, 1); tp.waiting = tp.waiting.filter(function (x) { return x[0] !== P; });
    if (!tp.users.length && !tp.buf) { tp.stop(); dropTape(tp); } else nextInLine(); }
  /* lay the recording for a sound over a part made by build() */
  function real(p, kind) {
    if (LITE) return; if (p.retape) { p.retape(); return; }
    var turn = 0, now = null, asked = [], timer;
    function drop(name) { var i = asked.indexOf(name); if (i >= 0) asked.splice(i, 1); line = line.filter(function (x) { return x[0] !== name || x[1] !== p; }); giveBack(name, p); }
    function stopTape(r) { if (r.done) return; r.done = true; clearTimeout(r.t); try { r.s.stop(); } catch (e) {} r.s.disconnect(); r.g.disconnect(); try { r.s.buffer = null; } catch (e) {} drop(r.name); }
    function later() { clearTimeout(timer); if (REAL[kind].length > 1) timer = setTimeout(function () { turn++; next(); }, BIRD_TURN * 1000); }
    function next() {
      var name = tapeFor(kind, turn); if (!name || !LOOPS[name] || p.over || asked.indexOf(name) >= 0) return; asked.push(name);
      askTape(name, p, function (buf) {
        var L = LOOPS[name], end = Math.min(L.end, buf.duration), s = ac.createBufferSource(), g = ac.createGain(), old = now;
        /* a sound that has only just begun to fade in starts on its recording; otherwise the recording takes over smoothly */
        var secs = old ? 8 : ac.currentTime - p.born < .15 ? .03 : XF;
        s.buffer = buf; s.loop = true; s.loopStart = L.start; s.loopEnd = end;
        s.connect(g); g.connect(p.fader); s.start(ac.currentTime, L.start + Math.random() * (end - L.start));
        now = p.tape = { name: name, s: s, g: g }; now.lv = glide([g.gain], 0, (TAPE_LV[name] || .5) / p.trim, secs);
        if (old) { glide([old.g.gain], old.lv(), 0, secs); old.t = setTimeout(function () { stopTape(old); }, secs * 1000 + 200); (p.old = p.old || []).push(function () { stopTape(old); }); }
        else { glide([p.out.gain], 1, 0, secs); glide([p.wet.gain], p.wet.gain.value, 0, secs); setTimeout(p.hushCode, secs * 1000 + 200); }
        later();
      });
    }
    /* leaving: give up what is still loading; at the very end, stop the recording too */
    p.untape = function (all) { clearTimeout(timer); if (all) { (p.old || []).forEach(function (f) { f(); }); if (now) stopTape(now); }
      asked.slice().forEach(function (n) { if ((!now || n !== now.name) && !tapes.some(function (x) { return x.name === n && x.buf; })) drop(n); }); };
    p.retape = function () { if (now) later(); else if (!asked.length) next(); };
    next();
  }
  /* before Begin only the front sound of a scene has its recording; the others come after Begin */
  var rest = []; function restNow() { var l = rest; rest = []; l.forEach(function (x) { if (!x[0].over) real(x[0], x[1]); }); }

  /* a quiet held chord that changes by fading, never by sliding */
  function holdChord(p, chords, vol, len, wave) {
    var i = Math.floor(Math.random() * chords.length);
    p.every(0, function (t) { chords[i++ % chords.length].forEach(function (f, k) { p.tone(f * (1 + R(-.0012, .0012)), t + k * .5, len * .42, len * .9, vol / (1 + k * .22), { hold: len * .12, wave: wave, lp: 1400, pan: (k % 2 ? .35 : -.35) }); }); return len * R(.52, .7); });
  }
  function build(kind) {
    var p = newPart(.3), T = { drops: 1.82, rain: 0.36, ocean: 0.81, pad: 1.61, bowls: 1.69, focus: 0.48, stream: 0.64, fire: 0.63, wind: 0.81, chimes: 1.87, piano: 1.69, birds: 1.91, gulls: 5.5, crickets: 2.76, lapping: 1.07 }, f, g;
    p.trim = T[kind] || 1;
    if (kind === 'drops') {
      p.wet.gain.value = .8; holdChord(p, [[98, 146.83, 196], [146.83, 220, 293.66], [110, 164.81, 220]], .034, 15);
      p.every(.6, function (t) { var f0 = pick([392, 440, 493.88, 587.33, 659.25, 783.99]) * R(.997, 1.003), pan = R(-.6, .6);
        var o = p.tone(f0 * .8, t, .012, R(.7, 1.3), R(.03, .05), { pan: pan }); o.frequency.setValueAtTime(f0 * .8, t); o.frequency.exponentialRampToValueAtTime(f0, t + .05);
        if (Math.random() < .35) p.tone(f0 * 1.5, t + R(.14, .28), .01, .5, .014, { pan: -pan }); return R(.8, 2.8); });
    } else if (kind === 'rain') {
      p.wet.gain.value = .12; f = p.filt('lowpass', 1150, .3); f = p.filt('highpass', 160, .4, f); g = p.gain(.5, f); p.bed('pink', g); p.wander(g.gain, .4, .62, 4, 11);
      p.bed('patter', p.filt('lowpass', 1500, .3, p.gain(.62)));
      p.every(.4, function (t) { p.tone(R(380, 760), t, .006, R(.08, .16), R(.008, .024), { pan: R(-.7, .7) }); return R(.12, .9); });
    } else if (kind === 'ocean') {
      p.wet.gain.value = .15; g = p.gain(.2, p.filt('lowpass', 520, .3)); p.bed('brown', g); p.wander(g.gain, .16, .24, 5, 12);
      var hush = p.gain(.045, p.filt('lowpass', 1500, .3, p.filt('highpass', 300, .3))); p.bed('pink', hush, .9);
      p.every(.2, function (t) { var a = R(2.6, 4.4), d = R(6, 9), big = R(.6, 1); p.puff('brown', t, a, d, .42 * big, { lp: 320, lp1: R(720, 1050), lp2: 280, pan: R(-.35, .35) }); p.puff('pink', t + a * .8, R(1.2, 1.9), d * .8, .26 * big, { lp: 1800, lp2: 600, lp1: 1600, pan: R(-.45, .45) }); return R(5.5, 9.5); });
    } else if (kind === 'lapping') {
      p.wet.gain.value = .2; g = p.gain(.26, p.filt('lowpass', 360, .3)); p.bed('brown', g); p.wander(g.gain, .2, .32, 4, 9);
      p.bed('pink', p.gain(.045, p.filt('lowpass', 900, .3)));
      p.every(.3, function (t) { var n = Math.random() < .4 ? 2 : 1, pan = R(-.6, .6); for (var i = 0; i < n; i++) p.puff('pink', t + i * R(.45, .8), R(.18, .4), R(.8, 1.7), R(.22, .4) / (1 + i * .5), { lp: R(420, 620), lp1: R(620, 860), lp2: 280, pan: pan }); return R(1.1, 3.4); });
    } else if (kind === 'stream') {
      p.wet.gain.value = .12; f = p.filt('lowpass', 1300, .3); f = p.filt('highpass', 220, .3, f); g = p.gain(.4, f); p.bed('pink', g); p.wander(g.gain, .33, .46, 3, 8); p.bed('brown', p.gain(.2, p.filt('lowpass', 420, .3)));
      p.every(.1, function (t) { var f0 = R(260, 720), o = p.tone(f0, t, .012, R(.05, .13), R(.006, .022), { pan: R(-.6, .6) }); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * R(1.2, 1.6), t + .09); return Math.random() < .25 ? R(.3, .8) : R(.05, .24); });
    } else if (kind === 'fire') {
      p.wet.gain.value = .1; g = p.gain(.52, p.filt('lowpass', 260, .4)); p.bed('brown', g); p.wander(g.gain, .4, .66, 1.2, 4);
      var fl = p.gain(.16, p.filt('bandpass', 460, .4)); p.bed('pink', fl); p.wander(fl.gain, .1, .26, .7, 3);
      p.every(.5, function (t) { var n = Math.random() < .55 ? 1 : Math.floor(R(2, 8)), at = t, pan = R(-.3, .3);
        for (var i = 0; i < n; i++) { var s = ac.createBufferSource(), e = ac.createGain(), sp = ac.createBiquadFilter(); s.buffer = pick(pops()); s.playbackRate.value = R(.55, 1.15); sp.type = 'lowpass'; sp.frequency.value = R(1100, 2900); e.gain.value = .03 + .15 * Math.pow(Math.random(), 2.4); s.connect(sp); sp.connect(e); e.connect(out(p, pan)); e.connect(p.wet); s.start(at); s.onended = letGo(s, sp, e); at += Math.pow(Math.random(), 2) * .22 + .012; }
        return Math.random() < .3 ? R(1.2, 3.6) : R(.12, 1.1); });
    } else if (kind === 'wind') {
      p.wet.gain.value = .12; f = p.filt('lowpass', 460, .35); g = p.gain(.3, p.filt('highpass', 90, .3, f)); p.bed('pink', g); p.wander(g.gain, .2, .62, 2.2, 9, { p: f.frequency, lo: 300, hi: 720 });
      var air = p.gain(.03, p.filt('bandpass', 950, .35)); p.bed('pink', air, .83); p.wander(air.gain, .015, .085, 3, 12);
    } else if (kind === 'birds') {
      p.wet.gain.value = 1.1; g = p.gain(.2, p.filt('lowpass', 520, .3)); p.bed('pink', g); p.wander(g.gain, .16, .25, 4, 10);
      var who = [{ f: 1750, n: [2, 4], gap: .24, d: .17, up: 1.12, v: .02 }, { f: 2250, n: [3, 6], gap: .15, d: .08, up: .86, v: .013 }, { f: 1450, n: [1, 3], gap: .42, d: .3, up: .93, v: .02 }];
      who.forEach(function (b, k) { b.pan = [-.6, .45, .1][k]; p.every(R(.8, 3) + k * 1.7, function (t) { var n = Math.floor(R(b.n[0], b.n[1] + 1)), f0 = b.f * R(.94, 1.06), at = t, i; for (i = 0; i < n; i++) { var ff = f0 * pick([1, 1, 1.125, .89]), o = p.tone(ff, at, b.d * .35, b.d, b.v * R(.6, 1), { pan: b.pan, lp: 2600 }); o.frequency.setValueAtTime(ff, at); o.frequency.linearRampToValueAtTime(ff * b.up, at + b.d); at += b.gap * R(.85, 1.25); } return R(4, 11); }); });
    } else if (kind === 'gulls') {
      p.wet.gain.value = 1.3;
      p.every(R(1.5, 4), function (t) { var n = Math.floor(R(1, 4)), pan = R(-.75, .75), far = R(.45, 1), f0 = R(820, 1050), at = t; for (var i = 0; i < n; i++) { var d = R(.3, .46), o = p.tone(f0, at, .07, d, .024 * far, { pan: pan, lp: 2600, hold: .16 }); o.setPeriodicWave(gullVoice()); o.frequency.setValueAtTime(f0 * .86, at); o.frequency.linearRampToValueAtTime(f0 * 1.18, at + .1); o.frequency.exponentialRampToValueAtTime(f0 * .74, at + .1 + d); at += d + R(.12, .3); f0 *= .97; } return R(8, 21); });
    } else if (kind === 'crickets') {
      p.wet.gain.value = .35; g = p.gain(.16, p.filt('lowpass', 420, .3)); p.bed('pink', g); p.wander(g.gain, .12, .2, 5, 11);
      /* tree crickets: each chirp is a short burst of pulses, and each insect keeps its own time and rests */
      [[2450, .62, -.7, .0085], [2620, .74, .55, .0065], [2310, .9, .1, .005]].forEach(function (c, k) { var left = Math.floor(R(6, 16));
        p.every(k * .37, function (t) { var n = Math.random() < .3 ? 4 : 3, f0 = c[0] * R(.995, 1.005), v = c[3] * R(.7, 1), o = ac.createOscillator(), e = ac.createGain(), pn = out(p, c[2]); o.frequency.value = f0; e.gain.setValueAtTime(0, t);
          for (var i = 0; i < n; i++) { var s = t + i * .036; e.gain.linearRampToValueAtTime(v * (.55 + .2 * i), s + .011); e.gain.linearRampToValueAtTime(0, s + .029); }
          o.connect(e); e.connect(pn); e.connect(p.wet); o.start(t); o.stop(t + n * .036 + .02); o.onended = letGo(o, e); if (--left < 0) { left = Math.floor(R(6, 18)); return R(2, 6); } return c[1] * R(.94, 1.06); }); });
    } else if (kind === 'pad') {
      p.wet.gain.value = .5; holdChord(p, [[146.83, 196, 293.66, 392], [164.81, 220, 329.63, 440], [146.83, 196, 246.94, 392], [130.81, 196, 293.66, 440]], .045, 17, 'triangle'); p.osc(98, p.gain(.014));
    } else if (kind === 'bowls') {
      p.wet.gain.value = .5; [[110, .022], [110.35, .0025], [165, .012], [220, .008]].forEach(function (h) { p.osc(h[0], p.gain(h[1])); });
      p.every(.4, function (t) { bowl(p, pick([329.63, 392, 440, 493.88]), t, .05); return R(5, 8.5); });
    } else if (kind === 'focus') {
      p.wet.gain.value = 0; p.bed('brown', p.gain(.55, p.filt('lowpass', 620, .3))); p.bed('pink', p.gain(.1, p.filt('lowpass', 1300, .3)));
    } else if (kind === 'chimes') {
      p.wet.gain.value = .7; g = p.gain(.16, p.filt('lowpass', 420, .3)); p.bed('pink', g); p.wander(g.gain, .1, .24, 3, 9); holdChord(p, [[130.81, 196, 261.63], [146.83, 196, 293.66]], .022, 16);
      p.every(.6, function (t) { var n = Math.floor(R(1, 5)), at = t; for (var i = 0; i < n; i++) { var f0 = pick([523.25, 587.33, 659.25, 783.99, 880]), v = R(.012, .028), pan = R(-.5, .5); p.tone(f0, at, .01, 4.5, v, { pan: pan }); p.tone(f0 * 2.76, at, .008, 1.3, v * .16, { pan: pan }); at += R(.12, .55); } return R(2.5, 6.5); });
    } else if (kind === 'piano') {
      instrument(p, 'piano', 261.63, 1);
    }
    return p;
  }
  function out(p, pan) { if (!ac.createStereoPanner) return p.out; p.pans = p.pans || {}; var k = Math.round(pan * 5); if (!p.pans[k]) { p.pans[k] = ac.createStereoPanner(); p.pans[k].pan.value = k / 5; p.pans[k].connect(p.out); } return p.pans[k]; }
  function letGo() { var a = arguments; return function () { for (var i = 0; i < a.length; i++) a[i].disconnect(); }; }
  function bowl(p, f, t, v) { var pan = R(-.3, .3); p.tone(f, t, .09, 13, v, { pan: pan }); p.tone(f * 1.004, t, .12, 11, v * .6, { pan: -pan }); p.tone(f * 2, t, .07, 8, v * .4, { pan: -pan }); p.tone(f * 2.71, t, .05, 5, v * .16, { pan: pan }); }

  /* ---------- Playlist: soft instrument over a nature sound, made in code ---------- */
  var TRACKS = [
    { name: 'Morning stream', by: 'piano with a forest stream', inst: 'piano', nature: 'stream', root: 261.63 },
    { name: 'Rain on the roof', by: 'harp with soft rain', inst: 'harp', nature: 'rain', root: 293.66 },
    { name: 'Low tide', by: 'warm pad with the ocean', inst: 'pad', nature: 'ocean', root: 220 },
    { name: 'Garden at dawn', by: 'flute with dawn birds', inst: 'flute', nature: 'birds', root: 329.63 },
    { name: 'Still water', by: 'singing bowls with water drops', inst: 'bowl', nature: 'drops', root: 196 },
    { name: 'Evening breeze', by: 'piano with a gentle wind', inst: 'piano', nature: 'wind', root: 246.94 }
  ];
  var PENTA = [3 / 4, 5 / 6, 1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2];
  /* slow phrases that wander up and down a five-note scale over a held chord, with room to breathe between them */
  function instrument(p, inst, root, vol) {
    var r = root > 280 ? root / 2 : root, m = r * (root > 280 ? 2 : 1) * (inst === 'flute' || inst === 'harp' ? 2 : 1), at = 3, left = Math.floor(R(3, 6)); p.wet.gain.value = .55;
    var walk = function () { at += pick([-2, -1, -1, 1, 1, 2]); if (at < 0) at = -at; if (at > PENTA.length - 1) at = 2 * (PENTA.length - 1) - at; var f = m * PENTA[at]; return f > 1050 ? f / 2 : f; };
    p.osc(r / 2, p.gain(.012 * vol));
    if (inst !== 'pad') holdChord(p, [[r * .75, r, r * 1.5], [r * 5 / 6, r * 1.25, r * 5 / 3], [r * .75, r * 1.125, r * 1.5]], .02 * vol, 16);
    if (inst === 'pad') holdChord(p, [[r * .75, r, r * 1.25, r * 2], [r * 5 / 6, r, r * 1.5, r * 5 / 3], [r * .75, r * 1.125, r * 1.5, r * 2.25]], .036 * vol, 17, 'triangle');
    else if (inst === 'bowl') p.every(1, function (t) { bowl(p, walk(), t, .04 * vol); return R(5.5, 9); });
    else if (inst === 'flute') p.every(1.2, function (t) { var f = walk(), d = R(2.6, 4), o = p.tone(f, t, .7, d, .03 * vol, { hold: .5, lp: 1900 }), v = ac.createOscillator(), g = ac.createGain(); v.frequency.value = 4.6; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(f * .0045, t + 1.4); v.connect(g); g.connect(o.frequency); v.start(t); v.stop(t + d + 3); v.onended = letGo(v, g); return R(3.2, 5.4); });
    else p.every(.8, function (t) { var f = walk(), v = R(.7, 1) * vol;
      if (inst === 'harp') { [0, 2, 4].forEach(function (k, i) { var h = m * PENTA[(at + k) % PENTA.length]; p.tone(h, t + i * .17, .012, 3, .03 * v, { wave: 'triangle', lp: 1300, pan: -.25 + i * .25 }); }); return R(2.4, 4.4); }
      p.tone(f, t, .018, 4.2, .046 * v); p.tone(f * 2, t, .014, 2.4, .012 * v); p.tone(f * 3, t, .012, 1.3, .004 * v);
      if (--left < 0) { left = Math.floor(R(3, 7)); p.tone(r / 2 * pick([1, 1.5]), t + .05, .03, 5, .03 * v); return R(3.2, 5); } return pick([1.1, 1.6, 1.6, 2.2]) * R(.94, 1.08); });
  }
  function buildInst(tr) { var p = newPart(.55), T = { piano: 1.89, harp: 2.29, flute: 1.47, pad: 2.01, bowl: 2.81 }; p.trim = T[tr.inst]; instrument(p, tr.inst, tr.root, 1); return p; }
  /* What is playing now is a list of sounds, each with a share of the mix. Changing the list cross-fades in equal power over XF
     seconds: new sounds come up, the others go, and a sound that is in both lists simply keeps playing (its level glides). */
  var XF = 2;
  function make(id) { var m = id.split(':'), p = m[0] === 'inst' ? buildInst({ inst: m[1], root: +m[2] }) : build(id); p.id = id; return p; }
  function swap(want, key) {
    var list = (want || []).map(function (w) { var p = parts.filter(function (x) { return x.id === w[0]; })[0] || make(w[0]); p.stay(); p.lv = p.trim * w[1]; return p; });
    parts.slice().forEach(function (p) { if (list.indexOf(p) < 0) p.leave(XF); });
    layer = list.length ? { key: key, list: list } : null; pump(); list.forEach(function (p) { p.to(p.lv, XF); }); state();
    return list;
  }
  /* several quick picks: only the last one is played, and what is on keeps playing until then */
  var pickT; function soon(fn) { clearTimeout(pickT); if (!layer) fn(); else pickT = setTimeout(fn, 200); }
  var track = -1, trackTimer;
  function playTrack(i) {
    if (!ac) return; i = (i + TRACKS.length) % TRACKS.length; track = i;
    var tr = TRACKS[i]; sound = 'playlist'; soon(function () { swap([[tr.nature, .62], ['inst:' + tr.inst + ':' + tr.root, .75]], 'track' + i); });
    document.querySelectorAll('[data-snd]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    sndText();
    document.getElementById('nowp').textContent = (i + 1) + '. ' + tr.name; playBtn(true);
    document.querySelectorAll('[data-trk]').forEach(function (b) { var on = +b.getAttribute('data-trk') === i; b.setAttribute('aria-pressed', on ? 'true' : 'false'); if (on) centre(b); });
    live.textContent = 'Now playing: ' + tr.name; clearTimeout(trackTimer); trackTimer = setTimeout(function () { playTrack(track + 1); }, 240000);
  }
  function stopTrack() { clearTimeout(trackTimer); clearTimeout(pickT); if (sound === 'playlist') swap(null); playBtn(false); }
  function playBtn(on) { var b = document.getElementById('playp'); b.innerHTML = '<span class="ic" aria-hidden="true">' + (on ? '\u23f8\ufe0e' : '\u25b6\ufe0e') + '</span> ' + (on ? 'Pause' : 'Play'); b.setAttribute('aria-label', on ? 'Pause music' : 'Play music'); }
  var volEl = document.getElementById('vol');
  try { var vv = localStorage.getItem('statrn-zen-vol'); if (vv !== null) volEl.value = vv; } catch (e) {}
  function vol() { return Math.pow(volEl.value / 100, 2) * 0.9; }
  /* the breathing guide lowers the sound a little (duck .7) and brings it back after */
  var duck = 1;
  /* Soft music under each scene's nature sound (like a calm study album); nature stays in front */
  var SCENE_MUSIC = {
    'sea cliff': ['pad', 220], 'shoreline bench': ['piano', 261.63], 'moonrise meadow': ['harp', 246.94], 'flower hills': ['flute', 293.66], 'jungle beach': ['harp', 293.66],
    'golden water': ['bowl', 196], 'sunset shore': ['piano', 220], 'red wall and cat': ['piano', 293.66], 'white house': ['flute', 329.63], 'stone house by the sea': ['pad', 220],
    'northern lights': ['pad', 246.94], 'fireplace': ['piano', 220]
  };
  function sceneSound() {
    if (!ac || (sound !== 'scene' && sound !== 'scenenat')) return;
    var sc = SCENES[cur], music = sound === 'scene', key = sc.name + (music ? '+' : ''); if (layer && layer.key === key) return;
    var want = sc.snd.map(function (k, i) { return [k, i ? .6 : 1]; }), m = SCENE_MUSIC[sc.name]; if (music) want.push(['inst:' + m[0] + ':' + m[1], .55]);
    /* gulls call only now and then, so they do not make the others softer */
    var even = 1 / Math.sqrt(want.reduce(function (s, w) { return s + (w[0] === 'gulls' ? 0 : w[1] * w[1]); }, 0)); want.forEach(function (w) { w[1] *= even; });
    var list = swap(want, key);
    /* two new recordings a scene at most, to spare phones; wind is the first to stay in code */
    rest = []; sc.snd.filter(function (k) { return REAL[k]; }).sort(function (a, b) { return (a === 'wind') - (b === 'wind'); }).slice(0, 2)
      .forEach(function (k, i) { var p = list[sc.snd.indexOf(k)]; if (i && !started) rest.push([p, k]); else real(p, k); });
  }
  function sndText() { var nm = SOUNDS.filter(function (x) { return x[0] === sound; })[0]; document.getElementById('sndbtn').textContent = 'Sound: ' + (muted ? 'off' : sound === 'playlist' ? 'Playlist' : nm ? nm[1] : ''); }
  function setSound(kind) {
    sound = kind; try { localStorage.setItem('statrn-zen-sound', kind); } catch (e) {}
    var nm = SOUNDS.filter(function (x) { return x[0] === kind; })[0]; sndText();
    document.querySelectorAll('[data-snd]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-snd') === kind ? 'true' : 'false'); });
    if (track >= 0) live.textContent = 'Sound: ' + (nm ? nm[1] : ''); clearTimeout(trackTimer); track = -1; playBtn(false); document.getElementById('nowp').textContent = '6 calm tracks, about 4 minutes each'; document.querySelectorAll('[data-trk]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    state(); if (!ac) return;
    soon(function () { if (kind === 'scene' || kind === 'scenenat') sceneSound(); else if (!layer || layer.key !== kind) { if (kind === 'none') swap(null); else real(swap([[kind, 1]], kind)[0], kind); } });
  }
  /* Start or wake the sound, from a tap. On the welcome screen it comes in soft: half the volume, faded in over 3 seconds.
     Begin then brings it up to the chosen volume. */
  var SOFT = .5, eased = false;
  /* Sound off and on (the button on the welcome screen): a 0.4 s fade after the volume, so the sound underneath keeps its place.
     Picking a sound, playing the mix or moving the volume turns it on again. */
  var gate = null, gateAt = null, muted = false, quietT;
  function mute(off) {
    if (muted === off) return; muted = off; clearTimeout(quietT); sndText(); state();
    if (gate) gateAt = glide([gate.gain], gateAt ? gateAt() : off ? 1 : 0, off ? 0 : 1, .4);
    /* the phone's own audio rules come back once the fade has ended */
    if (off) quietT = setTimeout(function () { session(false); }, 450); else session(sound !== 'none');
  }
  function startAudio(kind) {
    if (!AC) return; if (kind) mute(false); kind = kind || sound;
    session(kind !== 'none' && !muted);
    if (!ac) { ac = new AC(); ac.onstatechange = state; } var waking = ac.state === 'running' ? null : ac.resume();
    if (!master) { master = ac.createGain(); master.gain.value = 0; gate = ac.createGain(); gate.gain.value = muted ? 0 : 1; master.connect(gate); gate.connect(ac.destination); verb = reverb(); var vg = ac.createGain(); vg.gain.value = .5; verb.connect(vg); vg.connect(master); }
    var g = master.gain, t = ac.currentTime;
    if (started || !eased) { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); if (started) g.setTargetAtTime(vol() * duck, t, .8); else g.linearRampToValueAtTime(vol() * SOFT, t + 3); eased = true; }
    if (kind !== 'playlist' && !layer) setSound(kind);
    if (started) restNow();
    state(); if (waking && waking.then) waking.then(state, function () {});
  }
  volEl.addEventListener('input', function () { try { localStorage.setItem('statrn-zen-vol', volEl.value); } catch (e) {} if (muted) mute(false); if (master) master.gain.setTargetAtTime(vol() * duck, ac.currentTime, .15); state(); });
  /* the welcome screen offers the four main sounds (plus the saved one, if it is another); the drawer lists them all */
  var FIRST = 4, savedAt = SOUNDS.map(function (s) { return s[0]; }).indexOf(sound);
  ['pick1', 'pick2'].forEach(function (id) { var box = document.getElementById(id); SOUNDS.forEach(function (s, i) { if (id === 'pick1' && i >= FIRST && i !== savedAt) return; var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.setAttribute('data-snd', s[0]); b.setAttribute('aria-pressed', s[0] === sound ? 'true' : 'false'); b.innerHTML = id === 'pick1' ? '<span data-t="' + s[1] + '"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5.5 5.5L20 7"/></svg>' + s[1] + '</span>' : s[1]; if (id === 'pick1' && i >= FIRST) b.className += ' more'; b.addEventListener('click', function () { startAudio(s[0]); setSound(s[0]); centre(b); }); box.appendChild(b); }); });
