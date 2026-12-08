// Starter content loaded into an empty database. Edit later from /admin/.
// Content is original study material, written for nursing students.

export const drugs = [
  {
    slug: 'digoxin', name: 'Digoxin', brand: 'Lanoxin', drug_class: 'Cardiac glycoside (inotrope)',
    action: 'Increases the force of heart contraction and slows the heart rate by slowing conduction through the AV node.',
    uses: ['Heart failure', 'Atrial fibrillation (rate control)'],
    side_effects: ['Nausea, vomiting, and loss of appetite', 'Fatigue', 'Bradycardia'],
    serious: ['Digoxin toxicity: vision changes (blurred or yellow-green halos), dysrhythmias, confusion', 'Toxicity risk rises with hypokalemia, hypomagnesemia, and kidney impairment'],
    nursing: ['Count the apical pulse for 1 full minute before each dose', 'Hold the dose and notify the provider if the adult heart rate is below 60/min (follow your facility parameter)', 'Monitor potassium, magnesium, creatinine, and digoxin level (therapeutic about 0.5–2.0 ng/mL)', 'Watch for toxicity in clients also taking loop or thiazide diuretics'],
    teaching: ['Take your pulse daily and report a rate below 60/min', 'Report nausea, vision changes, or palpitations', "Don't switch brands or take antacids at the same time"],
    antidote: 'Digoxin immune fab (DigiFab)', black_box: ''
  },
  {
    slug: 'furosemide', name: 'Furosemide', brand: 'Lasix', drug_class: 'Loop diuretic',
    action: 'Blocks sodium and chloride reabsorption in the loop of Henle, causing strong diuresis.',
    uses: ['Edema from heart failure, liver disease, or kidney disease', 'Hypertension', 'Acute pulmonary edema (IV)'],
    side_effects: ['Frequent urination', 'Dizziness and orthostatic hypotension', 'Hyperglycemia and hyperuricemia'],
    serious: ['Hypokalemia, hyponatremia, and hypomagnesemia', 'Dehydration and hypovolemia', 'Ototoxicity, especially with rapid IV push or with other ototoxic drugs'],
    nursing: ['Monitor potassium, sodium, BUN, and creatinine', 'Weigh the client daily at the same time on the same scale; track intake and output', 'Check blood pressure before giving; watch for orthostatic hypotension', 'Give IV push slowly, per drug reference rate, to reduce ototoxicity risk', 'Hypokalemia increases digoxin toxicity risk'],
    teaching: ['Take it in the morning so you are not up all night to urinate', 'Eat potassium-rich foods (bananas, oranges, potatoes) unless told otherwise', 'Rise slowly from lying or sitting', 'Report a weight gain of 2–3 lb in a day or 5 lb in a week'],
    antidote: '', black_box: 'Potent diuretic: excess amounts can cause profound diuresis with water and electrolyte depletion.'
  },
  {
    slug: 'heparin', name: 'Heparin', brand: '', drug_class: 'Anticoagulant',
    action: 'Enhances antithrombin, which inactivates thrombin and factor Xa, preventing new clots and the growth of existing clots. It does not dissolve clots.',
    uses: ['DVT and PE treatment and prevention', 'Acute coronary syndrome', 'Keeping lines and circuits from clotting'],
    side_effects: ['Bruising and bleeding at injection sites'],
    serious: ['Hemorrhage', 'Heparin-induced thrombocytopenia (HIT): platelets drop and new clots form'],
    nursing: ['Monitor aPTT for IV infusions (goal often 1.5–2.5 times control, or anti-Xa per protocol)', 'Monitor platelets; report a drop of 50% or more', 'Heparin is a high-alert medication: independent double-check per policy', 'Give subcutaneous doses in the abdomen at least 2 inches from the umbilicus; do not aspirate or rub', 'Watch for bleeding: gums, urine, stool, low blood pressure, rising heart rate'],
    teaching: ['Use a soft toothbrush and an electric razor', 'Report unusual bruising, black stools, or blood in urine', 'Avoid aspirin and NSAIDs unless prescribed'],
    antidote: 'Protamine sulfate', black_box: ''
  },
  {
    slug: 'warfarin', name: 'Warfarin', brand: 'Coumadin, Jantoven', drug_class: 'Anticoagulant (vitamin K antagonist)',
    action: 'Blocks vitamin K–dependent clotting factors (II, VII, IX, X) made in the liver. Full effect takes several days.',
    uses: ['Atrial fibrillation (stroke prevention)', 'DVT and PE', 'Mechanical heart valves'],
    side_effects: ['Minor bleeding and bruising'],
    serious: ['Major bleeding', 'Many drug and food interactions that change the INR', 'Harmful in pregnancy (except some mechanical valve cases)'],
    nursing: ['Monitor PT and INR; a common goal is INR 2–3 (higher for some mechanical valves)', 'Check for interactions with antibiotics, NSAIDs, aspirin, and herbal supplements', 'Overlap with heparin or enoxaparin until the INR is therapeutic, as prescribed'],
    teaching: ['Keep vitamin K intake (leafy greens) consistent, not eliminated', 'Keep every INR blood test appointment', 'Tell every provider and dentist you take warfarin', 'Wear a medical alert ID', 'Report bleeding, dark stools, or severe headache'],
    antidote: 'Vitamin K (phytonadione); prothrombin complex concentrate for serious bleeding', black_box: 'Can cause major or fatal bleeding.'
  },
  {
    slug: 'regular-insulin', name: 'Regular insulin', brand: 'Humulin R, Novolin R', drug_class: 'Short-acting insulin',
    action: 'Moves glucose into cells, lowering blood glucose. Also moves potassium into cells.',
    uses: ['Type 1 and type 2 diabetes', 'Diabetic ketoacidosis (IV infusion)', 'Hyperkalemia (IV, with dextrose)'],
    side_effects: ['Hypoglycemia', 'Injection site reactions', 'Weight gain'],
    serious: ['Severe hypoglycemia: confusion, seizures, loss of consciousness', 'Hypokalemia, especially with IV insulin'],
    nursing: ['Check blood glucose before giving and match timing to meals', 'Subcutaneous: typical onset 30–60 minutes; peak and duration vary by source, so check your drug reference', 'Regular insulin is the only insulin here that can be given IV', 'When mixing with NPH, draw up clear (regular) before cloudy (NPH)', 'High-alert medication: independent double-check per policy', 'Monitor potassium during IV infusion'],
    teaching: ['Eat within about 30 minutes of a regular insulin dose', 'Know hypoglycemia signs: shaky, sweaty, fast heartbeat, confused', 'Treat a low with 15 g fast-acting carbohydrate, recheck in 15 minutes', 'Rotate sites within the same body area'],
    antidote: 'For hypoglycemia: oral glucose if awake; IV dextrose or glucagon if not', black_box: ''
  },
  {
    slug: 'metoprolol', name: 'Metoprolol', brand: 'Lopressor (tartrate), Toprol-XL (succinate)', drug_class: 'Beta blocker (beta-1 selective)',
    action: 'Blocks beta-1 receptors in the heart, lowering heart rate, contractility, and blood pressure.',
    uses: ['Hypertension', 'Angina', 'Heart failure (succinate form)', 'After myocardial infarction', 'Rate control in atrial fibrillation'],
    side_effects: ['Fatigue and dizziness', 'Bradycardia and hypotension', 'Cold hands and feet'],
    serious: ['Heart block and severe bradycardia', 'Can mask tachycardia and tremor from hypoglycemia', 'Bronchospasm at high doses in clients with asthma'],
    nursing: ['Check apical pulse and blood pressure before giving', 'Hold and notify the provider if heart rate or blood pressure is below the ordered parameters (often HR below 60 or SBP below 90 to 100)', 'Monitor diabetic clients closely; hypoglycemia signs may be hidden'],
    teaching: ["Don't stop suddenly; it can cause rebound tachycardia, angina, or MI", 'Change positions slowly', 'Check glucose more often if you have diabetes'],
    antidote: 'Glucagon is used for severe beta blocker overdose', black_box: 'Abrupt stopping can worsen angina and cause myocardial infarction.'
  },
  {
    slug: 'lisinopril', name: 'Lisinopril', brand: 'Prinivil, Zestril', drug_class: 'ACE inhibitor',
    action: 'Blocks the conversion of angiotensin I to angiotensin II, causing vasodilation and reducing aldosterone.',
    uses: ['Hypertension', 'Heart failure', 'After myocardial infarction', 'Kidney protection in diabetes'],
    side_effects: ['Dry, persistent cough', 'Dizziness', 'First-dose hypotension'],
    serious: ['Angioedema: swelling of the face, lips, tongue, or throat (airway emergency)', 'Hyperkalemia', 'Acute kidney injury'],
    nursing: ['Monitor blood pressure, especially after the first dose', 'Monitor potassium and creatinine', 'Stop the drug and treat as an airway emergency if angioedema develops'],
    teaching: ['Avoid potassium supplements and salt substitutes unless prescribed', 'Report swelling of the face or throat right away; call emergency services', 'Report a cough that bothers you; the provider may switch drugs', 'Use effective birth control and report pregnancy'],
    antidote: '', black_box: 'Fetal toxicity: stop as soon as pregnancy is detected.'
  },
  {
    slug: 'morphine', name: 'Morphine', brand: '', drug_class: 'Opioid agonist analgesic',
    action: 'Binds mu opioid receptors in the brain and spinal cord, changing how pain is perceived.',
    uses: ['Moderate to severe pain', 'Dyspnea in palliative care'],
    side_effects: ['Constipation', 'Nausea and vomiting', 'Drowsiness', 'Itching', 'Urinary retention'],
    serious: ['Respiratory depression', 'Excessive sedation', 'Hypotension'],
    nursing: ['Assess pain, respiratory rate, oxygen saturation, and sedation level before and after giving', 'Sedation comes before respiratory depression: use a sedation scale (such as POSS)', 'Hold and notify the provider for low respiratory rate or excessive sedation per policy', 'Start a bowel regimen to prevent constipation', 'Fall precautions'],
    teaching: ["Don't drink alcohol or take other sedatives", "Don't drive until you know how it affects you", 'Increase fluids and fiber'],
    antidote: 'Naloxone (Narcan)', black_box: 'Risk of addiction, misuse, and life-threatening respiratory depression; dangerous with benzodiazepines and other CNS depressants.'
  },
  {
    slug: 'vancomycin', name: 'Vancomycin', brand: 'Vancocin', drug_class: 'Glycopeptide antibiotic',
    action: 'Blocks bacterial cell wall synthesis in gram-positive bacteria.',
    uses: ['MRSA infections (IV)', 'Serious gram-positive infections', 'C. diff infection (oral only)'],
    side_effects: ['Phlebitis at the IV site', 'Nausea'],
    serious: ['Nephrotoxicity', 'Ototoxicity: tinnitus or hearing loss', 'Vancomycin infusion reaction (flushing and rash of the face, neck, and chest) from infusing too fast'],
    nursing: ['Infuse IV doses over at least 60 minutes', 'Monitor drug levels (trough or AUC) as ordered; draw troughs just before the next dose', 'Monitor creatinine, BUN, and urine output', 'If an infusion reaction occurs, slow or stop the infusion and notify the provider'],
    teaching: ['Report ringing in the ears or hearing changes', 'Finish the full course'],
    antidote: '', black_box: ''
  },
  {
    slug: 'magnesium-sulfate', name: 'Magnesium sulfate', brand: '', drug_class: 'Anticonvulsant (in obstetrics); electrolyte',
    action: 'Depresses the central nervous system and blocks neuromuscular transmission, preventing seizures.',
    uses: ['Seizure prevention in preeclampsia with severe features', 'Treatment of eclampsia', 'Fetal neuroprotection before early preterm birth', 'Hypomagnesemia'],
    side_effects: ['Flushing, warmth, and sweating', 'Nausea', 'Drowsiness and muscle weakness'],
    serious: ['Magnesium toxicity: loss of deep tendon reflexes, respiratory depression, cardiac arrest', 'Toxicity risk rises when urine output drops (magnesium is cleared by the kidneys)'],
    nursing: ['High-alert medication: give by infusion pump with an independent double-check', 'Check deep tendon reflexes, respiratory rate, level of consciousness, and urine output at the intervals in your protocol', 'Report respiratory rate below 12/min, absent reflexes, or urine output below 30 mL/hr', 'Monitor serum magnesium (therapeutic range often cited as about 4–7 mEq/L; follow your protocol)', 'Keep calcium gluconate at the bedside', 'Maintain seizure precautions'],
    teaching: ['Expect to feel hot and flushed when the infusion starts', 'Tell the nurse about trouble breathing, extreme weakness, or blurred vision'],
    antidote: 'Calcium gluconate', black_box: ''
  },
  {
    slug: 'oxytocin', name: 'Oxytocin', brand: 'Pitocin', drug_class: 'Uterine stimulant (oxytocic)',
    action: 'Stimulates uterine smooth muscle contractions.',
    uses: ['Labor induction and augmentation', 'Prevention and treatment of postpartum hemorrhage'],
    side_effects: ['Nausea'],
    serious: ['Uterine tachysystole: more than 5 contractions in 10 minutes, averaged over 30 minutes', 'Fetal distress from reduced placental blood flow', 'Water intoxication with high doses over long periods', 'Uterine rupture'],
    nursing: ['High-alert medication: give as a secondary IV infusion on a pump, titrated per protocol', 'Continuously monitor contraction pattern and fetal heart rate during induction', 'For tachysystole with a concerning fetal heart rate: stop or decrease the infusion, turn the client to her side, give an IV fluid bolus, and notify the provider per protocol', 'Monitor intake and output'],
    teaching: ['Report severe, constant pain or a feeling that contractions are not letting up'],
    antidote: 'Stop the infusion; terbutaline may be ordered for tachysystole', black_box: 'Not for elective induction (induction without a medical reason).'
  },
  {
    slug: 'levothyroxine', name: 'Levothyroxine', brand: 'Synthroid, Levoxyl', drug_class: 'Thyroid hormone replacement',
    action: 'Replaces thyroid hormone (T4), restoring normal metabolism.',
    uses: ['Hypothyroidism', 'Congenital hypothyroidism'],
    side_effects: ['Usually none at the right dose'],
    serious: ['Signs of too much (hyperthyroidism): tachycardia, palpitations, insomnia, heat intolerance, weight loss', 'Angina and dysrhythmias in older adults and clients with heart disease'],
    nursing: ['Give on an empty stomach, 30–60 minutes before breakfast', 'Monitor TSH and thyroid levels', 'Check heart rate; report tachycardia or chest pain'],
    teaching: ['Take it at the same time every morning with water only', 'Separate from calcium, iron, and antacids by 4 hours', 'This is usually lifelong; do not stop on your own', 'It may take several weeks to feel the full effect'],
    antidote: '', black_box: 'Not for weight loss or obesity treatment; large doses can cause serious toxicity.'
  },
  {
    slug: 'acetaminophen', name: 'Acetaminophen', brand: 'Tylenol', drug_class: 'Analgesic and antipyretic',
    action: 'Reduces pain and fever, likely by acting in the central nervous system. Little anti-inflammatory effect.',
    uses: ['Mild to moderate pain', 'Fever'],
    side_effects: ['Rare at normal doses'],
    serious: ['Liver toxicity (hepatotoxicity) with overdose, chronic high doses, or alcohol use'],
    nursing: ['Track the total daily dose from all sources, including combination products', 'Adult maximum is commonly 4 g/day (some guidelines advise lower); children are dosed by weight', 'Monitor liver function with long-term use'],
    teaching: ['Read labels: many cold and pain products contain acetaminophen', 'Use the dosing device that comes with children\'s liquid', 'Limit alcohol'],
    antidote: 'Acetylcysteine', black_box: 'IV form: risk of medication errors and liver injury; dose carefully.'
  },
  {
    slug: 'ondansetron', name: 'Ondansetron', brand: 'Zofran', drug_class: 'Antiemetic (5-HT3 antagonist)',
    action: 'Blocks serotonin receptors in the gut and the brain area that triggers vomiting.',
    uses: ['Nausea and vomiting from chemotherapy, surgery, or radiation'],
    side_effects: ['Headache', 'Constipation', 'Dizziness'],
    serious: ['QT prolongation and dysrhythmias', 'Serotonin syndrome when combined with other serotonergic drugs'],
    nursing: ['Check for QT-prolonging drugs and electrolyte problems (low potassium or magnesium)', 'Give before chemotherapy as ordered', 'Monitor bowel function'],
    teaching: ['Let the orally disintegrating tablet dissolve on your tongue', 'Report a racing or irregular heartbeat'],
    antidote: '', black_box: ''
  },
  {
    slug: 'albuterol', name: 'Albuterol', brand: 'ProAir, Ventolin', drug_class: 'Short-acting beta-2 agonist (bronchodilator)',
    action: 'Relaxes bronchial smooth muscle, opening the airways within minutes.',
    uses: ['Quick relief (rescue) of asthma symptoms', 'Bronchospasm in COPD', 'Prevention of exercise-induced bronchospasm'],
    side_effects: ['Tachycardia and palpitations', 'Tremor and nervousness'],
    serious: ['Paradoxical bronchospasm', 'Hypokalemia with high doses'],
    nursing: ['Assess breath sounds, respiratory rate, and oxygen saturation before and after', 'If also using an inhaled corticosteroid, give albuterol first to open the airways', 'Increasing use signals worsening asthma: notify the provider'],
    teaching: ['This is a rescue inhaler; carry it with you', 'Wait about 1 minute between puffs', 'Use a spacer for better delivery, especially in children', 'Seek care if it does not relieve symptoms or you need it more often'],
    antidote: '', black_box: ''
  }
];

export const carePlans = [
  {
    slug: 'acute-pain', title: 'Acute pain', category: 'Comfort',
    summary: 'An unpleasant sensory and emotional experience of recent onset, such as after surgery or injury, expected to last less than 3 months.',
    related_to: ['Surgical incision or tissue injury', 'Inflammation', 'Procedures, such as chest tube placement'],
    aeb: ['Client reports pain with a rating on a pain scale', 'Guarding, grimacing, or protective positioning', 'Increased heart rate, blood pressure, or respiratory rate', 'Restlessness or trouble sleeping'],
    goals: ['Client will report pain at or below an acceptable level (for example, 3/10) within 1 hour of intervention', 'Client will take part in activities such as ambulation and deep breathing'],
    interventions: [
      { i: 'Assess pain with a consistent scale (0–10, FACES, or FLACC for young children) including location, quality, and duration, every 4 hours and as needed.', r: 'Establishes a baseline and shows how well treatment works.' },
      { i: 'Give prescribed analgesics before pain becomes severe and before painful activities.', r: 'Pain is easier to control when treated early.' },
      { i: 'Reassess pain 30–60 minutes after giving medication (per route and policy).', r: 'Evaluates effectiveness and guides changes to the plan.' },
      { i: 'Monitor sedation level and respiratory rate when giving opioids.', r: 'Sedation comes before opioid-induced respiratory depression.' },
      { i: 'Use nonpharmacologic measures: repositioning, splinting the incision, ice or heat as ordered, distraction.', r: 'Adds to medication effects and gives the client more control.' }
    ],
    evaluation: 'Goal met if the client reports pain at or below their acceptable level and can take part in care activities.'
  },
  {
    slug: 'risk-for-infection', title: 'Risk for infection', category: 'Safety',
    summary: 'The client is at increased risk of being invaded by pathogens. As a risk diagnosis, there are no signs yet, only risk factors.',
    related_to: ['Surgical incision or broken skin', 'Invasive lines: IVs, central lines, urinary catheters', 'Weakened immune system (chemotherapy, steroids, malnutrition)', 'Chronic illness such as diabetes'],
    aeb: ['Risk diagnosis: write "as evidenced by" risk factors only, not signs and symptoms'],
    goals: ['Client will stay free of infection during the hospital stay, as shown by normal temperature, WBC within normal limits, and a clean incision', 'Client will demonstrate correct hand hygiene before discharge'],
    interventions: [
      { i: 'Perform hand hygiene before and after every client contact.', r: 'Hand hygiene is the single most effective way to prevent infection.' },
      { i: 'Monitor temperature, WBC, and the incision or line sites for redness, warmth, swelling, and drainage every shift.', r: 'Detects early signs of infection.' },
      { i: 'Use aseptic technique for dressing changes and line care; assess the need for lines and catheters daily.', r: 'Reduces the chance of introducing pathogens; removing unneeded devices lowers infection risk.' },
      { i: 'Encourage adequate protein, calories, and fluids.', r: 'Nutrition supports immune function and wound healing.' },
      { i: 'Teach the client and family hand hygiene and signs of infection to report.', r: 'Involves the client in prevention and early detection after discharge.' }
    ],
    evaluation: 'Goal met if the client remains afebrile, WBC is within normal limits, and sites show no signs of infection.'
  },
  {
    slug: 'impaired-gas-exchange', title: 'Impaired gas exchange', category: 'Respiratory',
    summary: 'Too much or too little oxygen or carbon dioxide exchange at the alveolar-capillary membrane.',
    related_to: ['Alveolar-capillary membrane changes (pneumonia, ARDS, pulmonary edema)', 'Ventilation-perfusion imbalance (pulmonary embolism, COPD)'],
    aeb: ['Low oxygen saturation or PaO2', 'Abnormal ABGs (for example, high PaCO2)', 'Dyspnea, tachypnea, or use of accessory muscles', 'Restlessness, confusion, or cyanosis'],
    goals: ['Client will maintain SpO2 at or above the prescribed target (for example, 92% or higher) throughout the shift', 'Client will show ABG values within normal limits for the client'],
    interventions: [
      { i: 'Assess respiratory rate, depth, effort, breath sounds, and SpO2 at least every 4 hours and as needed.', r: 'Detects worsening respiratory status early.' },
      { i: 'Raise the head of the bed (semi-Fowler or high Fowler) unless contraindicated.', r: 'Lowers the diaphragm and improves lung expansion.' },
      { i: 'Give oxygen as prescribed and titrate to the ordered target.', r: 'Corrects hypoxemia; clients with chronic CO2 retention may need a lower target.' },
      { i: 'Monitor ABGs and level of consciousness.', r: 'Restlessness and confusion can be early signs of hypoxia.' },
      { i: 'Cluster care and pace activities.', r: 'Reduces oxygen demand.' }
    ],
    evaluation: 'Goal met if SpO2 stays at or above target, breathing is unlabored, and the client is alert and oriented.'
  },
  {
    slug: 'ineffective-airway-clearance', title: 'Ineffective airway clearance', category: 'Respiratory',
    summary: 'The client cannot clear secretions or obstructions from the airway to keep it open.',
    related_to: ['Thick or excessive secretions', 'Weak or ineffective cough (after surgery, neuromuscular weakness)', 'Airway spasm (asthma)'],
    aeb: ['Adventitious breath sounds (crackles, rhonchi, wheezing)', 'Ineffective cough', 'Changes in respiratory rate or rhythm', 'Dyspnea'],
    goals: ['Client will have clear or improving breath sounds by end of shift', 'Client will cough effectively and clear secretions'],
    interventions: [
      { i: 'Auscultate breath sounds and assess cough and sputum (color, amount, consistency) every 4 hours.', r: 'Tracks airway status and response to treatment.' },
      { i: 'Teach and encourage coughing, deep breathing, and incentive spirometer use (often 10 times per hour while awake).', r: 'Moves secretions and expands the alveoli.' },
      { i: 'Encourage fluids (unless restricted).', r: 'Thins secretions so they are easier to clear.' },
      { i: 'Suction as needed, using sterile technique for deep suctioning; preoxygenate and limit each pass per policy.', r: 'Clears secretions the client cannot remove while limiting hypoxia.' },
      { i: 'Reposition at least every 2 hours and ambulate as tolerated.', r: 'Mobilizes secretions and prevents pooling.' }
    ],
    evaluation: 'Goal met if breath sounds are clear or improved and the client clears secretions with an effective cough.'
  },
  {
    slug: 'deficient-fluid-volume', title: 'Deficient fluid volume', category: 'Fluids',
    summary: 'Decreased intravascular, interstitial, or intracellular fluid: dehydration, often from fluid loss.',
    related_to: ['Active fluid loss: vomiting, diarrhea, bleeding, excessive sweating', 'Inadequate fluid intake'],
    aeb: ['Low blood pressure and fast, weak pulse', 'Dry mucous membranes and poor skin turgor', 'Decreased, concentrated urine output', 'Increased hematocrit and BUN', 'In infants: sunken fontanel, no tears, fewer wet diapers'],
    goals: ['Client will have urine output of at least 0.5 mL/kg/hr (adult) within 8 hours', 'Client will have moist mucous membranes and stable vital signs within 24 hours'],
    interventions: [
      { i: 'Monitor vital signs, including orthostatic blood pressure when safe.', r: 'Hypotension and tachycardia show fluid deficit severity.' },
      { i: 'Measure strict intake and output and weigh daily on the same scale.', r: 'Weight is the most accurate measure of fluid change; 1 kg roughly equals 1 L.' },
      { i: 'Give IV fluids as prescribed and monitor for fluid overload (crackles, edema).', r: 'Restores volume while watching for complications.' },
      { i: 'Encourage oral fluids if allowed; offer small amounts often.', r: 'Small frequent amounts are better tolerated, especially with nausea.' },
      { i: 'Monitor electrolytes, BUN, creatinine, and hematocrit.', r: 'Fluid loss often brings electrolyte imbalances.' }
    ],
    evaluation: 'Goal met if urine output, vital signs, and mucous membranes return to normal for the client.'
  },
  {
    slug: 'risk-for-falls', title: 'Risk for falls', category: 'Safety',
    summary: 'The client is at increased risk of a fall that could cause harm. (NANDA-I 2024–2026 lists separate risk for adult falls and risk for child falls.)',
    related_to: ['Age over 65 or under 2', 'History of falls', 'Sedating medications, opioids, diuretics, antihypertensives', 'Weakness, gait problems, or orthostatic hypotension', 'Confusion or an unfamiliar environment'],
    aeb: ['Risk diagnosis: list risk factors, such as a high score on a fall risk tool (for example, the Morse Fall Scale)'],
    goals: ['Client will remain free of falls during the hospital stay', 'Client will call for help before getting up'],
    interventions: [
      { i: 'Assess fall risk on admission, every shift, and after any change in condition, using your facility tool.', r: 'Identifies risk so precautions match the client.' },
      { i: 'Keep the bed in the lowest position, wheels locked, and the call light and personal items within reach.', r: 'Reduces injury if a fall occurs and removes reasons to reach or get up alone.' },
      { i: 'Offer toileting on a regular schedule (for example, every 2 hours).', r: 'Many falls happen when clients get up urgently to use the bathroom.' },
      { i: 'Use nonskid socks and keep the floor clear and well lit.', r: 'Removes environmental hazards.' },
      { i: 'Teach the client to rise slowly and call for help.', r: 'Prevents orthostatic dizziness and unassisted ambulation.' }
    ],
    evaluation: 'Goal met if the client has no falls and uses the call light for help.'
  },
  {
    slug: 'hyperthermia', title: 'Hyperthermia', category: 'Comfort',
    summary: 'Core body temperature above the normal range because thermoregulation has failed, as in heat illness. (Fever from infection is often care planned this way in school, too.)',
    related_to: ['Infection or inflammation', 'Dehydration', 'Exposure to a hot environment', 'Increased metabolic rate'],
    aeb: ['Temperature above normal range (for example, 38.0 °C/100.4 °F or higher)', 'Flushed, warm skin', 'Tachycardia and tachypnea', 'In children: irritability, lethargy, or febrile seizures'],
    goals: ['Client will have a temperature within normal range within 4–6 hours of intervention', 'Client will remain free of complications such as dehydration or seizures'],
    interventions: [
      { i: 'Monitor temperature at regular intervals (for example, every 1–4 hours) and after interventions, using the same route.', r: 'Tracks the trend and response to treatment.' },
      { i: 'Give antipyretics as prescribed (acetaminophen or ibuprofen, weight-based for children).', r: 'Lowers the hypothalamic set point in fever.' },
      { i: 'Remove extra blankets and clothing; use light covers and a cool environment.', r: 'Promotes heat loss by radiation and convection.' },
      { i: 'Encourage fluids or give IV fluids as prescribed.', r: 'Fever increases insensible fluid loss.' },
      { i: 'Obtain cultures before starting antibiotics, as ordered.', r: 'Antibiotics given first can make cultures falsely negative.' },
      { i: 'Use seizure precautions for children with a history of febrile seizures.', r: 'Keeps the child safe if a seizure occurs.' }
    ],
    evaluation: 'Goal met if temperature returns to normal range and the client remains well hydrated.'
  },
  {
    slug: 'anxiety', title: 'Anxiety', category: 'Psychosocial',
    summary: 'A vague, uneasy feeling of worry or dread in response to a perceived threat, such as a new diagnosis or upcoming surgery.',
    related_to: ['New diagnosis or hospitalization', 'Upcoming surgery or procedures', 'Change in role or health status', 'Unmet needs or lack of information'],
    aeb: ['Client states feeling nervous, worried, or scared', 'Restlessness, trembling, or difficulty concentrating', 'Increased heart rate, blood pressure, or respiratory rate', 'Repeated questions'],
    goals: ['Client will verbalize reduced anxiety by end of shift', 'Client will demonstrate one coping technique, such as slow breathing, before the procedure'],
    interventions: [
      { i: 'Assess the anxiety level (mild, moderate, severe, panic) and physical signs.', r: 'The level guides the intervention; clients in severe anxiety cannot take in teaching.' },
      { i: 'Stay with the client, use a calm voice, and use open-ended statements such as "Tell me what worries you most."', r: 'Builds trust and encourages the client to express feelings.' },
      { i: 'Explain procedures in short, simple terms before doing them.', r: 'Knowing what to expect reduces fear of the unknown.' },
      { i: 'Teach slow deep breathing or other relaxation techniques.', r: 'Activates the parasympathetic response and gives the client a sense of control.' },
      { i: 'Give prescribed anti-anxiety medication if nonpharmacologic measures do not help.', r: 'Medication may be needed for moderate to severe anxiety.' }
    ],
    evaluation: 'Goal met if the client reports feeling calmer and uses a coping technique.'
  }
];
