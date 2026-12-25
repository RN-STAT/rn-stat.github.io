# Zen Room: where things stand

Rules: `statrn-build/ZEN-BRIEF.md` (the owner's quotes outrank everything).
Branch: `claude/zen-room-finish`, draft pull request #2.

**Nothing is live. Do not deploy, and do not run `statrn-build/tools/zen-deploy.js` with `go`, until the owner says "deploy".**

One chat works on this at a time. Before picking it up, make sure the first chat has stopped.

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

## Done

- 12 scenes, new sounds, Previous button, drawer that hides after 10 seconds behind an arrow, side-scrolling lists.
- Test round 1, look: every must-fix and should-fix item fixed.
- Test round 1, controls: all 16 findings fixed.
- Test round 1, sound: all must-fix and should-fix items changed. Loudness was re-measured; round 2 confirms the rest (quick picks, rain start-up time, gulls, waves). The iPhone silent switch question is left for the owner.

## Still to do

1. Test round 1, motion: report not in yet. Fix what it finds.
2. Test round 2 with new testers: controls and sound are running; look and motion follow after step 1.
3. Art director pass over every scene and sound.
4. Switch test at 200 changes (100 done on the earlier version, 20 on this one).
5. One combined preview video for the owner: 12 scenes, menu hiding behind the arrow, before and after sounds, 60 to 90 second tour with sound.
6. Owner approves, then deploy.

## Not tested

- A real iPhone or Safari. All tests ran in Chromium.
- Nobody has listened to the sounds. They were measured, including with a simulated phone speaker.
