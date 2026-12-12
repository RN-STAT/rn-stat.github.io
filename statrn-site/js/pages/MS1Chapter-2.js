/* MS1Chapter page logic, from design/MS1Chapter.dc.html */
DC.define('MS1Chapter', class Component extends DCLogic {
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
      "Med-Surg I": [
        { title: "Foundations", chapters: [ch("Chapter 1", "Fluids and electrolytes", "MS1 Ch. 1"), ch("Chapter 2", "Acid-base balance and ABGs", "MS1 Ch. 2"), ch("Chapter 3", "Perioperative care", "MS1 Ch. 3")] },
        { title: "Lungs", chapters: [ch("Chapter 4", "Breathing problems I: oxygen, COPD and asthma", "MS1 Ch. 4"), ch("Chapter 5", "Breathing problems II: pneumonia, PE and chest tubes", "MS1 Ch. 5")] },
        { title: "Heart and vessels", chapters: [ch("Chapter 6", "Heart problems I: CAD, MI and heart failure", "MS1 Ch. 6"), ch("Chapter 7", "Heart problems II: blood pressure, rhythms and vessels", "MS1 Ch. 7")] },
        { title: "Kidneys", chapters: [ch("Chapter 8", "Kidney and urinary problems", "MS1 Ch. 8")] },
        { title: "GI and liver", chapters: [ch("Chapter 9", "GI problems I: upper GI and bleeding", "MS1 Ch. 9"), ch("Chapter 10", "GI problems II: liver, pancreas and bowel", "MS1 Ch. 10")] }
      ]
    };
    const NOTES = {
      "Med-Surg I|Chapter 1": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%201%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%201%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%201%20Slides.pptx',
        slides: ["m1-01", "m1-02", "m1-03", "m1-04", "m1-05", "m1-06", "m1-07", "m1-08", "m1-09", "m1-10", "m1-11", "m1-12", "m1-13", "m1-14", "m1-15", "m1-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which finding fits fluid volume excess?", ["Weak, fast pulse", "Crackles and bounding pulse", "Poor skin turgor", "High urine specific gravity"], 1, "Overload causes crackles and a bounding pulse."], ["A client gains 2 kg overnight. About how much fluid is that?", ["200 mL", "500 mL", "1 L", "2 L"], 3, "1 kg equals about 1 liter."], ["Which IV fluid should be avoided in a client with a head injury?", ["0.9% NaCl", "Lactated Ringer's", "0.45% NaCl", "3% NaCl"], 2, "Hypotonic fluid moves into cells and can worsen brain swelling."], ["Which ECG change fits hyperkalemia?", ["U waves", "Tall peaked T waves", "Flat T waves", "ST elevation only"], 1, "Tall, peaked T waves."], ["Which drug protects the heart in severe hyperkalemia?", ["Furosemide", "Calcium gluconate", "Potassium chloride", "Digoxin"], 1, "Calcium gluconate stabilizes the heart muscle."], ["After a thyroidectomy, the client has tingling around the mouth. What should the nurse suspect?", ["High calcium", "Low calcium", "High potassium", "Low sodium"], 1, "The parathyroids can be injured, causing low calcium."], ["How should IV potassium be given?", ["IV push over 1 minute", "Diluted on a pump, never IV push", "IM", "Undiluted through a central line by gravity"], 1, "IV push potassium can stop the heart."]]
      },
      "Med-Surg I|Chapter 2": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%202%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%202%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%202%20Slides.pptx',
        slides: ["m2-01", "m2-02", "m2-03", "m2-04", "m2-05", "m2-06", "m2-07", "m2-08", "m2-09", "m2-10", "m2-11", "m2-12", "m2-13", "m2-14", "m2-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is the normal pH range?", ["7.25–7.35", "7.35–7.45", "7.45–7.55", "7.0–7.5"], 1, "7.35–7.45."], ["pH 7.31, PaCO2 50, HCO3 24. What is this?", ["Metabolic acidosis", "Respiratory acidosis", "Respiratory alkalosis", "Metabolic alkalosis"], 1, "Low pH with high CO2 and normal HCO3."], ["A client has been vomiting for 3 days. Which imbalance is most likely?", ["Metabolic acidosis", "Metabolic alkalosis", "Respiratory acidosis", "Respiratory alkalosis"], 1, "Vomiting loses stomach acid."], ["A client in DKA has deep, fast breathing. What is this called?", ["Cheyne-Stokes", "Kussmaul", "Biot", "Apnea"], 1, "Kussmaul breathing blows off CO2."], ["An anxious client breathing fast has tingling fingers. What is likely?", ["Respiratory alkalosis", "Respiratory acidosis", "Metabolic acidosis", "Normal ABG"], 0, "Hyperventilation lowers CO2."], ["Which serum potassium change goes with acidosis?", ["Low", "High", "No change", "Always normal"], 1, "Acid pushes potassium out of cells."], ["What should the nurse do before drawing a radial ABG?", ["Apply heat for 20 minutes", "Do an Allen test", "Give oxygen", "Have the client hold their breath"], 1, "The Allen test checks blood flow from the ulnar artery."]]
      },
      "Med-Surg I|Chapter 3": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%203%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%203%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%203%20Slides.pptx',
        slides: ["m3-01", "m3-02", "m3-03", "m3-04", "m3-05", "m3-06", "m3-07", "m3-08", "m3-09", "m3-10", "m3-11", "m3-12", "m3-13", "m3-14", "m3-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Who is responsible for explaining the surgery and getting consent?", ["The nurse", "The surgeon", "The anesthesia tech", "The family"], 1, "The surgeon explains; the nurse witnesses."], ["What is the earliest sign of malignant hyperthermia?", ["High fever", "Rising end-tidal CO2", "Rash", "Low heart rate"], 1, "Rising end-tidal CO2 comes first; fever is late."], ["What is the drug for malignant hyperthermia?", ["Naloxone", "Dantrolene", "Flumazenil", "Epinephrine"], 1, "Dantrolene."], ["The client's incision opens and bowel is visible. What should the nurse do first?", ["Push the bowel back", "Cover with sterile saline-soaked gauze", "Have the client sit up straight", "Apply a dry dressing"], 1, "Cover with sterile saline-soaked dressings and call the surgeon."], ["How often should a postop client use the incentive spirometer while awake?", ["Once a shift", "10 times an hour", "Once a day", "Only if short of breath"], 1, "10 times an hour while awake."], ["On postop day 1 the client has a temperature of 100.6°F and crackles. What is most likely?", ["Wound infection", "Atelectasis", "UTI", "DVT"], 1, "Early fever with crackles points to the lungs."], ["Which supplement raises bleeding risk before surgery?", ["Vitamin C", "Ginkgo", "Calcium", "Probiotics"], 1, "Ginkgo, garlic and ginseng raise bleeding risk."]]
      },
      "Med-Surg I|Chapter 4": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%204%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%204%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%204%20Slides.pptx',
        slides: ["m4-01", "m4-02", "m4-03", "m4-04", "m4-05", "m4-06", "m4-07", "m4-08", "m4-09", "m4-10", "m4-11", "m4-12", "m4-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is an early sign of hypoxia?", ["Cyanosis", "Restlessness", "Clubbing", "Slow heart rate"], 1, "Restlessness and anxiety come early; cyanosis is late."], ["Which device delivers an exact oxygen percent?", ["Nasal cannula", "Simple mask", "Venturi mask", "Non-rebreather"], 2, "The Venturi adapter sets the exact percent."], ["What is a common SpO2 goal for a COPD client who retains CO2?", ["100%", "96–98%", "88–92%", "80–84%"], 2, "88–92% for CO2 retainers."], ["An asthma client stops wheezing but is more short of breath and drowsy. What does this mean?", ["Improvement", "Possible respiratory failure", "Normal recovery", "Anxiety"], 1, "A silent chest means little air is moving."], ["Which inhaler should be used first during an asthma attack?", ["Inhaled steroid", "Albuterol", "Montelukast", "Salmeterol alone"], 1, "Albuterol is the rescue drug."], ["What should the client do after using an inhaled steroid?", ["Hold breath for 1 minute", "Rinse the mouth", "Lie flat", "Drink milk"], 1, "Rinsing prevents thrush."], ["Which diet helps a client with COPD?", ["Three large meals", "Small, frequent, high-protein, high-calorie meals", "Low-calorie diet", "Clear liquids only"], 1, "Breathing uses extra calories; large meals crowd the diaphragm."]]
      },
      "Med-Surg I|Chapter 5": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%205%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%205%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%205%20Slides.pptx',
        slides: ["m5-01", "m5-02", "m5-03", "m5-04", "m5-05", "m5-06", "m5-07", "m5-08", "m5-09", "m5-10", "m5-11", "m5-12", "m5-13", "m5-14"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What should be done before the first antibiotic dose for pneumonia?", ["Chest X-ray only", "Sputum culture", "Give acetaminophen", "Start oxygen at 15 L"], 1, "Culture first so the antibiotic doesn't affect the result."], ["Which precautions are needed for suspected TB?", ["Contact", "Droplet", "Airborne with an N95", "Standard only"], 2, "TB is airborne."], ["A postop client suddenly has chest pain, shortness of breath and SpO2 86%. What is the first action?", ["Raise the head of the bed and give oxygen", "Ambulate the client", "Give an antacid", "Massage the legs"], 0, "Suspect PE: raise the head of the bed and give oxygen."], ["Which finding suggests a tension pneumothorax?", ["Trachea shifted away from the injured side", "Bilateral crackles", "Slow heart rate", "Clear breath sounds on both sides"], 0, "Pressure pushes the trachea to the other side."], ["There is continuous bubbling in the water-seal chamber. What does this mean?", ["Normal function", "An air leak", "The lung has re-expanded", "Too much suction"], 1, "Continuous bubbling in water seal means an air leak."], ["The chest tube is pulled out of the chest. What should the nurse do first?", ["Reinsert it", "Cover with sterile gauze taped on three sides", "Clamp the tubing", "Call for an X-ray first"], 1, "A three-sided dressing lets air out but not in."], ["Which finding is a hallmark of ARDS?", ["Low oxygen that doesn't improve with more oxygen", "Wheezing only", "Fever without lung changes", "Normal chest X-ray"], 0, "Refractory hypoxemia."]]
      },
      "Med-Surg I|Chapter 6": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%206%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%206%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%206%20Slides.pptx',
        slides: ["m6-01", "m6-02", "m6-03", "m6-04", "m6-05", "m6-06", "m6-07", "m6-08", "m6-09", "m6-10", "m6-11"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["How many nitroglycerin tablets can be taken for chest pain?", ["1", "Up to 3, 5 minutes apart", "Up to 5", "Unlimited"], 1, "Up to 3 doses, 5 minutes apart."], ["Which lab confirms heart muscle damage?", ["BNP", "Troponin", "Albumin", "Amylase"], 1, "Troponin shows heart muscle injury."], ["A client with chest pain arrives in the ED. What should happen within 10 minutes?", ["Chest X-ray", "12-lead ECG", "Echocardiogram", "Stress test"], 1, "ECG within 10 minutes."], ["Which finding fits left-sided heart failure?", ["Ankle edema", "Crackles in the lungs", "Big liver", "Ascites"], 1, "Left-sided failure backs up into the lungs."], ["A heart failure client gained 3 lb overnight. What should the nurse do?", ["Document it", "Report it as fluid retention", "Encourage more fluids", "Increase sodium"], 1, "2–3 lb in a day means fluid retention."], ["Which drug should not be taken with nitroglycerin?", ["Aspirin", "Sildenafil", "Metoprolol", "Atorvastatin"], 1, "Together they can cause dangerous low BP."], ["Before giving digoxin, the apical pulse is 54. What should the nurse do?", ["Give the dose", "Hold the dose and notify the provider", "Double the dose", "Give it IV"], 1, "Hold digoxin for a pulse under 60."]]
      },
      "Med-Surg I|Chapter 7": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%207%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%207%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%207%20Slides.pptx',
        slides: ["m7-01", "m7-02", "m7-03", "m7-04", "m7-05", "m7-06", "m7-07", "m7-08", "m7-09", "m7-10", "m7-11", "m7-12", "m7-13", "m7-14"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["BP 142/92 on two visits is which category?", ["Normal", "Elevated", "Stage 1", "Stage 2"], 3, "140/90 or higher is stage 2."], ["Which side effect of ACE inhibitors should the nurse teach?", ["Dry cough", "Weight gain", "Hair loss", "High blood sugar"], 0, "ACE inhibitors cause a dry cough."], ["The monitor shows VF, and the client is unresponsive with no pulse. What is the first action?", ["Give adenosine", "Start CPR and defibrillate", "Synchronized cardioversion", "Atropine"], 1, "CPR and defibrillate."], ["Which drug is given rapid IV push for SVT?", ["Atropine", "Adenosine", "Digoxin", "Amiodarone slowly"], 1, "Adenosine, fast with a flush."], ["A client has leg pain when walking that goes away with rest, and cool shiny skin. What is likely?", ["Venous disease", "Arterial disease", "DVT", "Cellulitis"], 1, "Claudication and cool shiny skin are arterial."], ["How should a client with venous insufficiency position the legs?", ["Dangle them", "Elevate them", "Cross them", "Keep them flat always"], 1, "Elevate to help blood return."], ["Which lab monitors warfarin?", ["aPTT", "PT/INR", "Platelets", "Troponin"], 1, "PT/INR monitors warfarin."]]
      },
      "Med-Surg I|Chapter 8": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%208%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%208%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%208%20Slides.pptx',
        slides: ["m8-01", "m8-02", "m8-03", "m8-04", "m8-05", "m8-06", "m8-07", "m8-08", "m8-09", "m8-10", "m8-11", "m8-12"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which client is at risk for prerenal AKI?", ["A client with severe dehydration", "A client with a kidney stone", "A client on gentamicin", "A client with BPH"], 0, "Prerenal means low blood flow to the kidneys."], ["What should be checked before IV contrast?", ["Hemoglobin", "Creatinine", "Troponin", "TSH"], 1, "Contrast can injure weak kidneys."], ["Which lab pattern is common in CKD?", ["Low potassium, high calcium", "High potassium, high phosphorus, low calcium", "Low phosphorus", "High hemoglobin"], 1, "The kidneys can't clear potassium or phosphorus."], ["How does the nurse check an AV fistula?", ["Take BP on that arm", "Feel a thrill and hear a bruit", "Draw labs from it daily", "Apply a tight dressing"], 1, "A thrill and bruit mean blood is flowing."], ["Peritoneal dialysis outflow is cloudy. What should the nurse suspect?", ["Normal finding", "Peritonitis", "Dehydration", "Fluid overload"], 1, "Cloudy outflow means infection."], ["A client has sudden flank pain spreading to the groin. What should the nurse do?", ["Restrict fluids", "Give pain medicine and strain the urine", "Apply ice to the back only", "Ambulate without pain medicine"], 1, "Treat pain and catch the stone."], ["Which laxative should a CKD client avoid?", ["Docusate", "Magnesium citrate", "Fiber", "Water"], 1, "Magnesium builds up when kidneys fail."]]
      },
      "Med-Surg I|Chapter 9": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%209%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%209%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%209%20Slides.pptx',
        slides: ["m9-01", "m9-02", "m9-03", "m9-04", "m9-05", "m9-06", "m9-07", "m9-08", "m9-09", "m9-10", "m9-11", "m9-12", "m9-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which advice helps GERD?", ["Lie down after meals", "Don't eat 2–3 hours before bed", "Drink peppermint tea", "Eat large meals"], 1, "An empty stomach at bedtime means less reflux."], ["Pain is relieved by eating and comes back 2–3 hours later. Which ulcer fits?", ["Gastric", "Duodenal", "Esophageal", "Colonic"], 1, "Duodenal pain eases with food."], ["A client with an ulcer suddenly has severe pain and a rigid belly. What is suspected?", ["Normal digestion", "Perforation", "Constipation", "GERD"], 1, "A rigid belly suggests perforation."], ["Which finding suggests an upper GI bleed?", ["Coffee-ground vomit", "Clay-colored stools", "Green stools", "Clear urine"], 0, "Coffee-ground vomit is digested blood."], ["How is new NG tube placement first confirmed?", ["Listening for air", "X-ray", "Asking the client", "Checking for coughing"], 1, "X-ray first."], ["The TPN bag runs out and the new one isn't ready. What should the nurse hang?", ["Normal saline", "10% dextrose", "Lactated Ringer's", "Nothing"], 1, "10% dextrose prevents low blood sugar."], ["Which teaching prevents dumping syndrome?", ["High-carb meals", "Drink fluids with meals", "Small meals, no fluids with meals, lie down after", "Walk right after eating"], 2, "Slowing food through the gut prevents dumping."]]
      },
      "Med-Surg I|Chapter 10": {
        notebook: true,
        pdf: '../../files/med-surg-1/notes/STAT-RN%20MS1%20Chapter%2010%20Notes.pdf',
        sprite: '../../files/med-surg-1/slide-images/STAT-RN%20MS1%20Chapter%2010%20Sprite.jpg',
        pptx: '../../files/med-surg-1/slides/STAT-RN%20MS1%20Chapter%2010%20Slides.pptx',
        slides: ["m10-01", "m10-02", "m10-03", "m10-04", "m10-05", "m10-06", "m10-07", "m10-08", "m10-09", "m10-10", "m10-11", "m10-12", "m10-13", "m10-14", "m10-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which hepatitis types are spread by blood?", ["A and E", "B and C", "A only", "E only"], 1, "B, C and D spread through blood."], ["A client with cirrhosis has confusion and a flapping hand tremor. Which lab is likely high?", ["Glucose", "Ammonia", "Calcium", "Sodium"], 1, "High ammonia causes encephalopathy."], ["What is the expected effect of lactulose?", ["Constipation", "2–3 soft stools a day", "Lower blood sugar", "Weight gain"], 1, "Lactulose pulls ammonia out in the stool."], ["Which lab rises most specifically in acute pancreatitis?", ["Lipase", "Troponin", "ALT only", "Creatinine"], 0, "Lipase."], ["Which finding suggests a ruptured appendix?", ["Sudden relief of pain", "Pain at the navel", "Low-grade fever only", "Nausea"], 0, "Pain relief can mean the appendix burst."], ["Which describes ulcerative colitis?", ["Skip lesions anywhere in the GI tract", "Continuous inflammation of the colon with bloody diarrhea", "Only the small intestine", "Cured by medicine alone"], 1, "UC is continuous in the colon with bloody stools."], ["A new colostomy stoma looks dark purple. What should the nurse do?", ["Document as normal", "Report it right away", "Apply heat", "Change the pouch size"], 1, "A dark stoma means poor blood flow."]]
      }
    };
    const courses = Object.keys(CHAPTERS);
    let sCourse = null, sNum = null;
    try { sCourse = window.localStorage.getItem('statrn-course'); sNum = window.localStorage.getItem('statrn-chapter'); } catch (e) {}
    const course = "Med-Surg I";
    const flat = [];
    CHAPTERS[course].forEach((p) => p.chapters.forEach((x) => flat.push({ num: x.num, title: x.title, id: x.id, part: p.title.split(' · ').pop() })));
    let idx = st.idx;
    if (idx === undefined) { idx = flat.findIndex((x) => x.num === sNum); if (idx < 0) idx = 0; }
    const cur = flat[idx];
    const key = course + '|' + cur.num;
    const KEY = cur.id || cur.num;
    const FNAME = 'Med-Surg I ' + cur.num;
    const note = NOTES[key];
    const abs = (u) => { if (!u) return ''; try { return new URL(u, window.location.href).href; } catch (e) { return u; } };
    const WS = {"MS1 Ch. 1": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%201%20Worksheet.pdf", "MS1 Ch. 2": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%202%20Worksheet.pdf", "MS1 Ch. 3": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%203%20Worksheet.pdf", "MS1 Ch. 4": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%204%20Worksheet.pdf", "MS1 Ch. 5": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%205%20Worksheet.pdf", "MS1 Ch. 6": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%206%20Worksheet.pdf", "MS1 Ch. 7": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%207%20Worksheet.pdf", "MS1 Ch. 8": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%208%20Worksheet.pdf", "MS1 Ch. 9": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%209%20Worksheet.pdf", "MS1 Ch. 10": "../../files/med-surg-1/worksheets/STAT-RN%20MS1%20Chapter%2010%20Worksheet.pdf"};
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
    const SECS = {"MS1 Ch. 1": ["Fluid volume deficit and excess", "IV fluids", "Sodium (135–145 mEq/L)", "Potassium (3.5–5.0 mEq/L)", "Calcium (9–10.5 mg/dL) and magnesium (1.3–2.1 mEq/L)"], "MS1 Ch. 2": ["Normal values", "The four problems", "Interpreting an ABG step by step", "Signs to recognize", "Nursing care"], "MS1 Ch. 3": ["Before surgery", "Anesthesia basics", "Right after surgery (PACU)", "Preventing postoperative problems", "Pain and early recovery"], "MS1 Ch. 4": ["Respiratory assessment", "Oxygen delivery", "COPD", "Asthma"], "MS1 Ch. 5": ["Pneumonia", "Tuberculosis (TB)", "Pulmonary embolism (PE)", "Pneumothorax and chest tubes", "ARDS (acute respiratory distress syndrome)"], "MS1 Ch. 6": ["Coronary artery disease and angina", "Heart attack (myocardial infarction)", "Heart failure"], "MS1 Ch. 7": ["Hypertension", "Dysrhythmias to know", "Peripheral arterial vs venous disease", "DVT"], "MS1 Ch. 8": ["Acute kidney injury (AKI)", "Chronic kidney disease (CKD)", "Dialysis", "Urinary tract infection and kidney stones"], "MS1 Ch. 9": ["GERD", "Peptic ulcer disease", "GI bleeding", "Nutrition support: NG tubes, tube feeding and TPN"], "MS1 Ch. 10": ["Liver: hepatitis and cirrhosis", "Pancreatitis and gallbladder", "Bowel obstruction and appendicitis", "Inflammatory bowel disease", "Ostomies"]};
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
    const FLASH = {"MS1 Ch. 1": [["Isotonic", "Examples: 0.9% NaCl, Lactated Ringer's · Use: Fluid loss, shock, blood transfusions (NS only) · Watch for: Overload", 1], ["Hypotonic", "Examples: 0.45% NaCl · Use: Cell dehydration (DKA after glucose falls, hypernatremia) · Watch for: Never in head injury or burns (cells swell)", 1], ["Hypertonic", "Examples: 3% NaCl · Use: Severe low sodium · Watch for: Overload; give slowly in ICU", 1], ["Low sodium (hyponatremia)", "confusion, headache, seizures, nausea. Causes: SIADH, too much water, diuretics, vomiting.", 2], ["High sodium (hypernatremia)", "thirst, restlessness, agitation, dry sticky mouth. Causes: dehydration, diabetes insipidus.", 2], ["Low potassium (hypokalemia)", "muscle weakness, leg cramps, constipation, U waves, flat T waves, dysrhythmias. Causes: loop and thiazide diuretics, vomiting, NG suction.", 3], ["High potassium (hyperkalemia)", "tall peaked T waves, wide QRS, dysrhythmias, weakness. Causes: kidney failure, ACE inhibitors, spironolactone, crushed cells (burns, crush injury), acidosis.", 3], ["Low calcium", "tingling around the mouth, muscle cramps, Chvostek sign (cheek tap → face twitch), Trousseau sign (BP cuff → hand spasm), seizures, long QT. Common after thyroid or parathyroid surgery.", 4], ["High calcium", "weakness, constipation, kidney stones, confusion. Causes: cancer, hyperparathyroidism.", 4], ["Low magnesium", "tremors, hyperactive reflexes, torsades. Common with alcohol use disorder. Low K often won't correct until magnesium is fixed.", 4], ["High magnesium", "low reflexes, slow breathing, low BP (kidney failure, too much IV magnesium).", 4]], "MS1 Ch. 2": [["Respiratory acidosis", "pH: Low · Main change: CO2 high · Common causes: Hypoventilation: COPD, opioid overdose, sedation, weak breathing muscles", 1], ["Respiratory alkalosis", "pH: High · Main change: CO2 low · Common causes: Hyperventilation: anxiety, pain, early PE, high altitude", 1], ["Metabolic acidosis", "pH: Low · Main change: HCO3 low · Common causes: DKA, kidney failure, diarrhea, lactic acidosis (shock, sepsis)", 1], ["Metabolic alkalosis", "pH: High · Main change: HCO3 high · Common causes: Vomiting, NG suction, too much antacid, diuretics", 1], ["Acidosis", "drowsiness, confusion, headache, high potassium, dysrhythmias. Metabolic acidosis brings Kussmaul breathing (deep and fast) as the lungs blow off CO2.", 3], ["Alkalosis", "tingling, muscle twitching, dizziness, low potassium and low calcium symptoms.", 3]], "MS1 Ch. 3": [["Informed consent", "the surgeon explains and gets consent. The nurse witnesses the signature and checks the client understands. Never get consent after sedating drugs.", 0], ["General", "unconscious; risk of airway problems, aspiration, and malignant hyperthermia.", 1], ["Malignant hyperthermia", "a rare inherited reaction to some anesthetic gases and succinylcholine. First sign: rising end-tidal CO2, then jaw rigidity, fast heart rate, and a late high fever. Treat with dantrolene, stop the triggering drug, and cool.", 1], ["Spinal and epidural", "watch for low BP and a spinal headache (keep flat if ordered, fluids, caffeine; blood patch if severe).", 1], ["Moderate sedation", "monitor breathing and oxygen closely; have reversal agents (naloxone, flumazenil).", 1], ["Airway first", "position on the side if not fully awake, watch for snoring (airway obstruction), give oxygen.", 2], ["Atelectasis / pneumonia", "When: Days 1–2 / 3–5 · Signs: Low-grade fever, crackles, low oxygen · Prevention or action: Incentive spirometer 10 times an hour while awake, cough, walk early", 3], ["DVT / PE", "When: Days 3–14 · Signs: Calf pain and swelling / sudden shortness of breath, chest pain · Prevention or action: Walk, compression devices, blood thinners", 3], ["Wound infection", "When: Days 3–6 · Signs: Red, warm, drainage, fever · Prevention or action: Hand hygiene, clean dressing technique", 3], ["Dehiscence / evisceration", "When: Days 5–10 · Signs: Wound opens / organs come out · Prevention or action: Cover with sterile saline-soaked dressing, knees bent (low Fowler), call the surgeon", 3], ["Paralytic ileus", "When: Days 1–3 · Signs: No bowel sounds, bloating, vomiting · Prevention or action: Walk, NPO, NG tube if ordered", 3], ["Urinary retention", "When: First 8 hours · Signs: No void, bladder distension · Prevention or action: Void within 6–8 hours; bladder scan", 3]], "MS1 Ch. 4": [["Nasal cannula", "Flow: 1–6 L/min · About how much oxygen: 24–44%", 1], ["Simple face mask", "Flow: 5–10 L/min (at least 5) · About how much oxygen: 40–60%", 1], ["Venturi mask", "Flow: Set by the adapter · About how much oxygen: Exact 24–60%; good for COPD", 1], ["Non-rebreather", "Flow: 10–15 L/min, bag stays inflated · About how much oxygen: Up to about 90%", 1], ["High-flow nasal cannula", "Flow: Up to 60 L/min · About how much oxygen: Up to 100%, heated and humidified", 1], ["Rescue", "short-acting beta-agonist (albuterol). Control: inhaled corticosteroids, long-acting beta-agonists (never alone in asthma), leukotriene blockers.", 3], ["Status asthmaticus", "severe attack not relieved by usual treatment. Oxygen, continuous nebulizers, IV steroids; be ready for intubation.", 3]], "MS1 Ch. 5": [["Airborne isolation", "negative-pressure room, N95 for staff, surgical mask on the client when leaving the room.", 1], ["Pneumothorax", "air in the pleural space collapses the lung. Sudden sharp chest pain, short of breath, absent breath sounds on that side.", 3]], "MS1 Ch. 6": [["Stable angina", "chest pain with exertion, relieved by rest or nitroglycerin.", 0], ["Unstable angina", "pain at rest or getting worse; treat like a heart attack.", 0], ["Nitroglycerin", "1 tablet or spray under the tongue every 5 minutes, up to 3 doses; call 911 if pain isn't better 5 minutes after the first dose. Sit down (it drops BP). Headache is common.", 0], ["Acute pulmonary edema", "sit upright with legs down, oxygen, IV furosemide, nitroglycerin; watch potassium.", 2]], "MS1 Ch. 7": [["Hypertensive emergency", "very high BP (often over 180/120) with organ damage (chest pain, stroke signs, kidney injury). Lower it slowly with IV drugs: no more than about 25% in the first hour.", 0], ["Sinus bradycardia", "What you see: Under 60, regular · Nurse does: Treat only if symptoms: atropine, pacing", 1], ["Sinus tachycardia", "What you see: Over 100, regular · Nurse does: Treat the cause (pain, fever, bleeding, fear)", 1], ["SVT", "What you see: Very fast, narrow, regular · Nurse does: Vagal maneuvers, adenosine rapid IV push with a flush", 1], ["Atrial fibrillation", "What you see: Irregularly irregular, no P waves · Nurse does: Rate control, anticoagulant (stroke risk), cardioversion if unstable", 1], ["Ventricular tachycardia", "What you see: Wide, fast · Nurse does: Pulse: amiodarone, cardioversion; no pulse: CPR + defibrillate", 1], ["Ventricular fibrillation", "What you see: Chaotic, no pulse · Nurse does: CPR and defibrillate now, epinephrine", 1], ["Asystole", "What you see: Flat line · Nurse does: CPR, epinephrine; don't shock", 1], ["Heparin", "monitor aPTT; antidote protamine sulfate. Warfarin: monitor PT/INR (goal often 2–3); antidote vitamin K; steady vitamin K intake (leafy greens).", 3]], "MS1 Ch. 8": [["Hemodialysis", "through an AV fistula or graft.", 2], ["Peritoneal dialysis", "fluid in and out of the belly.", 2], ["UTI", "burning, frequency, urgency, cloudy urine. Older adults may show only confusion or falls.", 3], ["Pyelonephritis", "fever, flank pain, costovertebral angle tenderness.", 3], ["Kidney stones", "sudden severe flank pain that spreads to the groin, blood in urine, nausea.", 3], ["Benign prostatic hyperplasia (BPH)", "weak stream, hesitancy, retention. After TURP, continuous bladder irrigation keeps clots out; urine should be light pink. Bright red with clots = report.", 3]], "MS1 Ch. 9": [["Upper GI bleed", "vomiting blood (bright red or coffee-ground), black tarry stools (melena).", 2], ["Lower GI bleed", "bright red blood from the rectum.", 2], ["NG tube placement", "confirmed first by X-ray; afterward, check pH of aspirate (stomach 5 or below) and mark the tube.", 3], ["Tube feeding", "head of bed 30–45 degrees during and for 30–60 minutes after; flush with 30 mL water before and after meds and every 4 hours; check residuals per policy.", 3], ["Dumping syndrome", "weakness, sweating, fast heart rate after meals. Small meals, low carbs, high protein and fat, no fluids with meals, lie down after eating.", 3], ["TPN", "through a central line; check blood sugar often; never stop suddenly (low sugar) — if the bag runs out, hang 10% dextrose; change the tubing and bag every 24 hours; strict sterile technique.", 3]], "MS1 Ch. 10": [["Hepatitis A and E", "fecal-oral (food, water). B, C and D: blood and body fluids. Vaccines exist for A and B.", 0], ["Cirrhosis", "scarring from alcohol, hepatitis, fatty liver.", 0], ["Hepatic encephalopathy", "high ammonia → confusion, asterixis (flapping hand tremor). Treat with lactulose (goal 2–3 soft stools a day) and rifaximin.", 0], ["Esophageal varices", "can bleed heavily. Avoid straining, coughing, alcohol, NSAIDs. Treat bleeding with octreotide, banding.", 0], ["Paracentesis", "have the client void first; watch for low BP after fluid removal.", 0], ["Acute pancreatitis", "causes = gallstones and alcohol. Severe upper belly pain spreading to the back, worse lying flat, better leaning forward; nausea.", 1], ["Cholecystitis", "right upper belly pain after fatty meals, spreading to the right shoulder; Murphy sign. Treat with surgery (laparoscopic).", 1], ["Small bowel obstruction", "cramping pain, vomiting early (may smell like stool), distension, high-pitched then absent bowel sounds.", 2], ["Large bowel obstruction", "slower, distension, constipation, vomiting later.", 2], ["Appendicitis", "pain starts near the navel then moves to the right lower quadrant (McBurney point), fever, nausea. No heat, no laxatives, no enemas (risk of rupture). Sudden pain relief can mean rupture.", 2], ["Ileostomy", "liquid output, irritating to skin, risk of dehydration. Colostomy: more formed stool the further along the colon.", 4]]};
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
    const PLAIN = {"MS1 Ch. 1": [["The body can have too little or too much fluid, and the signs are close to opposites.", "Daily weight is your best clue: one kilogram up overnight is about a liter of fluid."], ["IV fluids either stay in the blood, move into cells, or pull water out of cells.", "Picking the wrong type can swell a brain or flood the lungs."], ["Sodium controls water in and out of brain cells.", "Too low or too high causes confusion and seizures, so you fix it slowly."], ["Potassium keeps the heart beating in rhythm.", "Small changes cause deadly rhythms, so you never IV push it and watch the ECG."], ["Calcium and magnesium calm nerves and muscles.", "Low levels cause twitching and seizures, especially after thyroid surgery or in alcohol use."]], "MS1 Ch. 2": [["Blood has a narrow normal pH, kept in check by the lungs and kidneys.", "Knowing three numbers lets you read any blood gas."], ["Acid-base problems come from breathing or from the body's chemistry.", "The cause points you to the fix: help breathing, or treat the illness behind it."], ["Read the pH first, then see which value matches it.", "A step-by-step method keeps you from guessing on exams and at the bedside."], ["Acidosis makes people drowsy; alkalosis makes them tingly and twitchy.", "Acidosis also raises potassium, which can change fast once you treat it."], ["Treatment is about fixing the cause, not the number.", "Better breathing fixes respiratory problems; insulin, fluids or dialysis fix metabolic ones."]], "MS1 Ch. 3": [["Getting ready for surgery means consent, fasting, med review and teaching.", "Catching a blood thinner or a confused client before surgery prevents serious harm."], ["Anesthesia puts people to sleep or numbs part of the body, with its own risks.", "Malignant hyperthermia starts with rising CO2, and dantrolene must be close by."], ["Right after surgery the focus is airway, breathing and bleeding.", "A fast pulse with dropping BP after surgery can mean hidden bleeding."], ["Most problems after surgery show up on predictable days.", "Breathing exercises and walking prevent the most common complications."], ["Good pain control helps people breathe deeply and walk.", "Over-sedation comes before slowed breathing, so a sleepy patient is a warning."]], "MS1 Ch. 4": [["You check breathing rate, oxygen level, effort and lung sounds.", "Restlessness and confusion often show low oxygen before the numbers do."], ["Different devices give different amounts of oxygen.", "Choosing the right device gives enough oxygen without too much in COPD."], ["COPD is long-term lung damage, mostly from smoking.", "Pursed-lip breathing, good positioning and quitting smoking help clients breathe easier."], ["Asthma is airway tightening that comes and goes with triggers.", "The rescue inhaler comes first, and a quiet chest can mean a dangerous attack."]], "MS1 Ch. 5": [["Pneumonia is infection in the lungs.", "Older adults may only be confused, and you culture before the first antibiotic."], ["TB spreads through the air and needs months of medicine.", "An N95 and a negative-pressure room protect you and everyone else."], ["A clot can travel to the lungs and block blood flow.", "Sudden trouble breathing after surgery or bed rest is a PE until proven otherwise."], ["Air in the chest can collapse the lung, and a chest tube lets it out.", "Knowing normal versus problem bubbling keeps the tube working safely."], ["ARDS is a severe lung injury where oxygen doesn't help much.", "These clients need ventilator support and sometimes lying on their stomach."]], "MS1 Ch. 6": [["Narrow heart arteries cause chest pain with effort.", "Nitro, given the right way, eases the pain, but not with erectile dysfunction drugs."], ["A heart attack is a blocked artery killing heart muscle.", "Every minute counts, so the ECG, aspirin and the cath lab happen fast."], ["A weak heart backs fluid into the lungs or the body.", "Daily weights catch fluid buildup early, before the client can't breathe."]], "MS1 Ch. 7": [["High blood pressure usually has no symptoms but damages organs over time.", "Very high BP with organ damage is an emergency, but you lower it slowly."], ["Abnormal heart rhythms range from harmless to deadly.", "Look at the patient first; then shock VF, push adenosine for SVT, and anticoagulate AFib."], ["Artery disease starves the legs of blood; vein disease pools blood in them.", "Arterial legs hang down, venous legs go up, and the ulcers look different."], ["A clot in a leg vein can travel to the lungs.", "Blood thinners need the right lab checks, and you never rub the leg."]], "MS1 Ch. 8": [["Kidneys can fail suddenly from low blood flow, damage or blockage.", "Watching urine output and creatinine catches injury early."], ["Long-term kidney failure lets potassium, phosphorus and fluid build up.", "Diet limits and the right meds prevent heart rhythm and bone problems."], ["Dialysis cleans the blood through a fistula or through the belly.", "Protect the fistula arm, and report cloudy peritoneal fluid right away."], ["Urine infections and stones are common and painful.", "In older adults a UTI may only show as confusion, and stones need pain control first."]], "MS1 Ch. 9": [["Acid backs up into the food pipe and causes heartburn.", "Simple habits and a PPI before breakfast prevent damage."], ["Ulcers are sores in the stomach or upper intestine, often from H. pylori or NSAIDs.", "Sudden severe pain with a hard belly means a hole, which is a surgery emergency."], ["Bleeding in the gut shows as dark vomit, black stools or red blood.", "Heart rate rises before blood pressure falls, so you act early."], ["Feeding tubes and IV nutrition keep people fed when they can't eat.", "Correct tube placement and steady blood sugar on TPN prevent serious harm."]], "MS1 Ch. 10": [["The liver can be inflamed by viruses or scarred by alcohol and fat.", "Confusion in cirrhosis means high ammonia, and lactulose should cause loose stools."], ["The pancreas and gallbladder flare up from gallstones and alcohol.", "Pain to the back with high lipase means pancreatitis."], ["The bowel can get blocked, and the appendix can burst.", "No heat or laxatives with belly pain until appendicitis is ruled out."], ["Crohn's and ulcerative colitis are long-term gut inflammation.", "Where it is and the stool type tell you which one you're dealing with."], ["An ostomy brings the bowel out to the belly wall.", "A pink, moist stoma is healthy; dark purple means poor blood flow."]]};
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
      nbM1: key === "Med-Surg I|Chapter 1",
      nbM2: key === "Med-Surg I|Chapter 2",
      nbM3: key === "Med-Surg I|Chapter 3",
      nbM4: key === "Med-Surg I|Chapter 4",
      nbM5: key === "Med-Surg I|Chapter 5",
      nbM6: key === "Med-Surg I|Chapter 6",
      nbM7: key === "Med-Surg I|Chapter 7",
      nbM8: key === "Med-Surg I|Chapter 8",
      nbM9: key === "Med-Surg I|Chapter 9",
      nbM10: key === "Med-Surg I|Chapter 10",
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

