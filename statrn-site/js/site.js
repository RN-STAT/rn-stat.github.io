/* STAT-RN site behavior. Plain JavaScript, no frameworks. */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scrollTo = function (el) {
    if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  /* ---------- header: hamburger menu and Courses dropdown ---------- */
  var menuBtn = $('[data-menu-toggle]');
  var nav = $('#main-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  $$('[data-dropdown]').forEach(function (dd) {
    var btn = $('[data-dropdown-toggle]', dd);
    var list = $('ul', dd);
    var set = function (open) {
      list.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      set(list.hidden);
    });
    document.addEventListener('click', function (e) {
      if (!dd.contains(e.target)) set(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !list.hidden) { set(false); btn.focus(); }
    });
  });

  /* ---------- home: hero background video ---------- */
  var video = $('[data-hero-video]');
  if (video) {
    try {
      video.muted = true;
      if (reduceMotion) {
        video.removeAttribute('autoplay');
        video.pause();
      } else {
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (e) {}
  }

  /* ---------- waitlist forms (Netlify Forms) ---------- */
  $$('form[data-waitlist]').forEach(function (form) {
    var which = form.getAttribute('data-waitlist');
    var done = $('[data-waitlist-done="' + which + '"]');
    var error = $('[data-waitlist-error]', form);
    var button = $('button[type="submit"]', form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (error) error.hidden = true;
      if (button) button.disabled = true;
      var body = new URLSearchParams(new FormData(form)).toString();
      fetch(form.getAttribute('action') || '/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.hidden = true;
        if (done) { done.hidden = false; done.focus(); }
      }).catch(function () {
        if (error) error.hidden = false;
      }).then(function () {
        if (button) button.disabled = false;
      });
    });
  });

  /* ---------- quizzes (single answer and select all that apply) ---------- */
  var OPT_BASE = 'width: 100%; min-height: 44px; padding: 10px 14px; border-radius: 8px; font: inherit; font-size: 15px; line-height: 1.4; text-align: left; cursor: pointer; color: #0F1B2D; ';
  var LOOK = {
    idle: 'border: 1px solid #C5CCD6; background: #FFFFFF;',
    right: 'border: 2px solid #1F7A4D; background: #EAF6EF; font-weight: 600;',
    wrong: 'border: 2px solid #B3192E; background: #FDECEE;',
    picked: 'border: 2px solid #0F1B2D; background: #EEF1F5; font-weight: 600;'
  };
  var LETTERS = 'ABCDE';

  $$('[data-quiz]').forEach(function (quiz) {
    var cards = $$('[data-q]', quiz);
    var score = $('[data-quiz-score]', quiz);
    var state = cards.map(function () { return { sel: [], answer: null }; });

    function correctOf(card) {
      return card.getAttribute('data-correct').split(',').map(Number);
    }

    function render() {
      var right = 0, done = 0;
      cards.forEach(function (card, qi) {
        var st = state[qi];
        var multi = card.hasAttribute('data-multi');
        var correct = correctOf(card);
        var answered = st.answer !== null;
        var isRight = false;
        if (answered) {
          done += 1;
          isRight = st.answer.length === correct.length && st.answer.every(function (x) { return correct.indexOf(x) >= 0; });
          if (isRight) right += 1;
        }
        var chosenNow = answered ? st.answer : st.sel;
        $$('[data-opt]', card).forEach(function (btn) {
          var i = Number(btn.getAttribute('data-opt'));
          var chosen = chosenNow.indexOf(i) >= 0;
          var isCorrect = correct.indexOf(i) >= 0;
          var look = LOOK.idle;
          if (answered && isCorrect) look = LOOK.right;
          else if (answered && chosen) look = LOOK.wrong;
          else if (!answered && chosen) look = LOOK.picked;
          btn.style.cssText = OPT_BASE + look;
          btn.setAttribute('aria-pressed', String(chosen));
          if (answered) btn.setAttribute('aria-disabled', 'true'); else btn.removeAttribute('aria-disabled');
          btn.textContent = (multi ? (chosen ? '☑ ' : '☐ ') : '') + btn.getAttribute('data-label');
        });
        var check = $('[data-check]', card);
        if (check) check.hidden = answered;
        var result = $('[data-result]', card);
        result.hidden = !answered;
        if (answered) {
          var answerText = correct.map(function (i) { return LETTERS[i]; }).join(', ');
          var verdict = $('[data-verdict]', card);
          verdict.textContent = isRight ? 'Correct.' : (multi ? 'Not quite. The answers are ' : 'Not quite. The answer is ') + answerText + '.';
          verdict.style.color = isRight ? '#1F7A4D' : '#B3192E';
        }
      });
      if (score) score.textContent = done === 0 ? '0 of ' + cards.length + ' answered' : right + ' of ' + done + ' correct';
    }

    cards.forEach(function (card, qi) {
      var multi = card.hasAttribute('data-multi');
      $$('[data-opt]', card).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var st = state[qi];
          if (st.answer !== null) return;
          var i = Number(btn.getAttribute('data-opt'));
          if (multi) {
            st.sel = st.sel.indexOf(i) >= 0 ? st.sel.filter(function (x) { return x !== i; }) : st.sel.concat(i);
          } else {
            st.answer = [i];
          }
          render();
        });
      });
      var check = $('[data-check]', card);
      if (check) {
        check.addEventListener('click', function () {
          var st = state[qi];
          if (st.answer === null && st.sel.length) {
            st.answer = st.sel.slice().sort();
            render();
          }
        });
      }
    });

    var reset = $('[data-quiz-reset]', quiz);
    if (reset) {
      reset.addEventListener('click', function () {
        state.forEach(function (st) { st.sel = []; st.answer = null; });
        render();
      });
    }
  });

  /* ---------- chapter notes: one section at a time ---------- */
  var secNav = $('[data-sec-nav]');
  if (secNav) {
    var names = JSON.parse(secNav.getAttribute('data-sec-names'));
    var tabs = $$('[data-sec-tab]', secNav);
    var panels = $$('[data-sec]');
    var label = $('[data-sec-label]', secNav);
    var prev = $('[data-sec-prev]');
    var next = $('[data-sec-next]');
    var tabRow = $('.sec-tabs', secNav);
    var PILL = 'min-height: 40px; padding: 8px 14px; border-radius: 999px; font: inherit; font-size: 14px; line-height: 1.3; text-align: left; cursor: pointer; ';
    var PILL_ON = PILL + 'border: 1px solid #0F1B2D; background: #0F1B2D; color: #FFFFFF; font-weight: 600';
    var PILL_OFF = PILL + 'border: 1px solid #C5CCD6; background: #FFFFFF; color: #0F1B2D';
    var BTN = 'min-height: 48px; padding: 0 20px; border-radius: 8px; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; ';
    var sec = 0;

    var go = function (k, scroll) {
      sec = Math.max(0, Math.min(k, names.length - 1));
      panels.forEach(function (p) { p.hidden = Number(p.getAttribute('data-sec')) !== sec; });
      tabs.forEach(function (t, i) {
        t.style.cssText = i === sec ? PILL_ON : PILL_OFF;
        t.setAttribute('aria-current', i === sec ? 'step' : 'false');
      });
      label.textContent = 'Section ' + (sec + 1) + ' of ' + names.length;
      prev.disabled = sec === 0;
      prev.textContent = '← ' + (sec > 0 ? names[sec - 1] : 'Previous');
      prev.style.cssText = BTN + (sec === 0 ? 'border: 1px solid #E1E5EB; background: #F7F8FA; color: #8A94A3; cursor: default' : 'border: 1px solid #0F1B2D; background: #FFFFFF; color: #0F1B2D');
      next.textContent = (sec < names.length - 1 ? 'Next: ' + names[sec + 1] : 'Take the quiz') + ' →';
      // keep the active tab visible in the swipeable row on phones
      var active = tabs[sec];
      if (active && tabRow && tabRow.scrollWidth > tabRow.clientWidth) {
        tabRow.scrollLeft = active.offsetLeft - tabRow.offsetLeft - 16;
      }
      if (scroll) {
        try { history.replaceState(null, '', '#section-' + (sec + 1)); } catch (e) {}
        setTimeout(function () { scrollTo(secNav); }, 30);
      }
    };

    tabs.forEach(function (t, i) { t.addEventListener('click', function () { go(i, true); }); });
    prev.addEventListener('click', function () { if (sec > 0) go(sec - 1, true); });
    next.addEventListener('click', function () {
      if (sec < names.length - 1) go(sec + 1, true);
      else scrollTo(document.getElementById('quiz'));
    });

    var m = /^#section-(\d+)$/.exec(location.hash);
    if (m) {
      go(Number(m[1]) - 1, false);
      setTimeout(function () { secNav.scrollIntoView({ block: 'start' }); }, 0);
    } else {
      go(0, false);
    }
  }

  /* ---------- chapter page: slide viewer ---------- */
  $$('[data-slides]').forEach(function (box) {
    var slides = JSON.parse(box.getAttribute('data-slides'));
    var chapter = box.getAttribute('data-chapter');
    var img = $('[data-slide-img]', box);
    var label = $('[data-slide-label]', box);
    var prev = $('[data-slide-prev]', box);
    var next = $('[data-slide-next]', box);
    var NAV = 'min-height: 48px; padding: 0 20px; border-radius: 8px; font: inherit; font-size: 15px; font-weight: 600; ';
    var ON = NAV + 'border: 1px solid #0F1B2D; background: #FFFFFF; color: #0F1B2D; cursor: pointer';
    var OFF = NAV + 'border: 1px solid #E1E5EB; background: #F7F8FA; color: #8A94A3; cursor: default';
    var i = 0;
    var preload = function (k) { if (k >= 0 && k < slides.length) { var im = new Image(); im.src = slides[k]; } };
    var show = function (k) {
      i = Math.max(0, Math.min(k, slides.length - 1));
      img.src = slides[i];
      img.alt = 'Lecture slide ' + (i + 1) + ' of ' + slides.length + ' for ' + chapter;
      label.textContent = 'Slide ' + (i + 1) + ' of ' + slides.length;
      prev.disabled = i === 0;
      next.disabled = i >= slides.length - 1;
      prev.style.cssText = prev.disabled ? OFF : ON;
      next.style.cssText = next.disabled ? OFF : ON;
      preload(i + 1);
    };
    prev.addEventListener('click', function () { show(i - 1); });
    next.addEventListener('click', function () { show(i + 1); });
    // swipe left/right on the slide
    var frame = $('[data-slide-frame]', box);
    var x0 = null;
    frame.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    frame.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
    });
    preload(1);
  });

  /* ---------- chapter page: "All chapters" list on phones ---------- */
  var asideBtn = $('[data-aside-toggle]');
  var aside = $('.ch-aside');
  if (asideBtn && aside) {
    var asideLabel = $('[data-aside-label]', asideBtn);
    var num = asideBtn.getAttribute('data-num');
    asideBtn.addEventListener('click', function () {
      var open = !aside.classList.contains('open');
      aside.classList.toggle('open', open);
      asideBtn.setAttribute('aria-expanded', String(open));
      asideLabel.textContent = (open ? 'Hide chapters' : 'All chapters') + ' · ' + num;
    });
  }

  /* ---------- donate page ---------- */
  var cta = $('#donate-cta');
  if (cta) {
    var amount = 5, monthly = false;
    var AMT = 'min-height: 56px; border-radius: 10px; font: inherit; font-size: 18px; font-weight: 600; cursor: pointer; ';
    var AMT_ON = AMT + 'border: 2px solid #0F1B2D; background: #0F1B2D; color: #FFFFFF';
    var AMT_OFF = AMT + 'border: 1px solid #C5CCD6; background: #FFFFFF; color: #0F1B2D';
    var TAB = 'flex: 1; min-height: 44px; border: 0; border-radius: 8px; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; ';
    var TAB_ON = TAB + 'background: #FFFFFF; color: #0F1B2D; box-shadow: 0 1px 3px rgba(15,27,45,0.15)';
    var TAB_OFF = TAB + 'background: transparent; color: #5B6676';
    var amountBtns = $$('[data-amount]');
    var freqBtns = $$('[data-frequency]');
    var missing = $('[data-donate-missing]');
    var isLink = function (u) { return /^https?:\/\//i.test(u || ''); };
    var linkFor = function () {
      var once = cta.getAttribute('data-payment-link');
      var month = cta.getAttribute('data-monthly-link');
      return monthly && isLink(month) ? month : once;
    };
    var render = function () {
      amountBtns.forEach(function (b) {
        var on = Number(b.getAttribute('data-amount')) === amount;
        b.style.cssText = on ? AMT_ON : AMT_OFF;
        b.setAttribute('aria-pressed', String(on));
      });
      freqBtns.forEach(function (b) {
        var on = (b.getAttribute('data-frequency') === 'monthly') === monthly;
        b.style.cssText = on ? TAB_ON : TAB_OFF;
        b.setAttribute('aria-pressed', String(on));
      });
      cta.textContent = 'Donate $' + amount + (monthly ? ' a month' : '');
      var link = linkFor();
      cta.href = isLink(link) ? link : '#';
    };
    amountBtns.forEach(function (b) { b.addEventListener('click', function () { amount = Number(b.getAttribute('data-amount')); render(); }); });
    freqBtns.forEach(function (b) { b.addEventListener('click', function () { monthly = b.getAttribute('data-frequency') === 'monthly'; render(); }); });
    cta.addEventListener('click', function (e) {
      if (!isLink(linkFor())) { e.preventDefault(); if (missing) missing.hidden = false; }
    });
    render();
  }
})();
