  /* Runs in the middle of the page, before anything is shown: picks the first scene, lays its colours behind the welcome card
     while the painting gets ready, and sets the sound buttons and the words for this visit, so nothing pops in or changes later.
     assemble.py fills in the scene names and the sounds. */
  var NAMES = /*NAMES*/[], SOUNDS = /*SOUNDS*/[], root = document.documentElement, get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  /* the average colours of each scene from top to bottom (tools/wash.js prints them). A scene without a line here starts on navy. */
  var WASH = {
  };
  /* first visit, or the saved scene is no longer here: open on one that fits the time of day on the student's own device */
  var DAY = ['golden water', 'sunset shore'], NIGHT = ['moonrise meadow', 'northern lights', 'fireplace'];
  var name = get('statrn-zen-view'), h = new Date().getHours(), list;
  if (NAMES.indexOf(name) < 0) {
    list = (h >= 5 && h < 20 ? DAY : NIGHT).filter(function (n) { return NAMES.indexOf(n) >= 0; }); if (!list.length) list = NAMES;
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
