/* STAT-RN Mental Health chapters 9-12 (merged into mh-data.js CH). Same markup as mh-data.js. */
module.exports = {
  9: {
    big: 'how to tell sudden, reversible delirium from slow, lasting dementia, and how to keep confused clients safe.',
    secs: [
      { name: 'Delirium vs dementia', plain: 'Delirium comes on fast and can clear up when you fix the cause. Dementia comes on slowly and keeps getting worse.',
        why: 'NCLEX expects you to spot new confusion as delirium, an emergency with a medical cause, not "just dementia."',
        bullets: [
          '**Delirium**: sudden onset (hours to days), **fluctuates** during the day, poor **attention**, often **reversible**.',
          'Common causes: **infection (UTI, pneumonia)**, **medicines** (anticholinergics, opioids, benzodiazepines), **hypoxia**, dehydration, electrolyte problems, alcohol withdrawal.',
          'Screen with the **Confusion Assessment Method (CAM)**.',
          '**Dementia**: slow onset (months to years), **progressive**, memory loss first; attention is fine early on.',
          'A client with dementia can **also get delirium**. Any sudden change from their baseline needs a workup.'
        ],
        table: { label: 'Delirium vs dementia', head: ['Feature', 'Delirium', 'Dementia'], rows: [
          ['Onset', '**Sudden**: hours to days', '**Slow**: months to years'],
          ['Course', '**Fluctuates**; often worse at night', 'Steady, **progressive** decline'],
          ['Attention', '**Poor** from the start', 'Normal until late'],
          ['Reversible?', 'Often, when the **cause is treated**', '**No**'],
          ['Nursing priority', '**Find and treat the cause**; keep safe', 'Safety, routine, support the family']
        ] },
        notes: [['trap', 'An older client with a **UTI** may show **confusion instead of burning or fever**. New confusion: think infection.'], ['hook', '**Delirium is a sprint, dementia is a marathon.**']] },
      { name: 'Alzheimer disease and its medicines', plain: 'Alzheimer disease is the most common dementia. Medicines can slow the symptoms for a while but can\'t stop the disease.',
        why: 'Questions test the stages, what to expect, and the side effects of the dementia medicines.',
        bullets: [
          'Early: **short-term memory loss**, losing things, trouble with new tasks. Middle: **wandering**, confusion, help with daily activities. Late: can\'t walk, talk or swallow safely.',
          'The 4 A\'s: **amnesia**, **aphasia** (language), **apraxia** (can\'t do tasks), **agnosia** (can\'t recognize objects or people).',
          '**Cholinesterase inhibitors** (donepezil, rivastigmine, galantamine): nausea, diarrhea, **bradycardia**. Check the pulse.',
          '**Memantine**: for moderate to severe disease; dizziness, headache, confusion.',
          'Teach the family that these medicines **slow symptoms**; they don\'t cure.'
        ],
        notes: [['tie', 'Cholinesterase inhibitors raise vagal tone. A client with **bradycardia or syncope** needs the provider told before the next dose.'], ['trap', 'Avoid **anticholinergic** drugs (diphenhydramine) in older adults: they worsen confusion.']] },
      { name: 'Communicating with confused clients', plain: 'Reorient a client with delirium. With late dementia, don\'t argue; meet them where they are.',
        why: 'The "best response" question changes depending on whether the client has delirium or dementia.',
        bullets: [
          'Approach from the **front**, say your **name**, use **short, simple sentences**, one step at a time.',
          '**Delirium**: **reorient** often: clock, calendar, glasses, hearing aids, lights on in the day.',
          '**Moderate to late dementia**: use **validation** and **redirection**. Don\'t argue or keep correcting.',
          'Keep a **consistent routine** and the same caregivers when you can.',
          '**Sundowning**: agitation late in the day. Keep rooms lit, plan calm activities, and limit naps and caffeine.'
        ],
        notes: [['trap', 'Telling a client with late dementia "Your husband died 10 years ago" again and again causes **fresh grief**. Validate the feeling and redirect.'], ['hook', '**Delirium: reorient. Dementia: validate.**']] },
      { name: 'Safety and behavior', plain: 'Confused clients fall, wander and pull out lines. Use the least restrictive step that keeps them safe.',
        why: 'Safety questions ask which intervention comes first and which one to avoid.',
        bullets: [
          'Fall prevention: **bed low and locked**, call light in reach, **toileting schedule**, nonskid socks, good lighting.',
          'Wandering: door alarms, ID bracelet, **supervised walks**, a safe area to walk.',
          'Agitation: look for **pain, hunger, a full bladder, constipation** or too much noise first.',
          '**Restraints are a last resort** and can increase agitation and injury.',
          '**Antipsychotics** carry a **boxed warning**: higher risk of death in older adults with dementia.'
        ],
        notes: [['tie', 'A client with dementia who suddenly hits staff may be in **pain they can\'t describe**. Use a nonverbal pain scale.'], ['trap', 'Bed rails all the way up can lead to **climbing over and falling**. They count as a restraint.']] }
    ],
    top: ['Delirium: sudden, fluctuating, poor attention, often reversible; find the cause', 'New confusion in an older adult: check for infection, hypoxia and medicines', 'Donepezil: watch for bradycardia and GI upset', 'Reorient in delirium; validate and redirect in late dementia', 'Least restrictive safety first; antipsychotics raise death risk in dementia'],
    cards: [
      ['Delirium', 'Sudden, fluctuating confusion with poor attention; often reversible', 0], ['Dementia', 'Slow, progressive loss of memory and thinking', 0],
      ['CAM', 'Confusion Assessment Method: screening tool for delirium', 0], ['Aphasia', 'Trouble using or understanding language', 1],
      ['Apraxia', 'Can\'t carry out tasks even though the body works', 1], ['Agnosia', 'Can\'t recognize objects or people', 1],
      ['Donepezil', 'Cholinesterase inhibitor; GI upset and bradycardia', 1], ['Memantine', 'Dementia drug for moderate to severe Alzheimer disease', 1],
      ['Validation therapy', 'Respond to the feeling behind the words instead of correcting', 2], ['Sundowning', 'More confusion and agitation late in the day', 2],
      ['Least restrictive', 'Try the safest, least limiting option first', 3], ['Boxed warning', 'Antipsychotics raise death risk in older adults with dementia', 3]
    ],
    qs: [
      ['An 82-year-old client was alert yesterday and today is confused and picking at the air. Which action comes first?', ['Tell the family it is normal aging', 'Check vital signs, SpO₂ and a urine sample as ordered', 'Apply wrist restraints', 'Give a PRN sedative'], 1, 'Sudden confusion is delirium until proven otherwise; look for the cause.'],
      ['Which finding best separates delirium from dementia?', ['Memory loss', 'Sudden onset with changing level of attention', 'Older age', 'Trouble finding words'], 1, 'Delirium starts fast and fluctuates.'],
      ['A client taking donepezil has a pulse of 48. What does the nurse do?', ['Give the dose and recheck later', 'Hold the dose and notify the provider', 'Give it with food', 'Give an extra dose'], 1, 'Cholinesterase inhibitors can cause bradycardia.'],
      ['A client with late Alzheimer disease asks for their mother, who died years ago. Which response is best?', ['"Your mother died a long time ago."', '"Tell me about your mother."', '"You are confused."', '"Let\'s look at the calendar."'], 1, 'Validate the feeling and redirect; don\'t correct in late dementia.'],
      ['Which order should the nurse question for an 80-year-old client with delirium?', ['Diphenhydramine 50 mg at bedtime for sleep', 'Acetaminophen for pain', 'Encourage fluids', 'Glasses at the bedside'], 0, 'Anticholinergics worsen confusion in older adults.'],
      ['A client with dementia becomes agitated every evening. Which action helps most?', ['Keep the room dark and quiet all day', 'Keep lights on in the late afternoon and plan a calm routine', 'Give coffee with dinner', 'Move the client to a new room'], 1, 'Light and routine reduce sundowning.'],
      ['Which actions prevent falls in a confused client? Select all that apply.', ['Bed in low, locked position', 'Toileting schedule every 2 hours', 'All 4 side rails up', 'Call light in reach', 'Nonskid socks'], [0, 1, 3, 4], 'Four rails up is a restraint and raises fall risk.'],
      ['A client with dementia suddenly strikes the nurse during morning care. What should the nurse assess first?', ['Whether the client needs restraints', 'Signs of pain', 'The client\'s visitors', 'Whether to cancel care'], 1, 'Behavior change can be unspoken pain.'],
      ['The family of a client starting donepezil asks if it will cure the disease. Which response is accurate?', ['"Yes, within 6 months."', '"It may slow symptoms for a while but won\'t cure it."', '"It reverses memory loss."', '"It prevents all wandering."'], 1, 'Dementia medicines slow symptoms only.'],
      ['Which statement about delirium is correct?', ['It always lasts for years', 'It is often reversible when the cause is treated', 'Attention stays normal', 'It never happens in clients with dementia'], 1, 'Treat the cause and delirium often clears.']
    ]
  },
  10: {
    big: 'how mental health disorders look in children and teens, and how to care for them and teach families.',
    secs: [
      { name: 'ADHD', plain: 'ADHD is trouble with attention, impulse control or overactivity that shows up in more than one setting, like home and school.',
        why: 'Stimulant teaching is one of the most tested pediatric mental health topics.',
        bullets: [
          'Signs start **before age 12** and occur in **2 or more settings**: inattention, hyperactivity, impulsivity.',
          'First-line drugs are **stimulants** (methylphenidate, amphetamines).',
          'Give stimulants **in the morning** (and early afternoon if ordered) to prevent **insomnia**; give **with or after breakfast** because they lower appetite.',
          'Monitor **weight, height**, heart rate and blood pressure.',
          'Nonstimulant option: **atomoxetine** (boxed warning for suicidal thinking). Behavior plans: clear rules, routine, short tasks, praise.'
        ],
        notes: [['trap', 'A stimulant dose at **bedtime** is wrong: it causes insomnia.'], ['tie', 'Track the child on a **growth chart**: poor appetite can slow weight gain.']] },
      { name: 'Autism spectrum disorder', plain: 'Autism affects social communication and includes repeated behaviors and strong need for routine.',
        why: 'Questions focus on keeping routines, lowering stimulation and safe communication.',
        bullets: [
          'Signs: little eye contact, delayed speech, trouble with social cues, **repetitive movements**, intense interests, **need for sameness**.',
          'Screen toddlers at **18 and 24 months** (M-CHAT).',
          'In the hospital: **same caregivers**, keep **home routines**, a **quiet room**, prepare the child before procedures with pictures.',
          'Watch for **self-injury** (head banging): use protective gear and remove triggers.',
          'Sensory overload (lights, noise, touch) can cause meltdowns. **Lower stimulation** first.'
        ],
        notes: [['hook', '**Same people, same place, same plan.**'], ['trap', 'Vaccines do **not** cause autism. Teach parents to keep the vaccine schedule.']] },
      { name: 'Oppositional defiant and conduct disorders', plain: 'Oppositional defiant disorder is arguing and defying adults. Conduct disorder is harming people, animals or property and breaking major rules.',
        why: 'NCLEX tests the difference and the use of firm, consistent limits.',
        bullets: [
          '**ODD**: angry, argues with adults, refuses rules, blames others. **No serious violence**.',
          '**Conduct disorder**: aggression to people or **animals**, destroying property, fire setting, stealing, serious rule breaking.',
          'Conduct disorder in childhood can lead to **antisocial personality disorder** in adults.',
          'Nursing: **clear, consistent limits** with set consequences; the whole team follows the same plan.',
          'Praise positive behavior and teach the parents **behavior management**.'
        ],
        notes: [['hook', '**ODD argues; conduct disorder harms.**'], ['tie', 'Cruelty to animals and fire setting are **red flags** for later violence.']] },
      { name: 'Depression and suicide in young people', plain: 'Depressed children and teens are often irritable instead of sad. Suicide is a leading cause of death in teens.',
        why: 'You must know the warning signs and the boxed warning on antidepressants for young people.',
        bullets: [
          'Signs in youth: **irritability**, falling grades, withdrawal from friends, sleep and appetite changes.',
          '**Ask directly** about suicide. Asking does not plant the idea.',
          'Warning signs: **giving away belongings**, talking about death, a sudden calm after deep depression.',
          '**SSRIs** (fluoxetine, escitalopram) have a **boxed warning**: suicidal thinking may rise in people **under 25**, mostly in the **first weeks** or after a dose change.',
          'Teach families to **lock up medicines and firearms**.'
        ],
        notes: [['trap', 'A sudden **calm, cheerful mood** after severe depression can mean a **plan has been made**. Assess right away.'], ['tie', 'Bullying, including **cyberbullying**, raises suicide risk. Ask about it.']] }
    ],
    top: ['ADHD stimulants: give in the morning, with or after breakfast; watch weight and growth', 'Autism: same caregivers, routines and low stimulation', 'ODD argues; conduct disorder harms people, animals or property', 'Ask teens directly about suicide; lock up medicines and firearms', 'Antidepressants under 25: watch for new suicidal thinking in the first weeks'],
    cards: [
      ['ADHD', 'Inattention, hyperactivity or impulsivity in 2 or more settings, before age 12', 0], ['Methylphenidate', 'Stimulant for ADHD; insomnia, poor appetite', 0],
      ['Atomoxetine', 'Nonstimulant ADHD drug; boxed warning for suicidal thinking', 0], ['Autism spectrum disorder', 'Social communication problems plus repeated behaviors', 1],
      ['M-CHAT', 'Autism screening at 18 and 24 months', 1], ['Sensory overload', 'Too much light, noise or touch; can trigger meltdowns', 1],
      ['Oppositional defiant disorder', 'Angry, argues and defies adults without serious violence', 2], ['Conduct disorder', 'Harms people or animals, destroys property, breaks major rules', 2],
      ['Consistent limits', 'The whole team uses the same rules and consequences', 2], ['Boxed warning (SSRIs)', 'Possible rise in suicidal thinking under age 25', 3],
      ['Irritability', 'A common sign of depression in children and teens', 3], ['Means restriction', 'Locking up medicines and firearms to prevent suicide', 3]
    ],
    qs: [
      ['When should a child take a once-daily stimulant for ADHD?', ['At bedtime', 'In the morning with or after breakfast', 'Only on weekends', 'Before dinner'], 1, 'Morning dosing prevents insomnia; food helps appetite.'],
      ['Which finding in a child taking methylphenidate needs follow-up?', ['Better focus at school', 'Weight loss over 3 months', 'Taking it at breakfast', 'Improved grades'], 1, 'Stimulants lower appetite; monitor growth.'],
      ['A child with autism is admitted. Which action helps most?', ['Rotate nurses each shift', 'Keep the child\'s home routine and the same caregivers', 'Place in a busy room near the station', 'Skip explaining procedures'], 1, 'Routine and consistency lower distress.'],
      ['A parent asks if vaccines caused their child\'s autism. Which response is accurate?', ['"Yes, the MMR vaccine causes it."', '"Research shows vaccines do not cause autism."', '"Stop all vaccines."', '"Nobody knows."'], 1, 'Vaccines do not cause autism.'],
      ['Which behavior is typical of conduct disorder rather than ODD?', ['Arguing with teachers', 'Losing temper', 'Hurting animals', 'Refusing chores'], 2, 'Conduct disorder involves harm to people or animals.'],
      ['Which approach is best for a teen with conduct disorder on the unit?', ['Each staff member sets their own rules', 'Clear, consistent limits with stated consequences', 'Ignore all rule breaking', 'Give in to avoid conflict'], 1, 'Consistency is key.'],
      ['A 15-year-old with depression suddenly seems calm and gives away a favorite game. What does the nurse do first?', ['Praise the improvement', 'Ask directly about thoughts of suicide', 'Tell the parents later', 'Plan discharge'], 1, 'Sudden calm and giving things away are warning signs.'],
      ['A 16-year-old starts fluoxetine. Which teaching is most important for the parents?', ['It works in 1 day', 'Watch for new or worse suicidal thoughts, mostly in the first weeks', 'Stop it if the teen feels better', 'Take it with grapefruit juice'], 1, 'Boxed warning for people under 25.'],
      ['Which signs suggest depression in a child? Select all that apply.', ['Irritability', 'Falling grades', 'Withdrawal from friends', 'Steady energy and appetite', 'Sleep changes'], [0, 1, 2, 4], 'Children often show irritability more than sadness.'],
      ['A nurse is worried that asking a teen about suicide will give them the idea. Which statement is accurate?', ['Asking increases risk', 'Asking directly does not plant the idea and can save lives', 'Only providers may ask', 'Wait for the teen to bring it up'], 1, 'Ask directly.']
    ]
  },
  11: {
    big: 'how to spot abuse and violence, what you must report, and how to help someone in crisis.',
    secs: [
      { name: 'Recognizing abuse', plain: 'Abuse can be physical, sexual, emotional, financial or neglect. Look for injuries that don\'t match the story.',
        why: 'NCLEX asks you to pick the finding that suggests abuse and what to do next.',
        bullets: [
          'Red flags: the **story doesn\'t match the injury**, the story changes, **delay in getting care**.',
          'Child abuse signs: **bruises at different stages of healing**, **patterned burns** (cigarette, immersion "stocking-glove"), **spiral fractures**, injuries in a baby who can\'t yet roll or crawl.',
          '**Shaken baby** (abusive head trauma): irritability, vomiting, seizures, **retinal hemorrhages**.',
          'Older adult abuse: unexplained injuries, poor hygiene, missing money, a caregiver who **won\'t leave** the client alone.',
          'Document **exact words** in quotes, and the size and location of injuries.'
        ],
        table: { label: 'Types of abuse', head: ['Type', 'What you might see', 'Nursing focus'], rows: [
          ['**Physical**', 'Injuries that don\'t fit the story; patterned bruises or burns', 'Safety; document; report as required'],
          ['**Sexual**', 'STIs or genital injury in a child; fear of being touched', 'Trained examiner; preserve evidence'],
          ['**Emotional**', 'Withdrawn, anxious; caregiver insults or threatens', 'Private interview; support'],
          ['**Neglect**', 'Poor growth, dirty, untreated illness, missed care', 'Meet basic needs; report as required'],
          ['**Financial**', 'Missing money, unpaid bills, sudden will changes', 'Common in **elder abuse**; involve social work']
        ] },
        notes: [['trap', 'Bruises on **shins, knees and elbows** in a walking child are normal play. Bruises on the **back, buttocks, ears or face** are red flags.'], ['tie', 'In the PICU, **retinal hemorrhages** in an infant with no clear accident point to abusive head trauma.']] },
      { name: 'Reporting and intimate partner violence', plain: 'Nurses must report suspected child abuse and, in most states, elder abuse. Rules for adult partner violence vary by state.',
        why: 'Questions test who must be reported, how to interview, and the cycle of violence.',
        bullets: [
          '**Suspected child abuse**: nurses are **mandatory reporters** in every state. You report suspicion; you don\'t need proof.',
          '**Elder or dependent adult abuse**: mandatory reporting in most states.',
          '**Intimate partner violence (IPV)** in a competent adult: reporting laws **vary by state**. Respect the client\'s choices and know your state\'s rules.',
          'Interview the client **alone**, in private. Ask directly: "Are you safe at home?"',
          'Help make a **safety plan**: a packed bag, copies of documents, a safe place to go, hotline numbers.',
          '**Cycle of violence**: **tension building**, then the **battering incident**, then **honeymoon** (apology, gifts). It tends to speed up over time.'
        ],
        notes: [['trap', 'Never confront the abuser or ask about abuse **in front of the partner**. It can raise danger.'], ['hook', '**Tension, explosion, honeymoon, repeat.**']] },
      { name: 'Sexual assault care', plain: 'Care starts with safety and support, then evidence collection by a trained examiner if the client agrees.',
        why: 'NCLEX tests evidence preservation and the client\'s right to choose.',
        bullets: [
          'Make the client feel **safe**; never leave them alone in the first hours. Use a calm, nonjudgmental voice.',
          'To preserve evidence: **don\'t shower, eat, drink, brush teeth or change clothes** before the exam if possible.',
          'Put each piece of clothing in a separate **paper bag** (not plastic) and keep a **chain of custody**.',
          'A **sexual assault nurse examiner (SANE)** does the exam with the client\'s **consent**.',
          'Offer **emergency contraception**, **STI prophylaxis** and HIV prevention as ordered, and follow-up counseling.'
        ],
        notes: [['trap', 'Plastic bags trap moisture and **destroy evidence**. Use paper.'], ['tie', 'Rape trauma syndrome can look like **calm control** at first. A calm client still needs support.']] },
      { name: 'Crisis intervention', plain: 'A crisis is a short period when usual coping fails. The nurse takes a direct, here-and-now approach to restore safety and coping.',
        why: 'You need the first priority in a crisis and how long a crisis lasts.',
        bullets: [
          'A crisis is **time-limited**: usually **4–6 weeks**.',
          'First priority: **safety**. Ask about suicide and harm to others.',
          'Be **directive** and focus on the **immediate problem**, not past history.',
          'Find the client\'s **support people** and past coping skills that worked.',
          'Types: **situational** (job loss, illness), **maturational** (a new life stage), **adventitious** (disaster, violence).'
        ],
        notes: [['hook', '**Safety first, then the problem right in front of you.**'], ['trap', 'Crisis work is **not** the time for deep therapy about childhood. Stay in the here and now.']] }
    ],
    top: ['Injury that doesn\'t match the story is the biggest red flag', 'Nurses must report suspected child abuse; proof isn\'t needed', 'Interview alone; ask "Are you safe at home?"; make a safety plan', 'Sexual assault: preserve evidence, paper bags, SANE exam with consent', 'Crisis lasts 4–6 weeks; safety first, focus on the immediate problem'],
    cards: [
      ['Mandatory reporter', 'Must report suspected child abuse; proof not needed', 1], ['Spiral fracture', 'Twisting fracture; in a young child, suggests abuse', 0],
      ['Immersion burn', 'Stocking-glove burn with clear lines from being held in hot water', 0], ['Abusive head trauma', 'Shaken baby; retinal hemorrhages, seizures, vomiting', 0],
      ['Neglect', 'Failure to meet basic needs: food, hygiene, medical care', 0], ['Cycle of violence', 'Tension building, battering, honeymoon; repeats', 1],
      ['Safety plan', 'A plan to leave safely: bag, documents, place to go, hotline', 1], ['SANE', 'Sexual assault nurse examiner', 2],
      ['Chain of custody', 'Record of who handled evidence, to keep it valid', 2], ['Crisis', 'Short period when usual coping fails; about 4–6 weeks', 3],
      ['Maturational crisis', 'Crisis tied to a life stage, like adolescence or retirement', 3], ['Adventitious crisis', 'Crisis from an unexpected event such as a disaster or violence', 3]
    ],
    qs: [
      ['Which finding in a 4-month-old most suggests abuse?', ['Diaper rash', 'Spiral fracture of the femur', 'Mongolian spots', 'Cradle cap'], 1, 'A 4-month-old can\'t walk; spiral fractures suggest twisting force.'],
      ['A nurse suspects a child is being abused but has no proof. What should the nurse do?', ['Wait for proof', 'Report the suspicion as required by law', 'Confront the parents', 'Tell only the charge nurse and do nothing else'], 1, 'Nurses report suspicion; proof is not needed.'],
      ['Which bruise pattern in a toddler is most concerning?', ['Shins', 'Knees', 'Buttocks and ears', 'Elbows'], 2, 'Protected areas are red flags.'],
      ['A client comes in with injuries and their partner stays in the room. What does the nurse do first?', ['Ask about abuse in front of the partner', 'Find a reason to interview the client alone', 'Call police right away', 'Discharge the client'], 1, 'Interview privately.'],
      ['A client in an abusive relationship says, "He bought me flowers and said he\'s sorry." Which phase is this?', ['Tension building', 'Battering', 'Honeymoon', 'Recovery'], 2, 'The honeymoon phase follows the violence.'],
      ['A client was sexually assaulted 2 hours ago. Which instruction preserves evidence?', ['"Please shower before the exam."', '"Don\'t change clothes, drink or brush your teeth before the exam if you can."', '"Put your clothes in a plastic bag."', '"Wash your hands well."'], 1, 'Avoid actions that destroy evidence.'],
      ['How should the nurse store clothing from a sexual assault client?', ['One plastic bag for all items', 'Each item in a separate paper bag', 'Return it to the client', 'Wash it first'], 1, 'Paper bags, separately, with chain of custody.'],
      ['A client in crisis after losing their home says, "I can\'t handle this." What does the nurse do first?', ['Explore childhood experiences', 'Assess for thoughts of suicide', 'Give advice on budgeting', 'Schedule therapy in 3 months'], 1, 'Safety first.'],
      ['Which statement about crisis is correct?', ['It lasts for years', 'It usually resolves within 4–6 weeks', 'It only happens with mental illness', 'The nurse should avoid being directive'], 1, 'Crises are time-limited.'],
      ['Which signs suggest elder abuse? Select all that apply.', ['Unexplained bruises', 'Missing money', 'Caregiver won\'t let the client talk alone', 'Clean, well-fed client', 'Poor hygiene'], [0, 1, 2, 4], 'Physical, financial and neglect signs.']
    ]
  },
  12: {
    big: 'the psychiatric medicines NCLEX tests most, their dangers, and the teaching that keeps clients safe.',
    secs: [
      { name: 'Medication classes at a glance', plain: 'Each class has one big danger you must know. Learn that first.',
        why: 'Pharmacology is 13–19% of the NCLEX-RN, and psychiatric drugs show up often.',
        bullets: [
          '**SSRIs and SNRIs** take **2–6 weeks** for full effect; watch for **serotonin syndrome** and **suicidal thinking** early on.',
          '**Benzodiazepines** cause sedation and dependence; **taper** to stop.',
          '**Antipsychotics** can cause EPS, **NMS** and **metabolic syndrome**.',
          '**Lithium** has a **narrow therapeutic range**.',
          'Teach every client: **don\'t stop suddenly**, avoid alcohol, and report new symptoms.'
        ],
        table: { label: 'Psychiatric medication classes', head: ['Class', 'Examples', 'Biggest danger'], rows: [
          ['**SSRI / SNRI**', 'Sertraline, fluoxetine, venlafaxine', '**Serotonin syndrome**; suicidal thinking early'],
          ['**MAOI**', 'Phenelzine, selegiline', '**Hypertensive crisis** with tyramine'],
          ['**Benzodiazepine**', 'Lorazepam, alprazolam', 'Breathing depression with alcohol or opioids; **withdrawal seizures**'],
          ['**First-generation antipsychotic**', 'Haloperidol, chlorpromazine', '**EPS**, tardive dyskinesia, **NMS**'],
          ['**Second-generation antipsychotic**', 'Olanzapine, risperidone, clozapine', '**Metabolic syndrome**; clozapine: **agranulocytosis**'],
          ['**Mood stabilizer**', 'Lithium, valproate', 'Lithium **toxicity**; valproate **liver damage**']
        ] },
        notes: [['hook', '**One drug class, one big danger.** Learn the danger before the details.']] },
      { name: 'Lithium and other mood stabilizers', plain: 'Lithium works well, but the safe level is narrow. Salt and water levels change the lithium level.',
        why: 'Lithium toxicity is a favorite NCLEX question.',
        bullets: [
          'Therapeutic level: **0.6–1.2 mEq/L**. Toxicity risk rises **above 1.5 mEq/L**.',
          'Early toxicity: **vomiting, diarrhea, coarse tremor**, unsteady gait. Severe: confusion, seizures.',
          'Keep **normal salt intake** and drink **2–3 L of fluid a day**. Dehydration, sweating and **low sodium** raise the level.',
          '**NSAIDs, thiazide diuretics and ACE inhibitors** raise lithium levels.',
          '**Valproate**: check **liver function** and **platelets**; can harm a fetus. **Carbamazepine**: blood counts; serious rash. **Lamotrigine**: stop for any **rash** (Stevens-Johnson).'
        ],
        notes: [['trap', 'A client on lithium with **vomiting and diarrhea** needs a **level drawn** and the dose held, not an anti-nausea drug and a "wait and see."'], ['tie', 'Hot weather, fever and exercise cause sweating: **lithium rises** with fluid loss.']] },
      { name: 'Serotonin syndrome vs NMS', plain: 'Both cause fever and confusion. Serotonin syndrome is fast and twitchy; NMS is slower and rigid.',
        why: 'This pair is a classic "which is it" question.',
        bullets: [
          '**Serotonin syndrome**: from too much serotonin (SSRIs plus another serotonin drug like tramadol, linezolid, St. John\'s wort, triptans).',
          'Look for **agitation, sweating, diarrhea, hyperreflexia and clonus** (jerky muscles); starts **within hours**.',
          '**NMS** (neuroleptic malignant syndrome): from antipsychotics. **High fever**, **"lead-pipe" rigidity**, unstable vital signs, high **CK**; develops over **days**.',
          'For both: **stop the drug**, cool the client, support fluids and vital signs.',
          'Treatment: serotonin syndrome may need **cyproheptadine**; NMS may need **dantrolene** or bromocriptine.'
        ],
        table: { label: 'Serotonin syndrome vs NMS', head: ['Feature', 'Serotonin syndrome', 'NMS'], rows: [
          ['Cause', 'Serotonin drugs (SSRIs, combinations)', '**Antipsychotics**'],
          ['Onset', '**Fast**: within hours', '**Slow**: days'],
          ['Muscles', '**Clonus, hyperreflexia**, twitching', '**Lead-pipe rigidity**'],
          ['Other clues', 'Diarrhea, sweating, dilated pupils', 'Very high fever, high CK, stupor'],
          ['Treatment', 'Stop drug; supportive; **cyproheptadine**', 'Stop drug; cooling; **dantrolene**']
        ] },
        notes: [['hook', '**Serotonin is shaky and fast; NMS is stiff and slow.**']] },
      { name: 'MAOIs, clozapine and medication safety', plain: 'Some psych drugs need special diets, blood tests or waiting periods to stay safe.',
        why: 'Diet teaching, blood monitoring and switching rules are common NCLEX questions.',
        bullets: [
          '**MAOIs**: avoid **tyramine** (aged cheese, cured or smoked meats, tap beer, soy sauce, sauerkraut) to prevent **hypertensive crisis**: severe headache, stiff neck, high BP.',
          'Wait **2 weeks** after stopping an MAOI before starting an SSRI (5 weeks after stopping fluoxetine before an MAOI).',
          '**Clozapine**: works when other antipsychotics fail. Can cause **agranulocytosis**: check the **ANC** as ordered and report **fever or sore throat**. Also seizures and myocarditis.',
          'Second-generation antipsychotics: check **weight, waist, glucose and lipids** regularly.',
          'Many antipsychotics **prolong the QT**. Know the baseline ECG and potassium.'
        ],
        notes: [['trap', 'A client on clozapine with a **sore throat and fever** needs a **CBC with ANC** right away, not just throat lozenges.'], ['tie', 'Hypertensive crisis from an MAOI is an emergency: check BP and call the provider.']] }
    ],
    top: ['Know each class\'s one big danger', 'Lithium: 0.6–1.2 mEq/L; vomiting, diarrhea and tremor mean check the level', 'Serotonin syndrome is fast with clonus; NMS is slow with rigidity and high fever', 'MAOIs: no tyramine foods; wait 2 weeks before switching', 'Clozapine: fever or sore throat means check the ANC'],
    cards: [
      ['SSRI', 'Antidepressant class; 2–6 weeks for full effect', 0], ['MAOI', 'Antidepressant that needs a low-tyramine diet', 0],
      ['Metabolic syndrome', 'Weight gain, high glucose and lipids from second-generation antipsychotics', 0], ['Lithium range', '0.6–1.2 mEq/L; toxicity risk above 1.5', 1],
      ['Lithium toxicity signs', 'Vomiting, diarrhea, coarse tremor, unsteady gait', 1], ['Valproate', 'Mood stabilizer; check liver function and platelets', 1],
      ['Serotonin syndrome', 'Fast onset; agitation, sweating, clonus, hyperreflexia', 2], ['NMS', 'Antipsychotic reaction; high fever, lead-pipe rigidity, high CK', 2],
      ['Dantrolene', 'Muscle relaxant used for NMS', 2], ['Tyramine', 'Food amine that causes hypertensive crisis with MAOIs', 3],
      ['Agranulocytosis', 'Dangerously low white cells; clozapine risk', 3], ['ANC', 'Absolute neutrophil count; monitored with clozapine', 3]
    ],
    qs: [
      ['A client on lithium has a level of 1.9 mEq/L and is vomiting. What does the nurse do first?', ['Give the next dose', 'Hold lithium and notify the provider', 'Give an antiemetic and recheck tomorrow', 'Restrict fluids'], 1, '1.9 is toxic; hold and report.'],
      ['Which teaching is correct for a client on lithium?', ['Cut salt out of your diet', 'Drink 2–3 L of fluid a day and keep normal salt intake', 'Take ibuprofen for headaches', 'Stop it if you have diarrhea, then restart double'], 1, 'Low salt and fluid loss raise lithium.'],
      ['Which food should a client on phenelzine avoid?', ['Fresh chicken', 'Aged cheddar cheese', 'Rice', 'Apples'], 1, 'Aged cheese is high in tyramine.'],
      ['A client on an MAOI reports a sudden severe headache and stiff neck. What does the nurse check first?', ['Blood glucose', 'Blood pressure', 'Temperature', 'Pupil size'], 1, 'These are signs of hypertensive crisis.'],
      ['A client on sertraline starts tramadol and becomes agitated, sweaty and has clonus. What does the nurse suspect?', ['NMS', 'Serotonin syndrome', 'Tardive dyskinesia', 'Lithium toxicity'], 1, 'Two serotonin drugs, fast onset, clonus.'],
      ['A client on haloperidol has a temperature of 104°F (40°C) and rigid muscles. Which lab does the nurse expect to be high?', ['Potassium', 'Creatine kinase (CK)', 'Platelets', 'Sodium'], 1, 'NMS causes muscle breakdown and high CK.'],
      ['A client on clozapine reports a sore throat and fever. What does the nurse do?', ['Give throat lozenges', 'Notify the provider and get a CBC with ANC', 'Tell them it is a cold', 'Double the dose'], 1, 'Possible agranulocytosis.'],
      ['Which monitoring is needed for a client on olanzapine? Select all that apply.', ['Weight', 'Fasting glucose', 'Lipids', 'Waist size', 'Hearing test'], [0, 1, 2, 3], 'Second-generation antipsychotics cause metabolic syndrome.'],
      ['A client is switching from an MAOI to an SSRI. What is the safe plan?', ['Start the SSRI the same day', 'Wait about 2 weeks after stopping the MAOI', 'Take both for a month', 'No wait is needed'], 1, 'A washout prevents serotonin syndrome.'],
      ['A client on lamotrigine develops a new rash. What does the nurse do?', ['Apply lotion and continue', 'Hold the drug and notify the provider', 'Give the dose with food', 'Ignore it'], 1, 'Rash may be Stevens-Johnson syndrome.']
    ]
  }
};
