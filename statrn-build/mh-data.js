/* STAT-RN Mental Health course content (build-time source for MHChapter.dc.html).
 * Markup in text: **x** = highlighted key term. Notes: tie = clinical tie-in, hook = memory hook, trap = test trap. */
const PARTS = [
  { title: 'Foundations of psychiatric care', chapters: [['Chapter 1', 'Therapeutic communication'], ['Chapter 2', 'Safety: suicide, aggression and legal rights']] },
  { title: 'Mood and psychotic disorders', chapters: [['Chapter 3', 'Depression and bipolar disorder'], ['Chapter 4', 'Schizophrenia and antipsychotics']] },
  { title: 'Anxiety, trauma and substance use', chapters: [['Chapter 5', 'Anxiety, OCD and PTSD'], ['Chapter 6', 'Substance use and withdrawal']] },
  { title: 'Other disorders across the lifespan', chapters: [['Chapter 7', 'Personality disorders'], ['Chapter 8', 'Eating disorders'], ['Chapter 9', 'Delirium and dementia'], ['Chapter 10', 'Child and adolescent disorders']] },
  { title: 'Crisis and medication review', chapters: [['Chapter 11', 'Abuse, violence and crisis intervention'], ['Chapter 12', 'Psychiatric medications review']] }
];

const CH = {
  1: {
    big: 'how to talk with clients so they feel safe and heard. Communication questions are some of the most common mental health questions on NCLEX.',
    secs: [
      { name: 'The nurse-client relationship', plain: 'The relationship has a beginning, a middle and an end. Each phase has its own job, and the nurse keeps it professional the whole time.',
        why: 'Questions often ask what the nurse should do in a certain phase, or how to respond when a client tests a boundary.',
        bullets: [
          'Peplau\'s phases: **orientation** (build trust, set the rules and the end date), **working** (work on problems and coping), **termination** (review progress and say goodbye).',
          'Start talking about **termination in the orientation phase**, so the ending is not a surprise.',
          'The relationship is **therapeutic, not social**. The focus stays on the **client\'s** needs, not the nurse\'s.',
          'Keep **boundaries**: no gifts of value, no personal phone numbers, no dating, no secrets.',
          '**Transference**: the client reacts to the nurse like someone from their past. **Countertransference**: the nurse reacts to the client based on the nurse\'s own past.'
        ],
        notes: [['trap', 'If a client asks you to **keep a secret**, don\'t promise. Say you will share information that affects their safety with the treatment team.'], ['tie', 'Clients may act out near the end of the relationship. **Regression during termination** is common and expected.']] },
      { name: 'Therapeutic techniques', plain: 'Good responses keep the client talking about their own feelings. They are open, calm and focused on the client.',
        why: 'On NCLEX, the right answer to a communication question is almost always the one that is therapeutic and client-centered.',
        bullets: [
          '**Open-ended questions**: "Tell me about..." or "How did you feel when...?"',
          '**Reflecting**: return the feeling to the client. "You sound angry."',
          '**Restating**: repeat the main idea. "You can\'t sleep at night?"',
          '**Clarifying**: "I\'m not sure I follow. Can you give me an example?"',
          '**Silence** and **offering self**: "I\'ll sit with you for a while."',
          '**Focusing**, **summarizing** and **presenting reality**: "I don\'t see anyone else in the room."'
        ],
        table: { label: 'Therapeutic vs nontherapeutic', head: ['Instead of this', 'Why it blocks', 'Try this'], rows: [
          ['"Why did you do that?"', 'Feels like blame; puts the client on the defense', '"Tell me what was happening when that happened."'],
          ['"Don\'t worry, everything will be fine."', '**False reassurance**; dismisses the feeling', '"You seem worried. What concerns you most?"'],
          ['"If I were you, I would..."', '**Giving advice** takes away the client\'s choice', '"What options have you thought about?"'],
          ['"Let\'s talk about something happier."', '**Changing the subject** shuts the client down', '"Go on. I\'m listening."'],
          ['"Your doctor is very good."', '**Defending** ignores the client\'s concern', '"You have concerns about your care. Tell me more."'],
          ['"That\'s good" or "That\'s bad."', '**Approval or disapproval** judges the client', '"How do you feel about that?"']
        ] },
        notes: [['hook', 'Pick the answer that is about the **client\'s feelings**, not facts, advice or the nurse.'], ['trap', '**"Why" questions** are almost always wrong, even when they sound caring.']] },
      { name: 'Responding to hallucinations and delusions', plain: 'Don\'t argue with a false belief and don\'t go along with it. Gently say what is real, then focus on the feeling.',
        why: 'These responses are tested often, and the wrong choices sound kind but reinforce the false belief.',
        bullets: [
          '**Hallucination**: a false **sensory** experience, like hearing voices. **Delusion**: a fixed false **belief**, like being followed by the FBI.',
          'Ask about the voices: **"What are the voices telling you?"** Command hallucinations can tell the client to hurt someone.',
          '**Present reality**: "I don\'t hear the voices, but I understand they are real to you."',
          'Don\'t **argue** with a delusion and don\'t **agree** with it. Focus on the **feeling** behind it: "That sounds frightening."',
          'Redirect to **reality-based activities**, like a walk or a simple task.'
        ],
        notes: [['tie', 'Voices telling the client to **harm self or others** are a **safety priority**. Report them right away.'], ['trap', 'Saying "The voices aren\'t real" argues with the client. Saying "What do the voices sound like?" in detail reinforces them. Neither is the best answer.']] },
      { name: 'Defense mechanisms', plain: 'Defense mechanisms are mostly unconscious ways the mind protects itself from anxiety. Each one has a pattern you can learn to spot.',
        why: 'NCLEX gives a short client quote and asks you to name the defense mechanism.',
        bullets: [
          'Most defense mechanisms are **unconscious**. **Suppression** is the main **conscious** one.',
          'They are healthy in small amounts. They become a problem when they block coping or treatment.',
          '**Sublimation** is the healthiest: putting an unacceptable feeling into an **acceptable** activity.'
        ],
        table: { label: 'Common defense mechanisms', head: ['Mechanism', 'What happens', 'Example'], rows: [
          ['**Denial**', 'Refuses to accept a painful fact', 'A client after an MI says, "It was just indigestion."'],
          ['**Projection**', 'Blames others for one\'s own feelings', 'A client who is angry says, "The staff are angry at me."'],
          ['**Displacement**', 'Moves feelings to a safer target', 'Yelled at by the boss, then yells at the dog'],
          ['**Rationalization**', 'Makes an excuse that sounds logical', '"I failed because the test was unfair."'],
          ['**Regression**', 'Goes back to an earlier stage of behavior', 'A 6-year-old in the hospital starts wetting the bed'],
          ['**Reaction formation**', 'Acts the opposite of how one feels', 'Is extra sweet to a coworker they dislike'],
          ['**Repression** vs **suppression**', 'Unconscious forgetting vs a conscious choice to set it aside', '"I\'ll think about it after my exam." (suppression)']
        ] },
        notes: [['hook', '**Displacement** = the feeling **moves to a safer target**. **Projection** = the feeling is **put on someone else**.']] }
    ],
    top: ['Pick the response that focuses on the client\'s feelings', 'Avoid "why" questions, false reassurance and advice', 'Present reality; don\'t argue with or agree with delusions', 'Ask what command hallucinations say: safety comes first', 'Plan termination from the orientation phase'],
    cards: [
      ['Orientation phase', 'First phase: build trust, set the rules and the end date', 0], ['Termination phase', 'Final phase: review progress and say goodbye; regression is common', 0],
      ['Countertransference', 'The nurse reacts to the client based on the nurse\'s own past', 0],
      ['Reflecting', 'Returning the feeling to the client: "You sound angry."', 1], ['False reassurance', '"Don\'t worry, everything will be fine." Dismisses the feeling', 1],
      ['Presenting reality', '"I don\'t see anyone else in the room."', 1], ['Hallucination', 'A false sensory experience, like hearing voices', 2],
      ['Delusion', 'A fixed false belief that does not change with facts', 2], ['Command hallucination', 'Voices telling the client to do something, possibly harmful', 2],
      ['Projection', 'Putting one\'s own feelings on someone else', 3], ['Displacement', 'Moving a feeling to a safer target', 3], ['Sublimation', 'Putting an unacceptable feeling into an acceptable activity', 3]
    ],
    qs: [
      ['A client says, "I feel like nobody cares if I live or die." Which response is best?', ['"Your family visits you every day."', '"You feel like nobody cares about you?"', '"Why would you think that?"', '"Don\'t talk like that. Things will get better."'], 1, 'Restating keeps the focus on the client\'s feelings and invites more talk.'],
      ['When should the nurse first discuss the end of the nurse-client relationship?', ['In the orientation phase', 'In the working phase', 'On the last day', 'Only if the client asks'], 0, 'Termination is planned from the orientation phase.'],
      ['A client says, "The voices are telling me to hurt my roommate." What does the nurse do first?', ['Tell the client the voices are not real', 'Ask more about what the voices say and keep everyone safe', 'Give the client a puzzle to distract them', 'Document the statement at the end of the shift'], 1, 'Command hallucinations to harm others are a safety priority.'],
      ['A client says, "The FBI put a chip in my tooth." Which response is best?', ['"That must be frightening. I don\'t believe that is happening."', '"Which tooth is the chip in?"', '"The FBI doesn\'t do that."', '"Let\'s call the dentist to check."'], 0, 'Acknowledge the feeling and gently present reality without arguing.'],
      ['Which statements are nontherapeutic? Select all that apply.', ['"Why did you stop taking your medicine?"', '"Tell me more about that."', '"If I were you, I\'d leave him."', '"Everything will be fine."', '"You seem upset."'], [0, 2, 3], '"Why" questions, advice and false reassurance block communication.'],
      ['A client yelled at by a provider goes back to the room and kicks a chair. Which defense mechanism is this?', ['Projection', 'Displacement', 'Denial', 'Sublimation'], 1, 'The anger moves from the provider to a safer target.'],
      ['A client after a heart attack says, "It was only heartburn. I\'m going back to work tomorrow." This is:', ['Rationalization', 'Regression', 'Denial', 'Suppression'], 2, 'Refusing to accept a painful fact is denial.'],
      ['A client asks the nurse to keep a plan to run away a secret. What does the nurse say?', ['"I promise I won\'t tell anyone."', '"I can\'t keep that secret. I need to share it with the team to keep you safe."', '"Why do you want to run away?"', '"Let\'s talk about that later."'], 1, 'Safety information must be shared with the treatment team.'],
      ['Which defense mechanism is conscious?', ['Repression', 'Suppression', 'Projection', 'Reaction formation'], 1, 'Suppression is a conscious choice to set a thought aside.'],
      ['Which responses are therapeutic? Select all that apply.', ['"I\'ll sit with you for a while."', '"Go on."', '"That\'s a good decision."', '"What options have you thought about?"', '"Let\'s talk about something else."'], [0, 1, 3], 'Offering self, open leads and exploring options are therapeutic. Approval and changing the subject are not.']
    ]
  },
  2: {
    big: 'how to keep clients and staff safe in mental health care: suicide risk, aggression, restraints and the client\'s legal rights.',
    secs: [
      { name: 'Suicide risk', plain: 'Ask about suicide directly. Asking does not put the idea in someone\'s head, and it is the only way to judge how much danger the client is in.',
        why: 'Suicide risk is a top safety priority, and NCLEX tests the warning signs and the exact question to ask.',
        bullets: [
          'Ask directly: **"Are you thinking about killing yourself?"** Then ask about a **plan**, the **means** and **when**.',
          'Risk rises with a **specific plan**, **access to lethal means** (especially firearms), a **past attempt**, substance use, isolation and recent loss.',
          'Warning signs: **giving away possessions**, saying goodbye, writing a will, talking about being a burden.',
          'A **sudden calm or brighter mood** in a depressed client can mean a decision has been made.',
          'Risk can rise **as antidepressants start working**: energy returns before mood lifts.'
        ],
        notes: [['trap', 'Asking about suicide **does not cause it**. The wrong answer avoids the word "suicide."'], ['tie', '"I won\'t be a problem much longer" is a **warning sign**. Ask directly about suicide.']] },
      { name: 'Keeping a suicidal client safe', plain: 'Remove anything the client could use to hurt themselves, keep them in sight, and build a written safety plan with them.',
        why: 'Questions ask which action is the priority once a client says they want to die.',
        bullets: [
          'High risk: **1:1 observation** within arm\'s reach or constant sight, even in the bathroom.',
          'Remove **belts, cords, shoelaces, glass, sharps and plastic bags**. Search belongings per policy.',
          'Place the client **near the nurses\' station**. Check that the client **swallows** medicines.',
          'A **safety plan** (warning signs, coping steps, people to call, crisis line **988**) works better than a "no-suicide contract."',
          'Times of higher risk: **shift changes**, weekends and the weeks right after **discharge**.'
        ],
        notes: [['trap', 'A **no-suicide contract** does not keep a client safe. Never use it as the only safety step.']] },
      { name: 'Aggression and restraints', plain: 'Try the least restrictive option first: talking, space and choices. Restraints or seclusion are a last resort for immediate danger.',
        why: 'NCLEX tests the order of interventions and the rules for restraint and seclusion.',
        bullets: [
          'Early signs: **pacing**, clenched fists, a **louder voice**, staring, threats.',
          'De-escalate: **calm, low voice**, short sentences, give **space**, offer **choices**, keep your **exit clear**.',
          'Order of interventions: **talk** first, then **PRN medicine** (offered by mouth first), then **seclusion or restraints**.',
          'Restraints need a **provider order**. **Never a PRN order**. A face-to-face evaluation is required **within 1 hour**.',
          'Adult orders last up to **4 hours** (2 hours for ages 9–17, 1 hour under age 9). Monitor often and offer **fluids, food and toileting**.'
        ],
        table: { label: 'Restraint and seclusion rules', head: ['Rule', 'What to remember'], rows: [
          ['When', 'Only for **immediate danger** to self or others, after less restrictive steps fail'],
          ['Order', 'From a provider; **never PRN**; renewed per time limits'],
          ['Time limits', '**4 h** adults, **2 h** ages 9–17, **1 h** under 9'],
          ['Face-to-face exam', 'Within **1 hour** of starting'],
          ['Ongoing care', 'Check circulation, skin and breathing; offer fluids, food and toileting; release one limb at a time'],
          ['End', 'Remove as soon as the client is **safe**; document behavior and every check']
        ] },
        notes: [['hook', '**Least restrictive first**: talk, then medicine, then seclusion, then restraints.'], ['trap', 'Restraints are **never** used for staff convenience or as punishment.']] },
      { name: 'Legal rights', plain: 'Clients in mental health units keep their rights. They can only be held against their will if they are a danger or can\'t care for themselves.',
        why: 'Questions test admission types, client rights and when you must break confidentiality.',
        bullets: [
          '**Voluntary** admission: the client signs in and can ask to leave, usually **in writing**. The team may hold them briefly per state law if they are dangerous.',
          '**Involuntary** admission: the client is a **danger to self**, a **danger to others** or **gravely disabled** (can\'t meet basic needs).',
          'Clients keep the right to **refuse treatment** (except in an emergency), to **communicate**, to **privacy** and to the **least restrictive** setting.',
          '**Duty to warn**: if a client makes a believable threat against a specific person, the team must warn that person.',
          'Being admitted does **not** mean the client is **legally incompetent**. That takes a court ruling.'
        ],
        notes: [['tie', 'A voluntary client who wants to leave: let the provider know, check for safety risk, and follow your state\'s process.']] }
    ],
    top: ['Ask directly: "Are you thinking about killing yourself?"', 'Sudden calm after depression can be a warning sign', 'Least restrictive first; restraints never PRN', 'Restraint time limits: 4 h adults, 2 h ages 9–17, 1 h under 9', 'Involuntary: danger to self, danger to others or gravely disabled'],
    cards: [
      ['Direct suicide question', '"Are you thinking about killing yourself?" Asking does not cause suicide', 0], ['Sudden calm', 'A brighter mood after deep depression; can mean a suicide plan is set', 0],
      ['Lethal means', 'Firearms, pills or other ways to complete suicide; access raises risk', 0], ['1:1 observation', 'Staff stays with the client at all times, even in the bathroom', 1],
      ['Safety plan', 'Written plan with warning signs, coping steps, contacts and the 988 crisis line', 1], ['988', 'U.S. Suicide and Crisis Lifeline: call or text', 1],
      ['De-escalation', 'Calm voice, space, choices and a clear exit before any restraint', 2], ['Restraint order', 'From a provider; never PRN; face-to-face exam within 1 hour', 2],
      ['Restraint time limit', '4 hours for adults, 2 hours for ages 9–17, 1 hour under age 9', 2], ['Involuntary admission', 'Danger to self, danger to others or gravely disabled', 3],
      ['Duty to warn', 'Must warn a specific person who has been seriously threatened', 3], ['Right to refuse', 'Clients may refuse treatment except in an emergency', 3]
    ],
    qs: [
      ['A client with depression says, "It won\'t matter much longer." What is the best response?', ['"Things will get better soon."', '"Are you thinking about killing yourself?"', '"Why do you feel that way?"', '"Let\'s talk about your discharge plans."'], 1, 'Ask directly about suicide.'],
      ['Which finding most raises concern for suicide in a depressed client?', ['Crying during group', 'Sleeping 10 hours a night', 'Giving away a favorite guitar', 'Asking for a snack'], 2, 'Giving away possessions is a classic warning sign.'],
      ['A client was withdrawn for weeks and is suddenly cheerful and calm. What does the nurse do?', ['Note the improvement and plan discharge', 'Assess for suicidal thoughts and a plan', 'Decrease observation', 'Encourage a home pass'], 1, 'A sudden calm can mean the client has decided on suicide.'],
      ['Which items should be removed from the room of a client on suicide precautions? Select all that apply.', ['Belt', 'Shoelaces', 'Paper cup', 'Phone charger cord', 'Glass picture frame'], [0, 1, 3, 4], 'Remove anything that could be used to hang, cut or strangle.'],
      ['A client is pacing, shouting and clenching their fists. What does the nurse do first?', ['Apply 4-point restraints', 'Speak calmly, give space and offer choices', 'Call security to hold the client', 'Give an IM sedative'], 1, 'De-escalation is the least restrictive first step.'],
      ['Which order for restraints is not acceptable?', ['Restraints for 4 hours for an adult', 'Restraints PRN for agitation', 'Face-to-face evaluation within 1 hour', 'Release when the client is safe'], 1, 'Restraint orders are never PRN.'],
      ['How long can a restraint order last for a 15-year-old?', ['1 hour', '2 hours', '4 hours', '24 hours'], 1, 'Ages 9–17: up to 2 hours per order.'],
      ['Which client meets criteria for involuntary admission?', ['A client who refuses an antidepressant', 'A client with schizophrenia who has not eaten for days and can\'t find shelter', 'A client who wants to leave against advice and is calm', 'A client with anxiety who misses work'], 1, 'Being unable to meet basic needs is "gravely disabled."'],
      ['A client says, "I\'m going to kill my ex-wife when I get out." What must happen?', ['Keep it confidential', 'Report it so the team can warn the person', 'Ignore it unless repeated', 'Discharge the client'], 1, 'A believable threat to a specific person creates a duty to warn.'],
      ['Which rights does a client on involuntary admission keep? Select all that apply.', ['Communicate with a lawyer', 'Refuse medicine except in an emergency', 'Privacy and confidentiality', 'Leave whenever they want', 'Least restrictive setting'], [0, 1, 2, 4], 'They keep their rights but can\'t leave freely while held.']
    ]
  },
  3: {
    big: 'how depression and bipolar disorder look, how to keep these clients safe, and how antidepressants and lithium work.',
    secs: [
      { name: 'Major depression', plain: 'Depression is more than sadness. It changes sleep, appetite, energy and thinking for at least 2 weeks.',
        why: 'You need to spot the signs, check for suicide risk and choose the right nursing care.',
        bullets: [
          'Signs for **2 weeks or more**: low mood or **loss of interest** (anhedonia), plus changes in sleep, appetite, energy and focus.',
          'Mnemonic **SIG E CAPS**: Sleep, Interest, Guilt, Energy, Concentration, Appetite, Psychomotor change, Suicidal thoughts.',
          '**Safety first**: always assess for suicide.',
          'Nursing care: **short, simple** talks; small, **realistic goals**; help with hygiene and eating; schedule activity.',
          'Older adults may show depression as **memory problems** or physical complaints.'
        ],
        notes: [['hook', '**SIG E CAPS**: think "prescribing energy capsules."'], ['tie', 'Make **small decisions** for a severely depressed client at first ("It\'s time for a shower"), then add choices as they improve.']] },
      { name: 'Antidepressants and ECT', plain: 'Antidepressants take weeks to work. Each class has one dangerous effect you must know.',
        why: 'Medication questions focus on onset time, serotonin syndrome, MAOI diet and overdose risk.',
        bullets: [
          '**SSRIs** (fluoxetine, sertraline): first-line. Full effect in **4–6 weeks**. Side effects: GI upset, insomnia, sexual problems.',
          '**Serotonin syndrome**: agitation, **fever**, sweating, fast heart rate, **muscle twitching (clonus)**. Stop the drug and get help.',
          '**Boxed warning**: higher risk of suicidal thoughts in people **under 25**, mostly early in treatment.',
          '**MAOIs**: avoid **tyramine** (aged cheese, cured meats, tap beer, soy sauce) or risk a **hypertensive crisis** with a severe headache.',
          '**Tricyclics** (amitriptyline): anticholinergic effects; **overdose can be fatal** (heart rhythm problems). Give small supplies.',
          '**ECT**: NPO before; short-acting anesthesia and a muscle relaxant; expect **short-term confusion and memory loss**.'
        ],
        table: { label: 'Antidepressant classes', head: ['Class', 'Examples', 'Watch for'], rows: [
          ['SSRI', 'Fluoxetine, sertraline, escitalopram', 'Serotonin syndrome; GI upset; sexual side effects'],
          ['SNRI', 'Venlafaxine, duloxetine', 'Raises **blood pressure**; serotonin syndrome'],
          ['Tricyclic', 'Amitriptyline, nortriptyline', '**Fatal overdose**; dry mouth, urinary retention, orthostatic hypotension'],
          ['MAOI', 'Phenelzine, selegiline patch', '**Tyramine** foods cause hypertensive crisis; many drug interactions'],
          ['Atypical', 'Bupropion', '**Seizure** risk; avoid in eating disorders']
        ] },
        notes: [['trap', 'Switching between an **MAOI and an SSRI** needs a **washout** (usually 2 weeks; 5 weeks after fluoxetine) to prevent serotonin syndrome.']] },
      { name: 'Bipolar disorder and mania', plain: 'Bipolar disorder swings between depression and mania. In mania, clients may not sleep, eat or stay safe.',
        why: 'NCLEX tests how to protect a client in acute mania and meet basic needs.',
        bullets: [
          '**Mania**: high or irritable mood, little need for **sleep**, racing thoughts, **pressured speech**, grandiosity, risky spending or sex.',
          'Bipolar I has full **mania**. Bipolar II has **hypomania** (milder) and major depression.',
          'Nursing care: **low stimulation** (quiet room, few people), **firm and consistent limits**, simple directions.',
          'Give **high-calorie finger foods** and fluids the client can eat while moving.',
          'Choose **solo, physical activities** (walking) over competitive games.'
        ],
        notes: [['tie', 'A client in mania who has not slept for days is at risk of **exhaustion and dehydration**. Physical needs come first.'], ['hook', 'Mania care: **calm, quiet, finger food, firm limits**.']] },
      { name: 'Lithium and mood stabilizers', plain: 'Lithium works well but the safe range is narrow. Changes in salt and water can push it into the toxic range.',
        why: 'Lithium levels and toxicity are some of the most tested numbers in mental health.',
        bullets: [
          'Therapeutic level: **0.6–1.2 mEq/L**. Signs of toxicity usually start **above 1.5 mEq/L**.',
          'Early toxicity: **nausea, vomiting, diarrhea**, coarse tremor, muscle weakness. Severe: confusion, ataxia, seizures.',
          'A **fine hand tremor** and thirst are common at normal levels.',
          'Keep **sodium and fluid intake steady** (about 2–3 L of fluid a day). **Low sodium or dehydration raises lithium.**',
          'Drugs that raise lithium: **NSAIDs**, **thiazide diuretics**, ACE inhibitors. Check kidney and **thyroid** function.',
          'Other mood stabilizers: **valproate** (liver toxicity, pancreatitis; teratogenic), **lamotrigine** (serious **rash**, Stevens-Johnson syndrome), carbamazepine (low blood counts).'
        ],
        notes: [['trap', 'Vomiting, diarrhea, heavy sweating or a low-salt diet can cause **lithium toxicity**. Hold the dose and check a level.'], ['hook', '**Lithium follows sodium**: less salt or water in the body = more lithium kept.']] }
    ],
    top: ['Always assess suicide risk in depression', 'Antidepressants take about 4–6 weeks for full effect', 'MAOI + tyramine = hypertensive crisis', 'Lithium 0.6–1.2 mEq/L; toxicity above 1.5', 'Mania: low stimulation, finger foods, firm limits'],
    cards: [
      ['Anhedonia', 'Loss of interest or pleasure in things once enjoyed', 0], ['SIG E CAPS', 'Sleep, Interest, Guilt, Energy, Concentration, Appetite, Psychomotor, Suicide', 0],
      ['SSRI onset', 'Full effect in about 4–6 weeks', 1], ['Serotonin syndrome', 'Agitation, fever, sweating, tachycardia, clonus; stop the drug', 1],
      ['Tyramine', 'In aged cheese and cured meats; causes hypertensive crisis with MAOIs', 1], ['Tricyclic overdose', 'Can cause fatal heart rhythm problems; give small supplies', 1],
      ['Mania', 'High or irritable mood, little sleep, racing thoughts, pressured speech', 2], ['Finger foods', 'High-calorie foods a client in mania can eat while moving', 2],
      ['Lithium range', '0.6–1.2 mEq/L', 3], ['Lithium toxicity', 'Above 1.5: vomiting, diarrhea, coarse tremor; severe: confusion, seizures', 3],
      ['Lithium and sodium', 'Low sodium or dehydration raises the lithium level', 3], ['Lamotrigine', 'Mood stabilizer; watch for serious rash (Stevens-Johnson syndrome)', 3]
    ],
    qs: [
      ['A client started sertraline 1 week ago and says, "It\'s not working." What is the best response?', ['"Let\'s ask for a higher dose."', '"It can take 4–6 weeks to feel the full effect."', '"You may need a different drug."', '"Stop taking it if it doesn\'t help."'], 1, 'SSRIs take weeks to reach full effect.'],
      ['A client on an MAOI should avoid which foods? Select all that apply.', ['Aged cheddar', 'Salami', 'Fresh chicken', 'Soy sauce', 'Tap beer'], [0, 1, 3, 4], 'Aged, cured and fermented foods are high in tyramine.'],
      ['A client on an SSRI and tramadol has a temperature of 39.4 °C, tremor, sweating and agitation. What does the nurse suspect?', ['Neuroleptic malignant syndrome', 'Serotonin syndrome', 'Lithium toxicity', 'Hypertensive crisis'], 1, 'Two serotonergic drugs plus fever, sweating and neuromuscular signs suggest serotonin syndrome.'],
      ['A client\'s lithium level is 1.9 mEq/L. Which finding does the nurse expect?', ['Fine hand tremor only', 'Vomiting, diarrhea and coarse tremor', 'High blood pressure', 'Increased energy'], 1, 'Levels above 1.5 cause GI symptoms and a coarse tremor.'],
      ['Which teaching is correct for a client on lithium?', ['Use a low-salt diet', 'Keep sodium and fluid intake steady', 'Take ibuprofen for headaches', 'Stop drinking water when thirsty'], 1, 'Low sodium or fluid raises lithium levels.'],
      ['A client in acute mania has not eaten in 2 days. Which meal is best?', ['A plated dinner at the table', 'A turkey sandwich and a banana to carry', 'Soup and salad', 'A buffet in the dining room'], 1, 'High-calorie finger foods can be eaten while moving.'],
      ['Which activity is best for a client in acute mania?', ['Group volleyball', 'Walking with a staff member', 'A card game tournament', 'A crowded art class'], 1, 'Solo, physical, low-stimulation activity is best.'],
      ['Which antidepressant is most dangerous in overdose?', ['Sertraline', 'Amitriptyline', 'Escitalopram', 'Bupropion'], 1, 'Tricyclic overdose can cause fatal dysrhythmias.'],
      ['Which findings suggest depression? Select all that apply.', ['Loss of interest in hobbies', 'Sleeping much more or less than usual', 'Feeling worthless', 'Pressured speech', 'Trouble concentrating'], [0, 1, 2, 4], 'Pressured speech is a sign of mania.'],
      ['After ECT, the client asks why they can\'t remember breakfast. What does the nurse say?', ['"That means the ECT failed."', '"Short-term memory loss is common and usually improves."', '"You may have had a stroke."', '"That memory will never return."'], 1, 'Temporary confusion and short-term memory loss are expected after ECT.']
    ]
  },
  4: {
    big: 'how schizophrenia shows up, how antipsychotics help, and how to catch their dangerous side effects early.',
    secs: [
      { name: 'Positive and negative symptoms', plain: 'Positive symptoms are things added to normal experience, like voices. Negative symptoms are things taken away, like motivation.',
        why: 'NCLEX asks you to sort symptoms and plan care for each type.',
        bullets: [
          '**Positive** symptoms (added): **hallucinations**, **delusions**, disorganized speech, bizarre behavior.',
          '**Negative** symptoms (taken away): **flat affect**, **alogia** (little speech), **avolition** (no motivation), **anhedonia**, social withdrawal.',
          'Negative symptoms often affect **daily life** more and respond less to medicine.',
          'Other features: **loose associations**, **word salad**, **echolalia** (repeating words), **neologisms** (made-up words).',
          'Care: build trust, keep a **routine**, keep talks short and concrete, and help with self-care.'
        ],
        table: { label: 'Positive vs negative symptoms', head: ['Type', 'Examples', 'Nursing focus'], rows: [
          ['**Positive** (added)', 'Voices, paranoid delusions, word salad, agitation', '**Safety**, present reality, reduce stimulation'],
          ['**Negative** (taken away)', 'Flat affect, alogia, avolition, withdrawal', 'Small goals, structured routine, help with **hygiene and eating**']
        ] },
        notes: [['hook', '**Positive = plus** (extra things). **Negative = minus** (missing things).'], ['tie', 'A client with paranoia may refuse food. Offer **sealed or packaged foods**.']] },
      { name: 'Antipsychotics', plain: 'First-generation drugs cause more movement side effects. Second-generation drugs cause more weight gain and high blood sugar.',
        why: 'You need to know which side effects go with which group and what to monitor.',
        bullets: [
          '**First-generation** (typical): **haloperidol**, chlorpromazine. Treat positive symptoms; **high risk of EPS**.',
          '**Second-generation** (atypical): risperidone, olanzapine, quetiapine, aripiprazole, clozapine. Treat positive and negative symptoms.',
          'Atypicals cause **metabolic syndrome**: weight gain, **high glucose**, high lipids. Check weight, waist, glucose and lipids.',
          'Common effects: sedation, **orthostatic hypotension**, anticholinergic effects (dry mouth, constipation, urinary retention).',
          '**Long-acting injections** (every 2–4 weeks or longer) help clients who struggle to take daily pills.'
        ],
        notes: [['trap', 'Teach clients to **rise slowly**. Orthostatic hypotension can cause falls, especially in older adults.']] },
      { name: 'EPS, TD and NMS', plain: 'Antipsychotics can cause movement problems. Some appear in hours, some after years, and one is an emergency.',
        why: 'NCLEX gives you a symptom and asks which side effect it is and what to do.',
        bullets: [
          'Use the **AIMS** scale to screen for tardive dyskinesia.',
          '**NMS** (neuroleptic malignant syndrome) is an **emergency**: **high fever**, **"lead pipe" rigidity**, unstable BP and heart rate, confusion and a **high CK**.',
          'For NMS: **stop the antipsychotic**, cool the client, give fluids; dantrolene or bromocriptine may be ordered.'
        ],
        table: { label: 'Movement side effects', head: ['Effect', 'When', 'Looks like', 'Treatment'], rows: [
          ['**Acute dystonia**', 'Hours to days', 'Muscle spasms of neck, eyes (oculogyric crisis), tongue; **airway risk**', 'IM or IV **benztropine** or **diphenhydramine**'],
          ['**Akathisia**', 'Days to weeks', 'Can\'t sit still, pacing, inner restlessness', 'Lower dose; **propranolol**'],
          ['**Pseudoparkinsonism**', 'Weeks', 'Tremor, shuffling gait, rigidity, mask-like face', '**Benztropine**; lower dose'],
          ['**Tardive dyskinesia**', 'Months to years', 'Lip smacking, **tongue thrusting**, chewing movements', 'Often **permanent**; stop or change drug; valbenazine'],
          ['**NMS**', 'Any time, often early', 'High fever, **lead-pipe rigidity**, unstable vitals, confusion', '**Emergency**: stop drug, cool, fluids, dantrolene']
        ] },
        notes: [['trap', 'Akathisia can be mistaken for **anxiety or agitation**. Giving more antipsychotic makes it worse.'], ['hook', 'TD is **"tardy"**: it shows up late and may not go away.']] },
      { name: 'Clozapine and adherence', plain: 'Clozapine helps when other drugs fail but can wipe out white blood cells. Watch blood counts and any sign of infection.',
        why: 'Clozapine monitoring and medication adherence are common NCLEX topics.',
        bullets: [
          'Clozapine is used for **treatment-resistant** schizophrenia and to lower suicide risk.',
          'Main danger: **agranulocytosis** (very low neutrophils). Check the **ANC** before starting and **regularly** as ordered, often weekly at first.',
          'Teach: report **fever, sore throat or flu-like signs** right away.',
          'Other risks: **seizures**, myocarditis, constipation, heavy drooling.',
          'Many clients stop their medicine because of **side effects**. Ask about them and teach that symptoms can return when doses are missed.'
        ],
        notes: [['tie', 'A sore throat in a client on clozapine is **not a minor complaint**. Hold the dose and report it; check the ANC.']] }
    ],
    top: ['Positive symptoms are added; negative symptoms are missing', 'Typicals: more EPS. Atypicals: more weight gain and high glucose', 'Acute dystonia threatens the airway: give benztropine or diphenhydramine', 'NMS: high fever and lead-pipe rigidity; stop the drug', 'Clozapine: check ANC; report sore throat or fever'],
    cards: [
      ['Positive symptoms', 'Added experiences: hallucinations, delusions, disorganized speech', 0], ['Negative symptoms', 'Missing things: flat affect, alogia, avolition, withdrawal', 0],
      ['Alogia', 'Very little speech', 0], ['Avolition', 'Lack of motivation to start tasks', 0],
      ['Metabolic syndrome', 'Weight gain, high glucose and high lipids from atypical antipsychotics', 1], ['Haloperidol', 'First-generation antipsychotic with a high risk of EPS', 1],
      ['Acute dystonia', 'Sudden muscle spasms of neck, eyes or tongue; airway risk', 2], ['Akathisia', 'Restlessness and can\'t sit still', 2],
      ['Tardive dyskinesia', 'Late, often permanent lip smacking and tongue thrusting', 2], ['NMS', 'High fever, lead-pipe rigidity, unstable vitals, high CK: emergency', 2],
      ['Agranulocytosis', 'Dangerously low neutrophils; main risk of clozapine', 3], ['ANC', 'Absolute neutrophil count; checked often with clozapine', 3]
    ],
    qs: [
      ['Which symptoms are negative symptoms of schizophrenia? Select all that apply.', ['Flat affect', 'Auditory hallucinations', 'Avolition', 'Alogia', 'Paranoid delusions'], [0, 2, 3], 'Negative symptoms are things missing from normal function.'],
      ['A client started haloperidol yesterday and now has neck spasms and eyes rolled upward. What does the nurse do first?', ['Document the finding', 'Give IM benztropine or diphenhydramine as ordered and watch the airway', 'Reassure the client it will pass', 'Give another haloperidol dose'], 1, 'Acute dystonia can affect the airway and needs prompt treatment.'],
      ['A client on an antipsychotic has a temperature of 40 °C, rigid muscles and a BP that keeps changing. What is the priority?', ['Give acetaminophen and recheck in 4 hours', 'Stop the antipsychotic and notify the provider', 'Give a PRN antipsychotic', 'Encourage walking'], 1, 'These are signs of NMS, an emergency.'],
      ['A client on long-term chlorpromazine has lip smacking and tongue thrusting. The nurse recognizes:', ['Akathisia', 'Acute dystonia', 'Tardive dyskinesia', 'Pseudoparkinsonism'], 2, 'TD appears after long-term use and may be permanent.'],
      ['A client on clozapine reports a sore throat and fever. What does the nurse do?', ['Offer throat lozenges', 'Hold the dose, report it and check the ANC', 'Encourage fluids and rest only', 'Give the dose with food'], 1, 'These can be signs of agranulocytosis.'],
      ['Which labs should be monitored for a client on olanzapine? Select all that apply.', ['Fasting glucose', 'Lipid panel', 'Weight and waist size', 'Serum lithium', 'Hemoglobin A1C'], [0, 1, 2, 4], 'Atypicals raise the risk of metabolic syndrome.'],
      ['A client on haloperidol paces and says, "I can\'t sit still." What is this?', ['Anxiety; give a PRN antipsychotic', 'Akathisia', 'Mania', 'Tardive dyskinesia'], 1, 'Akathisia is inner restlessness from the antipsychotic.'],
      ['A client with paranoid schizophrenia refuses meals, saying the food is poisoned. Which action is best?', ['Tell the client the food is safe', 'Offer sealed, packaged foods', 'Insert a feeding tube', 'Skip meals until the belief passes'], 1, 'Sealed foods respect the fear while meeting nutrition needs.'],
      ['Which teaching helps a client on an antipsychotic avoid falls?', ['Stand up quickly to get blood flowing', 'Get up slowly from lying or sitting', 'Limit fluids to prevent dizziness', 'Take the drug at noon'], 1, 'Orthostatic hypotension is common; rise slowly.'],
      ['Which statement shows the client understands their antipsychotic?', ['"I\'ll stop it once the voices are gone."', '"I\'ll tell my nurse about side effects instead of stopping it."', '"I can double up if I miss a dose."', '"I don\'t need follow-up labs."'], 1, 'Stopping because of side effects is a common cause of relapse.']
    ]
  }
};

Object.assign(CH, require('./mh-data2.js'));
Object.assign(CH, require('./mh-data3.js'));

module.exports = { PARTS, CH, COURSE: 'Mental Health', SLUG: 'mental-health', PREFIX: 'MH Ch. ', SHORT: 'MH' };
