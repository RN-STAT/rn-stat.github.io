/* STAT-RN Mental Health chapters 5-8 (merged into mh-data.js CH). Same markup as mh-data.js. */
module.exports = {
  5: {
    big: 'how anxiety changes what a client can hear and do, and how to care for clients with anxiety disorders, OCD and PTSD.',
    secs: [
      { name: 'Levels of anxiety', plain: 'Mild anxiety can help you learn. As anxiety rises, the client notices less and less, until they can\'t follow directions at all.',
        why: 'NCLEX asks you to match the level of anxiety to the right nursing action, especially when teaching won\'t work.',
        bullets: [
          'Anxiety has 4 levels: **mild**, **moderate**, **severe** and **panic**.',
          'As anxiety rises, the **perceptual field narrows**: the client takes in less information.',
          'In **severe or panic** anxiety, **don\'t teach**. Stay with the client, use **short, simple sentences** and a **calm voice**, and lower stimulation.',
          'Teach coping skills (slow breathing, relaxation) when anxiety is **mild or moderate**.',
          'Always rule out **physical causes** first: hypoxia, hypoglycemia, hyperthyroidism, drug withdrawal.'
        ],
        table: { label: 'Levels of anxiety', head: ['Level', 'What you see', 'Nursing action'], rows: [
          ['**Mild**', 'Alert; can learn and solve problems', 'Good time for **teaching**'],
          ['**Moderate**', 'Focus narrows; can follow directions with help', 'Guide problem solving; teach simple coping'],
          ['**Severe**', 'Can\'t focus; fast heart rate, sweating, trembling', 'Stay with client; **short, simple directions**; reduce stimulation'],
          ['**Panic**', 'Can\'t function; may be confused or unsafe', '**Safety first**; stay with client; quiet room; PRN medicine as ordered']
        ] },
        notes: [['trap', 'Never **leave a client in panic** alone, and don\'t try to teach until the anxiety comes down.'], ['tie', 'New anxiety and restlessness in a medical client can be **early hypoxia**. Check SpO₂ before calling it anxiety.']] },
      { name: 'Anxiety disorders and anti-anxiety medicines', plain: 'Antidepressants are used long term. Benzodiazepines work fast but are for short-term use because of sedation and dependence.',
        why: 'Medication questions test which drug works fast, which needs weeks, and which can be dangerous to stop suddenly.',
        bullets: [
          '**Generalized anxiety disorder**: worry most days for 6 months or more. **Panic disorder**: sudden attacks with chest pain, shortness of breath and fear of dying.',
          '**SSRIs and SNRIs** are **first-line** for long-term treatment.',
          '**Benzodiazepines** (lorazepam, alprazolam): fast relief, **short-term**. Cause sedation and falls; **no alcohol**. The antidote is **flumazenil**.',
          'Never stop benzodiazepines suddenly: **taper** to prevent withdrawal and **seizures**.',
          '**Buspirone**: no sedation or dependence, but takes **2–4 weeks** to work. Not for acute panic.'
        ],
        notes: [['trap', 'Buspirone is **not a PRN** drug. A client who expects fast relief needs teaching about the delay.'], ['hook', '**Benzos are fast and risky; buspirone is slow and safe.**']] },
      { name: 'Obsessive-compulsive disorder', plain: 'Obsessions are unwanted thoughts. Compulsions are rituals the client does to lower the anxiety the thoughts cause.',
        why: 'The classic NCLEX question is what to do about a client\'s rituals early in care.',
        bullets: [
          '**Obsessions**: repeated, unwanted thoughts (germs, harm). **Compulsions**: rituals like handwashing, checking, counting.',
          'The client usually knows the rituals don\'t make sense but feels **intense anxiety** if they stop.',
          'Early in care, **allow time** for rituals. **Don\'t stop them abruptly**: anxiety will rise.',
          'Then **gradually limit** rituals with the client and a set schedule. Plan care around ritual times.',
          'Treatment: **exposure and response prevention** (a type of CBT) and SSRIs (often higher doses) or clomipramine.'
        ],
        notes: [['trap', 'Stopping a ritual abruptly is the **wrong** first answer. Allow it, then set gradual limits.'], ['tie', 'Watch the **skin** of a client who washes their hands many times a day.']] },
      { name: 'PTSD and trauma', plain: 'PTSD happens after a trauma. The client relives it, avoids reminders, feels on edge, and has negative changes in mood and thinking.',
        why: 'NCLEX tests the signs, trauma-informed care and the medicines used for PTSD.',
        bullets: [
          'Symptoms last **more than 1 month**: **intrusion** (flashbacks, nightmares), **avoidance**, negative mood and thinking, and **hyperarousal** (easily startled, poor sleep).',
          'Symptoms for **3 days to 1 month** after the trauma are **acute stress disorder**.',
          '**Trauma-informed care**: explain before touching, give choices, keep a predictable routine.',
          'During a flashback, use **grounding**: say the client\'s name, the date and where they are; name things they can see and hear.',
          'Medicines: **SSRIs** (sertraline, paroxetine) are first-line; **prazosin** may be used for **nightmares**. Screen for **substance use** and **suicide risk**.'
        ],
        notes: [['hook', 'PTSD signs: **relive, avoid, on edge, low mood**.']] }
    ],
    top: ['Severe or panic anxiety: stay with the client, short simple sentences, no teaching', 'Rule out hypoxia and other physical causes first', 'Benzodiazepines are short-term; taper to prevent seizures', 'OCD: allow rituals at first, then set gradual limits', 'PTSD: symptoms over 1 month; grounding, SSRIs, prazosin for nightmares'],
    cards: [
      ['Mild anxiety', 'Alert and able to learn; best time to teach', 0], ['Panic anxiety', 'Can\'t function; stay with the client and keep them safe', 0],
      ['Perceptual field', 'How much the client notices; it narrows as anxiety rises', 0], ['Benzodiazepine', 'Fast anti-anxiety drug; sedation, dependence; taper to stop', 1],
      ['Flumazenil', 'Antidote for benzodiazepine overdose', 1], ['Buspirone', 'Anti-anxiety drug with no sedation; takes 2–4 weeks', 1],
      ['Obsession', 'A repeated, unwanted thought', 2], ['Compulsion', 'A ritual done to lower anxiety', 2],
      ['Exposure and response prevention', 'CBT for OCD: face the fear without doing the ritual', 2], ['Acute stress disorder', 'Trauma symptoms from 3 days to 1 month after the event', 3],
      ['Grounding', 'Bringing a client back to the present: name, date, place, senses', 3], ['Prazosin', 'Alpha-blocker sometimes used for PTSD nightmares', 3]
    ],
    qs: [
      ['A client in a panic attack is shaking and says, "I\'m going to die." What does the nurse do first?', ['Teach slow breathing exercises', 'Stay with the client and speak in short, calm sentences', 'Leave the client alone to calm down', 'Explain the causes of panic attacks'], 1, 'In panic, stay with the client and use simple words. Teaching comes later.'],
      ['Which level of anxiety is best for teaching?', ['Mild', 'Severe', 'Panic', 'All levels equally'], 0, 'Mild anxiety sharpens attention and learning.'],
      ['A client with OCD washes their hands for an hour before breakfast. What does the nurse do at first?', ['Lock the bathroom', 'Allow time for the ritual and wake the client earlier', 'Tell the client the ritual is pointless', 'Skip breakfast that day'], 1, 'Early in care, allow rituals and plan around them; limit them gradually later.'],
      ['Which teaching is correct for a client starting buspirone?', ['Take it when you feel a panic attack', 'It may take 2–4 weeks to feel the full effect', 'It is very sedating', 'Stop it suddenly if you feel better'], 1, 'Buspirone has a delayed onset and is not used PRN.'],
      ['A client has taken alprazolam daily for a year and wants to stop. What does the nurse teach?', ['Stop it today', 'Taper the dose slowly with the provider', 'Switch to alcohol at night', 'Double the dose before stopping'], 1, 'Stopping benzodiazepines suddenly can cause seizures.'],
      ['A client becomes restless and anxious after surgery. What does the nurse check first?', ['Oxygen saturation', 'Pain history', 'Family support', 'Diet order'], 0, 'New anxiety and restlessness can be early hypoxia.'],
      ['Which findings fit PTSD? Select all that apply.', ['Nightmares about the event', 'Avoiding places that are reminders', 'Being easily startled', 'Symptoms lasting 3 days only', 'Feeling detached from others'], [0, 1, 2, 4], 'PTSD lasts more than 1 month; 3 days to 1 month is acute stress disorder.'],
      ['A veteran has a flashback on the unit. Which action is best?', ['Restrain the client', 'Say the client\'s name, the date and where they are', 'Ask for details of the trauma', 'Leave the room'], 1, 'Grounding brings the client back to the present.'],
      ['Which medicine may be ordered for PTSD-related nightmares?', ['Prazosin', 'Haloperidol', 'Lithium', 'Flumazenil'], 0, 'Prazosin can reduce trauma nightmares.'],
      ['Which actions are appropriate for a client with severe anxiety? Select all that apply.', ['Reduce noise and light', 'Use short, simple directions', 'Give a long explanation of the treatment plan', 'Stay with the client', 'Offer a PRN medicine as ordered'], [0, 1, 3, 4], 'Long explanations can\'t be processed in severe anxiety.']
    ]
  },
  6: {
    big: 'how to spot and treat intoxication and withdrawal, and which withdrawals can be deadly.',
    secs: [
      { name: 'Alcohol withdrawal', plain: 'Alcohol withdrawal starts within a day of the last drink and can progress to seizures and delirium tremens, which can kill.',
        why: 'Alcohol withdrawal is one of the most tested emergencies in mental health and med-surg.',
        bullets: [
          'Early signs (**6–24 hours** after the last drink): **tremor**, anxiety, sweating, nausea, **fast heart rate and high BP**.',
          '**Withdrawal seizures** usually happen in the first **12–48 hours**.',
          '**Delirium tremens (DTs)** usually start **48–96 hours** after the last drink: confusion, **hallucinations**, fever and **unstable vital signs**. It is an **emergency**.',
          'Score symptoms with the **CIWA-Ar** scale and give **benzodiazepines** (chlordiazepoxide, lorazepam) as ordered.',
          'Use **seizure precautions**, a quiet, well-lit room and frequent vital signs.'
        ],
        table: { label: 'Alcohol withdrawal timeline', head: ['Time since last drink', 'What to expect', 'Nursing focus'], rows: [
          ['**6–24 hours**', 'Tremor, anxiety, sweating, nausea, high HR and BP', 'CIWA-Ar scoring; benzodiazepines as ordered'],
          ['**12–48 hours**', 'Withdrawal **seizures**; hallucinations with a clear mind possible', '**Seizure precautions**; safety'],
          ['**48–96 hours**', '**Delirium tremens**: confusion, fever, severe autonomic instability', '**Emergency**: ICU-level monitoring, benzodiazepines, fluids']
        ] },
        notes: [['trap', 'Alcohol and benzodiazepine withdrawal **can be fatal**. Opioid withdrawal is miserable but **rarely life-threatening**.']] },
      { name: 'Thiamine, Wernicke and recovery medicines', plain: 'People with heavy alcohol use are often low in thiamine. Giving sugar first can trigger brain damage, so thiamine comes first.',
        why: 'The thiamine-before-glucose rule and disulfiram teaching are favorite NCLEX items.',
        bullets: [
          'Give **thiamine (vitamin B1) before glucose** to prevent **Wernicke encephalopathy**.',
          'Wernicke signs: **confusion**, **ataxia** (unsteady gait) and **eye problems** (nystagmus). It can lead to **Korsakoff syndrome**: memory loss and **confabulation** (making up stories).',
          'Also replace **magnesium** and **folate**, and give nutrition.',
          '**Disulfiram**: no alcohol at all, including **mouthwash, hand sanitizer, cough syrup and some sauces**. Drinking causes flushing, vomiting, headache and a fast heart rate.',
          '**Naltrexone** reduces cravings (can\'t be used with opioids). **Acamprosate** helps maintain abstinence (check kidney function).'
        ],
        notes: [['hook', 'Wernicke triad: **confused, wobbly, eyes jumpy**.'], ['trap', 'IV dextrose **before thiamine** in a malnourished client with alcohol use can trigger Wernicke encephalopathy.']] },
      { name: 'Opioids', plain: 'Opioid overdose slows breathing until it stops. Withdrawal looks like a bad flu with dilated pupils and goosebumps.',
        why: 'You must recognize overdose fast and know how withdrawal and its medicines work.',
        bullets: [
          'Overdose: **pinpoint pupils**, **respiratory rate below 10** or no breathing, and decreased consciousness.',
          'Give **naloxone** and support breathing. Watch closely: naloxone can **wear off before the opioid** does.',
          'Withdrawal: **dilated pupils**, yawning, runny nose, **goosebumps**, sweating, nausea, vomiting, diarrhea and muscle aches. Score it with **COWS**.',
          'Treatment: **methadone** (watch the QT interval), **buprenorphine** (start only once withdrawal has begun, or it can cause sudden withdrawal) and **clonidine** for symptoms.',
          'Teach about **naloxone at home** for anyone at risk.'
        ],
        notes: [['hook', 'Overdose = **pinpoint and slow**. Withdrawal = **wide and runny**.']] },
      { name: 'Stimulants and nursing approach', plain: 'Stimulants push the heart and body too hard. Coming down brings crashing mood and suicide risk.',
        why: 'NCLEX tests stimulant toxicity, benzodiazepine withdrawal and how to talk with clients about substance use.',
        bullets: [
          '**Cocaine and methamphetamine**: fast heart rate, high BP, **high temperature**, **chest pain or MI**, seizures, paranoia.',
          'Stimulant withdrawal: deep **fatigue**, **depression** and **suicide risk**.',
          '**Benzodiazepine withdrawal** looks like alcohol withdrawal and **can cause seizures**: taper slowly.',
          'Common defenses are **denial** and **rationalization**. Use a nonjudgmental approach and **motivational interviewing**.',
          'Screen every client honestly about use, including alcohol, so withdrawal can be **predicted and treated**.'
        ],
        notes: [['tie', 'Ask when the client **last drank**. A surgical client who drinks heavily may start withdrawing on **post-op day 1–2**.']] }
    ],
    top: ['Alcohol and benzo withdrawal can kill; opioid withdrawal rarely does', 'DTs start about 48–96 hours after the last drink', 'Give thiamine before glucose', 'Disulfiram: no alcohol, including mouthwash and hand sanitizer', 'Opioid overdose: pinpoint pupils, slow breathing; give naloxone and keep watching'],
    cards: [
      ['CIWA-Ar', 'Scale for scoring alcohol withdrawal and guiding benzodiazepine doses', 0], ['Delirium tremens', 'Severe alcohol withdrawal at 48–96 hours: confusion, fever, unstable vitals', 0],
      ['Chlordiazepoxide', 'Benzodiazepine used for alcohol withdrawal', 0], ['Thiamine', 'Vitamin B1; give before glucose to prevent Wernicke encephalopathy', 1],
      ['Wernicke encephalopathy', 'Confusion, ataxia and eye problems from low thiamine', 1], ['Disulfiram', 'Causes a severe reaction with any alcohol, even mouthwash', 1],
      ['Naloxone', 'Opioid antagonist; reverses overdose but may wear off first', 2], ['COWS', 'Clinical Opiate Withdrawal Scale', 2],
      ['Buprenorphine', 'Opioid treatment; start only once withdrawal has begun', 2], ['Stimulant toxicity', 'High HR, BP and temperature, chest pain, seizures, paranoia', 3],
      ['Stimulant crash', 'Fatigue and depression after stopping; suicide risk', 3], ['Motivational interviewing', 'Nonjudgmental talk that helps clients find their own reasons to change', 3]
    ],
    qs: [
      ['A client\'s last drink was 18 hours ago. Which findings does the nurse expect? Select all that apply.', ['Tremor', 'Sweating', 'Fast heart rate', 'Pinpoint pupils', 'Anxiety'], [0, 1, 2, 4], 'Early alcohol withdrawal causes autonomic signs. Pinpoint pupils suggest opioids.'],
      ['When do delirium tremens usually begin?', ['1–2 hours after the last drink', '48–96 hours after the last drink', '2 weeks after the last drink', 'Only during intoxication'], 1, 'DTs usually begin 48–96 hours after stopping alcohol.'],
      ['A malnourished client with heavy alcohol use has an IV dextrose and a thiamine order. What does the nurse do?', ['Give dextrose first', 'Give thiamine before the dextrose', 'Give them at the same time in one bag', 'Hold both'], 1, 'Thiamine first prevents Wernicke encephalopathy.'],
      ['Which statement shows a client understands disulfiram teaching?', ['"A little wine with dinner is fine."', '"I\'ll check labels and avoid alcohol-based mouthwash."', '"I can use alcohol hand gel freely."', '"Beer is okay but not liquor."'], 1, 'Any alcohol, even in mouthwash or gel, can cause a reaction.'],
      ['A client is found with an RR of 6 and pinpoint pupils. After naloxone, the client wakes up. What does the nurse do next?', ['Discharge the client', 'Keep monitoring breathing closely', 'Give a second opioid for pain', 'Stop all monitoring'], 1, 'Naloxone can wear off before the opioid; re-sedation can occur.'],
      ['Which findings point to opioid withdrawal? Select all that apply.', ['Dilated pupils', 'Yawning', 'Goosebumps', 'Pinpoint pupils', 'Runny nose'], [0, 1, 2, 4], 'Withdrawal causes dilated pupils and flu-like signs.'],
      ['Which withdrawal is most likely to be life-threatening?', ['Opioid', 'Alcohol', 'Caffeine', 'Nicotine'], 1, 'Alcohol withdrawal can cause seizures and DTs.'],
      ['Which medicine is used to treat symptoms of alcohol withdrawal?', ['Naloxone', 'Chlordiazepoxide', 'Disulfiram', 'Methadone'], 1, 'Benzodiazepines treat alcohol withdrawal.'],
      ['A client using methamphetamine has chest pain, BP 190/110 and a temperature of 39.2 °C. What is the priority?', ['Teach about drug use', 'Monitor heart rhythm and notify the provider now', 'Encourage sleep', 'Offer a snack'], 1, 'Stimulant toxicity can cause MI, dysrhythmias and hyperthermia.'],
      ['Which signs suggest Wernicke encephalopathy? Select all that apply.', ['Confusion', 'Unsteady gait', 'Nystagmus', 'High blood glucose', 'Making up stories'], [0, 1, 2], 'Confusion, ataxia and eye problems are Wernicke. Making up stories is Korsakoff.']
    ]
  },
  7: {
    big: 'how personality disorders show up on the unit and why consistent limits from the whole team matter most.',
    secs: [
      { name: 'The 3 clusters', plain: 'Personality disorders are long-lasting patterns of thinking and behaving that cause problems with others. They are grouped into 3 clusters.',
        why: 'NCLEX gives a behavior and asks which disorder or cluster it fits, then which nursing approach works.',
        bullets: [
          'Patterns are **long-standing**, start by early adulthood and show up in **many settings**.',
          'Clients often **don\'t see** their behavior as the problem.',
          'The key nursing tools are **consistency**, **clear limits** and **self-awareness**.'
        ],
        table: { label: 'Personality disorder clusters', head: ['Cluster', 'Disorders', 'Nursing approach'], rows: [
          ['**A: odd or eccentric**', 'Paranoid, schizoid, schizotypal', 'Be **straightforward** and honest; respect space; explain before acting'],
          ['**B: dramatic or emotional**', 'Borderline, antisocial, histrionic, narcissistic', '**Firm, consistent limits**; safety; team plan'],
          ['**C: anxious or fearful**', 'Avoidant, dependent, obsessive-compulsive (OCPD)', 'Support; build confidence and decision-making']
        ] },
        notes: [['hook', 'Clusters: **A = weird, B = wild, C = worried**.']] },
      { name: 'Borderline personality disorder', plain: 'Clients with borderline personality disorder have unstable moods and relationships, fear being left and may harm themselves.',
        why: 'Splitting and self-harm are common NCLEX scenarios.',
        bullets: [
          '**Fear of abandonment**, unstable relationships, impulsivity, mood swings and chronic emptiness.',
          '**Splitting**: seeing people as all good or all bad ("You\'re the only nurse who cares").',
          '**Self-harm** (cutting) and suicide attempts: assess for **suicide** every time and treat wounds calmly.',
          'Respond with the **same rules from every staff member**. Use a **team care plan** and don\'t accept special favors.',
          '**Dialectical behavior therapy (DBT)** teaches emotion control and distress tolerance.'
        ],
        notes: [['trap', 'When a client praises you and criticizes other staff, **don\'t take sides**. Redirect to the team\'s plan.'], ['tie', 'Treat self-harm wounds **matter-of-factly**. Lots of attention can reinforce the behavior.']] },
      { name: 'Antisocial and other cluster B disorders', plain: 'Clients with antisocial personality disorder break rules and use others without guilt. Clear limits with consequences work best.',
        why: 'Manipulation and limit-setting questions are common.',
        bullets: [
          '**Antisocial**: disregards others\' rights, **lack of remorse**, lying, manipulation, aggression. Diagnosed at **18 or older**, with **conduct disorder** before age 15.',
          'Set **clear limits** and state **consequences**, then follow through **every time**.',
          '**Histrionic**: attention-seeking, dramatic and seductive. **Narcissistic**: grandiose, needs admiration, lacks empathy.',
          'Stay **neutral** and professional. Don\'t argue or get drawn into power struggles.'
        ],
        notes: [['trap', 'A client who flatters you to get extra privileges is **manipulating**. Restate the rule calmly.']] },
      { name: 'Cluster A and C disorders', plain: 'Cluster A clients are suspicious or withdrawn. Cluster C clients are anxious and depend on others.',
        why: 'You need to match the approach: honest and simple for cluster A, supportive and confidence-building for cluster C.',
        bullets: [
          '**Paranoid**: distrust and suspicion. Be **honest**, explain care before doing it, and avoid unnecessary touch.',
          '**Schizoid**: prefers to be alone, little emotion. **Schizotypal**: odd beliefs and behavior.',
          '**Avoidant**: fears rejection. **Dependent**: can\'t make decisions alone.',
          '**OCPD** is about **perfectionism and control**. The client sees it as right (**ego-syntonic**). In **OCD**, the client is distressed by the thoughts (**ego-dystonic**).'
        ],
        notes: [['hook', '**OCPD = "my way is right." OCD = "I hate these thoughts."**']] }
    ],
    top: ['Clusters: A odd, B dramatic, C anxious', 'Whole team uses the same limits and plan', 'Borderline: splitting, fear of abandonment, self-harm; assess suicide', 'Antisocial: no remorse; clear limits with consequences', 'Paranoid: be honest and explain before acting'],
    cards: [
      ['Cluster A', 'Odd or eccentric: paranoid, schizoid, schizotypal', 0], ['Cluster B', 'Dramatic: borderline, antisocial, histrionic, narcissistic', 0],
      ['Cluster C', 'Anxious: avoidant, dependent, OCPD', 0], ['Splitting', 'Seeing people as all good or all bad', 1],
      ['DBT', 'Dialectical behavior therapy; teaches emotion control', 1], ['Fear of abandonment', 'Core feature of borderline personality disorder', 1],
      ['Antisocial', 'Disregards rights of others; no remorse', 2], ['Limit setting', 'State the rule and the consequence, then follow through', 2],
      ['Narcissistic', 'Grandiose, needs admiration, lacks empathy', 2], ['Paranoid', 'Distrust and suspicion of others', 3],
      ['Ego-syntonic', 'The client sees the trait as acceptable (OCPD)', 3], ['Dependent', 'Can\'t make decisions without others', 3]
    ],
    qs: [
      ['A client with borderline personality disorder says, "You\'re the only nurse here who understands me." What does the nurse do?', ['Agree and spend extra time with the client', 'Thank the client and restate that all staff follow the same plan', 'Tell other staff to avoid the client', 'Report the other nurses'], 1, 'Splitting is handled with a consistent team approach.'],
      ['Which behavior fits antisocial personality disorder?', ['Fear of rejection', 'Lack of remorse after hurting others', 'Need for others to make decisions', 'Perfectionism'], 1, 'Antisocial clients disregard others and lack guilt.'],
      ['A client with borderline personality disorder has new superficial cuts on the arm. What does the nurse do first?', ['Ignore the cuts', 'Treat the wounds calmly and assess for suicidal thoughts', 'Scold the client', 'Place the client in seclusion'], 1, 'Treat wounds matter-of-factly and always assess suicide risk.'],
      ['Which approach is best for a client with paranoid personality disorder?', ['Joke to build rapport', 'Explain procedures honestly before doing them', 'Touch the client to show caring', 'Keep plans secret'], 1, 'Honesty and explanation reduce suspicion.'],
      ['Which disorders are in cluster B? Select all that apply.', ['Borderline', 'Antisocial', 'Avoidant', 'Narcissistic', 'Histrionic'], [0, 1, 3, 4], 'Avoidant is cluster C.'],
      ['A client with antisocial personality disorder demands extra phone time. What is the best response?', ['"Okay, just this once."', '"Phone time is 30 minutes. If you go over, you lose evening phone time."', '"Why do you always break rules?"', '"Ask another nurse."'], 1, 'State the limit and the consequence clearly.'],
      ['Which statement describes obsessive-compulsive personality disorder?', ['The client hates the intrusive thoughts', 'The client believes their strict, perfect way is right', 'The client hears voices', 'The client has panic attacks'], 1, 'OCPD traits feel acceptable to the client (ego-syntonic).'],
      ['Which therapy is used for borderline personality disorder?', ['ECT', 'Dialectical behavior therapy', 'Lithium alone', 'Exposure therapy only'], 1, 'DBT teaches emotion regulation and distress tolerance.'],
      ['Which client behavior suggests dependent personality disorder?', ['Asks staff to choose their clothes every day', 'Avoids all social contact because of indifference', 'Lies to get medicines', 'Believes staff are plotting against them'], 0, 'Dependent clients rely on others for decisions.'],
      ['Which actions help manage manipulation on the unit? Select all that apply.', ['A consistent team care plan', 'Clear limits with consequences', 'Special favors to keep the client calm', 'Following through every time', 'Staying neutral and professional'], [0, 1, 3, 4], 'Special favors reinforce manipulation.']
    ]
  },
  8: {
    big: 'how anorexia and bulimia affect the body, how to care for clients during meals, and how to prevent refeeding syndrome.',
    secs: [
      { name: 'Anorexia vs bulimia', plain: 'Anorexia is restriction with very low weight. Bulimia is binging and purging, usually at a normal weight.',
        why: 'NCLEX gives physical findings and asks which disorder they fit or which finding is most dangerous.',
        bullets: [
          '**Anorexia nervosa**: restricts food, **intense fear of gaining weight**, **distorted body image**, very low weight.',
          '**Bulimia nervosa**: **binge eating** followed by **purging** (vomiting, laxatives, diuretics) or overexercising. Weight is often **normal**.',
          '**Binge eating disorder**: binges without purging; weight is often high.',
          'Both anorexia and bulimia can cause **dangerous electrolyte problems** and **dysrhythmias**.'
        ],
        table: { label: 'Anorexia vs bulimia', head: ['Feature', 'Anorexia', 'Bulimia'], rows: [
          ['Weight', '**Very low**', 'Usually **normal** or slightly high'],
          ['Key behavior', 'Restricting; overexercising', 'Binging then **purging**'],
          ['Body signs', '**Bradycardia**, low BP, low temperature, **lanugo**, amenorrhea, bone loss', '**Russell\'s sign** (knuckle calluses), **tooth erosion**, swollen parotid glands'],
          ['Labs', 'Low potassium, anemia, low blood glucose', '**Low potassium**, **metabolic alkalosis** from vomiting'],
          ['Biggest danger', 'Dysrhythmias, starvation, **refeeding syndrome**', '**Hypokalemia** and dysrhythmias; esophageal tears']
        ] },
        notes: [['trap', 'A client with bulimia may **look healthy**. Normal weight doesn\'t mean normal potassium.']] },
      { name: 'Physical danger and hospital care', plain: 'Starvation and purging strain the heart. Very low heart rate, low blood pressure or low potassium can mean the client needs the hospital.',
        why: 'Priority questions focus on vital signs, potassium and heart rhythm before anything else.',
        bullets: [
          'Priority: **vital signs**, **heart rhythm** and **electrolytes**, especially **potassium**.',
          'Signs that may need admission: very **low heart rate**, **low BP or orthostatic changes**, low temperature, electrolyte problems, or rapid weight loss.',
          'Watch for **dehydration** and **hypoglycemia**.',
          'Medicines: **fluoxetine** is approved for bulimia. **Avoid bupropion** in eating disorders because of **seizure** risk.'
        ],
        notes: [['tie', 'Low potassium shows on the ECG as **flat T waves and U waves**. Report it right away.']] },
      { name: 'Meals and therapeutic care', plain: 'The team supervises meals and the time right after, weighs the client the same way each time, and focuses on feelings rather than food.',
        why: 'NCLEX asks how to prevent purging and how to weigh and talk with these clients.',
        bullets: [
          '**Supervise meals** with a set time limit, and watch the client for **1–2 hours after** eating. Limit bathroom use during that time.',
          'Weigh at the **same time**, on the **same scale**, in a **gown**, after the client **voids**. Some programs use **blind weights** (back to the scale).',
          'Watch for **hiding food**, water loading before weigh-ins and **excessive exercise**.',
          'Focus talks on **feelings, control and self-esteem**, not on food or weight. Don\'t bargain about eating.',
          'Use a **consistent, team-based** plan; family therapy is often part of care for teens.'
        ],
        notes: [['trap', 'Don\'t argue about **calories or weight**. Talk about feelings and follow the meal plan.']] },
      { name: 'Refeeding syndrome', plain: 'When a starved client starts eating again, electrolytes rush into cells. Blood levels of phosphorus, potassium and magnesium can drop fast.',
        why: 'Refeeding syndrome can cause heart failure and death, and it is a classic NCLEX trap.',
        bullets: [
          'Happens in the **first days** of feeding a malnourished client.',
          '**Phosphorus drops first** and most; **potassium** and **magnesium** also fall.',
          'Risks: **dysrhythmias**, **heart failure**, fluid overload, weakness, seizures.',
          'Prevent it: **start calories slowly**, increase gradually, give **thiamine**, and check **electrolytes daily** at first.',
          'Watch for **edema**, shortness of breath and changes in heart rate or rhythm.'
        ],
        notes: [['hook', 'Refeeding: **"low phos, slow go."**'], ['trap', 'Feeding a starved client **fast** is dangerous, even though they need calories.']] }
    ],
    top: ['Anorexia: very low weight, bradycardia, lanugo; bulimia: often normal weight', 'Bulimia: hypokalemia, metabolic alkalosis, Russell\'s sign, tooth erosion', 'Supervise meals and 1–2 hours after; same-scale weights in a gown', 'Refeeding syndrome: phosphorus drops; start slow and check labs daily', 'Focus on feelings, not food; avoid bupropion'],
    cards: [
      ['Anorexia nervosa', 'Restriction, fear of weight gain, distorted body image, very low weight', 0], ['Bulimia nervosa', 'Binging and purging, usually at a normal weight', 0],
      ['Lanugo', 'Fine body hair seen with starvation in anorexia', 0], ['Russell\'s sign', 'Calluses on knuckles from self-induced vomiting', 0],
      ['Metabolic alkalosis', 'Acid-base change from losing stomach acid by vomiting', 1], ['Hypokalemia on ECG', 'Flat T waves and U waves', 1],
      ['Bupropion', 'Avoid in eating disorders because of seizure risk', 1], ['Post-meal observation', 'Watch the client 1–2 hours after eating to prevent purging', 2],
      ['Blind weight', 'Weighing with the client\'s back to the scale', 2], ['Water loading', 'Drinking lots of water before weigh-ins to raise weight', 2],
      ['Refeeding syndrome', 'Dangerous drop in phosphorus, potassium and magnesium when feeding restarts', 3], ['Hypophosphatemia', 'Low phosphorus; the hallmark of refeeding syndrome', 3]
    ],
    qs: [
      ['Which finding is most concerning in a client with anorexia nervosa?', ['Lanugo on the arms', 'Heart rate of 38', 'Dry skin', 'Cold hands'], 1, 'Severe bradycardia can lead to dysrhythmias and death.'],
      ['Which findings suggest bulimia nervosa? Select all that apply.', ['Calluses on the knuckles', 'Eroded tooth enamel', 'Swollen parotid glands', 'Very low body weight', 'Low potassium'], [0, 1, 2, 4], 'Clients with bulimia are often at a normal weight.'],
      ['Which acid-base change is expected with repeated vomiting?', ['Metabolic acidosis', 'Metabolic alkalosis', 'Respiratory acidosis', 'No change'], 1, 'Losing stomach acid causes metabolic alkalosis.'],
      ['How long should the nurse observe a client with bulimia after a meal?', ['5 minutes', '1–2 hours', 'Only until the tray is removed', 'No observation is needed'], 1, 'Watching for 1–2 hours helps prevent purging.'],
      ['Which weighing method is best for a client with anorexia?', ['Any scale, any time, in street clothes', 'Same scale, same time, in a gown after voiding', 'Only when the client agrees', 'Twice daily in clothes'], 1, 'Consistent weighing prevents hidden weights and water loading.'],
      ['Feeding was started 2 days ago for a severely malnourished client. Which lab does the nurse watch most closely for refeeding syndrome?', ['Phosphorus', 'Amylase', 'Hemoglobin A1C', 'Cholesterol'], 0, 'Phosphorus drops first in refeeding syndrome.'],
      ['Which statement by the nurse is most therapeutic for a client with anorexia?', ['"You need to eat more or you\'ll get a feeding tube."', '"Let\'s talk about how you are feeling today."', '"You are too thin."', '"How many calories did you eat?"'], 1, 'Focus on feelings, not food or weight.'],
      ['Which medicine should be avoided in a client with bulimia?', ['Fluoxetine', 'Bupropion', 'Potassium chloride', 'Multivitamin'], 1, 'Bupropion raises seizure risk in eating disorders.'],
      ['A client with bulimia has a potassium of 2.8 mEq/L. Which ECG change does the nurse expect?', ['Peaked T waves', 'Flat T waves and U waves', 'Wide QRS with peaked T waves', 'No change'], 1, 'Hypokalemia flattens T waves and can cause U waves.'],
      ['Which actions help prevent refeeding syndrome? Select all that apply.', ['Start calories slowly', 'Check electrolytes daily at first', 'Give thiamine as ordered', 'Give a high-calorie meal right away', 'Watch for edema and heart rhythm changes'], [0, 1, 2, 4], 'Feeding too fast causes the electrolyte shifts.']
    ]
  }
};
