/* CCChapter page logic, from design/CCChapter.dc.html */
DC.define('CCChapter', class Component extends DCLogic {
  componentDidMount() {
    try {
      const v = window.localStorage.getItem('statrn-section');
      if (v !== null) { window.localStorage.removeItem('statrn-section'); this.setState({ sec: parseInt(v, 10) || 0 }); }
      const hs = /^#section-(\d+)$/.exec(window.location.hash); /* links from "Find a chapter" open one section */
      if (hs) { this.setState({ sec: Math.max(0, parseInt(hs[1], 10) - 1) }); setTimeout(() => { if (this._notesTop) this._notesTop.scrollIntoView({ block: 'start' }); }, 300); }
      const h = window.localStorage.getItem('statrn-jump');
      if (h) { window.localStorage.removeItem('statrn-jump'); setTimeout(() => { const el = document.getElementById(h); if (el) el.scrollIntoView({ block: 'start' }); }, 300); }
    } catch (e) {}
  }
  renderVals() {
    const st = this.state || {};
    const ch = (num, title, id) => ({ num: num, title: title, id: id });
    const CHAPTERS = {
      "Critical Care": [
        { title: "Monitoring and breathing", chapters: [ch("Chapter 1", "ICU basics and hemodynamic monitoring", "CC Ch. 1"), ch("Chapter 2", "Mechanical ventilation", "CC Ch. 2"), ch("Chapter 3", "ARDS and acute respiratory failure", "CC Ch. 3")] },
        { title: "Drips and the heart", chapters: [ch("Chapter 4", "ICU drips, sedation and delirium", "CC Ch. 4"), ch("Chapter 5", "Cardiac critical care", "CC Ch. 5"), ch("Chapter 6", "Codes, ACLS and rhythms", "CC Ch. 6")] },
        { title: "Advanced support", chapters: [ch("Chapter 7", "ECMO", "CC Ch. 7")] },
        { title: "Brain, trauma and organs", chapters: [ch("Chapter 8", "Neuro critical care", "CC Ch. 8"), ch("Chapter 9", "Trauma, DIC and multi-organ failure", "CC Ch. 9"), ch("Chapter 10", "Kidney, liver and GI crises", "CC Ch. 10")] },
        { title: "End of life", chapters: [ch("Chapter 11", "End of life, organ donation and family care", "CC Ch. 11")] }
      ]
    };
    const NOTES = {
      "Critical Care|Chapter 1": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%201%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%201%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%201%20Slides.pptx',
        slides: ["k1-01", "k1-02", "k1-03", "k1-04", "k1-05", "k1-06", "k1-07", "k1-08", "k1-09", "k1-10", "k1-11", "k1-12", "k1-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is a common MAP goal in the ICU?", ["40 or higher", "65 or higher", "120 or higher", "150 or higher"], 1, "65 or higher perfuses the organs."], ["Where is the phlebostatic axis?", ["2nd intercostal space, midclavicular", "4th intercostal space, mid-axillary", "5th intercostal space, anterior axillary", "Sternal notch"], 1, "4th intercostal space, mid-axillary line."], ["The transducer sits below the phlebostatic axis. How will the reading change?", ["Falsely high", "Falsely low", "No change", "Waveform disappears"], 0, "Too low reads falsely high."], ["A CVP of 1 mmHg most likely means what?", ["Fluid overload", "Low volume", "Right heart failure", "Normal"], 1, "Low CVP points to low volume."], ["Which finding fits septic shock?", ["High SVR", "Low SVR", "High wedge pressure", "Low cardiac output always"], 1, "Sepsis relaxes the vessels."], ["A client suddenly becomes short of breath during central line tubing change. What position is used?", ["High Fowler", "Left side, head down", "Right side, head up", "Prone"], 1, "The classic test answer: it is meant to trap air in the right side of the heart. Also clamp the line and give 100% oxygen. Newer guidance questions the head-down tilt, so follow your facility protocol."], ["Which action is part of the CLABSI bundle?", ["Change the line every 3 days", "Scrub the hub before every access", "Use the femoral site first", "Skip daily review"], 1, "Scrub the hub every time."]]
      },
      "Critical Care|Chapter 2": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%202%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%202%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%202%20Slides.pptx',
        slides: ["k2-01", "k2-02", "k2-03", "k2-04", "k2-05", "k2-06", "k2-07", "k2-08", "k2-09", "k2-10", "k2-11", "k2-12", "k2-13", "k2-14", "k2-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is the best first check of endotracheal tube placement?", ["Chest X-ray", "End-tidal CO2", "Pulse ox", "Asking the client"], 1, "CO2 confirms the tube is in the airway; X-ray confirms depth."], ["What is a typical tidal volume setting?", ["2–3 mL/kg", "6–8 mL/kg of ideal body weight", "12–15 mL/kg", "20 mL/kg"], 1, "Lower volumes protect the lungs."], ["The high-pressure alarm sounds. What is a likely cause?", ["Disconnected tubing", "Secretions in the airway", "Cuff leak", "Tube pulled out"], 1, "High pressure means obstruction."], ["The low-pressure alarm sounds. What should the nurse check first?", ["Secretions", "Tubing connections", "Biting", "Bronchospasm"], 1, "Low pressure means a leak or disconnection."], ["The nurse can't find the cause of an alarm and the client is desaturating. What is next?", ["Silence the alarm", "Bag with 100% oxygen and call for help", "Increase PEEP", "Wait for respiratory therapy"], 1, "Bag the client and get help."], ["Which is part of the VAP bundle?", ["Head of bed flat", "Head of bed 30–45 degrees", "Oral care once a week", "Continuous deep sedation"], 1, "Upright position prevents aspiration."], ["During a breathing trial, which finding means stop?", ["RR 18", "RR 38 and sweating", "SpO2 95%", "HR 82"], 1, "Fast breathing and sweating mean failure."]]
      },
      "Critical Care|Chapter 3": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%203%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%203%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%203%20Slides.pptx',
        slides: ["k3-01", "k3-02", "k3-03", "k3-04", "k3-05", "k3-06", "k3-07", "k3-08", "k3-09", "k3-10", "k3-11", "k3-12", "k3-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which ABG fits type 2 respiratory failure?", ["PaO2 55, PaCO2 35", "pH 7.28, PaCO2 62", "pH 7.45, PaCO2 40", "PaO2 95, PaCO2 38"], 1, "High CO2 with acidosis."], ["What is the most common cause of ARDS?", ["Asthma", "Sepsis", "Heart failure", "Anemia"], 1, "Sepsis is the top trigger."], ["Which finding is classic for ARDS?", ["Low oxygen that improves quickly on 2 L", "Low oxygen that doesn't improve with more oxygen", "Wheezing only", "High wedge pressure"], 1, "Refractory hypoxemia is the hallmark."], ["PaO2 is 80 on FiO2 0.8. What is the P/F ratio?", ["64", "100", "160", "800"], 1, "80 ÷ 0.8 = 100 (severe)."], ["Which tidal volume is used for ARDS?", ["6 mL/kg", "10 mL/kg", "12 mL/kg", "15 mL/kg"], 0, "Low volumes protect the lungs."], ["What must always be given with a paralytic?", ["Antibiotics", "Sedation", "Insulin", "Diuretics"], 1, "Paralytics don't sedate."], ["Which sign suggests tension pneumothorax?", ["Trachea shifted away from the affected side with low BP", "Fever", "Bilateral crackles", "High BP"], 0, "Shift plus low BP is an emergency."]]
      },
      "Critical Care|Chapter 4": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%204%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%204%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%204%20Slides.pptx',
        slides: ["k4-01", "k4-02", "k4-03", "k4-04", "k4-05", "k4-06", "k4-07", "k4-08", "k4-09", "k4-10", "k4-11", "k4-12", "k4-13", "k4-14", "k4-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which vasopressor is first choice in septic shock?", ["Dopamine", "Norepinephrine", "Phenylephrine", "Dobutamine"], 1, "Norepinephrine first."], ["Which drug helps the heart pump in cardiogenic shock?", ["Vasopressin", "Dobutamine", "Phenylephrine", "Esmolol"], 1, "Dobutamine is an inotrope."], ["A norepinephrine IV infiltrates. What antidote may be ordered?", ["Naloxone", "Phentolamine", "Protamine", "Flumazenil"], 1, "Phentolamine limits tissue damage."], ["What RASS score means alert and calm?", ["+4", "0", "−3", "−5"], 1, "0 is alert and calm."], ["Which sedative does not depress breathing?", ["Propofol", "Midazolam", "Dexmedetomidine", "Lorazepam"], 2, "Dexmedetomidine keeps the breathing drive."], ["What must be given with a paralytic?", ["Sedation and pain control", "Only antibiotics", "Nothing else", "Insulin"], 0, "Paralytics don't sedate or treat pain."], ["Which tool screens for ICU delirium?", ["Glasgow Coma Scale", "CAM-ICU", "Braden", "Morse"], 1, "CAM-ICU every shift."]]
      },
      "Critical Care|Chapter 5": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%205%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%205%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%205%20Slides.pptx',
        slides: ["k5-01", "k5-02", "k5-03", "k5-04", "k5-05", "k5-06", "k5-07", "k5-08", "k5-09", "k5-10", "k5-11", "k5-12", "k5-13", "k5-14"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which findings fit cardiogenic shock?", ["Low BP, crackles, high wedge pressure", "Warm skin, low SVR", "High BP, slow HR", "Low CVP, dry lungs"], 0, "The weak heart backs blood into the lungs."], ["When does the IABP inflate?", ["Systole", "Diastole", "Continuously", "Only during codes"], 1, "Diastole, to feed the coronaries."], ["A client with an IABP has a sudden drop in urine output. What might be the cause?", ["The balloon moved down and is blocking kidney arteries", "Normal response", "Too much fluid", "Low sodium"], 0, "Check placement and report it."], ["Which triad fits cardiac tamponade?", ["High BP, slow HR, irregular breathing", "Low BP, distended neck veins, muffled heart sounds", "Fever, rash, joint pain", "Low BP, flat neck veins, loud heart sounds"], 1, "Beck's triad."], ["After heart surgery, chest tube drainage suddenly stops and BP drops. What should the nurse suspect?", ["Healing", "Tamponade", "Pneumonia", "Dehydration only"], 1, "Blood may be collecting around the heart."], ["Which teaching fits sternal precautions?", ["Push up with your arms to stand", "Hug a pillow to cough", "Lift heavy groceries", "Sleep prone"], 1, "Splinting protects the sternum."], ["What is the first-line goal in aortic dissection?", ["Raise BP", "Lower HR and BP quickly", "Give fluids", "Start heparin"], 1, "Less force slows the tear."]]
      },
      "Critical Care|Chapter 6": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%206%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%206%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%206%20Slides.pptx',
        slides: ["k6-01", "k6-02", "k6-03", "k6-04", "k6-05", "k6-06", "k6-07", "k6-08", "k6-09", "k6-10", "k6-11", "k6-12", "k6-13", "k6-14", "k6-15", "k6-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which rhythm is shocked?", ["Asystole", "PEA", "Ventricular fibrillation", "Sinus bradycardia"], 2, "VF and pulseless VT are shockable."], ["What is the correct adult compression rate?", ["60–80", "80–100", "100–120", "140–160"], 2, "100–120 per minute."], ["How often is epinephrine given in a code?", ["Every minute", "Every 3–5 minutes", "Every 10 minutes", "Once only"], 1, "Every 3–5 minutes."], ["Which drug is first for symptomatic bradycardia?", ["Adenosine", "Atropine", "Amiodarone", "Magnesium"], 1, "Atropine 1 mg."], ["Which rhythm is treated with IV magnesium?", ["Torsades de pointes", "Asystole", "Sinus tachycardia", "First-degree block"], 0, "Magnesium for torsades."], ["A client in SVT with a pulse has BP 72/40. What is expected?", ["Defibrillation", "Synchronized cardioversion", "CPR", "Atropine"], 1, "Unstable with a pulse = synchronized."], ["End-tidal CO2 jumps from 12 to 38 during CPR. What does this suggest?", ["Poor compressions", "Return of spontaneous circulation", "Tube in the esophagus", "Hyperventilation"], 1, "A sudden rise suggests ROSC."]]
      },
      "Critical Care|Chapter 7": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%207%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%207%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%207%20Slides.pptx',
        slides: ["k7-01", "k7-02", "k7-03", "k7-04", "k7-05", "k7-06", "k7-07", "k7-08", "k7-09", "k7-10", "k7-11", "k7-12", "k7-13", "k7-14", "k7-15", "k7-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which ECMO type supports both the heart and the lungs?", ["VV", "VA", "Both equally", "Neither"], 1, "VA returns blood to an artery and supports the heart."], ["A client on VV ECMO has a PaCO2 of 60. Which change will lower it?", ["Increase the sweep gas", "Lower the blood flow", "Lower the sweep gas", "Turn off the heater"], 0, "Sweep removes CO2."], ["What is the most common complication of ECMO?", ["Hypertension", "Bleeding", "Hyperglycemia", "Constipation"], 1, "Anticoagulation and circuit trauma cause bleeding."], ["The ECMO drainage tubing is shaking and \"chattering.\" What is the most likely cause?", ["Too much fluid", "Low volume or cannula position", "High sweep", "Normal function"], 1, "The drainage side is sucking a low-volume vein."], ["Which item must always be at the bedside of a client on ECMO?", ["Tubing clamps and a hand crank", "A urinal", "An incentive spirometer", "A pill crusher"], 0, "For emergencies such as decannulation or pump failure."], ["On femoral VA ECMO, where is the best place to check upper-body oxygen?", ["Left leg", "Right arm", "Toe", "Ear on the left only"], 1, "The right arm shows what the heart and lungs are delivering to the head."], ["Which newborn condition may need ECMO?", ["Physiologic jaundice", "Congenital diaphragmatic hernia", "Diaper rash", "Thrush"], 1, "CDH, meconium aspiration and PPHN are classic."]]
      },
      "Critical Care|Chapter 8": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%208%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%208%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%208%20Slides.pptx',
        slides: ["k8-01", "k8-02", "k8-03", "k8-04", "k8-05", "k8-06", "k8-07", "k8-08", "k8-09", "k8-10", "k8-11", "k8-12", "k8-13", "k8-14"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["MAP is 85 and ICP is 30. What is the CPP?", ["115", "55", "85", "30"], 1, "85 − 30 = 55."], ["Where is an EVD leveled?", ["Phlebostatic axis", "Tragus of the ear", "Top of the head", "Umbilicus"], 1, "The tragus approximates the foramen of Monro."], ["What should the nurse do before repositioning a client with an EVD?", ["Raise the drain", "Clamp the drain as ordered", "Lower the drain", "Flush it"], 1, "Clamping prevents over-drainage."], ["Which ICP goal is common in TBI?", ["Under 20–22 mmHg", "Over 30 mmHg", "Exactly 40 mmHg", "Over 25 mmHg"], 0, "Under 20–22."], ["Which hypertonic saline needs a central line?", ["0.9%", "3%", "23.4%", "0.45%"], 2, "23.4% is very concentrated."], ["Which finding is required for brain death?", ["Pupils reactive", "No breathing during the apnea test", "Gag reflex present", "Spontaneous breaths"], 1, "No breathing drive with high CO2."], ["Who should discuss organ donation with the family?", ["The bedside nurse alone", "The organ procurement organization", "Any visitor", "The pharmacist"], 1, "Trained OPO staff lead the request."]]
      },
      "Critical Care|Chapter 9": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%209%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%209%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%209%20Slides.pptx',
        slides: ["k9-01", "k9-02", "k9-03", "k9-04", "k9-05", "k9-06", "k9-07", "k9-08", "k9-09", "k9-10", "k9-11", "k9-12", "k9-13", "k9-14"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What comes first in the primary trauma survey for a client with massive bleeding from a leg?", ["Head CT", "Control the bleeding", "AMPLE history", "Splinting"], 1, "Catastrophic bleeding is controlled first."], ["What ratio is used in a massive transfusion protocol?", ["Red cells only", "About 1:1:1 plasma, platelets, red cells", "4:1 red cells to plasma", "Albumin only"], 1, "Balanced resuscitation."], ["Which is part of the lethal triad?", ["Hypertension", "Hypothermia", "Hyperglycemia", "Alkalosis"], 1, "Hypothermia, acidosis, coagulopathy."], ["Which labs fit DIC?", ["High platelets, low D-dimer", "Low platelets, low fibrinogen, high D-dimer", "Normal PT", "High fibrinogen"], 1, "Factors are used up and clots break down."], ["Which blood product replaces fibrinogen?", ["Red cells", "Cryoprecipitate", "Albumin", "Normal saline"], 1, "Cryo is rich in fibrinogen."], ["Which finding fits flail chest?", ["Chest wall moves inward on inspiration", "Barrel chest", "Pectus excavatum", "Equal chest rise"], 0, "Paradoxical movement."], ["A crush injury client has tea-colored urine. What is the priority?", ["Restrict fluids", "Give large amounts of IV fluids", "Give potassium", "Encourage walking"], 1, "Flush the kidneys to prevent injury."]]
      },
      "Critical Care|Chapter 10": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%2010%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%2010%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%2010%20Slides.pptx',
        slides: ["k10-01", "k10-02", "k10-03", "k10-04", "k10-05", "k10-06", "k10-07", "k10-08", "k10-09", "k10-10", "k10-11", "k10-12"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What does the \"E\" in AEIOU stand for?", ["Edema", "Electrolytes such as high potassium", "Exercise", "Erythropoietin"], 1, "Dangerous electrolytes, especially potassium."], ["Why is CRRT often used in the ICU instead of regular dialysis?", ["It's faster", "It's gentler on clients with low BP", "It needs no anticoagulation", "It's only for children"], 1, "Slow, continuous removal is better tolerated."], ["A client on CRRT with citrate reports tingling around the mouth. What should the nurse check?", ["Sodium", "Ionized calcium", "Glucose", "Hemoglobin"], 1, "Citrate binds calcium."], ["Which is a leading cause of death in acute liver failure?", ["Constipation", "Cerebral edema", "Hypertension", "Rash"], 1, "Brain swelling."], ["Which drug is given for bleeding esophageal varices?", ["Octreotide", "Aspirin", "Heparin", "Ibuprofen"], 0, "Octreotide lowers portal blood flow."], ["What must be at the bedside with a balloon tamponade tube?", ["Scissors", "A urinal", "A heating pad", "An incentive spirometer"], 0, "To cut and remove the tube if the airway is blocked."], ["Which finding fits severe pancreatitis?", ["High calcium", "Low calcium", "Low lipase", "Low glucose always"], 1, "Calcium binds to fat breakdown products."]]
      },
      "Critical Care|Chapter 11": {
        notebook: true,
        pdf: '../../files/critical-care/notes/STAT-RN%20CC%20Chapter%2011%20Notes.pdf',
        sprite: '../../files/critical-care/slide-images/STAT-RN%20CC%20Chapter%2011%20Sprite.jpg',
        pptx: '../../files/critical-care/slides/STAT-RN%20CC%20Chapter%2011%20Slides.pptx',
        slides: ["k11-01", "k11-02", "k11-03", "k11-04", "k11-05", "k11-06", "k11-07", "k11-08", "k11-09", "k11-10", "k11-11", "k11-12", "k11-13", "k11-14"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What does a DNR order mean?", ["No treatment at all", "No CPR, but other care continues", "No pain medicine", "No nutrition"], 1, "DNR is about CPR only."], ["When is hospice usually appropriate?", ["At any diagnosis", "Life expectancy of about 6 months or less, focus on comfort", "Only in the last hour", "Only for cancer"], 1, "About 6 months or less, comfort focus."], ["Which drug is commonly used for air hunger at the end of life?", ["Morphine", "Naloxone", "Insulin", "Furosemide only"], 0, "Morphine eases air hunger."], ["What helps a death rattle?", ["Deep suctioning every 10 minutes", "Repositioning and glycopyrrolate", "IV fluids", "Oxygen at 15 L only"], 1, "Repositioning and anticholinergic drugs dry secretions."], ["Who should first discuss organ donation with the family?", ["The bedside nurse alone", "The OPO coordinator", "Housekeeping", "Any visitor"], 1, "The OPO leads the request."], ["Which sign suggests death is near?", ["Warm pink feet", "Mottled skin and Cheyne-Stokes breathing", "High urine output", "Rising alertness"], 1, "These are late signs."], ["What is moral distress?", ["Feeling sick", "Knowing the right thing but being unable to do it", "A type of delirium", "A rule violation"], 1, "A common ICU stress."]]
      }
    };
    const courses = Object.keys(CHAPTERS);
    let sCourse = null, sNum = null;
    try { sCourse = window.localStorage.getItem('statrn-course'); sNum = window.localStorage.getItem('statrn-chapter'); } catch (e) {}
    const course = "Critical Care";
    const flat = [];
    CHAPTERS[course].forEach((p) => p.chapters.forEach((x) => flat.push({ num: x.num, title: x.title, id: x.id, part: p.title.split(' · ').pop() })));
    let idx = st.idx;
    if (idx === undefined) { idx = flat.findIndex((x) => x.num === sNum); if (idx < 0) idx = 0; }
    const cur = flat[idx];
    const key = course + '|' + cur.num;
    const KEY = cur.id || cur.num;
    const FNAME = 'Critical Care ' + cur.num;
    const note = NOTES[key];
    const abs = (u) => { if (!u) return ''; try { return new URL(u, window.location.href).href; } catch (e) { return u; } };
    const WS = {"CC Ch. 1": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%201%20Worksheet.pdf", "CC Ch. 2": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%202%20Worksheet.pdf", "CC Ch. 3": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%203%20Worksheet.pdf", "CC Ch. 4": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%204%20Worksheet.pdf", "CC Ch. 5": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%205%20Worksheet.pdf", "CC Ch. 6": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%206%20Worksheet.pdf", "CC Ch. 7": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%207%20Worksheet.pdf", "CC Ch. 8": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%208%20Worksheet.pdf", "CC Ch. 9": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%209%20Worksheet.pdf", "CC Ch. 10": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%2010%20Worksheet.pdf", "CC Ch. 11": "../../files/critical-care/worksheets/STAT-RN%20CC%20Chapter%2011%20Worksheet.pdf"};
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
    const SECS = {"CC Ch. 1": ["The ICU mindset", "Key hemodynamic numbers", "Arterial lines", "Central lines"], "CC Ch. 2": ["Why and how", "Settings to know", "Alarms", "Preventing complications", "Weaning and extubation"], "CC Ch. 3": ["Acute respiratory failure", "ARDS", "Treating ARDS", "Pneumothorax and chest trauma in the ICU"], "CC Ch. 4": ["Vasopressors and inotropes", "Drips for BP and heart rate", "Sedation and pain", "Paralytics", "ICU delirium"], "CC Ch. 5": ["Cardiogenic shock", "Intra-aortic balloon pump (IABP)", "Cardiac tamponade", "After open-heart surgery", "Aortic dissection"], "CC Ch. 6": ["Rhythms you must know", "Cardiac arrest steps", "Reversible causes: Hs and Ts", "Shocks and pacing", "After the code"], "CC Ch. 7": ["What ECMO does", "VV vs VA ECMO", "The circuit and settings", "Nursing care on ECMO", "Complications and emergencies"], "CC Ch. 8": ["Severe traumatic brain injury", "ICP monitors and external ventricular drains (EVD)", "Lowering ICP", "Status epilepticus in the ICU", "Brain death and donation"], "CC Ch. 9": ["The trauma survey", "Hemorrhage and massive transfusion", "DIC (disseminated intravascular coagulation)", "Multiple organ dysfunction syndrome (MODS)", "Other trauma emergencies"], "CC Ch. 10": ["Kidney failure in the ICU and CRRT", "Acute liver failure", "Upper GI bleeding", "Acute pancreatitis in the ICU"], "CC Ch. 11": ["Goals of care and advance directives", "Comfort care and withdrawal of support", "Organ and tissue donation", "Supporting families", "Caring for yourself"]};
    const secNames = note && note.notebook ? (SECS[KEY] || []) : [];
    const sec = Math.min(st.sec || 0, Math.max(secNames.length - 1, 0));
    const toTop = () => { setTimeout(() => { try { if (this._notesTop) this._notesTop.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 30); };
    const toQuiz = () => { setTimeout(() => { try { const q = document.getElementById('quiz'); if (q) q.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 30); };
    const goSec = (k) => { markSec(k); if (/^#section-/.test(window.location.hash)) { try { window.history.replaceState(null, '', window.location.pathname); } catch (e) {} } try { window.speechSynthesis.cancel(); } catch (e) {} this.setState({ sec: k, speaking: false, termOpen: null, speakMsg: '' }); toTop(); };
    const pill = 'min-height: 44px; padding: 8px 14px; border-radius: 999px; font: inherit; font-size: 14px; line-height: 1.3; text-align: left; cursor: pointer; ';
    const chip = 'min-height: 40px; padding: 6px 12px; border-radius: 999px; font: inherit; font-size: 14px; cursor: pointer; ';
    const secBtn = 'min-height: 48px; padding: 0 20px; border-radius: 8px; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; ';
    const secVals = {};
    for (let k = 0; k < 20; k++) secVals['sec' + k] = secNames.length ? sec === k : true;
    const FLASH = {"CC Ch. 1": [["MAP", "Normal: 70–100 mmHg (goal at least 65) · What it tells you: Pressure pushing blood into organs", 1], ["CVP", "Normal: 2–8 mmHg · What it tells you: Right-side filling (volume)", 1], ["Cardiac output", "Normal: 4–8 L/min · What it tells you: Blood the heart pumps each minute", 1], ["Cardiac index", "Normal: 2.5–4 L/min/m² · What it tells you: Output adjusted for body size", 1], ["PAWP (wedge)", "Normal: 8–12 mmHg · What it tells you: Left-side filling", 1], ["SVR", "Normal: 800–1,200 dynes · What it tells you: How tight the blood vessels are", 1], ["ScvO2", "Normal: 60–80% · What it tells you: Oxygen left in returning blood", 1], ["Low SVR", "vessels too relaxed (sepsis, anaphylaxis). High SVR = vessels squeezed (hypovolemic and cardiogenic shock).", 1], ["Dampened waveform", "check for kinks, clots, air bubbles, or a loose connection.", 2]], "CC Ch. 2": [["Ventilator mode (AC, SIMV, pressure support)", "What it does: How breaths are given · Typical start: AC is common at first", 1], ["Tidal volume", "What it does: Size of each breath · Typical start: 6–8 mL/kg of ideal body weight", 1], ["Ventilator rate", "What it does: Breaths per minute · Typical start: 12–20", 1], ["FiO2", "What it does: Oxygen percent · Typical start: Start high, wean to keep SpO2 92–96%", 1], ["PEEP", "What it does: Pressure kept in the lungs at end of breath; keeps alveoli open · Typical start: 5 cm H2O, higher for ARDS", 1], ["Assist-control (AC)", "every breath, set or triggered, gets the full set volume.", 1], ["SIMV", "set breaths get full volume; extra breaths are the client's own size.", 1], ["Pressure support", "the client starts every breath; used for weaning.", 1], ["High-pressure alarm", "something is blocking airflow.", 2], ["Low-pressure alarm", "air is leaking out.", 2]], "CC Ch. 3": [["BiPAP", "needs an alert client who can protect the airway; watch for vomiting and skin breakdown from the mask.", 0], ["High-flow nasal cannula", "warm, humid oxygen up to about 60 L/min.", 0], ["Permissive hypercapnia", "let CO2 rise a bit to protect the lungs.", 2], ["Tension pneumothorax", "sudden low BP, tracheal shift away from the affected side, absent breath sounds on one side, distended neck veins, rising peak pressures on the ventilator.", 3]], "CC Ch. 4": [["Norepinephrine", "Main effect: Squeezes vessels, raises BP · Key nursing points: First choice in septic shock", 0], ["Vasopressin", "Main effect: Squeezes vessels · Key nursing points: Often added to norepinephrine", 0], ["Epinephrine", "Main effect: Raises HR, contractility and BP · Key nursing points: Anaphylaxis, codes, shock", 0], ["Phenylephrine", "Main effect: Squeezes vessels only · Key nursing points: Can cause reflex slow HR", 0], ["Dopamine", "Main effect: Effects change with dose · Key nursing points: More rhythm problems", 0], ["Dobutamine", "Main effect: Inotrope: helps the heart pump · Key nursing points: Cardiogenic shock, heart failure; may lower BP", 0], ["Milrinone", "Main effect: Inotrope and vessel relaxer · Key nursing points: Heart failure; watch for low BP", 0], ["Nitroglycerin", "chest pain, pulmonary edema; watch for headache and low BP.", 1], ["Nitroprusside", "strong BP drop; risk of cyanide toxicity with long use; protect from light.", 1], ["Esmolol", "short-acting beta blocker for fast HR.", 1], ["Amiodarone", "rhythm control; watch for low BP and slow HR.", 1], ["Hypertensive emergency", "lower the MAP by no more than 25% in the first hour (except in aortic dissection, where BP is lowered faster).", 1], ["RASS (Richmond Agitation-Sedation Scale)", "+4 combative to −5 unarousable; 0 = alert and calm. A common goal is 0 to −2.", 2], ["Propofol", "fast on and off; white milky fluid; watch for low BP, high triglycerides and propofol infusion syndrome; change tubing every 12 hours; strict asepsis.", 2], ["Dexmedetomidine", "light sedation, client stays rousable, no breathing depression; watch for slow HR and low BP.", 2]], "CC Ch. 5": [["Bleeding", "chest tube drainage over 100–200 mL/hr for 2 hours (per orders) needs a call to the surgeon.", 3], ["Low BP", "low volume, poor pumping, or tamponade.", 3], ["Rhythms", "atrial fibrillation is common in the first days; temporary epicardial pacing wires may be in place.", 3], ["Temperature", "rewarm slowly; shivering raises oxygen demand.", 3], ["Glucose", "keep it controlled to lower infection risk.", 3], ["Sternal precautions", "no pushing up with the arms, no lifting over 5–10 lb, hug a pillow to cough.", 3]], "CC Ch. 6": [["Ventricular fibrillation (VF)", "Looks like: Chaotic squiggle, no pulse · First treatment: CPR + defibrillate", 0], ["Pulseless VT", "Looks like: Wide, fast regular, no pulse · First treatment: CPR + defibrillate", 0], ["VT with a pulse (stable)", "Looks like: Wide, fast · First treatment: Amiodarone; synchronized cardioversion if unstable", 0], ["Asystole", "Looks like: Flat line · First treatment: CPR + epinephrine; don't shock", 0], ["PEA", "Looks like: Organized rhythm, no pulse · First treatment: CPR + epinephrine; find the cause", 0], ["SVT", "Looks like: Narrow, very fast (over 150) · First treatment: Vagal maneuvers, adenosine, cardioversion if unstable", 0], ["Symptomatic bradycardia", "Looks like: Slow with low BP or confusion · First treatment: Atropine 1 mg, then pacing or epinephrine/dopamine drip", 0], ["Torsades de pointes", "Looks like: Twisting wide rhythm · First treatment: IV magnesium", 0], ["Hypovolemia", "Tension pneumothorax", 2], ["Hypo- or hyperkalemia", "Thrombosis, pulmonary (PE)", 2], ["Hypothermia", "Thrombosis, coronary (MI)", 2], ["Defibrillation", "pulseless VF/VT.", 3], ["Synchronized cardioversion", "unstable rhythms with a pulse (SVT, AFib with RVR, VT with pulse). Sedate first if possible; make sure sync is on.", 3], ["Transcutaneous pacing", "symptomatic bradycardia not fixed by atropine; check for capture (a pulse with each paced beat).", 3], ["Targeted temperature management", "prevent fever (often keep at or under 37.5°C) for clients who don't wake up.", 4]], "CC Ch. 7": [["Blood flow (L/min)", "How much blood goes through the circuit; oxygen delivery and, on VA, blood pressure support", 2], ["Sweep gas (L/min)", "Gas through the oxygenator; raises sweep = removes more CO2", 2], ["FdO2 (oxygen % of sweep)", "Oxygen added to the blood", 2], ["Check the circuit every hour", "cannula sites, tubing secured, no kinks, color of blood (dark going in, bright red coming out), clots in the oxygenator, pre- and post-oxygenator pressures.", 3], ["Hemolysis", "watch for dark or tea-colored urine, rising plasma free hemoglobin and LDH.", 3], ["Accidental decannulation", "life-threatening bleeding and loss of support. Clamp the circuit, apply direct pressure to the site, call for help, and give blood as ordered.", 4], ["Air in the circuit", "stop or clamp per protocol and call the ECMO specialist immediately.", 4], ["Pump or power failure", "switch to backup or use the hand crank while help comes.", 4], ["Oxygenator failure", "falling post-oxygenator PaO2, clots, rising pressure drop across it; the oxygenator may need to be changed.", 4], ["Weaning", "VV is trialed by turning the sweep off; VA by lowering flow while watching the heart's function on echo.", 4]], "CC Ch. 8": [["Mannitol", "watch serum osmolality and urine output; use a filter; causes diuresis.", 2], ["3% or 23.4% hypertonic saline", "raise sodium to a target; 23.4% via central line only.", 2], ["Nonconvulsive status", "no shaking but not waking up; only seen on EEG.", 3]], "CC Ch. 9": [["Secondary survey", "head-to-toe exam and history (AMPLE: Allergies, Medications, Past history, Last meal, Events).", 0], ["Massive transfusion protocol", "give plasma, platelets and red cells in about a 1:1:1 ratio.", 1], ["Flail chest", "part of the chest moves inward on inspiration (paradoxical). Pain control, oxygen, possible ventilation.", 4], ["Abdominal compartment syndrome", "tight belly, high bladder pressure (over 20 mmHg), low urine output, high airway pressures. May need surgical decompression.", 4], ["Rhabdomyolysis", "dark, tea-colored urine, very high CK, high potassium. Give lots of IV fluids; goal urine about 200–300 mL/hr.", 4]], "CC Ch. 10": [["Anticoagulation", "often citrate in the circuit (watch for low ionized calcium, tingling) or heparin.", 0], ["Hypothermia", "blood cools in the circuit; use a warmer.", 0]], "CC Ch. 11": [["Advance directive", "a living will and a health care power of attorney (the person who decides if the client can't).", 0], ["DNR / DNAR", "no CPR. It doesn't mean \"do not treat\"; other care continues.", 0], ["POLST/MOLST", "a provider order that travels with the client.", 0], ["Death rattle", "reposition, glycopyrrolate or scopolamine; it isn't usually distressing to the client.", 1]]};
    const ls = (k, d) => { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
    const lsSet = (k, v) => { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    const progAll = ls('statrn-progress', {});
    const prog = progAll[KEY] || { secs: [], best: null, total: 0 };
    /* A section counts as read when the student opens it, or reaches the end of the one the page opened with (chapter-extras.js calls STATRN_secEnd). */
    const markSec = (k) => { const all = ls('statrn-progress', {}); const p = all[KEY] || { secs: [], best: null, total: 0 }; if (k < 0 || k >= secNames.length || p.secs.includes(k)) return false; p.secs = p.secs.concat(k); all[KEY] = p; lsSet('statrn-progress', all); return true; };
    window.STATRN_secEnd = () => { if (markSec(sec)) this.setState({ secRead: (st.secRead || 0) + 1 }); };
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
    const PLAIN = {"CC Ch. 1": [["ICU clients change fast, so you watch trends, not single numbers.", "Catching small changes early lets you act before a crisis."], ["Hemodynamic numbers show how well blood is filling, pumping and reaching organs.", "They tell you whether a client needs fluids, a pressor or help for the heart."], ["An arterial line shows the BP with every heartbeat.", "A wrongly leveled transducer gives false numbers, so you zero and level it every time."], ["Central lines go into big veins near the heart.", "They let you give strong drugs safely, but they're a major infection risk."]], "CC Ch. 2": [["A ventilator breathes for a client who can't protect their airway or breathe well enough.", "Checking tube placement right away prevents a deadly misplaced tube."], ["Ventilator settings control breath size, rate, oxygen and pressure.", "Knowing which knob fixes oxygen and which fixes CO2 helps you read the plan."], ["Alarms tell you air is blocked or leaking.", "When in doubt, bag the client with 100% oxygen and get help."], ["Ventilator clients can get pneumonia from secretions.", "Head up, mouth care and daily sedation breaks prevent it."], ["Weaning tests whether the client can breathe alone.", "Stopping a failing trial early keeps the client safe."]], "CC Ch. 3": [["Lungs fail by not getting oxygen in or not getting CO2 out.", "The type of failure tells you whether to give oxygen or support breathing."], ["ARDS is a leaky, stiff lung injury, often from sepsis.", "Oxygen alone won't fix it, which is the clue that it's ARDS."], ["Gentle ventilation and lying face down help ARDS lungs heal.", "Small breaths and proning save lives in severe ARDS."], ["Air trapped around a lung can crush the heart and other lung.", "Low BP with a shifted trachea needs needle decompression right away."]], "CC Ch. 4": [["Pressors squeeze blood vessels; inotropes make the heart pump harder.", "Picking the right drip depends on why the BP is low."], ["Some drips lower BP or slow the heart quickly.", "Lowering BP too fast can cause a stroke, so you go step by step."], ["Pain control comes first, then just enough sedation.", "Lighter sedation means shorter ventilator time and less delirium."], ["Paralytics stop all movement but don't stop pain or awareness.", "A paralyzed client must always be sedated and pain-free."], ["ICU delirium is sudden confusion, sometimes quiet and easy to miss.", "Screening every shift and early mobility help prevent it."]], "CC Ch. 5": [["In cardiogenic shock the heart is too weak to pump.", "Too much fluid makes it worse; the heart needs help pumping."], ["A balloon pump helps the heart rest and feeds the coronary arteries.", "Leg and arm checks catch a balloon that has moved."], ["Fluid around the heart can stop it from filling.", "Low BP, bulging neck veins and quiet heart sounds point to tamponade."], ["After heart surgery, bleeding and rhythm problems are common.", "Watching chest tubes and the monitor catches problems early."], ["An aortic dissection is a tear in the body's biggest artery.", "Lowering BP and heart rate fast keeps the tear from spreading."]], "CC Ch. 6": [["A few rhythms cause cardiac arrest.", "Knowing which ones to shock saves time in a code."], ["Good CPR and timed drugs keep blood moving to the brain.", "Fast, deep compressions with few pauses matter most."], ["Many arrests have a fixable cause.", "Running through the Hs and Ts finds what to treat."], ["Shocks and pacing reset or support the heart's rhythm.", "Sync for unstable clients with a pulse; defibrillate when there's no pulse."], ["After a code, the brain and heart still need protecting.", "Steady oxygen, BP and temperature improve recovery."]], "CC Ch. 7": [["ECMO pumps blood outside the body to add oxygen and remove CO2.", "It buys time for the lungs or heart to heal."], ["VV ECMO helps the lungs; VA ECMO helps the heart and lungs.", "The type tells you what the client's own heart still has to do."], ["Blood flow, sweep gas and oxygen are the main ECMO settings.", "Sweep fixes CO2; flow drives oxygen delivery and support."], ["ECMO clients need blood thinners and hourly checks.", "Bleeding, clots and leg circulation problems are found by watching closely."], ["ECMO emergencies happen fast.", "Clamps, a hand crank and a clear plan at the bedside save lives."]], "CC Ch. 8": [["After a brain injury, the goal is to stop more damage.", "Low BP or low oxygen can hurt the brain more than the first hit."], ["A brain drain measures pressure and removes extra fluid.", "Wrong leveling or forgetting to clamp can drain too much."], ["Head position, sedation and salty fluids lower brain pressure.", "Keeping pressure down protects blood flow to the brain."], ["Seizures that won't stop damage the brain.", "Fast drugs in the right order and EEG monitoring stop them."], ["Brain death is death, confirmed by careful testing.", "Calling the organ team and using clear words helps families."]], "CC Ch. 9": [["A trauma survey checks life threats in a set order.", "Stopping big bleeding first keeps the client alive."], ["Severe bleeding needs blood products in balance.", "Keeping the client warm prevents the deadly triad."], ["In DIC the body clots and bleeds at the same time.", "Oozing from IV sites and low fibrinogen are the clues."], ["After a big illness or injury, organs can fail one by one.", "Early treatment of shock and sepsis prevents this chain."], ["Some trauma injuries hide in the chest, belly or muscles.", "Tea-colored urine or a tight belly needs fast action."]], "CC Ch. 10": [["When kidneys fail in the ICU, a machine cleans the blood slowly all day.", "Slow cleaning is easier on a weak heart and low BP."], ["Sudden liver failure causes confusion, bleeding and low sugar.", "Brain swelling is the big danger, so neuro checks matter."], ["Upper GI bleeds can lose a lot of blood fast.", "Big IVs, blood and the right drugs come before the scope."], ["Severe pancreatitis causes big fluid shifts.", "Early fluids and calcium checks prevent shock and spasms."]], "CC Ch. 11": [["Goals of care say what a client wants if they get very sick.", "A DNR stops CPR, not good nursing care."], ["Comfort care treats pain, breathlessness and fear at the end of life.", "Enough medicine for comfort is right, even if it may shorten life a little."], ["Organs and tissues can save other lives after death.", "Trained organ staff, not the bedside nurse, ask the family."], ["Families need honest updates and a chance to help.", "Feeling included helps families cope with loss."], ["ICU work can wear nurses down.", "Debriefs and support help you stay well and keep caring."]]};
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
      const set = [c[0]].concat(others).sort();
      const opts = window.STATRN_ORDER(c[1], set).map((x) => set[x]);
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
    const qs = note ? note.questions : []; try { window.__statrnPartner = { course: course, curNum: cur.num }; } catch (e) {}
    const sel = st.sel || {};
    const orders = window.STATRN_ORDER.set(qs); // the right answers spread evenly over the letters of this quiz
    const questions = qs.map((q, qi) => {
      const [prompt, opts, correct, rationale] = q;
      const ord = orders[qi]; // display order; answers keep each choice's own index
      const multi = Array.isArray(correct);
      const pick = answers[qi];
      const answered = pick !== undefined;
      const isRight = answered && (multi
        ? (pick.length === correct.length && pick.every((x) => correct.includes(x)))
        : pick === correct);
      if (isRight) right += 1;
      const chosenNow = multi ? (answered ? pick : (sel[qi] || [])) : (answered ? [pick] : []);
      const answerText = ord.map((i, k) => ((multi ? correct.includes(i) : i === correct) ? letters[k] : '')).filter(Boolean).join(', ');
      return {
        number: 'Question ' + (qi + 1) + ' of ' + qs.length + (multi ? ' · Select all that apply' : ''),
        prompt, rationale, answered,
        showCheck: multi && !answered,
        check: () => { if (!answered && (sel[qi] || []).length) { const a = sel[qi].slice().sort(); if (!(a.length === correct.length && a.every((x) => correct.includes(x)))) { const mm = ls('statrn-missed', []); if (!mm.some((m) => m.n === KEY && m.p === prompt)) { mm.push({ n: KEY, p: prompt }); lsSet('statrn-missed', mm); } } this.setState({ answers: { ...answers, [qi]: a } }); } },
        verdict: answered ? (isRight ? 'Correct.' : (multi ? 'Not quite. The answers are ' : 'Not quite. The answer is ') + answerText + '.') : '',
        verdictStyle: isRight ? 'color: #1F7A4D' : 'color: #B3192E',
        options: ord.map((i, k) => {
          const text = opts[i];
          const isCorrect = multi ? correct.includes(i) : i === correct;
          const chosen = chosenNow.includes(i);
          let look = 'border: 1px solid #C5CCD6; background: #FFFFFF;';
          if (answered && isCorrect) look = 'border: 2px solid #1F7A4D; background: #EAF6EF; font-weight: 600;';
          else if (answered && chosen) look = 'border: 2px solid #B3192E; background: #FDECEE;';
          else if (!answered && chosen) look = 'border: 2px solid #0F1B2D; background: #EEF1F5; font-weight: 600;';
          return {
            label: (multi ? (chosen ? '☑ ' : '☐ ') : '') + letters[k] + '. ' + text,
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
      nbK1: key === "Critical Care|Chapter 1",
      nbK2: key === "Critical Care|Chapter 2",
      nbK3: key === "Critical Care|Chapter 3",
      nbK4: key === "Critical Care|Chapter 4",
      nbK5: key === "Critical Care|Chapter 5",
      nbK6: key === "Critical Care|Chapter 6",
      nbK7: key === "Critical Care|Chapter 7",
      nbK8: key === "Critical Care|Chapter 8",
      nbK9: key === "Critical Care|Chapter 9",
      nbK10: key === "Critical Care|Chapter 10",
      nbK11: key === "Critical Care|Chapter 11",
      hasPdf: !!(note && note.pdf),
      hasPptx: !!(note && note.pptx),
      pptxUrl: note && note.pptx ? abs(note.pptx) : '',
      hasSlides: false,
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
