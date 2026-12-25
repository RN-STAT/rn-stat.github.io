# Zen Room: where things stand

Rules: `statrn-build/ZEN-BRIEF.md` (the owner's quotes outrank everything).
Branch: `claude/eager-bell-es4nqr`, in the main chat. The owner deleted the old Zen chat, so the Zen Room is now worked on only in the main chat, on this branch. `claude/zen-room-finish` (draft pull request #2) is the old branch: it was merged into `claude/eager-bell-es4nqr` at its last commit `2dde573`. Do not push to it.

**The page in commit `2dde573` is the live page (md5 `703500beecfd26110173909da7fe1ad8`). The owner's to-do list round below is built and tested on this branch but is NOT live. Do not deploy, and do not run `statrn-build/tools/zen-deploy.js` with `go`, unless the owner says "deploy".**

After the merge, `python3 statrn-build/zen-src/assemble.py` rebuilt the page byte for byte the same as the live page.

## How the page is built

`statrn-site/zen/index.html` is generated. Never edit it by hand. Edit the files here, then run:

    python3 statrn-build/zen-src/assemble.py

It takes the page saved in commit `9d95b4a` and replaces the scenes, sound, controls and styles with the files here, so it needs that commit in the clone.

| File | What it holds |
|---|---|
| `scenes/*.js` | One painted scene each. Order is in `assemble.py`. |
| `painter.js` | Runs the scenes in two workers, smooth scene changes, swipe and scroll. |
| `audio.js` | Every sound, instrument, scene mix and playlist track. `T` holds loudness trims. |
| `ui.js`, `bar.html`, `*.css` | Drawer, arrow, lists, keyboard, timer, full screen. |

Tools (Node with Playwright, Python with numpy). Start `node tools/srv.js` first; it serves the site at http://localhost:8123.

| Tool | Use |
|---|---|
| `tools/scene.js` | Draw one scene at chosen sizes and times. |
| `tools/pics.js` | Photograph all 12 scenes (make a `snap` folder first). |
| `tools/sw.js work 200` | Fast scene switching: blanks, slow frames, leftover sounds. |
| `tools/rec.js`, `tools/ana.py` | Record sounds without speakers and measure them. |
| `tools/calib.py 1` | Re-balance loudness after changing a sound. |
| `tools/film.js` | Film the 90 second tour, frames and sound. |
| `tools/todo.js [pics]` | Tests the owner's to-do list (below). With `pics`, saves phone and computer pictures to `preview/zen-todo/` (not committed). |
| `tools/adv.js` | The independent checker's hard tests of the same round: rapid taps, chips then Begin, Begin with no tap, own Spotify and STAT-RN mix back and forth, odd links, reduced motion, the old features, focus rings, direct-visit errors. |

## Done

- 12 scenes, new sounds, Previous button, drawer that hides after 10 seconds behind an arrow, side-scrolling lists.
- Test round 1, look: every must-fix and should-fix item fixed.
- Test round 1 (look, controls, sound, motion): fixed.
- Test round 2 (look, controls, sound, motion): every must-fix item fixed. The changed parts were re-checked.
- 200 scene changes: no blank or dim frames.
- Art director look at all 12 scenes on phone and computer: no changes needed.
- Owner's to-do list (all in `tools/todo.js`, 71 checks then, 113 now; `tools/sw.js work 200` healthy):
  1. iPhone silent switch: each tap that starts Zen sound sets `navigator.audioSession.type = 'playback'` (Safari 16.4+) before the AudioContext is made or resumed, or on older iPhones plays a silent looping `<audio>` (made in code) in the same tap. Back to `'auto'` (and the silent audio paused) when Zen sound is off: Silence, or the mix paused.
  2. Your own music, in the Playlist sheet: paste a Spotify playlist, album or track link (open.spotify.com, intl- paths, embed links, spotify: URIs; `?si=` and other params are stripped). Saved in localStorage (`statrn-zen-spotify`, `statrn-zen-own`). Spotify's embed player loads only after a tap, plus "Play in Spotify app" (the https link) and "Use STAT-RN mix". Picking own music stops the STAT-RN mix and turns musical Zen sounds into "Nature only". In Spotify mode the audio session is `'ambient'` and the silent-audio trick is never used. No Web Playback SDK.
  3. Music buttons: "⏮ Track", "▶ Play" / "⏸ Pause", "Track ⏭", squarer than the scene buttons, with aria labels "Previous track", "Play music" / "Pause music", "Next track"; the symbols are aria-hidden.
  4. Track cards: a grid, two across on phones and three on computers, so nothing runs off the edge (checked at 375 and 390 wide).
  5. "Transition was aborted ... ViewTransition opt-in disabled": the Zen page now opts in to the site's page fade in its own styles, not only through `site.css` (reproduced by removing the opt-in, gone with it).
  6. "Back to STAT-RN" and "Leave": when `window.name === 'statrn-zen'` they call `window.close()`, and go to `/` if the tab is still open after 200 ms. Otherwise the plain link.
  7. Sound on arrival: the first tap anywhere on the welcome screen starts the chosen sound at half volume with a 3 s fade-in (Begin brings it to full volume). A sound chip plays its sound at once. "Tap anywhere to hear it" ("Click" on computers) sits under the title and fades when the sound starts.
  - Independent check (second pass): every item re-tested from the code; `tools/todo.js` (71 checks) and `tools/adv.js` pass, `tools/sw.js work 200` healthy (worst frame 17 ms, no blank or dim frames, sound parts 3 to 4). One change: a short `spotify.link/...` link now gets its own message (open it, then Share, Copy link) instead of "That is not a Spotify link".
  - The scene fallback error the owner saw ("a is not defined" without a background worker) was in "The unit cat on break" (red wall and cat): `a`, `u` and `p` were used without `var`. All 12 scenes now draw on the page too.

- Welcome screen, owner's 5 approved changes (`welcome.css`, markup in `assemble.py`, chips in `audio.js`, wording in `ui.js`): one line "Pick a sound, tap Begin, swipe to change the scene." ("click ... scroll" on computers); the four main sounds as a 2 x 2 grid on phones and one row on computers (a saved sound outside the four shows as a fifth, full-width chip; the full list, Silence included, is in the drawer); the Do Not Disturb tip small, soft gray, one line; the veil no longer blurs the scene, which moves behind a light gradient, with the words on a frosted panel (every welcome text is 4.7:1 or better against the lightest 1% of the background on all 12 scenes at 390x844, 375x667 and 1280x800); "Back to STAT-RN" a small link at the top left (same close-tab behaviour); the controls sentence removed; "No ads, no sign-up." kept as a tiny line. `tools/todo.js` then had 110 checks (section 8 tests these changes); the two Silence checks use the drawer's sound list. Pictures: `preview/zen-welcome/` (not committed).
  - Independent check: every change re-tested from the code and in the browser; contrast re-measured separately on all 12 scenes at the 3 sizes (lowest 4.74:1, the tip on White house at 375; all AA); focus order Back, the four sounds, Begin; assemble output equals the committed page. Two fixes: phones on their side (667x375, 844x390) scrolled after the change (69 px at 667x375; 0 before), now the sounds sit in one row with a smaller title and it fits; a computer in a narrow window wrapped the "click ... scroll" line onto two lines, now it stays on one. `tools/todo.js` now has 113 checks.

## Still to do

1. The owner reviews the to-do pictures, then says "deploy". To publish `/zen/index.html` only, and only then:
   `NODE_USE_ENV_PROXY=1 node statrn-build/tools/zen-deploy.js /zen/index.html` (dry run), then the same with `go`.

The owner no longer wants a preview video.

Left as they are (small): some orange reflections in sunset shore can look cut at the ends, golden water rings fade out abruptly at the sides, rain is louder than the fireplace on phone speakers.

## Not tested

- A real iPhone or Safari. All tests ran in Chromium. `navigator.audioSession` and the silent `<audio>` were checked with a mock and a simulated tap-to-play rule; whether the silent switch is really bypassed can only be confirmed on a real iPhone.
- Nobody has listened to the sounds. They were measured, including with a simulated phone speaker.
