/* STAT-RN study library: redeem a code (code + email, then a 6-digit email code) or sign in again
   (Face ID or fingerprint, or email). The session is an HttpOnly cookie set by the vcode function; this page only
   keeps a hint (the access end date) so the library knows someone signed in here. */
(function () {
  'use strict';
  var KEY = 'statrn-vpass', ACT = 'statrn-lib-active', FN = '/.netlify/functions/vcode';
  var $ = function (id) { return document.getElementById(id); };
  function day(t) { return new Date(t).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }); }
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  var H = $('r-h'), IN = $('r-intro'), F = $('r-form'), C = $('r-code'), CB = $('r-codebox'), E = $('r-email'), EB = $('r-emailbox'), O = $('r-otp'), OB = $('r-otpbox'), SENT = $('r-sent'),
    B = $('r-btn'), M = $('r-msg'), HV = $('r-have'), MODE = $('r-mode'), OL = $('r-otplinks'), RS = $('r-resend'), BK = $('r-back'), PKW = $('r-pkwrap'), PKB = $('r-pk'), PKT = $('r-pkt');
  var q = new URLSearchParams(location.search), mode = q.get('signin') ? 'signin' : 'redeem', step = 'ask', sentTo = '', wait = 0, timer = null;
  var pkOk = false, pkOpts = null;

  /* Already signed in here (and active in the last 30 minutes)? Offer the library. */
  var hint = get(KEY), act = Number(get(ACT)) || 0;
  if (hint && hint.expiresAt > Date.now() && Date.now() - act < 30 * 60 * 1000 && !q.get('out') && !q.get('idle')) {
    var a = document.createElement('a'); a.href = '../library/'; a.textContent = 'Open your study library';
    var b = document.createElement('b'); b.textContent = day(hint.expiresAt);
    HV.append('You’re signed in on this device until ', b, '. ', a); HV.hidden = false;
  }
  if (q.get('code')) C.value = q.get('code');

  function say(text, ok) { M.textContent = text || ''; M.classList.toggle('is-ok', !!ok); }
  function steps() {
    var cur = step === 'ask' ? 0 : 1;
    ['r-s1', 'r-s2', 'r-s3'].forEach(function (id, i) {
      var li = $(id); li.classList.toggle('is-done', i < cur);
      if (i === cur) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    $('r-s1').textContent = mode === 'redeem' ? 'Your code' : 'Sign in';
  }
  function draw(focus) {
    var ask = step === 'ask';
    H.textContent = ask ? (mode === 'redeem' ? 'Redeem your library code' : 'Welcome back') : 'Check your email';
    IN.textContent = !ask ? 'Enter the 6-digit code we emailed you. It works once and expires in 10 minutes.'
      : mode === 'redeem' ? 'Enter the code from your order and your email. We’ll email you a 6-digit code to confirm it’s you. Your code opens topic videos and practice questions for 6 months.'
      : pkOk ? 'Sign in with ' + PK.name() + ' if you turned it on, or use the email you redeemed your code with.'
      : 'Enter the email you redeemed your code with. We’ll email you a 6-digit code to sign in on this device.';
    CB.hidden = !(ask && mode === 'redeem'); EB.hidden = !ask; OB.hidden = ask; OL.hidden = ask;
    PKW.hidden = !(pkOk && ask && mode === 'signin'); if (!PKW.hidden) pkOpts.warm();
    MODE.parentNode.hidden = !ask; MODE.textContent = mode === 'redeem' ? 'Returning student? Sign in' : 'Have a new code? Redeem it';
    B.textContent = ask ? 'Email me a code' : 'Open my library';
    steps();
    if (focus) (ask ? (mode === 'redeem' && !C.value ? C : E) : O).focus();
  }
  function cool(sec) {
    wait = sec; clearInterval(timer);
    var t = function () { RS.disabled = wait > 0; RS.textContent = wait > 0 ? 'Send a new code (' + wait + ' s)' : 'Send a new code'; wait--; if (wait < 0) clearInterval(timer); };
    t(); timer = setInterval(t, 1000);
  }
  function post(body) {
    return fetch(FN, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { s: r.status, d: d }; }); });
  }
  function busy(on, text) { B.disabled = on; if (on) B.textContent = text; else draw(false); }
  /* Signed in: the cookie is set; keep the hint and the activity time, then open the library. */
  function enter(d) {
    try { localStorage.setItem(KEY, JSON.stringify({ expiresAt: d.expiresAt })); localStorage.setItem(ACT, String(Date.now())); } catch (e) {}
    $('r-s3').setAttribute('aria-current', 'step'); location.href = '../library/';
  }
  function send() {
    say('');
    var code = C.value.trim(), email = E.value.trim();
    if (mode === 'redeem' && !code) { say('Enter your library code.'); return C.focus(); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say('Enter a valid email address.'); return E.focus(); }
    busy(true, 'Sending…');
    post(mode === 'redeem' ? { action: 'start', code: code, email: email } : { action: 'signin', email: email }).then(function (x) {
      busy(false);
      if (x.s === 200 && x.d.sent) {
        sentTo = email; step = 'otp'; O.value = '';
        SENT.textContent = (mode === 'redeem' ? 'We sent a 6-digit code to ' + x.d.to + '.' : 'If ' + x.d.to + ' has a study library, we sent it a 6-digit code.') +
          (x.d.testCode ? ' Test inbox: the code is ' + x.d.testCode + '.' : '') + ' Check your spam folder if you don’t see it.';
        draw(true); cool(60); return;
      }
      if (x.d && x.d.used && mode === 'redeem') { mode = 'signin'; draw(true); say(x.d.error); return; }
      say((x.d && x.d.error) || 'Something went wrong. Try again.');
    }).catch(function () { busy(false); say('Check your connection and try again.'); });
  }
  function verify() {
    if (B.disabled) return;
    say('');
    var otp = O.value.replace(/\D/g, '');
    if (otp.length !== 6) { say('Enter the 6-digit code from the email.'); return O.focus(); }
    busy(true, 'Checking…');
    post({ action: 'verify', email: sentTo, otp: otp }).then(function (x) {
      if (x.s === 200 && x.d.ok) { B.textContent = 'Opening…'; return enter(x.d); }
      busy(false);
      say((x.d && x.d.error ? x.d.error : 'Something went wrong. Try again.') + (x.d && x.d.expired && x.d.expiresAt ? ' It ended on ' + day(x.d.expiresAt) + '.' : ''));
      O.focus(); O.select();
    }).catch(function () { busy(false); say('Check your connection and try again.'); });
  }

  /* Face ID or fingerprint, for students who turned it on in their library. */
  PK.available().then(function (ok) {
    if (!ok) return;
    pkOk = true; PKT.textContent = 'Sign in with ' + PK.name();
    pkOpts = PK.prefetch(function () { return post({ action: 'pk-options' }).then(function (x) { if (x.s !== 200) throw x; return x.d; }); });
    draw(false);
  });
  PKB.addEventListener('click', function () {
    say('');
    function fail(text) { PKB.disabled = false; PKT.textContent = 'Sign in with ' + PK.name(); pkOpts.warm(); say(text); }
    function go(o) {
      PKB.disabled = true;
      PK.get(o).then(function (resp) { PKT.textContent = 'Checking…'; return post({ action: 'pk-verify', response: resp }); }).then(function (x) {
        if (x.s === 200 && x.d.ok) { PKT.textContent = 'Opening…'; return enter(x.d); }
        fail((x.d && x.d.error) || 'Something went wrong. Try again.');
      }).catch(function (e) { fail(PK.canceled(e) ? PK.name() + ' sign-in was canceled, or it isn’t on for this device yet. Use your email instead.' : 'Check your connection and try again.'); });
    }
    if (pkOpts.ready()) go(pkOpts.take()); else pkOpts.wait().then(function () { go(pkOpts.take()); }, function () { fail('Check your connection and try again.'); });
  });

  F.addEventListener('submit', function (e) { e.preventDefault(); if (step === 'ask') send(); else verify(); });
  F.addEventListener('input', function () { if (M.classList.contains('is-ok')) say(''); }, true);
  O.addEventListener('input', function () { O.value = O.value.replace(/\D/g, '').slice(0, 6); if (O.value.length === 6) verify(); });
  MODE.addEventListener('click', function () { mode = mode === 'redeem' ? 'signin' : 'redeem'; say(''); draw(true); });
  RS.addEventListener('click', function () { step = 'ask'; send(); });
  BK.addEventListener('click', function () { step = 'ask'; say(''); clearInterval(timer); draw(true); });
  if (q.get('idle')) say('For your security, you were signed out after 30 minutes without activity. Your progress is still saved on this device. Sign in again.', true);
  else if (q.get('out')) say('You’re signed out on this device.', true);
  draw(false);
})();
