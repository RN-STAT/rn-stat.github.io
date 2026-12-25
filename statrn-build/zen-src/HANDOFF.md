# Zen Room: where things stand

Rules: `statrn-build/ZEN-BRIEF.md` (the owner's quotes outrank everything).
Branch: `claude/eager-bell-es4nqr`, in the main chat. The owner deleted the old Zen chat, so the Zen Room is now worked on only in the main chat, on this branch. `claude/zen-room-finish` (draft pull request #2) is the old branch: it was merged into `claude/eager-bell-es4nqr` at its last commit `2dde573`. Do not push to it.

**Live today: the page of commit `8ce5b78` (md5 `3970ca508729c5e577f0be9e3f0dd5f8`), with five scenes. The six-scene round below (3 a.m. window, automatic breathing break, faster opening, repaired rain and fire recordings, new home clips) is built and tested on this branch but is NOT live. Do not deploy, and do not run `statrn-build/tools/zen-deploy.js` with `go`, unless the owner says "deploy".**

The six scenes, in page order: moonrise meadow, sunset shore, northern lights, 3 a.m. window, golden water, fireplace. They are our own original scenes from student life, drawn in code without reference pictures. Seven older scenes were removed; they are only in the git history.

## How the page is built

`statrn-site/zen/index.html` is generated. Never edit it by hand. Edit the files here, then run:

    python3 statrn-build/zen-src/assemble.py

It takes the page saved in commit `9d95b4a` and replaces the scenes, sound, controls and styles with the files here, so it needs that commit in the clone.

| File | What it holds |
|---|---|
| `scenes/*.js` | One painted scene each. Order is in `assemble.py` and must match `SCENES` in `painter.js` (checked when it runs). |
| `painter.js` | Runs the scenes in two workers, smooth scene changes, swipe and scroll. |
| `audio.js` | Every sound, instrument, scene mix and playlist track, and the real recordings laid over them (`REAL`, `TAPE_LV`). `T` holds loudness trims. |
| `ui.js`, `bar.html`, `*.css` | Drawer, arrow, lists, keyboard, timer, full screen. |
| `first.js` | Runs before the welcome card is shown: first scene, its colours, sound buttons and wording for the visit. |
| `breathe.js`, `breathe.css` | Breathing guide (box breathing over the live scene) and the breathing break every 25 minutes. Overlay markup is at the end of `bar.html`. |

Tools (Node with Playwright, Python with numpy). Start `node tools/srv.js` first; it serves the site at http://localhost:8123.

| Tool | Use |
|---|---|
| `tools/scene.js` | Draw one scene at chosen sizes and times. |
| `tools/pics.js` | Photograph all scenes (make a `snap` folder first). |
| `tools/sw.js work 200` | Fast scene switching: blanks, slow frames, leftover sounds. `HTML=<file>` runs another copy of the page (the live one) under the same conditions. |
| `tools/rec.js`, `tools/ana.py` | Record sounds without speakers and measure them. `rec.js` plays the real recordings too, and can play a small script (`x:` jobs) to record a sound change. |
| `tools/levels.py`, `tools/levels.py fix` | Measure the loudness of every sound, scene and track as it leaves the page; `fix` re-balances the code sounds (`T`) and the recordings (`TAPE_LV`) in `audio.js` and rebuilds. Run it after changing a sound or a file in `zen/snd/`. |
| `tools/film.js` | Film the 90 second tour, frames and sound. |
| `tools/todo.js [pics]` | Tests the owner's to-do list, the welcome screen and the breathing guide (below; 164 checks). With `pics`, saves phone and computer pictures to `preview/zen-todo/` and `preview/zen-breathe/` (not committed). |
| `tools/adv.js` | The independent checker's hard tests of the same round: rapid taps, chips then Begin, Begin with no tap, own Spotify and STAT-RN mix back and forth, odd links, reduced motion, the old features, focus rings, direct-visit errors. |
| `tools/clips.js`, `tools/cliploop.py`, `tools/clipenc.sh`, `tools/motion.py` | The home page Zen clips (`statrn-site/files/zen/`). `clips.js` films one scene from the real page on a virtual clock with the UI hidden by injected CSS (phone window: `node clips.js "<scene>" <dir> 400 400 2 3 6 60`; computer card: `PNG=1 node clips.js "<scene>" <dir> 1280 720 1 3 5.6 60`; film at 60 and keep every other frame for 30 fps: some scenes redraw every 4 or 5 frames, so filming at 30 halves their real rate and the waves step), `cliploop.py` makes a seamless loop with cross-fades (window: 320 square, 5 s, 1 s fade; card: 1280x720, 4 s per scene, 1.5 s fades: northern lights, 3 a.m. window, golden water, fireplace), `clipenc.sh` writes WebM, MP4 and the still, `motion.py` measures how much moves. |
| `tools/homeclips-test.js` | Tests those clips on the home page (serve `statrn-site` on port 8124, e.g. `npx http-server -p 8124 -c-1`): card and window play, the window steps through its six scenes, only the card's button changes under the mouse, a tap opens the Zen Room on the same scene (`statrn-zen-view`), reduced motion keeps the still. Saves pictures and short recordings to `preview/home-clips/`. |

## Done

(The older entries below speak of 12 scenes. That was the list then; there are six now.)

- New sounds, Previous button, drawer that hides after 10 seconds behind an arrow, side-scrolling lists.
- Test round 1, look: every must-fix and should-fix item fixed.
- Test round 1 (look, controls, sound, motion): fixed.
- Test round 2 (look, controls, sound, motion): every must-fix item fixed. The changed parts were re-checked.
- 200 scene changes: no blank or dim frames.
- Owner's to-do list (all in `tools/todo.js`, 71 checks then, 113 now; `tools/sw.js work 200` healthy):
  1. iPhone silent switch: each tap that starts Zen sound sets `navigator.audioSession.type = 'playback'` (Safari 16.4+) before the AudioContext is made or resumed, or on older iPhones plays a silent looping `<audio>` (made in code) in the same tap. Back to `'auto'` (and the silent audio paused) when Zen sound is off: Silence, or the mix paused.
  2. Your own music, in the Playlist sheet: paste a Spotify playlist, album or track link (open.spotify.com, intl- paths, embed links, spotify: URIs; `?si=` and other params are stripped). Saved in localStorage (`statrn-zen-spotify`, `statrn-zen-own`). Spotify's embed player loads only after a tap, plus "Play in Spotify app" (the https link) and "Use STAT-RN mix". Picking own music stops the STAT-RN mix and turns musical Zen sounds into "Nature only". In Spotify mode the audio session is `'ambient'` and the silent-audio trick is never used. No Web Playback SDK.
  3. Music buttons: "⏮ Track", "▶ Play" / "⏸ Pause", "Track ⏭", squarer than the scene buttons, with aria labels "Previous track", "Play music" / "Pause music", "Next track"; the symbols are aria-hidden.
  4. Track cards: a grid, two across on phones and three on computers, so nothing runs off the edge (checked at 375 and 390 wide).
  5. "Transition was aborted ... ViewTransition opt-in disabled": the Zen page now opts in to the site's page fade in its own styles, not only through `site.css` (reproduced by removing the opt-in, gone with it).
  6. "Back to STAT-RN" and "Leave": when `window.name === 'statrn-zen'` they call `window.close()`, and go to `/` if the tab is still open after 200 ms. Otherwise the plain link.
  7. Sound on arrival: the first tap anywhere on the welcome screen starts the chosen sound at half volume with a 3 s fade-in (Begin brings it to full volume). A sound chip plays its sound at once. "Tap anywhere to hear it" ("Click" on computers) sits under the title and fades when the sound starts.
  - Independent check (second pass): every item re-tested from the code; `tools/todo.js` (71 checks) and `tools/adv.js` pass, `tools/sw.js work 200` healthy (worst frame 17 ms, no blank or dim frames, sound parts 3 to 4). One change: a short `spotify.link/...` link now gets its own message (open it, then Share, Copy link) instead of "That is not a Spotify link".

- Welcome screen, owner's 5 approved changes (`welcome.css`, markup in `assemble.py`, chips in `audio.js`, wording in `ui.js`): one line "Pick a sound, tap Begin, swipe to change the scene." ("click ... scroll" on computers); the four main sounds as a 2 x 2 grid on phones and one row on computers (a saved sound outside the four shows as a fifth, full-width chip; the full list, Silence included, is in the drawer); the Do Not Disturb tip small, soft gray, one line; the veil no longer blurs the scene, which moves behind a light gradient, with the words on a frosted panel (every welcome text is 4.7:1 or better against the lightest 1% of the background on all 12 scenes at 390x844, 375x667 and 1280x800); "Back to STAT-RN" a small link at the top left (same close-tab behaviour); the controls sentence removed; "No ads, no sign-up." kept as a tiny line. `tools/todo.js` then had 110 checks (section 8 tests these changes); the two Silence checks use the drawer's sound list. Pictures: `preview/zen-welcome/` (not committed).
  - Independent check: every change re-tested from the code and in the browser; contrast re-measured separately on all 12 scenes at the 3 sizes (lowest 4.74:1, the tip on White house at 375; all AA); focus order Back, the four sounds, Begin; assemble output equals the committed page. Two fixes: phones on their side (667x375, 844x390) scrolled after the change (69 px at 667x375; 0 before), now the sounds sit in one row with a smaller title and it fits; a computer in a narrow window wrapped the "click ... scroll" line onto two lines, now it stays on one. `tools/todo.js` now has 113 checks.

- Breathing guide and breathing break (owner approved: "it should automatically pop up every 25 min to remind them to breathe and go back to its session scene after your recommended time"). Code in `breathe.js` and `breathe.css`, markup at the end of `bar.html`, the sound dip through `duck` in `audio.js`.
  - A. "Breathe" button in the drawer. A quiet layer over the moving scene (dimmed a little), a frosted panel with a thin plain ring (no glow, no filled orb) that grows 4 s ("Breathe in"), holds 4 s ("Hold"), shrinks 4 s ("Breathe out"), holds 4 s ("Hold"), with a count 1 to 4 and the line "Box breathing: 4 in, 4 hold, 4 out, 4 hold". Four rounds (64 s), then it fades out and the scene is as it was. A tap anywhere on it, the 44px "Done" button or Escape ends it early. The phase is announced once per change in the page's polite live region; the layer is a dialog labelled "Breathing guide"; Tab stays on Done; other keys do not open the drawer or change the scene while it shows. Reduced motion: the ring stays still, the words and count change with a slow fade.
  - B. Breathing break: counted once a second only after Begin and only while the page is in view (a hidden tab or a sleeping laptop does not count). At 25 minutes a small notice "Time for a 1-minute breath" for 3 s, then the same guide, then back to the scene and the count starts again. The Zen sound dips to 70% (time constant 1 s) and comes back (1.5 s); a Spotify player cannot be lowered from the page. With the study timer on, the breath comes at the timer's break instead and no separate count runs. Always on from Begin, with no on/off switch (owner); an "off" saved by the old switch is cleared and ignored. Never on the welcome screen; it waits while the drawer is open or a text box (or the Spotify player) has focus, then 2 s after the drawer closes, but at most until the drawer has been left untouched for 2 minutes; after returning to the tab it waits 5 s.
  - Independent check: every point re-tested from the code and in the browser with a separate script (real-time timing: phases every 4.00 s, ring grows and shrinks over 4 s, ends at 64 s on the same scene, volume back within 0.2%; fake clock: 25:00 exactly, nothing on the welcome screen, waits for the open drawer (mouse resting) and the Spotify box, 2 s after the drawer closes, hidden tab paused, 5 s wait on return, a 10-minute sleep not counted, timer on gives exactly one breath per timer break, setting off saved; 5 fast taps and a double-click give one guide; keys do not change the scene). Contrast: even over a pure white scene the dim layer and panel keep the softest text (#C3CFDD) at 4.68:1. Two fixes: after the 25-minute notice, Done now takes the focus when the guide starts (it was hidden during the notice, so the focus stayed outside the dialog); the guide's announcements now go to a polite live region inside the dialog (`#blive`, set 150 ms after each change), because VoiceOver can ignore a live region outside a modal dialog, and the dialog is `aria-hidden` while it fades out. `todo.js` now has 164 checks.
  - Tests: `tools/todo.js` section 9 (fake clock with `page.clock`: welcome screen, hidden tab, return grace, notice, volume dip and restore, phases and announcements, timer interplay, text box, early end, Escape, reduced motion, old saved "off" ignored). `todo.js` 163 checks, `adv.js`, `tod.js` pass; `sw.js work 200` healthy. Contrast of every guide text measured on all 12 scenes at 390x844 and 1280x800: lowest 5.39:1 (the count). Pictures: `preview/zen-breathe/` (not committed).

- Real recordings (`statrn-site/zen/snd/*.m4a`, loop points in `loops.json`, put into the page by `assemble.py`). The code sound starts at once and the recording fades in over it in 2 s once decoded, inside the same fader, so volume, scene fades, the breathing dip and Spotify mode work as before. If a file is missing, blocked or cannot be decoded, the code sound stays.
  - Fetched only when picked: nothing at page load where sound needs a tap (a browser that allows sound without a tap starts the chosen one), only the front sound before Begin. At most 3 decoded recordings in memory and 2 per scene (wind is the first to stay in code).
  - Dawn birds start on a different recording each visit and turn over every 4.5 minutes with an 8 s cross-fade. "Soft rain" and the 3 a.m. window always play the plain rain recording; the rain-with-birds file was removed. Water drops, slow piano, focus noise, gulls and the six music tracks (their nature sound too) stay in code.
  - After changing a file: `python3 tools/levels.py fix`, `node tools/todo.js real` (sections 10 and 11 only). `todo.js` has about 200 checks now; section 9's fake clock sometimes runs 80 times slower in headless Chromium (the old page does it too): stop it and run it again. To publish, `/zen/index.html` and all of `/zen/snd/*.m4a` go together.

- Welcome card, smooth sound and even levels (owner approved the picture `preview/zen-card/`, "Build it like the picture"). Built and tested, NOT live.
  - Card: eyebrow "ZEN ROOM"; a real button `#tfs` under the title ("Tap for sound", "Click for sound" on computers, then "Sound on" / "Sound off") in place of the "Tap anywhere to hear it" line. Its size is fixed. The first tap anywhere still starts the sound. `state()` in `ui.js` works out the words from what is really playing (context running, a sound chosen, not muted, volume above 0), so a browser that allows sound without a tap shows "Sound on". "Sound off" is a 0.4 s fade on its own level (`gate`, after `master`), so the sound underneath keeps its place; it stays off through Begin (the drawer says "Sound: off") until a sound is picked, the mix is played or the volume is moved. It also gives the iPhone audio session back.
  - "Pick one sound, ..."; the chosen sound has a check mark, .3 fill, 2 px light border and semibold letters, and every choice keeps room for them (a hidden `::after` line), so nothing resizes. "Scene + music" is now "Nature + music" (the saved value is still `scene`). Card tint is a navy gradient, .70 to .80.
  - Sound changes: `swap()` takes a list of sounds with shares. New ones come up and old ones go in a 2 s equal-power cross-fade (`glide()`); a sound that is in both lists keeps playing. A fading sound that is picked again is picked up, not restarted. With a scene change it starts 0.4 s into the 2.8 s dissolve (`soundSoon()` in `painter.js`), so quick swipes only reach the last scene's sound. The recording takes over from the code sound in equal power too, and starts at once if it is already in memory. A scene can keep a third recording if it was already playing (still 3 in memory at most).
  - Data saver (`navigator.connection.saveData`) or reduced data: no recording is fetched, the code sounds play.
  - Levels: judged on the audible part (loudest 30% of 0.4 s blocks), between LUFS and dBA weighting. At volume 55, in LUFS: the 12 single sounds -38.2 to -35.0 (they were 9 dB apart), the 12 scenes with and without music -38.4 to -35.0, the 6 tracks -37.7 to -34.4; in dBA, which hears deep hums softly, the spread is about 6 dB. Loudest peak at full volume -8.6 dBFS (fireplace), so nothing clips. The old recording levels were 3 dB off for mono files (ffmpeg makes them softer, a browser does not); fixed.
  - Ocean, fixed after the QA test: the first `ocean.m4a` sank to near silence between waves (17 to 19% of the time below -55 LUFS at the output, gaps up to 3.8 s). The new file is three stretches of the same recording laid over each other (the second and third 3 dB softer, placed so their waves fill the gaps), with the quiet parts gently lifted (at most 8 dB). Same length, loop points and size. At the output it now never goes below -48 LUFS over 71 s, and no scene on "Nature only" goes below -55. `levels.py` prints this as "low", and `todo.js` section 10 tests the files. Running `levels.py fix` also moves the code sounds by a dB or two at random (wind up to 3): after changing only a recording, keep just the new `TAPE_LV` value.
  - Text contrast on the card: lowest 4.62:1 (the chosen sound, jungle beach at 1280x800) on all 12 scenes at 390x664, 375x667, 667x375 and 1280x800. Scene changes: worst frame 17 ms, no blank or dim frames, the same as the live page under the same conditions; filmed fast swipes show no flash.
  - Tests: `todo.js` sections 1, 4, 8 (card) and 11 (sound changes).

- Opening, name and welcome fade. Built and tested, NOT live.
  - `first.js` runs right after the welcome card in the page: it picks the first scene, lays that scene's own colours behind the card (`WASH`, printed by `tools/wash.js`; run it again after repainting or adding a scene), and sets the sound buttons and wording for the visit. The card is shown once, whole and in its own font (it waits half a second at most). The start colour is dark from the first line of the page.
  - The first scene is asked for before the second layer is made and draws one frame instead of three; the next scene is only prepared after it is up.
  - The scene's name changes as the fade begins (a name still on screen goes in 0.18 s first), also during fast Next. Screen readers hear only the scene asked for last, once.
  - After Begin the card, the shade and the link fade in a straight line in 0.9 s (0.4 s under reduced motion), then the name, then the controls at 3 s.
- Home card: nothing moves under the mouse; only the button changes colour. Tested in `tools/homeclips-test.js`.
- 3 a.m. window ("3 a.m., still studying"): soft rain only, slow low piano with "Nature + music" (`['piano', 196]`). It can be the first scene only from 10 pm to 5 am.
- Recordings repaired: `rain.m4a` (a steady 120 Hz hum taken out; one animal call at 22.9 s, once every 47 s, covered with rain) and `fire.m4a` (two places where the fire almost went out are filled from the same recording). Same length and loop points, 96 kbps. Checked by measurement only.
- Loudness of the six scenes, with and without music: -37.7 to -35.0 LUFS on the loud parts, never close to silent (`tools/levels.py`).
- Home clips: `zw-three-am-window.*` in the phone window (second of six) and `zen-scenes-loop.*` with `zen-scenes-poster*.jpg` on the card (16 s, four scenes). `/files` is cached for 7 days, so a changed clip always gets a new name.
- Six-scene page tested: `todo.js`, `adv.js`, `tod.js` and `homeclips-test.js` (37 of 37) pass. `sw.js work 60`: no blank or dim frames; now and then one frame of 33 to 50 ms while the next scene gets ready (17 to 31 ms on the live page).
- `PORT=<n>` moves `srv.js` and the Node tools to another port; `ZEN=<file> node tools/srv.js` serves another copy of the page.

## Still to do

1. The owner says "deploy". The files to publish and to take down are listed in `preview/deploy-list-zen7.txt` (a line starting with `-` is a live file to take down). They must go up together. First a dry run, then the same with `go`:
   `NODE_USE_ENV_PROXY=1 node statrn-build/tools/zen-deploy.js $(cat preview/deploy-list-zen7.txt)`
2. More original scenes, one at a time.

The owner no longer wants a preview video.

Left as they are (small): some orange reflections in sunset shore can look cut at the ends, golden water rings fade out abruptly at the sides, deep sounds (fireplace, wind, focus noise) are softer than rain on phone speakers.

## Not tested

- A real iPhone or Safari. All tests ran in Chromium. `navigator.audioSession` and the silent `<audio>` were checked with a mock and a simulated tap-to-play rule; whether the silent switch is really bypassed can only be confirmed on a real iPhone.
- Nobody has listened to the sounds. They were measured, including with a simulated phone speaker.
