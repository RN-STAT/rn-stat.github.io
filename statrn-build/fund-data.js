/* STAT-RN Fundamentals course content (build-time source for FundChapter.dc.html).
 * Markup in text: **x** = highlighted key term. Notes: tie = clinical tie-in, hook = memory hook, trap = test trap. */
const PARTS = [
  { title: 'Thinking like a nurse', chapters: [['Chapter 1', 'Prioritization and clinical judgment'], ['Chapter 2', 'Delegation and assignment']] },
  { title: 'Keeping clients safe', chapters: [['Chapter 3', 'Infection prevention and isolation'], ['Chapter 4', 'Client safety and emergency response']] },
  { title: 'Professional practice', chapters: [['Chapter 5', 'Legal, ethical and professional practice'], ['Chapter 6', 'Vital signs, pain and focused assessment'], ['Chapter 7', 'Medication administration safety']] },
  { title: 'Basic care', chapters: [['Chapter 8', 'Oxygenation and airway basics'], ['Chapter 9', 'Fluids, electrolytes and IV therapy basics'], ['Chapter 10', 'Nutrition, enteral feeding and therapeutic diets'], ['Chapter 11', 'Elimination and skin integrity'], ['Chapter 12', 'Mobility, assistive devices and end-of-life care']] }
];

const CH = {
  1: {
    big: 'how to decide who and what comes first. This is the skill behind most NCLEX questions.',
    secs: [
      { name: 'ABCs and Maslow', plain: 'Problems that threaten life come first: airway, then breathing, then circulation. After that, basic body needs come before emotional needs.',
        why: 'Most "what do you do first" questions are solved by asking which problem could kill or harm the client soonest.',
        bullets: [
          'Use the **ABCs**: **airway**, then **breathing**, then **circulation**.',
          'Exception: in cardiac arrest, start **chest compressions first (CAB)**.',
          '**Maslow**: physiological needs come first, then **safety**, then love and belonging, esteem and self-actualization.',
          'Physical needs come before emotional needs, unless the emotional need is a **safety risk** (for example, suicidal thoughts).',
          'Pain matters, but an **airway problem comes before pain**.'
        ],
        notes: [['hook', '**ABCs, then Maslow, then everything else.**'], ['trap', 'A client who is anxious and short of breath: treat the breathing first. New anxiety or restlessness can be an **early sign of hypoxia**.']] },
      { name: 'Acute vs chronic, stable vs unstable', plain: 'A new or sudden problem beats an old one. A client who is changing beats one who is steady. A finding you wouldn\'t expect beats one you would.',
        why: 'Many answer choices describe sick clients. The one who needs you first is the one whose problem is new, changing or unexpected.',
        bullets: [
          '**Acute** (new, sudden) comes before **chronic** (long-term, expected).',
          '**Unstable** comes before **stable**: findings that are changing or outside the expected range.',
          '**Unexpected** findings come before **expected** ones for that condition.',
          '**Actual** problems come before **risk** problems.'
        ],
        table: { label: 'Expected or act now', head: ['Client', 'Expected for the condition', 'Unexpected: act now'], rows: [
          ['COPD', 'Barrel chest; SpO₂ **88–92%**', 'New confusion; SpO₂ **80%**'],
          ['Post-op day 1', 'Incision pain 4/10', '**Calf pain** and sudden shortness of breath'],
          ['New leg cast', 'Mild swelling', 'Pain **not relieved** by opioids; pain when toes are moved'],
          ['Chronic kidney disease', 'High creatinine', 'Potassium **6.8** with ECG changes'],
          ['Type 1 diabetes', 'Glucose 140 before a meal', 'Glucose **48**, shaky and sweaty']
        ] },
        notes: [['tie', 'At the start of a shift, see the client with a **new change** first, not the one with a long-standing problem.']] },
      { name: 'Assess first, or act?', plain: 'If you don\'t have enough information, gather it first. If the information already shows an emergency, act.',
        why: 'NCLEX often offers "assess" and "act" answers side by side. Knowing which one fits the data is the key.',
        bullets: [
          'The **nursing process**: assess, analyze (diagnose), plan, implement, evaluate (**ADPIE**).',
          'If the question gives a complaint but **no data**, **assess first**.',
          'If the data **already show an emergency**, **act**. Don\'t keep assessing a client who isn\'t breathing.',
          'NCLEX clinical judgment steps: **recognize cues**, analyze cues, prioritize hypotheses, generate solutions, take action, **evaluate outcomes**.',
          '**Evaluate** every action: recheck pain after the drug has had time to work (about **15–30 minutes IV**, **30–60 minutes oral**).'
        ],
        notes: [['trap', '"Call the provider" is often **not the first step**. Assess and do what\'s in your scope first, then report with SBAR, unless only the provider can fix the problem.']] },
      { name: 'Who do you see first?', plain: 'Look for the client who could be harmed soonest. Teaching and routine care can wait.',
        why: 'Choosing the right client first is tested in almost every priority and management-of-care question.',
        bullets: [
          'Red flags: **airway threats**, signs of **shock**, sudden change in **level of consciousness**, chest pain, active **bleeding**, low glucose, and **safety risks**.',
          'Order of needs: **survival**, then **comfort**, then **teaching**. Discharge teaching usually comes last.',
          '**Time-critical meds** come before routine meds: rapid-acting insulin with a meal, or a first antibiotic dose in sepsis.',
          'Report changes with **SBAR**: Situation, Background, Assessment, Recommendation.'
        ],
        notes: [['hook', 'Ask: **"Who could die or be harmed first?"**'], ['tie', 'A quiet child working hard to breathe is often sicker than a crying child with a fever.']] }
    ],
    top: ['ABCs first; CAB (compressions first) in cardiac arrest', 'Acute over chronic, unstable over stable, unexpected over expected', 'Assess first, unless the data already show an emergency', 'Physical needs before emotional needs, unless safety is at risk', 'Survival, then comfort, then teaching'],
    cards: [
      ['ABCs', 'Airway, then breathing, then circulation: the first priority rule', 0], ['CAB', 'Compressions, airway, breathing: the order in cardiac arrest', 0],
      ['Maslow\'s hierarchy', 'Physiological needs, then safety, then love and belonging, esteem and self-actualization', 0],
      ['Acute vs chronic', 'A new, sudden problem comes before a long-term, expected one', 1], ['Unstable client', 'Findings are changing or outside the expected range; see first', 1],
      ['Expected finding', 'Normal for that condition (for example, SpO₂ 88–92% in COPD)', 1], ['ADPIE', 'Assess, diagnose (analyze), plan, implement, evaluate', 2],
      ['Recognize cues', 'First step of the clinical judgment model: notice what matters in the data', 2], ['Evaluate outcomes', 'Last step: check whether your action worked', 2],
      ['SBAR', 'Situation, Background, Assessment, Recommendation: a way to report changes', 3], ['Time-critical med', 'A drug that must be given on time, like mealtime insulin or a first sepsis antibiotic', 3],
      ['Survival, comfort, teaching', 'The order of needs when choosing what to do first', 3]
    ],
    qs: [
      ['Which client should the nurse see first?', ['A client with COPD and an SpO₂ of 90%', 'A client 1 day after surgery with pain of 4/10', 'A client with pneumonia who is newly confused and restless', 'A client with diabetes asking about foot care'], 2, 'New confusion and restlessness can mean low oxygen. It is new and unexpected.'],
      ['A client in cardiac arrest is found unresponsive with no pulse. What does the nurse do first?', ['Open the airway', 'Give 2 rescue breaths', 'Start chest compressions', 'Check the blood pressure'], 2, 'For cardiac arrest the order is CAB: compressions first.'],
      ['Which finding is expected in a client with long-term COPD?', ['SpO₂ of 89% on room air', 'New confusion', 'Respiratory rate of 34', 'SpO₂ of 80%'], 0, 'An SpO₂ of 88–92% is the usual target in COPD.'],
      ['A client says, "My stomach hurts." What does the nurse do first?', ['Give the PRN pain medicine', 'Assess the pain', 'Call the provider', 'Offer a warm pack'], 1, 'With no data yet, assess first.'],
      ['Which client should the nurse see first after report?', ['A client with a leg cast whose pain is not relieved by morphine', 'A client with a hip replacement who wants to walk', 'A client with type 2 diabetes awaiting discharge teaching', 'A client with heart failure who has 1+ ankle edema'], 0, 'Pain not relieved by opioids under a cast suggests compartment syndrome.'],
      ['Which statement best describes Maslow\'s hierarchy in nursing priorities?', ['Self-esteem needs come before safety', 'Physiological needs come before psychosocial needs', 'Teaching always comes first', 'Family needs come before client needs'], 1, 'Body needs like oxygen and fluids come before emotional needs.'],
      ['Which clients need the nurse\'s attention first? Select all that apply.', ['A client with a glucose of 48 who is sweating', 'A client with a potassium of 6.8 and ECG changes', 'A client asking when lunch will arrive', 'A client with stable chronic back pain', 'A client with sudden chest pain'], [0, 1, 4], 'Low glucose, dangerous potassium and new chest pain are all unstable and acute.'],
      ['The nurse gave IV morphine for pain. When should the nurse recheck the pain?', ['In 4 hours', 'In about 15–30 minutes', 'At the next shift', 'Only if the client asks'], 1, 'IV drugs act fast; evaluate in about 15–30 minutes.'],
      ['A client who is anxious says, "I can\'t catch my breath." What is the priority?', ['Teach relaxation breathing', 'Assess breathing and oxygen saturation', 'Give an antianxiety medicine', 'Ask about stressors at home'], 1, 'Breathing comes before anxiety. Restlessness can be a sign of hypoxia.'],
      ['Which actions follow priority rules? Select all that apply.', ['Treat an airway problem before pain', 'See a client with a new change before a stable one', 'Do discharge teaching before treating low blood pressure', 'Give rapid-acting insulin with the meal on time', 'Handle an unexpected finding before an expected one'], [0, 1, 3, 4], 'Teaching comes after survival needs like low blood pressure.']
    ]
  },
  2: {
    big: 'who can do what on the care team, and how to hand off tasks safely.',
    secs: [
      { name: 'Who does what', plain: 'The RN assesses, teaches and evaluates. The LPN cares for stable clients. Assistive personnel help with daily care.',
        why: 'Delegation questions ask you to match a task to the right team member. Picking wrong can put a client at risk.',
        bullets: [
          'The **RN** does the first assessment, care planning, **teaching**, evaluation and care of **unstable** clients.',
          'The **LPN/LVN** cares for **stable, predictable** clients, collects data and **reinforces** teaching.',
          '**Assistive personnel** (UAP, CNA, PCA) help with **ADLs**: bathing, feeding, walking, positioning, intake and output, and vital signs on **stable** clients.',
          'State law and **facility policy** set the details (for example, LPN IV tasks vary by state).'
        ],
        table: { label: 'Scope by role', head: ['Task', 'RN', 'LPN/LVN', 'Assistive personnel'], rows: [
          ['Assessment', 'First and ongoing; unstable clients', 'Data collection on stable clients', 'Vital signs on stable clients; report findings'],
          ['Teaching', 'First and discharge teaching', 'Reinforce teaching', 'No'],
          ['Meds', 'All routes, including IV push and blood', 'Oral, IM, subcut (IV varies by state)', 'No'],
          ['Care plan and evaluation', 'Yes', 'Contributes', 'No'],
          ['Daily care', 'Any', 'Any', 'Bathing, feeding, walking, I&O, turning']
        ] },
        notes: [['hook', '**You can\'t delegate what you EAT**: Evaluate, Assess, Teach.']] },
      { name: 'The 5 rights of delegation', plain: 'Before you hand off a task, check that it is the right task, situation, person, directions and follow-up.',
        why: 'You stay responsible for what you delegate. The 5 rights keep the client safe.',
        bullets: [
          '**Right task**: routine, predictable, low-risk.',
          '**Right circumstance**: the client is **stable**.',
          '**Right person**: trained and allowed to do it.',
          '**Right directions and communication**: say what to do, when, and **what to report** ("Tell me right away if the systolic BP is above 160").',
          '**Right supervision and evaluation**: follow up and check the result.',
          'The RN stays **accountable** for delegated care.'
        ],
        notes: [['trap', 'When assistive personnel report an abnormal finding, **the RN goes to assess** the client. Don\'t ask them to recheck or interpret it.']] },
      { name: 'Making assignments', plain: 'Match each client to the staff member whose skills fit. The sickest clients go to the RN.',
        why: 'Assignment questions test safety: the right skill level, infection risks and staff limits.',
        bullets: [
          'Give the **most complex and unstable** clients to the **RN**.',
          'Give **stable, predictable** clients to the **LPN**.',
          'A **float nurse** gets clients like the ones on their usual unit, not specialty care they aren\'t trained for.',
          'A **new graduate** gets stable clients and works with a preceptor.',
          'Don\'t assign the same staff member to an **immunocompromised** client and a client with an **infection**.',
          'Don\'t assign a **pregnant** staff member to a client with a **radiation implant**.'
        ],
        notes: [['tie', 'On a busy night, a PCA who knows the ADL needs of each client frees the RN to focus on the unstable ones.']] },
      { name: 'Supervising and speaking up', plain: 'If someone does something unsafe, protect the client first, then talk about it privately. Use the chain of command if it continues.',
        why: 'The NCLEX tests what to do about unsafe practice, impaired coworkers and unsafe assignments.',
        bullets: [
          'If a team member does a task **unsafely**, step in **right away** to protect the client, then talk privately.',
          'If unsafe practice continues, follow the **chain of command**: charge nurse, then nurse manager.',
          'Report a coworker who seems **impaired** to the manager. Don\'t ignore it.',
          'If an assignment seems unsafe, tell the charge nurse and **document your concern** per policy.',
          'Use **"I" statements** to manage conflict.'
        ],
        notes: [['trap', 'Leaving after accepting an assignment without a handoff is **client abandonment**.']] }
    ],
    top: ['RN only: assess, teach, evaluate (EAT) and care for unstable clients', 'LPN: stable, predictable clients; reinforces teaching', 'Assistive personnel: ADLs, vitals on stable clients, I&O, walking', '5 rights: task, circumstance, person, directions, supervision', 'The RN stays accountable for what is delegated'],
    cards: [
      ['Delegation', 'Giving a task to another team member while keeping accountability', 0], ['EAT', 'Evaluate, Assess, Teach: tasks the RN can\'t delegate', 0],
      ['LPN/LVN scope', 'Stable, predictable clients; data collection; reinforces teaching', 0], ['Assistive personnel', 'UAP, CNA or PCA: ADLs, walking, I&O, vitals on stable clients', 0],
      ['Right task', 'Routine, predictable and low-risk', 1], ['Right circumstance', 'The client is stable', 1], ['Right directions', 'Clear steps plus what to report and when', 1],
      ['Accountability', 'The RN stays responsible for delegated care', 1], ['Float nurse', 'Gets clients like those on their usual unit', 2],
      ['Infection and assignments', 'Don\'t pair an immunocompromised client and an infected client with the same staff', 2],
      ['Chain of command', 'Charge nurse, then nurse manager, then up', 3], ['Client abandonment', 'Leaving after accepting an assignment without a handoff', 3]
    ],
    qs: [
      ['Which task can the RN delegate to assistive personnel?', ['Teaching a client to use an inhaler', 'Assessing a new admission', 'Helping a stable client walk to the bathroom', 'Evaluating a client\'s response to pain medicine'], 2, 'Walking a stable client is routine ADL care.'],
      ['Which client is best assigned to the LPN?', ['A client just back from surgery', 'A client with stable diabetes who needs insulin before meals', 'A client with new chest pain', 'A client being admitted with sepsis'], 1, 'Stable and predictable fits LPN scope.'],
      ['Assistive personnel report a client\'s BP is 88/50. What does the RN do?', ['Ask them to recheck it in an hour', 'Go assess the client', 'Document it and continue', 'Tell them to give fluids'], 1, 'The RN assesses abnormal findings.'],
      ['Which direction to assistive personnel is best?', ['"Take vitals when you can."', '"Check on Room 4."', '"Take Room 4\'s vitals at 1000 and tell me right away if the heart rate is over 110."', '"Let me know if anything looks off."'], 2, 'Clear task, time and what to report.'],
      ['Which tasks can the RN delegate to assistive personnel? Select all that apply.', ['Measuring intake and output', 'Bathing a stable client', 'Giving discharge instructions', 'Turning a client every 2 hours', 'Assessing a pressure injury'], [0, 1, 3], 'Teaching and assessment stay with the RN.'],
      ['A float nurse from pediatrics comes to an adult medical unit. Which client is best to assign?', ['A client on a heparin drip with changing labs', 'A stable client with pneumonia on oral antibiotics', 'A client being admitted from the ED', 'A client in alcohol withdrawal'], 1, 'Give a float nurse stable clients with common conditions.'],
      ['Which assignment needs to be changed?', ['The same PCA cares for a neutropenic client and a client with C. diff', 'An LPN cares for 2 stable clients after surgery', 'An RN cares for a client with a new stroke', 'A PCA helps 3 clients with breakfast'], 0, 'Don\'t pair an immunocompromised client with an infected one.'],
      ['The nurse sees a coworker skip hand hygiene before a dressing change. What does the nurse do first?', ['Report it to the manager', 'Stop the coworker before the dressing change', 'Write an incident report', 'Talk about it at the next staff meeting'], 1, 'Protect the client first, then talk privately.'],
      ['Who stays accountable for a task the RN delegates?', ['The person who did the task', 'The charge nurse', 'The RN who delegated it', 'The provider'], 2, 'The RN stays accountable.'],
      ['A nurse smells alcohol on a coworker\'s breath during the shift. What should the nurse do?', ['Ignore it unless an error happens', 'Report it to the charge nurse or manager', 'Confront the coworker in front of the team', 'Finish the coworker\'s tasks'], 1, 'Report possible impairment to protect clients.']
    ]
  },
  3: {
    big: 'how infections spread and how to stop them: hand hygiene, isolation and PPE.',
    secs: [
      { name: 'Chain of infection and hand hygiene', plain: 'An infection needs a germ, a place to live, a way out, a way to travel, a way in and a person who can get sick. Break any link and it stops.',
        why: 'Hand hygiene and standard precautions prevent most infections you\'ll see in the hospital.',
        bullets: [
          '**Chain of infection**: infectious agent, reservoir, portal of exit, mode of transmission, portal of entry, susceptible host.',
          '**Hand hygiene** is the best way to stop the spread of infection.',
          'Use **alcohol rub** for most care. Use **soap and water** when hands are **visibly soiled** and for **C. diff** or norovirus (alcohol doesn\'t kill spores).',
          'Rub hands for at least **20 seconds**.',
          '**Standard precautions** for every client: treat all blood and body fluids as infectious. Wear gloves for body fluids, mucous membranes and broken skin.'
        ],
        notes: [['tie', 'Respiratory hygiene: give a coughing client a **mask** in the waiting room and keep them about 6 feet from others.']] },
      { name: 'Isolation precautions', plain: 'Some germs spread by touch, some by large droplets and some through the air. Each needs different protection.',
        why: 'The NCLEX asks which precautions, PPE and room each infection needs.',
        bullets: [
          'Use **dedicated equipment** (stethoscope, BP cuff) for contact precautions.',
          'Clean **C. diff** areas with a **bleach-based** cleaner.',
          'Chickenpox and disseminated shingles need **airborne and contact** precautions.'
        ],
        table: { label: 'Precautions', head: ['', 'Contact', 'Droplet', 'Airborne'], rows: [
          ['Spread by', 'Touch (direct or on objects)', 'Large droplets, within about 6 feet', 'Tiny particles that float in the air'],
          ['Examples', 'MRSA, VRE, **C. diff**, scabies, RSV', '**Influenza**, pertussis, bacterial meningitis, mumps', '**TB**, **measles**, **chickenpox**, disseminated shingles'],
          ['PPE', '**Gown and gloves**', '**Surgical mask**', 'Fit-tested **N95** respirator'],
          ['Room', 'Private room or cohort', 'Private room or cohort', '**Negative-pressure** room, door closed'],
          ['Moving the client', 'Cover wounds; clean equipment', 'Client wears a surgical mask', 'Client wears a surgical mask']
        ] },
        notes: [['hook', 'Airborne: "**My Chicken Hez TB**": Measles, Chickenpox, Herpes zoster (disseminated), TB.']] },
      { name: 'Putting on and taking off PPE', plain: 'Put PPE on from the body outward and take it off so the dirtiest parts come off first, without touching the outside.',
        why: 'Most self-contamination happens while taking PPE off.',
        bullets: [
          'Putting on: **gown, then mask or respirator, then goggles or face shield, then gloves**.',
          'Pull gloves **over the gown cuffs**.',
          'Taking off: **gloves, then goggles or face shield, then gown, then mask or respirator**.',
          'The **outside** of gloves, goggles, the gown front and the mask front are contaminated. Don\'t touch them.',
          'Do **hand hygiene** right after removing all PPE.'
        ],
        notes: [['hook', 'Take it off in **alphabetical order**: **gloves, goggles, gown, mask**.'], ['trap', 'Remove an **N95** only after leaving the room and closing the door.']] },
      { name: 'Special situations', plain: 'Some clients need extra protection, and some tasks carry extra risk to you.',
        why: 'Neutropenia, sharps injuries, catheters and sterile technique are common test topics.',
        bullets: [
          '**Neutropenic (protective) precautions**: private room, **no fresh flowers or plants**, screen visitors for illness, strict hand hygiene, and **no rectal temperatures or suppositories**.',
          '**Never recap** used needles. Put them in a sharps container that is **no more than 3/4 full**.',
          'Needlestick: **wash with soap and water** right away, report it and follow the post-exposure plan. HIV prevention drugs work best started **within hours** (no later than 72 hours).',
          'Prevent catheter infections: remove catheters **as soon as possible**; keep the bag **below the bladder**.',
          'Sterile field: the **1-inch border** is not sterile; keep sterile items **above the waist**; never turn your back on the field.'
        ],
        notes: [['tie', '**Fever** in a neutropenic client is an emergency: report it right away. Antibiotics should start within about **1 hour**.']] }
    ],
    top: ['Hand hygiene is #1; soap and water for C. diff', 'Contact = gown and gloves; droplet = surgical mask; airborne = N95 and negative pressure', 'Airborne: measles, chickenpox, disseminated shingles, TB', 'Take PPE off in alphabetical order: gloves, goggles, gown, mask', 'Never recap needles; report needlesticks right away'],
    cards: [
      ['Chain of infection', 'Agent, reservoir, portal of exit, transmission, portal of entry, susceptible host', 0], ['Standard precautions', 'Treat all blood and body fluids as infectious, for every client', 0],
      ['C. diff hand hygiene', 'Soap and water; alcohol doesn\'t kill spores', 0], ['Contact precautions', 'Gown and gloves; dedicated equipment (MRSA, C. diff, scabies)', 1],
      ['Droplet precautions', 'Surgical mask (influenza, pertussis, bacterial meningitis)', 1], ['Airborne precautions', 'N95 and a negative-pressure room (TB, measles, chickenpox)', 1],
      ['Negative-pressure room', 'Air flows in, not out; door stays closed', 1], ['Putting on PPE', 'Gown, mask or respirator, goggles, gloves', 2],
      ['Taking off PPE', 'Gloves, goggles, gown, mask: alphabetical order', 2], ['Neutropenic precautions', 'No fresh flowers, screen visitors, no rectal temps', 3],
      ['Needlestick', 'Wash with soap and water, report, follow post-exposure protocol', 3], ['Sterile field border', 'The outer 1 inch is not sterile', 3]
    ],
    qs: [
      ['Which precautions does a client with active TB need?', ['Contact', 'Droplet', 'Airborne', 'Standard only'], 2, 'TB spreads through the air: N95 and a negative-pressure room.'],
      ['A client has C. diff. Which hand hygiene is correct after care?', ['Alcohol rub', 'Soap and water', 'Gloves only', 'Hand lotion'], 1, 'Alcohol doesn\'t kill C. diff spores.'],
      ['Which PPE is needed for a client with influenza?', ['N95 respirator', 'Surgical mask', 'Gown only', 'No PPE'], 1, 'Influenza uses droplet precautions.'],
      ['What is the correct order for putting on PPE?', ['Gloves, gown, mask, goggles', 'Gown, mask, goggles, gloves', 'Mask, gloves, gown, goggles', 'Goggles, gloves, mask, gown'], 1, 'Gloves go on last, over the gown cuffs.'],
      ['Which item is removed first when taking off PPE?', ['Gown', 'Mask', 'Gloves', 'Goggles'], 2, 'Gloves are the dirtiest; remove them first.'],
      ['Which infections need airborne precautions? Select all that apply.', ['Measles', 'Chickenpox', 'MRSA wound', 'Tuberculosis', 'Pertussis'], [0, 1, 3], 'MRSA is contact; pertussis is droplet.'],
      ['Which action is correct for a neutropenic client?', ['Put fresh flowers in the room', 'Take rectal temperatures', 'Screen visitors for illness', 'Share equipment with other clients'], 2, 'Protect the client from germs; no rectal temps.'],
      ['A nurse gets a needlestick from a used needle. What is the first action?', ['Squeeze the site and apply bleach', 'Wash the site with soap and water', 'Finish the shift, then report it', 'Recap the needle'], 1, 'Wash right away, then report.'],
      ['Which actions maintain a sterile field? Select all that apply.', ['Keep sterile items above the waist', 'Turn your back to get supplies', 'Treat the outer 1-inch border as not sterile', 'Reach across the field', 'Keep the field in view at all times'], [0, 2, 4], 'Never turn your back on or reach across a sterile field.'],
      ['Where does the nurse remove an N95 respirator?', ['At the bedside', 'Inside the room by the door', 'After leaving the room and closing the door', 'It doesn\'t matter'], 2, 'Remove it outside the room.']
    ]
  },
  4: {
    big: 'how to prevent falls and injuries, use restraints safely, and respond to fires and disasters.',
    secs: [
      { name: 'Falls and seizure safety', plain: 'Find out who is likely to fall and make their space safe. For seizures, protect the client from injury and keep the airway open.',
        why: 'Falls are one of the most common injuries in hospitals, and safety questions show up across the NCLEX.',
        bullets: [
          'Screen every client for **fall risk** on admission and per policy.',
          'Risk factors: **age over 65**, a past fall, **sedatives or opioids**, diuretics, BP drugs, **confusion**, urgency, dizziness on standing, unsteady gait.',
          'Prevention: **bed in the lowest position**, **wheels locked**, **call light in reach**, **nonskid socks**, night light, scheduled toileting, bed or chair alarm.',
          'Teach the client to **sit on the edge of the bed** before standing.',
          '**All 4 side rails up** can count as a **restraint**.',
          '**Seizure precautions**: bed low, padded side rails per policy, **suction and oxygen** at the bedside.',
          'During a seizure: **turn the client to the side**, don\'t restrain, **put nothing in the mouth**, and **time it**. A seizure over **5 minutes** is an emergency.'
        ],
        notes: [['trap', 'After a fall, **assess for injury first**. Don\'t mention the **incident report** in the client\'s chart; chart the facts of the fall.']] },
      { name: 'Restraints', plain: 'Restraints are a last resort. Try other options first, get an order and check the client often.',
        why: 'Restraint rules protect clients\' rights and safety, and they are a favorite NCLEX topic.',
        bullets: [
          'Use **less restrictive options first**: reorient, a sitter, distraction, a bed alarm.',
          'Restraints need a **provider order**. **Never PRN**.',
          'For violent or self-destructive behavior, orders last **4 hours for adults**, **2 hours for ages 9–17** and **1 hour under age 9**.',
          'Check the client often per policy. Release, reposition and offer **fluids and toileting** at least **every 2 hours**.',
          'Tie with a **quick-release knot** to the **bed frame**. You should fit **2 fingers** under the restraint.',
          'Document the reason, **alternatives tried**, checks and the client\'s response.'
        ],
        notes: [['trap', 'Never tie a restraint to the **side rail**. Moving the rail can injure the client.']] },
      { name: 'Fire and electrical safety', plain: 'In a fire, get people out of danger, sound the alarm, close doors and then fight or escape the fire.',
        why: 'RACE and PASS are tested every year and you\'ll use them in every facility.',
        bullets: [
          '**RACE**: **Rescue** anyone in danger, sound the **Alarm**, **Contain** the fire (close doors), **Extinguish** or evacuate.',
          '**PASS**: **Pull** the pin, **Aim** at the base, **Squeeze** the handle, **Sweep** side to side.',
          'Extinguisher types: **A** = paper and wood, **B** = flammable liquids and grease, **C** = electrical. **ABC** works on all 3.',
          'Evacuate **sideways first** (past fire doors), then down. Move **walking clients** first, then wheelchairs, then clients on bed rest.',
          '**Oxygen** feeds fire: no open flames; turn off oxygen near a fire if it is safe.',
          'Check cords and use **3-prong plugs**. If a client gets a shock, **turn off the power** before touching them.'
        ],
        notes: [['hook', '**RACE** to the fire, then **PASS** the extinguisher.']] },
      { name: 'Disasters and triage', plain: 'In a disaster, you sort clients to save the most lives with the help you have.',
        why: 'Triage tag questions test whether you can spot who needs care now, who can wait and who can\'t be saved.',
        bullets: [
          'Mass-casualty triage aims to **do the most good for the most people**.',
          '**START triage**: can walk = green; not breathing after the airway is opened = black; respirations **over 30**, no radial pulse or **capillary refill over 2 seconds**, or can\'t follow commands = red; everyone else = yellow.',
          'In a disaster, **discharge stable clients** to free beds.',
          'Anthrax doesn\'t spread person to person; **smallpox** needs **airborne and contact** precautions.'
        ],
        table: { label: 'Triage tags', head: ['Tag', 'Meaning', 'Examples'], rows: [
          ['**Red**', 'Immediate: life-threatening but survivable', 'Airway blockage, tension pneumothorax, shock, heavy bleeding'],
          ['**Yellow**', 'Delayed: serious but stable for a few hours', 'Fractures with good pulses, stable abdominal wound'],
          ['**Green**', 'Minor: "walking wounded"', 'Small cuts, sprains, bruises'],
          ['**Black**', 'Expectant or dead: unlikely to survive with the help available', 'No breathing after airway opened, massive head injury']
        ] },
        notes: [['trap', 'In a disaster, a client likely to die even with care is tagged **black**, so help goes to those who can be saved. This is different from everyday ED triage.']] }
    ],
    top: ['Falls: low bed, locked wheels, call light in reach, nonskid socks', 'Restraints: last resort, provider order, quick-release knot to the bed frame', 'Fire: RACE, then PASS', 'Seizure: turn to the side, nothing in the mouth, time it', 'Disaster tags: red now, yellow can wait, green walking, black expectant'],
    cards: [
      ['Fall risk factors', 'Age over 65, past fall, sedatives, confusion, urgency, dizziness on standing', 0], ['Fall prevention', 'Low bed, locked wheels, call light in reach, nonskid socks', 0],
      ['Seizure first aid', 'Turn to the side, don\'t restrain, nothing in the mouth, time it', 0], ['Status epilepticus', 'Seizure longer than 5 minutes: an emergency', 0],
      ['Restraint order', 'Needs a provider order; never PRN', 1], ['Restraint renewal (violent behavior)', 'Adults every 4 hours, ages 9–17 every 2 hours, under 9 every 1 hour', 1],
      ['Quick-release knot', 'Tie restraints to the bed frame, never the side rail', 1], ['RACE', 'Rescue, Alarm, Contain, Extinguish or evacuate', 2],
      ['PASS', 'Pull, Aim, Squeeze, Sweep', 2], ['Class C fire', 'Electrical fire', 2], ['Red tag', 'Immediate care: life-threatening but survivable', 3], ['Black tag', 'Expectant: unlikely to survive with available help', 3]
    ],
    qs: [
      ['Which action best prevents falls for a confused client?', ['Raise all 4 side rails', 'Keep the bed in the lowest position with wheels locked', 'Apply wrist restraints', 'Keep the room dark at night'], 1, 'Low bed and locked wheels; 4 side rails can count as a restraint.'],
      ['A client starts having a tonic-clonic seizure. What does the nurse do first?', ['Put a padded tongue blade in the mouth', 'Turn the client to the side', 'Hold the arms down', 'Give oral medicine'], 1, 'Side-lying protects the airway.'],
      ['Where does the nurse tie a wrist restraint?', ['To the side rail', 'To the bed frame with a quick-release knot', 'To the headboard', 'Tightly with a square knot'], 1, 'Bed frame, quick-release knot.'],
      ['What does the nurse do first when finding a fire in a client\'s room?', ['Pull the alarm', 'Rescue the client', 'Close the doors', 'Use the extinguisher'], 1, 'RACE: Rescue comes first.'],
      ['Which type of extinguisher is used for an electrical fire?', ['Class A only', 'Class B only', 'Class C or ABC', 'Water'], 2, 'C is for electrical; ABC works on all.'],
      ['In a mass-casualty event, which client gets a red tag?', ['A client with a sprained ankle who can walk', 'A client with respirations of 36 and no radial pulse', 'A client not breathing after the airway is opened', 'A client with a forearm fracture and good pulses'], 1, 'Fast breathing and poor perfusion need care now.'],
      ['Which are proper restraint practices? Select all that apply.', ['Try less restrictive options first', 'Get a provider order', 'Use a PRN order', 'Release and reposition at least every 2 hours', 'Document alternatives tried'], [0, 1, 3, 4], 'Restraint orders are never PRN.'],
      ['A client fell in the bathroom. What is the nurse\'s first action?', ['Help the client back to bed', 'Assess the client for injury', 'Write an incident report', 'Call the family'], 1, 'Assess before moving the client.'],
      ['Which charting statement about a fall is correct?', ['"Incident report filed."', '"Client found on floor at 0300; alert, no visible injury; provider notified."', '"Client fell because of poor staffing."', '"Client was careless."'], 1, 'Chart objective facts. Don\'t mention the incident report.'],
      ['How long does a restraint order for violent behavior last for an adult?', ['1 hour', '4 hours', '12 hours', '24 hours'], 1, 'Adults 4 hours; ages 9–17 2 hours; under 9, 1 hour.']
    ]
  }
};

Object.assign(CH, require('./fund-data2.js'), require('./fund-data3.js'));

module.exports = { PARTS, CH, COURSE: 'Fundamentals', SLUG: 'fundamentals', PREFIX: 'FUN Ch. ', SHORT: 'Fund' };
