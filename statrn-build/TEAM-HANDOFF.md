# Team handoff: who does what

Two chats share this work so it finishes sooner. Read this file first, then only the files your job names.
This repo is public. Never put names, emails, keys, passwords, order details, paid PDFs or private files in it.

## The goal
Students first. Be a top, trusted place nursing students go for study help, with almost everything free.

## Zen Room: one chat only
**December 25, 9:00 PM Ohio time.** The owner is starting fresh on the Zen Room in its own chat, called "Zen Room", on branch `team/zen-fresh`. Drafts only, no deploy. No other chat works on Zen scenes. The six scenes on the live site stay as they are.

## Rules for the team chat
- Start from the latest `claude/eager-bell-es4nqr`. Make one branch per job: `team/accessibility`. Push only there. Never push to `claude/eager-bell-es4nqr` or `main`, never force-push, and do not open a pull request.
- Change only the files your job names. Do not edit `statrn-site/`, `painter.js`, `audio.js`, `assemble.py` or any existing scene. The main chat joins your work in.
- Do not deploy, post, send messages, spend money, sign up for anything or use paid tools. $0 only.
- Save usage. One builder and one checker for each job, at most two rounds. If something still fails after that, stop and show the owner. Do not start another round without a yes.
- One job at a time. Show the owner an early picture before polishing.
- Commit and push after each step, so nothing is lost.
- The role files in `.claude/agents/` say how each checker works. Use the ones your job names.
- Nothing students can see may mention how the site is made with tools, name a hospital or school, or say that a nurse reviewed it.
- Talk to the owner in short, plain, warm words. Use Ohio time.

## Job 2 (waits): accessibility check
**Why:** some students use a screen reader or only a keyboard, or get dizzy from movement.

Use the `accessibility-reviewer` role on the live site: topic search on a course page, one course page quiz, the practice exam and the Zen Room, at 390 and 1280 wide. Only look and click. Never submit forms or place orders.

**Deliver** `statrn-build/reports/accessibility.md` on `team/accessibility`: who is blocked, steps, the exact fix, worst first. Fix nothing.

## Job 3 (the main chat is doing this now, do not start it): peds vital signs by age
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

- **December 25, Ohio time. Job 2, accessibility check:** done on `team/accessibility`, report in `statrn-build/reports/accessibility.md`. Overall FAIL because of the practice exam. Nothing on the site was changed.
