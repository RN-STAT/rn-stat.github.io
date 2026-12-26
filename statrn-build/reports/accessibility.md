# Accessibility check of the live site

**December 25, 2026, Ohio time.** Standard: WCAG 2.2 level AA. Checked in a real browser (Chromium) at 390 and 1280 wide, on the live site. Nothing was changed, no form was sent and no order was placed.

| Part | Result |
|---|---|
| Topic search on a course page (Pediatrics) | **PASS**, nothing blocking found |
| Course page quiz (Peds chapter 4) | **PASS with one fix needed** (problem 3) |
| Practice exam (Study tools) | **FAIL** (problems 1 and 2) |
| Zen Room | **PASS**, two improvements suggested |

**Overall: FAIL,** because of the practice exam.

## Problems, worst first

### 1. The practice exam loses your place at every big step
**Who is blocked:** students who use a screen reader or only a keyboard. WCAG 2.4.3 (focus order) and 4.1.3 (status messages).

**Steps**
1. Go to Study tools. Tab to "Start exam" and press Enter.
2. Keyboard focus drops to the top of the page (`BODY`). Nothing is announced.
3. Press Tab. Focus lands on "Export progress", which is **after** the exam. The questions were skipped while the clock runs.
4. Going backward (Shift+Tab) is the short way in, and the first exam button it meets is "Finish exam".
5. "Next" keeps focus on the Next button, but nothing says that the question changed.
6. "Finish exam" also drops focus to `BODY`. The score is not announced.

**Exact fix,** in `statrn-site/study-tools/index.html`
- Make the question text a heading that can take focus: `<h2 id="exam-q" tabindex="-1">Question 2 of 10. Which stoma finding…</h2>`.
- After Start, Next and Previous have drawn the new question, run `document.getElementById('exam-q').focus()`.
- Give the score the same treatment: `<h2 id="exam-score" tabindex="-1">Your score: 6 of 10, 60%</h2>`, and focus it after Finish.
- Label the choices with the question: change `aria-label="Answer choices"` to `aria-labelledby="exam-q"`.

### 2. The exam clock can't be turned off, and it ends the exam without a word
**Who is blocked:** students who read or type slowly, use a screen reader, or have a disability that needs more time. WCAG 2.2.1 (timing adjustable).

**Steps**
1. Start a 10-question exam. It gives 10 minutes, with no untimed choice and no way to add time.
2. Let the clock run out (tested with a sped-up clock).
3. The exam closes by itself and shows the score. No warning came first, and nothing says that time ran out. Focus drops to `BODY`.

Also, "Finish exam" ends the exam at once, even with 9 of 10 questions unanswered. It sits next to "Next".

**Exact fix**
- Add a choice before the start: "Timing: 1 minute a question, or no time limit".
- One minute before the end, show and announce (`role="alert"`): "1 minute left" with an "Add 5 minutes" button.
- At zero, show "Time's up. Here is your score." and focus the score heading.
- When questions are unanswered, ask first: "9 questions aren't answered. Finish anyway?" with "Keep going" and "Finish".

### 3. Select-all questions lose your place after "Check answer"
**Who is slowed down:** screen reader and keyboard students. WCAG 2.4.3 and 4.1.3.

**Steps**
1. Peds chapter 4, question 6 (select all that apply). Pick a choice and press Enter on "Check answer".
2. The button disappears and focus drops to `BODY`. Pressing Tab goes on to question 7, past the answer and the reason.

**Exact fix:** give the feedback line `tabindex="-1"` and focus it after "Check answer". This affects every course that uses the same quiz code.

### 4. Quiz feedback may not be read aloud
**Who may miss it:** screen reader students. The right answer and reason sit in a `role="status"` line, but the line is added to the page already filled in. Some screen readers only announce a status line that was there first.

**Exact fix:** keep an empty `<p role="status"></p>` in every question from the start, then put the text in it. A person with a screen reader should confirm this one.

### 5. Quiz choices don't say which question they belong to
**Who is slowed down:** screen reader students moving by Tab. They hear "Answer choices, A. Accurate" with no question.

**Exact fix:** give each question an `id` and use `aria-labelledby="that-id"` in place of `aria-label="Answer choices"`.

### 6. Escape doesn't close the phone menu
**Who is slowed down:** keyboard students on a narrow or zoomed screen. Open Menu, Tab into it and press Escape: it stays open.

**Exact fix:** on Escape, close the menu, set `aria-expanded="false"` and focus the Menu button.

### 7. The Zen Room has no "still picture" button
**Who it helps:** students who get dizzy from movement and haven't turned on reduced motion on their device. With that setting on, movement nearly stops: about 1% of the picture changed between two moments, compared with about 22% without it.

**Exact fix:** add a "Movement: on / off" button to the controls that uses the same still mode, and remember the choice.

### 8. First Tab after "Begin" in the Zen Room lands mid-row
It lands on "Sound", past "Previous scene" and "Next scene". Everything can still be reached.

**Exact fix:** after Begin, put focus on the "Show controls" button.

## What passed
- An automatic check (axe-core 4.14.1, WCAG A and AA rules) found no violations in the light view of all four parts. It also found none in the dark view of the course page and the quiz, the running exam, the exam results, the phone menu, or the Zen Room breathing panel.
- **Focus marks:** a clear 3-pixel outline on nearly every control reached. The one weak spot is the hidden file picker beside "Export progress": its focus box is 1 pixel wide.
- **Search:** has a label, says how many chapters match or that none do, and the results can be reached by Tab. It also opens from the phone menu, and Escape there returns to the Menu button.
- **Quiz:** wrong and right answers are also given in words, not only by color.
- **Zen Room:** nothing plays sound until asked. The controls have names, open panels say so, Escape returns focus to the button, new scenes are announced, breathing steps are announced, and the running clock stays silent.
- **Narrow screens:** no sideways scrolling at 320 pixels wide on the course page, quiz page and Zen Room.
- **Touch:** main buttons are about 44 pixels high.

## Not checked
- A real screen reader, a real phone, voice control, and high contrast mode. These need a person.
- Text at 200% by browser zoom (320 pixels wide was used instead), and flashing by measurement.
- The exam in dark mode or at 320 wide, the Quiz game, flashcards beyond one flip, videos, PDFs, the shop and checkout.
- Other courses. They look like they share the same quiz code, but only Pediatrics was tested.
