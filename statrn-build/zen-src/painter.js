  /* ---------- Scenes (all drawn in code) ----------
     zenPainter draws scenes on one canvas. The page keeps two of these, one per layer, and runs each in its own worker where the
     browser can, so setting up the next scene never stops the one on screen. Without workers it runs on the page instead.
     It must stay self-contained: a worker gets only this function's text.
     Messages in:  load {i, w, h, d, key, one} · show · rest.   Messages out: ready {key}. */
  function zenPainter(cv, speed, doc, post, base) {
    var document = doc, cx = cv.getContext('2d', { alpha: false }), W = 1, H = 1, DPR = 1, cur = -1, on = false, last = 0, raf = 0;
    var R = function (a, b) { return a + Math.random() * (b - a); };
    var SCENES = [
/*SCENES*/
    ];
    var KEEP = { name: 1, snd: 1, draw: 1 }, own = SCENES.map(function (s) { return Object.keys(s); });
    function clear(i) { var s = SCENES[i]; Object.keys(s).forEach(function (k) { if (!KEEP[k] && own[i].indexOf(k) < 0) delete s[k]; }); }
    function clock() { return (performance.now() + base) / 1000; }
    function frame() {
      if (!on) return; var t = clock(), dt = Math.min(.05, Math.max(0, t - last)); last = t;
      SCENES[cur].draw(t, dt); raf = requestAnimationFrame(frame);
    }
    function run() { if (on) return; on = true; last = clock(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    return function (m) {
      if (m.rest) { on = false; return; }
      if (m.show) { if (cur >= 0) run(); return; }
      on = false; if (cur >= 0) clear(cur);
      cur = m.i; W = m.w; H = m.h; DPR = m.d; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cx.setTransform(DPR, 0, 0, DPR, 0, 0);
      /* draw a few frames before it is shown, so everything it sets up on first use is ready (just one for the scene the room opens on: it should show soon) */
      for (var k = 0; k < (m.one ? 1 : 3); k++) SCENES[cur].draw(clock() + k * .016, .016);
      /* let two frames reach the screen before saying it is ready, so the fade never starts on an empty layer */
      last = clock(); requestAnimationFrame(function () { requestAnimationFrame(function () { post({ key: m.key }); }); });
    };
  }
  var SCENES = [
    { name: 'moonrise meadow', label: 'Moonrise after the NCLEX', snd: ['crickets', 'wind'] },
    { name: 'sunset shore', label: 'Clocked out at the shore', snd: ['ocean', 'gulls'] },
    { name: 'northern lights', label: 'Northern lights, no alarms', snd: ['wind', 'lapping'] },
    { name: '3 a.m. window', label: '3 a.m., still studying', snd: ['rain'] },
    { name: 'golden water', label: 'Golden hour, vitals stable', snd: ['lapping', 'drops'] },
    { name: 'fireplace', label: 'Warm blankets, no call lights', snd: ['fire'] }
  ];
  /* first.js has already picked the first scene (the last one seen, or one that fits the time of day) */
  var cur = Math.max(0, SCENES.map(function (s) { return s.name; }).indexOf(document.documentElement.getAttribute('data-scene')));
  var way = 1, sname = document.getElementById('sname'), live = document.getElementById('live'), nameT, nameGap = 0, soundT;

  /* ---------- Two layers: the next scene gets ready out of sight, then fades over the one on screen ---------- */
  var FADE = 2.8, front = 0, mix = 1, fading = false, fadeLast = 0, view = null, layers = [], workerUrl = null, awake = false, seen = -1, coming = -1, told = true, fadeAt = 0, begun = false, said = -1;
  var canWork = !!(window.Worker && window.OffscreenCanvas && HTMLCanvasElement.prototype.transferControlToOffscreen);
  if (canWork) try { canWork = !!new OffscreenCanvas(1, 1).getContext('2d'); } catch (e) { canWork = false; }
  function measure() { var r = layers[0].cv, w = r.clientWidth || innerWidth, h = r.clientHeight || innerHeight, d = Math.min(window.devicePixelRatio || 1, 2); view = { w: w, h: h, d: Math.max(1, Math.min(d, Math.sqrt(6e6 / (w * h)))) }; }
  function keyOf(i) { return i + '@' + view.w + 'x' + view.h + 'x' + view.d; }
  function makeLayer(n, plain) {
    var L = { cv: document.getElementById('sky' + n), has: '', asked: '' };
    var ready = function (m) { if (m.key !== L.asked) return; L.has = m.key; L.asked = ''; settle(); };
    if (canWork && !plain) {
      try {
        if (!workerUrl) workerUrl = URL.createObjectURL(new Blob(['var paint;onmessage=function(e){var m=e.data;if(m.cv){paint=(' + zenPainter.toString() + ')(m.cv,m.speed,{createElement:function(){return new OffscreenCanvas(1,1)}},function(r){postMessage(r)},performance.timeOrigin-m.origin);return}paint(m)};'], { type: 'text/javascript' }));
        var w = new Worker(workerUrl), oc = L.cv.transferControlToOffscreen();
        w.onmessage = function (e) { ready(e.data); };
        w.onerror = function () { w.terminate(); var c = L.cv.cloneNode(false); L.cv.replaceWith(c); var again = L.asked, N = makeLayer(n, true); layers[n] = N; if (again) { N.asked = again; N.send(L.lastLoad); } else settle(); };
        w.postMessage({ cv: oc, speed: speed, origin: performance.timeOrigin }, [oc]); L.send = function (m) { w.postMessage(m); };
        return L;
      } catch (e) { canWork = false; var c2 = L.cv.cloneNode(false); L.cv.replaceWith(c2); L.cv = c2; }
    }
    var paint = zenPainter(L.cv, speed, document, function (m) { ready(m); }, 0);
    L.send = function (m) { if (m.key) setTimeout(function () { paint(m); }, 30); else paint(m); };
    return L;
  }
  function load(L, i) { var k = keyOf(i); if (L.has === k || L.asked) return; L.has = ''; L.asked = k; L.lastLoad = { i: i, w: view.w, h: view.h, d: view.d, key: k, one: !awake }; L.send(L.lastLoad); }
  /* bring the picture to what was asked for last: wait for a running fade, get the scene ready, then fade */
  function settle() {
    if (fading) return; var F = layers[front], B = layers[1 - front], want = keyOf(cur);
    if (F.has === want) { if (!awake) { wakeUp(F); return; } if (!B.asked) { var n = (cur + way + SCENES.length) % SCENES.length; if (B.has !== keyOf(n)) load(B, n); } return; }
    if (B.has === want) {
      B.send({ show: 1 }); soundSoon(); mix = 0; fading = awake = true; fadeAt = fadeLast = performance.now(); coming = cur; told = coming === seen;
      /* a name still on screen goes first, quickly; otherwise the new one can come at once */
      if (!told) { nameGap = +getComputedStyle(sname).opacity > .05 ? 180 : 0; clearTimeout(nameT); sname.classList.add('out'); sname.classList.remove('show'); }
      requestAnimationFrame(step); return; }
    load(B, cur);
  }
  function step(now) {
    var dt = Math.min(.05, Math.max(0, (now - fadeLast) / 1000)), F = layers[front], B = layers[1 - front]; fadeLast = now;
    /* if another scene has been asked for since, finish this fade sooner */
    mix = Math.min(1, mix + dt / (B.has === keyOf(cur) ? FADE : .7)); var e = mix * mix * (3 - 2 * mix);
    /* only the top layer changes, over a solid one, so the picture never dips in the middle */
    layers[1].cv.style.opacity = front === 0 ? e : 1 - e;
    /* the name changes as the fade begins */
    if (!told && (mix === 1 || now - fadeAt >= nameGap)) { told = true; seen = coming; if (begun) caption(); announce(); }
    if (mix < 1) { requestAnimationFrame(step); return; }
    F.send({ rest: 1 }); front = 1 - front; fading = false;
    /* the lower layer is always solid under the upper one, also when the room opened on the upper one */
    if (front === 1) { layers[0].cv.style.transition = ''; layers[0].cv.style.opacity = 1; }
    announce(); settle();
  }
  /* the first scene comes up over its own colours. The next one is only prepared after that, so it takes no time from this one */
  function wakeUp(L) {
    awake = true; seen = said = cur; L.send({ show: 1 }); L.cv.style.transition = 'opacity .8s ease'; L.cv.style.opacity = 1;
    if (begun) caption(); setTimeout(settle, 900);
  }
  /* screen readers hear only the scene that was asked for last, and only once */
  function announce() { if (seen !== cur || said === cur) return; said = cur; live.textContent = 'Scene: ' + label(SCENES[cur]); }
  function label(sc) { return sc.label; }
  /* the name of the scene that is on screen (or coming up), for a few seconds */
  function caption() {
    if (seen < 0) return; sname.textContent = label(SCENES[seen]); sname.classList.remove('out'); sname.classList.add('show');
    clearTimeout(nameT); nameT = setTimeout(function () { sname.classList.remove('show'); }, 3400);
  }
  function go(n) {
    way = n < cur ? -1 : 1; n = (n + SCENES.length) % SCENES.length; if (n === cur) return; cur = n;
    try { localStorage.setItem('statrn-zen-view', SCENES[cur].name); } catch (e) {}
    clearTimeout(soundT); settle();
  }
  /* the sound changes with the picture: its 2 s cross-fade sits in the middle of the 2.8 s dissolve. During quick swipes only the
     last scene gets that far. */
  function soundSoon() { clearTimeout(soundT); soundT = setTimeout(sceneSound, 400); }
  layers = [makeLayer(0)]; measure(); load(layers[0], cur); layers.push(makeLayer(1));
  var sizeT; addEventListener('resize', function () { clearTimeout(sizeT); sizeT = setTimeout(function () { var a = keyOf(0); measure(); if (keyOf(0) !== a) settle(); }, 250); });

  var wheelLock = 0;
  addEventListener('wheel', function (e) { if (!started || inBar(e.target)) return; var n = Date.now(); if (n < wheelLock || Math.abs(e.deltaY) < 12) return; wheelLock = n + 1400; go(cur + (e.deltaY > 0 ? 1 : -1)); }, { passive: true });
  /* swipe up or down on the picture to change the scene; a swipe up from the bottom edge brings the controls back */
  var ty = null, tx = 0, edge = false;
  addEventListener('touchstart', function (e) { if (!started || e.touches.length > 1 || inBar(e.target)) { ty = null; return; } ty = e.touches[0].clientY; tx = e.touches[0].clientX; edge = ty > innerHeight - 96; }, { passive: true });
  addEventListener('touchend', function (e) { if (ty === null) return; var d = ty - e.changedTouches[0].clientY, x = Math.abs(tx - e.changedTouches[0].clientX); ty = null; if (Math.abs(d) < 40 || x > Math.abs(d)) return; if (edge) { if (d > 0) openBar(); return; } if (Math.abs(d) > 50) go(cur + (d > 0 ? 1 : -1)); }, { passive: true });
  addEventListener('touchcancel', function () { ty = null; }, { passive: true });
