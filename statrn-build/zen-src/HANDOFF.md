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
- Test round 1 (look, controls, sound, motion): fixed.
- Test round 2 (look, controls, sound, motion): every must-fix item fixed. The changed parts were re-checked.
- 200 scene changes: no blank or dim frames.
- Art director look at all 12 scenes on phone and computer: no changes needed.

## Still to do

1. Owner says "deploy". Then publish `/zen/index.html` only:
   `NODE_USE_ENV_PROXY=1 node statrn-build/tools/zen-deploy.js /zen/index.html` (dry run), then the same with `go`.
   This needs a working Netlify key. The one in the first chat was refused (401), so no dry run has succeeded yet.

The owner no longer wants a preview video.

Left as they are (small): some orange reflections in sunset shore can look cut at the ends, golden water rings fade out abruptly at the sides, rain is louder than the fireplace on phone speakers.

## Not tested

- A real iPhone or Safari. All tests ran in Chromium.
- Nobody has listened to the sounds. They were measured, including with a simulated phone speaker.
