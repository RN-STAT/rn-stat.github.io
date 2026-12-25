/* STAT-RN Fundamentals batch 2: chapters 5-8. Same shape as CH in fund-data.js. */
module.exports = {
  5: {
    big: 'the laws and ethics behind nursing: consent, privacy, charting, negligence and speaking up for your client.',
    secs: [
      { name: 'Consent and client rights', plain: 'Clients have the right to understand and agree to their care, and to say no. The provider explains the procedure; the nurse makes sure the client understood before signing.',
        why: 'Consent questions test what the nurse does, and doesn\'t do, before a procedure.',
        bullets: [
          '**Informed consent**: the **provider** explains the procedure, risks, benefits and other options.',
          'The **nurse witnesses** the signature and checks that the client **understands** and signs **voluntarily**.',
          'The client must be a **competent adult**: not sedated or confused. Don\'t get consent right after opioids or sedatives.',
          'Minors need a parent or guardian, except **emancipated minors** (married, military, living on their own). Many states let minors consent to care for STIs, pregnancy or substance use.',
          'In an **emergency**, consent is **implied** when the client can\'t consent and no one else is available.',
          'Clients can **withdraw consent at any time**, even after signing.',
          'Use a **certified medical interpreter**, not family members.',
          '**Advance directives**: a **living will** states wishes; a **health care power of attorney** names who decides. Ask about them on admission.'
        ],
        notes: [['trap', 'If the client has questions about the surgery, **don\'t explain it yourself**. Hold the signing and **notify the provider**.']] },
      { name: 'Privacy and documentation', plain: 'Share health information only with people caring for the client. Chart facts, on time, and never hide a mistake.',
        why: 'HIPAA and charting rules show up in management-of-care questions and protect you legally.',
        bullets: [
          '**HIPAA**: share information only with people **directly involved** in care who **need to know**.',
          'Don\'t give information by phone unless the client allowed it (often with a **code word**).',
          'Never post about clients on **social media**, even without names.',
          'Log off the computer and keep screens out of view.',
          'Chart **objective facts**, quote the client, and chart **right after** care. **Never chart ahead.**',
          'Paper errors: **one line through**, write "error," initial and date. **Never erase or use correction fluid.** Label a **late entry** as late.',
          'An **incident report** is not part of the chart. Don\'t mention it in the chart.'
        ],
        notes: [['hook', '**"If it wasn\'t charted, it wasn\'t done."**']] },
      { name: 'Negligence and legal terms', plain: 'Malpractice means a nurse had a duty, didn\'t meet the standard of care, and the client was harmed because of it.',
        why: 'The NCLEX asks you to name the legal term for a situation and to spot actions that could lead to a lawsuit.',
        bullets: [
          '**Malpractice** needs 4 elements: **duty**, **breach** of duty, **causation** and **damages** (harm).',
          'Your **state\'s Nurse Practice Act** and board of nursing define your scope.',
          '**Mandatory reporting**: suspected **child or elder abuse**, certain **communicable diseases**, and gunshot wounds (per state law).',
          '**Good Samaritan laws** protect you when you help in an emergency outside work, as long as you act within your training and aren\'t grossly negligent.'
        ],
        table: { label: 'Legal terms', head: ['Term', 'What it means', 'Example'], rows: [
          ['**Negligence**', 'Failing to act as a careful person would', 'Leaving the bed high for a client at risk of falls'],
          ['**Malpractice**', 'Professional negligence that causes harm', 'Not reporting a falling BP; client goes into shock'],
          ['**Assault**', 'A **threat** of harm', '"If you don\'t take this pill, I\'ll give you a shot."'],
          ['**Battery**', '**Touching** without consent', 'Giving a shot the client refused'],
          ['**False imprisonment**', 'Holding a client against their will', 'Restraints without an order; blocking a competent client from leaving'],
          ['**Defamation**', 'False statements that hurt a reputation', 'Slander (spoken) or libel (written)']
        ] },
        notes: [['hook', '**Assault = threat. Battery = touch.**'], ['trap', 'A competent adult can leave **against medical advice (AMA)**. Explain the risks, ask them to sign the AMA form, notify the provider and document. Don\'t stop them.']] },
      { name: 'Ethics and advocacy', plain: 'Ethical principles guide hard choices. Your job is to speak up for the client and protect them from harm.',
        why: 'Ethics questions ask which principle applies, and what to do with an order you think is unsafe.',
        bullets: [
          '**Autonomy**: respect the client\'s right to decide, even if you disagree.',
          '**Beneficence**: do good. **Nonmaleficence**: do no harm.',
          '**Justice**: treat clients fairly. **Fidelity**: keep promises. **Veracity**: tell the truth.',
          '**Advocacy**: speak up when the client\'s wishes or safety are at risk.',
          'If an order seems **unsafe or unclear**, **don\'t carry it out**. **Clarify with the provider**; if still unsafe, go up the **chain of command**.',
          'A nurse can refuse to take part in care that goes against their beliefs (for example, an abortion), but must **not abandon** the client: arrange for another nurse.'
        ],
        notes: [['tie', 'A family wants you to hide a diagnosis from a competent adult. Veracity and autonomy say the client has the right to know.']] }
    ],
    top: ['Provider explains; nurse witnesses and checks understanding', 'Malpractice = duty, breach, causation, damages', 'Assault = threat; battery = touch', 'HIPAA: need to know only; never on social media', 'Unsafe order: don\'t do it; clarify, then chain of command'],
    cards: [
      ['Informed consent', 'Provider explains; nurse witnesses the signature and checks understanding', 0], ['Implied consent', 'Emergency care when the client can\'t consent and no one else is available', 0],
      ['Living will', 'A written statement of the client\'s wishes for end-of-life care', 0], ['Health care power of attorney', 'Names the person who makes decisions if the client can\'t', 0],
      ['HIPAA', 'Share health information only with people who need to know', 1], ['Correcting a paper chart', 'One line through, "error," initials and date; never erase', 1],
      ['Malpractice elements', 'Duty, breach, causation, damages', 2], ['Battery', 'Touching a client without consent', 2], ['False imprisonment', 'Holding a client against their will, including restraints without an order', 2],
      ['Autonomy', 'The client\'s right to make their own decisions', 3], ['Nonmaleficence', 'Do no harm', 3], ['Veracity', 'Tell the truth', 3]
    ],
    qs: [
      ['Who is responsible for explaining a surgery\'s risks and benefits?', ['The nurse', 'The provider doing the procedure', 'The charge nurse', 'The family'], 1, 'The provider explains; the nurse witnesses.'],
      ['Before signing consent, a client asks, "What exactly will they remove?" What does the nurse do?', ['Explain the surgery', 'Have the client sign and ask the surgeon later', 'Hold the consent and notify the provider', 'Ask the family to explain'], 2, 'The client is not yet informed. The provider must answer.'],
      ['A nurse gives a shot after the client refused it. This is:', ['Assault', 'Battery', 'Defamation', 'Negligence'], 1, 'Battery is touching without consent.'],
      ['Which are elements of malpractice? Select all that apply.', ['Duty', 'Breach of duty', 'Causation', 'Damages', 'Intent to harm'], [0, 1, 2, 3], 'Intent is not required for malpractice.'],
      ['How does the nurse correct an error in a paper chart?', ['Use correction fluid', 'Erase it', 'Draw one line through it, write "error," initial and date', 'Tear out the page'], 2, 'The original entry must stay readable.'],
      ['A competent client wants to leave against medical advice. What does the nurse do?', ['Lock the door', 'Explain the risks, notify the provider and document', 'Apply restraints', 'Call security to keep the client in bed'], 1, 'Stopping a competent adult is false imprisonment.'],
      ['Which actions violate HIPAA? Select all that apply.', ['Discussing a client in the elevator', 'Giving report to the oncoming nurse', 'Posting a story about a client on social media without using the client\'s name', 'Leaving the chart open on the screen in the hall', 'Sharing results with the client\'s provider'], [0, 2, 3], 'Report and provider communication are part of care. A post can identify a client even without a name.'],
      ['A client declines chemotherapy after hearing the risks. Which principle does the nurse honor by supporting the choice?', ['Beneficence', 'Autonomy', 'Justice', 'Fidelity'], 1, 'Autonomy is the right to decide.'],
      ['The nurse thinks an ordered dose is too high. What is the first action?', ['Give it as ordered', 'Give half the dose', 'Hold it and clarify with the provider', 'Ask another nurse to give it'], 2, 'Never carry out an order you believe is unsafe.'],
      ['Which situations does the nurse have to report? Select all that apply.', ['Suspected child abuse', 'Suspected elder abuse', 'A new case of tuberculosis', 'A client\'s request for a second opinion', 'A gunshot wound'], [0, 1, 2, 4], 'Mandatory reporting covers abuse, certain diseases and gunshot wounds.']
    ]
  },
  6: {
    big: 'normal vital signs, how to measure them correctly, how to assess pain, and quick focused assessments.',
    secs: [
      { name: 'Normal adult vital signs', plain: 'Know the normal ranges so a number that is off stands out. Measure the right way, or the number can be wrong.',
        why: 'Many questions hinge on spotting an abnormal value or a measurement error.',
        bullets: [
          'Count an **irregular pulse** and an **apical pulse** for a **full minute**, and before giving digoxin.',
          'BP cuff bladder should circle about **80% of the arm**. A **cuff too small** reads **falsely high**; **too large** reads **falsely low**.',
          'Keep the arm **at heart level**; don\'t take BP on the side of a **fistula**, **mastectomy** or IV.',
          '**Orthostatic hypotension**: systolic drops **20 mm Hg or more**, or diastolic **10 or more**, within 3 minutes of standing.',
          'Children have **faster** heart and breathing rates than adults.'
        ],
        table: { label: 'Normal adult vital signs', head: ['Vital sign', 'Normal adult range', 'Remember'], rows: [
          ['Temperature', '**36.5–37.5 °C** (97.7–99.5 °F) oral', 'Rectal reads higher; axillary reads lower'],
          ['Heart rate', '**60–100/min**', 'Under 60 = bradycardia; over 100 = tachycardia'],
          ['Respirations', '**12–20/min**', 'Count for 30–60 seconds without telling the client'],
          ['Blood pressure', 'Under **120/80** mm Hg', 'Stage 2 hypertension: 140/90 or higher'],
          ['SpO₂', '**95–100%**', 'COPD target often 88–92%']
        ] },
        notes: [['trap', 'Assistive personnel can take vitals on stable clients, but **the RN interprets** them and assesses abnormal values.']] },
      { name: 'Temperature and pulse oximetry', plain: 'Each temperature route has rules, and a pulse oximeter can be fooled.',
        why: 'Route choice and error sources are common test details.',
        bullets: [
          '**Oral**: wait about **15–30 minutes** after hot or cold drinks, eating or smoking.',
          '**Rectal** is closest to core temperature, but **avoid** it with **neutropenia**, low platelets, rectal surgery or diarrhea.',
          '**Tympanic**: adults, pull the ear **up and back**; children under 3, pull **down and back**.',
          'Pulse oximeter readings can be **falsely low** with **cold fingers**, poor circulation, movement or dark nail polish. Try an ear or forehead probe.',
          'With **carbon monoxide poisoning**, SpO₂ can look **normal** even though tissues lack oxygen.'
        ],
        notes: [['hook', 'Ear: **adults Up, little ones Down.**']] },
      { name: 'Pain assessment', plain: 'Pain is whatever the client says it is. Pick a pain scale that fits the client, treat the pain, then check again.',
        why: 'Pain is assessed in every client, and choosing the right scale is a frequent question.',
        bullets: [
          'Pain is **what the client says it is**. Believe the report.',
          'Ask about onset, location, duration, character, what makes it better or worse, and **severity** (OLDCARTS).',
          '**Numeric 0–10** for most adults. **Wong-Baker FACES** for children about **3 and older**.',
          '**FLACC** (face, legs, activity, cry, consolability) for **infants, young children** and **nonverbal** clients.',
          'Use a behavior scale such as **PAINAD** for **advanced dementia**.',
          '**Reassess** after treatment: about **15–30 minutes** after IV and **30–60 minutes** after oral meds.',
          'Add **non-drug options**: ice, heat, repositioning, distraction, music.'
        ],
        notes: [['trap', 'Normal vital signs or a calm face don\'t rule out pain, especially **chronic pain**. Don\'t judge pain by how the client looks.']] },
      { name: 'Focused assessments', plain: 'A focused assessment checks one body system closely, in the right order.',
        why: 'You need to recognize abnormal sounds and findings quickly.',
        bullets: [
          'Abdomen order: **inspect, auscultate, percuss, palpate**. Listen **before** touching so you don\'t change bowel sounds.',
          '**Glasgow Coma Scale**: 3–15. **8 or less** means the client likely can\'t protect the airway.',
          '**Capillary refill**: normal is **2 seconds or less**.',
          'Pitting edema is graded **1+ to 4+** by depth.',
          'Check **pulses, color, warmth, movement and sensation** below a cast or injury.'
        ],
        table: { label: 'Lung sounds', head: ['Sound', 'What it sounds like', 'Think of'], rows: [
          ['**Crackles**', 'Popping, like hair rubbed near the ear', 'Fluid: pneumonia, heart failure'],
          ['**Wheezes**', 'High-pitched whistling', 'Narrowed airways: asthma, COPD'],
          ['**Rhonchi**', 'Low snoring sounds that may clear with a cough', 'Secretions in large airways'],
          ['**Stridor**', 'High-pitched crowing on breathing in', '**Upper airway blockage: emergency**'],
          ['**Pleural friction rub**', 'Grating, like leather rubbing', 'Inflamed pleura']
        ] },
        notes: [['tie', 'In a PICU, **stridor** at rest in a child is an emergency. Keep the child calm and get help.']] }
    ],
    top: ['HR 60–100, RR 12–20, BP under 120/80, SpO₂ 95–100%', 'Small cuff = falsely high BP; large cuff = falsely low', 'Pain is what the client says it is; reassess after treatment', 'FACES 3 and older; FLACC infants and nonverbal clients', 'Abdomen: inspect, auscultate, percuss, palpate'],
    cards: [
      ['Normal adult heart rate', '60–100/min', 0], ['Normal adult respirations', '12–20/min', 0], ['Cuff too small', 'Falsely high BP reading', 0],
      ['Orthostatic hypotension', 'Systolic drops 20 or more, or diastolic 10 or more, within 3 minutes of standing', 0],
      ['Tympanic temperature', 'Adults: pull ear up and back; under 3: down and back', 1], ['Falsely low SpO₂', 'Cold fingers, poor circulation, movement, dark nail polish', 1],
      ['Wong-Baker FACES', 'Pain scale for children about 3 and older', 2], ['FLACC', 'Pain scale for infants, young children and nonverbal clients', 2],
      ['Reassessing pain', 'About 15–30 minutes after IV, 30–60 minutes after oral', 2], ['Abdominal assessment order', 'Inspect, auscultate, percuss, palpate', 3],
      ['Stridor', 'High-pitched sound on breathing in: upper airway emergency', 3], ['GCS 8 or less', 'Client likely can\'t protect the airway', 3]
    ],
    qs: [
      ['Which BP cuff error gives a falsely high reading?', ['Cuff too large', 'Cuff too small', 'Arm at heart level', 'Client sitting with feet flat'], 1, 'A small cuff needs more pressure to close the artery.'],
      ['Which client finding should the nurse report right away?', ['Heart rate 88/min', 'Respirations 16/min', 'SpO₂ 89% in a client without lung disease', 'Temperature 37.1 °C'], 2, 'Below 95% is low for most adults.'],
      ['A client\'s BP is 128/78 lying and 102/66 standing. This shows:', ['Normal findings', 'Orthostatic hypotension', 'Hypertension', 'A cuff error'], 1, 'A systolic drop of 20 or more on standing.'],
      ['Which pain scale fits a 2-year-old?', ['0–10 numeric scale', 'Wong-Baker FACES', 'FLACC', 'Verbal description'], 2, 'FLACC is behavior-based for young children.'],
      ['The nurse gave oral oxycodone at 1000. When should pain be reassessed?', ['1010', '1030–1100', '1400', 'At the next dose'], 1, 'Oral meds peak in about 30–60 minutes.'],
      ['Which findings can make a pulse oximeter read falsely low? Select all that apply.', ['Cold fingers', 'Poor circulation', 'Dark nail polish', 'Client movement', 'Normal BP'], [0, 1, 2, 3], 'Poor signal causes low readings.'],
      ['How does the nurse take a tympanic temperature on an adult?', ['Pull the ear down and back', 'Pull the ear up and back', 'Don\'t move the ear', 'Pull the ear forward'], 1, 'Up and back straightens the adult ear canal.'],
      ['In what order is the abdomen assessed?', ['Palpate, percuss, auscultate, inspect', 'Inspect, auscultate, percuss, palpate', 'Inspect, palpate, percuss, auscultate', 'Auscultate, inspect, palpate, percuss'], 1, 'Listen before touching.'],
      ['Which lung sound is an emergency?', ['Fine crackles at the bases', 'Expiratory wheezes', 'Stridor', 'Rhonchi that clear with coughing'], 2, 'Stridor means the upper airway is narrowing.'],
      ['A client rates pain 8/10 but is laughing with visitors. What does the nurse do?', ['Document that the client is not in pain', 'Accept the rating and offer treatment', 'Tell the client the pain can\'t be that high', 'Wait until visitors leave'], 1, 'Pain is what the client says it is.']
    ]
  },
  7: {
    big: 'how to give medicines safely: the rights, safe orders, injection technique and what to do after an error.',
    secs: [
      { name: 'Rights and checks', plain: 'Before any medicine, make sure it is the right client, drug, dose, route and time, then document it.',
        why: 'Medication errors are a leading cause of harm, and safety steps are tested in almost every pharm question.',
        bullets: [
          'The rights: **client, drug, dose, route, time** and **documentation**. Also the right **reason**, **response** and the client\'s **right to refuse**.',
          'Use **2 identifiers** (name and date of birth). **Never** use the **room number**.',
          'Do **3 checks**: when you take the drug out, when you prepare it, and at the bedside. **Scan** the wristband and the drug.',
          'Check **allergies** every time.',
          'Check **assessment data** first: hold BP drugs for low BP, check the **apical pulse before digoxin**, and check **glucose before insulin**.',
          'Never leave medicines at the bedside, and **don\'t give drugs someone else prepared**.'
        ],
        notes: [['hook', '**When in doubt, hold it out** and clarify.']] },
      { name: 'Orders and high-alert drugs', plain: 'Some abbreviations cause errors and are banned. Some drugs cause serious harm if given wrong, so they get a second check.',
        why: 'Error-prone abbreviations and high-alert drugs are frequent NCLEX safety topics.',
        bullets: [
          'A complete order has the client, date and time, **drug, dose, route, frequency** and the prescriber\'s signature.',
          '**Verbal or phone orders**: only when needed; write them down and **read them back**.',
          '**High-alert drugs**: insulin, heparin and other anticoagulants, opioids, **concentrated potassium**, chemotherapy. Many need an **independent double check**.',
          '**Never give potassium IV push.**'
        ],
        table: { label: 'Do-not-use abbreviations', head: ['Don\'t write', 'Why it\'s risky', 'Write instead'], rows: [
          ['**U**, **IU**', 'Mistaken for 0, 4 or "IV"', '"unit," "international unit"'],
          ['**Q.D.**, **Q.O.D.**', 'Mixed up with each other', '"daily," "every other day"'],
          ['**Trailing zero** (1.0 mg)', 'Read as 10 mg', '**1 mg**'],
          ['**No leading zero** (.5 mg)', 'Read as 5 mg', '**0.5 mg**'],
          ['**MS**, **MSO4**, **MgSO4**', 'Morphine and magnesium mixed up', '"morphine sulfate," "magnesium sulfate"']
        ] },
        notes: [['hook', '**Always a leading zero, never a trailing zero.**']] },
      { name: 'Routes and technique', plain: 'Each route has its own needle, angle and tricks. Some pills can\'t be crushed.',
        why: 'Technique questions test the details that keep a drug working and the client safe.',
        bullets: [
          '**Intradermal** (TB skin test): 26–27 gauge, **5–15°** angle; makes a small bleb.',
          '**Subcutaneous** (insulin, heparin): 25–27 gauge, **45–90°**. **Don\'t aspirate**; **don\'t massage** after heparin or enoxaparin.',
          '**IM**: 22–25 gauge at **90°**. **Ventrogluteal** is preferred for adults; **vastus lateralis** for infants; **deltoid** for small volumes (about 1 mL).',
          'Use the **Z-track** method for drugs that stain or irritate.',
          '**Don\'t crush** enteric-coated or extended-release pills (ER, XR, SR, LA).',
          '**Sublingual** nitroglycerin goes under the tongue; don\'t swallow it.',
          'Eye drops go into the **lower conjunctival sac**; press the inner corner of the eye for 1–2 minutes.',
          'Inhalers: wait about **1 minute between puffs**; give the **bronchodilator before the steroid**; **rinse the mouth** after a steroid.'
        ],
        notes: [['trap', 'Crushing an extended-release pill releases the whole dose at once: a possible **overdose**.']] },
      { name: 'Errors and special populations', plain: 'If an error happens, check the client first. Older adults and children need extra care with doses.',
        why: 'What to do after an error, and how age changes dosing, are common questions.',
        bullets: [
          'After an error: **assess the client first**, then **notify the provider**, then complete an **incident report**.',
          'If a client **refuses** a drug: find out why, teach, **document** and notify the provider if needed.',
          'If a client says, "That pill looks different," **stop and check** before giving it.',
          '**Older adults**: kidneys and liver clear drugs slower. **Start low, go slow**; watch for confusion and falls.',
          '**Children**: doses are based on **weight in kilograms**. Use an **oral syringe**, not a household spoon.',
          'Double-check pediatric math with another nurse when policy requires.'
        ],
        notes: [['tie', 'In the PICU, a decimal error can mean a 10-fold overdose. That\'s why weight-based doses get a second check.']] }
    ],
    top: ['2 identifiers, never the room number', 'Leading zero yes, trailing zero no; write "unit"', 'Never give potassium IV push', 'Don\'t crush enteric-coated or extended-release pills', 'After an error: assess the client first'],
    cards: [
      ['Client identifiers', 'Use 2, such as name and date of birth; never the room number', 0], ['3 checks', 'When removing, preparing, and at the bedside', 0],
      ['Before digoxin', 'Check the apical pulse for 1 full minute', 0], ['Verbal order', 'Write it down and read it back', 1],
      ['High-alert drugs', 'Insulin, anticoagulants, opioids, concentrated potassium, chemo', 1], ['Trailing zero', 'Never write 1.0 mg; write 1 mg', 1],
      ['Leading zero', 'Always write 0.5 mg, not .5 mg', 1], ['Intradermal angle', '5–15°', 2], ['Subcutaneous heparin', 'Don\'t aspirate or massage', 2],
      ['Preferred adult IM site', 'Ventrogluteal', 2], ['Extended-release pills', 'Don\'t crush (ER, XR, SR, LA)', 2], ['After a med error', 'Assess the client, notify the provider, file an incident report', 3]
    ],
    qs: [
      ['Which is an acceptable way to identify a client before giving medicine?', ['Room number and name', 'Name and date of birth', 'Asking "Are you Mr. Lee?"', 'Bed number'], 1, 'Use 2 identifiers; let the client state them.'],
      ['Which order is written correctly?', ['Insulin 10 U', 'Morphine 2.0 mg', 'Digoxin .125 mg', 'Heparin 5,000 units'], 3, 'Write out "units"; leading zero yes, trailing zero no.'],
      ['Which injection angle is used for a TB skin test?', ['5–15°', '45°', '90°', '30–45°'], 0, 'Intradermal injections go in almost flat.'],
      ['Which action is correct for subcutaneous enoxaparin?', ['Aspirate before injecting', 'Massage the site after', 'Don\'t aspirate or massage', 'Give it IM'], 2, 'Both increase bruising.'],
      ['A client says, "This pill is a different color than usual." What does the nurse do?', ['Give it; generics vary', 'Stop and check the order and the drug', 'Tell the client it\'s fine', 'Crush it in applesauce'], 1, 'Listen to the client; it could be an error.'],
      ['Which drugs should not be crushed? Select all that apply.', ['Enteric-coated aspirin', 'Metoprolol XL', 'Nifedipine ER', 'Plain acetaminophen tablet', 'Oxycodone SR'], [0, 1, 2, 4], 'Coated and extended-release pills must stay whole.'],
      ['The nurse gives the wrong dose. What is the first action?', ['Fill out an incident report', 'Assess the client', 'Call the pharmacy', 'Tell the charge nurse'], 1, 'Client safety comes first.'],
      ['Which drug is never given IV push?', ['Furosemide', 'Morphine', 'Potassium chloride', 'Ondansetron'], 2, 'IV push potassium can stop the heart.'],
      ['Which actions are safe with inhalers? Select all that apply.', ['Give the bronchodilator before the steroid', 'Wait about 1 minute between puffs', 'Rinse the mouth after a steroid inhaler', 'Breathe in fast and short', 'Hold the breath about 10 seconds'], [0, 1, 2, 4], 'Breathe in slowly and deeply with an MDI.'],
      ['What is the best way to measure an oral liquid for a child?', ['A kitchen teaspoon', 'An oral syringe', 'A medicine cup for any dose', 'Estimate it'], 1, 'Oral syringes measure small doses accurately.']
    ]
  },
  8: {
    big: 'how to spot low oxygen, choose an oxygen device, suction safely and care for a tracheostomy.',
    secs: [
      { name: 'Spotting hypoxia', plain: 'Low oxygen shows up first as restlessness and a fast heart rate. Blue skin is a late sign.',
        why: 'Early hypoxia is easy to miss, and catching it is a top priority.',
        bullets: [
          '**Early signs**: **restlessness**, anxiety, **confusion**, fast heart rate, fast breathing.',
          '**Late signs**: **cyanosis**, slow heart rate, drowsiness, low BP.',
          'Use **high Fowler\'s** or tripod positioning to help breathing.',
          '**Incentive spirometer**: about **10 times an hour** while awake; breathe in slowly and hold.',
          'Teach **coughing and deep breathing**, and walking as soon as allowed.',
          '**Pursed-lip breathing** helps clients with COPD empty their lungs.'
        ],
        notes: [['trap', 'New **confusion or restlessness** in an older adult may be **hypoxia**, not dementia. Check the SpO₂.']] },
      { name: 'Oxygen devices', plain: 'Each device gives a different amount of oxygen. Choose based on how much the client needs.',
        why: 'Device flow rates and oxygen safety are common NCLEX facts.',
        bullets: [
          'Humidify nasal cannula oxygen above about **4 L/min** to prevent dryness.',
          'Oxygen supports fire: **no smoking** or open flames; use **water-based** lubricant, not petroleum jelly.',
          'Most clients with **COPD**: titrate to an SpO₂ of **88–92%**. Don\'t withhold oxygen from a client who is hypoxic.'
        ],
        table: { label: 'Oxygen devices', head: ['Device', 'Flow', 'Key points'], rows: [
          ['**Nasal cannula**', '**1–6 L/min** (about 24–44%)', 'Comfortable; client can eat and talk'],
          ['**Simple face mask**', 'At least **5 L/min** (up to 10)', 'Under 5 L/min, the client rebreathes CO₂'],
          ['**Venturi mask**', 'Set by the adapter (24–60%)', '**Most precise**: good for COPD'],
          ['**Nonrebreather**', '**10–15 L/min** (up to about 90%)', 'Keep the bag **at least 2/3 full**; emergencies'],
          ['**High-flow nasal cannula**', 'Up to 60 L/min', 'Heated and humidified; for severe hypoxia']
        ] },
        notes: [['hook', '**Venturi = very exact.**']] },
      { name: 'Suctioning', plain: 'Suction clears the airway, but it also removes oxygen. Keep it short and give oxygen before.',
        why: 'Suctioning steps are tested because doing it wrong can cause hypoxia and a slow heart rate.',
        bullets: [
          'Suction **only when needed** (visible secretions, rhonchi, falling SpO₂), not on a schedule.',
          '**Hyperoxygenate** before and after suctioning.',
          'Use **sterile technique** for tracheal and endotracheal suctioning; a **Yankauer** is used for the mouth.',
          'Apply suction **only while pulling the catheter out**.',
          'Each pass lasts **10–15 seconds or less**; let the client recover between passes.',
          'Adult wall suction is usually **100–150 mm Hg** (follow policy).',
          '**Stop** if the heart rate drops or the SpO₂ falls: suctioning can stimulate the vagus nerve.'
        ],
        notes: [['hook', '**In without suction, out with suction.**']] },
      { name: 'Tracheostomy and airway emergencies', plain: 'Keep emergency trach supplies at the bedside at all times. Know what to do if the airway is blocked or the tube comes out.',
        why: 'Trach care and airway emergencies are high-stakes NCLEX questions.',
        bullets: [
          'At the bedside: **obturator**, a **spare trach** (same size and one size smaller), suction and a bag-valve mask.',
          'Trach care uses **sterile technique**. Keep the **old ties on until the new ties are secure**; **1 finger** should fit under them.',
          'If the trach comes out: **call for help**. If the stoma is **mature**, insert the spare tube with the obturator. A **new trach (first 7 days or so)** can close quickly: follow policy and call the rapid response team.',
          '**Choking**: if the client can cough or speak, **encourage coughing**. If they can\'t, call for help and repeat **5 back blows, then 5 abdominal thrusts** (2025 AHA). Older materials teach abdominal thrusts alone.',
          'Check **cuff pressure** per policy (often 20–30 cm H₂O) to prevent tissue damage and aspiration.'
        ],
        notes: [['tie', 'Children with trachs often travel with a "go bag" of spare tubes and suction. Check it every shift.']] }
    ],
    top: ['Early hypoxia: restless, confused, fast heart rate; cyanosis is late', 'Nasal cannula 1–6 L/min; simple mask at least 5 L/min; nonrebreather 10–15 L/min', 'Venturi mask = most precise; COPD SpO₂ 88–92%', 'Suction: hyperoxygenate, 10–15 seconds, suction only on the way out', 'Keep the obturator and a spare trach at the bedside'],
    cards: [
      ['Early hypoxia', 'Restlessness, confusion, fast heart rate and breathing', 0], ['Late hypoxia', 'Cyanosis, slow heart rate, drowsiness', 0], ['Incentive spirometer', 'About 10 times an hour while awake', 0],
      ['Nasal cannula flow', '1–6 L/min', 1], ['Simple face mask', 'At least 5 L/min to flush out CO₂', 1], ['Venturi mask', 'Most precise oxygen percentage', 1], ['Nonrebreather', '10–15 L/min; bag at least 2/3 full', 1],
      ['Suction time', '10–15 seconds or less per pass', 2], ['When to apply suction', 'Only while withdrawing the catheter', 2], ['Before suctioning', 'Hyperoxygenate', 2],
      ['Trach bedside supplies', 'Obturator, spare trach, suction, bag-valve mask', 3], ['Changing trach ties', 'Keep old ties on until new ties are secure', 3]
    ],
    qs: [
      ['Which is an early sign of hypoxia?', ['Cyanosis', 'Restlessness', 'Bradycardia', 'Coma'], 1, 'Cyanosis and bradycardia are late signs.'],
      ['What is the flow range for a nasal cannula?', ['1–6 L/min', '6–10 L/min', '10–15 L/min', '15–20 L/min'], 0, 'Higher flows dry the nose without adding much oxygen.'],
      ['Why must a simple face mask run at least 5 L/min?', ['To humidify the air', 'To flush out exhaled CO₂', 'To prevent a fire', 'To keep the mask on'], 1, 'Lower flow lets the client rebreathe CO₂.'],
      ['Which device gives the most precise oxygen percentage?', ['Nasal cannula', 'Simple mask', 'Venturi mask', 'Nonrebreather'], 2, 'The adapter sets an exact percentage.'],
      ['When does the nurse apply suction?', ['While inserting the catheter', 'Only while withdrawing the catheter', 'The whole time', 'Before inserting'], 1, 'Suctioning on the way in removes oxygen without clearing anything.'],
      ['During suctioning, the heart rate drops from 88 to 50. What does the nurse do?', ['Keep suctioning to clear the airway', 'Stop suctioning and give oxygen', 'Increase the suction pressure', 'Give atropine'], 1, 'Vagal stimulation slows the heart; stop and oxygenate.'],
      ['Which items belong at the bedside of a client with a tracheostomy? Select all that apply.', ['Obturator', 'Spare trach tube', 'Suction equipment', 'Bag-valve mask', 'Petroleum jelly'], [0, 1, 2, 3], 'Petroleum products are flammable with oxygen.'],
      ['How are trach ties changed safely?', ['Remove old ties, then apply new ones', 'Keep old ties on until new ties are secure', 'Tie them as tight as possible', 'Change them without help on a new trach'], 1, 'This prevents the tube from coming out.'],
      ['Which actions follow oxygen safety? Select all that apply.', ['No smoking in the room', 'Use a water-based lubricant for dry lips', 'Humidify nasal cannula flow above 4 L/min', 'Use a wool blanket', 'Keep open flames away'], [0, 1, 2, 4], 'Wool can create static sparks.'],
      ['A client is choking and can\'t speak or cough. What does the nurse do?', ['Encourage coughing', 'Give cycles of 5 back blows, then 5 abdominal thrusts', 'Give water', 'Do a blind finger sweep'], 1, 'Can\'t speak or cough = severe blockage. Call for help and repeat 5 back blows, then 5 abdominal thrusts, until the object comes out or the client becomes unresponsive (then start CPR). This is the current 2025 AHA guidance; older materials teach abdominal thrusts alone.']
    ]
  }
};
