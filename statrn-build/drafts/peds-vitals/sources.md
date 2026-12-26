# Sources and decisions: pediatric vital signs by age

Goes with `draft.md`. Reference numbers match the draft. **Not clinically reviewed.** Combined from two earlier drafts, A and B, on 2026-12-26. The 18 sources in the first version were opened that day. References 19 to 24 were added and opened in the fix round the same day, and several of the first 18 were opened again. Most web pages were read through a text extractor. References 1, 2 and 16 were read as full PDF text. Full APA 7 entries are at the end of `draft.md`.

## 1. Choices made where A and B differed

| Item | A | B | Used | Why |
|---|---|---|---|---|
| Newborn BP, about 4 days | 67–84 / 35–53 | 67–76 / 35–53 | 67–84 | [1] prints 67–76 and [2] prints 67–84 from the same table family. A also found 67–84 in a third copy. 76 is the top value in the row above in [1], so it may be a copying slip. The original table was not opened. |
| Ages 10 to 12 | 10–11 | 10–12 | 10–11 | [1] prints 10–12 and 12–15, which overlap. [2] prints 10–11 with the same pressures. |
| Order, last two steps | Temperature, then BP | BP, then rectal temperature | Temperature, then BP | [8] gives the full order. B's source (Queensland handout) returned a 403 error, so it is not used. |
| Apical pulse | Under 2 years | Under 12 months | Under 2 years | Matches Peds chapter 4. B's limit came from the handout that could not be opened. |
| Urine table | Row for "this site" | 1–2, at least 2, at least 0.5 | [15], [16], [17] | See section 2. |
| Newborn heart screen | Included | Left out | Left out | Off topic for length. Peds chapter 7 covers it and now says both the hand and the foot. |

## 2. Known items

1. **Urine output.** The "This site" row is gone.
   - [15] opened: "Normally ranges from 0.5 - 2 mL/kg per hour, based on age."
   - [17] opened: oliguria is "<1 mL/kg/h in infants" and "<0.5 mL/kg/h in children and adults > 6 h."
   - [16] opened: "Urine Output 1.0 - 2.0 mL per kg per hour." This is one line on a poster covering birth to 12+ years. It supports 1–2 for infants, but it is **not** an infant-only value.
2. **The 8-kg example.** 24 ÷ 8 ÷ 6 = 0.5 mL/kg/hour. It now says this is below the 1 mL/kg/hour low limit for infants.
3. **Rectal temperature.**
   - The UBC febrile neutropenia page would not open (browser check), so it is **not** cited.
   - Neutropenia: [13] says "Rectal temperature-taking is not recommended for children with severe neutropenia." That guideline covers immunocompetent children only, so the draft no longer uses "severe" as its rule. The page now says neutropenia of any degree, or cancer.
   - Cancer: [19] says rectal temperature should not be measured in oncology patients and links even mild trauma there to Gram-negative bacteremia. [20] says to avoid it in the oncology population and with low platelets, coagulopathy, or perineal trauma and pelvic area surgery.
   - **No opened source covers mild neutropenia outside cancer care.** That wider wording follows Peds chapters 4 and 25. Chapter 20 also says to avoid the rectal route for medicines in neutropenic children. The page lists the difference from [13].
   - Newborns: [14] says "Rectal temperature is not measured in infants under one month of age or premature newborns." [12] says rectal "gives the best reading, especially for infants under 3 months of age." The page gives both and says to follow the facility.
   - Rectal surgery has its own source, [14]: contraindications include "a client with a bleeding disorder or with a rectal abnormality or post rectal surgery."
4. **Children's urine output** is now in the disagreement list.
5. **Earlier conflict 3, corrected.** A's notes said no free source supports 1–2 for infants. That is wrong: [16] does, as a line for all ages. What the site teaches (mL/kg/hour):
   - Chapter 20: about 1–2 in infants and children, about 0.5–1 in adolescents. Report under about 1 in young children.
   - Chapter 26: infants 1–2, children about 1, adolescents 0.5. Oliguria is under 0.5, or under 1 in infants.
   - Outside: [16] 1–2; [15] 0.5–2 by age; [9] 2–3 under 2 years and 0.5–1 over 2 years.
6. **Question 6.** 80 ÷ 20 ÷ 4 = 1 mL/kg/hour. This is expected under chapters 20 and 26 and under [9], [15] and [16]. Answer B stands.
7. **Main ranges.** [1] (stated source AHA-PALS 2020) and [2] (stated source PALS 2015) print the same numbers from 1 month up, for every value in the draft. They are two copies of one table, **not** independent support. The draft says so.
   - [16] is a separate set. It is close for many breathing and BP values but not the same. Examples: ages 1–3 breathing 25–39 and systolic 85–109; ages 4–6 heart rate 71–128; ages 7–11 heart rate 60–114.
   - [3] is a third set and differs more. Example: heart rate 90–130 at 6–12 months.
8. **Chapter 4 heart rates and Raven et al. (2013), PMC3711676.** Opened in the fix round and now cited as [23]. It lists 100–160 under 1 year, 90–150 at 1–2 years, 80–140 at 2–5 years and 70–120 at 6–12 years. These match chapter 4, though the age groups differ slightly. The page text came through a text extractor with the table layout garbled, so check the age labels against the article. It is an emergency department study that takes its numbers from a textbook, so it is support, not proof. [16] independently gives infants 104–162 (1–3 months) and 109–159 (4–11 months).
9. **Order in a calm infant.** Stated once: breaths, heart rate, oxygen saturation, temperature, BP. [8]: "with newborns/infants, it is best to proceed from least invasive to most invasive, so it is best to begin with respiration, pulse, oxygen saturation, temperature and if required, blood pressure."
   - **Peds chapter 4 notes agree:** respirations, pulse, temperature, BP.
   - **The chapter 4 quiz key agrees:** "Respirations, pulse, temperature, BP." It was corrected in the repo on 2026-12-26 (commit be99c39). A's note that the two contradict each other is out of date. Whether the live site has been updated was not checked.
   - **The chapter 4 worksheet does NOT agree.** `/home/user/rn-stat.github.io/statrn-site/files/pediatrics/worksheets/STAT-RN Peds Chapter 4 Worksheet.pdf`, Part E question 1, keys "D. Respirations, pulse, BP, temperature." No choice there gives this page's order. It was not changed (read only). Fix it before this page is published.
   - **How firm the order is:** the last two steps rest on [8] alone. The page now says orders vary. No opened source ranks a rectal temperature against BP.
10. **Newborn pauses.** [7]: "When breathing has stopped for 20 seconds or longer, it is considered apnea." [21]: pauses of a few seconds can be normal; events longer than 20 seconds are serious and can come with a drop in heart rate. [22]: pauses usually last 5 to 10 seconds; get emergency care for over 10 seconds, a color change or a baby who cannot be woken. [24] lists color change and a limp infant as signs of a sudden breathing event. Chapters 7 and 8 also use 20 seconds.
11. **Fever cutoff age.** [6] says under 3 months. Chapters 4 and 20 say under 2–3 months. Both are now on the page.

## 3. Supporting lines

| Ref | Used for | Line or table entry |
|---|---|---|
| 1, 2 | Main ranges | Awake heart rate 100–190, 98–140, 80–120, 75–118, 60–100. Breathing 30–53, 22–37, 20–28, 18–25, 12–20. [1]: rates are "expected to increase in the presence of fever or stress." Both list lower rates asleep. |
| 3 | Newborn heart rate and breathing; ages 12–18 | 0–3 months: 110–160 and 30–60. 12–18 years: 60–100 and 12–18. |
| 4 | Low systolic; shock; compressions | "< 1 month: 60 mm Hg"; "1 month to 1 year: 70 mm Hg"; "> 1 year: 70 + (2 × age in year)"; "increased heart rate, cool extremities, capillary refill > 2 seconds, poor peripheral pulses"; "heart rate < 60/minute and signs of poor perfusion that do not rise with ventilatory support" |
| 5 | Low systolic; early and late | Same cutoffs, with under 90 over age 10. "Hypotension is a late finding in pediatric patients." |
| 6 | Fever under 3 months | "Is younger than 3 months (12 weeks) and has a temperature of 100.4°F (38.0°C) or higher" |
| 7 | Newborn breathing and temperature | "30 to 60 respirations per minute"; "36.5° C to 37.5° C (97.7° F to 99.4° F)" |
| 9 | Full-minute counts; urine | "Count the child's breaths for one full minute"; "Count pulse for a full minute" |
| 10 | Oxygen saturation (general, not child-only) | "ranges between 95% and 100%" |
| 11 | Cuff size | "too large, the reading will be lower"; "too small, the reading will be higher" |
| 12 | Temperature routes | "Rectal (in the anus) temperatures are the most accurate"; "Armpit temperatures are the least accurate" |
| 2 | Oxygen saturation at birth | "SpO2 is lower in the immediate newborn period." |
| 5 | Shock terms | "compensated versus hypotensive shock". The word "decompensated" matches Peds chapter 23. |
| 18 | Breathing trouble | Rate "Increased" when moderate; "bradypnoea or apnoea" and "Drowsy or unconscious" when life-threatening. Retractions, grunting and nasal flaring are signs of increased work of breathing. |

References 8, 13 to 17 and 19 to 24 are covered in section 2.

## 4. Open points

- **Infant heart rate.** The draft uses 100–190 and chapter 4 uses 100–160. An instructor should choose one for the whole site.
- **Children's low urine limit.** Chapter 20 says report under about 1 in young children. Chapter 26 and [17] use under 0.5.
- **Newborn heart rate.** 110–160 here and in Peds chapters 4 and 7. Anatomy and physiology 2 chapter 20 says about 100–160.
- **Other urine figures on the site (mL/kg/hour).** Anatomy and physiology 2 chapter 25: about 1–2, at least about 0.5–1 by age. Peds chapter 31 (burns): about 1 under 30 kg, 0.5 in larger children. Peds chapter 23 (after heart surgery): 1 or more.
- **Low systolic after age 10.** [5] uses under 90. [4] keeps the formula, which gives 94 at age 12. The page lists both.
- **Current AHA table.** The 2025 AHA edition was not opened. The main table cites 2020 and 2015.
- **37.5°C** converts to 99.5°F. [7] prints 99.4°F. The draft uses the conversion.
- **Cuff percentages.** [11] appears to swap the width and length figures, so the draft gives none and links to chapter 4.
- **Reference details.** [14] is titled "Rectal Temperature." Its footer shows a 2018 copyright, but the book's front page gives a publication date of January 1, 2021, so 2021 is used. [15] names no author or date on the page; the university comes from the web address.
- **Names.** References 3, 5, 9, 15, 18, 20 and 22 name a hospital or university because APA needs them.
- **No direct source line:** general nursing actions, "same signs, now with low pressure," individual oxygen targets, and the question scenarios. These need clinical review.
- **Early or late signs.** [18] grades severity, not timing. The two-column split is a simplification.

Answer letters: C, B, D, A, D, B.
