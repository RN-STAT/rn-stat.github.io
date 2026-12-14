/* STAT-RN compare tables (build-time data; rendered to static pages by build.js).
 * Each row: [label, left, right]. Keep cells short and phone-friendly. */
module.exports = [
  {
    slug: 'dka-vs-hhs', a: 'DKA', b: 'HHS', aFull: 'Diabetic ketoacidosis', bFull: 'Hyperosmolar hyperglycemic state',
    course: 'Med-Surg II', ch: ['med-surg-2', 1], video: 'dka-vs-hhs', ngn: 'dka',
    intro: 'Both are high-glucose emergencies. The difference is ketones: DKA makes a lot of them, HHS makes few or none.',
    rows: [
      ['Who gets it', 'Usually type 1 diabetes; younger clients', 'Usually type 2 diabetes; older adults'],
      ['Onset', 'Fast: hours to a day', 'Slow: days to weeks'],
      ['Glucose', 'Usually above 250 mg/dL', 'Often above 600 mg/dL'],
      ['Ketones and pH', 'Ketones present; pH below 7.30; bicarbonate below 18', 'Few or no ketones; pH above 7.30'],
      ['Key signs', 'Kussmaul breathing, fruity breath, abdominal pain, vomiting', 'Severe dehydration, confusion, seizures, coma'],
      ['Priority treatment', 'IV fluids first, then IV regular insulin; replace potassium', 'Large-volume IV fluids first, then IV insulin; replace potassium'],
      ['Nursing priority', 'Check potassium before insulin; glucose every hour', 'Watch for fluid overload in older adults; frequent neuro checks']
    ],
    trap: 'Insulin pushes potassium into cells. If potassium is below 3.3 mEq/L, replace it before starting insulin.',
    quiz: { q: 'Which finding points to HHS rather than DKA?', opts: ['Glucose 820 mg/dL with pH 7.38', 'Fruity breath and Kussmaul breathing', 'Large ketones in the urine', 'Bicarbonate 12 mEq/L'], ans: 0,
      why: 'Very high glucose with a normal pH and no ketones is HHS. The other 3 are signs of ketoacidosis.' }
  },
  {
    slug: 'siadh-vs-diabetes-insipidus', a: 'SIADH', b: 'Diabetes insipidus', aFull: 'Syndrome of inappropriate antidiuretic hormone', bFull: 'Diabetes insipidus (DI)',
    course: 'Med-Surg II', ch: ['med-surg-2', 2], video: 'siadh-vs-di',
    intro: 'Opposite ADH problems. SIADH has too much ADH and holds water. DI has too little and loses it.',
    rows: [
      ['ADH', 'Too much', 'Too little (central) or kidneys don\'t respond (nephrogenic)'],
      ['Urine', 'Low output; concentrated (high specific gravity)', 'Very high output (can be 4–20 L/day); dilute (specific gravity below 1.005)'],
      ['Serum sodium', 'Low (dilutional hyponatremia)', 'High (hypernatremia)'],
      ['Serum osmolality', 'Low', 'High'],
      ['Common causes', 'Lung cancer, head injury, certain drugs (SSRIs, carbamazepine)', 'Head injury, pituitary surgery, lithium (nephrogenic)'],
      ['Treatment', 'Fluid restriction; hypertonic saline if severe; tolvaptan or demeclocycline', 'Replace fluids; desmopressin (DDAVP) for central DI'],
      ['Nursing priority', 'Seizure precautions; correct sodium slowly; daily weight', 'Strict I&O and daily weight; watch for dehydration and shock']
    ],
    trap: 'Correcting low sodium too fast can cause osmotic demyelination (brain damage). Raise it slowly.',
    quiz: { q: 'After pituitary surgery, a client\'s urine output is 900 mL/h and urine specific gravity is 1.002. What does the nurse expect?', opts: ['Desmopressin (DDAVP)', 'Fluid restriction', 'Hypertonic saline', 'Furosemide'], ans: 0,
      why: 'Large amounts of very dilute urine after pituitary surgery mean central DI. Desmopressin replaces the missing ADH.' }
  },
  {
    slug: 'left-vs-right-heart-failure', a: 'Left-sided HF', b: 'Right-sided HF', aFull: 'Left-sided heart failure', bFull: 'Right-sided heart failure',
    course: 'Med-Surg I', ch: ['med-surg-1', 6], video: 'heart-failure', ngn: 'heart-failure',
    intro: 'Left backs up into the Lungs. Right backs up into the body (Rest of the body).',
    rows: [
      ['Fluid backs up into', 'The lungs', 'The body (systemic veins)'],
      ['Breathing', 'Dyspnea, orthopnea, waking up short of breath at night', 'Usually not the main problem'],
      ['Lung sounds', 'Crackles; pink, frothy sputum if severe', 'Usually clear'],
      ['Body signs', 'Fatigue, confusion, low urine output (poor forward flow)', 'Edema in legs, jugular vein distention, enlarged liver, ascites, weight gain'],
      ['Common causes', 'MI, high blood pressure, aortic or mitral valve disease', 'Left-sided failure (most common), COPD (cor pulmonale), pulmonary hypertension'],
      ['Nursing priority', 'High Fowler\'s, oxygen, diuretics; listen to lung sounds', 'Daily weight, check edema, diuretics, sodium limit']
    ],
    trap: 'Daily weight is the best way to track fluid. Teach clients to call for a gain of about 1 kg (2–3 lb) in a day or 2 kg (5 lb) in a week.',
    quiz: { q: 'Which finding points to right-sided heart failure?', opts: ['Jugular vein distention and swollen ankles', 'Crackles and pink, frothy sputum', 'Orthopnea', 'Waking up gasping at night'], ans: 0,
      why: 'Right-sided failure backs fluid into the body: neck veins and legs. The other 3 are lung signs of left-sided failure.' }
  },
  {
    slug: 'ischemic-vs-hemorrhagic-stroke', a: 'Ischemic stroke', b: 'Hemorrhagic stroke', aFull: 'Ischemic stroke', bFull: 'Hemorrhagic stroke',
    course: 'Med-Surg II', ch: ['med-surg-2', 4], video: 'stroke', ngn: 'stroke',
    intro: 'Same signs at the bedside, opposite treatments. A clot may get a clot-buster if the client qualifies; a bleed must never get one.',
    rows: [
      ['Cause', 'A clot blocks an artery (about 87% of strokes)', 'A vessel ruptures and bleeds into or around the brain'],
      ['Onset clues', 'Often sudden weakness; may follow TIAs; AFib is a risk', 'Often sudden "worst headache of my life," vomiting, quick drop in consciousness'],
      ['Key risk factors', 'AFib, atherosclerosis, diabetes, smoking', 'Uncontrolled high blood pressure, aneurysm, anticoagulants'],
      ['First test', 'Noncontrast CT: no bleeding', 'Noncontrast CT: shows bleeding'],
      ['Treatment', 'Alteplase or tenecteplase within 4.5 hours of last known well; clot removal (thrombectomy)', 'No clot-busters or anticoagulants; reverse blood thinners; control BP; surgery if needed'],
      ['Blood pressure goal', 'Below 185/110 before alteplase, below 180/105 after', 'Lower systolic BP carefully per orders (often to about 140)'],
      ['Nursing priority', 'Time last known well, neuro checks, NPO until swallow screen', 'Neuro checks, ICP precautions, seizure and bleeding precautions']
    ],
    trap: 'You can\'t tell the type from symptoms. Get a noncontrast CT before any clot-busting drug.',
    quiz: { q: 'A client with sudden weakness has a CT that shows bleeding. Which order should the nurse question?', opts: ['Alteplase IV', 'Neuro checks every hour', 'Labetalol IV for high BP', 'Seizure precautions'], ans: 0,
      why: 'Alteplase dissolves clots and would make a brain bleed worse. It is only for ischemic stroke with no bleeding on CT.' }
  },
  {
    slug: 'cushings-vs-addisons', a: 'Cushing\'s', b: 'Addison\'s', aFull: 'Cushing\'s syndrome', bFull: 'Addison\'s disease',
    course: 'Med-Surg II', ch: ['med-surg-2', 2],
    intro: 'Cushing\'s is too much cortisol. Addison\'s is too little cortisol and aldosterone.',
    rows: [
      ['Problem', 'Too much cortisol (often from long-term steroid use)', 'Too little cortisol and aldosterone (adrenal glands fail)'],
      ['Look', 'Moon face, buffalo hump, thin skin, purple stretch marks, central obesity', 'Bronze or darker skin, weight loss, weakness'],
      ['Glucose', 'High', 'Low'],
      ['Sodium and potassium', 'Sodium high, potassium low', 'Sodium low, potassium high'],
      ['Blood pressure', 'High (fluid retention)', 'Low; can drop into shock'],
      ['Infection and healing', 'Infections and poor wound healing', 'Poor stress response'],
      ['Treatment', 'Taper steroids slowly; surgery if there is a tumor', 'Lifelong hydrocortisone and fludrocortisone; more during illness or stress'],
      ['Nursing priority', 'Infection prevention, skin care, glucose checks, fall safety', 'Watch for Addisonian crisis: IV fluids and IV hydrocortisone']
    ],
    trap: 'Never stop long-term steroids suddenly. It can trigger adrenal crisis (shock). Clients on steroids need higher doses during illness or surgery.',
    quiz: { q: 'Which lab set fits Addison\'s disease?', opts: ['Sodium 128, potassium 5.8, glucose 62', 'Sodium 148, potassium 3.1, glucose 210', 'Sodium 140, potassium 4.0, glucose 98', 'Sodium 150, potassium 5.9, glucose 220'], ans: 0,
      why: 'Without aldosterone, the body loses sodium and keeps potassium. Without cortisol, glucose drops.' }
  },
  {
    slug: 'hyperthyroidism-vs-hypothyroidism', a: 'Hyperthyroidism', b: 'Hypothyroidism', aFull: 'Hyperthyroidism (for example, Graves\' disease)', bFull: 'Hypothyroidism (for example, Hashimoto\'s)',
    course: 'Med-Surg II', ch: ['med-surg-2', 2], video: 'organ-thyroid',
    intro: 'Thyroid hormone sets the body\'s speed. Hyper speeds everything up. Hypo slows everything down.',
    rows: [
      ['Labs', 'T3 and T4 high; TSH low (primary)', 'T3 and T4 low; TSH high (primary)'],
      ['Heart', 'Fast heart rate, palpitations, AFib', 'Slow heart rate'],
      ['Weight and appetite', 'Weight loss with a big appetite', 'Weight gain with a small appetite'],
      ['Temperature', 'Heat intolerance, sweating', 'Cold intolerance'],
      ['Skin, hair and bowel', 'Warm, moist skin; diarrhea; bulging eyes (Graves\')', 'Dry skin, brittle hair, constipation, puffy face'],
      ['Mood and mind', 'Anxious, restless, can\'t sleep', 'Tired, depressed, slow thinking'],
      ['Treatment', 'Methimazole or PTU, radioactive iodine, beta blockers, surgery', 'Levothyroxine for life, on an empty stomach in the morning'],
      ['Emergency', 'Thyroid storm: high fever, very fast heart rate, agitation', 'Myxedema coma: low temperature, slow breathing, coma']
    ],
    trap: 'Start levothyroxine low in older adults and clients with heart disease. Too much too fast can cause angina or an MI.',
    quiz: { q: 'A client on levothyroxine reports palpitations, sweating and trouble sleeping. What should the nurse suspect?', opts: ['The dose is too high', 'The dose is too low', 'An expected side effect', 'Myxedema coma'], ans: 0,
      why: 'Signs of hyperthyroidism on levothyroxine mean too much hormone. Report it; the dose likely needs to be lowered.' }
  },
  {
    slug: 'hyperkalemia-vs-hypokalemia', a: 'Hyperkalemia', b: 'Hypokalemia', aFull: 'High potassium (above 5.0 mEq/L)', bFull: 'Low potassium (below 3.5 mEq/L)',
    course: 'Med-Surg I', ch: ['med-surg-1', 1], video: 'potassium-calcium', ngn: 'aki',
    intro: 'Normal potassium is 3.5–5.0 mEq/L. Both highs and lows can stop the heart.',
    rows: [
      ['Common causes', 'Kidney failure, ACE inhibitors, potassium-sparing diuretics, tissue damage, acidosis', 'Loop and thiazide diuretics, vomiting, diarrhea, NG suction, insulin'],
      ['ECG', 'Tall, peaked T waves; wide QRS; can lead to V-fib or asystole', 'Flat T waves, U waves, ST depression; dysrhythmias'],
      ['Muscles', 'Muscle weakness, then paralysis', 'Muscle weakness, leg cramps, decreased reflexes'],
      ['GI', 'Diarrhea, abdominal cramps', 'Constipation, decreased bowel sounds (ileus)'],
      ['Treatment', 'Calcium gluconate (protects the heart), insulin with dextrose, albuterol, binders, dialysis', 'Oral or IV potassium; replace magnesium too'],
      ['Nursing priority', 'Cardiac monitor; check glucose after insulin; limit high-potassium foods', 'Cardiac monitor; IV potassium by pump only; watch digoxin clients closely']
    ],
    trap: 'Never give IV potassium by push. Dilute it and use a pump, usually no faster than 10 mEq/h on a medical unit. Check urine output first.',
    quiz: { q: 'Which ECG change goes with a potassium of 6.9 mEq/L?', opts: ['Tall, peaked T waves', 'U waves', 'Flat T waves', 'ST depression'], ans: 0,
      why: 'Peaked T waves are the classic sign of high potassium. U waves, flat T waves and ST depression go with low potassium.' }
  },
  {
    slug: 'placenta-previa-vs-abruption', a: 'Placenta previa', b: 'Placental abruption', aFull: 'Placenta previa', bFull: 'Placental abruption (abruptio placentae)',
    course: 'OB', ch: ['ob-maternal-newborn', 5],
    intro: 'Both cause bleeding late in pregnancy. Previa is painless and bright red. Abruption hurts.',
    rows: [
      ['What happens', 'Placenta covers or sits near the cervix', 'Placenta separates from the uterine wall too early'],
      ['Bleeding', 'Painless, bright red; may come and go', 'Dark red, or hidden behind the placenta'],
      ['Pain and uterus', 'No pain; uterus soft and relaxed', 'Sudden, constant pain; uterus hard and board-like'],
      ['Risk factors', 'Prior cesarean birth, multiple pregnancies, older age, smoking', 'High blood pressure, cocaine use, abdominal trauma, smoking'],
      ['Fetal status', 'Usually stable unless bleeding is heavy', 'Often distressed (late decelerations)'],
      ['Big risk', 'Heavy bleeding; birth by cesarean if it covers the cervix', 'Hemorrhage, shock, DIC, fetal death'],
      ['Nursing priority', 'No vaginal or rectal exams; pad count; fetal monitoring', 'Maternal and fetal monitoring; IV access; prepare for quick birth; check clotting labs']
    ],
    trap: 'Never do a vaginal exam when previa is possible. It can cause massive bleeding.',
    quiz: { q: 'At 34 weeks, a client has dark red bleeding, a rigid uterus and constant pain. What does the nurse suspect?', opts: ['Placental abruption', 'Placenta previa', 'Normal labor', 'Bloody show'], ans: 0,
      why: 'Pain plus a hard, board-like uterus point to abruption. Previa bleeding is painless with a soft uterus.' }
  },
  {
    slug: 'croup-vs-epiglottitis', a: 'Croup', b: 'Epiglottitis', aFull: 'Croup (laryngotracheobronchitis)', bFull: 'Epiglottitis',
    course: 'Peds', ch: ['pediatrics', 21], video: 'peds-respiratory-distress',
    intro: 'Croup is common and usually mild. Epiglottitis is rare and an airway emergency.',
    rows: [
      ['Cause', 'Usually a virus (parainfluenza)', 'Usually bacteria (H. influenzae type b); rare since the Hib vaccine'],
      ['Age', 'About 3 months to 3 years', 'About 2 to 5 years'],
      ['Onset', 'Gradual, after a cold; worse at night', 'Sudden, over hours'],
      ['Key signs', 'Barking, seal-like cough; hoarse voice; stridor', 'Drooling, trouble swallowing, muffled voice, tripod position, high fever'],
      ['Cough', 'Barking cough', 'Usually no cough'],
      ['Treatment', 'Corticosteroids (dexamethasone), racemic epinephrine if stridor at rest; cool mist', 'Secure the airway (intubation in a controlled setting), IV antibiotics'],
      ['Nursing priority', 'Keep the child calm; watch for stridor at rest and retractions', 'Keep calm and upright; airway equipment ready; nothing in the mouth']
    ],
    trap: 'With possible epiglottitis, never use a tongue blade or take a throat culture. It can close the airway.',
    quiz: { q: 'Which finding needs the most urgent action?', opts: ['A 4-year-old drooling, leaning forward, with a muffled voice', 'A 2-year-old with a barking cough at night', 'A 3-year-old with a hoarse voice after a cold', 'A 1-year-old with a runny nose and mild cough'], ans: 0,
      why: 'Drooling, tripod position and a muffled voice suggest epiglottitis, which can block the airway fast.' }
  },
  {
    slug: 'delirium-vs-dementia', a: 'Delirium', b: 'Dementia', aFull: 'Delirium', bFull: 'Dementia (for example, Alzheimer\'s disease)',
    course: 'Critical Care', ch: ['critical-care', 4],
    intro: 'Delirium is sudden and often reversible. Dementia is slow and progressive. A client can have both.',
    rows: [
      ['Onset', 'Sudden: hours to days', 'Slow: months to years'],
      ['Course', 'Comes and goes; often worse at night', 'Steady decline'],
      ['Attention', 'Poor; easily distracted', 'Usually OK early on'],
      ['Consciousness', 'Changes: drowsy or agitated', 'Usually alert until late stages'],
      ['Causes', 'Infection (UTI), drugs, low oxygen, dehydration, surgery, electrolyte changes, withdrawal', 'Brain changes (Alzheimer\'s, vascular, Lewy body)'],
      ['Reversible?', 'Usually, if the cause is found and treated', 'No'],
      ['Nursing priority', 'Find and treat the cause; reorient; sleep, glasses and hearing aids; screen with CAM', 'Safety, routine, simple choices; support caregivers']
    ],
    trap: 'A sudden change in a client with dementia is delirium until proven otherwise. Look for a cause like infection or a new drug.',
    quiz: { q: 'A client with mild dementia becomes suddenly confused and agitated overnight. What should the nurse do first?', opts: ['Look for a cause, such as infection or a new drug', 'Document it as worsening dementia', 'Ask for a sedative', 'Apply restraints'], ans: 0,
      why: 'A sudden change is delirium until proven otherwise. Delirium has a cause that can often be treated.' }
  }
];
