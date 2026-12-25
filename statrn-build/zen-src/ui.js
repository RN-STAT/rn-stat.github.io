  /* Start the sound as the Zen Room opens, where the browser allows it */
  if (AC) { try { var probe = new AC(); if (probe.state === 'running') { ac = probe; startAudio(); } else { probe.close && probe.close(); } } catch (e) {} }

  /* ---------- The calm fade ---------- */
  if (!layer) setSound(sound);
  function showSaved() { var b = document.querySelector('#pick1 [aria-pressed="true"]'); if (b && !started) centre(b, true); }
  showSaved(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(showSaved);
  var veil = document.getElementById('veil'), hint = document.getElementById('hint'), touchy = false, tipped = false;
  function tip() { tipped = true; hint.classList.add('show'); setTimeout(function () { hint.classList.remove('show'); }, 6500); }
  if (window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches) {
    touchy = true;
    hint.textContent = 'Swipe up or down to drift · Tap the arrow for controls';
    document.getElementById('howgo').textContent = 'tap Begin, and swipe up or down to change the scene.';
    document.getElementById('howbar').textContent = 'The controls hide after 10 seconds. Tap the arrow to bring them back.';
  }
  /* ---------- Controls drawer: hides after 10 quiet seconds, comes back with the arrow, a swipe up or any key ---------- */
  var openedAt = 0, grip = document.getElementById('grip'), up = document.getElementById('up'), open = false, idle, over = false, autoFocus = false, REST = 10000;
  function inBar(n) { return !!(n && n.closest && (n.closest('#bar') || n.closest('#up'))); }
  function pickerOpen() { return !document.getElementById('pick2').hidden || !document.getElementById('plist').hidden; }
  function keyInside() { var a = document.activeElement; if (autoFocus || !a || !bar.contains(a)) return false; try { return a.matches(':focus-visible'); } catch (e) { return true; } }
  function used() { clearTimeout(idle); if (open) idle = setTimeout(function () { if (over || pickerOpen() || keyInside()) used(); else closeBar(); }, REST); }
  function openBar() {
    if (!started) return; var from = document.activeElement === up; bar.style.transition = ''; bar.style.transform = '';
    if (!open) { open = true; openedAt = performance.now(); bar.style.pointerEvents = 'none'; setTimeout(function () { bar.style.pointerEvents = ''; }, 550); bar.classList.add('show'); up.classList.remove('show'); up.tabIndex = -1; up.setAttribute('aria-hidden', 'true'); document.body.classList.remove('calm'); }
    if (from) grip.focus({ preventScroll: true });
    used();
  }
  function closeBar(toArrow) {
    clearTimeout(idle); open = false; over = false; shut(); var had = bar.contains(document.activeElement);
    bar.style.transition = ''; bar.style.transform = ''; bar.classList.remove('show'); up.classList.add('show'); up.tabIndex = 0; up.removeAttribute('aria-hidden');
    hint.classList.remove('show'); clearTimeout(nameT); sname.classList.remove('show'); document.body.classList.add('calm');
    if (touchy && !tipped) tip();
    if (toArrow) up.focus({ preventScroll: true }); else if (had) { if (touchy) document.activeElement.blur(); else up.focus({ preventScroll: true }); }
  }
  function shut() { ['pick2', 'plist'].forEach(function (id) { document.getElementById(id).hidden = true; }); ['sndbtn', 'plbtn'].forEach(function (id) { document.getElementById(id).setAttribute('aria-expanded', 'false'); }); }
  function centre(b, now) { var box = b.closest('.row'); if (!box || !box.clientWidth) return; var r = b.getBoundingClientRect(), q = box.getBoundingClientRect(); box.scrollTo({ left: box.scrollLeft + r.left - q.left - (q.width - r.width) / 2, behavior: RM || now ? 'auto' : 'smooth' }); }
  function toggle(btn, box, keys) { var was = document.getElementById(box).hidden; shut(); if (was) { var el = document.getElementById(box); el.hidden = false; document.getElementById(btn).setAttribute('aria-expanded', 'true'); var on = el.querySelector('[aria-pressed="true"]'); if (on) centre(on, keys); if (keys) (on || el.querySelector('.row button')).focus({ preventScroll: true }); } }
  document.getElementById('sndbtn').addEventListener('click', function (e) { toggle('sndbtn', 'pick2', e.detail === 0); });
  document.getElementById('plbtn').addEventListener('click', function (e) { toggle('plbtn', 'plist', e.detail === 0); });
  up.addEventListener('click', function (e) { openBar(); if (e.detail === 0) grip.focus({ preventScroll: true }); else autoFocus = true; if (e.detail && !touchy) { over = true; addEventListener('pointermove', function () { if (!bar.matches(':hover')) over = false; }, { once: true }); } });
  bar.addEventListener('focusin', function (e) { if (e.relatedTarget) autoFocus = false; });
  ['pointerdown', 'pointermove', 'input', 'click', 'scroll', 'wheel'].forEach(function (ev) { bar.addEventListener(ev, function () { used(); }, { passive: true, capture: true }); });
  bar.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') over = true; });
  bar.addEventListener('pointerleave', function () { over = false; used(); });
  addEventListener('mousemove', function () { if (!started) return; document.body.classList.remove('calm'); clearTimeout(calmT); calmT = setTimeout(function () { if (!open) document.body.classList.add('calm'); }, 2500); }, { passive: true }); var calmT;
  /* drag the drawer down to hide it, or drag the arrow up to bring it back; a drag never counts as a tap on a button */
  var drag = null, dragged = 0;
  bar.addEventListener('pointerdown', function (e) { autoFocus = false; if (!open || e.button || e.target.closest('input')) return; var tall = bar.scrollHeight > bar.clientHeight + 2; bar.classList.toggle('tall', tall); drag = { held: tall && !e.target.closest('#grip'), y: e.clientY, x: e.clientX, id: e.pointerId, on: false, t: performance.now() }; });
  addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var d = e.clientY - drag.y, x = Math.abs(e.clientX - drag.x); if (!drag.on) { if (x > 10 || d < -10) drag.far = true; if (drag.far || drag.held) { if (d > 10) drag.far = true; return; } if (d < 9) return; drag.on = true; bar.style.transition = 'none'; } bar.style.transform = 'translate(-50%,' + Math.max(0, d) + 'px)'; }, { passive: true });
  function drop(e) { if (!drag || e.pointerId !== drag.id) return; var d = e.clientY - drag.y, was = drag.on, far = drag.far, fast = d / Math.max(1, performance.now() - drag.t) > .5; drag = null; if (far) dragged = performance.now(); if (!was) return; dragged = performance.now(); if (e.type === 'pointerup' && (d > 56 || fast)) closeBar(); else openBar(); }
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  bar.addEventListener('click', function (e) { if (performance.now() - dragged < 350 || (e.detail && performance.now() - openedAt < 550)) { e.preventDefault(); e.stopPropagation(); } }, true);
  grip.addEventListener('click', function (e) { closeBar(e.detail === 0); });
  var pull = null; up.addEventListener('pointerdown', function (e) { pull = e.clientY; try { up.setPointerCapture(e.pointerId); } catch (x) {} }); up.addEventListener('pointermove', function (e) { if (pull !== null && pull - e.clientY > 18) { pull = null; openBar(); } }); ['pointerup', 'pointercancel'].forEach(function (ev) { up.addEventListener(ev, function () { pull = null; }); });
  /* a mouse wheel over a side-scrolling list moves it sideways */
  document.querySelectorAll('.row').forEach(function (r) { r.addEventListener('wheel', function (e) { if (r.scrollWidth <= r.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); r.scrollLeft += e.deltaY; }, { passive: false }); });

  document.getElementById('begin').addEventListener('click', function () {
    if (started) return; started = true; veil.classList.add('gone'); veil.setAttribute('aria-hidden', 'true'); veil.inert = true;
    startAudio();
    setTimeout(function () { veil.style.display = 'none'; if (!touchy && !pickerOpen()) tip(); openBar(); if (!bar.contains(document.activeElement)) { document.getElementById('next').focus({ preventScroll: true }); autoFocus = true; } }, 3200);
    nameT = setTimeout(function () { sname.textContent = label(SCENES[cur]); sname.classList.add('show'); nameT = setTimeout(function () { sname.classList.remove('show'); }, 3600); }, 1800);
  });
  function along(row, a, next) { var bs = Array.prototype.slice.call(row.querySelectorAll('button')), n = bs[(bs.indexOf(a) + (next ? 1 : -1) + bs.length) % bs.length]; n.focus({ preventScroll: true }); centre(n); }
  document.getElementById('pick1').addEventListener('keydown', function (e) { var next = e.key === 'ArrowRight' || e.key === 'ArrowDown', back = e.key === 'ArrowLeft' || e.key === 'ArrowUp'; if ((next || back) && e.target.closest('button')) { along(this, e.target, next); e.preventDefault(); } });
  addEventListener('keydown', function (e) {
    if (!started || e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Tab') autoFocus = false;
    var a = document.activeElement, row = a && a.closest && a.closest('#bar .row'), slider = a && a.type === 'range', next = e.key === 'ArrowRight' || e.key === 'ArrowDown', back = e.key === 'ArrowLeft' || e.key === 'ArrowUp';
    if (e.key === 'Escape' && open) { if (pickerOpen()) { var from = document.getElementById(document.getElementById('pick2').hidden ? 'plbtn' : 'sndbtn'); shut(); from.focus({ preventScroll: true }); used(); } else closeBar(true); return; }
    if (e.target === up && (e.key === 'Enter' || e.key === ' ')) return;
    openBar();
    if (slider && (next || back || e.key === 'PageDown' || e.key === 'PageUp')) return;
    if (row && (next || back)) { along(row, a, next); e.preventDefault(); return; }
    if (next || e.key === 'PageDown') go(cur + 1); else if (back || e.key === 'PageUp') go(cur - 1);
  });
  bar.addEventListener('focusin', function (e) { if (e.target.closest('.row')) centre(e.target); });

  (function () { var ol = document.getElementById('trks'); TRACKS.forEach(function (tr, i) { var li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-trk', i); b.setAttribute('aria-pressed', 'false'); b.innerHTML = (i + 1) + '. ' + tr.name + '<small>' + tr.by + '</small>'; b.addEventListener('click', function () { startAudio(); playTrack(i); }); li.appendChild(b); ol.appendChild(li); });
    document.getElementById('playp').addEventListener('click', function () { if (track >= 0 && sound === 'playlist' && layer) stopTrack(); else { startAudio(); playTrack(track >= 0 ? track : 0); } });
    document.getElementById('prevp').addEventListener('click', function () { startAudio(); playTrack((track < 0 ? 0 : track) - 1); });
    document.getElementById('nextp').addEventListener('click', function () { startAudio(); playTrack(track + 1); });
  })();
  document.getElementById('prev').addEventListener('click', function () { go(cur - 1); });
  document.getElementById('next').addEventListener('click', function () { go(cur + 1); });
  var full = document.getElementById('full');
  if (!document.documentElement.requestFullscreen) { full.style.display = 'none'; full.parentNode.classList.add('nofull'); }
  full.addEventListener('click', function () { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {}); });
  document.addEventListener('fullscreenchange', function () { full.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
  /* a call or another app can pause the sound: pick it up again on return or on the next touch */
  function wake() { if (ac && master && started && !document.hidden && ac.state !== 'running') ac.resume(); }
  document.addEventListener('visibilitychange', function () { AHEAD = document.hidden ? 70 : 4; if (ac && parts.length) pump(); wake(); }); addEventListener('pointerdown', wake, { passive: true });
  /* ---------- Study timer: off, 25, 50 minutes, then a 5-minute break ---------- */
  var tb = document.getElementById('timer'), clock = document.getElementById('clock'), modes = [0, 25, 50], mi = 0, endAt = 0, onBreak = false, tick;
  function bell() { if (!ac || !master) return; var t0 = ac.currentTime + .05; [261.63, 329.63, 392].forEach(function (f, k) { [1, 2].forEach(function (m) { var o = ac.createOscillator(), e = ac.createGain(), t = t0 + k * .5; o.frequency.value = f * m; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(m === 1 ? .16 : .03, t + .04); e.gain.setTargetAtTime(0, t + .04, .8); o.connect(e); e.connect(master); o.start(t); o.stop(t + 5); o.onended = letGo(o, e); }); }); }
