/* Course page logic, from design/Course.dc.html */
DC.define('Course', class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
    const names = ['Anatomy & Physiology I', 'Anatomy & Physiology II', 'Pathophysiology', 'Pharmacology', 'Fundamentals', 'OB / Maternal-Newborn', 'Med-Surg I', 'Med-Surg II', 'Critical Care', 'Pediatrics', 'Mental Health'];
    let stored = null;
    try { stored = window.localStorage.getItem('statrn-course'); } catch (e) {}
    const course = st.course ?? (names.includes(stored) ? stored : 'Anatomy & Physiology I');
    const choose = (name) => {
      try { window.localStorage.setItem('statrn-course', name); } catch (e) {}
      this.setState({ course: name });
    };
    const base = 'width: 100%; min-height: 40px; padding: 8px 12px; border: 0; border-radius: 8px; font: inherit; font-size: 15px; line-height: 1.35; text-align: left; cursor: pointer; ';
    const BANK = {
      'Anatomy & Physiology I': [
        ['Which organelle produces most of the cell\'s ATP?', ['Ribosome', 'Golgi apparatus', 'Mitochondrion', 'Lysosome'], 2, 'Mitochondria carry out aerobic cellular respiration, which makes most of the cell\'s ATP.'],
        ['Which neurotransmitter triggers skeletal muscle contraction at the neuromuscular junction?', ['Dopamine', 'Acetylcholine', 'Serotonin', 'GABA'], 1, 'Acetylcholine binds receptors on the muscle fiber and starts the action potential that leads to contraction.']
      ],
      'Anatomy & Physiology II': [
        ['What is the functional unit of the kidney?', ['Alveolus', 'Nephron', 'Ureter', 'Renal pelvis'], 1, 'Each kidney has about a million nephrons, which filter blood and form urine.'],
        ['Which vessel carries oxygenated blood from the lungs to the heart?', ['Pulmonary artery', 'Pulmonary vein', 'Superior vena cava', 'Aorta'], 1, 'The pulmonary veins return oxygenated blood to the left atrium. The pulmonary arteries carry deoxygenated blood to the lungs.']
      ],
      'Pathophysiology': [
        ['What is the primary cause of type 1 diabetes?', ['Insulin resistance', 'Autoimmune destruction of beta cells', 'Excess glucagon', 'Obesity'], 1, 'In type 1 diabetes, the immune system destroys pancreatic beta cells, so the body makes little or no insulin.'],
        ['Which type of shock results from severe blood or fluid loss?', ['Cardiogenic', 'Hypovolemic', 'Neurogenic', 'Anaphylactic'], 1, 'Hypovolemic shock is caused by low circulating volume, which reduces preload and cardiac output.']
      ],
      'Pharmacology': [
        ['Before giving digoxin to an adult, what should the nurse assess first?', ['Blood pressure', 'Apical pulse for 1 full minute', 'Respiratory rate', 'Temperature'], 1, 'Digoxin slows the heart rate. Check the apical pulse for a full minute and hold the dose if it is below 60/min.'],
        ['Which lab value is used to monitor IV unfractionated heparin?', ['PT/INR', 'aPTT', 'Hemoglobin A1C', 'Serum potassium'], 1, 'aPTT monitors unfractionated heparin. PT/INR monitors warfarin.']
      ],
      'Med-Surg I': [
        ['What is a common SpO2 target for a client with COPD who retains CO2?', ['80% to 84%', '88% to 92%', '96% to 100%', '70% to 75%'], 1, 'For clients at risk of CO2 retention, oxygen is usually titrated to an SpO2 of 88% to 92%.'],
        ['Which is an early sign of hypoxia?', ['Restlessness', 'Central cyanosis', 'Bradycardia', 'Clubbing of the fingers'], 0, 'Restlessness, anxiety, and tachycardia appear early. Cyanosis and bradycardia are late signs.']
      ],
      'Med-Surg II': [
        ['Which ECG change is classic for hyperkalemia?', ['Tall, peaked T waves', 'U waves', 'ST depression', 'Flattened T waves'], 0, 'Peaked T waves are an early sign of hyperkalemia. U waves and flattened T waves point to hypokalemia.'],
        ['A conscious client has a blood glucose of 58 mg/dL. What should the nurse do first?', ['Give regular insulin', 'Give 15 g of fast-acting carbohydrate', 'Give a protein snack', 'Recheck the glucose in 1 hour'], 1, 'Follow the rule of 15: give 15 g of fast-acting carbohydrate and recheck in 15 minutes.']
      ],
      'Fundamentals': [
        ["A client is found unresponsive with no pulse. After calling for help, what does the nurse do first?",["Open the airway","Give 2 rescue breaths","Start chest compressions","Check the blood pressure"],2,"For cardiac arrest the order is CAB: compressions first."],
        ["Which precautions does a client with active TB need?",["Contact","Droplet","Airborne","Standard only"],2,"TB spreads through the air: N95 and a negative-pressure room."]
      ],
      'Critical Care': [
        ["Which ECMO type supports both the heart and the lungs?", ["VV", "VA", "Both equally", "Neither"], 1, "VA returns blood to an artery and supports the heart."],
        ["The high-pressure alarm sounds. What is a likely cause?", ["Disconnected tubing", "Secretions in the airway", "Cuff leak", "Tube pulled out"], 1, "High pressure means obstruction."]
      ],
      'OB / Maternal-Newborn': [
        ['A client is receiving IV magnesium sulfate. Which finding suggests toxicity?', ['Respiratory rate of 10/min', 'Deep tendon reflexes 2+', 'Urine output 40 mL/hr', 'Blood pressure 150/96'], 0, 'Respirations below 12/min signal toxicity. Stop the infusion, notify the provider, and have calcium gluconate ready.'],
        ['What is the normal fetal heart rate baseline at term?', ['90 to 110 bpm', '110 to 160 bpm', '160 to 200 bpm', '60 to 100 bpm'], 1, 'A normal FHR baseline is 110 to 160 bpm. Below 110 is bradycardia and above 160 is tachycardia.']
      ],
      'Mental Health': [
        ["A client says, \"I feel like nobody cares if I live or die.\" Which response is best?",["\"Your family visits you every day.\"","\"You feel like nobody cares about you?\"","\"Why would you think that?\"","\"Don't talk like that. Things will get better.\""],1,"Restating keeps the focus on the client's feelings and invites more talk. Next, ask directly about thoughts of suicide."],
        ["A client's lithium level is 1.9 mEq/L. Which finding does the nurse expect?",["Fine hand tremor only","Vomiting, diarrhea and coarse tremor","High blood pressure","Increased energy"],1,"Levels above 1.5 cause GI symptoms and a coarse tremor."]
      ],
      'Pediatrics': [
        ['Which finding is an early sign of respiratory distress in an infant?', ['Central cyanosis', 'Bradycardia', 'Nasal flaring', 'Decreased level of consciousness'], 2, 'Nasal flaring, tachypnea, and retractions are early signs. Cyanosis, bradycardia, and decreased LOC are late signs.'],
        ['By what age does an infant usually triple their birth weight?', ['6 months', '12 months', '18 months', '24 months'], 1, 'Infants usually double their birth weight by about 5 to 6 months and triple it by 12 months.']
      ]
    };
    const ch = (num, title) => ({ num: num, title: title });
    const CHAPTERS = {
      'Anatomy & Physiology I': [
        { title: 'Organization of the Body', chapters: [ch('Chapter 1', 'The Study of Human Anatomy'), ch('Chapter 2', 'Cytology: The Study of Cells'), ch('Chapter 3', 'Histology: The Study of Tissues'), ch('Chapter 4', 'Human Development')] },
        { title: 'Support and Movement', chapters: [ch('Chapter 5', 'The Integumentary System'), ch('Chapter 6', 'The Skeletal System I: Bone Tissue'), ch('Chapter 7', 'The Skeletal System II: Axial Skeleton'), ch('Chapter 8', 'The Skeletal System III: Appendicular Skeleton'), ch('Chapter 9', 'The Skeletal System IV: Joints'), ch('Chapter 10', 'The Muscular System I: Introduction'), ch('Chapter 11', 'The Muscular System II: Axial Musculature'), ch('Chapter 12', 'The Muscular System III: Appendicular Musculature'), ch('Atlas A', 'Regional and Surface Anatomy')] }
      ],
      'Anatomy & Physiology II': [
        { title: 'Integration and Control', chapters: [ch('Chapter 13', 'The Nervous System I: Nervous Tissue'), ch('Chapter 14', 'The Nervous System II: Spinal Cord and Spinal Nerves'), ch('Chapter 15', 'The Nervous System III: Brain and Cranial Nerves'), ch('Chapter 16', 'The Nervous System IV: Autonomic Nervous System and Visceral Reflexes'), ch('Chapter 17', 'The Nervous System V: Sense Organs'), ch('Chapter 18', 'The Endocrine System')] },
        { title: 'Maintenance', chapters: [ch('Chapter 19', 'The Circulatory System I: Blood'), ch('Chapter 20', 'The Circulatory System II: The Heart'), ch('Chapter 21', 'The Circulatory System III: Blood Vessels'), ch('Chapter 22', 'The Lymphatic System and Immunity'), ch('Chapter 23', 'The Respiratory System'), ch('Chapter 24', 'The Digestive System'), ch('Chapter 25', 'The Urinary System')] },
        { title: 'Reproduction', chapters: [ch('Chapter 26', 'The Reproductive System')] }
      ],
      'Pathophysiology': [
        { title: "Cells, genetics and cancer", chapters: [ch("Chapter 1", "Cell structure and function"), ch("Chapter 2", "Tissue adaptation and injury"), ch("Chapter 3", "Genetic control of cell function and inheritance"), ch("Chapter 4", "Genetic and congenital disorders"), ch("Chapter 5", "Neoplasia")] },
        { title: "Fluids, stress and immunity", chapters: [ch("Chapter 6", "Alterations in fluids, electrolytes, and acid-base balance"), ch("Chapter 7", "Stress and adaptation"), ch("Chapter 8", "The immune response"), ch("Chapter 9", "Inflammation, tissue repair, and fever"), ch("Chapter 10", "Alterations in the immune response")] },
        { title: "Blood", chapters: [ch("Chapter 11", "Alterations in white blood cells"), ch("Chapter 12", "Alterations in hemostasis and blood coagulation"), ch("Chapter 13", "Alterations in red blood cells")] },
        { title: "Heart and circulation", chapters: [ch("Chapter 14", "Structure and function of the cardiovascular system"), ch("Chapter 15", "Alterations in blood flow"), ch("Chapter 16", "Alterations in blood pressure"), ch("Chapter 17", "Alterations in cardiac function"), ch("Chapter 18", "Heart failure and circulatory shock")] },
        { title: "Respiratory", chapters: [ch("Chapter 19", "Structure and function of the respiratory system"), ch("Chapter 20", "Respiratory tract infections, neoplasms, and childhood disorders"), ch("Chapter 21", "Disorders of ventilation and gas exchange")] },
        { title: "Kidney and urinary", chapters: [ch("Chapter 22", "Control of kidney function"), ch("Chapter 23", "Alterations in renal function"), ch("Chapter 24", "Acute and chronic kidney failure"), ch("Chapter 25", "Alterations in urine elimination")] },
        { title: "GI, liver and nutrition", chapters: [ch("Chapter 26", "Structure and function of the gastrointestinal system"), ch("Chapter 27", "Alterations in gastrointestinal function"), ch("Chapter 28", "Alterations in hepatobiliary function"), ch("Chapter 29", "Alterations in body nutrition")] },
        { title: "Endocrine", chapters: [ch("Chapter 30", "Organization and control of the endocrine system"), ch("Chapter 31", "Alterations in pituitary, thyroid, parathyroid, and adrenal function"), ch("Chapter 32", "Diabetes mellitus")] },
        { title: "Reproductive and STIs", chapters: [ch("Chapter 33", "Alterations in the male reproductive system"), ch("Chapter 34", "Alterations in the female reproductive system"), ch("Chapter 35", "Sexually transmitted infections")] },
        { title: "Nervous system, pain and senses", chapters: [ch("Chapter 36", "Structure and function of the nervous system"), ch("Chapter 37", "Alterations in brain function"), ch("Chapter 38", "Alterations in neuromuscular function"), ch("Chapter 39", "Pain"), ch("Chapter 40", "Alterations in special sensory function")] },
        { title: "Bones, joints and skin", chapters: [ch("Chapter 41", "Structure and function of the skeletal system"), ch("Chapter 42", "Disorders of the skeletal system: trauma, infections, neoplasms, and childhood disorders"), ch("Chapter 43", "Disorders of the skeletal system: metabolic and rheumatic disorders"), ch("Chapter 44", "Alterations in skin function and integrity")] }
      ],
      'Pharmacology': [
        { title: "Foundations", chapters: [ch("Chapter 1", "Pharmacology basics and medication safety"), ch("Chapter 2", "Autonomic nervous system drugs")] },
        { title: "Pain", chapters: [ch("Chapter 3", "Pain, opioids and anesthesia")] },
        { title: "Heart and blood", chapters: [ch("Chapter 4", "Blood pressure and heart failure drugs"), ch("Chapter 5", "Antianginals, antiarrhythmics and lipid drugs"), ch("Chapter 6", "Anticoagulants, antiplatelets and thrombolytics")] },
        { title: "Lungs", chapters: [ch("Chapter 7", "Respiratory drugs")] },
        { title: "Endocrine", chapters: [ch("Chapter 8", "Diabetes drugs"), ch("Chapter 9", "Thyroid, steroid and pituitary drugs")] },
        { title: "GI", chapters: [ch("Chapter 10", "GI drugs")] },
        { title: "Infection", chapters: [ch("Chapter 11", "Antibiotics and anti-infectives")] },
        { title: "Brain and behavior", chapters: [ch("Chapter 12", "Seizure, Parkinson's and other neuro drugs"), ch("Chapter 13", "Psychiatric drugs")] },
        { title: "Fluids and kidneys", chapters: [ch("Chapter 14", "Fluids, electrolytes and kidney drugs")] },
        { title: "Cancer and immunity", chapters: [ch("Chapter 15", "Cancer, immune and blood-forming drugs")] },
        { title: "OB and reproductive", chapters: [ch("Chapter 16", "OB, newborn and reproductive drugs")] }
      ],
      'OB / Maternal-Newborn': [
        { title: "Pregnancy", chapters: [ch("Chapter 1", "Pregnancy basics and prenatal care"), ch("Chapter 2", "Fetal development and the placenta"), ch("Chapter 3", "Changes and discomforts of pregnancy")] },
        { title: "Pregnancy complications", chapters: [ch("Chapter 4", "High blood pressure and diabetes in pregnancy"), ch("Chapter 5", "Bleeding, Rh and infections in pregnancy")] },
        { title: "Labor and birth", chapters: [ch("Chapter 6", "Labor and birth"), ch("Chapter 7", "Fetal heart monitoring"), ch("Chapter 8", "Labor pain relief, induction and emergencies")] },
        { title: "Postpartum", chapters: [ch("Chapter 9", "Postpartum assessment and care"), ch("Chapter 10", "Postpartum complications")] },
        { title: "Newborn", chapters: [ch("Chapter 11", "Newborn assessment and care"), ch("Chapter 12", "High-risk newborns")] }
      ],
      'Med-Surg I': [
        { title: "Foundations", chapters: [ch("Chapter 1", "Fluids and electrolytes"), ch("Chapter 2", "Acid-base balance and ABGs"), ch("Chapter 3", "Perioperative care")] },
        { title: "Lungs", chapters: [ch("Chapter 4", "Breathing problems I: oxygen, COPD and asthma"), ch("Chapter 5", "Breathing problems II: pneumonia, PE and chest tubes")] },
        { title: "Heart and vessels", chapters: [ch("Chapter 6", "Heart problems I: CAD, MI and heart failure"), ch("Chapter 7", "Heart problems II: blood pressure, rhythms and vessels")] },
        { title: "Kidneys", chapters: [ch("Chapter 8", "Kidney and urinary problems")] },
        { title: "GI and liver", chapters: [ch("Chapter 9", "GI problems I: upper GI and bleeding"), ch("Chapter 10", "GI problems II: liver, pancreas and bowel")] }
      ],
      'Med-Surg II': [
        { title: "Hormones", chapters: [ch("Chapter 1", "Diabetes"), ch("Chapter 2", "Thyroid, adrenal and pituitary")] },
        { title: "Brain and nerves", chapters: [ch("Chapter 3", "Neuro assessment, ICP and head injury"), ch("Chapter 4", "Stroke and seizures"), ch("Chapter 5", "Spinal cord injury and chronic neuro diseases")] },
        { title: "Cancer and immune", chapters: [ch("Chapter 6", "Cancer care and oncologic emergencies"), ch("Chapter 7", "Immune disorders and transfusions")] },
        { title: "Bones and skin", chapters: [ch("Chapter 8", "Musculoskeletal care"), ch("Chapter 9", "Burns and skin care")] },
        { title: "Emergencies", chapters: [ch("Chapter 10", "Shock, sepsis and emergencies")] }
      ],
      'Fundamentals': [
        { title: "Thinking like a nurse", chapters: [ch("Chapter 1", "Prioritization and clinical judgment"), ch("Chapter 2", "Delegation and assignment")] },
        { title: "Keeping clients safe", chapters: [ch("Chapter 3", "Infection prevention and isolation"), ch("Chapter 4", "Client safety and emergency response")] },
        { title: "Professional practice", chapters: [ch("Chapter 5", "Legal, ethical and professional practice"), ch("Chapter 6", "Vital signs, pain and focused assessment"), ch("Chapter 7", "Medication administration safety")] },
        { title: "Basic care", chapters: [ch("Chapter 8", "Oxygenation and airway basics"), ch("Chapter 9", "Fluids, electrolytes and IV therapy basics"), ch("Chapter 10", "Nutrition, enteral feeding and therapeutic diets"), ch("Chapter 11", "Elimination and skin integrity"), ch("Chapter 12", "Mobility, assistive devices and end-of-life care")] }
      ],
      'Critical Care': [
        { title: "Monitoring and breathing", chapters: [ch("Chapter 1", "ICU basics and hemodynamic monitoring"), ch("Chapter 2", "Mechanical ventilation"), ch("Chapter 3", "ARDS and acute respiratory failure")] },
        { title: "Drips and the heart", chapters: [ch("Chapter 4", "ICU drips, sedation and delirium"), ch("Chapter 5", "Cardiac critical care"), ch("Chapter 6", "Codes, ACLS and rhythms")] },
        { title: "Advanced support", chapters: [ch("Chapter 7", "ECMO")] },
        { title: "Brain, trauma and organs", chapters: [ch("Chapter 8", "Neuro critical care"), ch("Chapter 9", "Trauma, DIC and multi-organ failure"), ch("Chapter 10", "Kidney, liver and GI crises")] },
        { title: "End of life", chapters: [ch("Chapter 11", "End of life, organ donation and family care")] }
      ],
      'Mental Health': [
        { title: "Foundations of psychiatric care", chapters: [ch("Chapter 1", "Therapeutic communication"), ch("Chapter 2", "Safety: suicide, aggression and legal rights")] },
        { title: "Mood and psychotic disorders", chapters: [ch("Chapter 3", "Depression and bipolar disorder"), ch("Chapter 4", "Schizophrenia and antipsychotics")] },
        { title: "Anxiety, trauma and substance use", chapters: [ch("Chapter 5", "Anxiety, OCD and PTSD"), ch("Chapter 6", "Substance use and withdrawal")] },
        { title: "Other disorders across the lifespan", chapters: [ch("Chapter 7", "Personality disorders"), ch("Chapter 8", "Eating disorders"), ch("Chapter 9", "Delirium and dementia"), ch("Chapter 10", "Child and adolescent disorders")] },
        { title: "Crisis and medication review", chapters: [ch("Chapter 11", "Abuse, violence and crisis intervention"), ch("Chapter 12", "Psychiatric medications review")] }
      ],
      'Pediatrics': [
        { title: "Foundations of pediatric nursing", chapters: [ch("Chapter 1", "Perspectives of pediatric nursing"), ch("Chapter 2", "Social, cultural, religious, and family influences on child health promotion"), ch("Chapter 3", "Developmental and genetic influences on child health promotion"), ch("Chapter 4", "Communication and physical assessment of the child and family"), ch("Chapter 5", "Pain assessment and management in children"), ch("Chapter 6", "Childhood communicable and infectious diseases")] },
        { title: "Newborns and infants", chapters: [ch("Chapter 7", "Health promotion of the newborn and family"), ch("Chapter 8", "Health problems of newborns"), ch("Chapter 9", "Health promotion of the infant and family"), ch("Chapter 10", "Health problems of infants")] },
        { title: "Toddlers through teens", chapters: [ch("Chapter 11", "Health promotion of the toddler and family"), ch("Chapter 12", "Health promotion of the preschooler and family"), ch("Chapter 13", "Health problems of toddlers and preschoolers"), ch("Chapter 14", "Health promotion of the school-age child and family"), ch("Chapter 15", "Health promotion of the adolescent and family"), ch("Chapter 16", "Health problems of school-age children and adolescents")] },
        { title: "Special situations and hospital care", chapters: [ch("Chapter 17", "Impact of chronic illness, disability, or end-of-life care on the child and family"), ch("Chapter 18", "Impact of cognitive or sensory impairment on the child and family"), ch("Chapter 19", "Family-centered care of the child during illness and hospitalization"), ch("Chapter 20", "Pediatric nursing interventions and skills")] },
        { title: "Children with illness", chapters: [ch("Chapter 21", "The child with respiratory dysfunction"), ch("Chapter 22", "The child with gastrointestinal dysfunction"), ch("Chapter 23", "The child with cardiovascular dysfunction"), ch("Chapter 24", "The child with hematologic or immunologic dysfunction"), ch("Chapter 25", "The child with cancer"), ch("Chapter 26", "The child with genitourinary dysfunction"), ch("Chapter 27", "The child with cerebral dysfunction"), ch("Chapter 28", "The child with endocrine dysfunction"), ch("Chapter 29", "The child with musculoskeletal or articular dysfunction"), ch("Chapter 30", "The child with neuromuscular or muscular dysfunction"), ch("Chapter 31", "The child with integumentary dysfunction")] }
      ]
    };
    const parts = (CHAPTERS[course] || []).map((p) => ({
      title: p.title,
      chapters: p.chapters.map((x) => ({
        num: x.num, title: x.title, href: course === 'Pediatrics' ? 'PedsChapter.dc.html' : course === 'Mental Health' ? 'MHChapter.dc.html' : course === 'Pathophysiology' ? 'PathoChapter.dc.html' : course === 'Pharmacology' ? 'PharmChapter.dc.html' : course === 'OB / Maternal-Newborn' ? 'OBChapter.dc.html' : course === 'Med-Surg I' ? 'MS1Chapter.dc.html' : course === 'Med-Surg II' ? 'MS2Chapter.dc.html' : course === 'Critical Care' ? 'CCChapter.dc.html' : course === 'Fundamentals' ? 'FundChapter.dc.html' : 'Chapter.dc.html',
        pick: () => { try { window.localStorage.setItem('statrn-course', course); window.localStorage.setItem('statrn-chapter', x.num); } catch (e) {} }
      }))
    }));
    const answers = (st.answers && st.answersFor === course) ? st.answers : {};
    const letters = ['A', 'B', 'C', 'D'];
    const optBase = 'width: 100%; min-height: 44px; padding: 10px 14px; border-radius: 8px; font: inherit; font-size: 15px; line-height: 1.4; text-align: left; cursor: pointer; color: #0F1B2D; ';
    let right = 0;
    const set = BANK[course] || [];
    const questions = set.map((q, qi) => {
      const [prompt, opts, correct, rationale] = q;
      const pick = answers[qi];
      const answered = pick !== undefined;
      if (answered && pick === correct) right += 1;
      return {
        number: 'Question ' + (qi + 1) + ' of ' + set.length,
        prompt, rationale, answered,
        verdict: answered ? (pick === correct ? 'Correct.' : 'Not quite. The answer is ' + letters[correct] + '.') : '',
        verdictStyle: answered && pick === correct ? 'color: #1F7A4D' : 'color: #B3192E',
        options: opts.map((text, i) => {
          let look = 'border: 1px solid #C5CCD6; background: #FFFFFF;';
          if (answered && i === correct) look = 'border: 2px solid #1F7A4D; background: #EAF6EF; font-weight: 600;';
          else if (answered && i === pick) look = 'border: 2px solid #B3192E; background: #FDECEE;';
          return {
            label: letters[i] + '. ' + text,
            chosen: answered && i === pick,
            style: optBase + look,
            pick: () => { if (!answered) this.setState({ answersFor: course, answers: { ...answers, [qi]: i } }); }
          };
        })
      };
    });
    const FILES = {"Chapter 1": ["../files/ap1/notes/STAT-RN%20AP%20I%20Chapter%201%20Notes-2.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%201%20Slides.pptx"], "Chapter 2": ["../files/ap1/notes/STAT-RN%20AP%20I%20Chapter%202%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%202%20Slides.pptx"], "Chapter 3": ["../files/ap1/notes/STAT-RN%20AP%20I%20Chapter%203%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%203%20Slides.pptx"], "Chapter 4": ["../files/ap1/notes/STAT-RN%20AP%20I%20Chapter%204%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%204%20Slides.pptx"], "Chapter 5": ["../files/ap1/notes/STAT-RN%20AP%20I%20Chapter%205%20Notes-2.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%205%20Slides.pptx"], "Chapter 6": ["../files/ap1/notes/STAT-RN%20AP%20I%20Chapter%206%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%206%20Slides.pptx"], "Chapter 7": ["../files/notes/STAT-RN%20Chapter%2007%20Student%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%207%20Slides.pptx"], "Chapter 8": ["../files/ap1/notes/STAT-RN%20AP%20I%20Chapter%208%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%208%20Slides.pptx"], "Chapter 9": ["../files/notes/STAT-RN%20Chapter%2009%20Student%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%209%20Slides.pptx"], "Chapter 10": ["../files/ap1/notes/STAT-RN%20AP%20I%20Chapter%2010%20Notes-2.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%2010%20Slides.pptx"], "Chapter 11": ["../files/notes/STAT-RN%20Chapter%2011%20Student%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%2011%20Slides.pptx"], "Chapter 12": ["../files/notes/STAT-RN%20Chapter%2012%20Student%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Chapter%2012%20Slides.pptx"], "Atlas A": ["../files/ap1/notes/STAT-RN%20AP%20I%20Atlas%20A%20Notes.pdf", "../files/ap1/slides/STAT-RN%20AP%20I%20Atlas%20A%20Slides.pptx"]};
    const files = course === 'Anatomy & Physiology I' ? parts.flatMap((p) => p.chapters).filter((c) => FILES[c.num]).map((c) => ({ num: c.num, title: c.title, pdf: FILES[c.num][0], pptx: FILES[c.num][1], pdfLabel: c.num + ' student notes PDF', pptxLabel: c.num + ' instructor slides PowerPoint' })) : [];
    const done = Object.keys(answers).length;
    return {
      course,
      isPatho: course === 'Pathophysiology',
      files,
      hasFiles: files.length > 0,
      pickCourse: choose,
      questions,
      parts,
      hasChapters: parts.length > 0,
      noChapters: parts.length === 0,
      scoreLabel: done === 0 ? '0 of ' + set.length + ' answered' : right + ' of ' + done + ' correct',
      resetQuiz: () => this.setState({ answers: {}, answersFor: course }),
      subjects: names.map((name) => ({
        name,
        current: name === course ? 'page' : 'false',
        style: base + (name === course ? 'background: #FDECEE; color: #B3192E; font-weight: 600' : 'background: transparent; color: #0F1B2D'),
        pick: () => { this.setState({ subjOpen: false }); choose(name); }
      })),
      subjToggle: () => this.setState({ subjOpen: !(this.state || {}).subjOpen }),
      subjOpenAttr: (this.state || {}).subjOpen ? 'true' : 'false',
      subjArrow: (this.state || {}).subjOpen ? '▴' : '▾',
      subjListClass: (this.state || {}).subjOpen ? 'crs-list open' : 'crs-list'
    };
  }
});
