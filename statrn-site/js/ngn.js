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
        { kind: 'cloze', prompt: 'Complete the sentence using the chart.',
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
        { kind: 'cloze', prompt: 'Complete the sentences using the labs.',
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

  /* ------------------------------------------------------------------ helpers */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function btn(text, cls, fn) { var b = el('button', 'ngn-b ' + (cls || ''), text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function store(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function reduced() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* ------------------------------------------------------------------ scoring */
  function maxOf(it) {
    if (it.kind === 'highlight') return it.parts.filter(function (p) { return Array.isArray(p) && p[1]; }).length;
    if (it.kind === 'sata') return it.opts.filter(function (o) { return o[1]; }).length;
    if (it.kind === 'matrix') return it.rows.length;
    if (it.kind === 'cloze') return it.blanks.length;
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
    if (it.kind === 'cloze') return it.blanks.reduce(function (s, b, i) { return s + (a.pick && a.pick[i] === b[1] ? 1 : 0); }, 0);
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
    return false;
  }
  var RULE = { highlight: 'Highlight · +/- scoring: +1 for each right pick, −1 for each wrong pick', sata: 'Select all that apply · +/- scoring: +1 for each right pick, −1 for each wrong pick',
    matrix: 'Matrix · 1 point for each row', cloze: 'Drop-down · 1 point for each blank', bowtie: 'Bowtie · 1 point for each of the 5 spots' };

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
    '.ngn-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}'
  ].join('');

  /* ------------------------------------------------------------------ app */
  var app, run = null;

  function home() {
    run = null;
    app.innerHTML = '';
    var saved = load();
    var how = el('div', 'ngn-how');
    how.appendChild(el('h3', null, 'How Next Gen scoring works'));
    var ul = el('ul');
    ['Select all that apply and highlight items use +/- scoring: each right pick earns a point, each wrong pick takes one away, and you can\'t go below 0. Guessing extra answers costs you.',
      'Matrix, drop-down and bowtie items give 1 point for each row, blank or spot you get right, so partial credit counts.',
      'Each case follows the 6 clinical judgment steps: recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action, evaluate outcomes.'].forEach(function (t) { ul.appendChild(el('li', null, t)); });
    how.appendChild(ul);
    var grid = el('div', 'ngn-cards');
    CASES.forEach(function (c) {
      var card = el('article', 'ngn-card');
      card.appendChild(el('span', 'ngn-tag', c.course + ' · 6 items'));
      card.appendChild(el('h3', null, c.title));
      card.appendChild(el('p', null, c.who));
      var r = saved[c.id];
      if (r) card.appendChild(el('span', 'ngn-best', 'Best score: ' + r.best + '% · played ' + r.n + (r.n === 1 ? ' time' : ' times')));
      var b = btn(r ? 'Play again' : 'Start case', 'ngn-red', function () { start(c); });
      b.style.alignSelf = 'flex-start'; b.style.marginTop = 'auto';
      card.appendChild(b);
      grid.appendChild(card);
    });
    app.appendChild(grid);
    app.appendChild(how);
  }

  function start(c) {
    run = { c: c, i: 0, ans: c.items.map(function () { return {}; }), done: c.items.map(function () { return false; }), pts: [], tab: 'notes', seen: { notes: -1, vitals: -1, labs: -1, orders: -1 }, chartOpen: false };
    draw(true);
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
    var redraw = function (sel) { return function () { draw(false, sel); }; };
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
      it.opts.forEach(function (o, idx) {
        var on = a.sel.indexOf(idx) >= 0, mark = shown ? (on ? (o[1] ? 'ok' : 'bad') : (o[1] ? 'miss' : '')) : '';
        var b = opt(o[0], on, shown ? null : function () { var j = a.sel.indexOf(idx); if (j >= 0) a.sel.splice(j, 1); else a.sel.push(idx); draw(false, '.ngn-opts .ngn-opt:nth-child(' + (idx + 1) + ')'); }, mark);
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
        bl[0].forEach(function (o, oi) { var op = el('option', null, o); op.value = String(oi); if (a.pick[bi] === oi) op.selected = true; s.appendChild(op); });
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
        list.forEach(function (txt, idx) {
          var on = key === 'cond' ? a.cond === idx : a[key].indexOf(idx) >= 0;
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
    var c = run.c, i = run.i, it = c.items[i], a = run.ans[i], shown = run.done[i];
    app.innerHTML = '';
    var head = el('div', 'ngn-head');
    var lt = el('div'); lt.appendChild(el('span', 'ngn-step', c.course + ' · ' + c.title));
    head.appendChild(lt);
    var rt = el('div', 'ngn-row');
    var cb = btn(run.chartOpen ? 'Hide chart' : 'Open chart', 'ngn-chartbtn', function () { run.chartOpen = !run.chartOpen; draw(false, '.ngn-chartbtn'); });
    cb.setAttribute('aria-expanded', run.chartOpen ? 'true' : 'false'); cb.setAttribute('aria-controls', 'ngn-chart');
    rt.appendChild(cb);
    rt.appendChild(btn('All cases', '', function () { if (run.done.some(Boolean) && !run.done.every(Boolean) && !confirm('Leave this case? Your answers so far won\'t be saved.')) return; home(); scrollTop(); }));
    head.appendChild(rt);
    app.appendChild(head);
    var who = el('p', 'ngn-who', c.who); who.style.margin = '0'; app.appendChild(who);
    var wrap = el('div', 'ngn-wrap');
    wrap.appendChild(chart());
    var main = el('div', 'ngn-main');
    var prog = el('div'); prog.style.display = 'flex'; prog.style.flexDirection = 'column'; prog.style.gap = '6px';
    var pl = el('div', 'ngn-head'); pl.appendChild(el('span', 'ngn-step', 'Item ' + (i + 1) + ' of 6 · ' + STEPS[i]));
    var sc = run.pts.reduce(function (s, x) { return s + x[0]; }, 0), mx = run.pts.reduce(function (s, x) { return s + x[1]; }, 0);
    if (mx) pl.appendChild(el('span', 'ngn-rule', sc + ' / ' + mx + ' points so far'));
    prog.appendChild(pl);
    var bar = el('div', 'ngn-bar'); var fill = el('i'); fill.style.width = ((i + (shown ? 1 : 0)) / 6 * 100) + '%'; bar.appendChild(fill); prog.appendChild(bar);
    main.appendChild(prog);
    if (i > 0 && c.items[i] && [c.chart.notes, c.chart.vitals, c.chart.labs, c.chart.orders].some(function (l) { return (l || []).some(function (x) { return x.at === i; }); })) {
      var nd = el('p', 'ngn-fresh', 'New in the chart: look for the tabs marked New before you answer.'); nd.style.margin = '0'; nd.style.fontSize = '15px'; nd.setAttribute('role', 'status'); main.appendChild(nd);
    }
    var q = el('section', 'ngn-q'); q.setAttribute('aria-labelledby', 'ngn-qh');
    var h = el('h2', null, it.prompt); h.id = 'ngn-qh'; h.tabIndex = -1; q.appendChild(h);
    q.appendChild(el('p', 'ngn-rule', RULE[it.kind])).style.margin = '0';
    q.appendChild(body(it, a, shown));
    var row = el('div', 'ngn-row');
    if (!shown) {
      var sub = btn('Submit answer', 'ngn-red ngn-go', function () {
        var p = scoreOf(it, a), m = maxOf(it); run.pts[i] = [p, m]; run.done[i] = true; draw(false, '.ngn-fb');
      });
      sub.disabled = !complete(it, a);
      row.appendChild(sub);
      if (!complete(it, a)) row.appendChild(el('span', 'ngn-rule', it.kind === 'bowtie' ? 'Fill all 5 spots to submit.' : it.kind === 'matrix' ? 'Answer every row to submit.' : it.kind === 'cloze' ? 'Fill every blank to submit.' : 'Pick at least 1 to submit.'));
    } else {
      var p0 = run.pts[i][0], m0 = run.pts[i][1];
      var fb = el('div', 'ngn-fb' + (p0 === m0 ? '' : p0 === 0 ? ' zero' : ' part')); fb.tabIndex = -1; fb.setAttribute('role', 'status');
      fb.appendChild(el('strong', null, (p0 === m0 ? 'Full credit: ' : p0 === 0 ? 'No credit: ' : 'Partial credit: ') + p0 + ' of ' + m0 + ' points'));
      fb.appendChild(el('span', null, it.why));
      q.appendChild(fb);
      row.appendChild(btn(i < 5 ? 'Next item' : 'See case results', 'ngn-red ngn-go', function () {
        if (i < 5) { run.i++; run.tab = nextTab(); draw(true, '#ngn-qh'); } else summary();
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
    var c = run.c;
    var sc = run.pts.reduce(function (s, x) { return s + x[0]; }, 0), mx = run.pts.reduce(function (s, x) { return s + x[1]; }, 0), p = pct(sc, mx);
    var saved = load(), r = saved[c.id] || { best: 0, n: 0 };
    var newBest = p > r.best;
    saved[c.id] = { best: Math.max(r.best, p), n: r.n + 1, last: p };
    store(saved);
    app.innerHTML = '';
    var s = el('section', 'ngn-sum'); s.setAttribute('aria-labelledby', 'ngn-sh');
    s.appendChild(el('span', 'ngn-step', c.course + ' · Case results'));
    var h = el('h2', null, c.title); h.id = 'ngn-sh'; h.tabIndex = -1; h.style.margin = '0'; h.style.fontFamily = '"Space Grotesk",sans-serif'; s.appendChild(h);
    s.appendChild(el('div', 'ngn-big', p + '%'));
    s.appendChild(el('p', null, sc + ' of ' + mx + ' points' + (newBest && r.n ? ' · New best score!' : ''))).style.margin = '0';
    var t = el('table', 'ngn-steps');
    run.pts.forEach(function (x, k) { var tr = el('tr'); tr.appendChild(el('td', null, (k + 1) + '. ' + STEPS[k])); tr.appendChild(el('td', null, x[0] + ' / ' + x[1])); t.appendChild(tr); });
    s.appendChild(t);
    var weak = run.pts.map(function (x, k) { return [x[1] ? x[0] / x[1] : 1, k]; }).filter(function (x) { return x[0] < 1; }).sort(function (a, b) { return a[0] - b[0]; });
    s.appendChild(el('p', null, weak.length ? 'Focus next time on: ' + weak.slice(0, 2).map(function (x) { return STEPS[x[1]].toLowerCase(); }).join(' and ') + '.' : 'Every step was full credit. Try another case.')).style.margin = '0';
    var row = el('div', 'ngn-row');
    row.appendChild(btn('Try this case again', 'ngn-red', function () { start(c); }));
    row.appendChild(btn('All cases', 'ngn-dark', function () { home(); scrollTop(); }));
    if (c.video) { var v = el('a', 'ngn-b', 'Watch the 1-minute video'); v.href = '/v/' + c.video + '/'; v.style.display = 'inline-flex'; v.style.alignItems = 'center'; v.style.textDecoration = 'none'; row.appendChild(v); }
    s.appendChild(row);
    app.appendChild(s);
    scrollTop(); h.focus({ preventScroll: true });
  }

  function mount() {
    app = document.getElementById('ngn-app');
    if (!app || app.getAttribute('data-ngn')) return;
    app.setAttribute('data-ngn', '1');
    if (!document.getElementById('ngn-css')) { var st = el('style'); st.id = 'ngn-css'; st.textContent = CSS; document.head.appendChild(st); }
    var m = /^#case-([a-z0-9-]+)$/.exec(location.hash), c = m && CASES.filter(function (x) { return x.id === m[1]; })[0];
    if (c) start(c); else home();
  }
  window.addEventListener('hashchange', function () { var m = /^#case-([a-z0-9-]+)$/.exec(location.hash), c = m && CASES.filter(function (x) { return x.id === m[1]; })[0]; if (c && app) start(c); });
  window.STATRN_NGN = { cases: CASES, scoreOf: scoreOf, maxOf: maxOf };
  /* The page runtime renders on DOMContentLoaded; mount after it, and again if a re-render replaces the container. */
  function boot() { setTimeout(mount, 0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  new MutationObserver(function () { var x = document.getElementById('ngn-app'); if (x && !x.getAttribute('data-ngn')) mount(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
