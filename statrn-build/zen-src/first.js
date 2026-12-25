  /* Runs right after the welcome card, before it is shown: picks the first scene, lays its colours behind the welcome card
     while the painting gets ready, and sets the sound buttons and the words for this visit, so nothing pops in or changes later.
     assemble.py fills in the scene names and the sounds. */
  var NAMES = /*NAMES*/[], SOUNDS = /*SOUNDS*/[], root = document.documentElement, get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  /* the average colours of each scene from top to bottom (tools/wash.js prints them). A scene without a line here starts on navy. */
  var WASH = {
    'moonrise meadow': '282d52 363c66 5d5f89 6e698d 393e53 383c52 3c3e58',
    'golden water': 'ad844e b38549 ad7d40 966a33 735126 4c3719 312512',
    'sunset shore': '806970 5c4f57 5e4e52 604e50 5b494d 53454b 493f46',
    'northern lights': '1e2c45 395264 456471 667f86 485d66 395566 425868',
    'fireplace': '494445 4b4647 494445 614c42 6c4834 5c3728 322018',
    '3 a.m. window': '493e30 484745 625d55 675c4c 684b33 332218 1c1512'
  };
  /* first visit, or the saved scene is no longer here: open on one that fits the time of day on the student's own device
     (the 3 a.m. window only from 10 pm to 5 am) */
  var DAY = ['golden water', 'sunset shore'], NIGHT = ['moonrise meadow', 'northern lights', 'fireplace', '3 a.m. window'];
  var name = get('statrn-zen-view'), h = new Date().getHours(), list;
  if (NAMES.indexOf(name) < 0) {
    list = (h >= 5 && h < 20 ? DAY : NIGHT).filter(function (n) { return NAMES.indexOf(n) >= 0 && (n !== '3 a.m. window' || h >= 22 || h < 5); }); if (!list.length) list = NAMES;
    name = list[Math.floor(Math.random() * list.length)];
  }
  root.setAttribute('data-scene', name);
  if (WASH[name]) document.body.style.background = 'linear-gradient(#' + WASH[name].split(' ').join(',#') + ')';
  /* the four main sounds are in the page; a saved sound outside them joins as a fifth */
  var box = document.getElementById('pick1'), b0 = box.firstElementChild, saved = get('statrn-zen-sound') || 'scene';
  SOUNDS.forEach(function (s) {
    if (s[0] !== saved) return; var on = box.querySelector('[data-snd="' + saved + '"]');
    if (!on) { on = b0.cloneNode(true); on.className += ' more'; on.setAttribute('data-snd', s[0]); on.firstChild.setAttribute('data-t', s[1]); on.firstChild.lastChild.data = s[1]; box.appendChild(on); }
    b0.setAttribute('aria-pressed', 'false'); on.setAttribute('aria-pressed', 'true');
  });
  if (window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches) document.getElementById('howgo').textContent = 'Pick one sound, tap Begin, swipe to change the scene.';
  else document.getElementById('tfs').lastChild.textContent = 'Click for sound';
  /* now the card can show, whole and in its own letters (it waits for them half a second at most) */
  function ready() { root.classList.add('ready'); }
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("600 40px 'Space Grotesk'"), document.fonts.load('600 16px Inter')]).then(ready, ready);
  else ready();
  setTimeout(ready, 500);
