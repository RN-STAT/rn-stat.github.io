/*
 * STAT-RN Next Gen case studies. Plain JavaScript, no dependencies.
 * Unfolding 6-item cases with a patient chart and NGN-style scoring:
 *   select-all and highlight: +/- (each right pick +1, each wrong pick -1, never below 0)
 *   matrix, drop-down and bowtie: 0/1 for each row, blank or slot
 * Results save on this device in localStorage ("statrn-ngn").
 */
(function () {
  'use strict';
  var STEPS = ['Recognize cues', 'Analyze cues', 'Prioritize hypotheses', 'Generate solutions', 'Take action', 'Evaluate outcomes'];
  var KEY = 'statrn-ngn';

  /* ------------------------------------------------------------------ cases */
  var CASES = [
    {
      id: 'sepsis', course: 'Med-Surg I', title: 'Pneumonia that turns into sepsis', video: 'sepsis',
      who: 'A 72-year-old client, 70 kg, admitted yesterday with community-acquired pneumonia. Medical unit, 0800.',
      chart: {
        notes: [
          { at: 0, time: '0800', text: 'Client admitted yesterday with community-acquired pneumonia. Daughter at bedside says the client "isn\'t making sense today." Oriented to person only; daughter reports the client is normally oriented x4. Skin warm and flushed. Crackles in the right lower lobe. Productive cough with yellow-green sputum. Voided 100 mL since 0200. Rates pleuritic chest pain 3/10.' },
          { at: 4, time: '1100', text: '2,100 mL of 0.9% sodium chloride infused. Blood cultures x2 drawn at 0835, before the first antibiotic dose at 0850. Client still oriented to person only. Urine output 15 mL/h for the last 2 hours.' },
          { at: 5, time: '1500', text: 'Norepinephrine infusing per protocol. Client oriented x4 and asking for the daughter. Urine output 40 mL/h. Coughing up thick sputum; needs encouragement to cough and deep breathe.' }
        ],
        vitals: [
          { at: 0, time: '0800', rows: [['Temperature', '39.2 °C (102.6 °F)'], ['Heart rate', '118/min'], ['Respirations', '26/min'], ['Blood pressure', '86/50 mm Hg (MAP 62)'], ['SpO₂', '90% on 2 L nasal cannula']] },
          { at: 4, time: '1100', rows: [['Temperature', '39.0 °C (102.2 °F)'], ['Heart rate', '112/min'], ['Respirations', '24/min'], ['Blood pressure', '84/48 mm Hg (MAP 60)'], ['SpO₂', '91% on 2 L nasal cannula']] },
          { at: 5, time: '1500', rows: [['Temperature', '38.9 °C (102.0 °F)'], ['Heart rate', '96/min'], ['Respirations', '22/min'], ['Blood pressure', '108/62 mm Hg (MAP 77)'], ['SpO₂', '88% on 2 L nasal cannula']] }
        ],
        labs: [
          { at: 0, time: '0700', rows: [['WBC', '18,500/mm³ (5,000–10,000)'], ['Lactate', '3.1 mmol/L (< 2)'], ['Creatinine', '1.6 mg/dL (baseline 0.9)'], ['Glucose', '168 mg/dL (70–110)'], ['Platelets', '210,000/mm³ (150,000–400,000)']] },
          { at: 4, time: '1045', rows: [['Lactate (repeat)', '3.4 mmol/L (< 2)']] },
          { at: 5, time: '1445', rows: [['Lactate (repeat)', '1.8 mmol/L (< 2)']] }
        ],
        orders: [
          { at: 3, text: 'Blood cultures x2 now, before antibiotics. Lactate now; repeat in 2–4 hours if over 2. 0.9% sodium chloride 30 mL/kg IV (2,100 mL) over 3 hours. Piperacillin-tazobactam IV within 1 hour. Norepinephrine per protocol if MAP stays below 65 after fluids. Notify the provider for MAP below 65 or urine output below 30 mL/h.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 0800 nurse\'s note. Highlight the findings that need immediate follow-up.',
          parts: ['Client admitted yesterday with ', ['community-acquired pneumonia', 0], '. Daughter says the client ', ['"isn\'t making sense today"', 1], '. ', ['Oriented to person only', 1], '; normally oriented x4. ', ['Crackles in the right lower lobe', 0], '. ', ['Productive cough with yellow-green sputum', 0], '. ', ['Voided 100 mL since 0200', 1], '. ', ['Rates pleuritic chest pain 3/10', 0], '.'],
          why: 'New confusion is a change from baseline and a sign of poor brain perfusion. 100 mL in 6 hours is about 17 mL/h, below 0.5 mL/kg/h (35 mL/h for 70 kg), so the kidneys are underperfused. Crackles, colored sputum and mild pleuritic pain are expected with pneumonia.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence using the chart.',
          text: 'The client is most likely developing {0}, shown by {1} along with the low blood pressure and new confusion.',
          blanks: [[['sepsis', 'a pulmonary embolism', 'heart failure', 'dehydration only'], 0], [['a lactate of 3.1 mmol/L', 'a glucose of 168 mg/dL', 'crackles in the right lower lobe', 'a platelet count of 210,000'], 0]],
          why: 'Infection plus organ dysfunction is sepsis. A lactate above 2 means tissues are not getting enough oxygen. Stress raises glucose, and crackles fit the pneumonia, but neither shows organ dysfunction. Platelets are normal.' },
        { kind: 'bowtie', prompt: 'Complete the bowtie. Pick the condition the client is most likely developing, 2 actions to take, and 2 parameters to monitor.',
          cond: ['Sepsis with hypotension', 'Pulmonary embolism', 'Acute heart failure', 'Pneumothorax'], condAns: 0,
          act: ['Draw blood cultures before the first antibiotic dose', 'Infuse a 30 mL/kg crystalloid bolus', 'Restrict IV fluids', 'Give furosemide IV', 'Hold the antibiotic until cultures result'], actAns: [0, 1],
          mon: ['Mean arterial pressure', 'Serum lactate', 'Hemoglobin A1c', 'Serum amylase', 'Weekly weight'], monAns: [0, 1],
          why: 'Sepsis care starts with cultures, then antibiotics within 1 hour, plus 30 mL/kg of crystalloid for hypotension. Watch the MAP (goal 65 or higher) and repeat the lactate to see if perfusion improves. Holding fluids or giving a diuretic would worsen the low blood pressure.' },
        { kind: 'sata', prompt: 'The provider writes new orders (see Orders). Which actions should the nurse take in the first hour? Select all that apply.',
          opts: [['Draw 2 sets of blood cultures', 1], ['Start the IV antibiotic after the cultures are drawn', 1], ['Begin the 0.9% sodium chloride bolus', 1], ['Wait for the culture results before giving the antibiotic', 0], ['Send the lactate level', 1], ['Restrict fluids to prevent fluid overload', 0], ['Place the client flat with no pillow for 2 hours', 0]],
          why: 'The hour-1 bundle is: lactate, blood cultures before antibiotics, broad-spectrum antibiotics, and 30 mL/kg crystalloid for hypotension or lactate of 4 or more. Each hour of antibiotic delay raises the death rate, so don\'t wait for culture results.' },
        { kind: 'matrix', prompt: 'It is 1100. Review the new note, vitals and lactate. For each action, choose whether it is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Notify the provider that the MAP is still below 65', 0], ['Prepare to start norepinephrine per protocol', 0], ['Give furosemide for the low urine output', 1], ['Stop the antibiotic until the cultures result', 1], ['Repeat the lactate as ordered', 0]],
          why: 'The MAP stays below 65 after the full fluid bolus, so the client needs a vasopressor such as norepinephrine. Low urine output here comes from poor perfusion, not fluid overload, so a diuretic would make it worse. Never stop antibiotics to wait for cultures.' },
        { kind: 'matrix', prompt: 'It is 1500. For each finding, choose whether it shows the client has improved or has not improved.',
          cols: ['Improved', 'Not improved'],
          rows: [['MAP 77 mm Hg', 0], ['Lactate 1.8 mmol/L', 0], ['Urine output 40 mL/h', 0], ['Oriented x4', 0], ['Temperature 38.9 °C', 1], ['SpO₂ 88% on 2 L', 1]],
          why: 'Perfusion has improved: MAP above 65, lactate below 2, urine output above 0.5 mL/kg/h and orientation back to baseline. The fever persists, and the SpO₂ dropped from 91% to 88%, so oxygenation needs follow-up (report it, raise oxygen per order, and help the client cough and deep breathe).' }
      ]
    },
    {
      id: 'preeclampsia', course: 'OB', title: 'Headache at 34 weeks', video: 'ob-preeclampsia',
      who: 'A 28-year-old G1P0 client at 34 weeks of gestation comes to labor and delivery triage. 0900.',
      chart: {
        notes: [
          { at: 0, time: '0900', text: 'Client reports a headache since this morning that did not go away with acetaminophen, and "seeing spots." Mild swelling of both ankles. Fetal movement felt this morning. Denies contractions, leaking fluid or vaginal bleeding. Deep tendon reflexes 3+ with no clonus. Lungs clear.' },
          { at: 4, time: '1400', text: 'Magnesium sulfate 4 g IV loading dose given at 1000, then 2 g/h. Client now very drowsy, hard to rouse. Knee and biceps reflexes absent. Urine output 20 mL/h for the last 2 hours.' },
          { at: 5, time: '1700', text: 'Infusion restarted at a lower rate per the provider after the repeat level. Client awake and talking. Reports new pain under the right ribs.' }
        ],
        vitals: [
          { at: 0, time: '0900', rows: [['Blood pressure', '168/112 mm Hg; repeat at 0915: 166/110'], ['Heart rate', '92/min'], ['Respirations', '18/min'], ['SpO₂', '98% on room air'], ['Fetal heart rate', '140/min, moderate variability']] },
          { at: 4, time: '1400', rows: [['Blood pressure', '150/98 mm Hg'], ['Respirations', '10/min'], ['SpO₂', '95% on room air'], ['Fetal heart rate', '135/min, minimal variability']] },
          { at: 5, time: '1700', rows: [['Blood pressure', '148/96 mm Hg'], ['Respirations', '16/min'], ['Deep tendon reflexes', '2+'], ['Urine output', '45 mL/h'], ['Fetal heart rate', '140/min, moderate variability']] }
        ],
        labs: [
          { at: 0, time: '0920', rows: [['Urine protein:creatinine ratio', '0.6 (< 0.3)'], ['Platelets', '135,000/mm³ (150,000–400,000)'], ['AST', '30 units/L (0–35)'], ['Creatinine', '0.8 mg/dL (0.5–1.1)']] },
          { at: 4, time: '1400', rows: [['Magnesium', '9.6 mg/dL (therapeutic 4.8–8.4)']] }
        ],
        orders: [
          { at: 3, text: 'Magnesium sulfate 4 g IV over 20 minutes, then 2 g/h. Labetalol 20 mg IV now for BP 160/110 or higher; repeat BP in 10 minutes. Indwelling urinary catheter, strict intake and output. Continuous fetal monitoring. Seizure precautions. Calcium gluconate 1 g IV at the bedside.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 0900 note. Highlight the findings that need immediate follow-up.',
          parts: ['Client reports ', ['a headache since this morning that did not go away with acetaminophen', 1], ', and ', ['"seeing spots"', 1], '. ', ['Mild swelling of both ankles', 0], '. ', ['Fetal movement felt this morning', 0], '. ', ['Denies contractions, leaking fluid or vaginal bleeding', 0], '. ', ['Deep tendon reflexes 3+', 1], ' with no clonus. ', ['Lungs clear', 0], '.'],
          why: 'A headache that doesn\'t respond to medicine and visual changes are severe features of preeclampsia. Hyperreflexia shows central nervous system irritability. Mild ankle edema is common in late pregnancy, and the other findings are reassuring.' },
        { kind: 'matrix', prompt: 'For each finding, choose whether it is a severe feature of preeclampsia.',
          cols: ['Severe feature', 'Not a severe feature'],
          rows: [['BP 168/112 mm Hg on 2 readings', 0], ['Headache that doesn\'t respond to medicine', 0], ['Seeing spots', 0], ['Protein:creatinine ratio 0.6', 1], ['Platelets 135,000/mm³', 1], ['Mild ankle swelling', 1]],
          why: 'Severe features include BP 160/110 or higher, new headache that doesn\'t respond to medicine, visual changes, platelets below 100,000, doubled liver enzymes, creatinine above 1.1, and pulmonary edema. Proteinuria helps diagnose preeclampsia but is not a severe feature.' },
        { kind: 'cloze', prompt: 'Complete the sentence.',
          text: 'The client is at highest risk for {0} and for {1}.',
          blanks: [[['an eclamptic seizure', 'gestational diabetes', 'placenta previa', 'postpartum depression'], 0], [['placental abruption', 'polyhydramnios', 'Rh sensitization', 'a urinary tract infection'], 0]],
          why: 'Severe-range blood pressure with CNS signs (headache, visual changes, hyperreflexia) points to an impending eclamptic seizure. Severe hypertension also raises the risk of placental abruption, stroke and HELLP syndrome.' },
        { kind: 'sata', prompt: 'Review the new orders. Which actions should the nurse plan? Select all that apply.',
          opts: [['Start magnesium sulfate as ordered', 1], ['Give labetalol for the severe-range blood pressure', 1], ['Keep the room dim and quiet with suction and oxygen at the bedside', 1], ['Insert the indwelling catheter and track hourly output', 1], ['Give methylergonovine to prevent bleeding', 0], ['Encourage the client to walk in the hallway', 0], ['Check reflexes and respirations on a schedule', 1]],
          why: 'Magnesium prevents seizures, and severe-range BP should be treated within 30–60 minutes. Magnesium leaves the body through the kidneys, so output matters. Methylergonovine raises blood pressure and is contraindicated in hypertension. The client stays on bed rest with seizure precautions.' },
        { kind: 'matrix', prompt: 'It is 1400. Review the new note, vitals and magnesium level. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Stop the magnesium infusion', 0], ['Prepare calcium gluconate 1 g IV as ordered', 0], ['Notify the provider', 0], ['Increase the infusion to 3 g/h', 1], ['Leave the client to find the charge nurse', 1]],
          why: 'Respirations of 10, absent reflexes, low urine output and a level above 8.4 mg/dL mean magnesium toxicity. Stop the infusion, give the antidote (calcium gluconate) as ordered, and call the provider. Stay with the client; use the call light to get help.' },
        { kind: 'matrix', prompt: 'It is 1700. For each finding, choose whether the treatment has been effective or not effective.',
          cols: ['Effective', 'Not effective'],
          rows: [['Respirations 16/min', 0], ['Reflexes 2+', 0], ['Urine output 45 mL/h', 0], ['BP 148/96 mm Hg', 0], ['New pain under the right ribs', 1]],
          why: 'Breathing, reflexes and output are back in safe ranges, and the BP is no longer in the severe range. New right upper quadrant or epigastric pain can mean liver involvement (HELLP syndrome or a liver capsule stretch). Report it right away.' }
      ]
    },
    {
      id: 'bronchiolitis', course: 'Peds', title: 'Infant with RSV bronchiolitis', video: 'peds-respiratory-distress',
      who: 'A 4-month-old, 6.2 kg, brought to the emergency department by a parent. 1000.',
      chart: {
        notes: [
          { at: 0, time: '1000', text: 'Parent reports 3 days of runny nose and cough. Infant took about half of the usual bottles today, with 2 wet diapers in the last 24 hours. Fussy but consolable. Nasal flaring and subcostal retractions. Wheezes and fine crackles in both lungs. Anterior fontanel soft and flat. Capillary refill 3 seconds. RSV test positive.' },
          { at: 4, time: '1600', text: 'On 2 L nasal cannula. Infant now lethargic and grunting, with head bobbing and deep retractions. Refused the last bottle.' },
          { at: 5, time: '1900', text: 'On heated high-flow nasal cannula and IV fluids. Mild subcostal retractions. Calmer; sleeping between cares. 3 wet diapers since 1600.' }
        ],
        vitals: [
          { at: 0, time: '1000', rows: [['Temperature', '38.1 °C (100.6 °F)'], ['Heart rate', '168/min'], ['Respirations', '64/min'], ['SpO₂', '88% on room air'], ['Weight', '6.2 kg']] },
          { at: 4, time: '1600', rows: [['Heart rate', '182/min'], ['Respirations', '78/min'], ['SpO₂', '85% on 2 L nasal cannula']] },
          { at: 5, time: '1900', rows: [['Heart rate', '170/min'], ['Respirations', '48/min'], ['SpO₂', '94% on high-flow nasal cannula'], ['Temperature', '38.0 °C (100.4 °F)']] }
        ],
        labs: [
          { at: 0, time: '1015', rows: [['RSV', 'Positive'], ['Sodium', '146 mEq/L (135–145)']] }
        ],
        orders: [
          { at: 3, text: 'Contact precautions. Oxygen to keep SpO₂ 90% or higher. Nasal suction before feeds and as needed. Continuous pulse oximetry and cardiorespiratory monitoring. IV fluids if not feeding enough. Strict intake and output, weigh diapers.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 1000 note. Highlight the findings that need immediate follow-up.',
          parts: ['Parent reports ', ['3 days of runny nose and cough', 0], '. Infant ', ['took about half of the usual bottles', 1], ' today, with ', ['2 wet diapers in the last 24 hours', 1], '. ', ['Fussy but consolable', 0], '. ', ['Nasal flaring', 1], ' and ', ['subcostal retractions', 1], '. Wheezes and fine crackles in both lungs. ', ['Anterior fontanel soft and flat', 0], '.'],
          why: 'Poor intake and few wet diapers point to dehydration (expect at least 4–6 wet diapers a day). Nasal flaring and retractions are signs of increased work of breathing. A cold leading into bronchiolitis, a consolable infant and a flat fontanel are expected or reassuring.' },
        { kind: 'matrix', prompt: 'For each finding, choose what it most likely shows.',
          cols: ['Respiratory distress', 'Dehydration', 'Expected with a cold'],
          rows: [['Respirations 64/min with retractions', 0], ['SpO₂ 88% on room air', 0], ['2 wet diapers in 24 hours', 1], ['Capillary refill 3 seconds', 1], ['Runny nose', 2]],
          why: 'An infant\'s normal respiratory rate is about 30–60. A rate of 64 with retractions and SpO₂ below 90% shows distress. Few wet diapers and delayed capillary refill (normal under 2 seconds) show fluid loss. Congestion comes with the viral illness.' },
        { kind: 'bowtie', prompt: 'Complete the bowtie: the most likely condition, 2 actions to take, and 2 parameters to monitor.',
          cond: ['Bronchiolitis with respiratory distress', 'Croup', 'Asthma exacerbation', 'Foreign-body aspiration'], condAns: 0,
          act: ['Suction the nose before feeds', 'Give oxygen to keep SpO₂ 90% or higher', 'Give albuterol every 4 hours', 'Give an oral corticosteroid', 'Push full bottle feeds quickly'], actAns: [0, 1],
          mon: ['SpO₂ and work of breathing', 'Wet diapers and intake', 'Peak expiratory flow', 'Blood glucose every hour', 'Head circumference'], monAns: [0, 1],
          why: 'Bronchiolitis care is supportive: clear the nose (infants breathe through the nose), give oxygen for SpO₂ below 90%, and keep the infant hydrated. Routine albuterol and steroids aren\'t recommended for bronchiolitis. Peak flow isn\'t possible in an infant.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse include in the plan? Select all that apply.',
          opts: [['Use contact precautions', 1], ['Keep continuous pulse oximetry on', 1], ['Cluster care so the infant can rest', 1], ['Weigh diapers and track intake', 1], ['Give an over-the-counter cough syrup', 0], ['Give amoxicillin for the RSV', 0], ['Suction the nose before feeds', 1]],
          why: 'RSV spreads by contact, so use contact precautions and good hand hygiene. Clustering care saves energy for breathing and feeding. Cough and cold medicines aren\'t safe for infants, and antibiotics don\'t treat viruses.' },
        { kind: 'matrix', prompt: 'It is 1600. Review the new note and vitals. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Call the rapid response team', 0], ['Suction the nose', 0], ['Prepare for high-flow nasal cannula', 0], ['Offer a bottle to help the infant calm down', 1], ['Recheck the vitals in 1 hour', 1]],
          why: 'Grunting, head bobbing, lethargy, a rising rate and SpO₂ of 85% on oxygen are signs of impending respiratory failure. Get help now, clear the airway, and prepare to escalate support. Hold oral feeds: with a rate this high, the infant can aspirate.' },
        { kind: 'matrix', prompt: 'It is 1900. For each finding, choose whether the infant has improved or not improved.',
          cols: ['Improved', 'Not improved'],
          rows: [['Respirations 48/min', 0], ['SpO₂ 94%', 0], ['Mild retractions', 0], ['3 wet diapers since 1600', 0], ['Heart rate 170/min', 1]],
          why: 'Breathing, oxygenation and work of breathing have improved, and output is back. A heart rate of 170 is still above normal for an infant at rest (about 100–160), so keep watching for fever, pain and fluid needs.' }
      ]
    },
    {
      id: 'dka', course: 'Med-Surg II', title: 'Vomiting with type 1 diabetes', video: 'dka',
      who: 'A 19-year-old client with type 1 diabetes, 60 kg, brought to the emergency department by a roommate. 2200.',
      chart: {
        notes: [
          { at: 0, time: '2200', text: 'Roommate says the client ran out of insulin 2 days ago. Vomiting since last night, with belly pain. Says "I can\'t stop peeing and drinking water." Drowsy but answers questions. Fruity breath odor. Deep, rapid respirations. Dry mucous membranes. Plays intramural soccer. Allergic to penicillin.' },
          { at: 4, time: '0200', text: 'Insulin infusion running at 0.1 unit/kg/h. 2 L of 0.9% sodium chloride given. Client more alert. Urine output 60 mL/h.' },
          { at: 5, time: '1000', text: 'Client alert and oriented, eating breakfast. Basal insulin given. Client says, "When I can\'t eat, I just skip my insulin so I don\'t go low."' }
        ],
        vitals: [
          { at: 0, time: '2200', rows: [['Heart rate', '124/min'], ['Blood pressure', '98/60 mm Hg'], ['Respirations', '30/min, deep'], ['Temperature', '37.2 °C (99 °F)']] },
          { at: 4, time: '0200', rows: [['Heart rate', '104/min'], ['Blood pressure', '112/70 mm Hg'], ['Respirations', '22/min']] },
          { at: 5, time: '1000', rows: [['Heart rate', '84/min'], ['Blood pressure', '118/74 mm Hg'], ['Respirations', '16/min']] }
        ],
        labs: [
          { at: 0, time: '2215', rows: [['Glucose', '486 mg/dL (70–110)'], ['pH', '7.18 (7.35–7.45)'], ['Bicarbonate', '10 mEq/L (22–26)'], ['Potassium', '5.6 mEq/L (3.5–5.0)'], ['Sodium', '131 mEq/L (135–145)'], ['Anion gap', '24 (8–12)'], ['Serum ketones', 'Positive']] },
          { at: 4, time: '0200', rows: [['Glucose', '230 mg/dL'], ['Potassium', '3.1 mEq/L'], ['pH', '7.26'], ['Bicarbonate', '15 mEq/L'], ['Anion gap', '17']] },
          { at: 5, time: '1000', rows: [['pH', '7.36'], ['Bicarbonate', '23 mEq/L'], ['Anion gap', '11'], ['Potassium', '4.2 mEq/L'], ['Glucose', '164 mg/dL']] }
        ],
        orders: [
          { at: 3, text: '0.9% sodium chloride 1 L/h IV. Regular insulin infusion 0.1 unit/kg/h; do not start if potassium is below 3.3. Glucose every hour. Potassium and other electrolytes every 2 hours. Add dextrose when glucose reaches 250 mg/dL. Add potassium to IV fluids when potassium is below 5.0.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 2200 note. Highlight the findings that need immediate follow-up.',
          parts: ['Roommate says the client ', ['ran out of insulin 2 days ago', 1], '. Vomiting since last night, with belly pain. ', ['Drowsy', 1], ' but answers questions. Fruity breath odor. ', ['Deep, rapid respirations', 1], '. ', ['Dry mucous membranes', 1], '. ', ['Plays intramural soccer', 0], '. ', ['Allergic to penicillin', 0], '.'],
          why: 'No insulin for 2 days in type 1 diabetes leads to ketoacidosis. Drowsiness, Kussmaul breathing and dry membranes show acidosis and fluid loss. Activity level and a penicillin allergy don\'t need follow-up right now.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentences using the labs.',
          text: 'These findings are consistent with {0} because of {1}. The deep, rapid breathing helps {2}.',
          blanks: [[['diabetic ketoacidosis (DKA)', 'hyperosmolar hyperglycemic state (HHS)', 'hypoglycemia', 'gastroenteritis'], 0], [['a pH of 7.18 with positive ketones', 'a glucose over 400 alone', 'a sodium of 131', 'a heart rate of 124'], 0], [['blow off CO₂ to raise the pH', 'hold on to CO₂', 'raise oxygen levels', 'lower the potassium'], 0]],
          why: 'DKA = high glucose + ketones + metabolic acidosis (pH below 7.30, low bicarbonate, high anion gap). HHS has much higher glucose with little or no ketones or acidosis. Kussmaul breathing is respiratory compensation for metabolic acidosis.' },
        { kind: 'bowtie', prompt: 'Complete the bowtie: the condition, 2 actions to take first, and 2 parameters to monitor.',
          cond: ['Diabetic ketoacidosis', 'Hyperosmolar hyperglycemic state', 'Hypoglycemia', 'Gastroenteritis'], condAns: 0,
          act: ['Infuse 0.9% sodium chloride', 'Start a regular insulin infusion once potassium is 3.3 or higher', 'Give insulin glargine only', 'Give sodium bicarbonate', 'Restrict fluids'], actAns: [0, 1],
          mon: ['Glucose every hour', 'Potassium every 2 hours', 'Hemoglobin A1c', 'Lipid panel', 'Weekly weight'], monAns: [0, 1],
          why: 'Fluids come first to restore volume, then an IV regular insulin infusion stops ketone production. Insulin pushes potassium into cells, so potassium can drop fast. Bicarbonate is only considered for a pH below 7.0. A1c and lipids don\'t guide acute care.' },
        { kind: 'matrix', prompt: 'Review the orders. For each item, choose whether the nurse should anticipate it.',
          cols: ['Anticipated', 'Not anticipated'],
          rows: [['Regular insulin infusion at 0.1 unit/kg/h', 0], ['Add dextrose to the IV fluids when glucose reaches about 250 mg/dL', 0], ['Add potassium to the IV fluids once potassium is below 5.0', 0], ['Sodium bicarbonate IV push for the pH of 7.18', 1], ['Stop the insulin infusion once glucose is below 200 mg/dL', 1]],
          why: 'Glucose falls faster than ketones clear. Add dextrose and keep the insulin running until the anion gap closes and the acidosis resolves, then overlap with basal insulin before stopping the drip. Potassium is replaced early because levels drop with insulin. Bicarbonate isn\'t used at pH 7.18.' },
        { kind: 'matrix', prompt: 'It is 0200. Review the new labs. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Pause the insulin infusion and notify the provider', 0], ['Give potassium replacement as ordered', 0], ['Change to IV fluids with dextrose as ordered', 0], ['Stop all IV fluids because glucose is below 250', 1], ['Give an IV bolus of insulin', 1]],
          why: 'Potassium of 3.1 is below 3.3: hold insulin and replace potassium first, because more insulin would drive potassium lower and risk dysrhythmias. Glucose of 230 needs dextrose added, not fluids stopped, so insulin can keep clearing ketones.' },
        { kind: 'matrix', prompt: 'It is 1000. For each finding, choose whether the treatment has been effective or not effective.',
          cols: ['Effective', 'Not effective'],
          rows: [['pH 7.36', 0], ['Anion gap 11', 0], ['Potassium 4.2 mEq/L', 0], ['Alert and oriented, eating', 0], ['"When I can\'t eat, I just skip my insulin"', 1]],
          why: 'The acidosis has resolved and the client is stable. The statement shows a teaching need: never skip basal insulin on sick days. Check glucose more often, keep drinking fluids, check ketones, and call the provider for vomiting or high ketones.' }
      ]
    }
  ];

  /* ---------------------------------------------------------------- more cases */
  CASES = CASES.concat([
    {
      id: 'pph', course: 'OB', title: 'Heavy bleeding after birth', video: 'ob-postpartum-hemorrhage', links: [['ob-maternal-newborn', 10]],
      who: 'A 32-year-old G3P3 client, 1 hour after a vaginal birth of a 4.3 kg (9 lb 8 oz) baby after an 18-hour labor with oxytocin. History: mild asthma. 1300.',
      chart: {
        notes: [
          { at: 0, time: '1300', text: 'Fundus boggy, 2 cm above the umbilicus and deviated to the right. Saturated a peripad in 15 minutes. Has not voided since the birth. Client says she feels "a little lightheaded." Breastfed for 20 minutes after birth. Second-degree laceration repaired; small amount of perineal swelling.' },
          { at: 4, time: '1400', text: 'Fundus firmed with massage, then became boggy again. Bladder emptied with a straight catheter (450 mL). Quantified blood loss now 1,200 mL. Client pale, cool and clammy, and says "something is wrong."' },
          { at: 5, time: '1700', text: 'Methylergonovine and tranexamic acid given. 2 units of packed red blood cells transfused. Fundus firm, midline, at the umbilicus. Lochia rubra, small.' }
        ],
        vitals: [
          { at: 0, time: '1300', rows: [['Blood pressure', '108/68 mm Hg (prenatal 118/74)'], ['Heart rate', '104/min'], ['Respirations', '20/min'], ['Temperature', '37.4 °C (99.3 °F)'], ['SpO₂', '98% on room air']] },
          { at: 4, time: '1400', rows: [['Blood pressure', '88/52 mm Hg'], ['Heart rate', '128/min'], ['Respirations', '24/min'], ['SpO₂', '96% on room air']] },
          { at: 5, time: '1700', rows: [['Blood pressure', '112/70 mm Hg'], ['Heart rate', '92/min'], ['Pad count', '1 pad in 2 hours'], ['Urine output', '15 mL/h for 2 hours']] }
        ],
        labs: [
          { at: 0, time: 'Admission', rows: [['Hemoglobin', '11.8 g/dL (before birth)'], ['Platelets', '220,000/mm³'], ['Blood type', 'O positive']] },
          { at: 4, time: '1400', rows: [['Hemoglobin', '8.1 g/dL'], ['Type and crossmatch', '2 units ready']] }
        ],
        orders: [
          { at: 3, text: 'Oxytocin 30 units in 500 mL at 125 mL/h; may increase per protocol. Fundal massage. Quantify blood loss. Methylergonovine 0.2 mg IM if bleeding continues and BP below 140/90. Carboprost 250 mcg IM per protocol (check contraindications). Tranexamic acid 1 g IV. Second large-bore IV. Type and crossmatch 2 units.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 1300 note. Highlight the findings that need immediate follow-up.',
          parts: [['Fundus boggy', 1], ', 2 cm above the umbilicus and ', ['deviated to the right', 1], '. ', ['Saturated a peripad in 15 minutes', 1], '. Has not voided since the birth. Client feels ', ['"a little lightheaded"', 1], '. ', ['Breastfed for 20 minutes after birth', 0], '. ', ['Second-degree laceration repaired', 0], '; ', ['small amount of perineal swelling', 0], '.'],
          why: 'A boggy fundus and a pad soaked in 15 minutes mean heavy bleeding. A fundus pushed to one side usually means a full bladder, which keeps the uterus from contracting. Lightheadedness can be an early sign of blood loss. Breastfeeding helps (it releases oxytocin), and a repaired laceration with mild swelling is expected.' },
        { kind: 'matrix', prompt: 'For each finding, choose what it points to.',
          cols: ['Hemorrhage', 'Full bladder', 'Expected after birth'],
          rows: [['Boggy fundus', 0], ['Pad soaked in 15 minutes', 0], ['Heart rate 104/min', 0], ['Fundus deviated to the right', 1], ['Temperature 37.4 °C', 2], ['Mild perineal swelling', 2]],
          why: 'Tachycardia is an early sign of blood loss; BP often stays normal until a large loss. A displaced fundus points to a full bladder. A temperature up to 38 °C in the first 24 hours can come from dehydration after labor.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The client is most likely experiencing {0}, as shown by {1}.',
          blanks: [[['postpartum hemorrhage from uterine atony', 'bleeding from a cervical laceration', 'a normal amount of lochia', 'a uterine infection'], 0], [['a boggy fundus with heavy bleeding', 'the repaired laceration', 'a temperature of 37.4 °C', 'breastfeeding after birth'], 0]],
          why: 'Atony (the uterus not contracting) causes most postpartum hemorrhages. Risk factors here: a large baby, a long labor and oxytocin use. Bleeding with a firm fundus would point to a laceration instead.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse take now? Select all that apply.',
          opts: [['Massage the fundus until it is firm', 1], ['Empty the bladder', 1], ['Increase the oxytocin infusion per protocol', 1], ['Weigh pads to quantify blood loss', 1], ['Stop breastfeeding for 24 hours', 0], ['Place the client in high Fowler\'s position', 0], ['Start a second large-bore IV', 1]],
          why: 'Massage, an empty bladder and oxytocin help the uterus contract. Weighing pads gives a real number (1 g = 1 mL). Breastfeeding releases oxytocin, so it helps. If she becomes hypotensive, keep her flat with legs raised rather than sitting up.' },
        { kind: 'matrix', prompt: 'It is 1400. Review the new note, vitals and labs. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Activate the hemorrhage protocol and call the provider', 0], ['Give methylergonovine 0.2 mg IM as ordered', 0], ['Give carboprost as ordered', 1], ['Prepare to transfuse packed red blood cells', 0], ['Give tranexamic acid as ordered', 0], ['Sit the client upright to help her breathe', 1]],
          why: 'A blood loss of 1,000 mL or more with signs of shock is a hemorrhage emergency. Methylergonovine is safe here because her BP is low, not high. Carboprost can cause bronchospasm, so it is avoided in asthma. Tranexamic acid works best within 3 hours of birth.' },
        { kind: 'matrix', prompt: 'It is 1700. For each finding, choose whether the client has improved or not improved.',
          cols: ['Improved', 'Not improved'],
          rows: [['Fundus firm and midline at the umbilicus', 0], ['1 pad in 2 hours', 0], ['BP 112/70 mm Hg', 0], ['Heart rate 92/min', 0], ['Urine output 15 mL/h', 1]],
          why: 'The uterus is contracting and bleeding has slowed. Urine output below 30 mL/h shows the kidneys are still underperfused after a large blood loss. Report it and keep tracking intake and output.' }
      ]
    },
    {
      id: 'digoxin', course: 'Pharmacology', title: 'Seeing halos on digoxin', video: 'digoxin', links: [['pharmacology', 4], ['med-surg-1', 6]],
      who: 'A 78-year-old client with heart failure and atrial fibrillation. Takes digoxin 0.25 mg daily, furosemide 40 mg twice a day and lisinopril. Medical unit, 1000.',
      chart: {
        notes: [
          { at: 0, time: '1000', text: 'Admitted with 3 days of nausea and poor appetite. Says lights have "yellow-green halos." Daughter says the client has been confused since yesterday. Takes all pills with breakfast. Walks with a cane. Trace ankle edema, less than last month.' },
          { at: 4, time: '1600', text: 'Monitor alarm. Client dizzy and pale. Rhythm shows complete heart block.' },
          { at: 5, time: 'Next day', text: 'Digoxin immune fab given yesterday. Nausea gone; no halos. Client says, "If I miss a digoxin, I\'ll just take 2 the next day."' }
        ],
        vitals: [
          { at: 0, time: '1000', rows: [['Apical pulse', '52/min, irregular (counted 1 full minute)'], ['Blood pressure', '104/62 mm Hg'], ['Respirations', '18/min'], ['SpO₂', '95% on room air'], ['Weight', '2 kg less than 3 days ago']] },
          { at: 4, time: '1600', rows: [['Heart rate', '36/min'], ['Blood pressure', '78/44 mm Hg'], ['SpO₂', '93% on room air']] },
          { at: 5, time: 'Next day', rows: [['Heart rate', '72/min, irregular'], ['Blood pressure', '118/70 mm Hg']] }
        ],
        labs: [
          { at: 0, time: '0930', rows: [['Digoxin level', '2.8 ng/mL (0.5–2.0)'], ['Potassium', '2.9 mEq/L (3.5–5.0)'], ['Magnesium', '1.5 mg/dL (1.7–2.2)'], ['Creatinine', '1.8 mg/dL (baseline 1.1)'], ['Sodium', '138 mEq/L (135–145)']] },
          { at: 5, time: 'Next day', rows: [['Potassium', '4.0 mEq/L'], ['Magnesium', '2.0 mg/dL'], ['Creatinine', '1.3 mg/dL']] }
        ],
        orders: [
          { at: 3, text: 'Hold digoxin. Hold furosemide. Potassium chloride 10 mEq IV over 1 hour x 4 doses by infusion pump. Magnesium sulfate 2 g IV. Continuous cardiac monitoring. Repeat electrolytes and digoxin level in 6 hours. Digoxin immune fab per pharmacy for a life-threatening dysrhythmia.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 1000 note. Highlight the findings that need immediate follow-up.',
          parts: ['Admitted with ', ['3 days of nausea and poor appetite', 1], '. Says lights have ', ['"yellow-green halos"', 1], '. ', ['Confused since yesterday', 1], '. ', ['Takes all pills with breakfast', 0], '. ', ['Walks with a cane', 0], '. ', ['Trace ankle edema, less than last month', 0], '.'],
          why: 'Nausea, loss of appetite, visual changes (yellow-green halos, blurred vision) and confusion are classic signs of digoxin toxicity. Older adults often show GI and neuro signs first. Taking pills with breakfast and less edema don\'t need urgent action.' },
        { kind: 'matrix', prompt: 'For each finding, choose whether it raises the risk of digoxin toxicity.',
          cols: ['Raises the risk', 'Does not raise the risk'],
          rows: [['Potassium 2.9 mEq/L', 0], ['Magnesium 1.5 mg/dL', 0], ['Creatinine 1.8 mg/dL', 0], ['Age 78', 0], ['SpO₂ 95%', 1], ['Sodium 138 mEq/L', 1]],
          why: 'Low potassium and low magnesium make the heart more sensitive to digoxin. Digoxin leaves through the kidneys, so a rising creatinine lets it build up. Older adults clear it more slowly. Normal sodium and SpO₂ don\'t change the risk.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The client\'s symptoms are most likely caused by {0}, made worse by {1}.',
          blanks: [[['digoxin toxicity', 'a heart failure flare', 'a stroke', 'food poisoning'], 0], [['low potassium from the furosemide', 'the lisinopril raising sodium', 'taking pills with food', 'using a cane'], 0]],
          why: 'Loop diuretics like furosemide waste potassium and magnesium. Low potassium is the most common trigger for digoxin toxicity, even when the dose hasn\'t changed.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse take? Select all that apply.',
          opts: [['Hold the digoxin', 1], ['Start continuous cardiac monitoring', 1], ['Give IV potassium by infusion pump, no faster than ordered', 1], ['Give potassium chloride IV push to correct it fast', 0], ['Give the digoxin with food to ease the nausea', 0], ['Hold the next furosemide dose as ordered', 1], ['Encourage a high-sodium diet', 0]],
          why: 'Never give potassium IV push: it can stop the heart. Use a pump, usually no faster than 10 mEq/h on a medical unit. Holding the digoxin and the diuretic stops the buildup while electrolytes are replaced.' },
        { kind: 'matrix', prompt: 'It is 1600. Review the new note and vitals. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Call the rapid response team', 0], ['Prepare digoxin immune fab as ordered', 0], ['Prepare atropine and transcutaneous pacing', 0], ['Give the scheduled 1700 digoxin dose', 1], ['Walk the client to the bathroom', 1]],
          why: 'Complete heart block with a heart rate of 36 and low BP is a life-threatening dysrhythmia from digoxin toxicity. Digoxin immune fab binds the drug. Follow the bradycardia steps while it is prepared. Keep the client in bed.' },
        { kind: 'matrix', prompt: 'It is the next day. For each finding, choose whether the treatment has been effective or not effective.',
          cols: ['Effective', 'Not effective'],
          rows: [['Heart rate 72/min', 0], ['Potassium 4.0 mEq/L', 0], ['No halos, nausea gone', 0], ['BP 118/70 mm Hg', 0], ['"If I miss a digoxin, I\'ll just take 2 the next day."', 1]],
          why: 'The toxicity has resolved. Never double a missed digoxin dose: take it if remembered within about 12 hours, otherwise skip it. Also teach to check the pulse, report nausea or vision changes, and keep potassium-rich foods in the diet while on the diuretic.' }
      ]
    },
    {
      id: 'stroke', course: 'Critical Care', title: 'Sudden slurred speech', video: 'stroke', links: [['med-surg-2', 4], ['critical-care', 8]],
      who: 'A 66-year-old client with hypertension and type 2 diabetes, brought to the emergency department by a spouse. 0850.',
      chart: {
        notes: [
          { at: 0, time: '0850', text: 'Spouse says the client was talking normally at breakfast at 0815, then suddenly had slurred speech and could not lift the right arm. Right facial droop. Wears reading glasses. Had oatmeal for breakfast. Takes metformin. Not on blood thinners.' },
          { at: 4, time: '1015', text: 'Alteplase infusing (started 0945). Family member gave the client a sip of water; client coughed and drooled. Speech still slurred.' },
          { at: 5, time: 'Next day 0800', text: 'Right arm now lifts against gravity. Speech clearer. Failed the bedside swallow screen again this morning: coughed with water. CT shows no bleeding.' }
        ],
        vitals: [
          { at: 0, time: '0850', rows: [['Blood pressure', '196/108 mm Hg'], ['Heart rate', '88/min, irregular'], ['Respirations', '18/min'], ['SpO₂', '96% on room air'], ['NIH Stroke Scale', '12']] },
          { at: 4, time: '1015', rows: [['Blood pressure', '192/112 mm Hg'], ['Heart rate', '84/min'], ['NIH Stroke Scale', '11']] },
          { at: 5, time: 'Next day', rows: [['Blood pressure', '158/88 mm Hg'], ['Heart rate', '80/min'], ['NIH Stroke Scale', '5']] }
        ],
        labs: [
          { at: 0, time: '0855', rows: [['Glucose (point of care)', '142 mg/dL'], ['Platelets', '230,000/mm³'], ['INR', '1.0']] },
          { at: 3, time: '0920', rows: [['CT head without contrast', 'No bleeding']] }
        ],
        orders: [
          { at: 3, text: 'Alteplase 0.9 mg/kg IV (10% bolus, rest over 60 minutes) once BP is below 185/110. Labetalol 10–20 mg IV for BP above 185/110 before alteplase, and above 180/105 after. Neuro checks and BP every 15 minutes. NPO until a swallow screen is passed. No aspirin, anticoagulants, NG tube or IM injections for 24 hours.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 0850 note. Highlight the findings that need immediate follow-up.',
          parts: ['Talking normally at breakfast at 0815, then suddenly had ', ['slurred speech', 1], ' and ', ['could not lift the right arm', 1], '. ', ['Right facial droop', 1], '. ', ['Wears reading glasses', 0], '. ', ['Had oatmeal for breakfast', 0], '. ', ['Takes metformin', 0], '.'],
          why: 'Sudden facial droop, arm weakness and speech changes are stroke signs (BE-FAST). The 0815 time is the "last known well" time, which decides who can get clot-busting drugs. Glasses, breakfast and metformin don\'t need urgent follow-up.' },
        { kind: 'matrix', prompt: 'For each finding, choose whether it is expected with a left-hemisphere stroke.',
          cols: ['Expected', 'Not expected'],
          rows: [['Right arm weakness', 0], ['Right facial droop', 0], ['Trouble speaking (aphasia)', 0], ['Ignoring the left side of the body', 1], ['Impulsive behavior with poor safety awareness', 1]],
          why: 'The left hemisphere controls the right side of the body and, in most people, language. Left-side neglect and impulsiveness are typical of a right-hemisphere stroke.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The priority is to {0} because {1}.',
          blanks: [[['get a CT of the head without contrast', 'give aspirin 325 mg', 'give a sip of water to test swallowing', 'insert a nasogastric tube'], 0], [['bleeding in the brain must be ruled out before alteplase', 'aspirin works within minutes', 'the client needs nutrition', 'the client may be dehydrated'], 0]],
          why: 'Ischemic and hemorrhagic strokes look the same at the bedside. A noncontrast CT rules out bleeding, because alteplase would make a bleed worse. Alteplase is given within 4.5 hours of last known well.' },
        { kind: 'sata', prompt: 'Review the CT result and orders. Which actions should the nurse plan? Select all that apply.',
          opts: [['Keep the client NPO until a swallow screen is passed', 1], ['Give labetalol to bring the BP below 185/110 before alteplase', 1], ['Check neuro status and BP every 15 minutes', 1], ['Give aspirin 325 mg now', 0], ['Lower the BP to 120/80 right away', 0], ['Avoid IM injections and new needle sticks if possible', 1], ['Give oral medicines in applesauce', 0]],
          why: 'BP must be below 185/110 to start alteplase and below 180/105 after. Lowering it too far can extend the stroke. No antiplatelets or anticoagulants for 24 hours after alteplase, and avoid invasive procedures because of bleeding risk.' },
        { kind: 'matrix', prompt: 'It is 1015. Review the new note and vitals. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Give labetalol as ordered for BP above 180/105', 0], ['Keep the client NPO and teach the family why', 0], ['Continue neuro checks every 15 minutes', 0], ['Insert an NG tube for medicines', 1], ['Give aspirin now that alteplase has started', 1]],
          why: 'BP above 180/105 during or after alteplase raises the risk of brain bleeding, so treat it. Coughing and drooling with water show aspiration risk: stay NPO until a formal swallow screen. No NG tube or aspirin for 24 hours.' },
        { kind: 'matrix', prompt: 'It is the next morning. For each finding, choose whether the client has improved or not improved.',
          cols: ['Improved', 'Not improved'],
          rows: [['BP 158/88 mm Hg', 0], ['Right arm lifts against gravity', 0], ['NIH Stroke Scale 5', 0], ['CT shows no bleeding', 0], ['Coughs with water on the swallow screen', 1]],
          why: 'Strength, speech and the stroke scale have improved without bleeding. Dysphagia continues, so the client stays NPO and needs a speech-language pathology evaluation before eating or drinking.' }
      ]
    },
    {
      id: 'aki', course: 'Med-Surg I', title: 'Kidneys shutting down after a stomach bug', video: 'aki', links: [['med-surg-1', 8], ['critical-care', 10]],
      who: 'A 70-year-old client, 68 kg, with 3 days of vomiting and diarrhea. Takes lisinopril and ibuprofen 800 mg three times a day for arthritis. 1100.',
      chart: {
        notes: [
          { at: 0, time: '1100', text: 'Urine output 60 mL in the last 8 hours, dark amber. Reports muscle weakness and says "my heart feels like it\'s skipping." Mucous membranes dry. Lives with spouse. Got a flu shot this fall.' },
          { at: 4, time: 'Day 2, 0900', text: 'Received 2.5 L IV fluid. Urine output 20 mL/h for 4 hours. Crackles in both lung bases. New confusion. Weight up 3 kg since admission.' },
          { at: 5, time: 'Day 3', text: 'Hemodialysis completed yesterday. Oriented x4. Client asks, "Can I go back to my ibuprofen for my knees at home?"' }
        ],
        vitals: [
          { at: 0, time: '1100', rows: [['Blood pressure', '96/58 mm Hg'], ['Heart rate', '56/min'], ['Respirations', '20/min'], ['SpO₂', '96% on room air'], ['Weight', '68 kg']] },
          { at: 4, time: 'Day 2', rows: [['Blood pressure', '148/90 mm Hg'], ['Heart rate', '62/min'], ['Respirations', '26/min'], ['SpO₂', '90% on room air'], ['Weight', '71 kg']] },
          { at: 5, time: 'Day 3', rows: [['Blood pressure', '130/80 mm Hg'], ['SpO₂', '95% on room air'], ['Weight', '68.5 kg']] }
        ],
        labs: [
          { at: 0, time: '1030', rows: [['Potassium', '6.8 mEq/L (3.5–5.0)'], ['Creatinine', '3.4 mg/dL (baseline 1.0)'], ['BUN', '62 mg/dL (10–20)'], ['Bicarbonate', '17 mEq/L (22–26)'], ['Sodium', '134 mEq/L (135–145)'], ['ECG', 'Peaked T waves']] },
          { at: 4, time: 'Day 2', rows: [['Potassium', '6.2 mEq/L'], ['Creatinine', '4.6 mg/dL'], ['BUN', '90 mg/dL'], ['Bicarbonate', '14 mEq/L']] },
          { at: 5, time: 'Day 3', rows: [['Potassium', '4.6 mEq/L'], ['BUN', '38 mg/dL'], ['Bicarbonate', '22 mEq/L']] }
        ],
        orders: [
          { at: 3, text: 'Continuous cardiac monitoring. Calcium gluconate 1 g IV over 10 minutes. Regular insulin 10 units IV with dextrose 50% 50 mL. Albuterol 10 mg nebulized. Sodium zirconium cyclosilicate 10 g PO. Glucose every hour x 6. Hold lisinopril and ibuprofen. 0.9% sodium chloride 500 mL bolus, then 100 mL/h. Strict intake and output, daily weight.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 1100 note and the medicine list. Highlight the findings that need immediate follow-up.',
          parts: [['Takes ibuprofen 800 mg three times a day', 1], '. ', ['Urine output 60 mL in the last 8 hours', 1], ', dark amber. Reports ', ['muscle weakness', 1], ' and says ', ['"my heart feels like it\'s skipping"', 1], '. ', ['Lives with spouse', 0], '. ', ['Got a flu shot this fall', 0], '.'],
          why: 'About 7.5 mL/h is far below 0.5 mL/kg/h (34 mL/h). Weakness and palpitations suggest high potassium. Daily high-dose NSAIDs reduce blood flow to the kidneys, especially with dehydration and an ACE inhibitor.' },
        { kind: 'matrix', prompt: 'For each finding, choose whether it is a likely cause of the kidney injury or a result of it.',
          cols: ['Likely cause', 'Result of the injury'],
          rows: [['3 days of vomiting and diarrhea', 0], ['Daily ibuprofen', 0], ['Lisinopril while dehydrated', 0], ['Potassium 6.8 mEq/L', 1], ['Bicarbonate 17 mEq/L', 1], ['BUN 62 mg/dL', 1]],
          why: 'Fluid loss lowers kidney blood flow (prerenal), and NSAIDs and ACE inhibitors make it worse by changing blood flow in and out of the glomerulus. When the kidneys fail, they can\'t clear potassium, acid or urea.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The priority problem is {0}, as shown by {1}.',
          blanks: [[['hyperkalemia', 'fluid overload', 'hyponatremia', 'hypoglycemia'], 0], [['peaked T waves with a potassium of 6.8', 'a sodium of 134', 'a BP of 96/58', 'dark amber urine'], 0]],
          why: 'Potassium above 6.5 with ECG changes can cause deadly dysrhythmias. The heart comes first, before the kidney numbers.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse take? Select all that apply.',
          opts: [['Give calcium gluconate first to protect the heart', 1], ['Give IV insulin with dextrose', 1], ['Check glucose every hour after the insulin', 1], ['Hold the ibuprofen and lisinopril', 1], ['Suggest a salt substitute for flavor', 0], ['Encourage bananas and orange juice', 0], ['Keep the client on a cardiac monitor', 1]],
          why: 'Calcium stabilizes the heart muscle but doesn\'t lower potassium. Insulin and albuterol shift potassium into cells; binders remove it. Insulin can cause hypoglycemia, so check glucose. Salt substitutes and bananas add potassium.' },
        { kind: 'matrix', prompt: 'It is day 2. Review the new note, vitals and labs. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Notify the provider and anticipate dialysis', 0], ['Ask the provider to stop or reduce the IV fluids', 0], ['Raise the head of the bed and give oxygen', 0], ['Give another 1 L fluid bolus', 1], ['Give ibuprofen for the knee pain', 1]],
          why: 'The kidneys are not responding to fluids: low output, fluid overload (crackles, weight up 3 kg, SpO₂ 90%), high potassium, worse acidosis and new confusion from uremia. These are reasons for dialysis (remember AEIOU: acidosis, electrolytes, intoxication, overload, uremia).' },
        { kind: 'matrix', prompt: 'It is day 3. For each finding, choose whether the treatment has been effective or not effective.',
          cols: ['Effective', 'Not effective'],
          rows: [['Potassium 4.6 mEq/L', 0], ['SpO₂ 95% on room air', 0], ['Weight down 2.5 kg', 0], ['Oriented x4', 0], ['Asks to restart ibuprofen at home', 1]],
          why: 'Dialysis corrected the potassium, fluid and confusion. The question shows a teaching need: avoid NSAIDs, which can injure the kidneys again. Ask the provider about other pain options.' }
      ]
    },
    {
      id: 'heart-failure', course: 'Critical Care', title: 'Can\'t breathe lying down', video: 'heart-failure', links: [['critical-care', 5], ['med-surg-1', 6]],
      who: 'A 64-year-old client with heart failure (ejection fraction 25%). Stopped taking furosemide a week ago because "it makes me pee too much." Emergency department, 0300.',
      chart: {
        notes: [
          { at: 0, time: '0300', text: 'Woke up gasping and can\'t lie flat. Coughing pink, frothy sputum. Crackles to the tops of both lungs. 3+ pitting edema to the knees. Anxious and restless. Wears dentures. Lives alone with a cat. Got a flu shot this fall.' },
          { at: 4, time: '0600', text: 'On BiPAP. Urine output 1,400 mL since 0300. Client reports leg cramps.' },
          { at: 5, time: 'Next day', text: 'On 2 L nasal cannula. Crackles only in the bases. Slept on 1 pillow. Client says, "I\'ll skip my water pill on days I have to go somewhere."' }
        ],
        vitals: [
          { at: 0, time: '0300', rows: [['Blood pressure', '172/98 mm Hg'], ['Heart rate', '118/min'], ['Respirations', '32/min'], ['SpO₂', '86% on room air'], ['Weight', '4 kg above dry weight']] },
          { at: 4, time: '0600', rows: [['Blood pressure', '92/56 mm Hg'], ['Heart rate', '104/min'], ['Respirations', '22/min'], ['SpO₂', '94% on BiPAP']] },
          { at: 5, time: 'Next day', rows: [['Blood pressure', '118/72 mm Hg'], ['Heart rate', '88/min'], ['SpO₂', '96% on 2 L'], ['Weight', '2.5 kg less than admission']] }
        ],
        labs: [
          { at: 0, time: '0310', rows: [['BNP', '1,850 pg/mL (< 100)'], ['Potassium', '4.1 mEq/L'], ['Sodium', '132 mEq/L'], ['Troponin', 'Normal']] },
          { at: 4, time: '0600', rows: [['Potassium', '3.2 mEq/L'], ['Magnesium', '1.8 mg/dL']] }
        ],
        orders: [
          { at: 3, text: 'BiPAP. Furosemide 80 mg IV now. Nitroglycerin infusion 10 mcg/min, titrate per protocol; hold for systolic BP below 100. Indwelling urinary catheter, hourly output. Potassium and magnesium at 0600. Daily weight. 2 g sodium diet, 1.5 L fluid restriction.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 0300 note. Highlight the findings that need immediate follow-up.',
          parts: [['Can\'t lie flat', 1], '. ', ['Coughing pink, frothy sputum', 1], '. ', ['Crackles to the tops of both lungs', 1], '. 3+ pitting edema to the knees. ', ['Anxious and restless', 1], '. ', ['Wears dentures', 0], '. ', ['Lives alone with a cat', 0], '. ', ['Got a flu shot this fall', 0], '.'],
          why: 'Orthopnea, pink frothy sputum and crackles high in the lungs mean fluid is flooding the alveoli. Restlessness and anxiety can be early signs of hypoxia.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The client is most likely experiencing {0}, as shown by {1}.',
          blanks: [[['acute pulmonary edema from heart failure', 'pneumonia', 'a pulmonary embolism', 'an asthma attack'], 0], [['pink, frothy sputum with crackles to the tops of the lungs', 'a normal troponin', 'a sodium of 132', 'living alone'], 0]],
          why: 'Stopping the diuretic plus a failing left ventricle backs fluid up into the lungs. A BNP this high supports heart failure as the cause of the shortness of breath.' },
        { kind: 'matrix', prompt: 'For each action, choose whether to do it now or whether it can wait.',
          cols: ['Do now', 'Can wait'],
          rows: [['Sit the client upright with legs down', 0], ['Apply oxygen and prepare for BiPAP', 0], ['Give IV furosemide as ordered', 0], ['Teach a low-sodium diet', 1], ['Refer to cardiac rehab', 1]],
          why: 'Airway and breathing come first. Sitting up with the legs down reduces the blood returning to the heart. Oxygen, positive pressure and a diuretic treat the fluid in the lungs. Teaching waits until the client can breathe and learn.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse take? Select all that apply.',
          opts: [['Give furosemide 80 mg IV', 1], ['Start the nitroglycerin infusion and check BP often', 1], ['Measure urine output every hour', 1], ['Give a 1 L fluid bolus for the fast heart rate', 0], ['Lay the client flat for the chest x-ray', 0], ['Weigh the client every day on the same scale', 1], ['Give the furosemide by mouth to save the IV', 0]],
          why: 'IV furosemide works faster and more reliably than oral when the gut is swollen. Nitroglycerin lowers preload and afterload. Fluids would add to the overload, and lying flat would worsen breathing.' },
        { kind: 'matrix', prompt: 'It is 0600. Review the new note, vitals and labs. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Notify the provider of the potassium of 3.2', 0], ['Give potassium replacement as ordered', 0], ['Hold the nitroglycerin per protocol for the low BP', 0], ['Give another furosemide 80 mg IV now', 1], ['Take off the BiPAP because SpO₂ is 94%', 1]],
          why: 'Big diuresis has lowered potassium (leg cramps) and BP. Systolic BP below 100 is the hold point for nitroglycerin. More diuretic now would worsen both. Weaning BiPAP is done with the provider and respiratory therapist, not on one reading.' },
        { kind: 'matrix', prompt: 'It is the next day. For each finding, choose whether the treatment has been effective or not effective.',
          cols: ['Effective', 'Not effective'],
          rows: [['SpO₂ 96% on 2 L', 0], ['Crackles only in the bases', 0], ['Weight down 2.5 kg', 0], ['Slept on 1 pillow', 0], ['"I\'ll skip my water pill on days I have to go somewhere."', 1]],
          why: 'Oxygenation, lung sounds, weight and orthopnea have improved. The statement shows a teaching need: don\'t skip the diuretic. Take it in the morning so it\'s done working by afternoon, and call for a weight gain of 1 kg (2 lb) in a day or 2 kg (5 lb) in a week.' }
      ]
    },
    {
      id: 'peds-dehydration', course: 'Peds', title: 'Toddler with vomiting and diarrhea', video: 'peds-dehydration', links: [['pediatrics', 22]],
      who: 'An 18-month-old with 2 days of vomiting and diarrhea. Weighed 12 kg at a clinic visit last week. Pediatric unit, 1000.',
      chart: {
        notes: [
          { at: 0, time: '1000', text: 'Parent says 1 wet diaper in the last 12 hours, 6 watery stools today and 4 episodes of vomiting. Sleepy but wakes to voice. Cries without tears. Sunken eyes; dry mucous membranes. Up to date on vaccines. Goes to daycare. Likes apple juice.' },
          { at: 4, time: '1400', text: 'Vomited each attempt of oral rehydration solution. Now hard to wake. Hands and feet cool and mottled. No wet diaper since admission.' },
          { at: 5, time: '1800', text: '2 boluses given; on IV maintenance fluids. Awake and playing. 2 wet diapers since 1500. Parent is giving apple juice and soda "to keep fluids up."' }
        ],
        vitals: [
          { at: 0, time: '1000', rows: [['Weight', '11 kg'], ['Heart rate', '162/min'], ['Respirations', '32/min'], ['Blood pressure', '90/56 mm Hg'], ['Capillary refill', '3 seconds'], ['Temperature', '38.3 °C (100.9 °F)']] },
          { at: 4, time: '1400', rows: [['Heart rate', '178/min'], ['Respirations', '36/min'], ['Blood pressure', '76/48 mm Hg'], ['Capillary refill', '4 seconds']] },
          { at: 5, time: '1800', rows: [['Heart rate', '128/min'], ['Blood pressure', '94/58 mm Hg'], ['Capillary refill', '2 seconds']] }
        ],
        labs: [
          { at: 0, time: '1015', rows: [['Sodium', '137 mEq/L (135–145)'], ['Potassium', '3.4 mEq/L (3.5–5.0)'], ['Bicarbonate', '17 mEq/L (22–26)'], ['Glucose', '78 mg/dL']] },
          { at: 4, time: '1405', rows: [['Glucose (point of care)', '64 mg/dL']] }
        ],
        orders: [
          { at: 3, text: 'Oral rehydration solution 100 mL/kg over 4 hours, given in small, frequent amounts. Ondansetron 0.15 mg/kg PO once (max 4 mg). Strict intake and output; weigh diapers. If ORS fails: 0.9% sodium chloride 20 mL/kg IV bolus and call the provider.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 1000 note. Highlight the findings that need immediate follow-up.',
          parts: [['1 wet diaper in the last 12 hours', 1], ', 6 watery stools today and 4 episodes of vomiting. ', ['Sleepy but wakes to voice', 1], '. ', ['Cries without tears', 1], '. ', ['Sunken eyes', 1], '; dry mucous membranes. ', ['Up to date on vaccines', 0], '. ', ['Goes to daycare', 0], '. ', ['Likes apple juice', 0], '.'],
          why: 'Low urine output, no tears, sunken eyes and a less alert toddler are signs of significant dehydration. Daycare explains the exposure but doesn\'t need action now.' },
        { kind: 'matrix', prompt: 'For each finding, choose whether it is a sign of dehydration or normal for an 18-month-old.',
          cols: ['Sign of dehydration', 'Normal for age'],
          rows: [['Heart rate 162/min', 0], ['Capillary refill 3 seconds', 0], ['Weight 11 kg (12 kg last week)', 0], ['Respirations 32/min', 1], ['BP 90/56 mm Hg', 1]],
          why: 'A toddler\'s resting heart rate is about 98–140, so 162 is tachycardia. Capillary refill should be under 2 seconds. Respirations of 24–40 and this BP are normal for age. In children, BP drops late, so a normal BP doesn\'t rule out dehydration.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'A weight loss of {0} means the child has {1} dehydration.',
          blanks: [[['about 8%', 'about 3%', 'about 15%', 'about 1%'], 0], [['moderate', 'mild', 'severe', 'no'], 0]],
          why: '1 kg lost ÷ 12 kg = about 8%. Mild is under 5%, moderate is about 6–9%, and severe is 10% or more. Each 1 kg lost is about 1 L of fluid.' },
        { kind: 'cloze', prompt: 'Use the orders and the child\'s current weight (11 kg). Complete the plan.',
          text: 'The child needs {0} of oral rehydration solution over 4 hours, given as {1}. The ondansetron dose is {2}.',
          blanks: [[['1,100 mL', '550 mL', '110 mL', '2,200 mL'], 0], [['5 mL by syringe or spoon every 1–2 minutes', 'a full bottle every hour', 'apple juice mixed with water', 'large sips whenever the child wants'], 0], [['1.65 mg', '0.15 mg', '4 mg', '16.5 mg'], 0]],
          why: '100 mL/kg × 11 kg = 1,100 mL. Small, frequent amounts stay down better after vomiting. 0.15 mg/kg × 11 kg = 1.65 mg, under the 4 mg max. Juice and soda have too much sugar and can worsen diarrhea.' },
        { kind: 'matrix', prompt: 'It is 1400. Review the new note, vitals and glucose. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Call the provider or rapid response team', 0], ['Prepare a 20 mL/kg 0.9% sodium chloride bolus (220 mL)', 0], ['Treat the low glucose per protocol', 0], ['Keep pushing oral solution by bottle', 1], ['Give a bolus of D5W', 1]],
          why: 'Lethargy, cool mottled skin, capillary refill of 4 seconds and low BP mean hypovolemic shock. Give an isotonic bolus (never a dextrose-only fluid, which can drop the sodium). Low glucose is common in children who can\'t keep food down.' },
        { kind: 'matrix', prompt: 'It is 1800. For each finding, choose whether the treatment has been effective or not effective.',
          cols: ['Effective', 'Not effective'],
          rows: [['Heart rate 128/min', 0], ['Capillary refill 2 seconds', 0], ['2 wet diapers since 1500', 0], ['Awake and playing', 0], ['Parent giving apple juice and soda', 1]],
          why: 'Perfusion and hydration are back. Teach the parent to use oral rehydration solution and the child\'s usual diet. Sugary drinks pull water into the gut and can make diarrhea worse.' }
      ]
    }
  ]);

  /* round 4: Pharm and Critical Care cases */
  CASES = CASES.concat([
    {
      id: 'opioid-overdose', course: 'Pharmacology', title: 'Too sleepy on a PCA pump', video: 'opioids', links: [['pharmacology', 3], ['med-surg-1', 3]],
      who: 'A 58-year-old client, day 1 after a total knee replacement, on a morphine PCA pump. Has obstructive sleep apnea. Surgical unit, 0200.',
      chart: {
        notes: [
          { at: 0, time: '0200', text: 'Hard to wake; falls asleep mid-sentence. Snoring with long pauses. Spouse says, "I pressed the button so the pain wouldn\'t wake them." Uses CPAP at home but did not bring it. Knee dressing dry and intact. Pain 3/10 when awake.' },
          { at: 4, time: '0345', text: 'Woke up after naloxone 0.12 mg total at 0230; breathing improved and pain 7/10. Now drowsy again and hard to wake. PCA remains off.' },
          { at: 5, time: 'Next day', text: 'Awake and talking. CPAP brought from home and used overnight. PCA restarted at a lower dose with no basal rate. Spouse says, "It\'s fine for me to press the pain button when they\'re asleep."' }
        ],
        vitals: [
          { at: 0, time: '0200', rows: [['Respirations', '8/min, shallow'], ['SpO₂', '86% on 2 L nasal cannula'], ['Heart rate', '64/min'], ['Blood pressure', '102/60 mm Hg'], ['Sedation scale (POSS)', '4: somnolent, minimal or no response'], ['Pupils', '2 mm (pinpoint), equal']] },
          { at: 4, time: '0345', rows: [['Respirations', '9/min'], ['SpO₂', '89% on 2 L'], ['Sedation scale (POSS)', '3: frequently drowsy, drifts off mid-sentence']] },
          { at: 5, time: 'Next day', rows: [['Respirations', '16/min'], ['SpO₂', '95% on room air'], ['Sedation scale (POSS)', '2: slightly drowsy, easily aroused'], ['Pain', '4/10']] }
        ],
        labs: [
          { at: 0, time: '0200', rows: [['End-tidal CO₂ (capnography)', '58 mm Hg (35–45)']] }
        ],
        orders: [
          { at: 3, text: 'Stop the PCA. Naloxone 0.4 mg diluted in 10 mL saline: give 0.04 mg (1 mL) IV every 2 minutes until respirations are 10/min or more and the client is arousable. Oxygen to keep SpO₂ 92% or higher. Continuous pulse oximetry and capnography. Hold all other sedating medicines.' },
          { at: 4, text: 'Repeat naloxone per protocol for re-sedation. Consider naloxone infusion. Acetaminophen 1 g IV every 6 hours. Ice to the knee.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 0200 note. Highlight the findings that need immediate follow-up.',
          parts: [['Hard to wake', 1], '; ', ['falls asleep mid-sentence', 1], '. ', ['Snoring with long pauses', 1], '. Spouse says, ', ['"I pressed the button so the pain wouldn\'t wake them."', 1], ' ', ['Uses CPAP at home but did not bring it', 1], '. ', ['Knee dressing dry and intact', 0], '. ', ['Pain 3/10 when awake', 0], '.'],
          why: 'Sedation comes before respiratory depression, so increasing sleepiness is the early warning. Snoring with pauses means a blocked airway. A family member pressing the button ("PCA by proxy") removes the built-in safety: a client who is too sleepy can\'t press it. Untreated sleep apnea raises the risk.' },
        { kind: 'matrix', prompt: 'For each finding, choose whether it is a sign of opioid toxicity.',
          cols: ['Sign of opioid toxicity', 'Not a sign'],
          rows: [['Respirations 8/min, shallow', 0], ['Pinpoint pupils', 0], ['Sedation scale 4', 0], ['End-tidal CO₂ 58 mm Hg', 0], ['Dry, intact knee dressing', 1]],
          why: 'The opioid triad is pinpoint pupils, depressed breathing and a decreased level of consciousness. A rising end-tidal CO₂ shows the client is not breathing off CO₂, and it changes before SpO₂ drops.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The client is most likely experiencing {0}, and the nurse\'s first action is to {1}.',
          blanks: [[['opioid-induced respiratory depression', 'a pulmonary embolism', 'an allergic reaction to morphine', 'normal sleep after surgery'], 0], [['stop the PCA and try to wake the client', 'recheck the vital signs in 1 hour', 'give the next PCA dose for pain', 'turn up the oxygen and leave the room'], 0]],
          why: 'Stop the drug first, then stimulate the client (call their name, rub the sternum) and support breathing. Give naloxone if they still don\'t breathe adequately.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse take? Select all that apply.',
          opts: [['Stop the PCA', 1], ['Give naloxone 0.04 mg IV every 2 minutes until respirations are 10/min or more', 1], ['Stay with the client and keep trying to wake them', 1], ['Keep continuous pulse oximetry and capnography on', 1], ['Give naloxone 0.4 mg undiluted IV push all at once', 0], ['Let the client sleep because the pain is controlled', 0], ['Give the scheduled oral oxycodone', 0]],
          why: 'Small, repeated naloxone doses reverse breathing problems while keeping some pain relief. A full fast dose can cause sudden severe pain, withdrawal, high BP, fast heart rate and even pulmonary edema.' },
        { kind: 'matrix', prompt: 'It is 0345. Review the new note and vitals. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Repeat naloxone per protocol', 0], ['Keep monitoring breathing and sedation closely', 0], ['Use non-opioid pain relief such as acetaminophen and ice', 0], ['Restart the PCA at the same settings', 1], ['Leave the room so the client can rest', 1]],
          why: 'Naloxone lasts about 30–90 minutes, shorter than many opioids, so the client can become sedated again. Expect repeat doses or an infusion. Treat pain with non-opioid options while the opioid wears off.' },
        { kind: 'matrix', prompt: 'It is the next day. For each finding, choose whether the treatment has been effective or not effective.',
          cols: ['Effective', 'Not effective'],
          rows: [['Respirations 16/min', 0], ['SpO₂ 95% on room air', 0], ['Sedation scale 2', 0], ['Using CPAP overnight', 0], ['Spouse: "It\'s fine for me to press the pain button when they\'re asleep."', 1]],
          why: 'Breathing and alertness have recovered. Only the client may press the PCA button. Re-teach the spouse and document it.' }
      ]
    },
    {
      id: 'warfarin', course: 'Pharmacology', title: 'Bruises and a high INR on warfarin', video: 'anticoagulants', links: [['pharmacology', 6]],
      who: 'A 72-year-old client with atrial fibrillation who takes warfarin 5 mg daily. Started sulfamethoxazole-trimethoprim for a urinary tract infection 5 days ago. Emergency department, 1100.',
      chart: {
        notes: [
          { at: 0, time: '1100', text: 'Large bruises on both forearms. Gums bleed when brushing. Pink urine since yesterday. Has been eating less, with no salads, since getting sick. Wears hearing aids. Walks 2 miles most days.' },
          { at: 4, time: '1600', text: 'Called to the room. Client says, "This is the worst headache of my life." Vomited once. Confused about where they are. Right hand grip weaker than left.' },
          { at: 5, time: 'Day 3', text: 'Head CT shows a small bleed that has not grown. Alert and oriented. No new bruising. Client says, "When I go home, I\'ll eat a big spinach salad every day to keep my blood from getting too thin."' }
        ],
        vitals: [
          { at: 0, time: '1100', rows: [['Heart rate', '96/min, irregular'], ['Blood pressure', '118/72 mm Hg'], ['Respirations', '18/min'], ['Temperature', '37.0 °C (98.6 °F)']] },
          { at: 4, time: '1600', rows: [['Blood pressure', '178/96 mm Hg'], ['Heart rate', '58/min'], ['Glasgow Coma Scale', '13 (was 15)']] },
          { at: 5, time: 'Day 3', rows: [['Blood pressure', '134/80 mm Hg'], ['Heart rate', '78/min, irregular'], ['Glasgow Coma Scale', '15']] }
        ],
        labs: [
          { at: 0, time: '1030', rows: [['INR', '6.8 (goal 2–3)'], ['Hemoglobin', '10.9 g/dL (baseline 12.8)'], ['Platelets', '210,000/mm³'], ['Creatinine', '1.0 mg/dL']] },
          { at: 5, time: 'Day 3', rows: [['INR', '1.6'], ['Hemoglobin', '11.2 g/dL']] }
        ],
        orders: [
          { at: 3, text: 'Hold warfarin. Vitamin K (phytonadione) 2.5 mg by mouth now. Repeat INR in 24 hours. CBC in the morning. Bleeding precautions. Pharmacy to review the antibiotic for an interaction.' },
          { at: 4, text: 'STAT head CT. Vitamin K 10 mg IV by slow infusion. 4-factor prothrombin complex concentrate (PCC) per weight. Neuro checks every 15 minutes.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 1100 note and the client summary. Highlight the findings that need immediate follow-up.',
          parts: [['Started sulfamethoxazole-trimethoprim 5 days ago', 1], '. ', ['Large bruises on both forearms', 1], '. ', ['Gums bleed when brushing', 1], '. ', ['Pink urine since yesterday', 1], '. ', ['Wears hearing aids', 0], '. ', ['Walks 2 miles most days', 0], '.'],
          why: 'New bruising, bleeding gums and blood in the urine are signs of bleeding from too much anticoagulation. Many antibiotics, including sulfamethoxazole-trimethoprim, boost warfarin\'s effect and raise the INR.' },
        { kind: 'matrix', prompt: 'For each change, choose whether it can raise the INR in a client taking warfarin.',
          cols: ['Can raise the INR', 'Does not raise it'],
          rows: [['Starting sulfamethoxazole-trimethoprim', 0], ['Eating fewer leafy green vegetables', 0], ['Eating a large spinach salad every day', 1], ['Missing 2 warfarin doses', 1], ['Taking vitamin K', 1]],
          why: 'Vitamin K reverses warfarin. Eating less of it (fewer greens) makes warfarin stronger, and eating much more makes it weaker. Missed doses lower the INR.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The bleeding is most likely from {0}, and the antidote is {1}.',
          blanks: [[['a warfarin effect that is too strong', 'low platelets', 'a kidney stone', 'vitamin C deficiency'], 0], [['vitamin K (phytonadione)', 'protamine sulfate', 'naloxone', 'digoxin immune fab'], 0]],
          why: 'The usual INR goal for atrial fibrillation is 2–3. An INR of 6.8 means the blood takes much longer to clot. Protamine reverses heparin, not warfarin.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse take? Select all that apply.',
          opts: [['Hold the warfarin', 1], ['Give vitamin K 2.5 mg by mouth as ordered', 1], ['Use a soft toothbrush and an electric razor', 1], ['Check urine and stool for blood', 1], ['Give the vitamin K as an IM injection', 0], ['Give aspirin for the knee pain', 0], ['Teach the client to report a headache or dizziness right away', 1]],
          why: 'Avoid IM injections in a client with a high INR because they can cause a large hematoma. Aspirin and NSAIDs add to the bleeding risk. A headache can be the first sign of bleeding in the brain.' },
        { kind: 'matrix', prompt: 'It is 1600. Review the new note and vitals. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Call the rapid response team', 0], ['Prepare the client for a STAT head CT', 0], ['Give IV vitamin K and 4-factor PCC as ordered', 0], ['Give protamine sulfate', 1], ['Give acetaminophen and let the client sleep it off', 1]],
          why: 'A sudden severe headache, vomiting, confusion and one-sided weakness suggest bleeding in the brain, a life-threatening warfarin complication. Rising BP with a falling heart rate is a late sign of rising intracranial pressure. PCC works within minutes; IV vitamin K takes hours but keeps the INR down.' },
        { kind: 'matrix', prompt: 'It is day 3. For each finding, choose whether the client has improved or not improved.',
          cols: ['Improved', 'Not improved'],
          rows: [['INR 1.6', 0], ['Glasgow Coma Scale 15', 0], ['No new bruising', 0], ['Hemoglobin 11.2 g/dL', 0], ['"I\'ll eat a big spinach salad every day to keep my blood from getting too thin."', 1]],
          why: 'The bleeding has stopped and the INR is reversed. Teach the client to keep vitamin K intake about the same every day, not to make big changes. They should also check with the provider before any new medicine, including antibiotics, and keep regular INR checks.' }
      ]
    },
    {
      id: 'pulmonary-embolism', course: 'Med-Surg I', title: 'Sudden shortness of breath after hip surgery', video: 'ms1-pulmonary-embolism', links: [['med-surg-1', 5], ['pharmacology', 6]],
      who: 'A 64-year-old client, day 2 after a total hip replacement. Takes oral estrogen. Orthopedic unit, 1400.',
      chart: {
        notes: [
          { at: 0, time: '1400', text: 'Sitting in the chair. Suddenly short of breath with sharp chest pain that is worse when breathing in. Anxious: "Something is wrong." Right calf swollen, warm and tender. Refused enoxaparin injections yesterday: "I hate needles." Hip incision clean and dry. Ate most of lunch.' },
          { at: 4, time: '1600', text: 'CT confirms pulmonary emboli in both lungs. Heparin infusing. Client now restless and gray. Neck veins distended.' },
          { at: 5, time: '2 days later', text: 'No chest pain. Calf swelling decreasing. Walking in the hall. Switching to apixaban for home. Client says, "I\'ll keep taking ibuprofen for my hip, since it\'s just a pain pill."' }
        ],
        vitals: [
          { at: 0, time: '1400', rows: [['Heart rate', '124/min'], ['Respirations', '30/min'], ['SpO₂', '87% on room air'], ['Blood pressure', '108/68 mm Hg'], ['Temperature', '37.6 °C (99.7 °F)']] },
          { at: 4, time: '1600', rows: [['Heart rate', '138/min'], ['Blood pressure', '84/50 mm Hg'], ['SpO₂', '84% on 6 L nasal cannula'], ['Respirations', '34/min']] },
          { at: 5, time: '2 days later', rows: [['Heart rate', '88/min'], ['Respirations', '18/min'], ['SpO₂', '95% on 2 L'], ['Blood pressure', '126/78 mm Hg']] }
        ],
        labs: [
          { at: 0, time: '1415', rows: [['D-dimer', 'High'], ['ABG pH', '7.49 (7.35–7.45)'], ['PaCO₂', '30 mm Hg (35–45)'], ['PaO₂', '58 mm Hg (80–100)']] },
          { at: 4, time: '1530', rows: [['CT pulmonary angiogram', 'Emboli in both pulmonary arteries'], ['Troponin', 'Mildly elevated']] }
        ],
        orders: [
          { at: 3, text: 'Oxygen to keep SpO₂ 92% or higher. STAT CT pulmonary angiogram. Heparin 80 units/kg IV bolus, then 18 units/kg/h by weight-based protocol. aPTT or anti-Xa level every 6 hours. Bed rest until the CT is read.' },
          { at: 4, text: 'Rapid response team. Nonrebreather mask. Prepare for alteplase or catheter-directed clot removal per the provider.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 1400 note. Highlight the findings that need immediate follow-up.',
          parts: [['Suddenly short of breath', 1], ' with ', ['sharp chest pain that is worse when breathing in', 1], '. ', ['Anxious: "Something is wrong."', 1], ' ', ['Right calf swollen, warm and tender', 1], '. ', ['Refused enoxaparin injections yesterday', 1], '. ', ['Hip incision clean and dry', 0], '. ', ['Ate most of lunch', 0], '.'],
          why: 'Sudden shortness of breath, pleuritic chest pain and a sense of doom after surgery suggest a pulmonary embolism. A swollen, warm calf points to a deep vein thrombosis as the source. Missed clot prevention is a key cue.' },
        { kind: 'matrix', prompt: 'For each finding, choose whether it is a risk factor for a pulmonary embolism.',
          cols: ['Risk factor', 'Not a risk factor'],
          rows: [['Hip replacement 2 days ago', 0], ['Refused enoxaparin', 0], ['Takes oral estrogen', 0], ['Less moving after surgery', 0], ['Hip incision clean and dry', 1]],
          why: 'Virchow\'s triad: slow blood flow (immobility), vessel injury (surgery, especially hip and knee) and blood that clots easily (estrogen, cancer, pregnancy). Missed anticoagulant doses remove the protection.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The client is most likely developing {0}, shown by {1}.',
          blanks: [[['a pulmonary embolism', 'pneumonia', 'a heart attack', 'an anxiety attack'], 0], [['sudden shortness of breath, low SpO₂ and a swollen calf', 'a productive cough with a high fever', 'crushing chest pain spreading down the left arm', 'tingling hands with a normal SpO₂'], 0]],
          why: 'Low PaO₂ with a low PaCO₂ (fast breathing) and a high D-dimer fit a PE. The CT pulmonary angiogram confirms it.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse take? Select all that apply.',
          opts: [['Raise the head of the bed', 1], ['Apply oxygen to keep SpO₂ 92% or higher', 1], ['Start heparin by weight-based protocol on an infusion pump', 1], ['Check the aPTT or anti-Xa level as ordered', 1], ['Massage the calf to ease the pain', 0], ['Walk the client in the hall to improve circulation', 0], ['Give vitamin K', 0]],
          why: 'Heparin stops the clot from growing while the body breaks it down. Never massage a leg with a suspected DVT: it can send more clot to the lungs. Vitamin K reverses warfarin, not heparin.' },
        { kind: 'matrix', prompt: 'It is 1600. Review the new note and vitals. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Call the rapid response team', 0], ['Switch to a nonrebreather mask', 0], ['Prepare for alteplase or clot removal as ordered', 0], ['Lay the client flat and walk them to the chair', 1], ['Stop the heparin', 1]],
          why: 'Low BP, a rising heart rate, distended neck veins and worsening hypoxia mean a large PE is blocking blood flow (obstructive shock). The client may need a clot-busting drug or a procedure. Keep the heparin running unless the provider changes it.' },
        { kind: 'matrix', prompt: 'It is 2 days later. For each finding, choose whether the treatment has been effective or not effective.',
          cols: ['Effective', 'Not effective'],
          rows: [['Heart rate 88/min', 0], ['SpO₂ 95% on 2 L', 0], ['No chest pain', 0], ['Calf swelling decreasing', 0], ['"I\'ll keep taking ibuprofen for my hip, since it\'s just a pain pill."', 1]],
          why: 'Breathing and perfusion have improved. NSAIDs like ibuprofen raise the bleeding risk with apixaban. Teach the client to check with the provider before taking any over-the-counter pain medicine, and to watch for bleeding.' }
      ]
    },
    {
      id: 'tbi', course: 'Critical Care', title: 'Head injury with rising pressure', video: 'increased-icp', links: [['med-surg-2', 3], ['critical-care', 8]],
      who: 'A 24-year-old client admitted 6 hours ago after a motorcycle crash. CT shows a left subdural hematoma. ICU, 0200.',
      chart: {
        notes: [
          { at: 0, time: '0200', text: 'Harder to wake: opens eyes only to pain. Left pupil 6 mm and slow to react; right 3 mm and brisk. Vomited once. Clear fluid dripping from the nose. Bruising behind both ears. Scrape on the left elbow. Parent at the bedside.' },
          { at: 4, time: '0330', text: 'Temperature up. Both arms now extend stiffly when the nail bed is pressed. Neurosurgery on the way.' },
          { at: 5, time: 'Post-op day 2', text: 'Hematoma removed. Opens eyes to voice and follows commands. Pupils 3 mm, equal and reactive. Urine output 300 mL/h for the last 3 hours; very thirsty.' }
        ],
        vitals: [
          { at: 0, time: '0200', rows: [['Blood pressure', '172/58 mm Hg'], ['Heart rate', '52/min'], ['Respirations', '10/min, irregular'], ['Temperature', '37.8 °C (100 °F)'], ['SpO₂', '96% on 2 L'], ['Glasgow Coma Scale', '9 (was 14 on admission)'], ['ICP', '28 mm Hg (5–15)']] },
          { at: 4, time: '0330', rows: [['Temperature', '39.1 °C (102.4 °F)'], ['ICP', '32 mm Hg'], ['Glasgow Coma Scale', '6']] },
          { at: 5, time: 'Post-op day 2', rows: [['Blood pressure', '128/76 mm Hg'], ['Heart rate', '84/min'], ['Temperature', '37.2 °C'], ['ICP', '12 mm Hg'], ['Glasgow Coma Scale', '13']] }
        ],
        labs: [
          { at: 0, time: '0200', rows: [['Sodium', '139 mEq/L (135–145)'], ['Glucose', '128 mg/dL'], ['Nasal drainage glucose', 'Positive']] },
          { at: 5, time: 'Post-op day 2', rows: [['Sodium', '152 mEq/L (135–145)'], ['Urine specific gravity', '1.002 (1.005–1.030)']] }
        ],
        orders: [
          { at: 3, text: 'Head of bed 30 degrees, head midline. Mannitol 1 g/kg IV, or 3% saline per protocol. Keep PaCO₂ 35–40 mm Hg. Levetiracetam for seizure prevention. No nasal tubes or nasal suctioning. Neuro checks every hour. Prepare for surgery.' },
          { at: 4, text: 'Acetaminophen 1 g IV. Cooling blanket to normal temperature. Notify neurosurgery of any further change.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 0200 note. Highlight the findings that need immediate follow-up.',
          parts: [['Harder to wake: opens eyes only to pain', 1], '. ', ['Left pupil 6 mm and slow to react', 1], '; right 3 mm and brisk. ', ['Vomited once', 1], '. ', ['Clear fluid dripping from the nose', 1], '. ', ['Bruising behind both ears', 1], '. ', ['Scrape on the left elbow', 0], '. ', ['Parent at the bedside', 0], '.'],
          why: 'A falling level of consciousness is the earliest sign of rising ICP. A dilated, sluggish pupil on the side of the clot warns of brain herniation. Clear nasal drainage and bruising behind the ears (Battle\'s sign) point to a basilar skull fracture.' },
        { kind: 'matrix', prompt: 'For each finding, choose whether it is part of Cushing\'s triad.',
          cols: ['Part of Cushing\'s triad', 'Not part of it'],
          rows: [['BP 172/58 mm Hg (wide pulse pressure)', 0], ['Heart rate 52/min', 0], ['Irregular respirations', 0], ['Temperature 37.8 °C', 1], ['SpO₂ 96%', 1]],
          why: 'Cushing\'s triad is high systolic BP with a widening pulse pressure, a slow heart rate and irregular breathing. It is a late sign that the brain is being squeezed. Act right away.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The clear nasal fluid is most likely {0}, so the nurse should {1}.',
          blanks: [[['cerebrospinal fluid', 'normal mucus', 'saline from a nasal spray', 'drainage from a sinus infection'], 0], [['avoid nasal suctioning and nasal tubes and report it', 'have the client blow the nose', 'pack the nose with gauze', 'insert a nasal airway'], 0]],
          why: 'Fluid that tests positive for glucose or makes a "halo" on gauze is likely CSF. Anything in the nose could enter the brain through the fracture and cause meningitis. Let it drain freely onto a loose pad.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse take? Select all that apply.',
          opts: [['Keep the head of the bed at 30 degrees with the head midline', 1], ['Give mannitol and watch urine output and serum osmolality', 1], ['Space out care and keep the room quiet and dim', 1], ['Keep PaCO₂ 35–40 mm Hg', 1], ['Suction the airway often and for long periods', 0], ['Insert a nasogastric tube', 0], ['Place the client in Trendelenburg', 0]],
          why: 'A midline head and raised bed help blood drain from the brain. Mannitol pulls fluid out of brain tissue. Suctioning, clustering many tasks together, coughing and head-down positions all raise ICP. High CO₂ widens brain vessels and raises ICP.' },
        { kind: 'matrix', prompt: 'It is 0330. Review the new note and vitals. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Notify neurosurgery right away', 0], ['Give acetaminophen and use the cooling blanket as ordered', 0], ['Prepare the client for surgery', 0], ['Assist with a lumbar puncture', 1], ['Lower the head of the bed flat for comfort', 1]],
          why: 'Rising ICP, extension posturing (decerebrate) and a falling GCS mean herniation is close. Fever raises the brain\'s oxygen demand and ICP. A lumbar puncture with high ICP can cause herniation.' },
        { kind: 'matrix', prompt: 'It is post-op day 2. For each finding, choose whether the client has improved or not improved.',
          cols: ['Improved', 'Not improved'],
          rows: [['ICP 12 mm Hg', 0], ['Glasgow Coma Scale 13', 0], ['Pupils equal and reactive', 0], ['Temperature 37.2 °C', 0], ['Urine output 300 mL/h with sodium 152 mEq/L', 1]],
          why: 'ICP and neuro status have improved. Large amounts of dilute urine with high sodium after a head injury suggest diabetes insipidus. Report it; the client may need fluids and desmopressin.' }
      ]
    },
    {
      id: 'varices', course: 'Critical Care', title: 'Vomiting blood with cirrhosis', video: 'cirrhosis', links: [['med-surg-1', 10], ['critical-care', 10]],
      who: 'A 55-year-old client with cirrhosis from long-term alcohol use. Emergency department, 2100.',
      chart: {
        notes: [
          { at: 0, time: '2100', text: 'Vomited about 500 mL of bright red blood. Black, tarry stool today. Confused about the date. Hands flap when held out. Last drink 2 days ago. Abdomen large with fluid; skin and eyes yellow (known). Spider veins on the chest. Wears glasses.' },
          { at: 4, time: 'Next day 0800', text: 'Varices banded overnight; no new bleeding. More confused and sleepy. No bowel movement since admission.' },
          { at: 5, time: 'Day 4', text: 'Oriented to person, place and time. No hand flapping. 3 soft stools a day. Client says, "A beer now and then won\'t hurt my liver."' }
        ],
        vitals: [
          { at: 0, time: '2100', rows: [['Heart rate', '122/min'], ['Blood pressure', '86/50 mm Hg'], ['Respirations', '24/min'], ['SpO₂', '94% on room air'], ['Temperature', '36.8 °C']] },
          { at: 4, time: 'Next day', rows: [['Heart rate', '96/min'], ['Blood pressure', '112/64 mm Hg']] },
          { at: 5, time: 'Day 4', rows: [['Heart rate', '84/min'], ['Blood pressure', '118/70 mm Hg']] }
        ],
        labs: [
          { at: 0, time: '2105', rows: [['Hemoglobin', '7.2 g/dL (12–16)'], ['Platelets', '62,000/mm³ (150,000–400,000)'], ['INR', '2.1'], ['Ammonia', '98 mcg/dL (15–45)'], ['Albumin', '2.4 g/dL (3.5–5.0)'], ['Bilirubin', '4.8 mg/dL (0.3–1.2)']] },
          { at: 4, time: 'Next day', rows: [['Hemoglobin', '8.1 g/dL'], ['Ammonia', '140 mcg/dL']] },
          { at: 5, time: 'Day 4', rows: [['Hemoglobin', '8.4 g/dL'], ['Ammonia', '42 mcg/dL']] }
        ],
        orders: [
          { at: 3, text: 'Two large-bore IVs. Type and crossmatch; transfuse packed red blood cells for hemoglobin below 7–8 g/dL. Octreotide IV bolus, then infusion. Pantoprazole IV. Ceftriaxone IV. NPO. Urgent endoscopy with band ligation. Thiamine IV. Alcohol withdrawal monitoring.' },
          { at: 4, text: 'Lactulose 30 mL every 2 hours until a bowel movement, then adjust to 2–3 soft stools a day. Rifaximin 550 mg twice a day.' }
        ]
      },
      items: [
        { kind: 'highlight', prompt: 'Read the 2100 note. Highlight the findings that need immediate follow-up.',
          parts: [['Vomited about 500 mL of bright red blood', 1], '. ', ['Black, tarry stool today', 1], '. ', ['Confused about the date', 1], '. ', ['Hands flap when held out', 1], '. ', ['Last drink 2 days ago', 1], '. ', ['Skin and eyes yellow (known)', 0], '. ', ['Spider veins on the chest', 0], '. ', ['Wears glasses', 0], '.'],
          why: 'Vomiting blood and tarry stools mean an upper GI bleed, likely from varices. Confusion and hand flapping (asterixis) point to hepatic encephalopathy. A last drink 2 days ago puts the client in the window for alcohol withdrawal. Known jaundice and spider veins are long-term cirrhosis findings.' },
        { kind: 'matrix', prompt: 'For each finding, choose its main cause.',
          cols: ['Portal hypertension', 'Liver not making or clearing substances'],
          rows: [['Esophageal varices', 0], ['Enlarged spleen with low platelets', 0], ['INR 2.1', 1], ['Ammonia 98 with confusion', 1], ['Bilirubin 4.8 with jaundice', 1]],
          why: 'Scarring backs blood up in the portal vein, so it finds detours (varices) and pools in the spleen, which traps platelets. A failing liver makes fewer clotting factors and can\'t clear ammonia or bilirubin.' },
        { kind: 'cloze', link: true, prompt: 'Complete the sentence.',
          text: 'The priority problem is {0}, so the nurse should first {1}.',
          blanks: [[['hypovolemic shock from bleeding varices', 'hepatic encephalopathy', 'alcohol withdrawal', 'fluid in the abdomen'], 0], [['protect the airway and start 2 large-bore IVs', 'give lactulose', 'measure the abdominal girth', 'restrict fluids'], 0]],
          why: 'A heart rate of 122, a BP of 86/50 and a hemoglobin of 7.2 show shock from blood loss. Airway and circulation come first: a confused client vomiting blood can aspirate.' },
        { kind: 'sata', prompt: 'Review the orders. Which actions should the nurse take? Select all that apply.',
          opts: [['Start 2 large-bore IVs and give blood as ordered', 1], ['Start the octreotide infusion', 1], ['Keep the client NPO and prepare for endoscopy', 1], ['Turn the client to the side with suction ready', 1], ['Give propranolol now to slow the heart rate', 0], ['Give ibuprofen for abdominal pain', 0], ['Give thiamine as ordered', 1]],
          why: 'Octreotide lowers blood flow to the varices. Banding stops the bleeding. Beta blockers prevent future bleeds but are not given during shock. NSAIDs worsen bleeding and kidney injury in cirrhosis. Thiamine prevents Wernicke\'s encephalopathy.' },
        { kind: 'matrix', prompt: 'It is the next day at 0800. Review the new note and labs. Choose whether each action is indicated or not indicated now.',
          cols: ['Indicated', 'Not indicated'],
          rows: [['Give lactulose as ordered, aiming for 2–3 soft stools a day', 0], ['Give rifaximin as ordered', 0], ['Do neuro checks and use fall precautions', 0], ['Give a sedative to help the client sleep', 1], ['Stop all protein in the diet', 1]],
          why: 'Rising ammonia and no stool mean worsening encephalopathy. Lactulose pulls ammonia into the stool, and rifaximin reduces gut bacteria that make it. Sedatives can deepen the confusion. Clients still need normal protein to prevent muscle loss.' },
        { kind: 'matrix', prompt: 'It is day 4. For each finding, choose whether the treatment has been effective or not effective.',
          cols: ['Effective', 'Not effective'],
          rows: [['Hemoglobin 8.4 g/dL', 0], ['Oriented to person, place and time', 0], ['No hand flapping', 0], ['3 soft stools a day', 0], ['"A beer now and then won\'t hurt my liver."', 1]],
          why: 'Bleeding has stopped and ammonia is down. Any alcohol harms a cirrhotic liver. Teach complete abstinence, offer support resources, and teach the client to keep taking lactulose at home.' }
      ]
    }
  ]);

  /* existing cases: where they link in the courses */
  var LINKS = { sepsis: [['med-surg-1', 5], ['med-surg-2', 10]], preeclampsia: [['ob-maternal-newborn', 4]], bronchiolitis: [['pediatrics', 21]], dka: [['med-surg-2', 1]] };
  CASES.forEach(function (c) { if (!c.links) c.links = LINKS[c.id] || []; });

  /* ---------------------------------------------------------------- standalone items
   * On the NCLEX, bowtie and trend items stand alone (not inside a 6-item case). */
  var SETS = [
    { id: 'bowtie', title: 'Standalone bowtie items', blurb: '5 single items, like test day: pick the condition, 2 actions and 2 things to monitor.', items: [
      { kind: 'bowtie', course: 'Med-Surg II', who: 'A client receiving IV cefazolin for 5 minutes says, "My throat feels tight." Hives on the chest, wheezing, BP 82/50 mm Hg, heart rate 124/min.',
        prompt: 'Complete the bowtie.',
        cond: ['Anaphylaxis', 'Panic attack', 'Asthma attack', 'Red man syndrome'], condAns: 0,
        act: ['Stop the infusion', 'Give epinephrine IM in the outer thigh', 'Give oral diphenhydramine and recheck in 1 hour', 'Slow the infusion rate', 'Lay the client flat with no oxygen'], actAns: [0, 1],
        mon: ['Airway and breath sounds', 'Blood pressure', 'Blood glucose', 'Urine color', 'Pupil size'], monAns: [0, 1],
        why: 'Throat tightness, wheezing and hypotension after a drug mean anaphylaxis. Stop the trigger and give IM epinephrine first (0.3–0.5 mg in adults); antihistamines don\'t treat airway swelling or shock. Watch the airway and BP closely.' },
      { kind: 'bowtie', course: 'Med-Surg II', who: 'A client with type 1 diabetes, 2 hours after lunchtime insulin, ate half the meal. Now shaky, sweaty and irritable, but alert and able to swallow. Fingerstick glucose 52 mg/dL.',
        prompt: 'Complete the bowtie.',
        cond: ['Hypoglycemia', 'Diabetic ketoacidosis', 'Hyperosmolar hyperglycemic state', 'Anxiety'], condAns: 0,
        act: ['Give 15 g of fast-acting carbohydrate', 'Recheck glucose in 15 minutes', 'Give the next insulin dose early', 'Give glucagon IM first', 'Have the client lie down and rest'], actAns: [0, 1],
        mon: ['Blood glucose', 'Level of consciousness', 'Serum ketones', 'Urine output', 'Hemoglobin A1c'], monAns: [0, 1],
        why: 'Use the rule of 15: 15 g of fast carbs (4 oz juice, glucose tablets), recheck in 15 minutes, repeat if still below 70, then a snack with protein. Glucagon or IV dextrose is for a client who can\'t swallow safely.' },
      { kind: 'bowtie', course: 'Med-Surg I', who: 'A client with chest trauma suddenly has severe shortness of breath. Trachea shifted to the right. No breath sounds on the left. BP 78/40 mm Hg, heart rate 136/min, neck veins distended.',
        prompt: 'Complete the bowtie.',
        cond: ['Tension pneumothorax', 'Pulmonary embolism', 'Myocardial infarction', 'Pneumonia'], condAns: 0,
        act: ['Call for emergency needle decompression', 'Give high-flow oxygen', 'Place the client flat', 'Give a nebulizer treatment', 'Recheck the vital signs in 30 minutes'], actAns: [0, 1],
        mon: ['SpO₂ and breath sounds', 'Blood pressure', 'Blood glucose', 'Temperature', 'Bowel sounds'], monAns: [0, 1],
        why: 'Air trapped in the chest pushes the trachea away and compresses the heart and great vessels (low BP, distended neck veins). It needs immediate decompression, then a chest tube. This is a medical emergency.' },
      { kind: 'bowtie', course: 'Med-Surg II', who: 'A client with a new long-leg cast for a tibia fracture rates pain 10/10, not relieved by morphine. Pain gets worse when the nurse moves the toes. Toes feel tingly. Pedal pulse is present.',
        prompt: 'Complete the bowtie.',
        cond: ['Compartment syndrome', 'Normal fracture pain', 'Deep vein thrombosis', 'Fat embolism'], condAns: 0,
        act: ['Notify the provider at once', 'Keep the leg at heart level', 'Raise the leg above the heart', 'Wrap the cast with an elastic bandage', 'Give more morphine and recheck in 1 hour'], actAns: [0, 1],
        mon: ['Pain with passive stretch and sensation', 'Capillary refill and pulses in the toes', 'Blood glucose', 'Bowel sounds', 'Temperature'], monAns: [0, 1],
        why: 'Pain out of proportion that worsens with passive stretch, plus tingling, are early signs of compartment syndrome. A pulse can still be present. Keep the limb at heart level (raising it lowers blood flow) and get the cast opened fast; the muscle can die within hours.' },
      { kind: 'bowtie', course: 'Peds', who: 'A 4-year-old who has not been vaccinated has a fever of 39.8 °C (103.6 °F), drools, sits leaning forward on the hands and speaks in a muffled voice. Started suddenly tonight.',
        prompt: 'Complete the bowtie.',
        cond: ['Epiglottitis', 'Croup', 'Strep throat', 'Asthma'], condAns: 0,
        act: ['Keep the child calm on the parent\'s lap', 'Have emergency airway equipment ready', 'Look in the throat with a tongue blade', 'Lay the child flat for a throat swab', 'Give a cool-mist treatment and discharge'], actAns: [0, 1],
        mon: ['Signs of airway blockage (stridor, retractions)', 'SpO₂', 'Bowel sounds', 'Blood glucose', 'Head circumference'], monAns: [0, 1],
        why: 'Drooling, tripod position, muffled voice and high fever point to epiglottitis, a swollen airway that can close completely. Don\'t put anything in the mouth or upset the child. Keep them upright and calm until the airway is secured.' }
    ] },
    { id: 'trend', title: 'Standalone trend items', blurb: '5 single items with data over time. Spot the direction things are going, not just one number.', items: [
      { kind: 'mc', course: 'Med-Surg I', who: 'A client returned from abdominal surgery at 1500.',
        table: { head: ['', '1600', '1700', '1800', '1900'], rows: [['Heart rate (/min)', '88', '96', '108', '118'], ['Blood pressure (mm Hg)', '128/80', '120/76', '108/70', '96/60'], ['Urine output (mL/h)', '60', '40', '25', '15'], ['Wound drain (mL/h)', '30', '60', '110', '150']] },
        prompt: 'Which conclusion about the trend is most accurate?',
        opts: ['The client is bleeding and developing hypovolemic shock', 'These are normal changes after surgery', 'The client is in pain and needs more analgesia', 'The client is fluid overloaded'], ans: 0,
        why: 'Each hour the heart rate climbs, the BP and urine output fall, and the drain output rises. Together they show ongoing bleeding. Report the trend to the surgeon now; don\'t wait for the BP to crash.' },
      { kind: 'matrix', course: 'Critical Care', who: 'A client with a head injury is monitored every hour.',
        table: { head: ['', '0800', '0900', '1000'], rows: [['Blood pressure (mm Hg)', '130/80', '150/70', '176/62'], ['Heart rate (/min)', '84', '66', '52'], ['Respirations', '18, regular', '14, regular', '10, irregular'], ['Glasgow Coma Scale', '13', '11', '8'], ['Temperature', '37.0 °C', '37.0 °C', '37.0 °C']] },
        prompt: 'For each trend, choose whether it is a sign of rising intracranial pressure.',
        cols: ['Sign of rising ICP', 'Not a sign'],
        rows: [['Widening pulse pressure', 0], ['Falling heart rate', 0], ['Slower, irregular breathing', 0], ['Falling Glasgow Coma Scale', 0], ['Steady temperature', 1]],
        why: 'Rising systolic BP with a widening pulse pressure, bradycardia and irregular respirations is Cushing\'s triad, a late sign of rising ICP. A falling level of consciousness is the earliest and most important sign. Notify the provider right away.' },
      { kind: 'mc', course: 'Med-Surg I', who: 'A client admitted with black, tarry stools.',
        table: { head: ['', 'Day 1, 0800', 'Day 1, 2000', 'Day 2, 0800'], rows: [['Hemoglobin (g/dL)', '9.8', '8.6', '7.1'], ['BUN (mg/dL)', '22', '38', '46'], ['Creatinine (mg/dL)', '0.9', '0.9', '1.0'], ['Heart rate (/min)', '92', '104', '116']] },
        prompt: 'Which conclusion about the trend is most accurate?',
        opts: ['The upper GI bleed is continuing', 'The kidneys are failing', 'The client is recovering as expected', 'The client is dehydrated from too little intake'], ans: 0,
        why: 'Falling hemoglobin with a rising heart rate shows ongoing blood loss. BUN rises with a stable creatinine because the gut digests the blood protein, a classic sign of an upper GI bleed. Report it and anticipate a transfusion and endoscopy.' },
      { kind: 'sata', course: 'Pharmacology', who: 'A client taking lithium for bipolar disorder has had vomiting and diarrhea for 2 days.',
        table: { head: ['', 'Last month', 'Yesterday', 'Today'], rows: [['Lithium level (mEq/L)', '0.9', '1.4', '2.1'], ['Sodium (mEq/L)', '139', '136', '133'], ['Tremor', 'Fine hand tremor', 'Fine hand tremor', 'Coarse tremor'], ['Mental status', 'Alert', 'Alert', 'Confused']] },
        prompt: 'Which actions should the nurse take? Select all that apply.',
        opts: [['Hold the next lithium dose', 1], ['Notify the provider', 1], ['Watch for seizures and keep the client safe', 1], ['Restrict sodium in the diet', 0], ['Give the next dose with food to ease the nausea', 0], ['Monitor intake and output', 1]],
        why: 'The level has climbed into the toxic range (above 1.5) along with a coarse tremor and confusion. Vomiting and diarrhea cause fluid and sodium loss, so the kidneys hold on to lithium. Low sodium raises lithium levels, so don\'t restrict it.' },
      { kind: 'mc', course: 'Med-Surg I', who: 'A client with COPD. The oxygen was turned up to 6 L at 0900 for an SpO₂ of 86%.',
        table: { head: ['', '0800', '1000', '1200'], rows: [['Oxygen', '2 L', '6 L', '6 L'], ['SpO₂', '86%', '97%', '98%'], ['pH', '7.36', '7.30', '7.24'], ['PaCO₂ (mm Hg)', '52', '62', '74'], ['Mental status', 'Alert', 'Drowsy', 'Hard to rouse']] },
        prompt: 'Which conclusion about the trend is most accurate?',
        opts: ['Too much oxygen is worsening carbon dioxide retention', 'The client\'s oxygenation is improving, so no action is needed', 'The client is developing metabolic alkalosis', 'The client is sleeping well and should be left to rest'], ans: 0,
        why: 'The SpO₂ looks better, but PaCO₂ keeps rising and the pH keeps falling, with worsening drowsiness: respiratory acidosis. In clients who retain CO₂, aim for SpO₂ of 88–92%. Report it, and expect to lower the oxygen and possibly start BiPAP.' }
    ] }
  ];
  [['Anaphylaxis', 'Hypoglycemia', 'Tension pneumothorax', 'Compartment syndrome', 'Epiglottitis'],
   ['Bleeding after surgery', 'Rising intracranial pressure', 'Upper GI bleed', 'Lithium toxicity', 'Oxygen and CO₂ retention in COPD']].forEach(function (t, k) { SETS[k].items.forEach(function (it, j) { it.topic = t[j]; }); });
  var TKEY = 'statrn-ngn-timed';
  function timedOn() { try { return localStorage.getItem(TKEY) === '1'; } catch (e) { return false; } }

  /* ------------------------------------------------------------------ helpers */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function btn(text, cls, fn) { var b = el('button', 'ngn-b ' + (cls || ''), text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function store(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function reduced() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* Shared display order for answer choices (dc-runtime.js). Picks are kept and scored by the choice's own index. */
  function orderOf(stem, opts) { return window.STATRN_ORDER ? window.STATRN_ORDER(stem, opts) : opts.map(function (_, i) { return i; }); }

  /* ------------------------------------------------------------------ scoring */
  function maxOf(it) {
    if (it.kind === 'highlight') return it.parts.filter(function (p) { return Array.isArray(p) && p[1]; }).length;
    if (it.kind === 'sata') return it.opts.filter(function (o) { return o[1]; }).length;
    if (it.kind === 'matrix') return it.rows.length;
    if (it.kind === 'cloze') return it.link ? 1 : it.blanks.length;
    if (it.kind === 'mc') return 1;
    if (it.kind === 'bowtie') return 5;
    return 0;
  }
  function scoreOf(it, a) {
    if (it.kind === 'highlight' || it.kind === 'sata') {
      var list = it.kind === 'sata' ? it.opts : it.parts.filter(function (p) { return Array.isArray(p); }), s = 0;
      (a.sel || []).forEach(function (i) { s += list[i][1] ? 1 : -1; });
      return Math.max(0, s);
    }
    if (it.kind === 'matrix') return it.rows.reduce(function (s, r, i) { return s + (a.pick && a.pick[i] === r[1] ? 1 : 0); }, 0);
    if (it.kind === 'cloze') { var n = it.blanks.reduce(function (s, b, i) { return s + (a.pick && a.pick[i] === b[1] ? 1 : 0); }, 0); return it.link ? (n === it.blanks.length ? 1 : 0) : n; }
    if (it.kind === 'mc') return a.pick === it.ans ? 1 : 0;
    if (it.kind === 'bowtie') {
      var s2 = a.cond === it.condAns ? 1 : 0;
      (a.act || []).forEach(function (i) { if (it.actAns.indexOf(i) >= 0) s2++; });
      (a.mon || []).forEach(function (i) { if (it.monAns.indexOf(i) >= 0) s2++; });
      return s2;
    }
    return 0;
  }
  function complete(it, a) {
    if (it.kind === 'highlight' || it.kind === 'sata') return (a.sel || []).length > 0;
    if (it.kind === 'matrix') return it.rows.every(function (r, i) { return a.pick && a.pick[i] != null; });
    if (it.kind === 'cloze') return it.blanks.every(function (b, i) { return a.pick && a.pick[i] != null; });
    if (it.kind === 'bowtie') return a.cond != null && (a.act || []).length === 2 && (a.mon || []).length === 2;
    if (it.kind === 'mc') return a.pick != null;
    return false;
  }
  var RULE = { highlight: 'Highlight · +/- scoring: +1 for each right pick, −1 for each wrong pick', sata: 'Select all that apply · +/- scoring: +1 for each right pick, −1 for each wrong pick',
    matrix: 'Matrix · 1 point for each row', cloze: 'Drop-down · 1 point for each blank', bowtie: 'Bowtie · 1 point for each of the 5 spots', mc: 'Multiple choice · 1 point' };
  function ruleOf(it) { var r = it.kind === 'cloze' && it.link ? 'Linked drop-down · rationale scoring: 1 point only if every blank is right' : RULE[it.kind]; return (it.table ? 'Trend · ' : '') + r; }

  /* ------------------------------------------------------------------ styles */
  var CSS = [
    '#ngn-app{font-family:Inter,system-ui,sans-serif;color:#0F1B2D;scroll-margin-top:110px}#ngn-app h2,#ngn-app .ngn-fb,#ngn-app .ngn-head{scroll-margin-top:110px}',
    '.ngn-b{min-height:44px;padding:0 18px;border-radius:10px;border:1.5px solid #C5CCD6;background:#fff;color:#0F1B2D;font:inherit;font-size:15px;font-weight:600;cursor:pointer}',
    '.ngn-b:focus-visible,.ngn-opt:focus-visible,.ngn-hl:focus-visible,.ngn-chip:focus-visible,.ngn-tab:focus-visible,.ngn-cell:focus-visible{outline:3px solid #C8102E;outline-offset:2px}',
    '.ngn-red{background:#C8102E;border-color:#C8102E;color:#fff}.ngn-red:disabled{background:#9AA3AF;border-color:#9AA3AF;cursor:default}',
    '.ngn-dark{background:#0F1B2D;border-color:#0F1B2D;color:#fff}',
    '.ngn-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}',
    '.ngn-card{display:flex;flex-direction:column;gap:10px;padding:20px;border:1px solid #E1E5EB;border-top:4px solid #C8102E;border-radius:14px;background:#fff}',
    '.ngn-card h3{margin:0;font-family:"Space Grotesk",sans-serif;font-size:21px;line-height:1.2}.ngn-card p{margin:0;font-size:15px;line-height:1.5;color:#3D4757}',
    '.ngn-tag{align-self:flex-start;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#B3192E}',
    '.ngn-best{font-size:14px;font-weight:600;color:#1E7B4F}',
    '.ngn-how{padding:18px 20px;border-radius:14px;background:#EAF0F8;border:1px solid #B9CBE6;font-size:15px;line-height:1.6}.ngn-how h3{margin:0 0 6px;font-family:"Space Grotesk",sans-serif;font-size:19px}.ngn-how ul{margin:0;padding-left:20px}',
    '.ngn-wrap{display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start}',
    '.ngn-chart{flex:1 1 360px;min-width:0;border:1px solid #E1E5EB;border-radius:14px;background:#fff;overflow:hidden}',
    '.ngn-main{flex:1.4 1 440px;min-width:0;display:flex;flex-direction:column;gap:14px}',
    '@media (min-width:980px){.ngn-chart{position:sticky;top:104px;max-height:calc(100vh - 120px);overflow:auto}}',
    '.ngn-tabs{display:flex;gap:4px;padding:8px;background:#0F1B2D;overflow-x:auto}',
    '.ngn-tab{position:relative;flex:0 0 auto;min-height:40px;padding:0 12px;border:0;border-radius:8px;background:transparent;color:#C9D2DE;font:inherit;font-size:14px;font-weight:600;cursor:pointer}',
    '.ngn-tab[aria-selected=true]{background:#fff;color:#0F1B2D}',
    '.ngn-new{margin-left:6px;padding:1px 6px;border-radius:999px;background:#FFE58A;color:#0F1B2D;font-size:11px;font-weight:700}',
    '.ngn-pane{padding:14px 16px;font-size:15px;line-height:1.55}.ngn-pane h4{margin:10px 0 4px;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#5B6676}.ngn-pane h4:first-child{margin-top:0}',
    '.ngn-pane table{width:100%;border-collapse:collapse;font-size:14.5px}.ngn-pane td{padding:6px 4px;border-bottom:1px solid #EEF1F5;vertical-align:top}.ngn-pane td:first-child{font-weight:600;width:42%}',
    '.ngn-fresh{background:#FFF8D6;border-radius:8px;padding:8px 10px}',
    '.ngn-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center}',
    '.ngn-step{font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#B3192E}',
    '.ngn-bar{height:8px;border-radius:999px;background:#E1E5EB;overflow:hidden}.ngn-bar i{display:block;height:100%;background:#C8102E;transition:width .3s}',
    '.ngn-q{padding:20px;border:1px solid #E1E5EB;border-radius:14px;background:#fff;display:flex;flex-direction:column;gap:14px}',
    '.ngn-q h2{margin:0;font-family:"Space Grotesk",sans-serif;font-size:20px;line-height:1.35}',
    '.ngn-rule{font-size:13px;color:#5B6676}',
    '.ngn-text{font-size:17px;line-height:2.1}',
    '.ngn-hl{font:inherit;font-size:16px;line-height:1.5;padding:2px 4px;margin:0 1px;border:0;border-bottom:2px dashed #9AA3AF;border-radius:4px;background:#F2F4F7;color:#0F1B2D;cursor:pointer;text-align:left}',
    '.ngn-hl[aria-pressed=true]{background:#FFE58A;border-bottom-color:#E0B800}',
    '.ngn-hl.ok{background:#DDF3E6;border-bottom:2px solid #1E7B4F}.ngn-hl.bad{background:#FDECEE;border-bottom:2px solid #C8102E;text-decoration:line-through}.ngn-hl.miss{background:#fff;outline:2px solid #1E7B4F}',
    '.ngn-opts{display:flex;flex-direction:column;gap:8px}',
    '.ngn-opt{display:flex;gap:10px;align-items:flex-start;min-height:48px;padding:10px 14px;border:1.5px solid #C5CCD6;border-radius:10px;background:#fff;font:inherit;font-size:16px;text-align:left;color:#0F1B2D;cursor:pointer}',
    '.ngn-opt .bx{flex:0 0 auto;width:20px;height:20px;margin-top:2px;border:2px solid #5B6676;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-size:14px;font-weight:700}',
    '.ngn-opt[aria-pressed=true]{border-color:#0F1B2D;background:#EEF1F5}.ngn-opt[aria-pressed=true] .bx{background:#0F1B2D;border-color:#0F1B2D;color:#fff}',
    '.ngn-opt.ok{border-color:#1E7B4F;background:#EAF7EF}.ngn-opt.bad{border-color:#C8102E;background:#FDECEE}.ngn-opt.miss{border-color:#1E7B4F;border-style:dashed}',
    '.ngn-mx{width:100%;border-collapse:collapse;font-size:15px}.ngn-mx th{font-size:13px;text-align:center;padding:8px 4px;color:#3D4757}.ngn-mx th:first-child{text-align:left}',
    '.ngn-mx td{padding:6px 4px;border-top:1px solid #EEF1F5;text-align:center}.ngn-mx td:first-child{text-align:left;padding-right:8px}',
    '.ngn-cell{width:44px;height:44px;border-radius:50%;border:2px solid #9AA3AF;background:#fff;cursor:pointer;font-size:18px;font-weight:700;color:#fff}',
    '.ngn-cell[aria-pressed=true]{background:#0F1B2D;border-color:#0F1B2D}',
    '.ngn-cell.ok{background:#1E7B4F;border-color:#1E7B4F}.ngn-cell.bad{background:#C8102E;border-color:#C8102E}.ngn-cell.miss{border-color:#1E7B4F;border-width:3px;border-style:dashed}',
    '.ngn-sel{min-height:44px;max-width:100%;margin:0 2px;padding:0 8px;border:1.5px solid #0F1B2D;border-radius:8px;background:#fff;font:inherit;font-size:15px;color:#0F1B2D}',
    '.ngn-sel.ok{border-color:#1E7B4F;background:#EAF7EF}.ngn-sel.bad{border-color:#C8102E;background:#FDECEE}',
    '.ngn-bow{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;align-items:center}',
    '@media (max-width:640px){.ngn-bow{grid-template-columns:1fr}}',
    '.ngn-col{display:flex;flex-direction:column;gap:8px}.ngn-col h4{margin:0;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#5B6676;text-align:center}',
    '.ngn-slot{min-height:52px;padding:8px 10px;border:2px dashed #9AA3AF;border-radius:10px;background:#F7F8FA;font-size:14.5px;display:flex;align-items:center;justify-content:center;text-align:center;color:#5B6676}',
    '.ngn-slot.full{border-style:solid;border-color:#0F1B2D;background:#fff;color:#0F1B2D;font-weight:600}.ngn-slot.mid{min-height:72px;border-color:#C8102E}',
    '.ngn-slot.ok{border-color:#1E7B4F;background:#EAF7EF}.ngn-slot.bad{border-color:#C8102E;background:#FDECEE}',
    '.ngn-bank h4{margin:6px 0;font-size:14px}.ngn-chips{display:flex;flex-wrap:wrap;gap:8px}',
    '.ngn-chip{min-height:44px;padding:8px 12px;border:1.5px solid #C5CCD6;border-radius:10px;background:#fff;font:inherit;font-size:14.5px;text-align:left;color:#0F1B2D;cursor:pointer}',
    '.ngn-chip[aria-pressed=true]{border-color:#0F1B2D;background:#0F1B2D;color:#fff}',
    '.ngn-chip.ok{border-color:#1E7B4F;background:#EAF7EF;color:#0F1B2D}.ngn-chip.bad{border-color:#C8102E;background:#FDECEE;color:#0F1B2D}.ngn-chip.miss{border-color:#1E7B4F;border-style:dashed}',
    '.ngn-fb{padding:16px 18px;border-radius:12px;border-left:5px solid #1E7B4F;background:#EAF7EF;font-size:15.5px;line-height:1.6}.ngn-fb.part{border-left-color:#9A6700;background:#FFF4D6}.ngn-fb.zero{border-left-color:#C8102E;background:#FDECEE}',
    '.ngn-fb strong{display:block;font-family:"Space Grotesk",sans-serif;font-size:19px;margin-bottom:4px}',
    '.ngn-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}',
    '.ngn-chartbtn{display:none}@media (max-width:979px){.ngn-chartbtn{display:inline-flex;align-items:center}.ngn-chart.shut{display:none}}',
    '.ngn-sum{display:flex;flex-direction:column;gap:14px;padding:24px;border:1px solid #E1E5EB;border-top:4px solid #C8102E;border-radius:14px;background:#fff}',
    '.ngn-big{font-family:"Space Grotesk",sans-serif;font-size:44px;font-weight:700;line-height:1}',
    '.ngn-steps{width:100%;border-collapse:collapse;font-size:15px}.ngn-steps td{padding:8px 4px;border-top:1px solid #EEF1F5}.ngn-steps td:last-child{text-align:right;font-weight:600}',
    '.ngn-who{padding:14px 16px;border-radius:12px;background:#0F1B2D;color:#fff;font-size:15.5px;line-height:1.55}',
    '.ngn-trend{width:100%;border-collapse:collapse;font-size:14.5px}.ngn-trend th,.ngn-trend td{padding:7px 6px;border-bottom:1px solid #E1E5EB;text-align:center}.ngn-trend th{background:#EEF1F5;font-size:13px}.ngn-trend td:first-child,.ngn-trend th:first-child{text-align:left;font-weight:600}',
    '.ngn-tw{overflow-x:auto;border:1px solid #E1E5EB;border-radius:10px}',
    '.ngn-opt .bx.rd{border-radius:50%}',
    '.ngn-sec{margin:28px 0 12px;font-family:"Space Grotesk",sans-serif;font-size:24px}.ngn-sec:first-child{margin-top:0}',
    '.ngn-timed{display:flex;gap:10px;align-items:center;margin:0 0 18px;font-size:15px;font-weight:600}.ngn-timed input{width:22px;height:22px;accent-color:#C8102E}',
    '.ngn-clock{font-variant-numeric:tabular-nums;font-weight:700;font-size:15px;padding:6px 10px;border-radius:8px;background:#EEF1F5}.ngn-clock.up{background:#FDECEE;color:#9B0E24}',
    '.ngn-local{font-size:13px;color:#5B6676}',
    '.ngn-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}'
  ].join('');

  /* ------------------------------------------------------------------ app */
  var app, run = null;

  function home() {
    run = null; tick();
    app.innerHTML = '';
    var saved = load();
    var how = el('div', 'ngn-how');
    how.appendChild(el('h3', null, 'How Next Gen scoring works'));
    var ul = el('ul');
    ['Select all that apply and highlight items use +/- scoring: each right pick earns a point, each wrong pick takes one away, and you can\'t go below 0. Guessing extra answers costs you.',
      'Matrix, drop-down and bowtie items give 1 point for each row, blank or spot you get right, so partial credit counts.',
      'Linked drop-downs use rationale scoring: the answer and its reason count as 1 point, so you need every blank right to earn it.',
      'Each case follows the 6 clinical judgment steps: recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action, evaluate outcomes.'].forEach(function (t) { ul.appendChild(el('li', null, t)); });
    how.appendChild(ul);
    var tw = el('label', 'ngn-timed'), tb = el('input'); tb.type = 'checkbox'; tb.id = 'ngn-timed'; tb.checked = timedOn();
    tb.addEventListener('change', function () { try { localStorage.setItem(TKEY, tb.checked ? '1' : '0'); } catch (e) {} });
    tw.appendChild(tb); tw.appendChild(document.createTextNode('Timed mode: 12 minutes for each case, 2 minutes for each standalone item'));
    app.appendChild(tw);
    app.appendChild(el('h2', 'ngn-sec', 'Case studies'));
    var grid = el('div', 'ngn-cards');
    CASES.forEach(function (c) {
      var card = el('article', 'ngn-card');
      card.appendChild(el('span', 'ngn-tag', c.course + ' · 6 items'));
      card.appendChild(el('h3', null, c.title));
      card.appendChild(el('p', null, c.who));
      var r = saved[c.id];
      if (r) { card.appendChild(el('span', 'ngn-best', 'Best score: ' + r.best + '% · played ' + r.n + (r.n === 1 ? ' time' : ' times'))); card.appendChild(el('span', 'ngn-local', 'Saved on this device')); }
      var b = btn(r ? 'Play again' : 'Start case', 'ngn-red', function () { start(c); }); b.setAttribute('aria-label', (r ? 'Play again: ' : 'Start case: ') + c.title);
      b.style.alignSelf = 'flex-start'; b.style.marginTop = 'auto';
      card.appendChild(b);
      grid.appendChild(card);
    });
    app.appendChild(grid);
    app.appendChild(el('h2', 'ngn-sec', 'Standalone items'));
    var g2 = el('div', 'ngn-cards');
    SETS.forEach(function (st) {
      var card = el('article', 'ngn-card'); card.id = 'ngn-set-' + st.id;
      card.appendChild(el('span', 'ngn-tag', 'Mixed courses · ' + st.items.length + ' items'));
      card.appendChild(el('h3', null, st.title));
      card.appendChild(el('p', null, st.blurb));
      var r = saved['set-' + st.id];
      if (r) { card.appendChild(el('span', 'ngn-best', 'Best score: ' + r.best + '% · played ' + r.n + (r.n === 1 ? ' time' : ' times'))); card.appendChild(el('span', 'ngn-local', 'Saved on this device')); }
      var b = btn(r ? 'Play again' : 'Start', 'ngn-red', function () { start(st, true); }); b.setAttribute('aria-label', (r ? 'Play again: ' : 'Start: ') + st.title);
      b.style.alignSelf = 'flex-start'; b.style.marginTop = 'auto';
      card.appendChild(b); g2.appendChild(card);
    });
    app.appendChild(g2);
    var hw = el('div'); hw.style.marginTop = '28px'; hw.appendChild(how); app.appendChild(hw);
  }

  function start(c, isSet) {
    run = { c: c, set: !!isSet, end: timedOn() ? Date.now() + (isSet ? 2 * 60000 * c.items.length : 12 * 60000) : 0, t0: Date.now(), i: 0, ans: c.items.map(function () { return {}; }), done: c.items.map(function () { return false; }), pts: [], tab: 'notes', seen: { notes: -1, vitals: -1, labs: -1, orders: -1 }, chartOpen: false };
    tick();
    draw(true);
  }

  var timer = null;
  function fmt(ms) { var t = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  function tick() {
    if (timer) { clearInterval(timer); timer = null; }
    if (!run || !run.end) return;
    timer = setInterval(function () {
      var k = document.getElementById('ngn-clock'); if (!run || !k) return;
      var left = run.end - Date.now();
      k.textContent = left > 0 ? fmt(left) + ' left' : 'Time\'s up';
      if (left <= 0 && !run.up) { run.up = true; k.className = 'ngn-clock up'; var n = document.getElementById('ngn-upnote'); if (n) n.hidden = false; }
    }, 1000);
  }

  function visible(list, i) { return (list || []).filter(function (x) { return x.at <= i; }); }

  function chart() {
    var c = run.c, i = run.i, box = el('aside', 'ngn-chart' + (run.chartOpen ? '' : ' shut'));
    box.id = 'ngn-chart'; box.setAttribute('aria-label', 'Patient chart');
    var tabs = el('div', 'ngn-tabs'); tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Chart sections');
    var T = [['notes', 'Nurse\'s notes'], ['vitals', 'Vital signs'], ['labs', 'Labs'], ['orders', 'Orders']];
    T.forEach(function (t) {
      var list = visible(c.chart[t[0]], i);
      var fresh = list.some(function (x) { return x.at === i && i > 0; });
      var b = el('button', 'ngn-tab', t[1]); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', run.tab === t[0] ? 'true' : 'false');
      if (fresh) { var n = el('span', 'ngn-new', 'New'); b.appendChild(n); }
      b.addEventListener('click', function () { run.tab = t[0]; draw(false, '.ngn-tab[aria-selected=true]'); });
      tabs.appendChild(b);
    });
    box.appendChild(tabs);
    var pane = el('div', 'ngn-pane'); pane.setAttribute('role', 'tabpanel');
    var list = visible(c.chart[run.tab], i).slice().reverse();
    if (!list.length) pane.appendChild(el('p', null, run.tab === 'orders' ? 'No new orders yet.' : 'Nothing charted yet.'));
    list.forEach(function (x) {
      var wrap = el('div', x.at === i && i > 0 ? 'ngn-fresh' : null);
      wrap.appendChild(el('h4', null, (x.time ? x.time : 'Orders') + (x.at === i && i > 0 ? ' · new' : '')));
      if (x.text) wrap.appendChild(el('p', null, x.text)).style.margin = '0 0 8px';
      if (x.rows) { var tb = el('table'); x.rows.forEach(function (r) { var tr = el('tr'); tr.appendChild(el('td', null, r[0])); tr.appendChild(el('td', null, r[1])); tb.appendChild(tr); }); wrap.appendChild(tb); }
      pane.appendChild(wrap);
    });
    box.appendChild(pane);
    return box;
  }

  function opt(text, pressed, onClick, mark) {
    var b = el('button', 'ngn-opt' + (mark ? ' ' + mark : '')); b.type = 'button';
    b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    var bx = el('span', 'bx', pressed ? '✓' : ''); bx.setAttribute('aria-hidden', 'true'); b.appendChild(bx);
    b.appendChild(el('span', null, text));
    if (onClick) b.addEventListener('click', onClick); else b.disabled = true;
    return b;
  }

  function body(it, a, shown) {
    var w = el('div');
    if (it.table) {
      var tw = el('div', 'ngn-tw'), tt = el('table', 'ngn-trend'), th = el('thead'), hr0 = el('tr');
      it.table.head.forEach(function (x, k) { var c0 = el('th', null, x || 'Finding'); c0.setAttribute('scope', 'col'); hr0.appendChild(c0); });
      th.appendChild(hr0); tt.appendChild(th);
      var tbd = el('tbody'); it.table.rows.forEach(function (r) { var tr = el('tr'); r.forEach(function (x, k) { var c1 = el(k ? 'td' : 'th', null, x); if (!k) c1.setAttribute('scope', 'row'); tr.appendChild(c1); }); tbd.appendChild(tr); });
      tt.appendChild(tbd); tw.appendChild(tt); w.appendChild(tw); w.style.display = 'flex'; w.style.flexDirection = 'column'; w.style.gap = '14px';
    }
    if (it.kind === 'mc') {
      var mb = el('div', 'ngn-opts'); mb.setAttribute('role', 'group'); mb.setAttribute('aria-label', 'Answer choices');
      orderOf(it.prompt, it.opts).forEach(function (idx, pos) {
        var o = it.opts[idx], on = a.pick === idx, mark = shown ? (on ? (idx === it.ans ? 'ok' : 'bad') : (idx === it.ans ? 'miss' : '')) : '';
        var b = opt(o, on, shown ? null : function () { a.pick = idx; draw(false, '.ngn-opts .ngn-opt:nth-child(' + (pos + 1) + ')'); }, mark);
        b.querySelector('.bx').className = 'bx rd'; mb.appendChild(b);
      });
      w.appendChild(mb);
      if (shown) w.appendChild(el('p', 'ngn-rule', 'Green: right. Red: your pick, wrong. Dashed green: the right answer.'));
    }
    if (it.kind === 'highlight') {
      var p = el('p', 'ngn-text'); var k = 0; a.sel = a.sel || [];
      it.parts.forEach(function (part) {
        if (!Array.isArray(part)) { p.appendChild(document.createTextNode(part)); return; }
        var idx = k++, on = a.sel.indexOf(idx) >= 0;
        var b = el('button', 'ngn-hl', part[0]); b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('data-k', idx);
        if (shown) { b.disabled = true; if (on) b.className += part[1] ? ' ok' : ' bad'; else if (part[1]) b.className += ' miss'; }
        else b.addEventListener('click', function () { var j = a.sel.indexOf(idx); if (j >= 0) a.sel.splice(j, 1); else a.sel.push(idx); draw(false, '.ngn-hl[data-k="' + idx + '"]'); });
        p.appendChild(b);
      });
      w.appendChild(p);
      if (shown) w.appendChild(el('p', 'ngn-rule', 'Green: right pick. Red, crossed out: wrong pick. Green outline: a finding you missed.'));
    }
    if (it.kind === 'sata') {
      var box = el('div', 'ngn-opts'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Answer choices'); a.sel = a.sel || [];
      orderOf(it.prompt, it.opts.map(function (o) { return o[0]; })).forEach(function (idx, pos) {
        var o = it.opts[idx], on = a.sel.indexOf(idx) >= 0, mark = shown ? (on ? (o[1] ? 'ok' : 'bad') : (o[1] ? 'miss' : '')) : '';
        var b = opt(o[0], on, shown ? null : function () { var j = a.sel.indexOf(idx); if (j >= 0) a.sel.splice(j, 1); else a.sel.push(idx); draw(false, '.ngn-opts .ngn-opt:nth-child(' + (pos + 1) + ')'); }, mark);
        box.appendChild(b);
      });
      w.appendChild(box);
      if (shown) w.appendChild(el('p', 'ngn-rule', 'Green: right pick. Red: wrong pick. Dashed green: a right answer you didn\'t pick.'));
    }
    if (it.kind === 'matrix') {
      var t = el('table', 'ngn-mx'), hr = el('tr'); a.pick = a.pick || [];
      hr.appendChild(el('th', null, 'Finding or action'));
      it.cols.forEach(function (c) { hr.appendChild(el('th', null, c)); });
      var thead = el('thead'); thead.appendChild(hr); t.appendChild(thead);
      var tb = el('tbody');
      it.rows.forEach(function (r, ri) {
        var tr = el('tr'); var lab = el('td', null, r[0]); tr.appendChild(lab);
        var grp = [];
        it.cols.forEach(function (c, ci) {
          var td = el('td'), on = a.pick[ri] === ci;
          var b = el('button', 'ngn-cell'); b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
          b.setAttribute('aria-label', r[0] + ': ' + c); b.setAttribute('data-rc', ri + '-' + ci);
          if (shown) { b.disabled = true; if (on) { b.className += r[1] === ci ? ' ok' : ' bad'; b.textContent = r[1] === ci ? '✓' : '✗'; } else if (r[1] === ci) b.className += ' miss'; }
          else b.addEventListener('click', function () { a.pick[ri] = ci; draw(false, '[data-rc="' + ri + '-' + ci + '"]'); });
          td.appendChild(b); tr.appendChild(td); grp.push(b);
        });
        tb.appendChild(tr);
      });
      t.appendChild(tb); w.appendChild(t);
      if (shown) w.appendChild(el('p', 'ngn-rule', 'Green ✓: right. Red ✗: wrong. Dashed green circle: the right answer for that row.'));
    }
    if (it.kind === 'cloze') {
      var p2 = el('p', 'ngn-text'); a.pick = a.pick || [];
      it.text.split(/(\{\d\})/).forEach(function (seg) {
        var m = /^\{(\d)\}$/.exec(seg);
        if (!m) { p2.appendChild(document.createTextNode(seg)); return; }
        var bi = +m[1], bl = it.blanks[bi], s = el('select', 'ngn-sel'); s.setAttribute('aria-label', 'Blank ' + (bi + 1)); s.setAttribute('data-b', bi);
        var o0 = el('option', null, 'Select…'); o0.value = ''; s.appendChild(o0);
        orderOf(it.prompt + ' ' + it.text + ' {' + bi + '}', bl[0]).forEach(function (oi) { var op = el('option', null, bl[0][oi]); op.value = String(oi); if (a.pick[bi] === oi) op.selected = true; s.appendChild(op); });
        if (shown) { s.disabled = true; s.className += a.pick[bi] === bl[1] ? ' ok' : ' bad'; }
        else s.addEventListener('change', function () { a.pick[bi] = s.value === '' ? null : +s.value; draw(false, 'select[data-b="' + bi + '"]'); });
        p2.appendChild(s);
        if (shown && a.pick[bi] !== bl[1]) { var fix = el('strong', null, ' (' + bl[0][bl[1]] + ')'); fix.style.color = '#1E7B4F'; p2.appendChild(fix); }
      });
      w.appendChild(p2);
    }
    if (it.kind === 'bowtie') {
      a.act = a.act || []; a.mon = a.mon || [];
      var bow = el('div', 'ngn-bow');
      function slot(label, val, list, ans, mid) {
        var s = el('div', 'ngn-slot' + (val != null ? ' full' : '') + (mid ? ' mid' : ''), val != null ? list[val] : label);
        if (shown && val != null) s.className += (Array.isArray(ans) ? ans.indexOf(val) >= 0 : ans === val) ? ' ok' : ' bad';
        return s;
      }
      var cA = el('div', 'ngn-col'); cA.appendChild(el('h4', null, 'Actions to take'));
      cA.appendChild(slot('Action 1', a.act[0], it.act, it.actAns)); cA.appendChild(slot('Action 2', a.act[1], it.act, it.actAns));
      var cC = el('div', 'ngn-col'); cC.appendChild(el('h4', null, 'Condition most likely'));
      cC.appendChild(slot('Condition', a.cond, it.cond, it.condAns, true));
      var cM = el('div', 'ngn-col'); cM.appendChild(el('h4', null, 'Parameters to monitor'));
      cM.appendChild(slot('Parameter 1', a.mon[0], it.mon, it.monAns)); cM.appendChild(slot('Parameter 2', a.mon[1], it.mon, it.monAns));
      bow.appendChild(cA); bow.appendChild(cC); bow.appendChild(cM);
      w.appendChild(bow);
      function bank(title, list, key, n, ans) {
        var d = el('div', 'ngn-bank'); d.appendChild(el('h4', null, title + (n > 1 ? ' (pick ' + n + ')' : ' (pick 1)')));
        var chips = el('div', 'ngn-chips'); chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', title);
        orderOf(it.prompt + ' ' + key, list).forEach(function (idx) {
          var txt = list[idx], on = key === 'cond' ? a.cond === idx : a[key].indexOf(idx) >= 0;
          var b = el('button', 'ngn-chip', txt); b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('data-c', key + idx);
          var right = Array.isArray(ans) ? ans.indexOf(idx) >= 0 : ans === idx;
          if (shown) { b.disabled = true; if (on) b.className += right ? ' ok' : ' bad'; else if (right) b.className += ' miss'; }
          else b.addEventListener('click', function () {
            if (key === 'cond') a.cond = a.cond === idx ? null : idx;
            else { var j = a[key].indexOf(idx); if (j >= 0) a[key].splice(j, 1); else { if (a[key].length >= 2) a[key].shift(); a[key].push(idx); } }
            draw(false, '[data-c="' + key + idx + '"]');
          });
          chips.appendChild(b);
        });
        d.appendChild(chips); return d;
      }
      w.appendChild(bank('Condition', it.cond, 'cond', 1, it.condAns));
      w.appendChild(bank('Actions to take', it.act, 'act', 2, it.actAns));
      w.appendChild(bank('Parameters to monitor', it.mon, 'mon', 2, it.monAns));
      if (shown) w.appendChild(el('p', 'ngn-rule', 'Green: right. Red: wrong. Dashed green: a right answer you didn\'t pick.'));
    }
    return w;
  }

  function draw(top, focusSel) {
    var c = run.c, i = run.i, it = c.items[i], a = run.ans[i], shown = run.done[i], N = c.items.length;
    app.innerHTML = '';
    var head = el('div', 'ngn-head');
    var lt = el('div'); lt.appendChild(el('span', 'ngn-step', run.set ? 'Standalone · ' + it.course : c.course + ' · ' + c.title));
    head.appendChild(lt);
    var rt = el('div', 'ngn-row');
    if (run.end) { var left = run.end - Date.now(), ck = el('span', 'ngn-clock' + (left > 0 ? '' : ' up'), left > 0 ? fmt(left) + ' left' : 'Time\'s up'); ck.id = 'ngn-clock'; ck.setAttribute('aria-label', 'Time left'); rt.appendChild(ck); }
    if (!run.set) {
    var cb = btn(run.chartOpen ? 'Hide chart' : 'Open chart', 'ngn-chartbtn', function () { run.chartOpen = !run.chartOpen; draw(false, '.ngn-chartbtn'); });
    cb.setAttribute('aria-expanded', run.chartOpen ? 'true' : 'false'); cb.setAttribute('aria-controls', 'ngn-chart');
    rt.appendChild(cb);
    }
    rt.appendChild(btn(run.set ? 'All items' : 'All cases', '', function () { if (run.done.some(Boolean) && !run.done.every(Boolean) && !confirm('Leave this case? Your answers so far won\'t be saved.')) return; home(); scrollTop(); }));
    head.appendChild(rt);
    head.setAttribute('data-busy', 'case'); app.appendChild(head); /* the topic search button in the menu steps aside */
    if (run.end) { var up = el('p', 'ngn-fresh', 'Time\'s up. On test day you\'d move on. Finish for practice; your score still counts here.'); up.id = 'ngn-upnote'; up.style.margin = '0'; up.setAttribute('role', 'status'); up.hidden = run.end > Date.now(); app.appendChild(up); }
    var who = el('p', 'ngn-who', run.set ? it.who : c.who); who.style.margin = '0'; app.appendChild(who);
    var wrap = el('div', 'ngn-wrap');
    if (!run.set) wrap.appendChild(chart());
    var main = el('div', 'ngn-main');
    var prog = el('div'); prog.style.display = 'flex'; prog.style.flexDirection = 'column'; prog.style.gap = '6px';
    var pl = el('div', 'ngn-head'); pl.appendChild(el('span', 'ngn-step', 'Item ' + (i + 1) + ' of ' + N + ' · ' + (run.set ? (c.id === 'bowtie' ? 'Standalone bowtie' : 'Trend item') : STEPS[i])));
    var sc = run.pts.reduce(function (s, x) { return s + x[0]; }, 0), mx = run.pts.reduce(function (s, x) { return s + x[1]; }, 0);
    if (mx) pl.appendChild(el('span', 'ngn-rule', sc + ' / ' + mx + ' points so far'));
    prog.appendChild(pl);
    var bar = el('div', 'ngn-bar'); var fill = el('i'); fill.style.width = ((i + (shown ? 1 : 0)) / N * 100) + '%'; bar.appendChild(fill); prog.appendChild(bar);
    main.appendChild(prog);
    if (!run.set && i > 0 && c.items[i] && [c.chart.notes, c.chart.vitals, c.chart.labs, c.chart.orders].some(function (l) { return (l || []).some(function (x) { return x.at === i; }); })) {
      var nd = el('p', 'ngn-fresh', 'New in the chart: look for the tabs marked New before you answer.'); nd.style.margin = '0'; nd.style.fontSize = '15px'; nd.setAttribute('role', 'status'); main.appendChild(nd);
    }
    var q = el('section', 'ngn-q'); q.setAttribute('aria-labelledby', 'ngn-qh');
    var h = el('h2', null, it.prompt); h.id = 'ngn-qh'; h.tabIndex = -1; q.appendChild(h);
    q.appendChild(el('p', 'ngn-rule', ruleOf(it))).style.margin = '0';
    q.appendChild(body(it, a, shown));
    var row = el('div', 'ngn-row');
    if (!shown) {
      var sub = btn('Submit answer', 'ngn-red ngn-go', function () {
        var p = scoreOf(it, a), m = maxOf(it); run.pts[i] = [p, m]; run.done[i] = true; draw(false, '.ngn-fb');
      });
      sub.disabled = !complete(it, a);
      row.appendChild(sub);
      if (!complete(it, a)) row.appendChild(el('span', 'ngn-rule', it.kind === 'bowtie' ? 'Fill all 5 spots to submit.' : it.kind === 'matrix' ? 'Answer every row to submit.' : it.kind === 'cloze' ? 'Fill every blank to submit.' : it.kind === 'mc' ? 'Pick 1 answer to submit.' : 'Pick at least 1 to submit.'));
    } else {
      var p0 = run.pts[i][0], m0 = run.pts[i][1];
      var fb = el('div', 'ngn-fb' + (p0 === m0 ? '' : p0 === 0 ? ' zero' : ' part')); fb.tabIndex = -1; fb.setAttribute('role', 'status');
      fb.appendChild(el('strong', null, (p0 === m0 ? 'Full credit: ' : p0 === 0 ? 'No credit: ' : 'Partial credit: ') + p0 + ' of ' + m0 + ' points'));
      fb.appendChild(el('span', null, it.why));
      q.appendChild(fb);
      row.appendChild(btn(i < N - 1 ? 'Next item' : (run.set ? 'See results' : 'See case results'), 'ngn-red ngn-go', function () {
        if (i < N - 1) { run.i++; if (!run.set) run.tab = nextTab(); draw(true, '#ngn-qh'); } else summary();
      }));
    }
    q.appendChild(row);
    main.appendChild(q);
    wrap.appendChild(main);
    app.appendChild(wrap);
    if (top) scrollTop();
    if (focusSel) { var f = app.querySelector(focusSel); if (f) try { f.focus({ preventScroll: !top && focusSel !== '.ngn-fb' }); } catch (e) { f.focus(); } }
    if (focusSel === '.ngn-fb') { var fbe = app.querySelector('.ngn-fb'); if (fbe && fbe.scrollIntoView) fbe.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); }
  }

  /* open the chart tab that just got new data */
  function nextTab() {
    var c = run.c, i = run.i;
    var order = ['orders', 'notes', 'labs', 'vitals'];
    for (var k = 0; k < order.length; k++) if ((c.chart[order[k]] || []).some(function (x) { return x.at === i; })) return order[k];
    return run.tab;
  }

  function scrollTop() { var r = app.getBoundingClientRect(); if (r.top < 0 || r.top > window.innerHeight) window.scrollTo({ top: window.scrollY + r.top - 110, behavior: reduced() ? 'auto' : 'smooth' }); }

  function summary() {
    var c = run.c, isSet = run.set, used = Date.now() - run.t0, timed = !!run.end;
    if (timer) { clearInterval(timer); timer = null; }
    var lab = function (k) { return isSet ? c.items[k].topic : STEPS[k]; };
    var sc = run.pts.reduce(function (s, x) { return s + x[0]; }, 0), mx = run.pts.reduce(function (s, x) { return s + x[1]; }, 0), p = pct(sc, mx);
    var sk = (isSet ? 'set-' : '') + c.id, saved = load(), r = saved[sk] || { best: 0, n: 0 };
    var newBest = p > r.best;
    saved[sk] = { best: Math.max(r.best, p), n: r.n + 1, last: p };
    store(saved);
    app.innerHTML = '';
    var s = el('section', 'ngn-sum'); s.setAttribute('aria-labelledby', 'ngn-sh');
    s.appendChild(el('span', 'ngn-step', isSet ? 'Standalone · Results' : c.course + ' · Case results'));
    var h = el('h2', null, c.title); h.id = 'ngn-sh'; h.tabIndex = -1; h.style.margin = '0'; h.style.fontFamily = '"Space Grotesk",sans-serif'; s.appendChild(h);
    s.appendChild(el('div', 'ngn-big', p + '%'));
    s.appendChild(el('p', null, sc + ' of ' + mx + ' points' + (newBest && r.n ? ' · New best score!' : '') + (timed ? ' · Time used ' + fmt(used) + (run.up ? ' (over the limit)' : '') : ''))).style.margin = '0';
    s.appendChild(el('p', 'ngn-local', 'Your best score is saved on this device. To move it to another device, use Export progress on the Study tools page.')).style.margin = '0';
    var t = el('table', 'ngn-steps');
    run.pts.forEach(function (x, k) { var tr = el('tr'); tr.appendChild(el('td', null, (k + 1) + '. ' + lab(k))); tr.appendChild(el('td', null, x[0] + ' / ' + x[1])); t.appendChild(tr); });
    s.appendChild(t);
    var weak = run.pts.map(function (x, k) { return [x[1] ? x[0] / x[1] : 1, k]; }).filter(function (x) { return x[0] < 1; }).sort(function (a, b) { return a[0] - b[0]; });
    s.appendChild(el('p', null, weak.length ? 'Focus next time on: ' + weak.slice(0, 2).map(function (x) { return (isSet ? lab(x[1]) : lab(x[1]).toLowerCase()); }).join(' and ') + '.' : (isSet ? 'Every item was full credit. Nice work.' : 'Every step was full credit. Try another case.'))).style.margin = '0';
    var row = el('div', 'ngn-row');
    row.appendChild(btn(isSet ? 'Try these again' : 'Try this case again', 'ngn-red', function () { start(c, isSet); }));
    row.appendChild(btn(isSet ? 'All cases and items' : 'All cases', 'ngn-dark', function () { home(); scrollTop(); }));
    if (!isSet && c.video) { var v = el('a', 'ngn-b', 'Watch the 1-minute video'); v.href = '/v/' + c.video + '/'; v.style.display = 'inline-flex'; v.style.alignItems = 'center'; v.style.textDecoration = 'none'; row.appendChild(v); }
    s.appendChild(row);
    app.appendChild(s);
    scrollTop(); h.focus({ preventScroll: true });
  }

  function mount() {
    app = document.getElementById('ngn-app');
    if (!app || app.getAttribute('data-ngn')) return;
    app.setAttribute('data-ngn', '1'); app.__dcOwn = 1; /* the page script leaves the case alone when it draws again */
    if (!document.getElementById('ngn-css')) { var st = el('style'); st.id = 'ngn-css'; st.textContent = CSS; document.head.appendChild(st); }
    if (!route()) home();
  }
  function route() {
    var m = /^#(case|set)-([a-z0-9-]+)$/.exec(location.hash); if (!m) return false;
    var c = (m[1] === 'case' ? CASES : SETS).filter(function (x) { return x.id === m[2]; })[0];
    if (c) start(c, m[1] === 'set'); return !!c;
  }
  window.addEventListener('hashchange', function () { if (app) route(); });
  window.STATRN_NGN = { cases: CASES, sets: SETS, scoreOf: scoreOf, maxOf: maxOf };
  /* The page runtime renders on DOMContentLoaded; mount after it, and again if a re-render replaces the container. */
  function boot() { setTimeout(mount, 0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  new MutationObserver(function () { var x = document.getElementById('ngn-app'); if (x && !x.getAttribute('data-ngn')) mount(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
