# STAT-RN Next Gen NCLEX case studies: content spec

Audience: US BSN nursing students preparing for course exams and the NCLEX-RN. Each guide gets one
unfolding case study per chapter (section). The cases are printed in a paid PDF, so they must be
clinically correct, original (never copy or paraphrase NCSBN, ATI, Kaplan, UWorld or textbook items), and fit
strict word limits.

## Official format (verified against the NCSBN 2026 NCLEX-RN Test Plan)
- A case study is 6 items about ONE client, with information that unfolds as you go.
- The 6 items follow the NCSBN Clinical Judgment Measurement Model steps, in this order:
  1 Recognize cues, 2 Analyze cues, 3 Prioritize hypotheses, 4 Generate solutions, 5 Take action, 6 Evaluate outcomes.
- Bowtie items are stand-alone items on the real exam, NOT part of case studies. Do not use bowtie here.
- Use "client", not "patient". Use "prescription" for medication orders, "order" for other orders.

## Clinical rules
- Correct per current mainstream US nursing teaching (med-surg, pharm, maternity, peds texts; AHA, ADA, ACOG/AWHONN, CDC, Surviving Sepsis, GOLD/GINA). Use the most common textbook value when sources vary. If unsure of a number, leave it out.
- Priorities in NCLEX order: airway, breathing, circulation, safety; assess before act unless the situation is an emergency.
- Generic drug names only, lowercase. US units with a space (mg/dL, mEq/L, mm Hg, mL/hr). Every lab value shown with its normal range.
- Realistic, internally consistent numbers (vitals and labs must match the story).
- No real names of people; describe the client ("A 68-year-old client..."). No brand names.
- Plain words, short sentences, sentence case, straight quotes, no em dashes, no exclamation marks.

## Use the guide's own content
Read the guide's content JSON (path given in your task). Each case must be built around topics in that chapter
and must agree with the guide's pages (same values, same priorities). If you find an error in the guide while
doing this, do NOT edit the guide: list it in your report.

## Item types you may use (at least 4 different types per case)
- "highlight": the client text has phrases in [[double brackets]]; the student marks the ones that matter.
  Fields: text (max 90 words, 6 to 10 bracketed phrases), answer = list of the bracketed phrases that are correct (exact text).
- "multiple-response": select all that apply (or "Select 3" when stem says so).
  Fields: options (5 to 8, each max 10 words), answer = list of option indexes (0-based).
- "multiple-choice": one best answer. Fields: options (exactly 4, each max 12 words), answer = index.
- "drop-down": a sentence with blanks {1} and {2} (max 2 blanks). Fields: sentence (max 30 words),
  blanks = [[3 to 4 options], [3 to 4 options]], answer = [index for blank 1, index for blank 2].
- "matrix": rows x columns grid, one choice per row. Fields: columns (2 or 3 headers, each max 4 words),
  rows (4 to 6, each max 9 words), answer = list of column indexes, one per row.
- "drag-and-drop": order steps or fill a rationale from a word bank. Fields: sentence with {1} {2} (max 30 words)
  and bank (4 to 6 choices, each max 6 words), answer = [bank index for {1}, bank index for {2}].
  OR, for ordering: steps (4 to 5, each max 9 words) and answer = list of step indexes in correct order. Set "mode": "rationale" or "order".

## Output: ONE JSON file, an array with one case per chapter, in chapter order
{
  "section": "<chapter name exactly as given>",
  "title": "Case title, max 7 words, e.g. 'Short of breath after a salty weekend'",
  "setting": "max 12 words, e.g. 'Medical-surgical unit, day 1 of admission'",
  "client": "max 25 words: age, sex, reason for care, key history",
  "notes": "Nurses' notes at the start, max 70 words",
  "time": "0800",
  "vitals": [["Time","T","HR","RR","BP","SpO2"], ["0800","37.2 °C", "112","26","168/94","89%"]],   // 1 to 3 data rows; adapt columns (add FHR for OB, weight for peds when it matters)
  "labs": [["Test","Result","Normal"], ["Potassium","3.1 mEq/L","3.5 to 5.0 mEq/L"]],          // 0 to 6 data rows; [] if none
  "items": [ 6 items, each:
    {
      "step": "Recognize cues" | "Analyze cues" | "Prioritize hypotheses" | "Generate solutions" | "Take action" | "Evaluate outcomes",
      "update": "optional new information that unfolds BEFORE this item, max 45 words (time stamp first, e.g. '1000: ...'). Use it for items 3 to 6 so the case moves.",
      "type": one of the types above,
      "stem": "max 35 words. Bold key words the exam bolds by writing them in capitals is NOT allowed; write normally.",
      ...type fields...,
      "rationale": "max 55 words: why the right answers are right AND why the tempting wrong ones are wrong",
      "strategy": "max 22 words: a reusable test-taking strategy for this kind of item (e.g. 'Compare each finding to its normal range before deciding.')"
    } ]
}
Item 6 (Evaluate outcomes) must give later findings (in "update") and ask whether the plan worked (matrix with
"Improving / Not improving" or "Effective / Not effective" columns works well).

## Fit limits (hard)
Count words. Over-limit text will not fit the printed page. Whole case: total words across notes, updates, stems,
options, rows and sentences at most 520; rationales + strategies at most 480.

## Self-check before you finish
1. Validate the JSON loads (python3 -c "import json; json.load(open('<path>'))").
2. Check every index is in range and every highlight answer matches a bracketed phrase exactly.
3. Re-read each case as an NCLEX item writer: one defensible key, distractors plausible but clearly wrong, numbers consistent across notes, vitals, labs and updates.
4. Run the word-limit checker: python3 /tmp/claude-0/s/414127098523/scratchpad/cases/check.py <path> "<chapter 1>|<chapter 2>|..."
   It must print "OK". Fix and rerun until it does.

## Report back
For each case: chapter, title, the 6 step/type pairs, and any fact you were unsure of. Also list any error you
noticed in the guide's own pages. Keep the report short.
