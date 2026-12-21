/* STAT-RN compare tables (build-time data; rendered to static pages by build.js).
 * Each row: [label, left, right]. Keep cells short and phone-friendly.
 * Optional search fields: title (60 characters or less), desc, quick (the direct answer shown above the table and in the
 * FAQ structured data) and quiz2 (a second practice question). */
module.exports = [
  {
    slug: 'dka-vs-hhs', a: 'DKA', b: 'HHS', aFull: 'Diabetic ketoacidosis', bFull: 'Hyperosmolar hyperglycemic state',
    course: 'Med-Surg II', ch: ['med-surg-2', 1], video: 'dka-vs-hhs', ngn: 'dka',
    title: 'DKA vs HHS: differences, labs and treatment (NCLEX table)',
    desc: 'DKA vs HHS in one table: who gets it, onset, glucose, ketones and pH, key signs and treatment, plus the potassium-before-insulin rule and 2 NCLEX-style practice questions.',
    quick: 'DKA and HHS are both high-glucose emergencies. DKA is more common in type 1 diabetes, comes on fast, often in less than a day, and has ketones with acidosis (pH below 7.30), Kussmaul breathing and fruity breath. HHS is more common in older adults with type 2 diabetes, builds over days, and has glucose often above 600 mg/dL with severe dehydration and confusion but few or no ketones. Classic test answer: DKA glucose is above 250 mg/dL. The current ADA criteria use 200 mg/dL or higher, and DKA can happen with near-normal glucose in clients who take SGLT2 inhibitors.',
    quiz2: { q: 'A client with DKA has a potassium of 3.0 mEq/L and an order to start an IV insulin infusion. What should the nurse do first?', opts: ['Start the insulin infusion as ordered', 'Hold the insulin and ask the provider about replacing potassium', 'Give IV sodium bicarbonate', 'Recheck the glucose in 1 hour'], ans: 1,
      why: 'Insulin moves potassium into cells and can drop it to a dangerous level. When potassium is below 3.3 mEq/L (3.5 in the newest ADA report), potassium is replaced before insulin starts.' },
    intro: 'Both are high-glucose emergencies. The difference is ketones: DKA makes a lot of them, HHS makes few or none.',
    rows: [
      ['Who gets it', 'Usually type 1 diabetes; younger clients', 'Usually type 2 diabetes; older adults'],
      ['Onset', 'Fast: hours to a few days, often less than 24 hours', 'Slow: days to weeks'],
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
    title: 'SIADH vs diabetes insipidus: sodium, urine and treatment',
    desc: 'SIADH vs DI side by side: ADH level, urine output and specific gravity, serum sodium, causes and treatment, plus a test trap and 2 NCLEX-style practice questions.',
    quick: 'SIADH is too much ADH: the body holds water, so urine output is low and concentrated and serum sodium is low. Diabetes insipidus (DI) is too little ADH, or kidneys that do not respond to it: the body loses water, so urine output is very high and dilute and serum sodium runs high, rising fast if the client cannot drink. SIADH is treated with fluid restriction; central DI is treated with fluids and desmopressin. Newer name: DI is now also called arginine vasopressin deficiency (central) or arginine vasopressin resistance (nephrogenic).',
    quiz2: { q: 'A client with small cell lung cancer has a sodium of 122 mEq/L, low urine output and concentrated urine. Which order does the nurse expect?', opts: ['Desmopressin (DDAVP)', 'Fluid restriction', '0.45% sodium chloride IV at 150 mL/h', 'Encourage extra oral fluids'], ans: 1,
      why: 'Low sodium with concentrated urine in a client with lung cancer points to SIADH. Fluid restriction is the first treatment. Hypotonic fluids, extra water and desmopressin would lower the sodium even more.' },
    intro: 'Opposite ADH problems. SIADH has too much ADH and holds water. DI has too little and loses it.',
    rows: [
      ['ADH', 'Too much', 'Too little (central) or kidneys don\'t respond (nephrogenic)'],
      ['Urine', 'Low output; concentrated (high specific gravity)', 'Very high output (can be 4–20 L/day); dilute (specific gravity below 1.005)'],
      ['Serum sodium', 'Low (dilutional hyponatremia)', 'High or high-normal; rises fast if the client cannot drink (hypernatremia)'],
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
    title: 'Left vs right heart failure: signs and symptoms table',
    desc: 'Left-sided vs right-sided heart failure side by side: where fluid backs up, breathing, lung sounds, body signs, causes and nursing priorities, with 2 NCLEX-style practice questions.',
    quick: 'Left-sided heart failure backs blood up into the lungs: dyspnea, orthopnea, crackles and waking up short of breath at night. Right-sided heart failure backs blood up into the body: jugular vein distention, leg edema, an enlarged liver, ascites and weight gain. The most common cause of right-sided failure is left-sided failure, so many clients have signs of both. Current guidelines also sort heart failure by ejection fraction: reduced (40% or less), mildly reduced (41% to 49%) or preserved (50% or more).',
    quiz2: { q: 'A client with heart failure sleeps on 3 pillows and has new crackles in both lung bases. Which action does the nurse take first?', opts: ['Weigh the client', 'Teach about a low-sodium diet', 'Raise the head of the bed to high Fowler\'s position', 'Measure both ankles for edema'], ans: 2,
      why: 'Orthopnea and crackles mean fluid is backing up into the lungs (left-sided failure). Sitting the client upright eases breathing right away. Weight, edema checks and teaching come after breathing is supported.' },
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
    title: 'Ischemic vs hemorrhagic stroke: signs, CT and treatment',
    desc: 'Ischemic vs hemorrhagic stroke side by side: cause, onset clues, risk factors, CT findings, treatment and blood pressure goals, with 2 NCLEX-style practice questions.',
    quick: 'An ischemic stroke is a clot that blocks a brain artery (about 87% of strokes). A hemorrhagic stroke is a blood vessel that ruptures and bleeds into or around the brain. The signs overlap, so a noncontrast CT comes first. No bleeding: the client may get a clot-buster (alteplase or tenecteplase), usually within 4.5 hours of last known well. Bleeding: no clot-busters; reverse blood thinners and control blood pressure.',
    quiz2: { q: 'A client arrives with facial droop and slurred speech. Which information does the nurse need first?', opts: ['Family history of stroke', 'The time the client was last known well', 'The client\'s usual cholesterol level', 'Whether the client has an advance directive'], ans: 1,
      why: 'The standard window for clot-busting drugs is 4.5 hours from the time the client was last known well, so that time guides every next step. Some clients qualify later based on advanced imaging. A noncontrast CT follows right away.' },
    intro: 'Same signs at the bedside, opposite treatments. A clot may get a clot-buster if the client qualifies; a bleed must never get one.',
    rows: [
      ['Cause', 'A clot blocks an artery (about 87% of strokes)', 'A vessel ruptures and bleeds into or around the brain'],
      ['Onset clues', 'Often sudden weakness; may follow TIAs; AFib is a risk', 'Often sudden "worst headache of my life," vomiting, quick drop in consciousness'],
      ['Key risk factors', 'AFib, atherosclerosis, diabetes, smoking', 'Uncontrolled high blood pressure, aneurysm, anticoagulants'],
      ['First test', 'Noncontrast CT: no bleeding', 'Noncontrast CT: shows bleeding'],
      ['Treatment', 'Alteplase or tenecteplase within 4.5 hours of last known well; clot removal (thrombectomy)', 'No clot-busters or anticoagulants; reverse blood thinners; control BP; surgery if needed'],
      ['Blood pressure goal', 'Below 185/110 before a clot-buster, below 180/105 for 24 hours after', 'Lower systolic BP carefully per orders (often to about 140)'],
      ['Nursing priority', 'Time last known well, neuro checks, NPO until swallow screen', 'Neuro checks, ICP precautions, seizure and bleeding precautions']
    ],
    trap: 'You can\'t tell the type from symptoms. Get a noncontrast CT before any clot-busting drug.',
    quiz: { q: 'A client with sudden weakness has a CT that shows bleeding. Which order should the nurse question?', opts: ['Alteplase IV', 'Neuro checks every hour', 'Labetalol IV for high BP', 'Seizure precautions'], ans: 0,
      why: 'Alteplase dissolves clots and would make a brain bleed worse. It is only for ischemic stroke with no bleeding on CT.' }
  },
  {
    slug: 'cushings-vs-addisons', a: 'Cushing\'s', b: 'Addison\'s', aFull: 'Cushing\'s syndrome', bFull: 'Addison\'s disease',
    course: 'Med-Surg II', ch: ['med-surg-2', 2],
    title: 'Cushing\'s vs Addison\'s: signs, labs and nursing care',
    desc: 'Cushing\'s syndrome vs Addison\'s disease side by side: cortisol level, appearance, glucose, sodium and potassium, blood pressure and treatment, with 2 NCLEX-style practice questions.',
    quick: 'Cushing\'s syndrome is too much cortisol: moon face, buffalo hump, central obesity, high glucose, high blood pressure, sodium and water retention and low potassium. Addison\'s disease is too little cortisol and aldosterone: darker skin, weight loss, low blood pressure, low glucose, low sodium and high potassium. Memory aid: Cushing\'s has a cushion of extra steroid; Addison\'s needs steroid added.',
    quiz2: { q: 'A client with Addison\'s disease has vomiting, confusion and a blood pressure of 78/40 mm Hg. Which order does the nurse carry out first?', opts: ['Oral fludrocortisone', 'Furosemide IV', 'IV hydrocortisone and rapid 0.9% sodium chloride', 'Insulin with dextrose'], ans: 2,
      why: 'Low blood pressure, vomiting and confusion signal adrenal (Addisonian) crisis. The treatment is IV hydrocortisone and rapid isotonic fluids. Oral drugs are too slow, and a diuretic would worsen the shock.' },
    intro: 'Cushing\'s is too much cortisol. Addison\'s is too little cortisol and aldosterone.',
    rows: [
      ['Problem', 'Too much cortisol (often from long-term steroid use)', 'Too little cortisol and aldosterone (adrenal glands fail)'],
      ['Look', 'Moon face, buffalo hump, thin skin, purple stretch marks, central obesity', 'Bronze or darker skin, weight loss, weakness'],
      ['Glucose', 'High', 'Low'],
      ['Sodium and potassium', 'Sodium normal to high (holds sodium and water), potassium low', 'Sodium low, potassium high'],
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
    title: 'Hyperthyroidism vs hypothyroidism: symptoms and labs table',
    desc: 'Hyperthyroidism vs hypothyroidism side by side: TSH and T4, heart rate, weight, temperature, skin, mood, treatment and emergencies, with 2 NCLEX-style practice questions.',
    quick: 'Hyperthyroidism is too much thyroid hormone, so the body speeds up: fast heart rate, weight loss, heat intolerance, anxiety and diarrhea, with low TSH and high T3 and T4. Hypothyroidism is too little, so the body slows down: slow heart rate, weight gain, cold intolerance, fatigue and constipation, with high TSH and low T4. Hyperthyroidism is treated with an antithyroid drug (usually methimazole), radioactive iodine or surgery. Hypothyroidism is treated with daily levothyroxine.',
    quiz2: { q: 'Which statement by a client starting levothyroxine shows that teaching worked?', opts: ['"I will take it at bedtime with my calcium tablet."', '"I can stop it once I feel better."', '"I will take it every morning on an empty stomach."', '"I will double the dose if I miss a day."'], ans: 2,
      why: 'Levothyroxine is usually taken for life, once a day on an empty stomach, 30 to 60 minutes before breakfast. Calcium and iron block its absorption, so they are taken at least 4 hours apart.' },
    intro: 'Thyroid hormone sets the body\'s speed. Hyper speeds everything up. Hypo slows everything down.',
    rows: [
      ['Labs', 'T3 and T4 high; TSH low (primary)', 'T4 low (T3 may be normal); TSH high (primary)'],
      ['Heart', 'Fast heart rate, palpitations, AFib', 'Slow heart rate'],
      ['Weight and appetite', 'Weight loss with a big appetite', 'Weight gain with a small appetite'],
      ['Temperature', 'Heat intolerance, sweating', 'Cold intolerance'],
      ['Skin, hair and bowel', 'Warm, moist skin; diarrhea; bulging eyes (Graves\')', 'Dry skin, brittle hair, constipation, puffy face'],
      ['Mood and mind', 'Anxious, restless, can\'t sleep', 'Tired, depressed, slow thinking'],
      ['Treatment', 'Methimazole (PTU in the first trimester or thyroid storm), radioactive iodine, beta blockers, surgery', 'Levothyroxine for life, on an empty stomach in the morning'],
      ['Emergency', 'Thyroid storm: high fever, very fast heart rate, agitation', 'Myxedema coma: low temperature, slow breathing, coma']
    ],
    trap: 'Start levothyroxine low in older adults and clients with heart disease. Too much too fast can cause angina or an MI.',
    quiz: { q: 'A client on levothyroxine reports palpitations, sweating and trouble sleeping. What should the nurse suspect?', opts: ['The dose is too high', 'The dose is too low', 'An expected side effect', 'Myxedema coma'], ans: 0,
      why: 'Signs of hyperthyroidism on levothyroxine mean too much hormone. Report it; the dose likely needs to be lowered.' }
  },
  {
    slug: 'hyperkalemia-vs-hypokalemia', a: 'Hyperkalemia', b: 'Hypokalemia', aFull: 'High potassium (above 5.0 mEq/L)', bFull: 'Low potassium (below 3.5 mEq/L)',
    course: 'Med-Surg I', ch: ['med-surg-1', 1], video: 'potassium-calcium', ngn: 'aki',
    title: 'Hyperkalemia vs hypokalemia: ECG changes, signs, treatment',
    desc: 'Hyperkalemia vs hypokalemia side by side: causes, ECG changes, muscle and GI signs, treatment and nursing priorities, plus the IV potassium rule and 2 NCLEX-style practice questions.',
    quick: 'Hyperkalemia is a potassium above 5.0 mEq/L, most often from kidney failure or drugs that raise potassium. Look for tall, peaked T waves and muscle weakness. Hypokalemia is a potassium below 3.5 mEq/L, most often from diuretics, vomiting or diarrhea. Look for flat T waves, U waves, leg cramps and constipation. Both can cause deadly dysrhythmias, so the client needs a cardiac monitor.',
    quiz2: { q: 'A client who takes furosemide and digoxin has a potassium of 3.1 mEq/L. Which finding concerns the nurse most?', opts: ['Leg cramps', 'Nausea, blurred or yellow vision and an irregular pulse', 'Constipation', 'Fatigue'], ans: 1,
      why: 'Low potassium raises the risk of digoxin toxicity. Nausea, vision changes and a new irregular pulse are warning signs to report right away. The other findings are expected with low potassium.' },
    intro: 'Normal potassium is 3.5–5.0 mEq/L. Both highs and lows can stop the heart.',
    rows: [
      ['Common causes', 'Kidney failure, ACE inhibitors, potassium-sparing diuretics, tissue damage, acidosis', 'Loop and thiazide diuretics, vomiting, diarrhea, NG suction, insulin'],
      ['ECG', 'Tall, peaked T waves; wide QRS; can lead to V-fib or asystole', 'Flat T waves, U waves, ST depression; dysrhythmias'],
      ['Muscles', 'Muscle weakness, then paralysis', 'Muscle weakness, leg cramps, decreased reflexes'],
      ['GI', 'Classic test answer: diarrhea and abdominal cramps; often nausea or no GI signs', 'Constipation, decreased bowel sounds (ileus)'],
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
    title: 'Placenta previa vs abruption: painless vs painful bleeding',
    desc: 'Placenta previa vs placental abruption side by side: bleeding, pain, uterine tone, risk factors, fetal status and nursing priorities, with 2 NCLEX-style practice questions.',
    quick: 'Placenta previa is a placenta that covers or lies near the cervix: painless, bright red bleeding with a soft, relaxed uterus. Placental abruption is a placenta that separates from the uterine wall too early: painful bleeding that is dark red or hidden, a hard, board-like uterus and often fetal distress. With any bleeding in late pregnancy, do not do a digital vaginal exam until an ultrasound rules out previa.',
    quiz2: { q: 'A client at 32 weeks reports painless, bright red vaginal bleeding. Which order should the nurse question?', opts: ['Start a pad count', 'Apply the external fetal monitor', 'Perform a vaginal exam to check dilation', 'Start an IV line'], ans: 2,
      why: 'Painless, bright red bleeding suggests placenta previa. A vaginal exam could tear the placenta and cause severe bleeding, so it waits until an ultrasound shows where the placenta is.' },
    intro: 'Both cause bleeding late in pregnancy. Previa is painless and bright red. Abruption hurts.',
    rows: [
      ['What happens', 'Placenta covers or sits near the cervix', 'Placenta separates from the uterine wall too early'],
      ['Bleeding', 'Painless, bright red; may come and go', 'Dark red, or hidden behind the placenta'],
      ['Pain and uterus', 'No pain; uterus soft and relaxed', 'Sudden, constant pain; uterus hard and board-like'],
      ['Risk factors', 'Prior cesarean birth, many prior births, twins or more, older age, smoking', 'High blood pressure, cocaine use, abdominal trauma, smoking'],
      ['Fetal status', 'Usually stable unless bleeding is heavy', 'Often distressed (late decelerations)'],
      ['Big risk', 'Heavy bleeding; birth by cesarean if it covers the cervix', 'Hemorrhage, shock, DIC, fetal death'],
      ['Nursing priority', 'No digital vaginal or rectal exams; pad count; fetal monitoring', 'Maternal and fetal monitoring; IV access; prepare for quick birth; check clotting labs']
    ],
    trap: 'Never do a digital vaginal exam when previa is possible. It can cause massive bleeding.',
    quiz: { q: 'At 34 weeks, a client has dark red bleeding, a rigid uterus and constant pain. What does the nurse suspect?', opts: ['Placental abruption', 'Placenta previa', 'Normal labor', 'Bloody show'], ans: 0,
      why: 'Pain plus a hard, board-like uterus point to abruption. Previa bleeding is painless with a soft uterus.' }
  },
  {
    slug: 'croup-vs-epiglottitis', a: 'Croup', b: 'Epiglottitis', aFull: 'Croup (laryngotracheobronchitis)', bFull: 'Epiglottitis',
    course: 'Peds', ch: ['pediatrics', 21], video: 'peds-respiratory-distress',
    title: 'Croup vs epiglottitis: barking cough vs drooling (NCLEX)',
    desc: 'Croup vs epiglottitis side by side: cause, age, onset, key signs, cough, treatment and nursing priorities, plus the tongue blade trap and 2 NCLEX-style practice questions.',
    quick: 'Croup is a viral infection of the upper airway in young children: it starts slowly after a cold, with a barking cough, hoarse voice and stridor. Epiglottitis is a bacterial swelling of the epiglottis: sudden high fever, drooling, trouble swallowing, a muffled voice and tripod position, usually with no cough. Epiglottitis is an airway emergency. Classic test answer for croup: cool mist. Current practice: one dose of dexamethasone, plus nebulized epinephrine for stridor at rest; studies have not shown that mist helps.',
    quiz2: { q: 'A child with croup had stridor at rest and has just received nebulized racemic epinephrine. The stridor is gone. What should the nurse do next?', opts: ['Prepare the child to go home right away', 'Keep watching the child for the stridor to return', 'Give a second dose now', 'Collect a throat culture'], ans: 1,
      why: 'Racemic epinephrine wears off in about 2 hours, and the stridor can come back. The child is observed for at least 2 hours after the dose (many protocols use 2 to 4) before going home.' },
    intro: 'Croup is common and usually mild. Epiglottitis is rare and an airway emergency.',
    rows: [
      ['Cause', 'Usually a virus (parainfluenza)', 'Bacteria (classically H. influenzae type b); rare since the Hib vaccine'],
      ['Age', 'About 6 months to 3 years', 'Classically 2 to 6 years; now any age, including adults'],
      ['Onset', 'Gradual, after a cold; worse at night', 'Sudden, over hours'],
      ['Key signs', 'Barking, seal-like cough; hoarse voice; stridor', 'Drooling, trouble swallowing, muffled voice, tripod position, high fever'],
      ['Cough', 'Barking cough', 'Usually no cough'],
      ['Treatment', 'Corticosteroids (dexamethasone), racemic epinephrine if stridor at rest; cool mist for comfort only (not proven)', 'Secure the airway (intubation in a controlled setting), IV antibiotics'],
      ['Nursing priority', 'Keep the child calm; watch for stridor at rest and retractions', 'Keep calm and upright; airway equipment ready; nothing in the mouth']
    ],
    trap: 'With possible epiglottitis, never use a tongue blade or take a throat culture. It can close the airway.',
    quiz: { q: 'Which finding needs the most urgent action?', opts: ['A 4-year-old drooling, leaning forward, with a muffled voice', 'A 2-year-old with a barking cough at night', 'A 3-year-old with a hoarse voice after a cold', 'A 1-year-old with a runny nose and mild cough'], ans: 0,
      why: 'Drooling, tripod position and a muffled voice suggest epiglottitis, which can block the airway fast.' }
  },
  {
    slug: 'delirium-vs-dementia', a: 'Delirium', b: 'Dementia', aFull: 'Delirium', bFull: 'Dementia (for example, Alzheimer\'s disease)',
    course: 'Critical Care', ch: ['critical-care', 4],
    title: 'Delirium vs dementia: key differences for nurses (table)',
    desc: 'Delirium vs dementia side by side: onset, course, attention, level of consciousness, causes and nursing priorities, plus a test trap and 2 NCLEX-style practice questions.',
    quick: 'Delirium is a sudden change in attention and awareness that develops over hours to days, comes and goes, and usually has a cause that can be treated, such as infection, a new drug or low oxygen. Dementia is a slow, progressive decline in memory and thinking over months to years, and attention usually stays normal until later stages. A sudden change in a client with dementia is delirium until proven otherwise.',
    quiz2: { q: 'Which finding points to delirium rather than dementia?', opts: ['Memory loss that has slowly worsened over 2 years', 'Trouble finding words for several months', 'Inattention that started yesterday and comes and goes', 'Getting lost in a familiar store last year'], ans: 2,
      why: 'Delirium starts suddenly, over hours to days, and the key sign is poor attention that comes and goes. The other 3 are slow changes that fit dementia.' },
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
