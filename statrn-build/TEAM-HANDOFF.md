# Team handoff: who does what

Two chats share this work so it finishes sooner. Read this file first, then only the files your job names.
This repo is public. Never put names, emails, keys, passwords, order details, paid PDFs or private files in it.

## The goal
Students first. Be a top, trusted place nursing students go for study help, with almost everything free.
The team chat works on study help. The main chat works on search and the Zen Room.

## The split
| Main chat (do not touch) | Team chat (yours, in this order) |
|---|---|
| Zen Room: one lake, day to night | 1. Peds vital signs by age, draft only (Job 3 below) |
| Matching sound to movement | 2. Accessibility check, report only (Job 2 below) |
| Search on the home page and in the menu | On hold: bus ride home (Job 1 below) |
| Joining everything, testing and going live | |

**Changed on December 25, 7:58 PM Ohio time:** the study jobs come first. Do not start Job 1 unless the owner asks. If you already started it, push what you have, then move to Job 3.

## Rules for the team chat
- Start from the latest `claude/eager-bell-es4nqr`. Make one branch per job: `team/bus-ride`, `team/accessibility`, `team/peds-vitals`. Push only there. Never push to `claude/eager-bell-es4nqr` or `main`, never force-push, and do not open a pull request.
- Change only the files your job names. Do not edit `statrn-site/`, `painter.js`, `audio.js`, `assemble.py` or any existing scene. The main chat joins your work in.
- Do not deploy, post, send messages, spend money, sign up for anything or use paid tools. $0 only.
- Save usage. One builder and one checker for each job, at most two rounds. If something still fails after that, stop and show the owner. Do not start another round without a yes.
- One job at a time. Show the owner an early picture before polishing.
- Commit and push after each step, so nothing is lost.
- The role files in `.claude/agents/` say how each checker works. Use the ones your job names.
- Nothing students can see may mention how the site is made with tools, name a hospital or school, or say that a nurse reviewed it.
- Talk to the owner in short, plain, warm words. Use Ohio time.

## Job 1 (on hold): bus ride home at sunrise
**Why:** many students and aides go home after a night shift. This scene is the start of the day in our town.

**Deliver** `statrn-build/zen-src/drafts/bus_ride_home.js` on `team/bus-ride`, plus two pictures (phone and computer) and a 15-second clip shown in your chat. Do not commit the clip.

**Read first:** `statrn-build/zen-src/HANDOFF.md` ("How the page is built"), `scenes/three_am_window.js` (window, glass and indoor light), and `drafts/daisy_hill.js` (hills, lake, clouds and wind in our painted style). A scene is one object with `name`, `label`, `snd` and `draw(t, dt)`.

**The picture**
- You are in a window seat after a night shift. The bus is quiet and dim. The sun is just coming up.
- The window fills most of the view. Inside: a plain window frame, a bit of the seat, and a bag strap or a folded jacket. Nothing else.
- Outside, from far to near: soft sunrise sky, slow clouds, low hills, the lake with a thin mist, scattered roofs, birches, then grass and a few posts near the road.
- Colors: peach, soft gold and dusty blue outside, deep blue-gray inside. Warm light slides slowly over the frame and the seat.

**The movement:** near things pass faster than far things. The bus sways a little and unevenly. The light changes as trees pass. The view must keep going without an obvious repeat. Slow enough to rest your eyes on.

**The sound:** a low, soft road hum. There is no recording of it, so describe the sound you want (pitch, softness, how it follows the movement) in a note at the top of the file. The main chat adds it to the sound code.

**Caption idea:** "Shift's over, window seat"

**It must**
- look painted by hand: broken color, soft uneven edges, no repeated shapes, nothing on a steady beat
- be our own layout. Do not follow any picture, film, game or real place.
- have no neon, glow, orbs, purple, lens effects, flat clip-art look, words, faces or logos
- work at 390x844, 667x375, 768x1024, 1024x768, 1280x720 and 1920x1080
- draw in about 17 ms or less on a phone-sized view, with the slowest 5% under 28 ms
- stay still at speed 0, move gently at speed 0.25 (reduced motion), and not jump after a 5-minute pause
- keep everything inside the scene object, because it runs in a worker

**Checker:** `art-director`.

## Job 2: accessibility check
**Why:** some students use a screen reader or only a keyboard, or get dizzy from movement.

Use the `accessibility-reviewer` role on the live site: topic search on a course page, one course page quiz, the practice exam and the Zen Room, at 390 and 1280 wide. Only look and click. Never submit forms or place orders.

**Deliver** `statrn-build/reports/accessibility.md` on `team/accessibility`: who is blocked, steps, the exact fix, worst first. Fix nothing.

## Job 3: peds vital signs by age
**Why:** students look this up all the time, and the answer is spread over several pages.

Use `content-writer`, then `content-editor` and `clinical-reviewer`.

**Deliver** `statrn-build/drafts/peds-vitals/draft.md` and `sources.md` on `team/peds-vitals`. Not a web page yet.
- Newborn to adolescent: heart rate, respiratory rate, blood pressure, lowest acceptable systolic, temperature and fever (including under 3 months), oxygen saturation and urine output.
- The order to take them in and why, early and late signs of trouble, when to act first, common test traps, and 6 practice questions with a rationale for every choice.
- Every number has a current, trusted source with a link and the supporting line. A number with no source stays out. APA 7 references.
- First search `statrn-site/` for the numbers the site already uses, and list every conflict. Do not pick a winner in silence.
- Say that ranges differ between references, and that students use the ranges from their course and facility.
- Use facts in our own layout and words. Do not copy a published table.

## When a job is done
Add a line under "Team log" in this file on your own branch, push, and tell the owner:
`Job N is done on branch team/…. Tell the main chat: "Team job N is ready."`

## Team log

- **December 26, Ohio time. Job 3, peds vital signs:** draft and sources on `team/peds-vitals`. One check done, its findings fixed, no second check. Infant heart rate settled (100–190 awake). Waiting for the owner to read it. Not on the site.
