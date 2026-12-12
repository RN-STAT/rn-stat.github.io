/* PharmChapter page logic, from design/PharmChapter.dc.html */
DC.define('PharmChapter', class Component extends DCLogic {
  componentDidMount() {
    try {
      const v = window.localStorage.getItem('statrn-section');
      if (v !== null) { window.localStorage.removeItem('statrn-section'); this.setState({ sec: parseInt(v, 10) || 0 }); }
      const h = window.localStorage.getItem('statrn-jump');
      if (h) { window.localStorage.removeItem('statrn-jump'); setTimeout(() => { const el = document.getElementById(h); if (el) el.scrollIntoView({ block: 'start' }); }, 300); }
    } catch (e) {}
  }
  renderVals() {
    const st = this.state || {};
    const ch = (num, title, id) => ({ num: num, title: title, id: id });
    const CHAPTERS = {
      'Pharmacology': [
        { title: "Foundations", chapters: [ch("Chapter 1", "Pharmacology basics and medication safety", "Pharm Ch. 1"), ch("Chapter 2", "Autonomic nervous system drugs", "Pharm Ch. 2")] },
        { title: "Pain", chapters: [ch("Chapter 3", "Pain, opioids and anesthesia", "Pharm Ch. 3")] },
        { title: "Heart and blood", chapters: [ch("Chapter 4", "Blood pressure and heart failure drugs", "Pharm Ch. 4"), ch("Chapter 5", "Antianginals, antiarrhythmics and lipid drugs", "Pharm Ch. 5"), ch("Chapter 6", "Anticoagulants, antiplatelets and thrombolytics", "Pharm Ch. 6")] },
        { title: "Lungs", chapters: [ch("Chapter 7", "Respiratory drugs", "Pharm Ch. 7")] },
        { title: "Endocrine", chapters: [ch("Chapter 8", "Diabetes drugs", "Pharm Ch. 8"), ch("Chapter 9", "Thyroid, steroid and pituitary drugs", "Pharm Ch. 9")] },
        { title: "GI", chapters: [ch("Chapter 10", "GI drugs", "Pharm Ch. 10")] },
        { title: "Infection", chapters: [ch("Chapter 11", "Antibiotics and anti-infectives", "Pharm Ch. 11")] },
        { title: "Brain and behavior", chapters: [ch("Chapter 12", "Seizure, Parkinson's and other neuro drugs", "Pharm Ch. 12"), ch("Chapter 13", "Psychiatric drugs", "Pharm Ch. 13")] },
        { title: "Fluids and kidneys", chapters: [ch("Chapter 14", "Fluids, electrolytes and kidney drugs", "Pharm Ch. 14")] },
        { title: "Cancer and immunity", chapters: [ch("Chapter 15", "Cancer, immune and blood-forming drugs", "Pharm Ch. 15")] },
        { title: "OB and reproductive", chapters: [ch("Chapter 16", "OB, newborn and reproductive drugs", "Pharm Ch. 16")] }
      ]
    };
    const NOTES = {
      'Pharmacology|Chapter 1': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%201%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%201%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%201%20Slides.pptx',
        slides: ["h1-01", "h1-02", "h1-03", "h1-04", "h1-05", "h1-06", "h1-07", "h1-08", "h1-09", "h1-10", "h1-11", "h1-12", "h1-13", "h1-14", "h1-15", "h1-16", "h1-17", "h1-18"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which organ does most drug metabolism?", ["Kidney", "Liver", "Lungs", "Spleen"], 1, "CYP450 enzymes in the liver do most of it."], ["When should the nurse draw a trough level?", ["1 hour after the dose", "Right before the next dose", "Any time of day", "During the infusion"], 1, "The trough is the lowest level, right before the next dose."], ["Which drug is high-alert?", ["Acetaminophen", "Insulin", "Docusate", "Multivitamin"], 1, "Small errors with insulin cause serious harm."], ["About how many half-lives does it take to reach steady state?", ["1", "2", "4–5", "10"], 2, "Steady state takes about 4–5 half-lives."], ["A drug that blocks a receptor is called what?", ["Agonist", "Antagonist", "Enzyme", "Prodrug"], 1, "Antagonists block; agonists activate."], ["Which is an acceptable patient identifier?", ["Room number", "Bed number", "Date of birth", "Diagnosis"], 2, "Use two identifiers, such as name and date of birth."], ["Which drug needs blood level monitoring because of a narrow therapeutic index?", ["Lithium", "Amoxicillin", "Famotidine", "Loratadine"], 0, "Lithium is toxic just above its therapeutic range."], ["A patient on vancomycin has a trough above the target range. What does the nurse do?", ["Give the dose early", "Hold the dose and notify the prescriber", "Double the next dose", "Give it with food"], 1, "A high trough means the drug is building up and toxicity is likely."], ["Which patient is most likely to have toxic levels of a kidney-cleared drug?", ["A 25-year-old athlete", "An 82-year-old with a GFR of 28", "A 40-year-old with normal labs", "A 30-year-old with a cold"], 1, "Poor kidney function slows drug clearance."], ["Select all that apply. Which are high-alert medications?", ["Insulin", "Heparin", "Concentrated potassium chloride", "Docusate", "Opioids"], [0, 1, 2, 4], "Docusate is low risk."], ["A patient asks why their pill looks different today. What does the nurse do first?", ["Give it and reassure them", "Hold it and recheck the order and medication", "Tell them it's a generic", "Document refusal"], 1, "Patient concerns are a key safety check."], ["A patient develops hives, wheezing and low BP after an IV antibiotic. What is the priority drug?", ["Diphenhydramine", "Epinephrine IM", "Methylprednisolone", "Albuterol"], 1, "Epinephrine is first-line for anaphylaxis."]]
      },
      'Pharmacology|Chapter 2': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%202%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%202%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%202%20Slides.pptx',
        slides: ["h2-01", "h2-02", "h2-03", "h2-04", "h2-05", "h2-06", "h2-07", "h2-08", "h2-09", "h2-10", "h2-11", "h2-12", "h2-13", "h2-14", "h2-15", "h2-16", "h2-17", "h2-18", "h2-19"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which receptor mainly affects the heart?", ["Alpha-1", "Beta-1", "Beta-2", "Muscarinic"], 1, "Beta-1 = 1 heart."], ["A patient on norepinephrine has a pale, cool, swollen IV site. What does the nurse do first?", ["Speed up the infusion", "Stop the infusion", "Apply heat and continue", "Remove the dressing only"], 1, "Stop it, then follow the extravasation protocol."], ["Which drug is the antidote for cholinergic crisis?", ["Neostigmine", "Atropine", "Naloxone", "Flumazenil"], 1, "Atropine blocks acetylcholine at muscarinic receptors."], ["When should the first dose of prazosin be given?", ["With breakfast", "At bedtime", "Before exercise", "With a high-fat meal"], 1, "First-dose orthostatic hypotension can cause falls."], ["Which side effect is expected with oxybutynin?", ["Diarrhea", "Dry mouth", "Excess saliva", "Bradycardia"], 1, "Anticholinergics dry up secretions."], ["Which drug is a beta-2 agonist used for asthma?", ["Propranolol", "Albuterol", "Atropine", "Bethanechol"], 1, "Beta-2 = 2 lungs."], ["Which patient is at highest risk from an anticholinergic drug?", ["A 30-year-old with motion sickness", "A 78-year-old man with BPH", "A teen with acne", "A woman with diarrhea"], 1, "Urinary retention and confusion risk are high."], ["Which effect is expected after giving atropine for symptomatic bradycardia?", ["Heart rate rises", "Pupils constrict", "Increased saliva", "Diarrhea"], 0, "Atropine blocks vagal slowing of the heart."], ["A patient with asthma is prescribed propranolol. Why is the nurse concerned?", ["It can cause bronchospasm", "It raises BP", "It causes hyperglycemia", "It causes diarrhea"], 0, "Nonselective beta blockers block beta-2 in the lungs."], ["Which finding suggests cholinergic crisis?", ["Dry mouth and urinary retention", "Excess salivation and bradycardia", "Fever and dry skin", "Dilated pupils"], 1, "Cholinergic excess causes SLUDGE and a slow HR."], ["Select all that apply. Which are anticholinergic side effects?", ["Dry mouth", "Urinary retention", "Constipation", "Diarrhea", "Blurred vision"], [0, 1, 2, 4], "Diarrhea is a cholinergic effect."], ["Which drug treats urinary retention after surgery?", ["Oxybutynin", "Bethanechol", "Atropine", "Tamsulosin only"], 1, "Bethanechol makes the bladder contract."]]
      },
      'Pharmacology|Chapter 3': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%203%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%203%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%203%20Slides.pptx',
        slides: ["h3-01", "h3-02", "h3-03", "h3-04", "h3-05", "h3-06", "h3-07", "h3-08", "h3-09", "h3-10", "h3-11", "h3-12", "h3-13", "h3-14", "h3-15", "h3-16", "h3-17"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is the priority assessment before giving IV morphine?", ["Pain location", "Respiratory rate and sedation", "Bowel sounds", "Urine output"], 1, "Respiratory depression is the biggest danger."], ["A patient on a hydromorphone PCA is hard to wake with RR 7. What does the nurse give?", ["Flumazenil", "Naloxone", "Acetylcysteine", "Atropine"], 1, "Naloxone reverses opioids; watch for it wearing off."], ["What is the antidote for acetaminophen overdose?", ["Naloxone", "Acetylcysteine", "Vitamin K", "Protamine"], 1, "Acetylcysteine protects the liver."], ["Which side effect of opioids does NOT improve with time?", ["Nausea", "Sedation", "Constipation", "Itching"], 2, "Constipation persists; start a bowel regimen."], ["Who may press the PCA button?", ["The patient", "A family member", "The nurse", "Anyone at the bedside"], 0, "Only the patient, to prevent overdose."], ["Which drug treats malignant hyperthermia?", ["Succinylcholine", "Dantrolene", "Propofol", "Lidocaine"], 1, "Dantrolene relaxes skeletal muscle."], ["A child with the flu has a fever. Which drug should the parent avoid?", ["Acetaminophen", "Ibuprofen", "Aspirin", "A cool cloth"], 2, "Aspirin is linked to Reye syndrome."], ["A patient on IV morphine has RR 14 and is snoring and hard to wake. What is the priority?", ["Document and recheck in an hour", "Stimulate the patient and assess for respiratory depression", "Give the next dose", "Turn off the oxygen"], 1, "Sedation comes before respiratory depression."], ["Select all that apply. Which teaching applies to acetaminophen?", ["Count acetaminophen in combination products", "Limit daily total as directed", "Alcohol raises liver risk", "It reduces inflammation well", "Overdose harms the liver"], [0, 1, 2, 4], "Acetaminophen has little anti-inflammatory effect."], ["After naloxone, a patient wakes up. One hour later they are drowsy again with RR 8. Why?", ["Naloxone wore off before the opioid", "An allergic reaction", "Normal sleep", "Hypoglycemia"], 0, "Naloxone often has a shorter half-life than the opioid."], ["Which patient should not receive ketorolac?", ["A patient with kidney injury", "A patient with a sprain", "A patient after minor surgery", "A patient with a headache"], 0, "NSAIDs reduce kidney blood flow."], ["Which sign points to local anesthetic toxicity?", ["Numb lips and ringing ears", "Hypoglycemia", "Diarrhea", "Hair loss"], 0, "It can progress to seizures and dysrhythmias."]]
      },
      'Pharmacology|Chapter 4': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%204%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%204%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%204%20Slides.pptx',
        slides: ["h4-01", "h4-02", "h4-03", "h4-04", "h4-05", "h4-06", "h4-07", "h4-08", "h4-09", "h4-10", "h4-11", "h4-12", "h4-13", "h4-14", "h4-15", "h4-16", "h4-17", "h4-18", "h4-19"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A patient on lisinopril develops a swollen tongue. What is the priority?", ["Give the next dose", "Protect the airway", "Give a cough suppressant", "Check potassium"], 1, "Angioedema can close the airway."], ["Which drug class ends in \"-sartan\"?", ["ACE inhibitors", "ARBs", "Beta blockers", "Diuretics"], 1, "ARBs end in \"-sartan.\""], ["The apical pulse is 54 before metoprolol. What does the nurse do?", ["Give it", "Hold it and notify the provider", "Give half", "Give it with food"], 1, "Hold for HR under 60 and notify."], ["Which diuretic can cause high potassium?", ["Furosemide", "Hydrochlorothiazide", "Spironolactone", "Bumetanide"], 2, "Spironolactone spares potassium."], ["Which finding suggests digoxin toxicity?", ["Yellow-green halos", "Weight gain", "Dry cough", "Ankle edema"], 0, "Vision changes are a classic sign."], ["Which lab must be checked before giving furosemide and digoxin together?", ["Glucose", "Potassium", "Calcium", "Sodium only"], 1, "Low potassium raises the risk of digoxin toxicity."], ["Which side effect is common with amlodipine?", ["Ankle edema", "Dry cough", "Hyperkalemia", "Bradycardia"], 0, "Vessel dilation causes ankle swelling."], ["A patient on lisinopril has a potassium of 5.8 mEq/L. Which item should they stop using?", ["Salt substitute", "Bananas only", "Table sugar", "Water"], 0, "Salt substitutes contain potassium."], ["Select all that apply. What does the nurse check before giving digoxin?", ["Apical pulse for 1 minute", "Potassium", "Digoxin level if ordered", "Blood glucose", "Signs of toxicity"], [0, 1, 2, 4], "Glucose isn't specific to digoxin."], ["A patient on furosemide reports leg cramps and weakness. Which lab is the priority?", ["Potassium", "Glucose", "Calcium", "Albumin"], 0, "Low potassium causes cramps and weakness."], ["Which instruction applies to metoprolol?", ["Stop it if you feel tired", "Don't stop it suddenly", "Take double if you miss one", "Avoid all fluids"], 1, "Sudden stopping causes rebound tachycardia."], ["Which drug should never be combined with sacubitril/valsartan?", ["An ACE inhibitor", "Furosemide", "Metoprolol", "Spironolactone"], 0, "The combination raises angioedema risk."]]
      },
      'Pharmacology|Chapter 5': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%205%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%205%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%205%20Slides.pptx',
        slides: ["h5-01", "h5-02", "h5-03", "h5-04", "h5-05", "h5-06", "h5-07", "h5-08", "h5-09", "h5-10", "h5-11", "h5-12", "h5-13", "h5-14", "h5-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A patient took one sublingual nitroglycerin. The chest pain is not better after 5 minutes. What next?", ["Wait 30 minutes", "Call 911", "Take 3 more tablets", "Lie down and sleep"], 1, "Call 911 if pain isn't better 5 minutes after the first dose."], ["Which drug must not be taken with nitroglycerin?", ["Sildenafil", "Aspirin", "Metoprolol", "Atorvastatin"], 0, "The combination can cause severe hypotension."], ["How is adenosine given?", ["Slow IV push over 5 minutes", "Rapid IV push with a fast flush", "IM", "By mouth"], 1, "Its half-life is seconds."], ["Which side effect is a concern with long-term amiodarone?", ["Lung toxicity", "Hyperkalemia", "Dry cough from bradykinin", "Hypoglycemia"], 0, "Pulmonary toxicity is a serious risk."], ["A patient on atorvastatin reports aching muscles and dark urine. What does this suggest?", ["Expected effect", "Rhabdomyolysis", "Dehydration only", "Urinary infection"], 1, "Report it right away."], ["Why are nitroglycerin patches removed at night?", ["To prevent tolerance", "To save money", "To prevent skin burns", "Because they don't work at night"], 0, "A nitrate-free period keeps the drug working."], ["Which side effect of niacin is reduced by taking aspirin first?", ["Flushing", "Constipation", "Cough", "Bradycardia"], 0, "Aspirin blunts niacin flushing."], ["A patient with nitroglycerin patches should remove them when?", ["At night for a 10–12 hour break", "Only when they fall off", "Every 2 hours", "Never"], 0, "A nitrate-free period prevents tolerance."], ["Select all that apply. Which are side effects of amiodarone?", ["Lung toxicity", "Thyroid problems", "Blue-gray skin", "Sun sensitivity", "Hyperkalemia"], [0, 1, 2, 3], "Hyperkalemia isn't typical."], ["Right after adenosine, the monitor shows a brief pause. What does the nurse do?", ["Start CPR immediately", "Expect it and keep monitoring", "Give a second drug", "Call a code"], 1, "A brief pause is expected."], ["A patient asks when to take simvastatin. What is the best answer?", ["In the evening", "With grapefruit juice", "Only when cholesterol is high", "Before exercise"], 0, "Cholesterol production peaks at night."], ["Which finding should the nurse report for a patient on a statin?", ["Unexplained muscle weakness", "Mild bloating once", "Normal liver enzymes", "Improved LDL"], 0, "It could signal myopathy."]]
      },
      'Pharmacology|Chapter 6': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%206%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%206%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%206%20Slides.pptx',
        slides: ["h6-01", "h6-02", "h6-03", "h6-04", "h6-05", "h6-06", "h6-07", "h6-08", "h6-09", "h6-10", "h6-11", "h6-12", "h6-13", "h6-14", "h6-15", "h6-16", "h6-17", "h6-18", "h6-19", "h6-20", "h6-21"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which lab monitors IV heparin?", ["INR", "aPTT", "Platelets only", "Hemoglobin A1c"], 1, "aPTT (or anti-Xa per protocol)."], ["What is the antidote for warfarin?", ["Protamine sulfate", "Vitamin K", "Naloxone", "Idarucizumab"], 1, "Vitamin K reverses warfarin."], ["Platelets fall from 250,000 to 110,000 on day 7 of heparin. What does this suggest?", ["Expected finding", "Heparin-induced thrombocytopenia", "Vitamin K deficiency", "Dehydration"], 1, "A 50% drop suggests HIT; stop heparin."], ["What should the nurse teach about vitamin K foods with warfarin?", ["Avoid them completely", "Keep intake consistent", "Eat more when INR is high", "Only eat them on weekends"], 1, "Consistency keeps the INR stable."], ["Which is correct for enoxaparin injection?", ["Expel the air bubble", "Rub the site after", "Inject into the abdomen", "Give IM"], 2, "Abdomen; keep the bubble; don't rub."], ["What must be done before tPA for a suspected stroke?", ["CT scan of the head", "Lumbar puncture", "Give aspirin", "Start heparin"], 0, "Rule out bleeding first."], ["What is the usual INR goal for atrial fibrillation on warfarin?", ["1.0–1.5", "2–3", "4–5", "Above 5"], 1, "INR 2–3 for most indications."], ["A patient on warfarin has an INR of 6.2 with no bleeding. What does the nurse expect?", ["Increase the dose", "Hold warfarin and possibly give vitamin K", "Give protamine", "Start heparin"], 1, "A high INR raises bleeding risk."], ["Select all that apply. Which are bleeding precautions?", ["Soft toothbrush", "Electric razor", "Avoid IM injections", "Use a straight razor", "Prevent falls"], [0, 1, 2, 4], "Straight razors cause cuts."], ["What is the antidote for heparin?", ["Vitamin K", "Protamine sulfate", "Andexanet alfa", "Naloxone"], 1, "Protamine binds heparin."], ["Which drug reverses dabigatran?", ["Idarucizumab", "Vitamin K", "Protamine", "Flumazenil"], 0, "Idarucizumab binds dabigatran directly."], ["After tPA, the patient's headache suddenly worsens and they vomit. What does the nurse suspect?", ["Intracranial bleeding", "Migraine", "Food poisoning", "Expected effect"], 0, "Stop the infusion and notify the provider."]]
      },
      'Pharmacology|Chapter 7': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%207%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%207%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%207%20Slides.pptx',
        slides: ["h7-01", "h7-02", "h7-03", "h7-04", "h7-05", "h7-06", "h7-07", "h7-08", "h7-09", "h7-10", "h7-11", "h7-12", "h7-13", "h7-14", "h7-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which inhaler is used for an acute asthma attack?", ["Fluticasone", "Albuterol", "Salmeterol", "Montelukast"], 1, "Albuterol is the short-acting rescue drug."], ["What should the patient do after using an inhaled steroid?", ["Rinse the mouth", "Lie down", "Drink coffee", "Use it again"], 0, "Rinsing prevents oral thrush."], ["Which inhaler should be used first when using both?", ["The steroid", "The bronchodilator", "It doesn't matter", "Use them at the same time"], 1, "Open the airways first."], ["Which instruction is correct for a dry powder inhaler?", ["Shake well", "Breathe in slowly", "Breathe in fast and deep", "Breathe out into it"], 2, "DPIs need a fast, forceful breath."], ["Which side effect of montelukast should be reported?", ["Mood changes", "Mild headache", "Dry mouth", "Constipation"], 0, "Neuropsychiatric effects can occur."], ["Which finding suggests theophylline toxicity?", ["Bradycardia", "Nausea and tachycardia", "Hypoglycemia", "Cough"], 1, "Also watch for seizures."], ["A LABA should never be used alone in asthma. What should it be paired with?", ["An inhaled corticosteroid", "An antihistamine", "A decongestant", "A cough suppressant"], 0, "A LABA alone raises the risk of severe attacks."], ["A patient uses albuterol 5 times a week for asthma. What does this suggest?", ["Good control", "Poor control; report to the provider", "Normal use", "Overdose"], 1, "More than twice a week means it isn't controlled."], ["Select all that apply. Which are correct for an MDI?", ["Shake before use", "Breathe out first", "Breathe in slowly", "Hold breath about 10 seconds", "Breathe in as fast as possible"], [0, 1, 2, 3], "Fast breaths are for dry powder inhalers."], ["A child has white patches in the mouth after using fluticasone. What does the nurse teach?", ["Rinse the mouth after each use", "Stop the inhaler", "Use it more often", "Swallow the rinse"], 0, "Rinsing prevents thrush."], ["Which drug should be swallowed whole because chewing numbs the throat?", ["Benzonatate", "Guaifenesin", "Loratadine", "Montelukast"], 0, "Chewing can cause choking."], ["A patient with hypertension asks about a cold medicine. Which ingredient should they avoid?", ["Pseudoephedrine", "Guaifenesin", "Saline spray", "Acetaminophen"], 0, "Decongestants raise BP."]]
      },
      'Pharmacology|Chapter 8': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%208%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%208%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%208%20Slides.pptx',
        slides: ["h8-01", "h8-02", "h8-03", "h8-04", "h8-05", "h8-06", "h8-07", "h8-08", "h8-09", "h8-10", "h8-11", "h8-12", "h8-13", "h8-14", "h8-15", "h8-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["When should lispro be given?", ["1 hour before meals", "When the meal is in front of the patient", "At bedtime", "Only when glucose is above 300"], 1, "Its onset is about 15 minutes."], ["When mixing regular and NPH insulin, which is drawn up first?", ["NPH", "Regular", "Either", "Neither; never mix them"], 1, "Clear before cloudy."], ["Which insulin can be given IV?", ["Glargine", "NPH", "Regular", "Detemir"], 2, "Regular insulin is used in IV drips."], ["A patient's glucose is 58 mg/dL and they are awake. What first?", ["15 g of fast carbohydrate", "Glucagon IM", "Insulin", "Call the provider and wait"], 0, "Rule of 15, then recheck."], ["A patient with an eGFR of 25 is scheduled for a contrast CT. Which drug should be held?", ["Glipizide", "Metformin", "Glargine", "Sitagliptin"], 1, "Hold metformin for eGFR under 30, AKI, or arterial contrast (lactic acidosis risk)."], ["Which side effect is common with SGLT2 inhibitors?", ["Genital yeast infections", "Weight gain", "Hyperkalemia", "Cough"], 0, "Glucose in the urine feeds yeast."], ["Which insulin has no peak?", ["Regular", "NPH", "Glargine", "Lispro"], 2, "Long-acting insulins give steady basal coverage."], ["NPH was given at 0700. When is hypoglycemia most likely?", ["0730", "1100 to 1900", "Next morning", "0800 only"], 1, "NPH peaks about 4–12 hours after injection."], ["Select all that apply. Which are signs of hypoglycemia?", ["Shakiness", "Sweating", "Confusion", "Fruity breath", "Fast heart rate"], [0, 1, 2, 4], "Fruity breath suggests DKA."], ["A patient is NPO for surgery. What is usually true about glargine?", ["It's always held", "It's often still given, sometimes at a lower dose per order", "Double the dose", "Give it IV"], 1, "Basal insulin is still needed."], ["Which insulin is used in an IV drip for DKA?", ["Glargine", "Regular", "NPH", "Detemir"], 1, "Regular insulin is the standard IV insulin for DKA drips."], ["A patient on glipizide skips lunch. What is the risk?", ["Hyperglycemia", "Hypoglycemia", "Diarrhea", "Hyperkalemia"], 1, "Sulfonylureas push insulin release regardless of food."]]
      },
      'Pharmacology|Chapter 9': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%209%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%209%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%209%20Slides.pptx',
        slides: ["h9-01", "h9-02", "h9-03", "h9-04", "h9-05", "h9-06", "h9-07", "h9-08", "h9-09", "h9-10", "h9-11", "h9-12", "h9-13", "h9-14", "h9-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["How should levothyroxine be taken?", ["With breakfast", "On an empty stomach in the morning", "At bedtime with milk", "With calcium"], 1, "Food and minerals reduce absorption."], ["A patient on methimazole has a sore throat and fever. What does it suggest?", ["A cold", "Agranulocytosis", "Hypothyroidism", "An expected side effect"], 1, "Report it; check a CBC."], ["Why are long-term steroids tapered?", ["To prevent adrenal crisis", "To save money", "To prevent diarrhea", "To lower blood glucose"], 0, "The adrenals need time to restart."], ["Which lab is most important with desmopressin?", ["Potassium", "Sodium", "Calcium", "Glucose"], 1, "Water retention can cause dangerous low sodium."], ["Which antithyroid drug is preferred in the first trimester?", ["Methimazole", "Propylthiouracil", "Radioactive iodine", "Levothyroxine"], 1, "PTU is preferred early in pregnancy."], ["Which side effect is expected with prednisone?", ["Low blood glucose", "High blood glucose", "Weight loss", "Low BP"], 1, "Steroids raise blood glucose."], ["Which condition is treated with tolvaptan?", ["Diabetes insipidus", "SIADH", "Addison disease", "Hypothyroidism"], 1, "It helps the kidneys get rid of free water."], ["A patient on levothyroxine has a fast heart rate, insomnia and weight loss. What does it suggest?", ["Dose too high", "Dose too low", "Expected effect", "Allergy"], 0, "Signs of hyperthyroidism mean too much drug."], ["Select all that apply. Which are side effects of long-term prednisone?", ["High blood glucose", "Infection risk", "Bone loss", "Low BP", "Mood changes"], [0, 1, 2, 4], "Steroids tend to raise BP."], ["Which supplement should be separated from levothyroxine by 4 hours?", ["Calcium", "Vitamin C", "Fish oil", "Melatonin"], 0, "Calcium blocks absorption."], ["A patient on desmopressin gains 2 kg overnight and has a headache. What does the nurse check?", ["Sodium", "Glucose", "Hemoglobin", "INR"], 0, "Water retention can cause low sodium."], ["When should a patient take daily prednisone?", ["In the morning with food", "At bedtime", "On an empty stomach at night", "Only when in pain"], 0, "It matches the body's natural rhythm and protects the stomach."]]
      },
      'Pharmacology|Chapter 10': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%2010%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%2010%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%2010%20Slides.pptx',
        slides: ["h10-01", "h10-02", "h10-03", "h10-04", "h10-05", "h10-06", "h10-07", "h10-08", "h10-09", "h10-10", "h10-11", "h10-12", "h10-13", "h10-14", "h10-15", "h10-16", "h10-17"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["When should pantoprazole be taken?", ["With dinner", "30–60 minutes before breakfast", "At bedtime", "With antacids"], 1, "PPIs work best before the first meal."], ["Why is misoprostol unsafe in pregnancy?", ["It causes miscarriage", "It raises glucose", "It causes jaundice", "It lowers BP"], 0, "It stimulates uterine contractions."], ["What is the goal of lactulose in hepatic encephalopathy?", ["One stool a week", "2–3 soft stools a day", "No stools", "Watery diarrhea all day"], 1, "Stools carry out ammonia."], ["Which side effect is a concern with long-term metoclopramide?", ["Tardive dyskinesia", "Hyperkalemia", "Cough", "Hair loss"], 0, "Report involuntary movements."], ["A patient on bismuth has black stools. What does the nurse tell them?", ["Go to the ER", "It's a harmless effect", "Stop all meds", "It means a bleed"], 1, "Bismuth causes harmless black stool, but check for other bleeding signs."], ["Which antiemetic can cause severe tissue injury if it leaks from an IV?", ["Ondansetron", "Promethazine", "Metoclopramide", "Famotidine"], 1, "It is a vesicant."], ["When is pancrelipase taken?", ["Once at bedtime", "With every meal and snack", "Only when in pain", "On an empty stomach"], 1, "It replaces digestive enzymes for food."], ["A patient on long-term omeprazole develops frequent watery diarrhea. What should the nurse consider?", ["C. difficile infection", "Expected effect", "Too much fiber", "Dehydration only"], 0, "PPIs raise C. diff risk."], ["Select all that apply. Which are risks of long-term PPI use?", ["Low magnesium", "Bone fractures", "B12 deficiency", "C. difficile", "Hyperglycemia"], [0, 1, 2, 3], "Glucose isn't a typical PPI concern."], ["Which antiemetic should be avoided in a patient with a long QT interval?", ["Ondansetron", "Ginger tea", "Sips of clear fluid", "Acupressure"], 0, "Ondansetron can prolong the QT."], ["Which instruction applies to psyllium?", ["Take with a full glass of water", "Take dry", "Take only at night", "Avoid fluids"], 0, "Without water it can cause blockage."], ["A patient with cirrhosis on lactulose has one hard stool a day and is confused. What does the nurse expect?", ["Increase lactulose", "Stop lactulose", "Give loperamide", "Restrict fluids"], 0, "The goal is 2–3 soft stools to lower ammonia."]]
      },
      'Pharmacology|Chapter 11': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%2011%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%2011%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%2011%20Slides.pptx',
        slides: ["h11-01", "h11-02", "h11-03", "h11-04", "h11-05", "h11-06", "h11-07", "h11-08", "h11-09", "h11-10", "h11-11", "h11-12", "h11-13", "h11-14"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["When should a culture be collected?", ["After 3 doses", "Before the first antibiotic dose", "Only if fever continues", "At discharge"], 1, "Antibiotics before cultures can hide the organism."], ["Which antibiotic class can cause tendon rupture?", ["Penicillins", "Fluoroquinolones", "Macrolides", "Cephalosporins"], 1, "Risk is higher in older adults and with steroids."], ["What should the patient avoid while on metronidazole?", ["Dairy", "Alcohol", "Sunlight", "Leafy greens"], 1, "Alcohol causes a severe disulfiram-like reaction."], ["A patient on gentamicin reports ringing in the ears. What does it suggest?", ["Ototoxicity", "An allergy", "A normal effect", "Dehydration only"], 0, "Report it; check levels."], ["Flushing of the face and neck occurs during a fast vancomycin infusion. What does the nurse do?", ["Stop it forever", "Slow the infusion", "Give epinephrine", "Speed it up"], 1, "It's an infusion-rate reaction, not an allergy."], ["Which TB drug turns urine orange-red?", ["Isoniazid", "Rifampin", "Ethambutol", "Pyrazinamide"], 1, "Harmless but stains contact lenses."], ["Why is vitamin B6 given with isoniazid?", ["To prevent peripheral neuropathy", "To prevent anemia", "To increase appetite", "To reduce nausea"], 0, "Isoniazid depletes B6."], ["Select all that apply. Which require monitoring of kidney function?", ["Gentamicin", "Vancomycin", "Amphotericin B", "Amoxicillin", "Acyclovir"], [0, 1, 2, 4], "Amoxicillin is less nephrotoxic."], ["A patient on ciprofloxacin reports sudden heel pain. What does the nurse do?", ["Encourage running", "Hold the drug and report it", "Apply heat", "Give a double dose"], 1, "It could be a tendon injury."], ["Which antibiotic should be avoided in a 6-year-old because it stains teeth?", ["Amoxicillin", "Doxycycline", "Cephalexin", "Azithromycin"], 1, "Tetracyclines stain developing teeth."], ["A patient on isoniazid reports numbness in the feet. Which vitamin helps prevent this?", ["Vitamin B6", "Vitamin C", "Vitamin K", "Vitamin D"], 0, "Pyridoxine prevents neuropathy."], ["Which drug interaction is a concern with linezolid?", ["SSRIs (serotonin syndrome)", "Acetaminophen", "Insulin", "Vitamin D"], 0, "Linezolid has MAOI activity."]]
      },
      'Pharmacology|Chapter 12': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%2012%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%2012%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%2012%20Slides.pptx',
        slides: ["h12-01", "h12-02", "h12-03", "h12-04", "h12-05", "h12-06", "h12-07", "h12-08", "h12-09", "h12-10", "h12-11", "h12-12", "h12-13", "h12-14", "h12-15", "h12-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is the therapeutic range for phenytoin?", ["0.5–2 mcg/mL", "10–20 mcg/mL", "50–100 mcg/mL", "2–3 mcg/mL"], 1, "Narrow therapeutic index."], ["Which teaching is important for phenytoin?", ["Good oral hygiene", "Avoid sunlight only", "Eat more protein", "Take with grapefruit"], 0, "Gum overgrowth is common."], ["Which IV fluid is used with phenytoin?", ["D5W", "Normal saline", "Lactated Ringer's with dextrose", "Any fluid"], 1, "It precipitates in dextrose."], ["Which drug is first-line for status epilepticus?", ["Lorazepam IV", "Levetiracetam by mouth", "Valproate by mouth", "Carbamazepine"], 0, "Benzodiazepines stop ongoing seizures fastest."], ["Which antiseizure drug should be avoided in pregnancy because of birth defects?", ["Levetiracetam", "Valproate", "Lorazepam", "Gabapentin"], 1, "High risk of neural tube defects."], ["A patient on carbidopa-levodopa eats a high-protein meal. What may happen?", ["Better absorption", "Reduced drug effect", "Hypoglycemia", "Diarrhea"], 1, "Protein competes with levodopa for absorption."], ["When should pyridostigmine be given?", ["At bedtime", "30–60 minutes before meals", "After meals", "Only when weak"], 1, "Peak strength for chewing and swallowing."], ["A patient on phenytoin has a level of 28 mcg/mL. Which finding is expected?", ["Nystagmus and unsteady gait", "Bradycardia only", "Hyperglycemia", "Hair loss"], 0, "These are signs of toxicity."], ["Select all that apply. Which teaching applies to lamotrigine?", ["Report any rash", "Doses are increased slowly", "Don't stop suddenly", "Take with grapefruit", "Use effective birth control as discussed with the provider"], [0, 1, 2, 4], "Grapefruit isn't the concern."], ["A patient taking pramipexole starts gambling heavily. What does the nurse do?", ["Report it as a drug effect", "Ignore it", "Increase the dose", "Advise more sleep"], 0, "Impulse-control problems are a known effect."], ["Which action is most important for a patient with Parkinson's in the hospital?", ["Give meds on time", "Give meds with a high-protein meal", "Skip doses at night", "Crush ER tablets"], 0, "Late doses cause freezing and falls."], ["A patient with myasthenia gravis has worsening weakness and trouble breathing. What is the priority?", ["Protect the airway", "Give more pyridostigmine", "Encourage rest only", "Check glucose"], 0, "Both crises can cause respiratory failure."]]
      },
      'Pharmacology|Chapter 13': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%2013%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%2013%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%2013%20Slides.pptx',
        slides: ["h13-01", "h13-02", "h13-03", "h13-04", "h13-05", "h13-06", "h13-07", "h13-08", "h13-09", "h13-10", "h13-11", "h13-12", "h13-13", "h13-14", "h13-15", "h13-16", "h13-17", "h13-18"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["How long do SSRIs usually take to improve mood?", ["1 day", "2–6 weeks", "6 months", "1 hour"], 1, "Watch for suicide risk early on."], ["A patient on phenelzine should avoid which food?", ["Aged cheese", "Fresh chicken", "Apples", "Rice"], 0, "Tyramine can trigger hypertensive crisis."], ["Which finding suggests lithium toxicity?", ["Fine hand tremor only", "Vomiting, diarrhea and a coarse tremor", "Weight gain", "Dry mouth"], 1, "A coarse tremor and GI symptoms point to toxicity."], ["A patient on haloperidol has a high fever and stiff muscles. What does it suggest?", ["Serotonin syndrome", "Neuroleptic malignant syndrome", "Tardive dyskinesia", "Expected effect"], 1, "NMS is an emergency; stop the drug."], ["Which lab is critical with clozapine?", ["Absolute neutrophil count", "Potassium", "INR", "TSH"], 0, "Agranulocytosis is a deadly risk."], ["Which drug reverses benzodiazepine overdose?", ["Naloxone", "Flumazenil", "Atropine", "Glucagon"], 1, "Use with caution in long-term users (seizures)."], ["When should ADHD stimulants be given?", ["In the morning", "At bedtime", "Only on weekends", "With a high-fat dinner"], 0, "To prevent insomnia."], ["Select all that apply. Which are signs of serotonin syndrome?", ["Agitation", "Fever", "Muscle twitching (clonus)", "Bradycardia", "Sweating"], [0, 1, 2, 4], "Tachycardia, not bradycardia, is typical."], ["A patient on lithium plans to start an intense summer running program. What does the nurse teach?", ["Keep fluids and salt steady", "Cut salt", "Stop lithium", "Drink less water"], 0, "Sweating and dehydration raise lithium levels."], ["A patient on haloperidol has a sudden neck spasm and upward eye deviation. Which drug helps?", ["Benztropine or diphenhydramine", "Naloxone", "Flumazenil", "Insulin"], 0, "This is acute dystonia."], ["Which drug is not suitable for a sudden panic attack because it takes weeks to work?", ["Buspirone", "Lorazepam", "Alprazolam", "Diazepam"], 0, "Buspirone takes 2–4 weeks."], ["A teen started sertraline 2 weeks ago and seems more energetic but talks about death. What does the nurse do?", ["Assess for suicide risk now", "Praise the energy", "Stop the drug", "Wait for the next visit"], 0, "Risk can rise early in treatment."]]
      },
      'Pharmacology|Chapter 14': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%2014%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%2014%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%2014%20Slides.pptx',
        slides: ["h14-01", "h14-02", "h14-03", "h14-04", "h14-05", "h14-06", "h14-07", "h14-08", "h14-09", "h14-10", "h14-11", "h14-12", "h14-13", "h14-14", "h14-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which fluid should be avoided in a patient with increased ICP?", ["0.9% sodium chloride", "0.45% sodium chloride", "3% sodium chloride", "Lactated Ringer's"], 1, "Hypotonic fluid can worsen brain swelling."], ["How is IV potassium given?", ["IV push", "Diluted on a pump", "IM", "Subcut"], 1, "Never IV push."], ["What should the nurse check before giving IV potassium?", ["Urine output", "Hemoglobin A1c", "Pupils", "Bowel sounds"], 0, "Kidneys must be working to clear potassium."], ["What does calcium gluconate do in severe hyperkalemia?", ["Lowers potassium", "Protects the heart", "Removes potassium in urine", "Treats acidosis"], 1, "It stabilizes the heart muscle."], ["What is the antidote for magnesium toxicity?", ["Protamine", "Calcium gluconate", "Vitamin K", "Naloxone"], 1, "Calcium reverses magnesium effects."], ["A patient on phenazopyridine has orange urine. What does the nurse say?", ["It's expected", "Go to the ER", "Stop drinking water", "It's a bleed"], 0, "Harmless color change."], ["When are phosphate binders taken?", ["At bedtime", "With meals", "On an empty stomach", "Once a week"], 1, "They bind phosphate in food."], ["Which IV fluid is used for burns and surgery?", ["Lactated Ringer's", "0.45% sodium chloride", "3% sodium chloride", "D10W"], 0, "It's isotonic and replaces losses."], ["Select all that apply. Which treat severe hyperkalemia?", ["Calcium gluconate", "Regular insulin with dextrose", "Albuterol", "Potassium chloride", "Potassium binders"], [0, 1, 2, 4], "Potassium chloride would make it worse."], ["A patient on magnesium sulfate has absent knee-jerk reflexes and RR 10. What first?", ["Stop the infusion", "Increase the rate", "Give potassium", "Recheck in 4 hours"], 0, "These are signs of toxicity."], ["Who should not handle crushed finasteride tablets?", ["A pregnant person", "An older man", "A child over 12", "A nurse with gloves"], 0, "It can harm a male fetus."], ["A patient with kidney failure on epoetin has a hemoglobin of 13.5 g/dL and new high BP. What does the nurse do?", ["Report it; the dose may need lowering", "Give an extra dose", "Expect it and ignore", "Give iron IV"], 0, "Too high a hemoglobin raises clot and BP risks."]]
      },
      'Pharmacology|Chapter 15': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%2015%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%2015%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%2015%20Slides.pptx',
        slides: ["h15-01", "h15-02", "h15-03", "h15-04", "h15-05", "h15-06", "h15-07", "h15-08", "h15-09", "h15-10", "h15-11", "h15-12", "h15-13", "h15-14", "h15-15", "h15-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A patient on chemotherapy has a temperature of 38.3°C (101°F). What does the nurse do?", ["Recheck in 4 hours", "Treat it as an emergency", "Give acetaminophen and wait", "Encourage fluids only"], 1, "Neutropenic fever needs urgent cultures and antibiotics."], ["Which chemo drug is fatal if given intrathecally?", ["Cisplatin", "Vincristine", "Cyclophosphamide", "Doxorubicin"], 1, "Vincristine is IV only."], ["How often is low-dose methotrexate usually taken for rheumatoid arthritis?", ["Daily", "Weekly", "Monthly", "Twice daily"], 1, "Daily dosing errors are dangerous."], ["What must be done before starting a TNF inhibitor?", ["TB screening", "Colonoscopy", "Eye exam", "Hearing test"], 0, "TNF inhibitors can reactivate TB."], ["Which side effect is common with pegfilgrastim?", ["Bone pain", "Hair growth", "Hypoglycemia", "Cough"], 0, "The bone marrow is working hard."], ["Which drug rescues cells after high-dose methotrexate?", ["Leucovorin", "Vitamin K", "Naloxone", "Protamine"], 0, "Leucovorin rescue protects normal cells."], ["How should liquid iron be taken?", ["With milk", "Through a straw", "With antacids", "Swished and spit out"], 1, "It stains teeth."], ["Select all that apply. Which are neutropenic precautions?", ["Hand hygiene", "Avoid people who are sick", "Report fever right away", "Fresh flowers in the room", "Avoid rectal temperatures"], [0, 1, 2, 4], "Fresh flowers can carry organisms."], ["A vincristine IV site becomes swollen and painful during the infusion. What first?", ["Stop the infusion", "Flush harder", "Apply a tight bandage", "Speed up the drip"], 0, "Then follow the extravasation protocol."], ["A patient on tacrolimus should avoid which drink?", ["Grapefruit juice", "Water", "Apple juice", "Milk"], 0, "Grapefruit raises drug levels."], ["Which lab abnormalities point to tumor lysis syndrome?", ["High potassium, phosphate and uric acid with low calcium", "Low potassium and high calcium", "High glucose only", "Low uric acid"], 0, "Dying cells release their contents."], ["Which vaccine should not be given to a patient on high-dose immunosuppressants?", ["MMR", "Inactivated flu shot", "Tetanus", "Hepatitis B"], 0, "MMR is a live vaccine."]]
      },
      'Pharmacology|Chapter 16': {
        notebook: true,
        pdf: '../../files/pharmacology/notes/STAT-RN%20Pharm%20Chapter%2016%20Notes.pdf',
        sprite: '../../files/pharmacology/slide-images/STAT-RN%20Pharm%20Chapter%2016%20Sprite.jpg',
        pptx: '../../files/pharmacology/slides/STAT-RN%20Pharm%20Chapter%2016%20Slides.pptx',
        slides: ["h16-01", "h16-02", "h16-03", "h16-04", "h16-05", "h16-06", "h16-07", "h16-08", "h16-09", "h16-10", "h16-11", "h16-12", "h16-13", "h16-14", "h16-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A patient on oxytocin has 6 contractions in 10 minutes. What does the nurse do first?", ["Increase the rate", "Stop the oxytocin", "Give terbutaline only", "Call the family"], 1, "Stop oxytocin for tachysystole, then reposition and assess the fetus."], ["Which finding suggests magnesium toxicity?", ["Hyperactive reflexes", "Absent deep tendon reflexes", "RR 20", "Urine output 60 mL/hr"], 1, "Loss of reflexes comes before respiratory depression."], ["Which drug should be avoided in postpartum hemorrhage for a patient with asthma?", ["Oxytocin", "Carboprost", "Methylergonovine", "Misoprostol"], 1, "Carboprost can trigger bronchospasm."], ["Which drug should be avoided in postpartum hemorrhage for a patient with high BP?", ["Oxytocin", "Carboprost", "Methylergonovine", "Misoprostol"], 2, "Methylergonovine raises BP."], ["Where is vitamin K given to a newborn?", ["Deltoid", "Vastus lateralis", "Dorsogluteal", "Ventrogluteal"], 1, "The largest, safest infant muscle."], ["What does ACHES stand for?", ["Warning signs with birth control pills", "Signs of labor", "Newborn reflexes", "Signs of preeclampsia"], 0, "They signal possible clots or stroke."], ["Why is betamethasone given in preterm labor?", ["To stop contractions", "To mature the baby's lungs", "To prevent seizures", "To lower BP"], 1, "It speeds surfactant production."], ["Select all that apply. What does the nurse monitor every hour on magnesium sulfate?", ["Deep tendon reflexes", "Respiratory rate", "Urine output", "Level of consciousness", "Hair growth"], [0, 1, 2, 3], "Hair growth isn't relevant."], ["A patient at 30 weeks in preterm labor gets betamethasone. When is the second dose due?", ["24 hours after the first", "1 week later", "Right away", "At delivery"], 0, "Two doses 24 hours apart."], ["A woman on combined birth control pills reports sudden calf pain and swelling. What does the nurse suspect?", ["Deep vein thrombosis", "Muscle strain", "Normal side effect", "Dehydration"], 0, "Estrogen raises clot risk; this is the S in ACHES."], ["An Rh-negative mother delivers an Rh-positive baby. When is Rh immune globulin given?", ["Within 72 hours", "After 2 weeks", "Only if the baby is jaundiced", "At the next pregnancy"], 0, "It prevents antibody formation."], ["A man takes tadalafil and has chest pain. Which drug must he avoid?", ["Nitroglycerin", "Aspirin", "Oxygen", "Morphine"], 0, "The combination can drop BP severely."]]
      }
    };
    const courses = Object.keys(CHAPTERS);
    let sCourse = null, sNum = null;
    try { sCourse = window.localStorage.getItem('statrn-course'); sNum = window.localStorage.getItem('statrn-chapter'); } catch (e) {}
    const course = 'Pharmacology';
    const flat = [];
    CHAPTERS[course].forEach((p) => p.chapters.forEach((x) => flat.push({ num: x.num, title: x.title, id: x.id, part: p.title.split(' · ').pop() })));
    let idx = st.idx;
    if (idx === undefined) { idx = flat.findIndex((x) => x.num === sNum); if (idx < 0) idx = 0; }
    const cur = flat[idx];
    const key = course + '|' + cur.num;
    const KEY = cur.id || cur.num;
    const FNAME = 'Pharm ' + cur.num;
    const note = NOTES[key];
    const abs = (u) => { if (!u) return ''; try { return new URL(u, window.location.href).href; } catch (e) { return u; } };
    const WS = {"Pharm Ch. 1": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%201%20Worksheet.pdf", "Pharm Ch. 2": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%202%20Worksheet.pdf", "Pharm Ch. 3": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%203%20Worksheet.pdf", "Pharm Ch. 4": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%204%20Worksheet.pdf", "Pharm Ch. 5": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%205%20Worksheet.pdf", "Pharm Ch. 6": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%206%20Worksheet.pdf", "Pharm Ch. 7": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%207%20Worksheet.pdf", "Pharm Ch. 8": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%208%20Worksheet.pdf", "Pharm Ch. 9": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%209%20Worksheet.pdf", "Pharm Ch. 10": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%2010%20Worksheet.pdf", "Pharm Ch. 11": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%2011%20Worksheet.pdf", "Pharm Ch. 12": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%2012%20Worksheet.pdf", "Pharm Ch. 13": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%2013%20Worksheet.pdf", "Pharm Ch. 14": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%2014%20Worksheet.pdf", "Pharm Ch. 15": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%2015%20Worksheet.pdf", "Pharm Ch. 16": "../../files/pharmacology/worksheets/STAT-RN%20Pharm%20Chapter%2016%20Worksheet.pdf"};
    const saveFile = (url, filename) => async (e) => {
      if (e && e.preventDefault) e.preventDefault();
      if (!url) return;
      this.setState({ dlMsg: 'Getting ' + filename + '…' });
      let dl = null;
      dl = null;
      if (!dl) { this.setState({ dlMsg: '' }); window.open(url, '_blank', 'noopener'); return; }
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('fetch');
        const blob = await res.blob();
        await dl.save({ filename, data: blob });
        this.setState({ dlMsg: 'Saved ' + filename });
      } catch (err) {
        if (err && err.code === 'declined') { this.setState({ dlMsg: '' }); return; }
        this.setState({ dlMsg: '' });
        window.open(url, '_blank', 'noopener');
      }
    };
    const SECS = {"Pharm Ch. 1": ["Pharmacokinetics: what the body does to the drug", "Pharmacodynamics: what the drug does to the body", "Safe medication administration", "Adverse effects and allergies", "Lifespan and special populations", "★ Top 5 review"], "Pharm Ch. 2": ["The two sides of the autonomic system", "Adrenergic agonists (sympathomimetics)", "Adrenergic blockers", "Cholinergic drugs", "Anticholinergic drugs", "★ Top 5 review"], "Pharm Ch. 3": ["Opioid analgesics", "Opioid reversal", "Nonopioid pain relievers", "Patient-controlled analgesia (PCA)", "Anesthesia", "★ Top 5 review"], "Pharm Ch. 4": ["ACE inhibitors and ARBs", "Beta blockers (\"-olol\")", "Calcium channel blockers", "Diuretics", "Digoxin and heart failure drugs", "★ Top 5 review"], "Pharm Ch. 5": ["Nitrates for angina", "Antiarrhythmics", "Statins and other lipid drugs", "★ Top 5 review"], "Pharm Ch. 6": ["Heparin and low-molecular-weight heparin", "Warfarin", "Direct oral anticoagulants (DOACs)", "Antiplatelets", "Thrombolytics", "Bleeding precautions", "★ Top 5 review"], "Pharm Ch. 7": ["Bronchodilators", "Anti-inflammatory drugs", "Inhaler technique", "Cough, cold and allergy drugs", "★ Top 5 review"], "Pharm Ch. 8": ["Insulin types", "Giving insulin safely", "Oral and injectable non-insulin drugs", "Hypoglycemia", "★ Top 5 review"], "Pharm Ch. 9": ["Thyroid drugs", "Corticosteroids", "Pituitary and fluid-balance drugs", "★ Top 5 review"], "Pharm Ch. 10": ["Ulcer and reflux drugs", "Antiemetics", "Constipation and diarrhea", "Liver and bowel disease drugs", "★ Top 5 review"], "Pharm Ch. 11": ["Antibiotic basics", "Major antibiotic classes", "Antifungals and antivirals", "Tuberculosis drugs", "★ Top 5 review"], "Pharm Ch. 12": ["Antiseizure drugs", "Parkinson's disease drugs", "Alzheimer's and myasthenia gravis drugs", "Muscle relaxants and spasticity", "★ Top 5 review"], "Pharm Ch. 13": ["Antidepressants", "Antianxiety and sleep drugs", "Antipsychotics", "Mood stabilizers", "ADHD drugs", "★ Top 5 review"], "Pharm Ch. 14": ["IV fluids", "Potassium", "Other electrolytes", "Urinary and kidney drugs", "★ Top 5 review"], "Pharm Ch. 15": ["Chemotherapy safety", "Common chemotherapy side effects", "Immunosuppressants and biologics", "Vaccines and blood-forming drugs", "★ Top 5 review"], "Pharm Ch. 16": ["Labor and delivery drugs", "Newborn medications", "Contraception and hormone therapy", "Men's health and fertility", "★ Top 5 review"]};
    const secNames = note && note.notebook ? (SECS[KEY] || []) : [];
    const sec = Math.min(st.sec || 0, Math.max(secNames.length - 1, 0));
    const toTop = () => { setTimeout(() => { try { if (this._notesTop) this._notesTop.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 30); };
    const toQuiz = () => { setTimeout(() => { try { const q = document.getElementById('quiz'); if (q) q.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 30); };
    const goSec = (k) => { try { window.speechSynthesis.cancel(); } catch (e) {} this.setState({ sec: k, speaking: false, termOpen: null, speakMsg: '' }); toTop(); };
    const pill = 'min-height: 40px; padding: 8px 14px; border-radius: 999px; font: inherit; font-size: 14px; line-height: 1.3; text-align: left; cursor: pointer; ';
    const chip = 'min-height: 40px; padding: 6px 12px; border-radius: 999px; font: inherit; font-size: 14px; cursor: pointer; ';
    const secBtn = 'min-height: 48px; padding: 0 20px; border-radius: 8px; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; ';
    const secVals = {};
    for (let k = 0; k < 20; k++) secVals['sec' + k] = secNames.length ? sec === k : true;
    const FLASH = {"Pharm Ch. 1": [["Absorption", "What happens: Drug moves from the site into the blood · Nursing link: IV = 100% and fastest; oral is slowest; food, pH and blood flow change absorption", 0], ["Distribution", "What happens: Blood carries the drug to tissues · Nursing link: Drugs bound to albumin can't act; low albumin means more free drug and more toxicity", 0], ["Metabolism", "What happens: Mostly the liver (CYP450 enzymes) turns the drug into a form the body can clear · Nursing link: First-pass effect: oral drugs lose some dose in the liver before reaching the body", 0], ["Excretion", "What happens: Mostly the kidneys · Nursing link: Check creatinine and GFR; poor kidneys mean the drug builds up", 0], ["Half-life", "time for the blood level to fall by half. It takes about 4–5 half-lives to reach steady state, and about the same to clear the drug.", 0], ["Loading dose", "a big first dose to reach a therapeutic level fast (digoxin, amiodarone, phenytoin).", 0], ["Agonist", "binds a receptor and turns it on (morphine at opioid receptors).", 1], ["Antagonist", "binds a receptor and blocks it (naloxone blocks opioid receptors).", 1], ["Therapeutic index", "the gap between a helpful dose and a toxic dose.", 1], ["Peak", "highest level (drawn after the dose); trough = lowest level (drawn right before the next dose).", 1], ["Tolerance", "needing more drug for the same effect. Dependence: withdrawal if stopped.", 1], ["Rights of medication administration", "right patient, drug, dose, route, time, documentation, plus right reason and right response.", 2], ["High-alert medications", "insulin, heparin, opioids, potassium chloride (concentrated), chemotherapy. Many need an independent double-check.", 2], ["Side effect", "What it is: Expected, usually mild · Example: Drowsiness with diphenhydramine", 3], ["Adverse effect", "What it is: Harmful and unintended · Example: Bleeding with warfarin", 3], ["Allergic reaction", "What it is: Immune response · Example: Rash, hives; anaphylaxis is life-threatening", 3], ["Toxicity", "What it is: Too much drug · Example: Digoxin toxicity", 3], ["Idiosyncratic", "What it is: Odd, unexpected response · Example: Excitement instead of sedation", 3], ["Children", "dose by weight (mg/kg); immature liver and kidneys.", 4], ["Older adults", "less kidney and liver function, more fat, less water, many drugs (polypharmacy). Watch the Beers Criteria drugs (strong anticholinergics, long-acting benzodiazepines).", 4], ["Pregnancy", "many drugs cross the placenta. Avoid warfarin, ACE inhibitors, ARBs, statins, isotretinoin, tetracyclines, valproate.", 4], ["Breastfeeding", "many drugs pass into milk; check each one.", 4]], "Pharm Ch. 2": [["Airways", "Sympathetic (\"fight or flight\"): Dilate · Parasympathetic (\"rest and digest\"): Constrict", 0], ["Pupils", "Sympathetic (\"fight or flight\"): Dilate · Parasympathetic (\"rest and digest\"): Constrict", 0], ["GI and bladder", "Sympathetic (\"fight or flight\"): Slow down; urine retention · Parasympathetic (\"rest and digest\"): Speed up; urination", 0], ["Main chemical", "Sympathetic (\"fight or flight\"): Norepinephrine, epinephrine · Parasympathetic (\"rest and digest\"): Acetylcholine", 0], ["Alpha-1", "constricts blood vessels (raises BP).", 0], ["Beta-1", "heart (one heart): raises HR and contractility.", 0], ["Beta-2", "lungs (two lungs): dilates the airways.", 0], ["Epinephrine", "Main use: Anaphylaxis, cardiac arrest · Watch for: Tachycardia, hypertension, dysrhythmias", 1], ["Norepinephrine", "Main use: Shock (raises BP) · Watch for: Extravasation causes tissue death; use a central line when you can", 1], ["Dopamine", "Main use: Shock, low cardiac output · Watch for: Dysrhythmias, extravasation", 1], ["Dobutamine", "Main use: Heart failure (beta-1, boosts contractility) · Watch for: Tachycardia", 1], ["Albuterol", "Main use: Asthma (beta-2) · Watch for: Tremor, tachycardia", 1], ["Phenylephrine", "Main use: Low BP (alpha-1), nasal congestion · Watch for: Reflex bradycardia", 1], ["Beta blockers", "see Chapter 4. Nonselective ones (propranolol) can constrict the airways.", 2], ["Bethanechol", "treats urinary retention (makes the bladder contract).", 3], ["Cholinesterase inhibitors", "neostigmine, pyridostigmine (myasthenia gravis); donepezil (Alzheimer's).", 3], ["Atropine", "raises HR in symptomatic bradycardia; dries secretions before surgery.", 4], ["Oxybutynin", "overactive bladder. Ipratropium: COPD. Scopolamine: motion sickness. Benztropine: drug-induced Parkinson symptoms.", 4]], "Pharm Ch. 3": [["Morphine", "Standard opioid; can release histamine (itching)", 0], ["Hydromorphone", "Much stronger than morphine per mg; dosing errors are common", 0], ["Fentanyl", "Very potent; patch takes 12–24 hours to work; not for opioid-naive patients", 0], ["Oxycodone, hydrocodone", "Oral; often combined with acetaminophen", 0], ["Methadone", "Long half-life; can prolong the QT interval", 0], ["Tramadol", "Weaker; can lower the seizure threshold and cause serotonin syndrome", 0], ["Acetaminophen", "No anti-inflammatory effect. Max 4 g/day for most adults (often 3 g for older adults or liver disease). Overdose = liver failure; antidote is acetylcysteine", 2], ["NSAIDs (ibuprofen, naproxen, ketorolac)", "Treat pain, fever and inflammation. Risks: GI bleeding, kidney injury, raised BP, heart risk", 2], ["Aspirin", "Antiplatelet; Reye syndrome risk in children with viral illness; tinnitus in toxicity", 2], ["Celecoxib", "COX-2 selective: less GI bleeding, but heart risk remains", 2], ["Local anesthetics", "block nerve signals. Toxicity: numb lips, ringing ears, seizures, dysrhythmias.", 4], ["General anesthesia", "watch airway, breathing and BP after surgery.", 4], ["Propofol", "white milky emulsion; supports bacterial growth, so change tubing per policy; watch triglycerides and BP.", 4]], "Pharm Ch. 4": [["Examples", "ACE inhibitors (\"-pril\"): Lisinopril, enalapril, captopril · ARBs (\"-sartan\"): Losartan, valsartan", 0], ["Action", "ACE inhibitors (\"-pril\"): Block the change to angiotensin II · ARBs (\"-sartan\"): Block angiotensin II receptors", 0], ["Key side effects", "ACE inhibitors (\"-pril\"): Dry cough, angioedema, high potassium, first-dose hypotension · ARBs (\"-sartan\"): High potassium, dizziness; much less cough", 0], ["Dihydropyridines (\"-dipine\")", "Examples: Amlodipine, nifedipine · Notes: Relax blood vessels; ankle edema, headache, flushing, reflex tachycardia", 2], ["Non-dihydropyridines", "Examples: Diltiazem, verapamil · Notes: Slow the HR too; bradycardia, constipation (verapamil)", 2], ["Loop", "Examples: Furosemide, bumetanide · Potassium: Lowers · Key points: Strongest; fast fluid removal; ototoxicity with fast IV push", 3], ["Thiazide", "Examples: Hydrochlorothiazide, chlorthalidone · Potassium: Lowers · Key points: First-line for hypertension; raises glucose, uric acid and calcium", 3], ["Potassium-sparing", "Examples: Spironolactone, triamterene · Potassium: Raises · Key points: Avoid potassium supplements; spironolactone can cause gynecomastia", 3], ["Digoxin", "strengthens contractions and slows the HR. Therapeutic level about 0.5–2 ng/mL (lower targets are used in heart failure).", 4], ["Toxicity", "nausea, vomiting, poor appetite, vision changes (yellow-green halos), dysrhythmias. Risk rises with low potassium. Antidote: digoxin immune Fab.", 4], ["Lisinopril", "ACE inhibitor; can cause dry cough, angioedema and high potassium", 0], ["Losartan", "ARB; lowers BP without the ACE inhibitor cough", 0], ["Metoprolol", "Cardioselective beta blocker; hold for HR under 60", 1], ["Amlodipine", "Calcium channel blocker; ankle edema is common", 2], ["Furosemide", "Loop diuretic; lowers potassium; fast IV push can harm hearing", 3], ["Spironolactone", "Potassium-sparing diuretic; can raise potassium", 3], ["Digoxin immune Fab", "Antidote for digoxin toxicity", 4]], "Pharm Ch. 5": [["Amiodarone", "Use: Atrial and ventricular dysrhythmias · Watch for: Lung toxicity, thyroid problems, liver injury, blue-gray skin, sun sensitivity, bradycardia", 1], ["Adenosine", "Use: Stable SVT · Watch for: Very short half-life; give as a rapid IV push followed by a fast flush; brief pause (asystole) is expected", 1], ["Diltiazem, verapamil", "Use: Rate control in atrial fibrillation · Watch for: Bradycardia, hypotension", 1], ["Beta blockers", "Use: Rate control · Watch for: Bradycardia", 1], ["Lidocaine", "Use: Ventricular dysrhythmias · Watch for: Confusion, seizures at high levels", 1], ["Digoxin", "Use: Rate control in A-fib with HF · Watch for: Toxicity (see Chapter 4)", 1], ["Ezetimibe", "Action: Blocks cholesterol absorption in the gut · Watch for: Usually well tolerated", 2], ["Niacin", "Action: Raises HDL · Watch for: Flushing (aspirin before helps), liver injury, raised glucose", 2], ["Fibrates (fenofibrate, gemfibrozil)", "Action: Lower triglycerides · Watch for: Raise myopathy risk with statins", 2], ["PCSK9 inhibitors (evolocumab)", "Action: Big LDL drop; injection · Watch for: Injection-site reactions", 2], ["Nitroglycerin", "Opens veins and coronary arteries; headache and low BP are common", 0], ["Nitrate-free period", "10–12 hours a day without a patch so the drug keeps working", 0], ["Atorvastatin", "Statin that lowers LDL; report muscle pain or dark urine", 2], ["Rhabdomyolysis", "Muscle breakdown that turns urine dark and can injure the kidneys", 2]], "Pharm Ch. 6": [["Route", "Heparin (unfractionated): IV or subcut · Enoxaparin (LMWH): Subcut", 0], ["Monitoring", "Heparin (unfractionated): aPTT (or anti-Xa) · Enoxaparin (LMWH): Usually none; platelets; anti-Xa in some patients", 0], ["Reversal", "Heparin (unfractionated): Protamine sulfate · Enoxaparin (LMWH): Protamine (partial)", 0], ["Apixaban, rivaroxaban", "Type: Factor Xa inhibitors · Reversal: per protocol, usually 4-factor PCC (andexanet alfa left the US market in 2025)", 2], ["Dabigatran", "Type: Direct thrombin inhibitor · Reversal: Idarucizumab", 2], ["Heparin", "Fast-acting anticoagulant monitored with the aPTT", 0], ["Protamine sulfate", "Reverses heparin", 0], ["Warfarin", "Oral anticoagulant that blocks vitamin K clotting factors; monitored with the INR", 1], ["Vitamin K", "Reverses warfarin", 1], ["Apixaban", "Factor Xa inhibitor; no routine INR checks", 2], ["Idarucizumab", "Reverses dabigatran", 2], ["Clopidogrel", "Antiplatelet used after stents and strokes", 3], ["Alteplase", "Thrombolytic that dissolves clots in stroke, MI and PE", 4]], "Pharm Ch. 7": [["Albuterol", "Type: Short-acting beta-2 agonist (SABA) · Notes: ⭐ Rescue inhaler; tremor, fast HR", 0], ["Salmeterol, formoterol", "Type: Long-acting beta-2 agonist (LABA) · Notes: Maintenance; never alone in asthma (pair with an inhaled steroid)", 0], ["Ipratropium", "Type: Short-acting anticholinergic · Notes: Dry mouth; COPD", 0], ["Tiotropium", "Type: Long-acting anticholinergic (LAMA) · Notes: Once daily for COPD; don't swallow the capsule", 0], ["Theophylline", "Type: Methylxanthine · Notes: Narrow index: level about 10–20 mcg/mL (often 5–15 targeted); toxicity = nausea, tachycardia, seizures; limit caffeine", 0], ["Inhaled corticosteroids", "prevent attacks; not for rescue. Rinse mouth after use to prevent thrush.", 1], ["Oral steroids", "for flares; raise blood glucose.", 1], ["Leukotriene modifiers", "daily prevention, taken in the evening. Watch for mood changes or suicidal thoughts.", 1], ["Biologics", "injections for severe asthma; watch for allergic reactions.", 1], ["Metered-dose inhaler (MDI)", "shake, breathe out, seal lips, press as you breathe in slowly and deeply, hold 10 seconds. Wait about 1 minute between puffs.", 2], ["Dry powder inhaler (DPI)", "don't shake; breathe in fast and hard; don't breathe out into the device.", 2], ["Antihistamines", "first-generation (diphenhydramine) cause sedation and anticholinergic effects; second-generation (loratadine, cetirizine) less so.", 3], ["Decongestants", "raise BP and HR; caution in hypertension.", 3], ["Guaifenesin", "thins mucus; drink plenty of fluids.", 3], ["Dextromethorphan", "cough suppressant; serotonin syndrome risk with SSRIs.", 3], ["Benzonatate", "swallow whole; chewing numbs the mouth and throat (choking risk); keep away from children.", 3], ["Acetylcysteine", "thins mucus (inhaled); also the antidote for acetaminophen overdose.", 3]], "Pharm Ch. 8": [["Rapid-acting", "Examples: Lispro, aspart, glulisine · Onset: 15 min · Peak: 1–2 hr · Duration: 3–5 hr", 0], ["Short-acting (regular)", "Examples: Regular insulin · Onset: 30–60 min · Peak: 2–4 hr · Duration: 5–8 hr", 0], ["Intermediate", "Examples: NPH (cloudy) · Onset: 1–2 hr · Peak: 4–12 hr · Duration: 12–18 hr", 0], ["Long-acting", "Examples: Glargine, degludec (detemir was discontinued in the US) · Onset: 1–2 hr · Peak: No peak · Duration: 24 hr or more", 0], ["Metformin", "First-line for type 2; GI upset; rare lactic acidosis. Hold before and 48 hours after iodinated contrast (per kidney function and policy)", 2], ["Sulfonylureas (glipizide, glyburide)", "Make the pancreas release insulin: hypoglycemia risk, weight gain", 2], ["SGLT2 inhibitors (\"-gliflozin\")", "Glucose leaves in urine: UTIs, genital yeast infections, dehydration, rare euglycemic DKA", 2], ["DPP-4 inhibitors (\"-gliptin\")", "Mild; low hypoglycemia risk", 2], ["Pioglitazone", "Fluid retention; avoid in heart failure", 2], ["Glucagon", "Raises blood glucose when the patient can't swallow", 3], ["Glargine", "Long-acting basal insulin with no peak", 0], ["Lispro", "Rapid-acting insulin given with the meal tray", 0]], "Pharm Ch. 9": [["Levothyroxine", "Use: Hypothyroidism · Key points: Take on an empty stomach, 30–60 min before breakfast, same time daily; lifelong. Too much = signs of hyperthyroidism (fast HR, insomnia, weight loss)", 0], ["Methimazole", "Use: Hyperthyroidism · Key points: Watch for agranulocytosis: report sore throat or fever", 0], ["Propylthiouracil (PTU)", "Use: Hyperthyroidism, first trimester of pregnancy, thyroid storm · Key points: Liver toxicity", 0], ["Potassium iodide", "Use: Before thyroid surgery, thyroid storm · Key points: Mix with juice; use a straw (stains teeth)", 0], ["Radioactive iodine", "Use: Destroys thyroid tissue · Key points: Radiation precautions for a few days; not in pregnancy", 0], ["Fludrocortisone", "replaces aldosterone in Addison disease.", 1], ["Desmopressin (DDAVP)", "Use: Diabetes insipidus, bedwetting · Watch for: Water retention and low sodium; daily weights", 2], ["Vasopressin", "Use: DI, septic shock · Watch for: Hypertension, tissue ischemia", 2], ["Tolvaptan, conivaptan", "Use: SIADH (low sodium) · Watch for: Correcting sodium too fast causes brain injury (osmotic demyelination)", 2], ["Demeclocycline", "Use: SIADH · Watch for: Sun sensitivity", 2], ["Somatropin", "Use: Growth hormone deficiency · Watch for: High glucose", 2], ["Propylthiouracil", "Antithyroid drug preferred in the first trimester", 0], ["Prednisone", "Corticosteroid that raises glucose and infection risk", 1], ["Desmopressin", "ADH replacement for diabetes insipidus; watch sodium", 2], ["Tolvaptan", "Raises sodium in SIADH; correct slowly", 2]], "Pharm Ch. 10": [["Proton pump inhibitors (\"-prazole\")", "Examples: Omeprazole, pantoprazole · Key points: Strongest acid blockers; take 30–60 min before breakfast. Long-term: C. difficile, low magnesium, bone fractures, B12 deficiency", 0], ["H2 blockers (\"-tidine\")", "Examples: Famotidine · Key points: Confusion in older adults", 0], ["Antacids", "Examples: Aluminum, magnesium, calcium · Key points: Separate from other meds by 1–2 hours; aluminum constipates, magnesium causes diarrhea", 0], ["Sucralfate", "Examples: Coats the ulcer · Key points: Take on an empty stomach; constipation; separate from other drugs", 0], ["Misoprostol", "Examples: Prevents NSAID ulcers · Key points: ⭐ Causes miscarriage: not in pregnancy", 0], ["Ondansetron", "First choice for many patients; QT prolongation; headache, constipation", 1], ["Metoclopramide", "Speeds stomach emptying; tardive dyskinesia with long use; avoid in bowel obstruction", 1], ["Promethazine", "Sedation; severe tissue injury if it leaks from an IV; never give subcut or into an artery; avoid in children under 2", 1], ["Prochlorperazine", "Sedation, extrapyramidal effects", 1], ["Bulk-forming", "take with a full glass of water.", 2], ["Loperamide", "slows the gut; don't use with bloody diarrhea or fever (possible infection).", 2], ["Diphenoxylate/atropine", "anticholinergic effects.", 2], ["Rifaximin", "with lactulose for hepatic encephalopathy.", 3], ["Inflammatory bowel disease", "aminosalicylates (mesalamine), steroids, immunosuppressants, biologics (infliximab). Biologics need TB screening first.", 3], ["Pancrelipase", "take with every meal and snack; don't crush or chew.", 3]], "Pharm Ch. 11": [["C. difficile", "frequent watery, foul diarrhea after antibiotics. Report it.", 0], ["Superinfections", "thrush, yeast infections.", 0], ["Penicillins", "Examples: Amoxicillin, piperacillin-tazobactam · Key points: Most common allergy; anaphylaxis risk", 1], ["Cephalosporins", "Examples: Cephalexin, ceftriaxone · Key points: Small cross-reactivity with penicillin allergy", 1], ["Vancomycin", "Examples: IV (MRSA); oral (C. diff) · Key points: Nephrotoxic, ototoxic; trough or AUC levels; infuse over at least 60 min to prevent flushing reaction (vancomycin infusion reaction)", 1], ["Aminoglycosides", "Examples: Gentamicin, tobramycin · Key points: ⭐ Nephrotoxic and ototoxic: check creatinine, hearing, ringing ears; peak and trough", 1], ["Fluoroquinolones (\"-floxacin\")", "Examples: Ciprofloxacin, levofloxacin · Key points: Tendon rupture, QT prolongation; separate from antacids, iron, calcium", 1], ["Tetracyclines", "Examples: Doxycycline · Key points: Not in pregnancy or children under 8 (teeth staining); sun sensitivity; take upright with water", 1], ["Macrolides", "Examples: Azithromycin · Key points: QT prolongation, GI upset", 1], ["Sulfonamides", "Examples: Trimethoprim-sulfamethoxazole · Key points: Drink fluids; sun sensitivity; Stevens-Johnson syndrome; raises potassium", 1], ["Metronidazole", "Examples: Anaerobes, C. diff · Key points: ⭐ No alcohol (severe vomiting reaction); metallic taste", 1], ["Clindamycin", "Examples: Skin, anaerobes · Key points: High C. diff risk", 1], ["Linezolid", "Examples: MRSA, VRE · Key points: Serotonin syndrome with SSRIs; avoid high-tyramine foods", 1], ["Nystatin", "swish and swallow for thrush.", 2], ["Fluconazole", "yeast infections; liver enzymes; many drug interactions.", 2], ["Amphotericin B", "severe fungal infections; fever and chills with infusion, kidney injury, low potassium and magnesium.", 2], ["Acyclovir, valacyclovir", "herpes and shingles; hydrate to protect the kidneys.", 2], ["Oseltamivir", "influenza; best within 48 hours of symptoms.", 2], ["HIV antiretrovirals", "taken in combinations; strict adherence prevents resistance.", 2], ["Rifampin", "turns body fluids orange-red (stains contact lenses); lowers birth control effectiveness.", 3], ["Isoniazid", "liver toxicity, peripheral neuropathy (give vitamin B6); avoid alcohol.", 3], ["Ethambutol", "vision changes (red-green color); check eyesight.", 3], ["Pyrazinamide", "liver toxicity, high uric acid (gout).", 3]], "Pharm Ch. 12": [["Phenytoin", "Narrow index: level 10–20 mcg/mL. Gum overgrowth (good oral care), hairy growth, rash; IV: mix only with normal saline, give slowly (hypotension, dysrhythmias)", 0], ["Fosphenytoin", "IV form that's safer to give", 0], ["Levetiracetam", "Common, few interactions; mood changes, irritability", 0], ["Valproate", "Liver toxicity, pancreatitis; birth defects: avoid in pregnancy", 0], ["Carbamazepine", "Low blood counts, Stevens-Johnson syndrome, low sodium", 0], ["Lamotrigine", "Rash (can become Stevens-Johnson); slow dose increases", 0], ["Carbidopa-levodopa", "replaces dopamine. Side effects: dyskinesias, orthostatic hypotension, hallucinations; dark urine or sweat. High-protein meals reduce absorption.", 1], ["Dopamine agonists", "sleep attacks, impulse-control problems (gambling, shopping).", 1], ["MAO-B inhibitors", "watch for interactions.", 1], ["Anticholinergics", "tremor; avoid in older adults when possible.", 1], ["Donepezil, rivastigmine", "slow decline; bradycardia, GI upset.", 2], ["Memantine", "moderate to severe disease.", 2], ["Pyridostigmine", "take 30–60 min before meals to help chewing and swallowing.", 2], ["Cyclobenzaprine, methocarbamol", "drowsiness; avoid alcohol; anticholinergic effects.", 3], ["Baclofen", "spasticity; don't stop suddenly (seizures, hallucinations, high fever with intrathecal pumps).", 3], ["Dantrolene", "spasticity, malignant hyperthermia; liver toxicity.", 3]], "Pharm Ch. 13": [["SSRIs", "Examples: Sertraline, fluoxetine, escitalopram · Key points: First-line; GI upset, sexual side effects, insomnia; take 2–6 weeks to work", 0], ["SNRIs", "Examples: Venlafaxine, duloxetine · Key points: Raise BP; also used for nerve pain", 0], ["Bupropion", "· Lowers the seizure threshold; no sexual side effects; used to quit smoking", 0], ["Tricyclics", "Examples: Amitriptyline, nortriptyline · Key points: Anticholinergic effects; ⭐ deadly in overdose (dysrhythmias)", 0], ["MAOIs", "Examples: Phenelzine · Key points: ⭐ Hypertensive crisis with tyramine foods (aged cheese, cured meats, tap beer, soy sauce)", 0], ["Mirtazapine, trazodone", "· Sedation (often taken at bedtime); weight gain", 0], ["Serotonin syndrome", "agitation, fever, sweating, fast HR, muscle twitching (clonus), diarrhea. Caused by combining serotonin drugs (SSRIs, tramadol, linezolid, dextromethorphan, St. John's wort, triptans).", 0], ["Benzodiazepines", "fast relief; sedation, falls, dependence. With opioids or alcohol: respiratory depression. Antidote: flumazenil (can trigger seizures in long-term users).", 1], ["Buspirone", "not addictive, no sedation; takes 2–4 weeks to work; not for acute panic.", 1], ["Zolpidem", "sleep driving and other complex sleep behaviors; take right before bed.", 1], ["Hydroxyzine", "antihistamine for anxiety; sedation.", 1], ["First-generation", "Examples: Haloperidol, chlorpromazine · Watch for: ⭐ Extrapyramidal symptoms (EPS): acute dystonia, akathisia, parkinsonism, tardive dyskinesia", 2], ["Second-generation", "Examples: Risperidone, olanzapine, quetiapine, aripiprazole · Watch for: Metabolic syndrome: weight gain, high glucose and lipids", 2], ["Clozapine", "Examples: Treatment-resistant schizophrenia · Watch for: ⭐ Agranulocytosis (ANC monitoring), seizures, myocarditis", 2], ["Acute dystonia", "treat with diphenhydramine or benztropine.", 2], ["Stimulants", "poor appetite, insomnia (give in the morning), raised HR and BP, growth slowing; controlled substances.", 4], ["Atomoxetine", "non-stimulant; watch for suicidal thoughts and liver injury.", 4]], "Pharm Ch. 14": [["0.9% sodium chloride (normal saline)", "Type: Isotonic · Use: Fluid loss, blood transfusions · Caution: Fluid overload", 0], ["Lactated Ringer's", "Type: Isotonic · Use: Burns, surgery, blood loss · Caution: Contains potassium and lactate; caution in liver failure and high potassium", 0], ["0.45% sodium chloride", "Type: Hypotonic · Use: Cellular dehydration, high sodium · Caution: ⭐ Not with increased ICP (brain swelling)", 0], ["D5W", "Type: Isotonic in the bag, hypotonic in the body · Use: Free water · Caution: Not for fluid resuscitation", 0], ["3% sodium chloride", "Type: Hypertonic · Use: Severe low sodium, brain swelling · Caution: Give slowly with close sodium checks; central line preferred", 0], ["Magnesium sulfate", "low magnesium, preeclampsia, torsades. Toxicity: loss of reflexes, low RR. Antidote: calcium gluconate.", 2], ["Calcium", "IV calcium chloride is very irritating (central line preferred); don't mix calcium with bicarbonate.", 2], ["Sodium bicarbonate", "severe metabolic acidosis, some overdoses.", 2], ["Phosphate binders", "take with meals in kidney failure.", 2], ["BPH", "tamsulosin (dizziness, orthostatic hypotension; take 30 min after the same meal daily); finasteride (shrinks the prostate over months; pregnant people shouldn't handle crushed tablets).", 3], ["Overactive bladder", "oxybutynin (anticholinergic effects); mirabegron (raises BP).", 3], ["Phenazopyridine", "bladder pain relief; turns urine orange; use for 2 days at most.", 3], ["Nitrofurantoin", "UTIs; brown urine; avoid with poor kidney function.", 3], ["Epoetin alfa", "anemia of kidney disease; raises BP and clot risk; check hemoglobin (don't push it too high).", 3]], "Pharm Ch. 15": [["Neutropenia (low WBC)", "Infection precautions; a fever of 100.4°F (38°C) or higher is an emergency (neutropenic fever)", 1], ["Thrombocytopenia (low platelets)", "Bleeding precautions; no IM injections or rectal temps", 1], ["Anemia", "Fatigue; transfusion if needed", 1], ["Nausea and vomiting", "Give antiemetics before chemo", 1], ["Mucositis", "Soft toothbrush, saline rinses, avoid alcohol mouthwash", 1], ["Tumor lysis syndrome", "High potassium, phosphate and uric acid, low calcium; hydrate; allopurinol or rasburicase", 1], ["Cyclosporine, tacrolimus", "prevent transplant rejection; kidney toxicity, high BP; check drug levels; avoid grapefruit.", 2], ["Mycophenolate", "low blood counts; birth defects.", 2], ["Methotrexate", "rheumatoid arthritis; weekly, not daily (daily dosing errors can kill); folic acid helps.", 2], ["TNF inhibitors", "screen for TB and hepatitis B first; serious infection risk; no live vaccines.", 2], ["Checkpoint inhibitors", "immune attacks on organs (colitis, pneumonitis, thyroid, skin).", 2], ["Filgrastim, pegfilgrastim", "raise neutrophils; bone pain is common.", 3], ["Epoetin alfa", "raises red cells; risk of high BP and clots.", 3], ["Iron", "oral iron causes dark stools and constipation; take with vitamin C, away from antacids; liquid through a straw. IV iron can cause allergic reactions.", 3], ["Vitamin B12", "injections for pernicious anemia, lifelong.", 3]], "Pharm Ch. 16": [["Oxytocin", "Use: Induce or augment labor; prevent postpartum bleeding · Watch for: ⭐ Uterine tachysystole (more than 5 contractions in 10 minutes), fetal distress, water intoxication. Stop it if contractions are too frequent or the fetal heart rate is nonreassuring", 0], ["Magnesium sulfate", "Use: Seizure prevention in preeclampsia; fetal brain protection · Watch for: ⭐ Toxicity: loss of deep tendon reflexes, RR under 12, low urine output. Antidote: calcium gluconate", 0], ["Terbutaline, nifedipine, indomethacin", "Use: Slow preterm labor · Watch for: Terbutaline: tachycardia; indomethacin: limited to short use before 32 weeks", 0], ["Betamethasone", "Use: Matures fetal lungs (24 to 33 6/7 weeks) · Watch for: Two IM doses, 24 hours apart", 0], ["Misoprostol, dinoprostone", "Use: Ripen the cervix; postpartum bleeding (misoprostol) · Watch for: Tachysystole", 0], ["Methylergonovine", "Use: Postpartum hemorrhage · Watch for: ⭐ Not with high blood pressure (raises BP)", 0], ["Carboprost", "Use: Postpartum hemorrhage · Watch for: ⭐ Not with asthma (bronchospasm)", 0], ["Rh immune globulin", "Use: Rh-negative mother, Rh-positive baby · Watch for: Give within 72 hours of birth and at about 28 weeks", 0], ["Erythromycin eye ointment", "prevents eye infection from gonorrhea.", 1], ["Hepatitis B vaccine", "given at birth (plus hepatitis B immune globulin if the mother is positive).", 1], ["Combined hormonal contraceptives", "clot risk, higher with smoking over age 35. Warning signs ACHES: Abdominal pain, Chest pain, Headache, Eye problems, Severe leg pain.", 2], ["Emergency contraception", "works best soon after sex.", 2], ["Menopause hormone therapy", "lowest dose for the shortest time; clot, stroke and breast cancer risks.", 2], ["Medroxyprogesterone injection", "every 3 months; bone density loss.", 2], ["PDE-5 inhibitors", "erectile dysfunction; never with nitrates; get help for an erection lasting more than 4 hours.", 3], ["Testosterone", "watch for high hematocrit; gels can transfer to women and children by touch.", 3], ["Clomiphene", "stimulates ovulation; multiple births possible.", 3]]};
    const ls = (k, d) => { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
    const lsSet = (k, v) => { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    const progAll = ls('statrn-progress', {});
    const prog = progAll[KEY] || { secs: [], best: null, total: 0 };
    if (secNames.length && !prog.secs.includes(sec)) { prog.secs = prog.secs.concat(sec); progAll[KEY] = prog; lsSet('statrn-progress', progAll); }
    const knownAll = ls('statrn-known', {});
    const known = knownAll[KEY] || [];
    const deck0 = note && note.notebook ? (FLASH[KEY] || []) : [];
    const order = st.fcOrder && st.fcOrder.length === deck0.length ? st.fcOrder : deck0.map((_, k) => k);
    const fcMode = st.fcMode || 'all';
    const deck = order.map((k) => deck0[k]).filter((c) => fcMode === 'all' || !known.includes(c[0]));
    const fcI = deck.length ? Math.min(st.fcI || 0, deck.length - 1) : 0;
    const card = deck[fcI];
    const flipped = !!st.fcFlip;
    const fcMove = (d) => this.setState({ fcI: deck.length ? (fcI + d + deck.length) % deck.length : 0, fcFlip: false });
    const mark = (isKnown) => {
      if (!card) return;
      const k2 = ls('statrn-known', {}); const list = (k2[KEY] || []).filter((t) => t !== card[0]);
      if (isKnown) list.push(card[0]);
      if (!isKnown) { const s2 = ls('statrn-srs', {}); const key = KEY + '|' + card[0]; s2[key] = { step: 0, due: Date.now() + 86400000 }; lsSet('statrn-srs', s2); }
      k2[KEY] = list; lsSet('statrn-known', k2);
      if (fcMode === 'review' && isKnown) this.setState({ fcFlip: false, fcI: fcI }); else fcMove(1);
    };
    const pillOn = 'min-height: 40px; padding: 8px 14px; border-radius: 999px; border: 1px solid #0F1B2D; background: #0F1B2D; font: inherit; font-size: 14px; font-weight: 600; color: #FFFFFF; cursor: pointer';
    const pillOff = 'min-height: 40px; padding: 8px 14px; border-radius: 999px; border: 1px solid #C5CCD6; background: #FFFFFF; font: inherit; font-size: 14px; color: #0F1B2D; cursor: pointer';
    const PLAIN = {"Pharm Ch. 1": [["Your body takes a drug in, spreads it around, changes it in the liver and gets rid of it through the kidneys.", "Weak livers or kidneys mean drugs build up, so you check labs before giving many meds."], ["Some drugs switch a body receptor on, others block it. Some drugs have only a tiny gap between helping and harming.", "Narrow-gap drugs need blood levels, and you draw the trough right before the next dose."], ["Check the right patient, drug, dose, route and time, every time, with two identifiers.", "Most med errors are caught by following the same safety steps on every single dose."], ["Side effects are expected, adverse effects are harmful, and allergies are the immune system reacting.", "In anaphylaxis, epinephrine first can save a life."], ["Kids are dosed by weight, and older adults clear drugs slowly and take many at once.", "Start low and go slow in older adults, and know which drugs are unsafe in pregnancy."]], "Pharm Ch. 2": [["One side of the nervous system speeds you up, the other calms you down.", "If you know which side a drug copies or blocks, you can predict its side effects."], ["These drugs copy adrenaline: they raise heart rate and BP or open the airways.", "Vasopressors save lives in shock, but a leaking IV can kill the tissue around it."], ["These drugs block adrenaline to lower BP or relax the prostate.", "The first dose can drop BP when standing, so give it at bedtime and prevent falls."], ["These drugs boost acetylcholine, the calm-down chemical.", "Too much makes everything leak (spit, tears, urine, stool) and atropine reverses it."], ["These drugs block acetylcholine and dry everything up.", "Older adults can get confused, constipated and unable to pee, so watch them closely."]], "Pharm Ch. 3": [["Opioids are strong pain relievers that also slow breathing.", "Check breathing and how easy the patient is to wake before and after every dose."], ["Naloxone kicks opioids off their receptors and reverses an overdose.", "It can wear off before the opioid does, so keep watching after you give it."], ["Acetaminophen and NSAIDs treat pain without opioids.", "Too much acetaminophen harms the liver, and NSAIDs can cause stomach bleeding and kidney injury."], ["A PCA pump lets the patient give their own small opioid doses.", "Only the patient presses the button; anyone else pressing it can cause an overdose."], ["Anesthesia blocks pain locally or puts the patient fully to sleep.", "Watch for malignant hyperthermia after surgery and know dantrolene treats it."]], "Pharm Ch. 4": [["ACE inhibitors and ARBs relax blood vessels by blocking a hormone that raises BP.", "Watch for a dry cough, a swollen tongue and high potassium."], ["Beta blockers slow the heart and lower BP.", "Check the pulse and BP first and hold the dose if the heart rate is too low."], ["Calcium channel blockers relax blood vessels, and some also slow the heart.", "Ankle swelling and a slow pulse are common things to look for."], ["Diuretics make the kidneys pull extra fluid out of the body.", "Most lower potassium, so check potassium and weigh the patient daily."], ["Digoxin makes the heart pump harder and beat slower.", "Count the apical pulse for a full minute and watch for nausea and vision changes."]], "Pharm Ch. 5": [["Nitroglycerin opens blood vessels so the heart needs less oxygen.", "Teach the 5-minute rule for chest pain and never combine it with sildenafil."], ["Antiarrhythmics fix or slow abnormal heart rhythms.", "Adenosine must be pushed fast, and amiodarone can harm the lungs and thyroid over time."], ["Statins lower bad cholesterol made by the liver.", "Muscle pain or dark urine can mean muscle breakdown and needs a call right away."]], "Pharm Ch. 6": [["Heparin stops new clots and works right away.", "Check the aPTT, and watch for a big platelet drop that signals HIT."], ["Warfarin is a pill that blocks vitamin K clotting factors.", "Check the INR and teach the patient to keep leafy greens steady, not to cut them out."], ["Newer blood thinner pills don't need routine blood tests.", "Missed doses leave the patient unprotected quickly, and each has its own reversal drug."], ["Antiplatelets keep platelets from sticking together.", "They protect stents and prevent strokes but raise bleeding risk."], ["Thrombolytics dissolve clots that are already there.", "Get a head CT before tPA for stroke and watch closely for bleeding afterward."], ["Patients on blood thinners need to avoid cuts and falls.", "Teach them which bleeding signs to report right away."]], "Pharm Ch. 7": [["Bronchodilators open tight airways.", "Albuterol is the rescue inhaler; needing it often means asthma isn't controlled."], ["Steroids and other controllers calm swollen airways over time.", "They prevent attacks but don't rescue one, and rinsing prevents thrush."], ["Each inhaler type needs its own breathing technique.", "Bad technique is a common reason inhalers 'don't work'."], ["Allergy and cold medicines dry secretions, thin mucus or quiet a cough.", "Decongestants raise BP and some antihistamines cause drowsiness."]], "Pharm Ch. 8": [["Insulins differ by how fast they start, when they peak and how long they last.", "Low blood sugar is most likely at the peak, so time meals and checks around it."], ["Insulin is high-alert, and mixing and timing rules prevent errors.", "Clear before cloudy, and never mix long-acting insulin with anything."], ["Pills and shots for type 2 diabetes work in different ways.", "Know which ones cause lows and which need holding for contrast."], ["Low blood sugar makes a person shaky, sweaty and confused.", "Use the rule of 15 if they can swallow, and glucagon or IV dextrose if they can't."]], "Pharm Ch. 9": [["Thyroid pills replace missing hormone, and other drugs slow an overactive thyroid.", "Levothyroxine goes on an empty stomach, and a sore throat on methimazole needs a report."], ["Steroids calm inflammation but cause many side effects.", "Watch glucose and infection, and never stop long-term steroids suddenly."], ["These drugs fix water balance controlled by the pituitary.", "Watch sodium closely, and correct low sodium slowly."]], "Pharm Ch. 10": [["These drugs lower or block stomach acid and protect ulcers.", "PPIs go before breakfast, and misoprostol is unsafe in pregnancy."], ["Antiemetics stop nausea and vomiting.", "Ondansetron can affect the heart rhythm, and promethazine can damage tissue if it leaks."], ["Laxatives and antidiarrheals get the bowels back to normal.", "Lactulose also lowers ammonia, and C. diff shouldn't be treated with antidiarrheals."], ["Other drugs treat liver disease, bowel inflammation and missing digestive enzymes.", "Biologics need TB screening first, and enzymes go with every meal."]], "Pharm Ch. 11": [["Antibiotics kill bacteria or stop them from growing.", "Get cultures first and watch for allergies and C. diff."], ["Each antibiotic family has its own danger to watch for.", "Know the kidneys and ears for aminoglycosides, tendons for fluoroquinolones, and no alcohol with metronidazole."], ["Other drugs fight fungi and viruses.", "Amphotericin harms the kidneys, and antivirals for flu work best early."], ["TB needs several drugs for months.", "Each drug has a signature problem: orange fluids, nerve damage, liver injury or vision changes."]], "Pharm Ch. 12": [["Antiseizure drugs calm overactive brain signals.", "Several need blood levels, and stopping them suddenly can bring back seizures."], ["Parkinson's drugs replace or copy dopamine.", "Give them on time and watch for low BP when standing and hallucinations."], ["These drugs boost acetylcholine in the brain or at the muscles.", "In myasthenia gravis, both too much and too little drug can stop breathing."], ["Muscle relaxants ease spasms and stiffness.", "They cause drowsiness, and baclofen must never be stopped suddenly."]], "Pharm Ch. 13": [["Antidepressants raise brain chemicals that lift mood over weeks.", "Watch for suicide risk early and for serotonin syndrome when drugs are combined."], ["These drugs calm anxiety or help sleep.", "Benzodiazepines plus opioids or alcohol can stop breathing."], ["Antipsychotics reduce hallucinations and delusions.", "Watch for movement problems, weight and sugar changes, and NMS."], ["Lithium and other drugs keep bipolar moods steady.", "Lithium levels rise with dehydration or low salt, so check levels and teach steady fluids."], ["ADHD drugs improve focus.", "Give stimulants in the morning and track growth and appetite in children."]], "Pharm Ch. 14": [["IV fluids differ in how much salt they carry, which moves water in or out of cells.", "The wrong fluid can swell brain cells or overload the heart."], ["Potassium keeps the heart beating normally.", "IV potassium is always diluted on a pump, and high potassium is treated in steps."], ["Magnesium, calcium and other electrolytes each need careful replacement.", "Magnesium toxicity shows up first as lost reflexes."], ["These drugs treat prostate, bladder and kidney problems.", "Expect orange urine with phenazopyridine and dizziness with tamsulosin."]], "Pharm Ch. 15": [["Chemotherapy kills fast-growing cells and is dangerous to handle.", "Use protective gear and know what to do if a vesicant leaks."], ["Chemo also hurts healthy fast-growing cells in blood, mouth and gut.", "A fever with low white counts is an emergency."], ["These drugs quiet the immune system for transplants and autoimmune disease.", "Infections can be hidden, so report any new symptom and screen for TB first."], ["Vaccines and growth factors protect and rebuild the blood and immune system.", "No live vaccines for immunocompromised patients, and teach iron tips."]], "Pharm Ch. 16": [["These drugs start, speed, slow or control labor and bleeding.", "Stop oxytocin for too-frequent contractions and check reflexes on magnesium."], ["Newborns get routine shots and eye ointment right after birth.", "Vitamin K prevents bleeding and goes in the thigh muscle."], ["Hormones prevent pregnancy or ease menopause symptoms.", "Teach ACHES warning signs and the higher clot risk with smoking."], ["These drugs treat erection problems, low testosterone and infertility.", "PDE-5 drugs must never be taken with nitrates."]]};
    const plainNow = PLAIN[KEY] ? PLAIN[KEY][sec] : null;
    const secCards = deck0.filter((c) => c[2] === sec);
    const termOpen = st.termOpen && secCards.find((c) => c[0] === st.termOpen);
    let cs = (sec + 1) * 7919 + idx * 104729; const crnd = () => { cs = (cs * 9301 + 49297) % 233280; return cs / 233280; };
    const checkCards = secCards.slice().sort(() => crnd() - 0.5).slice(0, 2);
    const chk = st.chk || {};
    const chkKey = KEY + '|' + sec;
    const chkAns = chk[chkKey] || {};
    const chkOpt = 'min-height: 44px; padding: 8px 14px; border-radius: 8px; font: inherit; font-size: 15px; text-align: left; cursor: pointer; color: #0F1B2D; ';
    const checks = checkCards.map((c, ci) => {
      const others = deck0.filter((d) => d[0] !== c[0]).sort(() => crnd() - 0.5).slice(0, 2).map((d) => d[0]);
      const opts = [c[0]].concat(others).sort(() => crnd() - 0.5);
      const a = chkAns[ci];
      const answered = a !== undefined;
      return {
        prompt: (ci + 1) + '. Which term matches: "' + c[1] + '"?',
        answered,
        verdict: answered ? (opts[a] === c[0] ? 'Correct.' : 'Not quite: it\'s ' + c[0] + '.') : '',
        verdictStyle: 'font-size: 15px; font-weight: 600; color: ' + (answered && opts[a] === c[0] ? '#1F7A4D' : '#B3192E'),
        options: opts.map((o, oi) => {
          let look = 'border: 1px solid #C5CCD6; background: #FFFFFF;';
          if (answered && o === c[0]) look = 'border: 2px solid #1F7A4D; background: #EAF6EF; font-weight: 600;';
          else if (answered && oi === a) look = 'border: 2px solid #B3192E; background: #FDECEE;';
          return { label: o, on: answered && oi === a ? 'true' : 'false', style: chkOpt + look, pick: () => { if (!answered) this.setState({ chk: { ...chk, [chkKey]: { ...chkAns, [ci]: oi } } }); } };
        }),
        right: answered && opts[a] === c[0]
      };
    });
    const speaking = !!st.speaking;
    const stopSpeak = () => { try { window.speechSynthesis.cancel(); } catch (e) {} };
    const go = (i) => {
      try { window.localStorage.setItem('statrn-chapter', flat[i].num); } catch (e) {}
      try { window.speechSynthesis.cancel(); } catch (e) {}
      this.setState({ course: course, idx: i, answers: {}, sel: {}, slide: 0, sec: 0, aside: false, speaking: false, termOpen: null, speakMsg: '', fcI: 0, fcFlip: false, fcOrder: null, shareMsg: '' });
    };
    const answers = st.answers || {};
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const optBase = 'width: 100%; min-height: 44px; padding: 10px 14px; border-radius: 8px; font: inherit; font-size: 15px; line-height: 1.4; text-align: left; cursor: pointer; color: #0F1B2D; ';
    let right = 0;
    const qs = note ? note.questions : []; try { if (!window.__statrnPartner || window.__statrnPartner.course !== course || window.__statrnPartner.curNum !== cur.num) window.__statrnPartner = { course: course, curNum: cur.num, chapters: flat.map((x) => { const n = NOTES[course + '|' + x.num]; return { num: x.num, title: x.title, qs: (n && n.questions) || [], cards: n && n.notebook ? (FLASH[x.id || x.num] || []) : [] }; }) }; } catch (e) {}
    const sel = st.sel || {};
    const questions = qs.map((q, qi) => {
      const [prompt, opts, correct, rationale] = q;
      const multi = Array.isArray(correct);
      const pick = answers[qi];
      const answered = pick !== undefined;
      const isRight = answered && (multi
        ? (pick.length === correct.length && pick.every((x) => correct.includes(x)))
        : pick === correct);
      if (isRight) right += 1;
      const chosenNow = multi ? (answered ? pick : (sel[qi] || [])) : (answered ? [pick] : []);
      const answerText = multi ? correct.map((i) => letters[i]).join(', ') : letters[correct];
      return {
        number: 'Question ' + (qi + 1) + ' of ' + qs.length + (multi ? ' · Select all that apply' : ''),
        prompt, rationale, answered,
        showCheck: multi && !answered,
        check: () => { if (!answered && (sel[qi] || []).length) { const a = sel[qi].slice().sort(); if (!(a.length === correct.length && a.every((x) => correct.includes(x)))) { const mm = ls('statrn-missed', []); if (!mm.some((m) => m.n === KEY && m.p === prompt)) { mm.push({ n: KEY, p: prompt }); lsSet('statrn-missed', mm); } } this.setState({ answers: { ...answers, [qi]: a } }); } },
        verdict: answered ? (isRight ? 'Correct.' : (multi ? 'Not quite. The answers are ' : 'Not quite. The answer is ') + answerText + '.') : '',
        verdictStyle: isRight ? 'color: #1F7A4D' : 'color: #B3192E',
        options: opts.map((text, i) => {
          const isCorrect = multi ? correct.includes(i) : i === correct;
          const chosen = chosenNow.includes(i);
          let look = 'border: 1px solid #C5CCD6; background: #FFFFFF;';
          if (answered && isCorrect) look = 'border: 2px solid #1F7A4D; background: #EAF6EF; font-weight: 600;';
          else if (answered && chosen) look = 'border: 2px solid #B3192E; background: #FDECEE;';
          else if (!answered && chosen) look = 'border: 2px solid #0F1B2D; background: #EEF1F5; font-weight: 600;';
          return {
            label: (multi ? (chosen ? '☑ ' : '☐ ') : '') + letters[i] + '. ' + text,
            chosen,
            style: optBase + look,
            pick: () => {
              if (answered) return;
              if (multi) {
                const cur = sel[qi] || [];
                const next = cur.includes(i) ? cur.filter((x) => x !== i) : cur.concat(i);
                this.setState({ sel: { ...sel, [qi]: next } });
              } else {
                if (i !== correct) { const mm = ls('statrn-missed', []); if (!mm.some((m) => m.n === KEY && m.p === prompt)) { mm.push({ n: KEY, p: prompt }); lsSet('statrn-missed', mm); } }
                this.setState({ answers: { ...answers, [qi]: i } });
              }
            }
          };
        })
      };
    });
    const done = Object.keys(answers).length;
    if (qs.length && done === qs.length && (prog.best === null || prog.best === undefined || right > prog.best)) { prog.best = right; prog.total = qs.length; progAll[KEY] = prog; lsSet('statrn-progress', progAll); }
    const navBase = 'min-height: 48px; padding: 0 20px; border-radius: 8px; font: inherit; font-size: 15px; font-weight: 600; ';
    const navOn = navBase + 'border: 1px solid #0F1B2D; background: #FFFFFF; color: #0F1B2D; cursor: pointer';
    const navOff = navBase + 'border: 1px solid #E1E5EB; background: #F7F8FA; color: #8A94A3; cursor: default';
    const hasPrev = idx > 0, hasNext = idx < flat.length - 1;
    const slides = note && note.slides ? note.slides : [];
    const slideIdx = Math.min(st.slide || 0, Math.max(slides.length - 1, 0));
    return {
      course,
      num: cur.num,
      title: cur.title,
      partTitle: cur.part,
      hasNotes: !!note,
      isNotebook: !!(note && note.notebook),
      nbCh1: key === 'Anatomy & Physiology I|Chapter 1',
      nbCh2: key === 'Anatomy & Physiology I|Chapter 2',
      nbCh3: key === 'Anatomy & Physiology I|Chapter 3',
      nbCh4: key === 'Anatomy & Physiology I|Chapter 4',
      nbCh5: key === 'Anatomy & Physiology I|Chapter 5',
      nbCh6: key === 'Anatomy & Physiology I|Chapter 6',
      nbCh7: key === 'Anatomy & Physiology I|Chapter 7',
      nbCh8: key === 'Anatomy & Physiology I|Chapter 8',
      nbCh9: key === 'Anatomy & Physiology I|Chapter 9',
      nbCh10: key === 'Anatomy & Physiology I|Chapter 10',
      nbCh11: key === 'Anatomy & Physiology I|Chapter 11',
      nbCh12: key === 'Anatomy & Physiology I|Chapter 12',
      nbAtlas: key === 'Anatomy & Physiology I|Atlas A',
      nbCh13: key === 'Anatomy & Physiology II|Chapter 13',
      nbCh14: key === 'Anatomy & Physiology II|Chapter 14',
      nbCh15: key === 'Anatomy & Physiology II|Chapter 15',
      nbCh16: key === 'Anatomy & Physiology II|Chapter 16',
      nbCh17: key === 'Anatomy & Physiology II|Chapter 17',
      nbCh18: key === 'Anatomy & Physiology II|Chapter 18',
      nbCh19: key === 'Anatomy & Physiology II|Chapter 19',
      nbCh20: key === 'Anatomy & Physiology II|Chapter 20',
      nbCh21: key === 'Anatomy & Physiology II|Chapter 21',
      nbCh22: key === 'Anatomy & Physiology II|Chapter 22',
      nbCh23: key === 'Anatomy & Physiology II|Chapter 23',
      nbCh24: key === 'Anatomy & Physiology II|Chapter 24',
      nbCh25: key === 'Anatomy & Physiology II|Chapter 25',
      nbCh26: key === 'Anatomy & Physiology II|Chapter 26',
      nbH1: key === 'Pharmacology|Chapter 1',
      nbH2: key === 'Pharmacology|Chapter 2',
      nbH3: key === 'Pharmacology|Chapter 3',
      nbH4: key === 'Pharmacology|Chapter 4',
      nbH5: key === 'Pharmacology|Chapter 5',
      nbH6: key === 'Pharmacology|Chapter 6',
      nbH7: key === 'Pharmacology|Chapter 7',
      nbH8: key === 'Pharmacology|Chapter 8',
      nbH9: key === 'Pharmacology|Chapter 9',
      nbH10: key === 'Pharmacology|Chapter 10',
      nbH11: key === 'Pharmacology|Chapter 11',
      nbH12: key === 'Pharmacology|Chapter 12',
      nbH13: key === 'Pharmacology|Chapter 13',
      nbH14: key === 'Pharmacology|Chapter 14',
      nbH15: key === 'Pharmacology|Chapter 15',
      nbH16: key === 'Pharmacology|Chapter 16',
      hasPdf: !!(note && note.pdf),
      hasPptx: !!(note && note.pptx),
      pptxUrl: note && note.pptx ? abs(note.pptx) : '',
      hasSlides: slides.length > 0,
      slideSrc: slides.length ? slides[slideIdx] : '',
      hasSprite: !!(note && note.sprite), noSprite: !(note && note.sprite),
      spriteStyle: note && note.sprite ? 'display: block; width: 100%; aspect-ratio: 1067 / 600; background-image: url(' + abs(note.sprite) + '); background-repeat: no-repeat; background-size: 100% ' + (slides.length * 100) + '%; background-position: 0 ' + (slides.length > 1 ? (slideIdx / (slides.length - 1) * 100) : 0) + '%' : '',
      slideAlt: 'Lecture slide ' + (slideIdx + 1) + ' of ' + slides.length + ' for ' + cur.num,
      slideLabel: 'Slide ' + (slideIdx + 1) + ' of ' + slides.length,
      slideAtStart: slideIdx === 0,
      slideAtEnd: slideIdx >= slides.length - 1,
      slidePrevStyle: slideIdx === 0 ? navOff : navOn,
      slideNextStyle: slideIdx >= slides.length - 1 ? navOff : navOn,
      slidePrev: () => { if (slideIdx > 0) this.setState({ slide: slideIdx - 1 }); },
      slideNext: () => { if (slideIdx < slides.length - 1) this.setState({ slide: slideIdx + 1 }); },
      pdfUrl: note && note.pdf ? abs(note.pdf) : '',
      savePdf: saveFile(note && note.pdf ? abs(note.pdf) : '', 'STAT-RN ' + FNAME + ' Student Notes.pdf'),
      wsUrl: WS[KEY] ? abs(WS[KEY]) : '', hasWs: !!WS[KEY], saveWs: saveFile(WS[KEY] ? abs(WS[KEY]) : '', 'STAT-RN ' + FNAME + ' Worksheet.pdf'),
      savePptx: saveFile(note && note.pptx ? abs(note.pptx) : '', 'STAT-RN ' + FNAME + ' Instructor Slides.pptx'),
      dlMsg: st.dlMsg || '',
      hasDlMsg: !!st.dlMsg,
      asideOpen: !!st.aside,
      asideClass: st.aside ? 'ch-aside open' : 'ch-aside',
      asideLabel: (st.aside ? 'Hide chapters' : 'All chapters') + ' · ' + cur.num,
      toggleAside: () => this.setState({ aside: !st.aside }),
      ...secVals,
      hasSecs: secNames.length > 1,
      notesTop: (el) => { this._notesTop = el; },
      secLabel: 'Section ' + (sec + 1) + ' of ' + secNames.length,
      reviewedLabel: 'Last updated: Dec 2026 \u00b7 Written by a nursing student \u00b7 Double-check with your course materials',
      reportErr: () => { try { window.localStorage.setItem('statrn-report', 'Error report: ' + cur.num + ', section ' + (sec + 1) + ' (' + (secNames[sec] || '') + '): '); } catch (e) {} },
      secTabs: secNames.map((name, k) => ({
        label: (prog.secs.includes(k) && k !== sec ? '✓ ' : '') + (k + 1) + '. ' + name,
        current: k === sec ? 'step' : 'false',
        style: pill + (k === sec ? 'border: 1px solid #0F1B2D; background: #0F1B2D; color: #FFFFFF; font-weight: 600' : 'border: 1px solid #C5CCD6; background: #FFFFFF; color: #0F1B2D')
      })).map((t, k) => ({ ...t, pick: () => goSec(k) })),
      secAtStart: sec === 0,
      secPrevLabel: sec > 0 ? secNames[sec - 1] : 'Previous',
      secPrevStyle: secBtn + (sec === 0 ? 'border: 1px solid #E1E5EB; background: #F7F8FA; color: #8A94A3; cursor: default' : 'border: 1px solid #0F1B2D; background: #FFFFFF; color: #0F1B2D'),
      secPrev: () => { if (sec > 0) goSec(sec - 1); },
      secNextLabel: sec < secNames.length - 1 ? 'Next: ' + secNames[sec + 1] : 'Take the quiz',
      secNextStyle: secBtn + 'border: 0; background: #C8102E; color: #FFFFFF',
      secNext: () => { if (sec < secNames.length - 1) goSec(sec + 1); else toQuiz(); },
      hasPlainNotes: !!(note && !note.notebook),
      noNotes: !note,
      sections: note ? note.sections : [],
      trap: note ? note.trap : '',
      tieIn: note ? note.tieIn : '',
      hasQuiz: qs.length > 0,
      questions,
      hasPlain: !!plainNow,
      plainText: plainNow ? plainNow[0] : '',
      whyText: plainNow ? plainNow[1] : '',
      hasTerms: secCards.length > 0,
      terms: secCards.map((c) => { const on = !!termOpen && termOpen[0] === c[0]; return { term: c[0], on: on ? 'true' : 'false', style: chip + (on ? 'border: 2px solid #E0B800; background: #FFF2A8; font-weight: 600; color: #0F1B2D' : 'border: 1px solid #F2D46B; background: #FFFBEA; color: #0F1B2D'), pick: () => this.setState({ termOpen: on ? null : c[0] }) }; }),
      hasTermOpen: !!termOpen,
      termOpenName: termOpen ? termOpen[0] : '',
      termOpenDef: termOpen ? termOpen[1] : '',
      hasCheck: checks.length > 0,
      checks,
      checkScore: (() => { const n = checks.filter((c) => c.answered).length; return n ? checks.filter((c) => c.right).length + ' of ' + n + ' right' : checks.length + ' quick question' + (checks.length === 1 ? '' : 's'); })(),
      speaking: speaking ? 'true' : 'false',
      listenLabel: speaking ? 'Stop reading' : 'Listen to this section',
      listenStyle: 'display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 8px; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; ' + (speaking ? 'border: 0; background: #0F1B2D; color: #FFFFFF' : 'border: 1px solid #0F1B2D; background: #FFFFFF; color: #0F1B2D'),
      speakMsg: st.speakMsg || '', hasSpeakMsg: !!st.speakMsg,
      listen: () => {
        if (speaking) { stopSpeak(); this.setState({ speaking: false, speakMsg: '' }); return; }
        let synth = null; try { synth = window.speechSynthesis; } catch (e) {}
        if (!synth || typeof SpeechSynthesisUtterance === 'undefined') { this.setState({ speakMsg: 'Read-aloud isn\'t available in this browser.' }); return; }
        let text = '';
        try { const nb = document.querySelector('.nb'); text = nb ? nb.innerText : ''; } catch (e) {}
        text = (plainNow ? 'In plain words. ' + plainNow[0] + ' ' : '') + text.replace(/[•→↳★✎⚠✚·]/g, ' ').replace(/\s+/g, ' ');
        if (!text.trim()) return;
        synth.cancel();
        const chunks = text.match(/[^.!?]+[.!?]*/g) || [text];
        chunks.forEach((c, ci) => { const u = new SpeechSynthesisUtterance(c.trim()); u.rate = 0.95; if (ci === chunks.length - 1) u.onend = () => this.setState({ speaking: false }); synth.speak(u); });
        this.setState({ speaking: true, speakMsg: '' });
      },
      hasCards: deck0.length > 0,
      fcHasCard: !!card,
      fcEmpty: deck0.length > 0 && !card,
      fcLabel: deck0.length ? (card ? 'Card ' + (fcI + 1) + ' of ' + deck.length + ' · ' : '') + known.filter((t) => deck0.some((c) => c[0] === t)).length + ' of ' + deck0.length + ' known' : '',
      fcSide: flipped ? 'Meaning' : 'Term',
      fcText: card ? (flipped ? card[1] : card[0]) : '',
      fcHint: card ? (flipped ? 'From: ' + (secNames[card[2]] || cur.title) : (known.includes(card[0]) ? '✓ Known · tap to flip' : 'Tap to flip')) : '',
      fcAria: card ? (flipped ? 'Meaning: ' + card[1] + '. Tap to show the term.' : 'Term: ' + card[0] + '. Tap to show the meaning.') : '',
      fcCardStyle: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; width: 100%; min-height: 240px; padding: 32px 24px; box-sizing: border-box; border-radius: 16px; cursor: pointer; font: inherit; text-align: center; color: #0F1B2D; box-shadow: 0 10px 28px rgba(15,27,45,0.10); ' + (flipped ? 'border: 2px solid #0F1B2D; background: #FFFFFF;' : 'border: 2px solid #E0B800; background: #FFF2A8;'),
      fcTextStyle: flipped ? 'font-size: 20px; line-height: 1.5; max-width: 620px' : "font-family: 'Caveat', cursive; font-size: clamp(34px, 3.2vw, 46px); font-weight: 700; line-height: 1.15",
      fcFlip: () => this.setState({ fcFlip: !flipped }),
      fcPrev: () => fcMove(-1),
      fcNext: () => fcMove(1),
      fcGot: () => mark(true),
      fcAgain: () => mark(false),
      goWeak: () => { try { window.localStorage.setItem('statrn-tools-tab', 'weak'); } catch (e) {} },
      fcAllOn: fcMode === 'all', fcReviewOn: fcMode === 'review',
      fcAllStyle: fcMode === 'all' ? pillOn : pillOff,
      fcReviewStyle: fcMode === 'review' ? pillOn : pillOff,
      fcAll: () => this.setState({ fcMode: 'all', fcI: 0, fcFlip: false }),
      fcReview: () => this.setState({ fcMode: 'review', fcI: 0, fcFlip: false }),
      fcShuffle: () => { const o = deck0.map((_, k) => k); for (let a = o.length - 1; a > 0; a--) { const b = Math.floor(Math.random() * (a + 1)); [o[a], o[b]] = [o[b], o[a]]; } this.setState({ fcOrder: o, fcI: 0, fcFlip: false }); },
      fcReset: () => { const k2 = ls('statrn-known', {}); delete k2[KEY]; lsSet('statrn-known', k2); this.setState({ fcI: 0, fcFlip: false, fcOrder: null, fcMode: 'all' }); },
      hasProgress: secNames.length > 0,
      progressLabel: (() => { const n = prog.secs.filter((x) => x < secNames.length).length; return n + ' of ' + secNames.length + ' sections read' + (prog.best !== null && prog.best !== undefined ? ' · Best quiz score ' + prog.best + '/' + prog.total : ''); })(),
      shareMsg: st.shareMsg || '',
      hasShareMsg: !!st.shareMsg,
      share: async () => {
        const url = (() => { try { return window.location.href; } catch (e) { return ''; } })();
        const text = 'STAT-RN notes: ' + cur.num + ', ' + cur.title;
        try { if (navigator.share) { await navigator.share({ title: text, text: text, url: url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
        try { await navigator.clipboard.writeText(text + ' ' + url); this.setState({ shareMsg: 'Link copied' }); } catch (e) { this.setState({ shareMsg: 'Copy this page\'s address to share it' }); }
      },
      scoreLabel: done === 0 ? '0 of ' + qs.length + ' answered' : right + ' of ' + done + ' correct',
      resetQuiz: () => this.setState({ answers: {}, sel: {} }),
      noPrev: !hasPrev, noNext: !hasNext,
      prevLabel: hasPrev ? flat[idx - 1].num : 'Previous',
      nextLabel: hasNext ? flat[idx + 1].num : 'Next',
      prevStyle: hasPrev ? navOn : navOff,
      nextStyle: hasNext ? navOn : navOff,
      goPrev: () => { if (hasPrev) go(idx - 1); },
      goNext: () => { if (hasNext) go(idx + 1); },
      chapterParts: (() => { let n = 0; return CHAPTERS[course].map((p) => ({ title: p.title, chapters: p.chapters.map((x) => { const i = n++; const here = i === idx; const ready = !!NOTES[course + '|' + x.num]; return { num: x.num, title: x.title, current: here ? 'page' : 'false', tag: here ? 'Here' : (progAll[x.num] && progAll[x.num].best != null ? 'Quiz ' + progAll[x.num].best + '/' + progAll[x.num].total : ''), tagStyle: 'font-size: 11px; font-weight: 600; white-space: nowrap; color: ' + (here ? '#B3192E' : '#1F7A4D'), style: 'display: flex; flex-direction: column; gap: 2px; width: 100%; padding: 10px 12px; min-height: 44px; box-sizing: border-box; border: 0; font: inherit; font-size: 14px; line-height: 1.35; text-align: left; cursor: pointer; color: #0F1B2D; ' + (here ? 'background: #FDECEE; font-weight: 600;' : 'background: #FFFFFF;'), pick: () => { if (!here) { go(i); try { window.scrollTo(0, 0); } catch (e) {} } } }; }) })); })()
    };
  }
});
/* Quiz each other: two students quiz each other on one phone, or on two phones joined by a share code.
   Setup: chapters, question style, number of questions. Two-phone games sync through /.netlify/functions/room. */
(function () {
  var API = '/.netlify/functions/room';
  document.documentElement.classList.add('pq-on');
  var L = ['A', 'B', 'C', 'D', 'E', 'F'];
  var CODE_RE = /^[A-HJ-NP-Z2-9]{5}$/;
  var css = [
    '.pq{color-scheme:light;position:fixed;inset:0;z-index:1100;background:#F6F8FB;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:Inter,system-ui,sans-serif;color:#0F1B2D}',
    '.pq-in{max-width:640px;margin:0 auto;padding:16px 18px 48px;display:flex;flex-direction:column;gap:16px;box-sizing:border-box}',
    '.pq-top{display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '.pq-k{margin:0;font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#B3192E}',
    '.pq h2{margin:0;font-family:"Space Grotesk",sans-serif;font-size:26px;line-height:1.15;letter-spacing:-.5px}',
    '.pq h3{margin:0;font-size:15px;font-weight:700}',
    '.pq p{margin:0;font-size:16px;line-height:1.55;color:#3A4657}',
    '.pq-x{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:1px solid #C5CCD6;background:#fff;color:#0F1B2D;font:700 20px/1 Inter,sans-serif;cursor:pointer}',
    '.pq-card{display:flex;flex-direction:column;gap:12px;padding:20px;border:1px solid #E1E5EB;border-radius:16px;background:#fff;box-shadow:0 6px 18px rgba(15,27,45,.06)}',
    '.pq-q{margin:0;font-family:"Space Grotesk",sans-serif;font-size:20px;font-weight:600;line-height:1.35;color:#0F1B2D}',
    '.pq-opt{display:flex;gap:10px;width:100%;padding:10px 12px;border:1px solid #C5CCD6;border-radius:10px;background:#fff;color:#0F1B2D;font:inherit;font-size:16px;line-height:1.4;text-align:left;box-sizing:border-box}',
    'button.pq-opt{cursor:pointer;min-height:48px}.pq-opt b{flex:0 0 auto}',
    '.pq-opt.sel{border:2px solid #0F1B2D;background:#EEF2F7;font-weight:600}',
    '.pq-opt.ok{border:2px solid #1F7A4D;background:#EAF6EF;font-weight:600}.pq-opt.bad{border:2px solid #B3192E;background:#FDECEE}',
    '.pq-key{padding:12px 14px;border-radius:10px;background:#FFF8D6;border:1px solid #F1D77A;font-size:15px;line-height:1.55}',
    '.pq-row{display:flex;flex-wrap:wrap;gap:10px}',
    '.pq-b{flex:1 1 140px;min-height:52px;padding:0 18px;border-radius:12px;border:0;font:inherit;font-size:17px;font-weight:700;cursor:pointer}',
    '.pq-in>.pq-b,.pq-card>.pq-b{flex:0 0 auto;width:100%}',
    '.pq-dark{background:#0F1B2D;color:#fff}.pq-red{background:#C8102E;color:#fff}.pq-green{background:#1F7A4D;color:#fff}.pq-line{background:#fff;color:#0F1B2D;border:1.5px solid #C5CCD6}',
    '.pq-b:disabled{opacity:.45;cursor:not-allowed}',
    '.pq button:focus-visible,.pq input:focus-visible{outline:3px solid #FF5A6E;outline-offset:2px}',
    '.pq-score{display:flex;gap:10px}.pq-s{flex:1;padding:10px 12px;border-radius:12px;background:#fff;border:1px solid #E1E5EB;font-size:14px}',
    '.pq-s.on{border:2px solid #C8102E}.pq-s strong{display:block;font-size:22px;font-family:"Space Grotesk",sans-serif}',
    '.pq-turn,.pq p.pq-turn{padding:10px 14px;border-radius:10px;background:#0F1B2D;color:#fff;font-size:15px;font-weight:600}',
    '.pq label.pq-f{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;flex:1 1 200px}',
    '.pq input[type=text]{background:#fff;color:#0F1B2D;min-height:48px;padding:0 12px;border:1px solid #C5CCD6;border-radius:10px;font:inherit;font-size:16px;box-sizing:border-box;width:100%}',
    '.pq-chips{display:flex;flex-wrap:wrap;gap:8px}',
    '.pq-chips button{min-height:44px;padding:0 14px;border-radius:999px;border:1.5px solid #C5CCD6;background:#fff;color:#0F1B2D;font:inherit;font-size:15px;font-weight:600;cursor:pointer}',
    '.pq-chips button[aria-pressed=true]{border:2px solid #C8102E;background:#FDECEE;color:#8A1023}',
    '.pq-chips button:disabled{opacity:.4;cursor:not-allowed}',
    '.pq-list{display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;padding:4px;border:1px solid #E1E5EB;border-radius:12px;background:#fff}',
    '.pq-list label{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 8px;font-size:15px;cursor:pointer}',
    '.pq-list input{width:20px;height:20px;accent-color:#C8102E}',
    '.pq-sec{display:flex;flex-direction:column;gap:10px;padding:16px;border-radius:14px;background:#fff;border:1px solid #E1E5EB}',
    '.pq-code{font-family:"Space Grotesk",monospace;font-size:44px;font-weight:700;letter-spacing:8px;text-align:center;color:#0F1B2D}',
    '.pq-ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:16px;line-height:1.5;color:#3A4657}',
    '.pq-note{font-size:14px!important;color:#5A6678!important}',
    '.pq-err{padding:10px 14px;border-radius:10px;background:#FDECEE;border:1px solid #F3B8C0;color:#8A1023!important;font-size:15px!important}'
  ].join('');

  var root = null, opener = null;
  var cfg = { chapters: 'this', picked: null, style: 'all', count: 10, play: 'one', names: ['', ''] };
  var one = null;                       /* one-phone game */
  var net = { code: '', me: 0, rec: null, timer: null, sel: [], seenRev: 0, err: '' };

  /* ---------- helpers ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function btn(text, cls, fn) { var b = el('button', 'pq-b ' + cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function chip(text, on, fn, off) { var b = el('button', null, text); b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = !!off; b.addEventListener('click', fn); return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function D() { return window.__statrnPartner || { course: '', curNum: '', chapters: [] }; }
  function chap(num) { var c = D().chapters; for (var i = 0; i < c.length; i++) if (c[i].num === num) return c[i]; return null; }
  function curChap() { return chap(D().curNum) || D().chapters[0] || null; }
  function isMulti(q) { return Array.isArray(q[2]); }
  function chosenChapters() {
    var all = D().chapters;
    if (cfg.chapters === 'all') return all;
    if (cfg.chapters === 'pick') return all.filter(function (c) { return cfg.picked && cfg.picked[c.num]; });
    var c = curChap(); return c ? [c] : [];
  }
  /* Every item is a reference [chapter number, 'q' or 'c', index], so both phones can look it up. */
  function pool(style, chs) {
    var out = [];
    chs.forEach(function (c) {
      if (style !== 'c') c.qs.forEach(function (q, i) {
        if (style === 'mc' && isMulti(q)) return; if (style === 'sata' && !isMulti(q)) return; out.push([c.num, 'q', i]);
      });
      if (style === 'c' || style === 'mix') c.cards.forEach(function (x, i) { out.push([c.num, 'c', i]); });
    });
    return out;
  }
  function item(ref) { var c = chap(ref[0]); if (!c) return null; return ref[1] === 'q' ? { t: 'q', c: c, q: c.qs[ref[2]] } : { t: 'c', c: c, card: c.cards[ref[2]] }; }
  function correctOf(q) { return isMulti(q) ? q[2].slice().sort() : [q[2]]; }
  function sameSet(a, b) { a = a.slice().sort(); b = b.slice().sort(); return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
  function itemLabel(it) { return it.t === 'q' ? it.q[0] : 'Flashcard: ' + it.card[0]; }
  function chaptersLabel() {
    var chs = chosenChapters(); if (cfg.chapters === 'all') return 'All chapters'; if (chs.length === 1) return chs[0].num + ': ' + chs[0].title; return chs.length + ' chapters';
  }
  var STYLES = [['all', 'All question types'], ['mc', 'Multiple choice'], ['sata', 'Select all that apply'], ['c', 'Flashcards'], ['mix', 'Questions + flashcards']];
  function styleName(s) { for (var i = 0; i < STYLES.length; i++) if (STYLES[i][0] === s) return STYLES[i][1]; return ''; }

  /* ---------- overlay ---------- */
  function ensure() {
    if (root) return;
    var st = el('style'); st.textContent = css; document.head.appendChild(st);
    root = el('div', 'pq'); root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Quiz each other');
    document.body.appendChild(root);
    document.addEventListener('keydown', function (e) {
      if (root.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') {
        var f = [].filter.call(root.querySelectorAll('button,input'), function (x) { return !x.disabled; }); if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && net.code && !root.hidden) poll(); });
  }
  function frame(kicker) {
    root.innerHTML = '';
    var w = el('div', 'pq-in'), top = el('div', 'pq-top'), k = el('p', 'pq-k', kicker);
    var x = el('button', 'pq-x', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Close quiz each other'); x.addEventListener('click', close);
    top.appendChild(k); top.appendChild(x); w.appendChild(top); root.appendChild(w); return w;
  }
  function show(from) { ensure(); opener = from || opener; root.hidden = false; document.documentElement.style.overflow = 'hidden'; }
  function close() {
    if (!root || root.hidden) return;
    stopPoll(); root.hidden = true; root.innerHTML = ''; document.documentElement.style.overflow = '';
    if (/^#play=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    if (opener && opener.focus) opener.focus();
  }
  function focusFirst(sel) { var b = root.querySelector(sel); if (b) b.focus(); }
  function scores(w, s, on) {
    var sc = el('div', 'pq-score');
    [0, 1].forEach(function (p) { var d = el('div', 'pq-s' + (p === on ? ' on' : ''), name(s, p)); d.appendChild(el('strong', null, s.score[p] + ' / ' + s.asked[p])); sc.appendChild(d); });
    w.appendChild(sc);
  }
  function name(s, i) { return ((s.names && s.names[i]) || '').trim() || ('Partner ' + (i + 1)); }

  /* ---------- setup ---------- */
  function setup() {
    stopPoll(); net.code = ''; net.rec = null; var errMsg = net.err; net.err = '';
    var d = D(), w = frame('Quiz each other');
    w.appendChild(el('h2', null, 'Set up your game'));
    if (!d.chapters.length) { w.appendChild(el('p', null, 'No questions on this page yet.')); return; }

    /* Join with a code */
    var j = el('div', 'pq-sec'); j.appendChild(el('h3', null, 'Have a code from your partner?'));
    var jr = el('div', 'pq-row'), jl = el('label', 'pq-f', 'Game code'), ji = el('input'); ji.type = 'text'; ji.maxLength = 5; ji.autocomplete = 'off'; ji.setAttribute('autocapitalize', 'characters'); ji.setAttribute('spellcheck', 'false'); ji.placeholder = 'e.g. 3WJYY';
    jl.appendChild(ji); jr.appendChild(jl);
    var jb = btn('Join game', 'pq-dark', function () { joinScreen(ji.value); }); jb.style.alignSelf = 'flex-end'; jb.style.flex = '0 0 auto'; jr.appendChild(jb);
    ji.addEventListener('keydown', function (e) { if (e.key === 'Enter') joinScreen(ji.value); });
    j.appendChild(jr); w.appendChild(j);

    /* Chapters */
    var s1 = el('div', 'pq-sec'); s1.appendChild(el('h3', null, 'Chapters'));
    var c1 = el('div', 'pq-chips'); c1.setAttribute('role', 'group'); c1.setAttribute('aria-label', 'Chapters');
    [['this', 'This chapter'], ['all', 'All chapters (' + d.chapters.length + ')'], ['pick', 'Choose chapters']].forEach(function (o) {
      c1.appendChild(chip(o[1], cfg.chapters === o[0], function () { cfg.chapters = o[0]; if (o[0] === 'pick' && !cfg.picked) { cfg.picked = {}; var c = curChap(); if (c) cfg.picked[c.num] = true; } setup(); focusFirst('.pq-chips [aria-pressed=true]'); }));
    });
    s1.appendChild(c1);
    if (cfg.chapters === 'pick') {
      var list = el('div', 'pq-list');
      d.chapters.forEach(function (c) {
        var lb = el('label'), cb = el('input'); cb.type = 'checkbox'; cb.checked = !!cfg.picked[c.num];
        cb.addEventListener('change', function () { cfg.picked[c.num] = cb.checked; setup(); var again = root.querySelectorAll('.pq-list input')[d.chapters.indexOf(c)]; if (again) again.focus(); });
        lb.appendChild(cb); lb.appendChild(el('span', null, c.num + ': ' + c.title)); list.appendChild(lb);
      });
      s1.appendChild(list);
    }
    w.appendChild(s1);

    /* Question style */
    var chs = chosenChapters();
    var s2 = el('div', 'pq-sec'); s2.appendChild(el('h3', null, 'Question style'));
    var c2 = el('div', 'pq-chips'); c2.setAttribute('role', 'group'); c2.setAttribute('aria-label', 'Question style');
    STYLES.forEach(function (o) { var n = pool(o[0], chs).length; c2.appendChild(chip(o[1] + ' (' + n + ')', cfg.style === o[0], function () { cfg.style = o[0]; setup(); }, !n)); });
    s2.appendChild(c2); w.appendChild(s2);
    var avail = pool(cfg.style, chs).length;

    /* Number of questions */
    var s3 = el('div', 'pq-sec'); s3.appendChild(el('h3', null, 'Number of questions'));
    var c3 = el('div', 'pq-chips'); c3.setAttribute('role', 'group'); c3.setAttribute('aria-label', 'Number of questions');
    [5, 10, 15, 20, 0].forEach(function (n) { c3.appendChild(chip(n ? String(n) : 'All (' + avail + ')', cfg.count === n, function () { cfg.count = n; setup(); }, n && n > avail && avail > 0 && n - 5 >= avail)); });
    s3.appendChild(c3); w.appendChild(s3);

    /* One phone or two */
    var s4 = el('div', 'pq-sec'); s4.appendChild(el('h3', null, 'Play on'));
    var c4 = el('div', 'pq-chips'); c4.setAttribute('role', 'group'); c4.setAttribute('aria-label', 'Play on');
    c4.appendChild(chip('One phone (pass it back and forth)', cfg.play === 'one', function () { cfg.play = 'one'; setup(); }));
    c4.appendChild(chip('Two phones (share a code)', cfg.play === 'two', function () { cfg.play = 'two'; setup(); }));
    s4.appendChild(c4);
    s4.appendChild(el('p', 'pq-note', cfg.play === 'two'
      ? 'You get a 5-letter code to send your partner. Each of you answers on your own phone and sees the same question. Names and scores are kept for 24 hours so both phones stay in step, then deleted.'
      : 'One person reads the question out loud, the other answers, then you swap. Nothing is saved.'));
    var nr = el('div', 'pq-row');
    var who = cfg.play === 'two' ? [0] : [0, 1];
    who.forEach(function (i) {
      var lb = el('label', 'pq-f', (cfg.play === 'two' ? 'Your first name' : 'Partner ' + (i + 1) + ' first name') + ' (optional)');
      var inp = el('input'); inp.type = 'text'; inp.maxLength = 20; inp.autocomplete = 'off'; inp.value = cfg.names[i]; inp.addEventListener('input', function () { cfg.names[i] = inp.value; });
      lb.appendChild(inp); nr.appendChild(lb);
    });
    s4.appendChild(nr); w.appendChild(s4);

    if (errMsg) { var em = el('p', 'pq-err', errMsg); em.setAttribute('role', 'alert'); w.insertBefore(em, w.children[2] || null); }
    var go = btn(cfg.play === 'two' ? 'Create game and get code' : 'Start', 'pq-red', function () { cfg.play === 'two' ? createGame() : startOne(); });
    go.disabled = !avail; w.appendChild(go);
    if (!avail) w.appendChild(el('p', 'pq-note', 'Pick at least one chapter with this question style.'));
  }
  function buildItems() {
    var p = shuffle(pool(cfg.style, chosenChapters()));
    return cfg.count ? p.slice(0, cfg.count) : p;
  }

  /* ---------- one phone ---------- */
  function startOne() {
    one = { names: cfg.names.slice(), items: buildItems(), i: 0, shown: false, score: [0, 0], asked: [0, 0], missed: [] };
    roundOne();
  }
  function roundOne() {
    var s = one, n = s.items.length; if (s.i >= n) return endScreen(s, false);
    var ans = s.i % 2, w = frame((s.i + 1) + ' of ' + n);
    scores(w, s, ans);
    var turn = el('div', 'pq-turn', name(s, 1 - ans) + ' reads · ' + name(s, ans) + ' answers'); turn.setAttribute('role', 'status'); w.appendChild(turn);
    var it = item(s.items[s.i]), card = el('div', 'pq-card');
    card.appendChild(el('p', 'pq-k', it.c.num + (it.t === 'c' ? ' · Flashcard' : isMulti(it.q) ? ' · Select all that apply' : '')));
    if (it.t === 'q') {
      var corr = correctOf(it.q);
      card.appendChild(el('p', 'pq-q', it.q[0]));
      it.q[1].forEach(function (o, i) { var r = el('div', 'pq-opt' + (s.shown && corr.indexOf(i) >= 0 ? ' ok' : '')); r.appendChild(el('b', null, L[i] + '.')); r.appendChild(el('span', null, o)); card.appendChild(r); });
      if (s.shown) { var k = el('div', 'pq-key'); k.appendChild(el('strong', null, 'Answer: ' + corr.map(function (i) { return L[i]; }).join(', ') + '. ')); k.appendChild(document.createTextNode(it.q[3] || '')); card.appendChild(k); }
    } else {
      card.appendChild(el('p', 'pq-q', it.card[0]));
      if (s.shown) card.appendChild(el('div', 'pq-key', it.card[1]));
    }
    w.appendChild(card);
    var row = el('div', 'pq-row');
    if (!s.shown) row.appendChild(btn('Show answer', 'pq-dark', function () { s.shown = true; roundOne(); focusFirst('.pq-green'); }));
    else {
      var mark = function (ok) { s.asked[ans]++; if (ok) s.score[ans]++; else s.missed.push(s.items[s.i]); s.i++; s.shown = false; roundOne(); focusFirst('.pq-dark'); };
      row.appendChild(btn('✓ Got it', 'pq-green', function () { mark(true); }));
      row.appendChild(btn('✗ Missed it', 'pq-red', function () { mark(false); }));
    }
    w.appendChild(row);
    w.appendChild(btn('End game', 'pq-line', function () { endScreen(s, false); }));
  }
  function endScreen(s, isNet) {
    stopPoll();
    var w = frame('Game over'), a = s.score[0], b = s.score[1];
    w.appendChild(el('h2', null, s.asked[0] + s.asked[1] === 0 ? 'No rounds played' : a === b ? 'It’s a tie!' : name(s, a > b ? 0 : 1) + ' wins!'));
    scores(w, s, -1);
    if (s.missed.length) {
      w.appendChild(el('p', null, 'Review these together:'));
      var ol = el('ol', 'pq-ol'); s.missed.forEach(function (ref) { var it = item(ref); if (it) ol.appendChild(el('li', null, itemLabel(it))); }); w.appendChild(ol);
    } else if (s.asked[0] + s.asked[1]) w.appendChild(el('p', null, 'No misses. Nice work, both of you.'));
    var row = el('div', 'pq-row');
    if (!isNet) row.appendChild(btn('Play again', 'pq-red', function () { startOne(); }));
    row.appendChild(btn(isNet ? 'New game' : 'Change setup', isNet ? 'pq-red' : 'pq-line', setup));
    row.appendChild(btn('Close', 'pq-line', close));
    w.appendChild(row); focusFirst('.pq-row .pq-b');
  }

  /* ---------- two phones ---------- */
  function api(method, code, body) {
    return fetch(API + (code ? '?code=' + encodeURIComponent(code) : ''), {
      method: method, cache: 'no-store', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, data: j }; }); });
  }
  function remember() { try { sessionStorage.setItem('statrn-pq-' + net.code, String(net.me)); } catch (e) {} }
  function recall(code) { try { var v = sessionStorage.getItem('statrn-pq-' + code); return v === null ? null : +v; } catch (e) { return null; } }
  function createGame() {
    var items = buildItems(); if (!items.length) return;
    var st = { v: 1, path: location.pathname, course: D().course, label: chaptersLabel(), style: styleName(cfg.style), items: items, i: 0,
      names: [(cfg.names[0] || '').trim().slice(0, 20), ''], joined: false, status: 'lobby', pick: null, result: null, score: [0, 0], asked: [0, 0], missed: [] };
    var w = frame('Two phones'); w.appendChild(el('p', null, 'Making your game…'));
    api('POST', '', { state: st }).then(function (r) {
      if (r.status !== 200 || !r.data.code) { net.err = (r.data && r.data.error) || 'Could not start a two-phone game. Try one phone.'; return setup(); }
      net.code = r.data.code; net.me = 0; net.rec = r.data; net.seenRev = 0; remember();
      history.replaceState(null, '', location.pathname + location.search + '#play=' + net.code);
      render(); startPoll();
    }).catch(function () { net.err = 'No connection. Check your signal and try again.'; setup(); });
  }
  function joinScreen(raw) {
    var code = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!CODE_RE.test(code)) { net.err = 'That code does not look right. It has 5 letters and numbers.'; setup(); return; }
    var w = frame('Joining ' + code); w.appendChild(el('p', null, 'Finding the game…'));
    api('GET', code).then(function (r) {
      if (r.status !== 200) { net.err = (r.data && r.data.error) || 'Could not find that game.'; return setup(); }
      var st = r.data.state;
      if (st.course !== D().course && st.path && st.path !== location.pathname) { location.href = st.path + '#play=' + code; return; }
      net.code = code; net.rec = r.data; net.seenRev = 0;
      var mine = recall(code);
      if (mine !== null) { net.me = mine; render(); startPoll(); return; }
      if (st.joined) { net.err = 'Two players are already in that game. Ask for a new code.'; net.code = ''; return setup(); }
      var w2 = frame('Join game ' + code);
      w2.appendChild(el('h2', null, name(st, 0) + ' invited you'));
      w2.appendChild(el('p', null, st.label + ' · ' + st.style + ' · ' + st.items.length + ' questions'));
      var lb = el('label', 'pq-f', 'Your first name (optional)'), inp = el('input'); inp.type = 'text'; inp.maxLength = 20; inp.autocomplete = 'off'; inp.value = cfg.names[1] || '';
      lb.appendChild(inp); w2.appendChild(lb);
      w2.appendChild(el('p', 'pq-note', 'Names and scores are kept for 24 hours so both phones stay in step, then deleted.'));
      w2.appendChild(btn('Join', 'pq-red', function () {
        cfg.names[1] = inp.value; net.me = 1; remember();
        act(function (s) { if (s.joined) return false; s.joined = true; s.status = 'play'; s.names[1] = (inp.value || '').trim().slice(0, 20); return true; }, function (ok) {
          if (!ok) { net.err = 'Two players are already in that game. Ask for a new code.'; net.code = ''; try { sessionStorage.removeItem('statrn-pq-' + code); } catch (e) {} setup(); return; }
          history.replaceState(null, '', location.pathname + location.search + '#play=' + code); startPoll();
        });
      }));
      w2.appendChild(btn('Back', 'pq-line', setup));
      inp.focus();
    }).catch(function () { net.err = 'No connection. Check your signal and try again.'; setup(); });
  }
  /* Change the game: apply fn to a copy of the latest state and save it; on a clash, reload and try once more. */
  function act(fn, done, tries) {
    tries = tries || 0;
    var s = JSON.parse(JSON.stringify(net.rec.state));
    if (fn(s) === false) { if (done) done(false); return; }
    api('POST', net.code, { rev: net.rec.rev, state: s }).then(function (r) {
      if (r.status === 200) { net.rec = r.data; render(); if (done) done(true); return; }
      if (r.status === 409 && r.data && r.data.state) { net.rec = r.data; if (tries < 2) return act(fn, done, tries + 1); render(); if (done) done(false); return; }
      net.err = (r.data && r.data.error) || 'Could not save. Check your signal.'; render(true); if (done) done(false);
    }).catch(function () { net.err = 'No connection. Check your signal.'; render(true); if (done) done(false); });
  }
  function startPoll() { stopPoll(); net.timer = setInterval(poll, 2000); }
  function stopPoll() { if (net.timer) clearInterval(net.timer); net.timer = null; }
  function poll() {
    if (!net.code || document.hidden || !root || root.hidden) return;
    api('GET', net.code).then(function (r) {
      if (r.status === 200) { if (net.err) { net.err = ''; } if (!net.rec || r.data.rev !== net.rec.rev) { net.rec = r.data; render(); } }
      else if (r.status === 404) { stopPoll(); net.err = 'This game ended or expired.'; render(true); }
    }).catch(function () {});
  }
  function render(force) {
    if (!net.rec) return;
    var s = net.rec.state;
    if (!force && net.seenRev === net.rec.rev) return;
    var newRound = !net.lastI || net.lastI !== s.i + ':' + (s.result ? 1 : 0); if (newRound) net.sel = [];
    net.lastI = s.i + ':' + (s.result ? 1 : 0); net.seenRev = net.rec.rev;
    if (s.status === 'done' || s.i >= s.items.length) return endScreen(s, true);
    if (s.status === 'lobby') return lobby(s);
    roundTwo(s);
  }
  function lobby(s) {
    var w = frame('Two phones');
    w.appendChild(el('h2', null, 'Send this code to your partner'));
    w.appendChild(el('div', 'pq-code', net.code));
    var link = location.origin + location.pathname + '#play=' + net.code;
    var row = el('div', 'pq-row');
    row.appendChild(btn(navigator.share ? 'Share link' : 'Copy link', 'pq-red', function () {
      if (navigator.share) navigator.share({ title: 'Quiz each other on STAT-RN', text: 'Join my STAT-RN quiz. Code: ' + net.code, url: link }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(link).then(function () { msg.textContent = 'Link copied.'; });
    }));
    w.appendChild(row);
    var msg = el('p', 'pq-note', 'Or they can open any chapter page, tap the game button next to the menu (or Quiz each other on a computer), and type the code.'); msg.setAttribute('role', 'status'); w.appendChild(msg);
    w.appendChild(el('p', null, s.label + ' · ' + s.style + ' · ' + s.items.length + ' questions'));
    var wait = el('p', 'pq-turn', 'Waiting for your partner to join…'); wait.setAttribute('role', 'status'); w.appendChild(wait);
    if (net.err) w.appendChild(el('p', 'pq-err', net.err));
    w.appendChild(btn('Cancel', 'pq-line', function () { act(function (x) { x.status = 'done'; return true; }); setup(); }));
  }
  function roundTwo(s) {
    var n = s.items.length, ans = s.i % 2, reader = 1 - ans, me = net.me;
    var w = frame((s.i + 1) + ' of ' + n + ' · Code ' + net.code);
    scores(w, s, ans);
    var it = item(s.items[s.i]);
    if (!it) { w.appendChild(el('p', 'pq-err', 'This question is not on this page. Make sure you both opened the same course.')); return; }
    var iAnswer = me === ans, res = s.result;
    var turn = el('div', 'pq-turn', res ? (res.ok ? name(s, ans) + ' got it!' : name(s, ans) + ' missed this one')
      : iAnswer ? 'Your turn to answer' : name(s, ans) + ' is answering. You check.');
    turn.setAttribute('role', 'status'); turn.setAttribute('aria-live', 'polite'); w.appendChild(turn);
    var card = el('div', 'pq-card');
    card.appendChild(el('p', 'pq-k', it.c.num + (it.t === 'c' ? ' · Flashcard' : isMulti(it.q) ? ' · Select all that apply' : '')));
    var seeKey = !!res || !iAnswer;
    if (it.t === 'q') {
      var corr = correctOf(it.q), multi = isMulti(it.q), picked = res ? (res.pick || []) : net.sel;
      card.appendChild(el('p', 'pq-q', it.q[0]));
      it.q[1].forEach(function (o, i) {
        var cls = 'pq-opt';
        if (seeKey && corr.indexOf(i) >= 0) cls += ' ok';
        else if (res && picked.indexOf(i) >= 0) cls += ' bad';
        else if (!res && iAnswer && picked.indexOf(i) >= 0) cls += ' sel';
        var r;
        if (!res && iAnswer) {
          r = el('button', cls); r.type = 'button'; r.setAttribute('aria-pressed', picked.indexOf(i) >= 0 ? 'true' : 'false');
          r.addEventListener('click', function () {
            if (multi) { var k = net.sel.indexOf(i); if (k >= 0) net.sel.splice(k, 1); else net.sel.push(i); } else net.sel = [i];
            render(true); var b = root.querySelectorAll('button.pq-opt')[i]; if (b) b.focus();
          });
        } else r = el('div', cls);
        r.appendChild(el('b', null, L[i] + '.')); r.appendChild(el('span', null, o)); card.appendChild(r);
      });
      if (seeKey) {
        var k = el('div', 'pq-key'); k.appendChild(el('strong', null, (res ? (res.pick && res.pick.length ? 'Picked ' + res.pick.map(function (i) { return L[i]; }).join(', ') + '. ' : '') : 'Answer key, just for you: ') + 'Answer: ' + corr.map(function (i) { return L[i]; }).join(', ') + '. '));
        k.appendChild(document.createTextNode(it.q[3] || '')); card.appendChild(k);
      }
      if (!res && iAnswer) {
        var lock = btn('Lock in answer', 'pq-dark', function () {
          var pick = net.sel.slice().sort(), idx = s.i;
          act(function (x) { if (x.i !== idx || x.result) return false; var ok = sameSet(pick, corr); x.result = { ok: ok, pick: pick }; x.asked[ans]++; if (ok) x.score[ans]++; else x.missed.push(x.items[x.i]); return true; });
        });
        lock.disabled = !net.sel.length; card.appendChild(lock);
      }
      if (!res && !iAnswer) card.appendChild(el('p', 'pq-note', 'Read it out loud if you like. Their pick shows up here when they lock it in.'));
    } else {
      card.appendChild(el('p', 'pq-q', it.card[0]));
      if (seeKey) card.appendChild(el('div', 'pq-key', it.card[1]));
      if (!res && iAnswer) card.appendChild(el('p', null, 'Say your answer out loud. ' + name(s, reader) + ' checks it on their phone.'));
      if (!res && !iAnswer) {
        var row = el('div', 'pq-row'), idx2 = s.i;
        var mark = function (ok) { act(function (x) { if (x.i !== idx2 || x.result) return false; x.result = { ok: ok }; x.asked[ans]++; if (ok) x.score[ans]++; else x.missed.push(x.items[x.i]); return true; }); };
        row.appendChild(btn('✓ Got it', 'pq-green', function () { mark(true); }));
        row.appendChild(btn('✗ Missed it', 'pq-red', function () { mark(false); }));
        card.appendChild(row);
      }
    }
    w.appendChild(card);
    if (res) {
      var idx3 = s.i;
      w.appendChild(btn(s.i + 1 >= n ? 'See final score' : 'Next question', 'pq-dark', function () {
        act(function (x) { if (x.i !== idx3) return false; x.i++; x.result = null; if (x.i >= x.items.length) x.status = 'done'; return true; });
      }));
    }
    if (net.err) w.appendChild(el('p', 'pq-err', net.err));
    w.appendChild(btn('End game for both', 'pq-line', function () { act(function (x) { x.status = 'done'; return true; }); }));
  }

  /* ---------- entry points ---------- */
  function open(from) { show(from); setup(); focusFirst('.pq-x'); }
  document.addEventListener('click', function (e) { var t = e.target && e.target.closest ? e.target.closest('[data-partner]') : null; if (t) { e.preventDefault(); open(t); } });
  function fromHash() {
    var m = /^#play=([A-Za-z0-9]{5})$/.exec(location.hash); if (!m) return;
    var tries = 0, t = setInterval(function () {
      if (D().chapters.length || ++tries > 50) { clearInterval(t); show(null); joinScreen(m[1]); }
    }, 100);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromHash); else fromHash();
  window.addEventListener('hashchange', fromHash);
})();

