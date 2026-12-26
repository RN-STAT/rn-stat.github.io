/* MS2Chapter page logic, from design/MS2Chapter.dc.html */
DC.define('MS2Chapter', class Component extends DCLogic {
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
      "Med-Surg II": [
        { title: "Hormones", chapters: [ch("Chapter 1", "Diabetes", "MS2 Ch. 1"), ch("Chapter 2", "Thyroid, adrenal and pituitary", "MS2 Ch. 2")] },
        { title: "Brain and nerves", chapters: [ch("Chapter 3", "Neuro assessment, ICP and head injury", "MS2 Ch. 3"), ch("Chapter 4", "Stroke and seizures", "MS2 Ch. 4"), ch("Chapter 5", "Spinal cord injury and chronic neuro diseases", "MS2 Ch. 5")] },
        { title: "Cancer and immune", chapters: [ch("Chapter 6", "Cancer care and oncologic emergencies", "MS2 Ch. 6"), ch("Chapter 7", "Immune disorders and transfusions", "MS2 Ch. 7")] },
        { title: "Bones and skin", chapters: [ch("Chapter 8", "Musculoskeletal care", "MS2 Ch. 8"), ch("Chapter 9", "Burns and skin care", "MS2 Ch. 9")] },
        { title: "Emergencies", chapters: [ch("Chapter 10", "Shock, sepsis and emergencies", "MS2 Ch. 10")] }
      ]
    };
    const NOTES = {
      "Med-Surg II|Chapter 1": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%201%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%201%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%201%20Slides.pptx',
        slides: ["s1-01", "s1-02", "s1-03", "s1-04", "s1-05", "s1-06", "s1-07", "s1-08", "s1-09", "s1-10", "s1-11", "s1-12", "s1-13", "s1-14", "s1-15", "s1-16", "s1-17"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which insulin is given IV in DKA?", ["Glargine", "NPH", "Regular", "Detemir"], 2, "Regular insulin is the standard IV insulin for DKA drips."], ["When mixing regular and NPH, which is drawn up first?", ["NPH", "Regular", "Either", "They can't be mixed"], 1, "Clear before cloudy."], ["A client's glucose is 58 and they are alert. What should the nurse give?", ["15 g of fast carbs", "Glucagon IM", "A full meal", "Regular insulin"], 0, "Rule of 15 for an alert client."], ["Which finding fits DKA?", ["Glucose 900, no ketones", "Fruity breath and Kussmaul breathing", "Low glucose", "Alkalosis"], 1, "Ketones cause fruity breath and Kussmaul breathing."], ["What should the nurse check before starting an insulin drip in DKA?", ["Calcium", "Potassium", "Sodium only", "Hemoglobin"], 1, "Insulin can drop potassium dangerously."], ["Which insulin has no peak?", ["Lispro", "Regular", "NPH", "Glargine"], 3, "Glargine is peakless."], ["Which foot-care teaching is correct?", ["Walk barefoot at home", "Soak feet daily for an hour", "Check feet daily with a mirror", "Cut nails in a curve"], 2, "Daily checks catch wounds early."]]
      },
      "Med-Surg II|Chapter 2": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%202%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%202%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%202%20Slides.pptx',
        slides: ["s2-01", "s2-02", "s2-03", "s2-04", "s2-05", "s2-06", "s2-07", "s2-08", "s2-09", "s2-10", "s2-11", "s2-12", "s2-13", "s2-14", "s2-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which labs fit primary hypothyroidism?", ["Low TSH, high T4", "High TSH, low T4", "Normal TSH", "High TSH, high T4"], 1, "The pituitary pushes harder when T4 is low."], ["How should levothyroxine be taken?", ["With dinner", "On an empty stomach in the morning", "With calcium", "Only when tired"], 1, "Food and minerals block absorption."], ["After a thyroidectomy, what must be at the bedside?", ["Insulin", "A tracheostomy kit", "A urinary catheter", "Heparin"], 1, "Swelling can block the airway."], ["Which finding fits Addison disease?", ["High sodium", "Low BP, low sodium, high potassium", "Moon face", "High glucose"], 1, "Too little aldosterone and cortisol."], ["Which teaching is key for long-term steroids?", ["Stop them when you feel better", "Never stop them suddenly", "Take them at bedtime only", "Double the dose if you miss one"], 1, "Stopping suddenly can cause adrenal crisis."], ["A client after head injury has huge amounts of dilute urine and high sodium. What is likely?", ["SIADH", "Diabetes insipidus", "DKA", "Addison disease"], 1, "No ADH means water pours out."], ["What is the main treatment for SIADH?", ["Lots of IV fluids", "Fluid restriction", "Insulin", "Potassium"], 1, "Restricting fluid raises sodium."]]
      },
      "Med-Surg II|Chapter 3": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%203%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%203%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%203%20Slides.pptx',
        slides: ["s3-01", "s3-02", "s3-03", "s3-04", "s3-05", "s3-06", "s3-07", "s3-08", "s3-09", "s3-10", "s3-11", "s3-12"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is the earliest sign of rising ICP?", ["Slow heart rate", "Change in level of consciousness", "Fixed pupils", "High BP"], 1, "LOC changes first."], ["A GCS of 7 means what?", ["Normal", "Mild injury", "Protect the airway", "Brain death"], 2, "8 or less: intubate."], ["Which is the Cushing triad?", ["Low BP, fast HR, fast breathing", "High systolic BP with wide pulse pressure, slow HR, irregular breathing", "Fever, rash, stiff neck", "Low BP, slow HR, low temp"], 1, "These are late signs of high ICP."], ["How should the head of the bed be positioned for high ICP?", ["Flat", "30 degrees, head midline", "Trendelenburg", "90 degrees with neck flexed"], 1, "HOB 30 degrees with the head midline helps drainage."], ["A client is knocked out briefly, wakes up and talks, then quickly declines. What is likely?", ["Concussion", "Epidural hematoma", "Chronic subdural", "Meningitis"], 1, "The lucid interval is classic for an epidural bleed."], ["Clear fluid drains from the nose after head trauma. What should the nurse do?", ["Suction the nose", "Test for glucose and avoid nasal tubes", "Pack the nose", "Insert an NG tube"], 1, "CSF contains glucose; nasal tubes can enter the brain."], ["Which precautions are used for bacterial meningitis?", ["Contact", "Droplet", "Airborne", "Standard only"], 1, "Droplet for the first 24 hours of antibiotics."]]
      },
      "Med-Surg II|Chapter 4": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%204%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%204%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%204%20Slides.pptx',
        slides: ["s4-01", "s4-02", "s4-03", "s4-04", "s4-05", "s4-06", "s4-07", "s4-08", "s4-09", "s4-10", "s4-11", "s4-12", "s4-13", "s4-14", "s4-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is the first test for a suspected stroke?", ["MRI with contrast", "CT without contrast", "EEG", "Lumbar puncture"], 1, "Rule out bleeding first."], ["What BP is needed before a clot-buster for ischemic stroke?", ["Under 140/90", "Under 185/110", "Over 200 systolic", "BP doesn't matter"], 1, "Under 185/110."], ["A client with a right-brain stroke is most likely to show what?", ["Aphasia", "Impulsive behavior and left neglect", "Right-sided weakness", "Slow, cautious behavior"], 1, "Right-brain strokes cause impulsiveness and left neglect."], ["Before a stroke client eats or takes pills, what is needed?", ["Blood glucose", "A swallow screen", "A chest X-ray", "A urine test"], 1, "Aspiration is a big risk."], ["During a tonic-clonic seizure, what should the nurse do?", ["Put a tongue blade in the mouth", "Restrain the arms", "Turn the client on their side and time it", "Give water"], 2, "Side-lying keeps the airway open."], ["A seizure has lasted 6 minutes. What is expected?", ["Wait it out", "IV lorazepam", "Oral phenytoin", "Ice packs"], 1, "Over 5 minutes is status epilepticus."], ["On which side should a stroke client use a cane?", ["The weak side", "The strong side", "Either", "Canes aren't used"], 1, "The cane goes on the strong side."]]
      },
      "Med-Surg II|Chapter 5": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%205%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%205%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%205%20Slides.pptx',
        slides: ["s5-01", "s5-02", "s5-03", "s5-04", "s5-05", "s5-06", "s5-07", "s5-08", "s5-09", "s5-10", "s5-11", "s5-12", "s5-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which injury level is most likely to need a ventilator?", ["C3", "T10", "L2", "S1"], 0, "Injuries at C4 or higher affect the diaphragm."], ["Which signs fit neurogenic shock?", ["High BP, fast HR", "Low BP, slow HR, warm dry skin", "Fever and rash", "Cold clammy skin and fast HR"], 1, "Loss of sympathetic tone causes low BP and slow HR."], ["A client with a T4 injury has BP 210/110 and a pounding headache. What is the first action?", ["Lay the client flat", "Sit the client up", "Give acetaminophen", "Call the family"], 1, "Sitting up lowers BP while you find the trigger."], ["What is the most common trigger for autonomic dysreflexia?", ["Hunger", "A full bladder", "Bright lights", "Low glucose"], 1, "Check the bladder and catheter first."], ["Which pattern fits myasthenia gravis?", ["Weakness that improves with activity", "Weakness that worsens with activity and improves with rest", "Ascending paralysis", "Resting tremor"], 1, "Muscles tire with use in MG."], ["Which drug is used for Parkinson disease?", ["Pyridostigmine", "Carbidopa-levodopa", "IVIG", "Phenytoin"], 1, "It replaces dopamine."], ["What is the priority assessment in Guillain-Barré syndrome?", ["Skin color", "Breathing (vital capacity)", "Bowel sounds", "Pupil size"], 1, "Ascending weakness can stop breathing."]]
      },
      "Med-Surg II|Chapter 6": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%206%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%206%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%206%20Slides.pptx',
        slides: ["s6-01", "s6-02", "s6-03", "s6-04", "s6-05", "s6-06", "s6-07", "s6-08", "s6-09", "s6-10", "s6-11", "s6-12", "s6-13", "s6-14", "s6-15", "s6-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A client getting chemo has a temperature of 101°F (38.3°C). What is the priority?", ["Recheck in 4 hours", "Draw cultures and start antibiotics quickly", "Give a cool bath", "Encourage fluids only"], 1, "Assume a client on chemo may be neutropenic. One temperature of 38.3°C (101°F) or higher, or 38.0°C (100.4°F) or higher for 1 hour, is neutropenic fever. It is an emergency: draw cultures and start antibiotics within 1 hour."], ["Which teaching fits low platelets?", ["Use a soft toothbrush and electric razor", "Take aspirin for pain", "Floss hard daily", "Use a straight razor"], 0, "Prevent bleeding from minor trauma."], ["A sealed radiation implant falls out. What should the nurse do?", ["Pick it up with gloved hands", "Use long-handled forceps and a lead container", "Throw it in the trash", "Leave it until morning"], 1, "Time, distance and shielding."], ["Which labs fit tumor lysis syndrome?", ["Low potassium", "High potassium, phosphorus and uric acid, low calcium", "High calcium", "Low uric acid"], 1, "Cell contents spill into the blood."], ["A client with lung cancer has a swollen face and neck veins. What is likely?", ["Tumor lysis", "Superior vena cava syndrome", "Hypercalcemia", "Neutropenia"], 1, "The tumor blocks blood return from the upper body."], ["A client with breast cancer reports new back pain. What should the nurse suspect?", ["Muscle strain", "Spinal cord compression", "Kidney stones", "Anxiety"], 1, "Act fast to save function."], ["When should antiemetics be given for chemo?", ["Only after vomiting", "Before chemo starts", "The next day", "Never with chemo"], 1, "Prevention works better than treatment."]]
      },
      "Med-Surg II|Chapter 7": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%207%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%207%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%207%20Slides.pptx',
        slides: ["s7-01", "s7-02", "s7-03", "s7-04", "s7-05", "s7-06", "s7-07", "s7-08", "s7-09", "s7-10", "s7-11", "s7-12", "s7-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is the first drug for anaphylaxis?", ["Diphenhydramine", "Epinephrine IM", "Prednisone", "Albuterol"], 1, "Epinephrine opens the airway and raises BP."], ["A client with a latex allergy should be asked about allergies to which food?", ["Apples", "Bananas", "Rice", "Chicken"], 1, "Bananas cross-react with latex."], ["When does a CD4 count define AIDS?", ["Under 200", "Under 500", "Over 1,000", "Under 800"], 0, "Under 200 is AIDS."], ["Which teaching fits lupus?", ["Sunbathe daily", "Protect your skin from the sun", "Stop hydroxychloroquine when well", "Avoid all exercise"], 1, "Sun can trigger flares."], ["Which IV fluid is used with blood?", ["D5W", "Lactated Ringer's", "0.9% normal saline", "Any fluid"], 2, "Other fluids can damage red cells."], ["During a transfusion, the client has chills and flank pain. What is the first action?", ["Slow the rate", "Stop the transfusion", "Give acetaminophen and continue", "Raise the legs"], 1, "Flank pain suggests a hemolytic reaction."], ["When must PEP be started after an HIV exposure?", ["Within 72 hours", "Within 2 weeks", "Within 30 days", "Only if symptoms start"], 0, "Sooner is better, within 72 hours."]]
      },
      "Med-Surg II|Chapter 8": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%208%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%208%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%208%20Slides.pptx',
        slides: ["s8-01", "s8-02", "s8-03", "s8-04", "s8-05", "s8-06", "s8-07", "s8-08", "s8-09", "s8-10", "s8-11", "s8-12", "s8-13", "s8-14", "s8-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is the earliest sign of compartment syndrome?", ["Absent pulse", "Pain out of proportion and with passive stretch", "Warm skin", "Bruising"], 1, "A lost pulse is a late sign."], ["How should a limb with suspected compartment syndrome be positioned?", ["Well above the heart", "At heart level", "Below the waist", "In traction"], 1, "Raising it can cut blood flow further."], ["A client with a femur fracture becomes confused, short of breath, and has petechiae. What is likely?", ["Compartment syndrome", "Fat embolism", "DVT", "Anxiety"], 1, "Classic fat embolism signs after a long bone fracture."], ["Which action is correct after a posterior hip replacement?", ["Cross the legs to sleep", "Use an abduction pillow", "Sit in a low chair", "Bend to tie shoes"], 1, "It keeps the leg apart and the hip in place."], ["How should traction weights be kept?", ["Resting on the floor", "Hanging freely", "Removed for meals", "Tied to the bed"], 1, "Weights must hang freely to work."], ["What teaching fits alendronate?", ["Take with food", "Stay upright for 30 minutes after", "Lie down after", "Take with milk at bedtime"], 1, "Prevents esophagus injury."], ["Which finding fits rheumatoid arthritis?", ["Morning stiffness for over an hour in both hands", "Hip pain on one side after walking", "Big toe pain after alcohol", "No body symptoms"], 0, "RA is symmetric with long morning stiffness."]]
      },
      "Med-Surg II|Chapter 9": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%209%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%209%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%209%20Slides.pptx',
        slides: ["s9-01", "s9-02", "s9-03", "s9-04", "s9-05", "s9-06", "s9-07", "s9-08", "s9-09", "s9-10", "s9-11", "s9-12", "s9-13", "s9-14"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which burn depth has the least pain?", ["Superficial", "Partial thickness", "Full thickness", "All are equal"], 2, "Nerve endings are destroyed."], ["Using the rule of nines, an adult with burns to both full legs has what %TBSA?", ["18%", "27%", "36%", "9%"], 2, "18% each leg = 36%."], ["Which finding is most urgent in a client with face burns?", ["Blisters on the cheek", "Hoarse voice and stridor", "Pain 8/10", "Thirst"], 1, "Signs of airway swelling."], ["A 50 kg client has 30% TBSA burns. How much fluid is due in the first 8 hours by Parkland?", ["3,000 mL", "6,000 mL", "1,500 mL", "12,000 mL"], 0, "4 × 50 × 30 = 6,000 mL; half is 3,000 mL."], ["What is the minimum adult urine output goal during burn resuscitation?", ["0.5 mL/kg/hr", "5 mL/kg/hr", "10 mL/hr", "100 mL/hr"], 0, "At least 0.5 mL/kg/hr."], ["Which stage is intact skin that is red and doesn't blanch?", ["Stage 1", "Stage 2", "Stage 3", "Unstageable"], 0, "Non-blanching redness is stage 1."], ["When should pain medicine be given for a burn dressing change?", ["Only if the client asks", "Before the dressing change", "After the change", "Never opioids"], 1, "Pre-medicate before painful care."]]
      },
      "Med-Surg II|Chapter 10": {
        notebook: true,
        pdf: '../../files/med-surg-2/notes/STAT-RN%20MS2%20Chapter%2010%20Notes.pdf',
        sprite: '../../files/med-surg-2/slide-images/STAT-RN%20MS2%20Chapter%2010%20Sprite.jpg',
        pptx: '../../files/med-surg-2/slides/STAT-RN%20MS2%20Chapter%2010%20Slides.pptx',
        slides: ["s10-01", "s10-02", "s10-03", "s10-04", "s10-05", "s10-06", "s10-07", "s10-08", "s10-09", "s10-10", "s10-11", "s10-12", "s10-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is an early sign of shock?", ["Falling BP", "Restlessness and fast heart rate", "Slow heart rate", "High urine output"], 1, "BP drops later."], ["Which shock type has slow heart rate and warm, dry skin?", ["Hypovolemic", "Neurogenic", "Cardiogenic", "Septic"], 1, "Loss of sympathetic tone."], ["What is the MAP goal in shock?", ["40 or higher", "65 or higher", "120 or higher", "Under 50"], 1, "65 or higher keeps organs perfused."], ["In the sepsis bundle, what must happen before antibiotics?", ["Chest X-ray", "Blood cultures", "Urine output", "CT scan"], 1, "Cultures first so the bug can be found."], ["How much fluid is given for septic shock with low BP?", ["10 mL/kg", "30 mL/kg", "100 mL total", "5 L for everyone"], 1, "30 mL/kg of crystalloid."], ["What is the antidote for acetaminophen overdose?", ["Naloxone", "Acetylcysteine", "Flumazenil", "Vitamin K"], 1, "Acetylcysteine protects the liver."], ["What is the first action for heat stroke?", ["Give acetaminophen", "Cool the client quickly", "Give warm fluids", "Cover with blankets"], 1, "Rapid cooling saves the brain."]]
      }
    };
    const courses = Object.keys(CHAPTERS);
    let sCourse = null, sNum = null;
    try { sCourse = window.localStorage.getItem('statrn-course'); sNum = window.localStorage.getItem('statrn-chapter'); } catch (e) {}
    const course = "Med-Surg II";
    const flat = [];
    CHAPTERS[course].forEach((p) => p.chapters.forEach((x) => flat.push({ num: x.num, title: x.title, id: x.id, part: p.title.split(' · ').pop() })));
    let idx = st.idx;
    if (idx === undefined) { idx = flat.findIndex((x) => x.num === sNum); if (idx < 0) idx = 0; }
    const cur = flat[idx];
    const key = course + '|' + cur.num;
    const KEY = cur.id || cur.num;
    const FNAME = 'Med-Surg II ' + cur.num;
    const note = NOTES[key];
    const abs = (u) => { if (!u) return ''; try { return new URL(u, window.location.href).href; } catch (e) { return u; } };
    const WS = {"MS2 Ch. 1": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%201%20Worksheet.pdf", "MS2 Ch. 2": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%202%20Worksheet.pdf", "MS2 Ch. 3": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%203%20Worksheet.pdf", "MS2 Ch. 4": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%204%20Worksheet.pdf", "MS2 Ch. 5": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%205%20Worksheet.pdf", "MS2 Ch. 6": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%206%20Worksheet.pdf", "MS2 Ch. 7": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%207%20Worksheet.pdf", "MS2 Ch. 8": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%208%20Worksheet.pdf", "MS2 Ch. 9": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%209%20Worksheet.pdf", "MS2 Ch. 10": "../../files/med-surg-2/worksheets/STAT-RN%20MS2%20Chapter%2010%20Worksheet.pdf"};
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
    const SECS = {"MS2 Ch. 1": ["Type 1 vs type 2", "Insulin", "Low blood sugar (hypoglycemia)", "DKA vs HHS", "Sick days, feet and teaching"], "MS2 Ch. 2": ["Thyroid", "After thyroid surgery", "Adrenal glands", "Pituitary: DI vs SIADH"], "MS2 Ch. 3": ["The neuro check", "Increased intracranial pressure (ICP)", "Head injury", "Brain tumors and meningitis"], "MS2 Ch. 4": ["Recognizing stroke", "Treatment", "Left vs right brain stroke", "Stroke recovery care", "Seizures"], "MS2 Ch. 5": ["Spinal cord injury", "Autonomic dysreflexia", "Multiple sclerosis and myasthenia gravis", "Parkinson disease and Guillain-Barré syndrome"], "MS2 Ch. 6": ["Cancer basics", "Chemotherapy and radiation safety", "Low blood counts", "Oncologic emergencies", "Comfort and support"], "MS2 Ch. 7": ["Allergies and anaphylaxis", "HIV", "Lupus (SLE)", "Blood transfusions"], "MS2 Ch. 8": ["Fractures and neurovascular checks", "Compartment syndrome", "Casts and traction", "Hip and knee replacement", "Osteoporosis, gout and arthritis"], "MS2 Ch. 9": ["Burn depth and size", "Airway and the first 24 hours", "Burn care after the first days", "Pressure injuries"], "MS2 Ch. 10": ["Types of shock", "Treating shock", "Sepsis", "Poisoning, heat and cold"]};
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
    const FLASH = {"MS2 Ch. 1": [["Rapid-acting insulin", "Example: Lispro, aspart · Onset: 15 minutes · Peak: 1 hour", 1], ["Short-acting (regular) insulin", "Example: Regular · Onset: 30–60 minutes · Peak: 2–3 hours", 1], ["Intermediate-acting insulin", "Example: NPH · Onset: 1–2 hours · Peak: 4–12 hours", 1], ["Long-acting insulin", "Example: Glargine, detemir · Onset: 1–2 hours · Peak: No peak", 1], ["Sick days", "keep taking insulin (needs may go up), check glucose every 3–4 hours and ketones if over 240, drink fluids, call if vomiting or ketones are moderate or high.", 4], ["Diabetic foot care", "check daily with a mirror, wash and dry well (between toes), lotion but not between toes, no barefoot walking, trim nails straight across, see a podiatrist.", 4]], "MS2 Ch. 2": [["Levothyroxine", "take on an empty stomach in the morning, 30–60 minutes before food; it's lifelong; start low in older adults (chest pain risk).", 0], ["Low calcium", "tingling around the mouth, Chvostek and Trousseau signs. Keep IV calcium gluconate ready.", 1], ["Pheochromocytoma", "adrenal tumor that causes bursts of very high BP, headache, sweating, palpitations. Don't palpate the abdomen.", 2]], "MS2 Ch. 3": [["Glasgow Coma Scale (3–15)", "eyes (4), verbal (5), motor (6). A score of 8 or less = protect the airway (intubate).", 0], ["Pupils", "size, equality, reaction (PERRLA). A new fixed, dilated pupil = emergency (herniation).", 0], ["Concussion", "brief confusion or loss of consciousness; headache, dizziness, memory gaps. Rest from screens and sports; watch for worsening.", 2], ["Epidural hematoma", "arterial bleed; brief loss of consciousness, then a lucid interval, then rapid decline. Surgical emergency.", 2], ["Subdural hematoma", "venous bleed; can be slow (days to weeks) in older adults on blood thinners or with alcohol use. Watch for confusion and headache after a fall.", 2], ["Basilar skull fracture", "raccoon eyes, Battle sign (bruise behind the ear), clear fluid from the nose or ears.", 2], ["Meningitis", "fever, stiff neck, headache, light sensitivity; Kernig and Brudzinski signs. Droplet precautions for bacterial meningitis (first 24 hours of antibiotics). Antibiotics fast; seizure precautions; quiet, dark room.", 3]], "MS2 Ch. 4": [["BE FAST", "Balance, Eyes (vision loss), Face drooping, Arm weakness, Speech trouble, Time to call 911.", 0], ["Ischemic", "a clot blocks blood flow. Hemorrhagic: a vessel bursts (high BP, aneurysm, blood thinners). \"Worst headache of my life\" = think hemorrhagic (subarachnoid).", 0], ["TIA", "stroke signs that go away, often within an hour; a warning of a future stroke.", 0], ["Expressive (Broca) aphasia", "knows what to say but can't get words out. Receptive (Wernicke): can't understand; speaks fluently but makes no sense.", 2]], "MS2 Ch. 5": [["Spinal shock", "temporary loss of all reflexes and function below the injury; flaccid paralysis.", 0], ["Neurogenic shock", "low BP, slow heart rate, warm dry skin. Treat with fluids, vasopressors and atropine.", 0], ["Parkinson disease", "too little dopamine.", 3], ["Guillain-Barré syndrome (GBS)", "immune attack on nerves, often after an infection.", 3]], "MS2 Ch. 6": [["Warning signs", "change in bowel or bladder habits, a sore that doesn't heal, unusual bleeding, a lump, trouble swallowing, a change in a mole, a nagging cough.", 0], ["Screening", "mammograms, Pap and HPV tests, colonoscopy starting at age 45 for average risk, low-dose CT for heavy smokers, skin checks.", 0], ["Biggest preventable risks", "smoking, sun, alcohol, obesity, HPV and hepatitis B (vaccines help).", 0], ["External radiation", "wash the skin gently with water, don't remove the markings, no lotions unless approved, avoid sun.", 1], ["Internal radiation (sealed implant)", "private room, limit time, keep distance, use shielding. No pregnant visitors or staff. A dislodged implant is picked up with long-handled forceps and placed in a lead container.", 1], ["Low WBC (neutropenia)", "Risk: Infection · Nursing actions: Hand hygiene, private room, no fresh flowers or raw foods, avoid sick visitors; report temp 100.4°F (38°C) or higher right away", 2], ["Low platelets", "Risk: Bleeding · Nursing actions: Soft toothbrush, electric razor, no IM shots if possible, no aspirin or NSAIDs, fall prevention", 2], ["Low RBC (anemia)", "Risk: Fatigue, shortness of breath · Nursing actions: Rest periods, oxygen if needed, transfusions or ESAs as ordered", 2], ["Tumor lysis syndrome", "What happens: Dying cancer cells dump contents after chemo · Key signs: High K, high phosphorus, high uric acid, low calcium; kidney injury · Nursing actions: IV fluids, allopurinol or rasburicase, watch ECG and urine output", 3], ["Superior vena cava syndrome", "What happens: Tumor presses on the SVC · Key signs: Swelling of the face, neck and arms, distended neck veins, shortness of breath · Nursing actions: Raise the head of bed, oxygen, steroids, radiation; no IVs or BP in the arms", 3], ["Spinal cord compression", "What happens: Tumor presses on the cord · Key signs: Back pain first, then weakness, numbness, bladder or bowel changes · Nursing actions: Steroids, radiation, surgery; act fast to save function", 3], ["Hypercalcemia", "What happens: Bone breakdown or tumor hormones · Key signs: Confusion, weakness, constipation, kidney stones · Nursing actions: IV fluids, bisphosphonates, calcitonin", 3], ["SIADH", "What happens: Some tumors (small cell lung) make ADH · Key signs: Low sodium, confusion · Nursing actions: Fluid restriction", 3]], "MS2 Ch. 7": [["Anaphylaxis", "a sudden, whole-body allergic reaction.", 0], ["Latex allergy", "cross-reacts with bananas, avocados, kiwi and chestnuts.", 0], ["Acute hemolytic", "Fever, chills, back or flank pain, low BP, dark urine; usually early", 3], ["Febrile", "Fever and chills", 3], ["Allergic", "Hives, itching; anaphylaxis if severe", 3], ["Circulatory overload (TACO)", "Shortness of breath, crackles, high BP, distended neck veins; slow the rate and give a diuretic as ordered", 3]], "MS2 Ch. 8": [["Fat embolism", "usually 24–72 hours after a long bone or pelvic fracture; confusion, shortness of breath, low oxygen, petechiae on the chest. Give oxygen and call.", 0], ["Casts", "elevate for the first 24–48 hours, keep it dry, don't push objects inside, report a hot spot, foul smell, drainage, or tingling.", 2], ["Traction", "keep weights hanging freely, off the floor and bed; don't remove weights; keep the body aligned.", 2], ["Skeletal traction pin care", "check for redness and drainage; clean as ordered.", 2], ["Knee replacement", "early motion, CPM machine if ordered, ice and elevation.", 3], ["Hip fracture in older adults", "the affected leg is shorter and turned outward.", 3], ["Osteoporosis", "weak bones; risk with age, menopause, steroids, low calcium, smoking.", 4], ["Alendronate", "take with a full glass of water on an empty stomach and stay upright for 30 minutes.", 4], ["Gout", "uric acid crystals in a joint (often the big toe). Avoid alcohol, red meat, organ meats and shellfish; drink fluids. Drugs: colchicine and NSAIDs for flares; allopurinol to prevent.", 4]], "MS2 Ch. 9": [["Superficial burn", "Looks like: Red, no blisters (sunburn) · Pain: Painful", 0], ["Partial-thickness burn", "Looks like: Blisters, moist, pink or red · Pain: Very painful", 0], ["Full-thickness burn", "Looks like: White, leathery, brown or black · Pain: Little pain (nerves destroyed)", 0], ["Rule of nines", "head 9%, each arm 9%, front of trunk 18%, back of trunk 18%, each leg 18%, groin 1%.", 0], ["Carbon monoxide poisoning", "the pulse ox can read falsely normal; give 100% oxygen.", 1], ["Parkland formula", "4 mL × kg × %TBSA of lactated Ringer's over 24 hours.", 1], ["Electrical burns", "damage is deeper than it looks; watch the heart rhythm and for dark urine (muscle breakdown).", 1], ["Unstageable", "Base covered by slough or eschar", 3], ["Deep tissue", "Purple or maroon intact skin", 3]], "MS2 Ch. 10": [["Hypovolemic shock", "Cause: Blood or fluid loss · Key signs: Fast HR, low BP, cold clammy skin, low urine", 0], ["Cardiogenic shock", "Cause: Heart can't pump (MI, heart failure) · Key signs: Low BP, crackles, distended neck veins", 0], ["Septic shock", "Cause: Infection · Key signs: Fever or low temp, warm skin early, low BP", 0], ["Anaphylactic shock", "Cause: Allergy · Key signs: Hives, wheezing, swelling, low BP", 0], ["Neurogenic shock", "Cause: Spinal cord injury · Key signs: Low BP, slow HR, warm dry skin", 0], ["Obstructive shock", "Cause: Blocked flow (PE, tension pneumothorax, cardiac tamponade) · Key signs: Low BP, distended neck veins, sudden shortness of breath", 0], ["Septic and anaphylactic", "fluids plus vasopressors (or epinephrine for anaphylaxis).", 1], ["Poisoning", "call Poison Control (1-800-222-1222). Activated charcoal only if the client is awake and can protect the airway. Don't induce vomiting.", 3], ["Heat stroke", "temp over 104°F (40°C), hot, often dry skin, confusion. Cool fast: move to shade, remove clothes, ice packs to neck, armpits and groin, cool water and fans. No antipyretics.", 3], ["Hypothermia", "rewarm slowly; handle gently (risk of ventricular fibrillation). Frostbite: rewarm in warm water (98.6–102.2°F), don't rub; it will be painful.", 3], ["Triage", "airway, breathing, circulation first. In mass casualties, red (immediate), yellow (delayed), green (minor), black (expectant).", 3]]};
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
    const PLAIN = {"MS2 Ch. 1": [["Type 1 means the body makes no insulin; type 2 means the body doesn't use it well.", "The type tells you which emergency to expect and whether insulin is a must."], ["Insulins differ by how fast they start and when they peak.", "Low blood sugar hits at the peak, so timing meals to insulin keeps people safe."], ["Blood sugar under 70 starves the brain fast.", "Fifteen grams of fast sugar and a recheck in 15 minutes fixes most lows."], ["DKA and HHS are both very high sugar with severe dehydration.", "Fluids come first, and potassium must be safe before insulin starts."], ["Daily habits prevent most diabetes harm.", "Keeping insulin on sick days and checking feet daily prevent DKA and amputations."]], "MS2 Ch. 2": [["The thyroid sets the body's speed: too little is slow, too much is fast.", "TSH moves opposite to the thyroid in most cases, which helps you read labs."], ["Thyroid surgery is near the airway and the calcium glands.", "Swelling can block breathing, and low calcium can cause spasms."], ["The adrenal glands make stress hormones like cortisol.", "Stopping steroids suddenly can cause a crisis, so they're always tapered."], ["ADH tells the kidneys to hold water.", "Too little floods out urine; too much holds water and drops sodium."]], "MS2 Ch. 3": [["Level of consciousness is the first thing to change when the brain is in trouble.", "A falling GCS tells you to protect the airway before the BP changes."], ["The skull is a closed box, so swelling raises pressure on the brain.", "Head up, head straight and no straining keep that pressure down."], ["Bleeding in or around the brain can look fine at first.", "A lucid interval or a fall on blood thinners needs fast imaging."], ["Meningitis is infection of the brain's lining.", "Fast antibiotics and droplet precautions protect the client and staff."]], "MS2 Ch. 4": [["A stroke is a brain attack from a clot or a bleed.", "Every minute counts, so you note the last known well time and get a CT."], ["Clot-busters only work early and only for clots.", "Ruling out bleeding and keeping BP in range prevents a deadly bleed."], ["Each side of the brain controls the opposite side of the body.", "The side of the stroke predicts speech problems or unsafe impulsive behavior."], ["Recovery focuses on safe swallowing, moving and talking.", "A swallow screen before anything by mouth prevents aspiration pneumonia."], ["Seizures are bursts of abnormal brain activity.", "Keeping the client safe and timing it tells you when it becomes an emergency."]], "MS2 Ch. 5": [["The level of a spinal cord injury decides what still works.", "High neck injuries can stop breathing, so you watch the airway closely."], ["A trigger below a high injury can spike the BP dangerously.", "Sitting up and emptying the bladder usually fixes it fast."], ["MS and myasthenia gravis are both immune attacks on nerves or muscles.", "In MG, meds on time and breathing checks prevent a crisis."], ["Parkinson disease slows movement; Guillain-Barré causes weakness that climbs.", "Falls are the risk in Parkinson; breathing failure is the risk in GBS."]], "MS2 Ch. 6": [["Cancer is cells growing out of control.", "Screening and lowering risks catch it early or prevent it."], ["Chemo and radiation hurt fast-growing healthy cells too.", "Safe handling protects you, and planned side-effect care protects the client."], ["Chemo lowers the blood counts that fight infection, stop bleeding and carry oxygen.", "A fever with low WBCs needs antibiotics within an hour."], ["Some cancer problems become emergencies overnight.", "Knowing the key signs lets you act before damage is permanent."], ["Comfort care runs alongside cancer treatment.", "Scheduled pain control and good nutrition help clients get through therapy."]], "MS2 Ch. 7": [["Anaphylaxis is a fast, whole-body allergic reaction.", "Epinephrine first saves the airway and the BP."], ["HIV slowly destroys the immune cells that fight infection.", "Daily treatment keeps the virus undetectable and protects others."], ["Lupus is the immune system attacking many organs.", "Sun protection and watching the kidneys prevent flares and damage."], ["Blood transfusions can cause reactions, from mild to deadly.", "Staying with the client early and stopping at the first sign keeps them safe."]], "MS2 Ch. 8": [["A broken bone can damage nearby nerves and blood vessels.", "Checking the 6 Ps and comparing sides catches problems early."], ["Swelling in a closed space can choke off blood flow.", "Pain out of proportion is the early warning; waiting for a lost pulse is too late."], ["Casts and traction hold bones still while they heal.", "Free-hanging weights and early cast checks keep healing on track."], ["Joint replacement restores movement but has strict rules at first.", "Hip precautions prevent dislocation, and early walking prevents clots."], ["Bones and joints wear down or get attacked by the immune system.", "The pattern of stiffness and the joints involved tell you which problem it is."]], "MS2 Ch. 9": [["Burns are rated by how deep and how much skin they cover.", "Size guides fluids, and depth explains the pain."], ["Burns can swell the airway and pull huge amounts of fluid out of the blood.", "Watching the airway and urine output tells you if care is working."], ["After the first days, infection and poor healing are the big threats.", "Clean care, strong nutrition and pain control before dressings help healing."], ["Pressure injuries form where weight presses skin against bone.", "Turning, good surfaces and nutrition prevent them."]], "MS2 Ch. 10": [["Shock means organs aren't getting enough blood.", "Spotting the early signs lets you act before BP falls."], ["Each type of shock needs a different fix.", "Fluids help most types but can hurt a failing heart."], ["Sepsis is infection that starts harming organs.", "The first-hour bundle saves lives, starting with cultures before antibiotics."], ["Poisonings and heat or cold injuries need fast, specific care.", "Knowing the antidotes and cooling or warming correctly prevents lasting harm."]]};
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
      nbS1: key === "Med-Surg II|Chapter 1",
      nbS2: key === "Med-Surg II|Chapter 2",
      nbS3: key === "Med-Surg II|Chapter 3",
      nbS4: key === "Med-Surg II|Chapter 4",
      nbS5: key === "Med-Surg II|Chapter 5",
      nbS6: key === "Med-Surg II|Chapter 6",
      nbS7: key === "Med-Surg II|Chapter 7",
      nbS8: key === "Med-Surg II|Chapter 8",
      nbS9: key === "Med-Surg II|Chapter 9",
      nbS10: key === "Med-Surg II|Chapter 10",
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
