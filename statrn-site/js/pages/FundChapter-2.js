/* FundChapter page logic, from design/FundChapter.dc.html */
DC.define('FundChapter', class Component extends DCLogic {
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
      "Fundamentals": [
        { title: "Thinking like a nurse", chapters: [ch("Chapter 1", "Prioritization and clinical judgment", "FUN Ch. 1"), ch("Chapter 2", "Delegation and assignment", "FUN Ch. 2")] },
        { title: "Keeping clients safe", chapters: [ch("Chapter 3", "Infection prevention and isolation", "FUN Ch. 3"), ch("Chapter 4", "Client safety and emergency response", "FUN Ch. 4")] },
        { title: "Professional practice", chapters: [ch("Chapter 5", "Legal, ethical and professional practice", "FUN Ch. 5"), ch("Chapter 6", "Vital signs, pain and focused assessment", "FUN Ch. 6"), ch("Chapter 7", "Medication administration safety", "FUN Ch. 7")] },
        { title: "Basic care", chapters: [ch("Chapter 8", "Oxygenation and airway basics", "FUN Ch. 8"), ch("Chapter 9", "Fluids, electrolytes and IV therapy basics", "FUN Ch. 9"), ch("Chapter 10", "Nutrition, enteral feeding and therapeutic diets", "FUN Ch. 10"), ch("Chapter 11", "Elimination and skin integrity", "FUN Ch. 11"), ch("Chapter 12", "Mobility, assistive devices and end-of-life care", "FUN Ch. 12")] }
      ]
    };
    const NOTES = {
      "Fundamentals|Chapter 1": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%201%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%201%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which client should the nurse see first?",["A client with COPD and an SpO₂ of 90%","A client 1 day after surgery with pain of 4/10","A client with pneumonia who is newly confused and restless","A client with diabetes asking about foot care"],2,"New confusion and restlessness can mean low oxygen. It is new and unexpected."],["A client is found unresponsive with no pulse. After calling for help, what does the nurse do first?",["Open the airway","Give 2 rescue breaths","Start chest compressions","Check the blood pressure"],2,"For cardiac arrest the order is CAB: compressions first."],["Which finding is expected in a client with long-term COPD?",["SpO₂ of 89% on room air","New confusion","Respiratory rate of 34","SpO₂ of 80%"],0,"An SpO₂ of 88–92% is the usual target in COPD."],["A client says, \"My stomach hurts.\" What does the nurse do first?",["Give the PRN pain medicine","Assess the pain","Call the provider","Offer a warm pack"],1,"With no data yet, assess first."],["Which client should the nurse see first after report?",["A client with a leg cast whose pain is not relieved by morphine","A client with a hip replacement who wants to walk","A client with type 2 diabetes awaiting discharge teaching","A client with heart failure who has 1+ ankle edema"],0,"Pain not relieved by opioids under a cast suggests compartment syndrome."],["Which statement best describes Maslow's hierarchy in nursing priorities?",["Self-esteem needs come before safety","Physiological needs come before psychosocial needs","Teaching always comes first","Family needs come before client needs"],1,"Body needs like oxygen and fluids come before emotional needs."],["Which clients need the nurse's attention first? Select all that apply.",["A client with a glucose of 48 who is sweating","A client with a potassium of 6.8 and ECG changes","A client asking when lunch will arrive","A client with stable chronic back pain","A client with sudden chest pain"],[0,1,4],"Low glucose, dangerous potassium and new chest pain are all unstable and acute."],["The nurse gave IV morphine for pain. When should the nurse recheck the pain?",["In 4 hours","In about 15–30 minutes","At the next shift","Only if the client asks"],1,"IV drugs act fast; evaluate in about 15–30 minutes."],["A client who is anxious says, \"I can't catch my breath.\" What is the priority?",["Teach relaxation breathing","Assess breathing and oxygen saturation","Give an antianxiety medicine","Ask about stressors at home"],1,"Breathing comes before anxiety. Restlessness can be a sign of hypoxia."],["Which actions follow priority rules? Select all that apply.",["Treat an airway problem before pain","See a client with a new change before a stable one","Do discharge teaching before treating low blood pressure","Give rapid-acting insulin with the meal on time","Handle an unexpected finding before an expected one"],[0,1,3,4],"Teaching comes after survival needs like low blood pressure."]]
      },
      "Fundamentals|Chapter 2": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%202%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%202%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which task can the RN delegate to assistive personnel?",["Teaching a client to use an inhaler","Assessing a new admission","Helping a stable client walk to the bathroom","Evaluating a client's response to pain medicine"],2,"Walking a stable client is routine ADL care."],["Which client is best assigned to the LPN?",["A client just back from surgery","A client with stable diabetes who needs insulin before meals","A client with new chest pain","A client being admitted with sepsis"],1,"Stable and predictable fits LPN scope."],["Assistive personnel report a client's BP is 88/50. What does the RN do?",["Ask them to recheck it in an hour","Go assess the client","Document it and continue","Tell them to give fluids"],1,"The RN assesses abnormal findings."],["Which direction to assistive personnel is best?",["\"Take vitals when you can.\"","\"Check on Room 4.\"","\"Take Room 4's vitals at 1000 and tell me right away if the heart rate is over 110.\"","\"Let me know if anything looks off.\""],2,"Clear task, time and what to report."],["Which tasks can the RN delegate to assistive personnel? Select all that apply.",["Measuring intake and output","Bathing a stable client","Giving discharge instructions","Turning a client every 2 hours","Assessing a pressure injury"],[0,1,3],"Teaching and assessment stay with the RN."],["A float nurse from pediatrics comes to an adult medical unit. Which client is best to assign?",["A client on a heparin drip with changing labs","A stable client with pneumonia on oral antibiotics","A client being admitted from the ED","A client in alcohol withdrawal"],1,"Give a float nurse stable clients with common conditions."],["Which assignment needs to be changed?",["The same PCA cares for a neutropenic client and a client with C. diff","An LPN cares for 2 stable clients after surgery","An RN cares for a client with a new stroke","A PCA helps 3 clients with breakfast"],0,"Don't pair an immunocompromised client with an infected one."],["The nurse sees a coworker skip hand hygiene before a dressing change. What does the nurse do first?",["Report it to the manager","Stop the coworker before the dressing change","Write an incident report","Talk about it at the next staff meeting"],1,"Protect the client first, then talk privately."],["Who stays accountable for a task the RN delegates?",["The person who did the task","The charge nurse","The RN who delegated it","The provider"],2,"The RN stays accountable."],["A nurse smells alcohol on a coworker's breath during the shift. What should the nurse do?",["Ignore it unless an error happens","Report it to the charge nurse or manager","Confront the coworker in front of the team","Finish the coworker's tasks"],1,"Report possible impairment to protect clients."]]
      },
      "Fundamentals|Chapter 3": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%203%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%203%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which precautions does a client with active TB need?",["Contact","Droplet","Airborne","Standard only"],2,"TB spreads through the air: N95 and a negative-pressure room."],["A client has C. diff. Which hand hygiene is correct after care?",["Alcohol rub","Soap and water","Gloves only","Hand lotion"],1,"Alcohol doesn't kill C. diff spores."],["Which PPE is needed for a client with influenza?",["N95 respirator","Surgical mask","Gown only","No PPE"],1,"Influenza uses droplet precautions."],["What is the correct order for putting on PPE?",["Gloves, gown, mask, goggles","Gown, mask, goggles, gloves","Mask, gloves, gown, goggles","Goggles, gloves, mask, gown"],1,"Gloves go on last, over the gown cuffs."],["Which item is removed first when taking off PPE?",["Gown","Mask","Gloves","Goggles"],2,"Gloves are the dirtiest; remove them first."],["Which infections need airborne precautions? Select all that apply.",["Measles","Chickenpox","MRSA wound","Tuberculosis","Pertussis"],[0,1,3],"MRSA is contact; pertussis is droplet."],["Which action is correct for a neutropenic client?",["Put fresh flowers in the room","Take rectal temperatures","Screen visitors for illness","Share equipment with other clients"],2,"Protect the client from germs; no rectal temps."],["A nurse gets a needlestick from a used needle. What is the first action?",["Squeeze the site and apply bleach","Wash the site with soap and water","Finish the shift, then report it","Recap the needle"],1,"Wash right away, then report."],["Which actions maintain a sterile field? Select all that apply.",["Keep sterile items above the waist","Turn your back to get supplies","Treat the outer 1-inch border as not sterile","Reach across the field","Keep the field in view at all times"],[0,2,4],"Never turn your back on or reach across a sterile field."],["Where does the nurse remove an N95 respirator?",["At the bedside","Inside the room by the door","After leaving the room and closing the door","It doesn't matter"],2,"Remove it outside the room."]]
      },
      "Fundamentals|Chapter 4": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%204%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%204%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which action best prevents falls for a confused client?",["Raise all 4 side rails","Keep the bed in the lowest position with wheels locked","Apply wrist restraints","Keep the room dark at night"],1,"Low bed and locked wheels; 4 side rails can count as a restraint."],["A client starts having a tonic-clonic seizure. What does the nurse do first?",["Put a padded tongue blade in the mouth","Turn the client to the side","Hold the arms down","Give oral medicine"],1,"Side-lying protects the airway."],["Where does the nurse tie a wrist restraint?",["To the side rail","To the bed frame with a quick-release knot","To the headboard","Tightly with a square knot"],1,"Bed frame, quick-release knot."],["What does the nurse do first when finding a fire in a client's room?",["Pull the alarm","Rescue the client","Close the doors","Use the extinguisher"],1,"RACE: Rescue comes first."],["Which type of extinguisher is used for an electrical fire?",["Class A only","Class B only","Class C or ABC","Water"],2,"C is for electrical; ABC works on all."],["In a mass-casualty event, which client gets a red tag?",["A client with a sprained ankle who can walk","A client with respirations of 36 and no radial pulse","A client not breathing after the airway is opened","A client with a forearm fracture and good pulses"],1,"Fast breathing and poor perfusion need care now."],["Which are proper restraint practices? Select all that apply.",["Try less restrictive options first","Get a provider order","Use a PRN order","Release and reposition at least every 2 hours","Document alternatives tried"],[0,1,3,4],"Restraint orders are never PRN."],["A client fell in the bathroom. What is the nurse's first action?",["Help the client back to bed","Assess the client for injury","Write an incident report","Call the family"],1,"Assess before moving the client."],["Which charting statement about a fall is correct?",["\"Incident report filed.\"","\"Client found on floor at 0300; alert, no visible injury; provider notified.\"","\"Client fell because of poor staffing.\"","\"Client was careless.\""],1,"Chart objective facts. Don't mention the incident report."],["How long does a restraint order for violent behavior last for an adult?",["1 hour","4 hours","12 hours","24 hours"],1,"Adults 4 hours; ages 9–17 2 hours; under 9, 1 hour."]]
      },
      "Fundamentals|Chapter 5": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%205%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%205%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Who is responsible for explaining a surgery's risks and benefits?",["The nurse","The provider doing the procedure","The charge nurse","The family"],1,"The provider explains; the nurse witnesses."],["Before signing consent, a client asks, \"What exactly will they remove?\" What does the nurse do?",["Explain the surgery","Have the client sign and ask the surgeon later","Hold the consent and notify the provider","Ask the family to explain"],2,"The client is not yet informed. The provider must answer."],["A nurse gives a shot after the client refused it. This is:",["Assault","Battery","Defamation","Negligence"],1,"Battery is touching without consent."],["Which are elements of malpractice? Select all that apply.",["Duty","Breach of duty","Causation","Damages","Intent to harm"],[0,1,2,3],"Intent is not required for malpractice."],["How does the nurse correct an error in a paper chart?",["Use correction fluid","Erase it","Draw one line through it, write \"error,\" initial and date","Tear out the page"],2,"The original entry must stay readable."],["A competent client wants to leave against medical advice. What does the nurse do?",["Lock the door","Explain the risks, notify the provider and document","Apply restraints","Call security to keep the client in bed"],1,"Stopping a competent adult is false imprisonment."],["Which actions violate HIPAA? Select all that apply.",["Discussing a client in the elevator","Giving report to the oncoming nurse","Posting a story about a client on social media without using the client's name","Leaving the chart open on the screen in the hall","Sharing results with the client's provider"],[0,2,3],"Report and provider communication are part of care. A post can identify a client even without a name."],["A client declines chemotherapy after hearing the risks. Which principle does the nurse honor by supporting the choice?",["Beneficence","Autonomy","Justice","Fidelity"],1,"Autonomy is the right to decide."],["The nurse thinks an ordered dose is too high. What is the first action?",["Give it as ordered","Give half the dose","Hold it and clarify with the provider","Ask another nurse to give it"],2,"Never carry out an order you believe is unsafe."],["Which situations does the nurse have to report? Select all that apply.",["Suspected child abuse","Suspected elder abuse","A new case of tuberculosis","A client's request for a second opinion","A gunshot wound"],[0,1,2,4],"Mandatory reporting covers abuse, certain diseases and gunshot wounds."]]
      },
      "Fundamentals|Chapter 6": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%206%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%206%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which BP cuff error gives a falsely high reading?",["Cuff too large","Cuff too small","Arm at heart level","Client sitting with feet flat"],1,"A small cuff needs more pressure to close the artery."],["Which client finding should the nurse report right away?",["Heart rate 88/min","Respirations 16/min","SpO₂ 89% in a client without lung disease","Temperature 37.1 °C"],2,"Below 95% is low for most adults."],["A client's BP is 128/78 lying and 102/66 standing. This shows:",["Normal findings","Orthostatic hypotension","Hypertension","A cuff error"],1,"A systolic drop of 20 or more on standing."],["Which pain scale fits a 2-year-old?",["0–10 numeric scale","Wong-Baker FACES","FLACC","Verbal description"],2,"FLACC is behavior-based for young children."],["The nurse gave oral oxycodone at 1000. When should pain be reassessed?",["1010","1030–1100","1400","At the next dose"],1,"Oral meds peak in about 30–60 minutes."],["Which findings can make a pulse oximeter read falsely low? Select all that apply.",["Cold fingers","Poor circulation","Dark nail polish","Client movement","Normal BP"],[0,1,2,3],"Poor signal causes low readings."],["How does the nurse take a tympanic temperature on an adult?",["Pull the ear down and back","Pull the ear up and back","Don't move the ear","Pull the ear forward"],1,"Up and back straightens the adult ear canal."],["In what order is the abdomen assessed?",["Palpate, percuss, auscultate, inspect","Inspect, auscultate, percuss, palpate","Inspect, palpate, percuss, auscultate","Auscultate, inspect, palpate, percuss"],1,"Listen before touching."],["Which lung sound is an emergency?",["Fine crackles at the bases","Expiratory wheezes","Stridor","Rhonchi that clear with coughing"],2,"Stridor means the upper airway is narrowing."],["A client rates pain 8/10 but is laughing with visitors. What does the nurse do?",["Document that the client is not in pain","Accept the rating and offer treatment","Tell the client the pain can't be that high","Wait until visitors leave"],1,"Pain is what the client says it is."]]
      },
      "Fundamentals|Chapter 7": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%207%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%207%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which is an acceptable way to identify a client before giving medicine?",["Room number and name","Name and date of birth","Asking \"Are you Mr. Lee?\"","Bed number"],1,"Use 2 identifiers; let the client state them."],["Which order is written correctly?",["Insulin 10 U","Morphine 2.0 mg","Digoxin .125 mg","Heparin 5,000 units"],3,"Write out \"units\"; leading zero yes, trailing zero no."],["Which injection angle is used for a TB skin test?",["5–15°","45°","90°","30–45°"],0,"Intradermal injections go in almost flat."],["Which action is correct for subcutaneous enoxaparin?",["Aspirate before injecting","Massage the site after","Don't aspirate or massage","Give it IM"],2,"Both increase bruising."],["A client says, \"This pill is a different color than usual.\" What does the nurse do?",["Give it; generics vary","Stop and check the order and the drug","Tell the client it's fine","Crush it in applesauce"],1,"Listen to the client; it could be an error."],["Which drugs should not be crushed? Select all that apply.",["Enteric-coated aspirin","Metoprolol XL","Nifedipine ER","Plain acetaminophen tablet","Oxycodone SR"],[0,1,2,4],"Coated and extended-release pills must stay whole."],["The nurse gives the wrong dose. What is the first action?",["Fill out an incident report","Assess the client","Call the pharmacy","Tell the charge nurse"],1,"Client safety comes first."],["Which drug is never given IV push?",["Furosemide","Morphine","Potassium chloride","Ondansetron"],2,"IV push potassium can stop the heart."],["Which actions are safe with inhalers? Select all that apply.",["Give the bronchodilator before the steroid","Wait about 1 minute between puffs","Rinse the mouth after a steroid inhaler","Breathe in fast and short","Hold the breath about 10 seconds"],[0,1,2,4],"Breathe in slowly and deeply with an MDI."],["What is the best way to measure an oral liquid for a child?",["A kitchen teaspoon","An oral syringe","A medicine cup for any dose","Estimate it"],1,"Oral syringes measure small doses accurately."]]
      },
      "Fundamentals|Chapter 8": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%208%20Notes.pdf?v=38bb657b45',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%208%20Slides.pptx?v=c7be4a7f7c',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which is an early sign of hypoxia?",["Cyanosis","Restlessness","Bradycardia","Coma"],1,"Cyanosis and bradycardia are late signs."],["What is the flow range for a nasal cannula?",["1–6 L/min","6–10 L/min","10–15 L/min","15–20 L/min"],0,"Higher flows dry the nose without adding much oxygen."],["Why must a simple face mask run at least 5 L/min?",["To humidify the air","To flush out exhaled CO₂","To prevent a fire","To keep the mask on"],1,"Lower flow lets the client rebreathe CO₂."],["Which device gives the most precise oxygen percentage?",["Nasal cannula","Simple mask","Venturi mask","Nonrebreather"],2,"The adapter sets an exact percentage."],["When does the nurse apply suction?",["While inserting the catheter","Only while withdrawing the catheter","The whole time","Before inserting"],1,"Suctioning on the way in removes oxygen without clearing anything."],["During suctioning, the heart rate drops from 88 to 50. What does the nurse do?",["Keep suctioning to clear the airway","Stop suctioning and give oxygen","Increase the suction pressure","Give atropine"],1,"Vagal stimulation slows the heart; stop and oxygenate."],["Which items belong at the bedside of a client with a tracheostomy? Select all that apply.",["Obturator","Spare trach tube","Suction equipment","Bag-valve mask","Petroleum jelly"],[0,1,2,3],"Petroleum products are flammable with oxygen."],["How are trach ties changed safely?",["Remove old ties, then apply new ones","Keep old ties on until new ties are secure","Tie them as tight as possible","Change them without help on a new trach"],1,"This prevents the tube from coming out."],["Which actions follow oxygen safety? Select all that apply.",["No smoking in the room","Use a water-based lubricant for dry lips","Humidify nasal cannula flow above 4 L/min","Use a wool blanket","Keep open flames away"],[0,1,2,4],"Wool can create static sparks."],["A client is choking and can't speak or cough. What does the nurse do?",["Encourage coughing","Give cycles of 5 back blows, then 5 abdominal thrusts","Give water","Do a blind finger sweep"],1,"Can't speak or cough = severe blockage. Call for help and repeat 5 back blows, then 5 abdominal thrusts, until the object comes out or the client becomes unresponsive (then start CPR). This is the current 2025 AHA guidance; older materials teach abdominal thrusts alone."]]
      },
      "Fundamentals|Chapter 9": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%209%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%209%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which finding best shows a fluid volume excess?",["Weight loss of 1 kg","Bounding pulse and crackles","Dry mouth","Flat neck veins"],1,"Extra fluid fills the vessels and lungs."],["A client gained 2 kg since yesterday. How much fluid is this about?",["200 mL","1 L","2 L","4 L"],2,"1 kg is about 1 L."],["Which IV fluid is used first for a client in shock from bleeding?",["0.45% sodium chloride","0.9% sodium chloride","D5W","3% sodium chloride"],1,"Isotonic fluid stays in the vessels."],["Which fluid should be avoided in a client with brain swelling?",["0.45% sodium chloride","0.9% sodium chloride","Lactated Ringer's","3% sodium chloride"],0,"Hypotonic fluid moves into brain cells and worsens swelling."],["Which ECG change goes with a potassium of 6.6 mEq/L?",["U waves","Peaked T waves","Flat T waves","No change"],1,"Peaked T waves are a classic sign of high potassium."],["Before giving IV potassium, the nurse checks:",["Bowel sounds","Urine output","Pupil size","Capillary refill"],1,"Potassium leaves through the kidneys; poor output causes buildup."],["An IV site is cool, pale and swollen. What does the nurse do first?",["Flush the IV","Stop the infusion","Apply a warm compress and continue","Raise the bag higher"],1,"This is infiltration: stop, then remove and elevate."],["Which are signs of fluid volume deficit? Select all that apply.",["Fast, weak pulse","Low BP on standing","Dark urine","Crackles","Weight loss"],[0,1,2,4],"Crackles point to excess fluid."],["A client's face twitches when the cheek is tapped. Which lab does the nurse check?",["Sodium","Calcium","Glucose","Potassium"],1,"Chvostek's sign means low calcium."],["Air is seen in the IV tubing, and the client becomes short of breath. How is the client positioned?",["Right side, head up","Left side, head down","Flat on the back","Sitting upright"],1,"Left side, head down traps air in the right side of the heart."]]
      },
      "Fundamentals|Chapter 10": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%2010%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%2010%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which food is allowed on a clear liquid diet?",["Milk","Orange juice with pulp","Gelatin","Cream soup"],2,"Clear liquids you can see through, with no milk or pulp."],["Which choice shows understanding of a low-sodium diet?",["Canned soup","Deli turkey sandwich","Fresh grilled chicken with steamed vegetables","Pickles"],2,"Fresh foods are lowest in sodium."],["Which foods should a client with celiac disease avoid? Select all that apply.",["Wheat bread","Barley soup","Rye crackers","Rice","Corn tortillas"],[0,1,2],"Rice and corn are naturally gluten free."],["Which food is highest in potassium?",["Apple","Banana","White rice","Bread"],1,"Bananas, oranges and potatoes are high in potassium."],["What is the best way to confirm placement of a new feeding tube before first use?",["Air bubble test","X-ray","Ask the client","Check for coughing"],1,"X-ray is the gold standard."],["How is the client positioned during a continuous tube feeding?",["Flat","Head of bed at least 30°","Left side, head down","Prone"],1,"Raising the head prevents aspiration."],["Which actions are correct for giving medicines through a feeding tube? Select all that apply.",["Flush with water before and after","Give each medicine separately","Mix all medicines into the formula","Crush extended-release tablets","Flush between medicines"],[0,1,4],"Never mix medicines into formula or crush extended-release pills."],["The TPN bag is empty and the new bag isn't ready. What does the nurse hang?",["0.9% sodium chloride","10% dextrose","Lactated Ringer's","Nothing; stop the line"],1,"Dextrose prevents a sudden drop in glucose."],["Which lab does the nurse check most often during TPN?",["Blood glucose","Hemoglobin","Platelets","INR"],0,"TPN is high in sugar."],["A client with dysphagia coughs and has a wet-sounding voice while eating. What does the nurse do?",["Offer a straw","Stop the meal and report it","Give larger bites","Lay the client flat"],1,"These are signs of aspiration."]]
      },
      "Fundamentals|Chapter 11": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%2011%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%2011%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Where does the nurse get a urine sample from a client with a catheter?",["The drainage bag","The catheter port with a sterile syringe","By disconnecting the tubing","From the bedpan"],1,"The bag holds old, contaminated urine."],["How is the client positioned for an enema?",["Right side","Left side (Sims)","Prone","High Fowler's"],1,"Left side follows the shape of the colon."],["Which stoma finding does the nurse report right away?",["Pink and moist","Red and moist","Dark purple","Slight bleeding when cleaned"],2,"Dusky or purple means poor blood flow."],["A client with an ileostomy has watery output. What is the priority risk?",["Constipation","Dehydration","Weight gain","High blood pressure"],1,"Ileostomies lose fluid and electrolytes."],["Intact skin over the sacrum is red and doesn't blanch. What stage is this?",["Stage 1","Stage 2","Stage 3","Unstageable"],0,"Nonblanchable redness on intact skin is stage 1."],["Which actions help prevent pressure injuries? Select all that apply.",["Reposition at least every 2 hours in bed","Massage red bony areas","Use a lift sheet to move the client","Keep the skin clean and dry","Raise the head of the bed to 60° all day"],[0,2,3],"Massage and high head-of-bed angles cause damage and shear."],["A wound with exposed bone is staged as:",["Stage 2","Stage 3","Stage 4","Deep tissue injury"],2,"Bone, tendon or muscle means stage 4."],["Which drainage suggests infection?",["Serous","Serosanguineous","Purulent","Sanguineous"],2,"Thick, cloudy drainage suggests infection."],["A client coughs and says, \"Something popped.\" Intestine is visible in the incision. What does the nurse do first?",["Push the intestine back in","Cover with a sterile saline-soaked dressing","Give a drink of water","Have the client walk"],1,"Keep the organs moist and protected, then call the surgeon."],["Which actions prevent catheter-associated UTIs? Select all that apply.",["Keep the bag below the bladder","Remove the catheter as soon as possible","Place the bag on the floor","Keep tubing free of kinks","Use sterile technique to insert"],[0,1,3,4],"The bag should never touch the floor."]]
      },
      "Fundamentals|Chapter 12": {
        notebook: true,
        pdf: '../../files/fundamentals/notes/STAT-RN%20Fundamentals%20Chapter%2012%20Notes.pdf',
        sprite: '',
        pptx: '../../files/fundamentals/slides/STAT-RN%20Fundamentals%20Chapter%2012%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["On which side does the client hold a cane?",["The weak side","The strong side","Either side","The dominant hand"],1,"The cane supports the weak leg from the strong side."],["How does a client with crutches go up stairs?",["Crutches first","Weak leg first","Strong leg first","Both legs together"],2,"Up with the good."],["Where should the crutch pads rest?",["In the armpit","2–3 finger widths below the armpit","At the waist","At the elbow"],1,"Pressure in the armpit can injure nerves."],["Which are complications of immobility? Select all that apply.",["Pneumonia","Blood clots","Constipation","Contractures","Weight gain from muscle"],[0,1,2,3],"Immobility causes muscle loss, not muscle gain."],["A client feels dizzy when standing after 3 days in bed. What should the nurse have done first?",["Have the client dangle at the edge of the bed","Stand the client quickly","Give a sedative","Lower the head of the bed"],0,"Dangling lets the BP adjust."],["What position is used for an enema?",["Right side","Left Sims'","Supine","Trendelenburg"],1,"Left side follows the colon."],["After a liver biopsy, the client lies:",["On the left side","On the right side","Prone","High Fowler's"],1,"The right side puts pressure on the biopsy site."],["A dying client has noisy, gurgling breathing. What does the nurse do first?",["Suction deeply every hour","Turn the client onto the side","Give IV fluids","Start oxygen at 15 L/min"],1,"Repositioning lets secretions drain."],["Which signs show death is near? Select all that apply.",["Mottled, cool feet","Cheyne-Stokes breathing","Less urine output","Increased appetite","Less responsive"],[0,1,2,4],"Appetite decreases near death."],["A family member asks if the dying client can still hear them. What does the nurse say?",["\"No, they are unconscious.\"","\"Hearing is often the last sense to go, so keep talking to them.\"","\"Only if they open their eyes.\"","\"It doesn't matter now.\""],1,"Hearing often stays until the end."]]
      }
    };
    const courses = Object.keys(CHAPTERS);
    let sCourse = null, sNum = null;
    try { sCourse = window.localStorage.getItem('statrn-course'); sNum = window.localStorage.getItem('statrn-chapter'); } catch (e) {}
    const course = "Fundamentals";
    const flat = [];
    CHAPTERS[course].forEach((p) => p.chapters.forEach((x) => flat.push({ num: x.num, title: x.title, id: x.id, part: p.title.split(' · ').pop() })));
    let idx = st.idx;
    if (idx === undefined) { idx = flat.findIndex((x) => x.num === sNum); if (idx < 0) idx = 0; }
    const cur = flat[idx];
    const key = course + '|' + cur.num;
    const KEY = cur.id || cur.num;
    const FNAME = "Fundamentals " + cur.num;
    const note = NOTES[key];
    const abs = (u) => { if (!u) return ''; try { return new URL(u, window.location.href).href; } catch (e) { return u; } };
    const WS = {"FUN Ch. 1": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%201%20Worksheet.pdf", "FUN Ch. 2": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%202%20Worksheet.pdf", "FUN Ch. 3": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%203%20Worksheet.pdf", "FUN Ch. 4": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%204%20Worksheet.pdf", "FUN Ch. 5": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%205%20Worksheet.pdf", "FUN Ch. 6": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%206%20Worksheet.pdf", "FUN Ch. 7": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%207%20Worksheet.pdf", "FUN Ch. 8": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%208%20Worksheet.pdf?v=f7a05803de", "FUN Ch. 9": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%209%20Worksheet.pdf", "FUN Ch. 10": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%2010%20Worksheet.pdf", "FUN Ch. 11": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%2011%20Worksheet.pdf", "FUN Ch. 12": "../../files/fundamentals/worksheets/STAT-RN%20Fundamentals%20Chapter%2012%20Worksheet.pdf"};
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
    const SECS = {"FUN Ch. 1": ["ABCs and Maslow","Acute vs chronic, stable vs unstable","Assess first, or act?","Who do you see first?","★ Top 5 review"], "FUN Ch. 2": ["Who does what","The 5 rights of delegation","Making assignments","Supervising and speaking up","★ Top 5 review"], "FUN Ch. 3": ["Chain of infection and hand hygiene","Isolation precautions","Putting on and taking off PPE","Special situations","★ Top 5 review"], "FUN Ch. 4": ["Falls and seizure safety","Restraints","Fire and electrical safety","Disasters and triage","★ Top 5 review"], "FUN Ch. 5": ["Consent and client rights","Privacy and documentation","Negligence and legal terms","Ethics and advocacy","★ Top 5 review"], "FUN Ch. 6": ["Normal adult vital signs","Temperature and pulse oximetry","Pain assessment","Focused assessments","★ Top 5 review"], "FUN Ch. 7": ["Rights and checks","Orders and high-alert drugs","Routes and technique","Errors and special populations","★ Top 5 review"], "FUN Ch. 8": ["Spotting hypoxia","Oxygen devices","Suctioning","Tracheostomy and airway emergencies","★ Top 5 review"], "FUN Ch. 9": ["Too little or too much fluid","IV fluid types","Key electrolytes","IV sites and complications","★ Top 5 review"], "FUN Ch. 10": ["Nutrition assessment and safe eating","Therapeutic diets","Tube feedings","Total parenteral nutrition (TPN)","★ Top 5 review"], "FUN Ch. 11": ["Urinary elimination","Bowel elimination and ostomies","Pressure injuries","Wound care","★ Top 5 review"], "FUN Ch. 12": ["Immobility and safe moving","Canes, walkers and crutches","Common client positions","End-of-life care","★ Top 5 review"]};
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
    const FLASH = {"FUN Ch. 1": [["ABCs","Airway, then breathing, then circulation: the first priority rule",0],["CAB","Compressions, airway, breathing: the order in cardiac arrest",0],["Maslow's hierarchy","Physiological needs, then safety, then love and belonging, esteem and self-actualization",0],["Acute vs chronic","A new, sudden problem comes before a long-term, expected one",1],["Unstable client","Findings are changing or outside the expected range; see first",1],["Expected finding","Normal for that condition (for example, SpO₂ 88–92% in COPD)",1],["ADPIE","Assess, diagnose (analyze), plan, implement, evaluate",2],["Recognize cues","First step of the clinical judgment model: notice what matters in the data",2],["Evaluate outcomes","Last step: check whether your action worked",2],["SBAR","Situation, Background, Assessment, Recommendation: a way to report changes",3],["Time-critical med","A drug that must be given on time, like mealtime insulin or a first sepsis antibiotic",3],["Survival, comfort, teaching","The order of needs when choosing what to do first",3]], "FUN Ch. 2": [["Delegation","Giving a task to another team member while keeping accountability",0],["EAT","Evaluate, Assess, Teach: tasks the RN can't delegate",0],["LPN/LVN scope","Stable, predictable clients; data collection; reinforces teaching",0],["Assistive personnel","UAP, CNA or PCA: ADLs, walking, I&O, vitals on stable clients",0],["Right task","Routine, predictable and low-risk",1],["Right circumstance","The client is stable",1],["Right directions","Clear steps plus what to report and when",1],["Accountability","The RN stays responsible for delegated care",1],["Float nurse","Gets clients like those on their usual unit",2],["Infection and assignments","Don't pair an immunocompromised client and an infected client with the same staff",2],["Chain of command","Charge nurse, then nurse manager, then up",3],["Client abandonment","Leaving after accepting an assignment without a handoff",3]], "FUN Ch. 3": [["Chain of infection","Agent, reservoir, portal of exit, transmission, portal of entry, susceptible host",0],["Standard precautions","Treat all blood and body fluids as infectious, for every client",0],["C. diff hand hygiene","Soap and water; alcohol doesn't kill spores",0],["Contact precautions","Gown and gloves; dedicated equipment (MRSA, C. diff, scabies)",1],["Droplet precautions","Surgical mask (influenza, pertussis, bacterial meningitis)",1],["Airborne precautions","N95 and a negative-pressure room (TB, measles, chickenpox)",1],["Negative-pressure room","Air flows in, not out; door stays closed",1],["Putting on PPE","Gown, mask or respirator, goggles, gloves",2],["Taking off PPE","Gloves, goggles, gown, mask: alphabetical order",2],["Neutropenic precautions","No fresh flowers, screen visitors, no rectal temps",3],["Needlestick","Wash with soap and water, report, follow post-exposure protocol",3],["Sterile field border","The outer 1 inch is not sterile",3]], "FUN Ch. 4": [["Fall risk factors","Age over 65, past fall, sedatives, confusion, urgency, dizziness on standing",0],["Fall prevention","Low bed, locked wheels, call light in reach, nonskid socks",0],["Seizure first aid","Turn to the side, don't restrain, nothing in the mouth, time it",0],["Status epilepticus","Seizure longer than 5 minutes: an emergency",0],["Restraint order","Needs a provider order; never PRN",1],["Restraint renewal (violent behavior)","Adults every 4 hours, ages 9–17 every 2 hours, under 9 every 1 hour",1],["Quick-release knot","Tie restraints to the bed frame, never the side rail",1],["RACE","Rescue, Alarm, Contain, Extinguish or evacuate",2],["PASS","Pull, Aim, Squeeze, Sweep",2],["Class C fire","Electrical fire",2],["Red tag","Immediate care: life-threatening but survivable",3],["Black tag","Expectant: unlikely to survive with available help",3]], "FUN Ch. 5": [["Informed consent","Provider explains; nurse witnesses the signature and checks understanding",0],["Implied consent","Emergency care when the client can't consent and no one else is available",0],["Living will","A written statement of the client's wishes for end-of-life care",0],["Health care power of attorney","Names the person who makes decisions if the client can't",0],["HIPAA","Share health information only with people who need to know",1],["Correcting a paper chart","One line through, \"error,\" initials and date; never erase",1],["Malpractice elements","Duty, breach, causation, damages",2],["Battery","Touching a client without consent",2],["False imprisonment","Holding a client against their will, including restraints without an order",2],["Autonomy","The client's right to make their own decisions",3],["Nonmaleficence","Do no harm",3],["Veracity","Tell the truth",3]], "FUN Ch. 6": [["Normal adult heart rate","60–100/min",0],["Normal adult respirations","12–20/min",0],["Cuff too small","Falsely high BP reading",0],["Orthostatic hypotension","Systolic drops 20 or more, or diastolic 10 or more, within 3 minutes of standing",0],["Tympanic temperature","Adults: pull ear up and back; under 3: down and back",1],["Falsely low SpO₂","Cold fingers, poor circulation, movement, dark nail polish",1],["Wong-Baker FACES","Pain scale for children about 3 and older",2],["FLACC","Pain scale for infants, young children and nonverbal clients",2],["Reassessing pain","About 15–30 minutes after IV, 30–60 minutes after oral",2],["Abdominal assessment order","Inspect, auscultate, percuss, palpate",3],["Stridor","High-pitched sound on breathing in: upper airway emergency",3],["GCS 8 or less","Client likely can't protect the airway",3]], "FUN Ch. 7": [["Client identifiers","Use 2, such as name and date of birth; never the room number",0],["3 checks","When removing, preparing, and at the bedside",0],["Before digoxin","Check the apical pulse for 1 full minute",0],["Verbal order","Write it down and read it back",1],["High-alert drugs","Insulin, anticoagulants, opioids, concentrated potassium, chemo",1],["Trailing zero","Never write 1.0 mg; write 1 mg",1],["Leading zero","Always write 0.5 mg, not .5 mg",1],["Intradermal angle","5–15°",2],["Subcutaneous heparin","Don't aspirate or massage",2],["Preferred adult IM site","Ventrogluteal",2],["Extended-release pills","Don't crush (ER, XR, SR, LA)",2],["After a med error","Assess the client, notify the provider, file an incident report",3]], "FUN Ch. 8": [["Early hypoxia","Restlessness, confusion, fast heart rate and breathing",0],["Late hypoxia","Cyanosis, slow heart rate, drowsiness",0],["Incentive spirometer","About 10 times an hour while awake",0],["Nasal cannula flow","1–6 L/min",1],["Simple face mask","At least 5 L/min to flush out CO₂",1],["Venturi mask","Most precise oxygen percentage",1],["Nonrebreather","10–15 L/min; bag at least 2/3 full",1],["Suction time","10–15 seconds or less per pass",2],["When to apply suction","Only while withdrawing the catheter",2],["Before suctioning","Hyperoxygenate",2],["Trach bedside supplies","Obturator, spare trach, suction, bag-valve mask",3],["Changing trach ties","Keep old ties on until new ties are secure",3]], "FUN Ch. 9": [["Daily weight","Best measure of fluid change: 1 kg = about 1 L",0],["Minimum urine output","At least 30 mL/h (0.5 mL/kg/h)",0],["Fluid volume excess","Bounding pulse, high BP, crackles, edema, weight gain",0],["Isotonic fluids","0.9% sodium chloride, lactated Ringer's: stay in the vessels",1],["Hypotonic fluid","0.45% sodium chloride: moves water into cells",1],["Hypertonic fluid","3% sodium chloride: pulls water out of cells",1],["Normal potassium","3.5–5.0 mEq/L",2],["Hyperkalemia ECG","Peaked T waves",2],["Trousseau's sign","Hand spasm with a BP cuff inflated: low calcium",2],["Infiltration","Cool, pale, swollen site: stop, remove, elevate",3],["Phlebitis","Red, warm, tender site: stop, remove, warm compress",3],["Air embolism position","Left side, head down",3]], "FUN Ch. 10": [["Normal BMI","18.5–24.9",0],["Prealbumin","Shows recent changes in protein status",0],["Dysphagia eating position","Upright 90°, chin tucked, small bites",0],["Clear liquid diet","Broth, gelatin, apple juice, ice pops; no milk or pulp",1],["Renal diet","Limit sodium, potassium and phosphorus",1],["Celiac disease diet","No wheat, barley or rye",1],["High-potassium foods","Bananas, oranges, potatoes, tomatoes, spinach",1],["First tube placement check","X-ray before first use",2],["Gastric aspirate pH","Usually 5 or lower",2],["Tube feeding position","Head of bed at least 30°",2],["TPN glucose checks","Every 4–6 hours",3],["TPN bag runs out","Hang 10% dextrose until the new bag arrives",3]], "FUN Ch. 11": [["Catheter bag","Below the bladder and off the floor",0],["Urine sample from a catheter","From the port with a sterile syringe, never the bag",0],["Void after catheter removal","Within about 6–8 hours",0],["Enema position","Left side-lying (Sims)",1],["Healthy stoma","Pink-red and moist",1],["Ostomy pouch opening","About 1/8 inch (3 mm) larger than the stoma",1],["Braden scale","18 or less = at risk for pressure injury",2],["Stage 1 pressure injury","Intact skin with redness that doesn't blanch",2],["Stage 4 pressure injury","Bone, tendon or muscle exposed",2],["Serosanguineous drainage","Pink, thin drainage",3],["Purulent drainage","Thick and cloudy: infection",3],["Evisceration care","Sterile saline-soaked dressing, knees bent, call the surgeon",3]], "FUN Ch. 12": [["Immobility complications","Clots, pneumonia, pressure injuries, constipation, contractures",0],["Dangling","Sitting at the edge of the bed before standing to prevent orthostatic hypotension",0],["Transfer direction","Toward the client's strong side",0],["Cane","Hold on the strong side; move the cane and weak leg together",1],["Crutch fit","2–3 finger widths below the armpit; weight on the hands",1],["Crutches on stairs","Up with the good, down with the bad",1],["Sims' position","Left side-lying: enemas",2],["After a liver biopsy","Lie on the right side",2],["High Fowler's","Head of bed about 90°: breathing and eating",2],["Hospice","For a life expectancy of about 6 months or less",3],["Death rattle","Reposition; glycopyrrolate or atropine as ordered",3],["Last sense to go","Hearing",3]]};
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
    const PLAIN = {"FUN Ch. 1": [["Problems that threaten life come first: airway, then breathing, then circulation. After that, basic body needs come before emotional needs.","Most \"what do you do first\" questions are solved by asking which problem could kill or harm the client soonest."],["A new or sudden problem beats an old one. A client who is changing beats one who is steady. A finding you wouldn't expect beats one you would.","Many answer choices describe sick clients. The one who needs you first is the one whose problem is new, changing or unexpected."],["If you don't have enough information, gather it first. If the information already shows an emergency, act.","NCLEX often offers \"assess\" and \"act\" answers side by side. Knowing which one fits the data is the key."],["Look for the client who could be harmed soonest. Teaching and routine care can wait.","Choosing the right client first is tested in almost every priority and management-of-care question."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 2": [["The RN assesses, teaches and evaluates. The LPN cares for stable clients. Assistive personnel help with daily care.","Delegation questions ask you to match a task to the right team member. Picking wrong can put a client at risk."],["Before you hand off a task, check that it is the right task, situation, person, directions and follow-up.","You stay responsible for what you delegate. The 5 rights keep the client safe."],["Match each client to the staff member whose skills fit. The sickest clients go to the RN.","Assignment questions test safety: the right skill level, infection risks and staff limits."],["If someone does something unsafe, protect the client first, then talk about it privately. Use the chain of command if it continues.","The NCLEX tests what to do about unsafe practice, impaired coworkers and unsafe assignments."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 3": [["An infection needs a germ, a place to live, a way out, a way to travel, a way in and a person who can get sick. Break any link and it stops.","Hand hygiene and standard precautions prevent most infections you'll see in the hospital."],["Some germs spread by touch, some by large droplets and some through the air. Each needs different protection.","The NCLEX asks which precautions, PPE and room each infection needs."],["Put PPE on from the body outward and take it off so the dirtiest parts come off first, without touching the outside.","Most self-contamination happens while taking PPE off."],["Some clients need extra protection, and some tasks carry extra risk to you.","Neutropenia, sharps injuries, catheters and sterile technique are common test topics."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 4": [["Find out who is likely to fall and make their space safe. For seizures, protect the client from injury and keep the airway open.","Falls are one of the most common injuries in hospitals, and safety questions show up across the NCLEX."],["Restraints are a last resort. Try other options first, get an order and check the client often.","Restraint rules protect clients' rights and safety, and they are a favorite NCLEX topic."],["In a fire, get people out of danger, sound the alarm, close doors and then fight or escape the fire.","RACE and PASS are tested every year and you'll use them in every facility."],["In a disaster, you sort clients to save the most lives with the help you have.","Triage tag questions test whether you can spot who needs care now, who can wait and who can't be saved."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 5": [["Clients have the right to understand and agree to their care, and to say no. The provider explains the procedure; the nurse makes sure the client understood before signing.","Consent questions test what the nurse does, and doesn't do, before a procedure."],["Share health information only with people caring for the client. Chart facts, on time, and never hide a mistake.","HIPAA and charting rules show up in management-of-care questions and protect you legally."],["Malpractice means a nurse had a duty, didn't meet the standard of care, and the client was harmed because of it.","The NCLEX asks you to name the legal term for a situation and to spot actions that could lead to a lawsuit."],["Ethical principles guide hard choices. Your job is to speak up for the client and protect them from harm.","Ethics questions ask which principle applies, and what to do with an order you think is unsafe."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 6": [["Know the normal ranges so a number that is off stands out. Measure the right way, or the number can be wrong.","Many questions hinge on spotting an abnormal value or a measurement error."],["Each temperature route has rules, and a pulse oximeter can be fooled.","Route choice and error sources are common test details."],["Pain is whatever the client says it is. Pick a pain scale that fits the client, treat the pain, then check again.","Pain is assessed in every client, and choosing the right scale is a frequent question."],["A focused assessment checks one body system closely, in the right order.","You need to recognize abnormal sounds and findings quickly."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 7": [["Before any medicine, make sure it is the right client, drug, dose, route and time, then document it.","Medication errors are a leading cause of harm, and safety steps are tested in almost every pharm question."],["Some abbreviations cause errors and are banned. Some drugs cause serious harm if given wrong, so they get a second check.","Error-prone abbreviations and high-alert drugs are frequent NCLEX safety topics."],["Each route has its own needle, angle and tricks. Some pills can't be crushed.","Technique questions test the details that keep a drug working and the client safe."],["If an error happens, check the client first. Older adults and children need extra care with doses.","What to do after an error, and how age changes dosing, are common questions."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 8": [["Low oxygen shows up first as restlessness and a fast heart rate. Blue skin is a late sign.","Early hypoxia is easy to miss, and catching it is a top priority."],["Each device gives a different amount of oxygen. Choose based on how much the client needs.","Device flow rates and oxygen safety are common NCLEX facts."],["Suction clears the airway, but it also removes oxygen. Keep it short and give oxygen before.","Suctioning steps are tested because doing it wrong can cause hypoxia and a slow heart rate."],["Keep emergency trach supplies at the bedside at all times. Know what to do if the airway is blocked or the tube comes out.","Trach care and airway emergencies are high-stakes NCLEX questions."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 9": [["A dry client has a fast heart rate, low BP and dark urine. A client with too much fluid has swelling, crackles and weight gain.","Fluid balance shows up in almost every body system on the NCLEX."],["IV fluids are matched to the body's concentration. Some stay in the vessels, some move into cells, and some pull water out of cells.","Choosing the right IV fluid, and knowing who shouldn't get it, is a common question."],["Sodium, potassium, calcium and magnesium keep nerves, muscles and the heart working. Small changes in potassium can be deadly.","Electrolyte ranges and their ECG and muscle signs are tested every year."],["Check the IV site often. If it looks swollen, red or the client says it hurts, stop the infusion and look closely.","IV complications are common, and what to do first is a frequent question."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 10": [["Check weight and intake, and make sure the client can swallow safely before eating.","Malnutrition slows healing, and aspiration is a big safety risk."],["Some health problems need a special diet. Know what each diet allows and limits.","\"Which food choice shows understanding?\" is one of the most common NCLEX question types."],["Make sure the tube is in the stomach, keep the head raised, and flush with water to keep the tube open.","Tube feeding safety centers on preventing aspiration and clogged tubes."],["TPN is IV nutrition with lots of sugar. Watch the glucose, prevent infection and never stop it suddenly.","TPN safety points are classic test material."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 11": [["Keep catheters clean and drain downhill, and take them out as soon as you can.","Catheter-related infections are common and preventable, and they show up on the test."],["Fiber, fluids and activity prevent constipation. A healthy stoma is pink, red and moist.","Enema technique and ostomy care are common skills questions."],["Pressure over bony areas cuts off blood flow. Turn the client often, protect the skin, and know the stages.","Pressure injury prevention and staging are tested in almost every fundamentals exam."],["Watch wounds for infection and know the emergency when a wound opens and organs come through.","Drainage types and wound emergencies are common NCLEX items."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "FUN Ch. 12": [["Lying in bed harms almost every body system. Get clients moving safely and early.","Immobility complications and safe transfers are tested often."],["Each device has rules. The cane goes on the strong side, and the weak leg moves with it.","\"Which action shows correct use?\" questions about devices are very common."],["Positions are used to help breathing, prevent harm and support procedures.","Positioning questions often hide a safety point."],["At the end of life, comfort comes first. Support the family and respect their beliefs.","End-of-life and grief questions test both clinical signs and communication."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]]};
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
      nbF1: key === "Fundamentals|Chapter 1",
      nbF2: key === "Fundamentals|Chapter 2",
      nbF3: key === "Fundamentals|Chapter 3",
      nbF4: key === "Fundamentals|Chapter 4",
      nbF5: key === "Fundamentals|Chapter 5",
      nbF6: key === "Fundamentals|Chapter 6",
      nbF7: key === "Fundamentals|Chapter 7",
      nbF8: key === "Fundamentals|Chapter 8",
      nbF9: key === "Fundamentals|Chapter 9",
      nbF10: key === "Fundamentals|Chapter 10",
      nbF11: key === "Fundamentals|Chapter 11",
      nbF12: key === "Fundamentals|Chapter 12",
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
