/* Netlify Forms: send the waitlist and feedback forms without leaving the page,
   then show the design's own thank-you message.
   Email sign-up forms ("Join free" / "Get the pack" and the shop waitlist) get a free email check first: spaces trimmed, domain lowercased,
   clearly broken addresses caught, common domain typos offered as a one-tap fix, throwaway inboxes
   refused, and the domain (never the full address) asked whether it can receive email. That last
   check fails open: if it errors, is slow or is unreachable, the form still sends. */
(function () {
  'use strict';

  /* Popular inboxes: typos of these get a "did you mean" suggestion. */
  var POPULAR = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com', 'live.com', 'msn.com', 'protonmail.com', 'proton.me'];
  /* Real mail domains that sit close to a popular one: never "fix" these. */
  var REAL = ('mail.com email.com ymail.com rocketmail.com me.com mac.com aim.com gmx.com gmx.net gmx.us cloud.com googlemail.com ' +
    'hotmail.co.uk hotmail.ca hotmail.fr hotmail.de hotmail.it hotmail.es hotmail.ch hotmail.no hotmail.cl hotmail.com.br hotmail.com.mx hotmail.com.au ' +
    'live.ca live.cl live.cn live.no live.co.uk live.fr live.de live.it live.nl live.com.au live.com.mx ' +
    'outlook.cl outlook.cz outlook.co.uk outlook.fr outlook.de outlook.it outlook.es outlook.jp outlook.com.br outlook.com.au outlook.co.nz ' +
    'yahoo.ca yahoo.cn yahoo.no yahoo.co.uk yahoo.fr yahoo.de yahoo.it yahoo.es yahoo.in yahoo.co.in yahoo.com.au yahoo.com.br yahoo.com.mx yahoo.co.jp yahoo.com.ph ' +
    'aol.co.uk aol.de aol.fr msn.cn icloud.com.cn protonmail.ch proton.ch pm.me wahoo.com').split(' ');
  /* Misspellings of the last part ("com") that are not real email endings. */
  var TLD_TYPO = ('co con cmo ocm cm om comm coom cpm vom xom c0m cim col conm ccom cok cpom copm coml comn clm ckm cmm cxom cvom cdom ' +
    'mee em mw ne').split(' ');
  /* Well-known throwaway inbox domains (inboxes anyone can read that vanish within hours).
     Forwarding services that deliver to a real inbox (Hide My Email, Firefox Relay, SimpleLogin, addy.io, DuckDuckGo, Burner Mail) are not on this list. */
  var THROWAWAY = ('mailinator.com mailinator.net mailinator.org mailinator2.com mailinater.com mailin8r.com notmailinator.com binkmail.com bobmail.info chammy.info ' +
    'devnullmail.com letthemeatspam.com reallymymail.com reconmail.com safetymail.info sendspamhere.com sogetthis.com spamherelots.com spamhereplease.com ' +
    'streetwisemail.com suremail.info thisisnotmyrealemail.com tradermail.info veryrealemail.com zippymail.info ' +
    '10minutemail.com 10minutemail.net 10minutemail.co.uk 10minutemail.de 10minemail.com 20minutemail.com 10mail.org minuteinbox.com ' +
    'guerrillamail.com guerrillamail.net guerrillamail.org guerrillamail.biz guerrillamail.de guerrillamail.info guerrillamailblock.com grr.la sharklasers.com pokemail.net spam4.me ' +
    'yopmail.com yopmail.net yopmail.fr cool.fr.nf jetable.fr.nf courriel.fr.nf moncourrier.fr.nf monemail.fr.nf monmail.fr.nf nospam.ze.tc nomail.xl.cx mega.zik.dj speed.1s.fr ' +
    'jetable.org jetable.com jetable.net ' +
    'trashmail.com trashmail.net trashmail.de trashmail.me trashmail.io trashmail.at trashmail.ws trashmail.org trash-mail.com trashmailer.com mytrashmail.com mailmetrash.com trash2009.com ' +
    'wegwerfmail.de wegwerfmail.net wegwerfmail.org einrot.com kurzepost.de ' +
    'getnada.com nada.email temp-mail.org temp-mail.io tempmail.com tempmail.net tempmailo.com tempmail.dev tempmail.plus tempmailaddress.com tempail.com tempr.email ' +
    'tempinbox.com temp-inbox.com tmpmail.org tmpmail.net tmails.net tempemail.net tempomail.fr temporaryemail.net temporaryinbox.com mail-temp.com mailtemp.info mytemp.email ' +
    'emltmp.com tmpeml.com tmpbox.net ' +
    'dispostable.com discard.email discardmail.com discardmail.de throwawaymail.com throwam.com maildrop.cc mailnesia.com mailcatch.com mintemail.com mohmal.com ' +
    'emailondeck.com fakeinbox.com fakemail.net fakemailgenerator.com emailfake.com email-fake.com generator.email getairmail.com mailpoof.com inboxkitten.com ' +
    'armyspy.com cuvox.de dayrep.com fleckens.hu gustr.com jourrapide.com rhyta.com superrito.com teleworm.us ' +
    'spambox.us spambog.com spamfree24.org mailforspam.com incognitomail.org incognitomail.com anonbox.net anonymbox.com deadaddress.com ' +
    'dodgit.com dontreg.com harakirimail.com instant-mail.de kasmail.com mailhazard.com mailimate.com mt2015.com mvrht.com no-spam.ws ' +
    'nowmymail.com oneoffemail.com onewaymail.com pookmail.com quickinbox.com rcpt.at rmqkr.net spamavert.com spamcero.com spamday.com ' +
     'spaml.com spamspot.com spamthis.co.uk trbvm.com wh4f.org willselfdestruct.com xents.com zetmail.com mailsac.com inboxbear.com moakt.com moakt.cc ' +
    'disbox.net 1secmail.com 1secmail.org 1secmail.net wwjmp.com esiix.com xojxe.com yoggm.com dropmail.me mailscrap.com mailzilla.com filzmail.com').split(' ');

  /* Sample and keyboard-mash domains people type when they don't want to give an email. example.* is reserved and can never
     receive mail; the others are real websites, but no student's inbox lives there. */
  var PLACEHOLDER = 'example.com example.net example.org test.com fake.com fakeemail.com asdf.com asdfasdf.com qwerty.com noemail.com'.split(' ');

  var ENDPOINT = '/.netlify/functions/emailcheck?domain=';
  var TIMEOUT = 3000;
  var mxCache = {};
  var has = function (list, v) { return list.indexOf(v) >= 0; };
  /* The forms that get the email check: the free sign-up and the shop waitlist. */
  var CHECKED = ['waitlist', 'shop-waitlist'];
  var checked = function (form) { return !!form && has(CHECKED, form.getAttribute('name')); };

  /* Edit distance where swapping two neighbouring letters counts as one change. */
  function dist(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) { d[0][j] = j; }
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        var c = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }
  var tldOf = function (d) { return d.slice(d.lastIndexOf('.') + 1); };
  var nameOf = function (d) { return d.slice(0, d.lastIndexOf('.')); };
  /* School, college, government and military addresses are never "fixed". */
  var SCHOOL = /(^|\.)(edu|gov|mil)(\.[a-z]{2})?$|\.(ac|edu|sch|k12)\.[a-z]{2,3}$|\.k12\.[a-z]{2}\.us$/;

  /* A close popular domain, or null. Short names (aol, msn, live) only match a swapped or
     doubled letter, so real look-alike work domains (aon.com, msc.com) are left alone. */
  function suggest(dom) {
    if (!dom || has(POPULAR, dom) || has(REAL, dom) || SCHOOL.test(dom)) return null;
    var tries = [dom];
    if (dom.indexOf('.') < 0) tries = [dom.length > 3 && /com$/.test(dom) ? dom.slice(0, -3) + '.com' : dom + '.com'];
    if (/\.{2,}/.test(dom)) tries.push(dom.replace(/\.{2,}/g, '.'));
    var best = null, bestD = 3;
    tries.forEach(function (d) {
      if (has(POPULAR, d)) { if (bestD > 0) { best = d; bestD = 0; } return; }
      if (d.indexOf('.') < 0 || has(REAL, d)) return;
      var tld = tldOf(d), name = nameOf(d);
      POPULAR.forEach(function (p) {
        var pt = tldOf(p), pn = nameOf(p);
        if (tld !== pt && !has(TLD_TYPO, tld)) return;   // a different real ending (hotmail.no) is not a typo
        var n = dist(d, p);
        if (n < 1 || n > 2) return;
        if (pn.length <= 4 && name !== pn && !(name.length === pn.length && dist(name, pn) === 1 && name.split('').sort().join('') === pn.split('').sort().join('')) && !(name.length === pn.length + 1 && dist(name, pn) === 1 && /(.)\1/.test(name))) return;
        if (n < bestD) { best = p; bestD = n; }
      });
    });
    return best;
  }

  function throwaway(dom) {
    for (var i = 0; i < THROWAWAY.length; i++) {
      var t = THROWAWAY[i];
      if (dom === t || dom.slice(-t.length - 1) === '.' + t) return true;
    }
    return false;
  }

  /* Trim spaces, lowercase the domain, and turn an international domain into its ASCII form. */
  function normalize(v) {
    v = String(v || '').replace(/^\s+|\s+$/g, '');
    var at = v.lastIndexOf('@');
    if (at < 0) return { value: v, local: v, dom: '' };
    var local = v.slice(0, at).replace(/\s+$/, ''), dom = v.slice(at + 1).replace(/^\s+/, '').toLowerCase().replace(/\.+$/, '');
    var ascii = dom;
    if (/[^\x00-\x7f]/.test(dom)) { try { ascii = new URL('http://' + dom + '/').hostname; } catch (e) { ascii = dom; } }
    return { value: local + '@' + dom, local: local, dom: ascii };
  }

  var LOCAL = /^[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*$/;
  var LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
  function wellFormed(e) {
    if (!e.local || !e.dom || e.local.length > 64 || e.value.length > 254 || e.dom.length > 253) return false;
    if (!LOCAL.test(e.local)) return false;
    var parts = e.dom.split('.');
    if (parts.length < 2) return false;
    for (var i = 0; i < parts.length; i++) if (!LABEL.test(parts[i])) return false;
    return /^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/.test(parts[parts.length - 1]);
  }

  /* true unless the check answers a definite "this domain cannot receive email". */
  function canReceive(dom) {
    if (has(POPULAR, dom) || has(REAL, dom)) return Promise.resolve(true);
    if (dom in mxCache) return Promise.resolve(mxCache[dom]);
    var ctl = typeof AbortController === 'function' ? new AbortController() : null, timer;
    var ask = fetch(ENDPOINT + encodeURIComponent(dom), { headers: { Accept: 'application/json' }, credentials: 'omit', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || typeof j.ok !== 'boolean') return true;
        if (j.sure !== false) mxCache[dom] = j.ok;
        return j.ok;
      })
      .catch(function () { return true; });
    var late = new Promise(function (res) { timer = setTimeout(function () { if (ctl) ctl.abort(); res(true); }, TIMEOUT); });
    return Promise.race([ask, late]).then(function (v) { clearTimeout(timer); return v !== false; });
  }

  /* Messages: next to the field, announced by screen readers, readable on light and dark sections. */
  var BOX = 'flex: 1 1 100%; box-sizing: border-box; margin: 0; padding: 10px 14px; border-left: 4px solid #C8102E; border-radius: 6px; background: #FFF4F5; color: #0F1B2D; font-size: 15px; line-height: 1.45; font-weight: 500; text-align: left; overflow-wrap: anywhere';
  var LINK = 'display: inline; margin: 0; padding: 4px 2px; border: 0; background: none; color: #C8102E; font: inherit; font-weight: 700; text-decoration: underline; text-underline-offset: 2px; cursor: pointer; overflow-wrap: anywhere; text-align: left';
  var uid = 0;
  function clearNote(form) {
    var old = form.querySelector('.nf-check');
    if (old) old.remove();
    var input = form.querySelector('input[name="email"]');
    if (input) {
      input.removeAttribute('aria-invalid');
      var ids = (input.getAttribute('aria-describedby') || '').split(' ').filter(function (x) { return x && x.indexOf('nf-check-') !== 0; }).join(' ');
      if (ids) input.setAttribute('aria-describedby', ids); else input.removeAttribute('aria-describedby');
    }
  }
  function note(form, input, parts, invalid) {
    clearNote(form);
    var box = document.createElement('div');
    box.className = 'nf-check';
    box.id = 'nf-check-' + (++uid);
    box.setAttribute('role', 'alert');
    box.setAttribute('style', BOX);
    parts.forEach(function (p) { box.appendChild(typeof p === 'string' ? document.createTextNode(p) : p); });
    form.appendChild(box);
    if (invalid) input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', ((input.getAttribute('aria-describedby') || '') + ' ' + box.id).trim());
    return box;
  }

  function send(form, btn) {
    var err = form.querySelector('.nf-error');
    if (err) err.remove();
    btn.disabled = true;
    fetch(form.getAttribute('action') || '/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      if (form.getAttribute('name') === 'waitlist') { window.location.href = new URL(form.getAttribute('action'), window.location.href).href; return; }
      btn.disabled = false;
      var done = btn.__dcOn && btn.__dcOn.click;
      if (done) done({ target: btn, currentTarget: btn, preventDefault: function () {}, stopPropagation: function () {} });
    }).catch(function () {
      btn.disabled = false;
      var p = document.createElement('p');
      p.className = 'nf-error';
      p.setAttribute('role', 'alert');
      p.textContent = "That didn't go through. Check your connection and try again.";
      form.appendChild(p);
    });
  }

  function checkThenSend(form, btn) {
    var input = form.querySelector('input[name="email"]');
    if (!input) return send(form, btn);
    var e = normalize(input.value);
    if (e.value !== input.value) input.value = e.value;
    if (form.reportValidity && !form.reportValidity()) return;
    clearNote(form);
    var label = (btn.textContent || '').replace(/\s+/g, ' ').trim() || 'the button';
    var fix = suggest(e.dom);
    if (fix && form.__nfKept !== e.value) {
      var better = e.local + '@' + fix;
      var use = document.createElement('button');
      use.type = 'button';
      use.className = 'nf-fix';
      use.setAttribute('style', LINK);
      use.setAttribute('aria-label', 'Use ' + better);
      use.textContent = better;
      use.addEventListener('click', function () {
        input.value = better;
        clearNote(form);
        form.__nfKept = null;
        btn.focus();
      });
      form.__nfKept = e.value;   // pressing the button again with the same address sends it as typed
      note(form, input, ['Check your email: did you mean ', use, '? If yours is right, press ' + label + ' again.'], false);
      input.focus();
      return;
    }
    if (!wellFormed(e)) {
      note(form, input, ['Check your email: it should look like name@example.com.'], true);
      input.focus();
      return;
    }
    if (has(PLACEHOLDER, e.dom)) {
      note(form, input, ['That looks like a sample address. Please use your own email.'], true);
      input.focus();
      return;
    }
    if (throwaway(e.dom)) {
      note(form, input, ['That looks like a temporary inbox that deletes itself. Please use an email you check.'], true);
      input.focus();
      return;
    }
    btn.disabled = true;
    form.setAttribute('aria-busy', 'true');
    canReceive(e.dom).then(function (ok) {
      form.removeAttribute('aria-busy');
      btn.disabled = false;
      if (!ok) {
        note(form, input, ["We couldn't find that email domain. Check the spelling after the @."], true);
        input.focus();
        return;
      }
      send(form, btn);
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-nf-submit]') : null;
    if (!btn) return;
    var form = btn.closest('form');
    if (!form) return;
    e.preventDefault();
    e.stopPropagation();
    if (checked(form)) return checkThenSend(form, btn);
    if (form.reportValidity && !form.reportValidity()) return;
    send(form, btn);
  }, true);

  /* Checked forms: Enter in the email field works like the button, and editing clears the message. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.isComposing) return;
    var t = e.target;
    if (!t || t.name !== 'email' || !checked(t.form)) return;
    var btn = t.form.querySelector('[data-nf-submit]');
    if (!btn || btn.disabled) return;
    e.preventDefault();
    btn.click();
  });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t && t.name === 'email' && checked(t.form) && t.form.querySelector('.nf-check')) clearNote(t.form);
  });
})();
