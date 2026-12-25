  /* ---------- Breathing guide: box breathing over the live scene (4 in, 4 hold, 4 out, 4 hold, four rounds, about 1 minute) ---------- */
  var brth = document.getElementById('brth'), bword = document.getElementById('bword'), bcount = document.getElementById('bcount'), bdone = document.getElementById('bdone'), brkBtn = document.getElementById('brk'), blive = document.getElementById('blive');
  var rings = Array.prototype.slice.call(brth.querySelectorAll('.u, .ln')), PH = ['Breathe in', 'Hold', 'Breathe out', 'Hold'], SIDE = 4, ROUNDS = 4, R1 = 140, R0 = 87;
  var B = null, swapT = {}, tellT;
  /* the guide's announcements go to a polite live region inside the dialog (a screen reader can ignore one outside a modal dialog);
     each is set a moment after the change, so the region is already in place when the dialog has just appeared */
  function tell(t) { clearTimeout(tellT); tellT = setTimeout(function () { if (B) blive.textContent = t; }, 150); }
  function ease(f) { return .5 - .5 * Math.cos(Math.PI * f); }
  function ringAt(r) { rings.forEach(function (c) { c.setAttribute('r', r.toFixed(2)); }); }
  /* the words change with a soft fade under reduced motion; otherwise the ring carries the change and the words just switch */
  function reword(el, text) {
    if (el.textContent === text) return; clearTimeout(swapT[el.id]);
    if (!RM) { el.textContent = text; return; }
    el.style.opacity = 0; swapT[el.id] = setTimeout(function () { el.textContent = text; el.style.opacity = ''; }, el === bword ? 800 : 500);
  }
  /* the sound stays on, a little lower (about 30%), during the breath, and comes back smoothly after */
  function dip(on) { duck = on ? .7 : 1; if (!master || !ac) return; var g = master.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.setTargetAtTime(vol() * duck, t, on ? 1 : 1.5); }
  function typing() { var a = document.activeElement; if (!a || a === document.body) return false; if (a.isContentEditable || /^(IFRAME|TEXTAREA|SELECT)$/.test(a.tagName)) return true; return a.tagName === 'INPUT' && !/^(range|button|checkbox|radio|submit|reset|color)$/.test(a.type); }
  function breathe(auto) {
    if (B || !started) return; due = '';
    /* the drawer goes down out of the way (without its swipe tip, which can wait for another time) */
    if (open) { var tp = tipped; tipped = true; closeBar(); tipped = tp; } hint.classList.remove('show');
    var from = document.activeElement;
    B = { auto: auto, at: performance.now(), t0: 0, k: -1, n: -1, from: from && from !== document.body ? from : null };
    clearTimeout(swapT.bword); clearTimeout(swapT.bcount); bword.style.opacity = bcount.style.opacity = ''; bword.textContent = PH[0]; bcount.textContent = '1'; ringAt(RM ? R1 : R0);
    blive.textContent = ''; brth.removeAttribute('aria-hidden'); brth.hidden = false; brth.classList.remove('run'); brth.classList.toggle('note', auto); void brth.offsetWidth; brth.classList.add('on');
    dip(true);
    if (auto) { tell('Time for a 1-minute breath.'); B.noteT = setTimeout(guide, 3000); } else guide();
    if (!typing()) bdone.focus({ preventScroll: true });
  }
  function guide() {
    if (!B) return; brth.classList.remove('note'); brth.classList.add('run'); B.t0 = performance.now(); B.raf = requestAnimationFrame(frame);
    /* after the notice, Done can take the focus (it was hidden during the notice); never taken from a text box */
    if (!brth.contains(document.activeElement) && !typing()) bdone.focus({ preventScroll: true });
  }
  function frame() {
    if (!B) return; var s = (performance.now() - B.t0) / 1000;
    if (s >= SIDE * 4 * ROUNDS) { endBreath(); return; }
    var k = Math.floor(s / SIDE), ph = k % 4, f = s / SIDE - k, n = Math.min(SIDE, Math.floor(f * SIDE) + 1);
    /* the phase is announced once when it changes, never the count */
    if (k !== B.k) { B.k = k; reword(bword, PH[ph]); tell((k ? '' : 'Box breathing, 4 rounds. ') + PH[ph]); }
    if (n !== B.n) { B.n = n; reword(bcount, String(n)); }
    if (!RM) ringAt(R0 + (R1 - R0) * (ph === 0 ? ease(f) : ph === 1 ? 1 : ph === 2 ? 1 - ease(f) : 0));
    B.raf = requestAnimationFrame(frame);
  }
  function endBreath() {
    if (!B) return; var b = B, inside = brth.contains(document.activeElement); B = null;
    clearTimeout(b.noteT); clearTimeout(tellT); cancelAnimationFrame(b.raf); brth.setAttribute('aria-hidden', 'true'); studied = 0; due = ''; lastTick = performance.now();
    dip(false); live.textContent = 'Breathing done. Back to your scene.';
    brth.classList.remove('on');
    setTimeout(function () { if (!B) { brth.hidden = true; brth.classList.remove('run', 'note'); } }, 1300);
    if (inside) { var f = b.from; if (f && document.contains(f) && !bar.contains(f) && !(f === up && !up.classList.contains('show'))) f.focus({ preventScroll: true }); else document.activeElement.blur(); }
  }
  document.getElementById('breathe').addEventListener('click', function () { breathe(false); });
  /* tap anywhere on it, or Done, to end early (a tap in its first moment is ignored, so a double tap does not end it) */
  brth.addEventListener('click', function () { if (B && performance.now() - B.at > 400) endBreath(); });
  bdone.addEventListener('click', function (e) { e.stopPropagation(); endBreath(); });
  /* while it shows: Escape ends it, Tab stays on Done, and other keys do not open the drawer or change the scene */
  addEventListener('keydown', function (e) {
    if (!B) return; e.stopImmediatePropagation();
    if (e.key === 'Escape') { e.preventDefault(); endBreath(); return; }
    if (e.key === 'Tab') { e.preventDefault(); bdone.focus({ preventScroll: true }); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target !== bdone) e.preventDefault();
  }, true);

  /* ---------- Breathing break: every 25 minutes of the open room, or at the study timer's break when the timer is on ---------- */
  var brkOn = true, studied = 0, lastTick = performance.now(), due = '', graceUntil = 0, wasBreak = false, EVERY = 25 * 60000, GRACE = 5000;
  try { brkOn = localStorage.getItem('statrn-zen-breathe') !== 'off'; } catch (e) {}
  function brkText() { brkBtn.textContent = 'Breathing break: ' + (brkOn ? 'every 25 min' : 'off'); }
  brkText();
  brkBtn.addEventListener('click', function () {
    brkOn = !brkOn; studied = 0; due = ''; brkText(); try { localStorage.setItem('statrn-zen-breathe', brkOn ? '25' : 'off'); } catch (e) {}
    live.textContent = brkOn ? 'Breathing break every 25 minutes.' : 'Breathing break off.';
  });
  /* turning the study timer on or off starts the count again */
  document.getElementById('timer').addEventListener('click', function () { studied = 0; if (due === 'timer') due = ''; });
  /* counted once a second, only after Begin and only while the page is in view; time away (a hidden tab, a sleeping laptop) does not count */
  setInterval(function () {
    var now = performance.now(), d = now - lastTick, brk = !!(endAt && onBreak); lastTick = now;
    /* with the study timer on, the breath comes at the timer's break instead, so there is never a second pop-up */
    if (brk && !wasBreak && brkOn && started) due = 'timer'; else if (!brk && due === 'timer') due = ''; wasBreak = brk;
    if (!started || !brkOn || B || document.hidden) return;
    if (d >= 5000) graceUntil = Math.max(graceUntil, now + GRACE);
    else if (!endAt && !due) { studied += d; if (studied >= EVERY) due = 'count'; }
    if (!due) return;
    /* never over the open drawer or a text box: wait until the drawer has closed */
    if (open || pickerOpen() || typing()) { graceUntil = Math.max(graceUntil, now + 2000); return; }
    if (now >= graceUntil) breathe(true);
  }, 1000);
  /* coming back to the tab: wait a few seconds before any pop-up */
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { lastTick = performance.now(); graceUntil = lastTick + GRACE; } });
