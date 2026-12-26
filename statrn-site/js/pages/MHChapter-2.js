/* MHChapter page logic, from design/MHChapter.dc.html */
DC.define('MHChapter', class Component extends DCLogic {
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
      "Mental Health": [
        { title: "Foundations of psychiatric care", chapters: [ch("Chapter 1", "Therapeutic communication", "MH Ch. 1"), ch("Chapter 2", "Safety: suicide, aggression and legal rights", "MH Ch. 2")] },
        { title: "Mood and psychotic disorders", chapters: [ch("Chapter 3", "Depression and bipolar disorder", "MH Ch. 3"), ch("Chapter 4", "Schizophrenia and antipsychotics", "MH Ch. 4")] },
        { title: "Anxiety, trauma and substance use", chapters: [ch("Chapter 5", "Anxiety, OCD and PTSD", "MH Ch. 5"), ch("Chapter 6", "Substance use and withdrawal", "MH Ch. 6")] },
        { title: "Other disorders across the lifespan", chapters: [ch("Chapter 7", "Personality disorders", "MH Ch. 7"), ch("Chapter 8", "Eating disorders", "MH Ch. 8"), ch("Chapter 9", "Delirium and dementia", "MH Ch. 9"), ch("Chapter 10", "Child and adolescent disorders", "MH Ch. 10")] },
        { title: "Crisis and medication review", chapters: [ch("Chapter 11", "Abuse, violence and crisis intervention", "MH Ch. 11"), ch("Chapter 12", "Psychiatric medications review", "MH Ch. 12")] }
      ]
    };
    const NOTES = {
      "Mental Health|Chapter 1": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%201%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%201%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A client says, \"I feel like nobody cares if I live or die.\" Which response is best?",["\"Your family visits you every day.\"","\"You feel like nobody cares about you?\"","\"Why would you think that?\"","\"Don't talk like that. Things will get better.\""],1,"Restating keeps the focus on the client's feelings and invites more talk. Next, ask directly about thoughts of suicide."],["When should the nurse first discuss the end of the nurse-client relationship?",["In the orientation phase","In the working phase","On the last day","Only if the client asks"],0,"Termination is planned from the orientation phase."],["A client says, \"The voices are telling me to hurt my roommate.\" What does the nurse do first?",["Tell the client the voices are not real","Ask more about what the voices say and keep everyone safe","Give the client a puzzle to distract them","Document the statement at the end of the shift"],1,"Command hallucinations to harm others are a safety priority."],["A client says, \"The FBI put a chip in my tooth.\" Which response is best?",["\"That must be frightening. I don't believe that is happening.\"","\"Which tooth is the chip in?\"","\"The FBI doesn't do that.\"","\"Let's call the dentist to check.\""],0,"Acknowledge the feeling and gently present reality without arguing."],["Which statements are nontherapeutic? Select all that apply.",["\"Why did you stop taking your medicine?\"","\"Tell me more about that.\"","\"If I were you, I'd leave him.\"","\"Everything will be fine.\"","\"You seem upset.\""],[0,2,3],"\"Why\" questions, advice and false reassurance block communication."],["A client yelled at by a provider goes back to the room and kicks a chair. Which defense mechanism is this?",["Projection","Displacement","Denial","Sublimation"],1,"The anger moves from the provider to a safer target."],["A client after a heart attack says, \"It was only heartburn. I'm going back to work tomorrow.\" This is:",["Rationalization","Regression","Denial","Suppression"],2,"Refusing to accept a painful fact is denial."],["A client asks the nurse to keep a plan to run away a secret. What does the nurse say?",["\"I promise I won't tell anyone.\"","\"I can't keep that secret. I need to share it with the team to keep you safe.\"","\"Why do you want to run away?\"","\"Let's talk about that later.\""],1,"Safety information must be shared with the treatment team."],["Which defense mechanism is conscious?",["Repression","Suppression","Projection","Reaction formation"],1,"Suppression is a conscious choice to set a thought aside."],["Which responses are therapeutic? Select all that apply.",["\"I'll sit with you for a while.\"","\"Go on.\"","\"That's a good decision.\"","\"What options have you thought about?\"","\"Let's talk about something else.\""],[0,1,3],"Offering self, open leads and exploring options are therapeutic. Approval and changing the subject are not."]]
      },
      "Mental Health|Chapter 2": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%202%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%202%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A client with depression says, \"It won't matter much longer.\" What is the best response?",["\"Things will get better soon.\"","\"Are you thinking about killing yourself?\"","\"Why do you feel that way?\"","\"Let's talk about your discharge plans.\""],1,"Ask directly about suicide."],["Which finding most raises concern for suicide in a depressed client?",["Crying during group","Sleeping 10 hours a night","Giving away a favorite guitar","Asking for a snack"],2,"Giving away possessions is a classic warning sign."],["A client was withdrawn for weeks and is suddenly cheerful and calm. What does the nurse do?",["Note the improvement and plan discharge","Assess for suicidal thoughts and a plan","Decrease observation","Encourage a home pass"],1,"A sudden calm can mean the client has decided on suicide."],["Which items should be removed from the room of a client on suicide precautions? Select all that apply.",["Belt","Shoelaces","Paper cup","Phone charger cord","Glass picture frame"],[0,1,3,4],"Remove anything that could be used to hang, cut or strangle."],["A client is pacing, shouting and clenching their fists. What does the nurse do first?",["Apply 4-point restraints","Speak calmly, give space and offer choices","Call security to hold the client","Give an IM sedative"],1,"De-escalation is the least restrictive first step."],["Which order for restraints is not acceptable?",["Restraints for 4 hours for an adult","Restraints PRN for agitation","Face-to-face evaluation within 1 hour","Release when the client is safe"],1,"Restraint orders are never PRN."],["How long can a restraint order last for a 15-year-old?",["1 hour","2 hours","4 hours","24 hours"],1,"Ages 9–17: up to 2 hours per order."],["Which client meets criteria for involuntary admission?",["A client who refuses an antidepressant","A client with schizophrenia who has not eaten for days and can't find shelter","A client who wants to leave against advice and is calm","A client with anxiety who misses work"],1,"Being unable to meet basic needs is \"gravely disabled.\""],["A client says, \"I'm going to kill my ex-wife when I get out.\" What must happen?",["Keep it confidential","Report it so the team can warn the person","Ignore it unless repeated","Discharge the client"],1,"A believable threat to a specific person creates a duty to warn."],["Which rights does a client on involuntary admission keep? Select all that apply.",["Communicate with a lawyer","Refuse medicine except in an emergency","Privacy and confidentiality","Leave whenever they want","Least restrictive setting"],[0,1,2,4],"They keep their rights but can't leave freely while held."]]
      },
      "Mental Health|Chapter 3": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%203%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%203%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A client started sertraline 1 week ago and says, \"It's not working.\" What is the best response?",["\"Let's ask for a higher dose.\"","\"It can take 4–6 weeks to feel the full effect.\"","\"You may need a different drug.\"","\"Stop taking it if it doesn't help.\""],1,"SSRIs take weeks to reach full effect."],["A client on an MAOI should avoid which foods? Select all that apply.",["Aged cheddar","Salami","Fresh chicken","Soy sauce","Tap beer"],[0,1,3,4],"Aged, cured and fermented foods are high in tyramine."],["A client on an SSRI and tramadol has a temperature of 39.4 °C, tremor, sweating and agitation. What does the nurse suspect?",["Neuroleptic malignant syndrome","Serotonin syndrome","Lithium toxicity","Hypertensive crisis"],1,"Two serotonergic drugs plus fever, sweating and neuromuscular signs suggest serotonin syndrome."],["A client's lithium level is 1.9 mEq/L. Which finding does the nurse expect?",["Fine hand tremor only","Vomiting, diarrhea and coarse tremor","High blood pressure","Increased energy"],1,"Levels above 1.5 cause GI symptoms and a coarse tremor."],["Which teaching is correct for a client on lithium?",["Use a low-salt diet","Keep sodium and fluid intake steady","Take ibuprofen for headaches","Stop drinking water when thirsty"],1,"Low sodium or fluid raises lithium levels."],["A client in acute mania has not eaten in 2 days. Which meal is best?",["A plated dinner at the table","A turkey sandwich and a banana to carry","Soup and salad","A buffet in the dining room"],1,"High-calorie finger foods can be eaten while moving."],["Which activity is best for a client in acute mania?",["Group volleyball","Walking with a staff member","A card game tournament","A crowded art class"],1,"Solo, physical, low-stimulation activity is best."],["Which antidepressant is most dangerous in overdose?",["Sertraline","Amitriptyline","Escitalopram","Bupropion"],1,"Tricyclic overdose can cause fatal dysrhythmias."],["Which findings suggest depression? Select all that apply.",["Loss of interest in hobbies","Sleeping much more or less than usual","Feeling worthless","Pressured speech","Trouble concentrating"],[0,1,2,4],"Pressured speech is a sign of mania."],["After ECT, the client asks why they can't remember breakfast. What does the nurse say?",["\"That means the ECT failed.\"","\"Short-term memory loss is common and usually improves.\"","\"You may have had a stroke.\"","\"That memory will never return.\""],1,"Temporary confusion and short-term memory loss are expected after ECT."]]
      },
      "Mental Health|Chapter 4": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%204%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%204%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which symptoms are negative symptoms of schizophrenia? Select all that apply.",["Flat affect","Auditory hallucinations","Avolition","Alogia","Paranoid delusions"],[0,2,3],"Negative symptoms are things missing from normal function."],["A client started haloperidol yesterday and now has neck spasms and eyes rolled upward. What does the nurse do first?",["Document the finding","Give IM benztropine or diphenhydramine as ordered and watch the airway","Reassure the client it will pass","Give another haloperidol dose"],1,"Acute dystonia can affect the airway and needs prompt treatment."],["A client on an antipsychotic has a temperature of 40 °C, rigid muscles and a BP that keeps changing. What is the priority?",["Give acetaminophen and recheck in 4 hours","Stop the antipsychotic and notify the provider","Give a PRN antipsychotic","Encourage walking"],1,"These are signs of NMS, an emergency."],["A client on long-term chlorpromazine has lip smacking and tongue thrusting. The nurse recognizes:",["Akathisia","Acute dystonia","Tardive dyskinesia","Pseudoparkinsonism"],2,"TD appears after long-term use and may be permanent."],["A client on clozapine reports a sore throat and fever. What does the nurse do?",["Offer throat lozenges","Hold the dose, report it and check the ANC","Encourage fluids and rest only","Give the dose with food"],1,"These can be signs of agranulocytosis."],["Which should be monitored for a client on olanzapine? Select all that apply.",["Fasting glucose","Lipid panel","Weight and waist size","Serum lithium","Hemoglobin A1C"],[0,1,2,4],"Atypicals raise the risk of metabolic syndrome."],["A client on haloperidol paces and says, \"I can't sit still.\" What is this?",["Anxiety; give a PRN antipsychotic","Akathisia","Mania","Tardive dyskinesia"],1,"Akathisia is inner restlessness from the antipsychotic."],["A client with paranoid schizophrenia refuses meals, saying the food is poisoned. Which action is best?",["Tell the client the food is safe","Offer sealed, packaged foods","Insert a feeding tube","Skip meals until the belief passes"],1,"Sealed foods respect the fear while meeting nutrition needs."],["Which teaching helps a client on an antipsychotic avoid falls?",["Stand up quickly to get blood flowing","Get up slowly from lying or sitting","Limit fluids to prevent dizziness","Take the drug at noon"],1,"Orthostatic hypotension is common; rise slowly."],["Which statement shows the client understands their antipsychotic?",["\"I'll stop it once the voices are gone.\"","\"I'll tell my nurse about side effects instead of stopping it.\"","\"I can double up if I miss a dose.\"","\"I don't need follow-up labs.\""],1,"Stopping because of side effects is a common cause of relapse."]]
      },
      "Mental Health|Chapter 5": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%205%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%205%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A client in a panic attack is shaking and says, \"I'm going to die.\" What does the nurse do first?",["Teach slow breathing exercises","Stay with the client and speak in short, calm sentences","Leave the client alone to calm down","Explain the causes of panic attacks"],1,"In panic, stay with the client and use simple words. Teaching comes later."],["Which level of anxiety is best for teaching?",["Mild","Severe","Panic","All levels equally"],0,"Mild anxiety sharpens attention and learning."],["A client with OCD washes their hands for an hour before breakfast. What does the nurse do at first?",["Lock the bathroom","Allow time for the ritual and wake the client earlier","Tell the client the ritual is pointless","Skip breakfast that day"],1,"Early in care, allow rituals and plan around them; limit them gradually later."],["Which teaching is correct for a client starting buspirone?",["Take it when you feel a panic attack","It may take 2–4 weeks to feel the full effect","It is very sedating","Stop it suddenly if you feel better"],1,"Buspirone has a delayed onset and is not used PRN."],["A client has taken alprazolam daily for a year and wants to stop. What does the nurse teach?",["Stop it today","Taper the dose slowly with the provider","Switch to alcohol at night","Double the dose before stopping"],1,"Stopping benzodiazepines suddenly can cause seizures."],["A client becomes restless and anxious after surgery. What does the nurse check first?",["Oxygen saturation","Pain history","Family support","Diet order"],0,"New anxiety and restlessness can be early hypoxia."],["Which findings fit PTSD? Select all that apply.",["Nightmares about the event","Avoiding places that are reminders","Being easily startled","Symptoms lasting 3 days only","Feeling detached from others"],[0,1,2,4],"PTSD lasts more than 1 month; 3 days to 1 month is acute stress disorder."],["A veteran has a flashback on the unit. Which action is best?",["Restrain the client","Say the client's name, the date and where they are","Ask for details of the trauma","Leave the room"],1,"Grounding brings the client back to the present."],["Which medicine may be ordered for PTSD-related nightmares?",["Prazosin","Haloperidol","Lithium","Flumazenil"],0,"Prazosin can reduce trauma nightmares."],["Which actions are appropriate for a client with severe anxiety? Select all that apply.",["Reduce noise and light","Use short, simple directions","Give a long explanation of the treatment plan","Stay with the client","Offer a PRN medicine as ordered"],[0,1,3,4],"Long explanations can't be processed in severe anxiety."]]
      },
      "Mental Health|Chapter 6": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%206%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%206%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A client's last drink was 18 hours ago. Which findings does the nurse expect? Select all that apply.",["Tremor","Sweating","Fast heart rate","Pinpoint pupils","Anxiety"],[0,1,2,4],"Early alcohol withdrawal causes autonomic signs. Pinpoint pupils suggest opioids."],["When do delirium tremens usually begin?",["1–2 hours after the last drink","48–96 hours after the last drink","2 weeks after the last drink","Only during intoxication"],1,"DTs usually begin 48–96 hours after stopping alcohol."],["A malnourished client with heavy alcohol use has an IV dextrose and a thiamine order. What does the nurse do?",["Give dextrose first","Give thiamine before the dextrose","Give them at the same time in one bag","Hold both"],1,"Thiamine first prevents Wernicke encephalopathy."],["Which statement shows a client understands disulfiram teaching?",["\"A little wine with dinner is fine.\"","\"I'll check labels and avoid alcohol-based mouthwash.\"","\"I can use alcohol hand gel freely.\"","\"Beer is okay but not liquor.\""],1,"Any alcohol, even in mouthwash or gel, can cause a reaction."],["A client is found with an RR of 6 and pinpoint pupils. After naloxone, the client wakes up. What does the nurse do next?",["Discharge the client","Keep monitoring breathing closely","Give a second opioid for pain","Stop all monitoring"],1,"Naloxone can wear off before the opioid; re-sedation can occur."],["Which findings point to opioid withdrawal? Select all that apply.",["Dilated pupils","Yawning","Goosebumps","Pinpoint pupils","Runny nose"],[0,1,2,4],"Withdrawal causes dilated pupils and flu-like signs."],["Which withdrawal is most likely to be life-threatening?",["Opioid","Alcohol","Caffeine","Nicotine"],1,"Alcohol withdrawal can cause seizures and DTs."],["Which medicine is used to treat symptoms of alcohol withdrawal?",["Naloxone","Chlordiazepoxide","Disulfiram","Methadone"],1,"Benzodiazepines treat alcohol withdrawal."],["A client using methamphetamine has chest pain, BP 190/110 and a temperature of 39.2 °C. What is the priority?",["Teach about drug use","Monitor heart rhythm and notify the provider now","Encourage sleep","Offer a snack"],1,"Stimulant toxicity can cause MI, dysrhythmias and hyperthermia."],["Which signs suggest Wernicke encephalopathy? Select all that apply.",["Confusion","Unsteady gait","Nystagmus","High blood glucose","Making up stories"],[0,1,2],"Confusion, ataxia and eye problems are Wernicke. Making up stories is Korsakoff."]]
      },
      "Mental Health|Chapter 7": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%207%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%207%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A client with borderline personality disorder says, \"You're the only nurse here who understands me.\" What does the nurse do?",["Agree and spend extra time with the client","Thank the client and restate that all staff follow the same plan","Tell other staff to avoid the client","Report the other nurses"],1,"Splitting is handled with a consistent team approach."],["Which behavior fits antisocial personality disorder?",["Fear of rejection","Lack of remorse after hurting others","Need for others to make decisions","Perfectionism"],1,"Antisocial clients disregard others and lack guilt."],["A client with borderline personality disorder has new superficial cuts on the arm. What does the nurse do first?",["Ignore the cuts","Treat the wounds calmly and assess for suicidal thoughts","Scold the client","Place the client in seclusion"],1,"Treat wounds matter-of-factly and always assess suicide risk."],["Which approach is best for a client with paranoid personality disorder?",["Joke to build rapport","Explain procedures honestly before doing them","Touch the client to show caring","Keep plans secret"],1,"Honesty and explanation reduce suspicion."],["Which disorders are in cluster B? Select all that apply.",["Borderline","Antisocial","Avoidant","Narcissistic","Histrionic"],[0,1,3,4],"Avoidant is cluster C."],["A client with antisocial personality disorder demands extra phone time. What is the best response?",["\"Okay, just this once.\"","\"Phone time is 30 minutes. If you go over, you lose evening phone time.\"","\"Why do you always break rules?\"","\"Ask another nurse.\""],1,"State the limit and the consequence clearly."],["Which statement describes obsessive-compulsive personality disorder?",["The client hates the intrusive thoughts","The client believes their strict, perfect way is right","The client hears voices","The client has panic attacks"],1,"OCPD traits feel acceptable to the client (ego-syntonic)."],["Which therapy is used for borderline personality disorder?",["ECT","Dialectical behavior therapy","Lithium alone","Exposure therapy only"],1,"DBT teaches emotion regulation and distress tolerance."],["Which client behavior suggests dependent personality disorder?",["Asks staff to choose their clothes every day","Avoids all social contact because of indifference","Lies to get medicines","Believes staff are plotting against them"],0,"Dependent clients rely on others for decisions."],["Which actions help manage manipulation on the unit? Select all that apply.",["A consistent team care plan","Clear limits with consequences","Special favors to keep the client calm","Following through every time","Staying neutral and professional"],[0,1,3,4],"Special favors reinforce manipulation."]]
      },
      "Mental Health|Chapter 8": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%208%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%208%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which finding is most concerning in a client with anorexia nervosa?",["Lanugo on the arms","Heart rate of 38","Dry skin","Cold hands"],1,"Severe bradycardia can lead to dysrhythmias and death."],["Which findings suggest bulimia nervosa? Select all that apply.",["Calluses on the knuckles","Eroded tooth enamel","Swollen parotid glands","Very low body weight","Low potassium"],[0,1,2,4],"Clients with bulimia are often at a normal weight."],["Which acid-base change is expected with repeated vomiting?",["Metabolic acidosis","Metabolic alkalosis","Respiratory acidosis","No change"],1,"Losing stomach acid causes metabolic alkalosis."],["How long should the nurse observe a client with bulimia after a meal?",["5 minutes","1–2 hours","Only until the tray is removed","No observation is needed"],1,"Watching for 1–2 hours helps prevent purging."],["Which weighing method is best for a client with anorexia?",["Any scale, any time, in street clothes","Same scale, same time, in a gown after voiding","Only when the client agrees","Twice daily in clothes"],1,"Consistent weighing prevents hidden weights and water loading."],["Feeding was started 2 days ago for a severely malnourished client. Which lab does the nurse watch most closely for refeeding syndrome?",["Phosphorus","Amylase","Hemoglobin A1C","Cholesterol"],0,"Phosphorus drops first in refeeding syndrome."],["Which statement by the nurse is most therapeutic for a client with anorexia?",["\"You need to eat more or you'll get a feeding tube.\"","\"Let's talk about how you are feeling today.\"","\"You are too thin.\"","\"How many calories did you eat?\""],1,"Focus on feelings, not food or weight."],["Which medicine should be avoided in a client with bulimia?",["Fluoxetine","Bupropion","Potassium chloride","Multivitamin"],1,"Bupropion raises seizure risk in eating disorders."],["A client with bulimia has a potassium of 2.8 mEq/L. Which ECG change does the nurse expect?",["Peaked T waves","Flat T waves and U waves","Wide QRS with peaked T waves","No change"],1,"Hypokalemia flattens T waves and can cause U waves."],["Which actions help prevent refeeding syndrome? Select all that apply.",["Start calories slowly","Check electrolytes daily at first","Give thiamine as ordered","Give a high-calorie meal right away","Watch for edema and heart rhythm changes"],[0,1,2,4],"Feeding too fast causes the electrolyte shifts."]]
      },
      "Mental Health|Chapter 9": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%209%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%209%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["An 82-year-old client was alert yesterday and today is confused and picking at the air. Which action comes first?",["Tell the family it is normal aging","Check vital signs, SpO₂ and a urine sample as ordered","Apply wrist restraints","Give a PRN sedative"],1,"Sudden confusion is delirium until proven otherwise; look for the cause."],["Which finding best separates delirium from dementia?",["Memory loss","Sudden onset with changing level of attention","Older age","Trouble finding words"],1,"Delirium starts fast and fluctuates."],["A client taking donepezil has a pulse of 48. What does the nurse do?",["Give the dose and recheck later","Hold the dose and notify the provider","Give it with food","Give an extra dose"],1,"Cholinesterase inhibitors can cause bradycardia."],["A client with late Alzheimer disease asks for their mother, who died years ago. Which response is best?",["\"Your mother died a long time ago.\"","\"Tell me about your mother.\"","\"You are confused.\"","\"Let's look at the calendar.\""],1,"Validate the feeling and redirect; don't correct in late dementia."],["Which order should the nurse question for an 80-year-old client with delirium?",["Diphenhydramine 50 mg at bedtime for sleep","Acetaminophen for pain","Encourage fluids","Glasses at the bedside"],0,"Anticholinergics worsen confusion in older adults."],["A client with dementia becomes agitated every evening. Which action helps most?",["Keep the room dark and quiet all day","Keep lights on in the late afternoon and plan a calm routine","Give coffee with dinner","Move the client to a new room"],1,"Light and routine reduce sundowning."],["Which actions prevent falls in a confused client? Select all that apply.",["Bed in low, locked position","Toileting schedule every 2 hours","All 4 side rails up","Call light in reach","Nonskid socks"],[0,1,3,4],"Four rails up is a restraint and raises fall risk."],["A client with dementia suddenly strikes the nurse during morning care. What should the nurse assess first?",["Whether the client needs restraints","Signs of pain","The client's visitors","Whether to cancel care"],1,"Behavior change can be unspoken pain."],["The family of a client starting donepezil asks if it will cure the disease. Which response is accurate?",["\"Yes, within 6 months.\"","\"It may slow symptoms for a while but won't cure it.\"","\"It reverses memory loss.\"","\"It prevents all wandering.\""],1,"Dementia medicines slow symptoms only."],["Which statement about delirium is correct?",["It always lasts for years","It is often reversible when the cause is treated","Attention stays normal","It never happens in clients with dementia"],1,"Treat the cause and delirium often clears."]]
      },
      "Mental Health|Chapter 10": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%2010%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%2010%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["When should a child take a once-daily stimulant for ADHD?",["At bedtime","In the morning with or after breakfast","Only on weekends","Before dinner"],1,"Morning dosing prevents insomnia; food helps appetite."],["Which finding in a child taking methylphenidate needs follow-up?",["Better focus at school","Weight loss over 3 months","Taking it at breakfast","Improved grades"],1,"Stimulants lower appetite; monitor growth."],["A child with autism is admitted. Which action helps most?",["Rotate nurses each shift","Keep the child's home routine and the same caregivers","Place in a busy room near the station","Skip explaining procedures"],1,"Routine and consistency lower distress."],["A parent asks if vaccines caused their child's autism. Which response is accurate?",["\"Yes, the MMR vaccine causes it.\"","\"Research shows vaccines do not cause autism.\"","\"Stop all vaccines.\"","\"Nobody knows.\""],1,"Vaccines do not cause autism."],["Which behavior is typical of conduct disorder rather than ODD?",["Arguing with teachers","Losing temper","Hurting animals","Refusing chores"],2,"Conduct disorder involves harm to people or animals."],["Which approach is best for a teen with conduct disorder on the unit?",["Each staff member sets their own rules","Clear, consistent limits with stated consequences","Ignore all rule breaking","Give in to avoid conflict"],1,"Consistency is key."],["A 15-year-old with depression suddenly seems calm and gives away a favorite game. What does the nurse do first?",["Praise the improvement","Ask directly about thoughts of suicide","Tell the parents later","Plan discharge"],1,"Sudden calm and giving things away are warning signs."],["A 16-year-old starts fluoxetine. Which teaching is most important for the parents?",["It works in 1 day","Watch for new or worse suicidal thoughts, mostly in the first weeks","Stop it if the teen feels better","Take it with grapefruit juice"],1,"Boxed warning for people under 25."],["Which signs suggest depression in a child? Select all that apply.",["Irritability","Falling grades","Withdrawal from friends","Steady energy and appetite","Sleep changes"],[0,1,2,4],"Children often show irritability more than sadness."],["A nurse is worried that asking a teen about suicide will give them the idea. Which statement is accurate?",["Asking increases risk","Asking directly does not plant the idea and can save lives","Only providers may ask","Wait for the teen to bring it up"],1,"Ask directly."]]
      },
      "Mental Health|Chapter 11": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%2011%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%2011%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which finding in a 4-month-old most suggests abuse?",["Diaper rash","Spiral fracture of the femur","Mongolian spots","Cradle cap"],1,"A 4-month-old can't walk; spiral fractures suggest twisting force."],["A nurse suspects a child is being abused but has no proof. What should the nurse do?",["Wait for proof","Report the suspicion as required by law","Confront the parents","Tell only the charge nurse and do nothing else"],1,"Nurses report suspicion; proof is not needed."],["Which bruise pattern in a toddler is most concerning?",["Shins","Knees","Buttocks and ears","Elbows"],2,"Protected areas are red flags."],["A client comes in with injuries and their partner stays in the room. What does the nurse do first?",["Ask about abuse in front of the partner","Find a reason to interview the client alone","Call police right away","Discharge the client"],1,"Interview privately."],["A client in an abusive relationship says, \"He bought me flowers and said he's sorry.\" Which phase is this?",["Tension building","Battering","Honeymoon","Recovery"],2,"The honeymoon phase follows the violence."],["A client was sexually assaulted 2 hours ago. Which instruction preserves evidence?",["\"Please shower before the exam.\"","\"Don't change clothes, drink or brush your teeth before the exam if you can.\"","\"Put your clothes in a plastic bag.\"","\"Wash your hands well.\""],1,"Avoid actions that destroy evidence."],["How should the nurse store clothing from a sexual assault client?",["One plastic bag for all items","Each item in a separate paper bag","Return it to the client","Wash it first"],1,"Paper bags, separately, with chain of custody."],["A client in crisis after losing their home says, \"I can't handle this.\" What does the nurse do first?",["Explore childhood experiences","Assess for thoughts of suicide","Give advice on budgeting","Schedule therapy in 3 months"],1,"Safety first."],["Which statement about crisis is correct?",["It lasts for years","It usually resolves within 4–6 weeks","It only happens with mental illness","The nurse should avoid being directive"],1,"Crises are time-limited."],["Which signs suggest elder abuse? Select all that apply.",["Unexplained bruises","Missing money","Caregiver won't let the client talk alone","Clean, well-fed client","Poor hygiene"],[0,1,2,4],"Physical, financial and neglect signs."]]
      },
      "Mental Health|Chapter 12": {
        notebook: true,
        pdf: '../../files/mental-health/notes/STAT-RN%20Mental%20Health%20Chapter%2012%20Notes.pdf',
        sprite: '',
        pptx: '../../files/mental-health/slides/STAT-RN%20Mental%20Health%20Chapter%2012%20Slides.pptx',
        slides: [],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A client on lithium has a level of 1.9 mEq/L and is vomiting. What does the nurse do first?",["Give the next dose","Hold lithium and notify the provider","Give an antiemetic and recheck tomorrow","Restrict fluids"],1,"1.9 is toxic; hold and report."],["Which teaching is correct for a client on lithium?",["Cut salt out of your diet","Drink 2–3 L of fluid a day and keep normal salt intake","Take ibuprofen for headaches","Stop it if you have diarrhea, then restart double"],1,"Low salt and fluid loss raise lithium."],["Which food should a client on phenelzine avoid?",["Fresh chicken","Aged cheddar cheese","Rice","Apples"],1,"Aged cheese is high in tyramine."],["A client on an MAOI reports a sudden severe headache and stiff neck. What does the nurse check first?",["Blood glucose","Blood pressure","Temperature","Pupil size"],1,"These are signs of hypertensive crisis."],["A client on sertraline starts tramadol and becomes agitated, sweaty and has clonus. What does the nurse suspect?",["NMS","Serotonin syndrome","Tardive dyskinesia","Lithium toxicity"],1,"Two serotonin drugs, fast onset, clonus."],["A client on haloperidol has a temperature of 104°F (40°C) and rigid muscles. Which lab does the nurse expect to be high?",["Potassium","Creatine kinase (CK)","Platelets","Sodium"],1,"NMS causes muscle breakdown and high CK."],["A client on clozapine reports a sore throat and fever. What does the nurse do?",["Give throat lozenges","Notify the provider and get a CBC with ANC","Tell them it is a cold","Double the dose"],1,"Possible agranulocytosis."],["Which monitoring is needed for a client on olanzapine? Select all that apply.",["Weight","Fasting glucose","Lipids","Waist size","Hearing test"],[0,1,2,3],"Second-generation antipsychotics cause metabolic syndrome."],["A client is switching from an MAOI to an SSRI. What is the safe plan?",["Start the SSRI the same day","Wait about 2 weeks after stopping the MAOI","Take both for a month","No wait is needed"],1,"A washout prevents serotonin syndrome."],["A client on lamotrigine develops a new rash. What does the nurse do?",["Apply lotion and continue","Hold the drug and notify the provider","Give the dose with food","Ignore it"],1,"Rash may be Stevens-Johnson syndrome."]]
      }
    };
    const courses = Object.keys(CHAPTERS);
    let sCourse = null, sNum = null;
    try { sCourse = window.localStorage.getItem('statrn-course'); sNum = window.localStorage.getItem('statrn-chapter'); } catch (e) {}
    const course = "Mental Health";
    const flat = [];
    CHAPTERS[course].forEach((p) => p.chapters.forEach((x) => flat.push({ num: x.num, title: x.title, id: x.id, part: p.title.split(' · ').pop() })));
    let idx = st.idx;
    if (idx === undefined) { idx = flat.findIndex((x) => x.num === sNum); if (idx < 0) idx = 0; }
    const cur = flat[idx];
    const key = course + '|' + cur.num;
    const KEY = cur.id || cur.num;
    const FNAME = "Mental Health " + cur.num;
    const note = NOTES[key];
    const abs = (u) => { if (!u) return ''; try { return new URL(u, window.location.href).href; } catch (e) { return u; } };
    const WS = {"MH Ch. 1": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%201%20Worksheet.pdf", "MH Ch. 2": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%202%20Worksheet.pdf", "MH Ch. 3": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%203%20Worksheet.pdf", "MH Ch. 4": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%204%20Worksheet.pdf", "MH Ch. 5": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%205%20Worksheet.pdf", "MH Ch. 6": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%206%20Worksheet.pdf", "MH Ch. 7": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%207%20Worksheet.pdf", "MH Ch. 8": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%208%20Worksheet.pdf", "MH Ch. 9": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%209%20Worksheet.pdf", "MH Ch. 10": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%2010%20Worksheet.pdf", "MH Ch. 11": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%2011%20Worksheet.pdf", "MH Ch. 12": "../../files/mental-health/worksheets/STAT-RN%20Mental%20Health%20Chapter%2012%20Worksheet.pdf"};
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
    const SECS = {"MH Ch. 1": ["The nurse-client relationship","Therapeutic techniques","Responding to hallucinations and delusions","Defense mechanisms","★ Top 5 review"], "MH Ch. 2": ["Suicide risk","Keeping a suicidal client safe","Aggression and restraints","Legal rights","★ Top 5 review"], "MH Ch. 3": ["Major depression","Antidepressants and ECT","Bipolar disorder and mania","Lithium and mood stabilizers","★ Top 5 review"], "MH Ch. 4": ["Positive and negative symptoms","Antipsychotics","EPS, TD and NMS","Clozapine and adherence","★ Top 5 review"], "MH Ch. 5": ["Levels of anxiety","Anxiety disorders and anti-anxiety medicines","Obsessive-compulsive disorder","PTSD and trauma","★ Top 5 review"], "MH Ch. 6": ["Alcohol withdrawal","Thiamine, Wernicke and recovery medicines","Opioids","Stimulants and nursing approach","★ Top 5 review"], "MH Ch. 7": ["The 3 clusters","Borderline personality disorder","Antisocial and other cluster B disorders","Cluster A and C disorders","★ Top 5 review"], "MH Ch. 8": ["Anorexia vs bulimia","Physical danger and hospital care","Meals and therapeutic care","Refeeding syndrome","★ Top 5 review"], "MH Ch. 9": ["Delirium vs dementia","Alzheimer disease and its medicines","Communicating with confused clients","Safety and behavior","★ Top 5 review"], "MH Ch. 10": ["ADHD","Autism spectrum disorder","Oppositional defiant and conduct disorders","Depression and suicide in young people","★ Top 5 review"], "MH Ch. 11": ["Recognizing abuse","Reporting and intimate partner violence","Sexual assault care","Crisis intervention","★ Top 5 review"], "MH Ch. 12": ["Medication classes at a glance","Lithium and other mood stabilizers","Serotonin syndrome vs NMS","MAOIs, clozapine and medication safety","★ Top 5 review"]};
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
    const FLASH = {"MH Ch. 1": [["Orientation phase","First phase: build trust, set the rules and the end date",0],["Termination phase","Final phase: review progress and say goodbye; regression is common",0],["Countertransference","The nurse reacts to the client based on the nurse's own past",0],["Reflecting","Returning the feeling to the client: \"You sound angry.\"",1],["False reassurance","\"Don't worry, everything will be fine.\" Dismisses the feeling",1],["Presenting reality","\"I don't see anyone else in the room.\"",1],["Hallucination","A false sensory experience, like hearing voices",2],["Delusion","A fixed false belief that does not change with facts",2],["Command hallucination","Voices telling the client to do something, possibly harmful",2],["Projection","Putting one's own feelings on someone else",3],["Displacement","Moving a feeling to a safer target",3],["Sublimation","Putting an unacceptable feeling into an acceptable activity",3]], "MH Ch. 2": [["Direct suicide question","\"Are you thinking about killing yourself?\" Asking does not cause suicide",0],["Sudden calm","A brighter mood after deep depression; can mean a suicide plan is set",0],["Lethal means","Firearms, pills or other ways to complete suicide; access raises risk",0],["1:1 observation","Staff stays with the client at all times, even in the bathroom",1],["Safety plan","Written plan with warning signs, coping steps, contacts and the 988 crisis line",1],["988","U.S. Suicide and Crisis Lifeline: call or text",1],["De-escalation","Calm voice, space, choices and a clear exit before any restraint",2],["Restraint order","From a provider; never PRN; face-to-face exam within 1 hour",2],["Restraint time limit","4 hours for adults, 2 hours for ages 9–17, 1 hour under age 9",2],["Involuntary admission","Danger to self, danger to others or gravely disabled",3],["Duty to warn","Must warn a specific person who has been seriously threatened",3],["Right to refuse","Clients may refuse treatment except in an emergency",3]], "MH Ch. 3": [["Anhedonia","Loss of interest or pleasure in things once enjoyed",0],["SIG E CAPS","Sleep, Interest, Guilt, Energy, Concentration, Appetite, Psychomotor, Suicide",0],["SSRI onset","Full effect in about 4–6 weeks",1],["Serotonin syndrome","Agitation, fever, sweating, tachycardia, clonus; stop the drug",1],["Tyramine","In aged cheese and cured meats; causes hypertensive crisis with MAOIs",1],["Tricyclic overdose","Can cause fatal heart rhythm problems; give small supplies",1],["Mania","High or irritable mood, little sleep, racing thoughts, pressured speech",2],["Finger foods","High-calorie foods a client in mania can eat while moving",2],["Lithium range","0.6–1.2 mEq/L",3],["Lithium toxicity","Above 1.5: vomiting, diarrhea, coarse tremor; severe: confusion, seizures",3],["Lithium and sodium","Low sodium or dehydration raises the lithium level",3],["Lamotrigine","Mood stabilizer; watch for serious rash (Stevens-Johnson syndrome)",3]], "MH Ch. 4": [["Positive symptoms","Added experiences: hallucinations, delusions, disorganized speech",0],["Negative symptoms","Missing things: flat affect, alogia, avolition, withdrawal",0],["Alogia","Very little speech",0],["Avolition","Lack of motivation to start tasks",0],["Metabolic syndrome","Weight gain, high glucose and high lipids from atypical antipsychotics",1],["Haloperidol","First-generation antipsychotic with a high risk of EPS",1],["Acute dystonia","Sudden muscle spasms of neck, eyes or tongue; airway risk",2],["Akathisia","Restlessness and can't sit still",2],["Tardive dyskinesia","Late, often permanent lip smacking and tongue thrusting",2],["NMS","High fever, lead-pipe rigidity, unstable vitals, high CK: emergency",2],["Agranulocytosis","Dangerously low neutrophils; main risk of clozapine",3],["ANC","Absolute neutrophil count; checked often with clozapine",3]], "MH Ch. 5": [["Mild anxiety","Alert and able to learn; best time to teach",0],["Panic anxiety","Can't function; stay with the client and keep them safe",0],["Perceptual field","How much the client notices; it narrows as anxiety rises",0],["Benzodiazepine","Fast anti-anxiety drug; sedation, dependence; taper to stop",1],["Flumazenil","Antidote for benzodiazepine overdose",1],["Buspirone","Anti-anxiety drug with no sedation; takes 2–4 weeks",1],["Obsession","A repeated, unwanted thought",2],["Compulsion","A ritual done to lower anxiety",2],["Exposure and response prevention","CBT for OCD: face the fear without doing the ritual",2],["Acute stress disorder","Trauma symptoms from 3 days to 1 month after the event",3],["Grounding","Bringing a client back to the present: name, date, place, senses",3],["Prazosin","Alpha-blocker sometimes used for PTSD nightmares",3]], "MH Ch. 6": [["CIWA-Ar","Scale for scoring alcohol withdrawal and guiding benzodiazepine doses",0],["Delirium tremens","Severe alcohol withdrawal at 48–96 hours: confusion, fever, unstable vitals",0],["Chlordiazepoxide","Benzodiazepine used for alcohol withdrawal",0],["Thiamine","Vitamin B1; give before glucose to prevent Wernicke encephalopathy",1],["Wernicke encephalopathy","Confusion, ataxia and eye problems from low thiamine",1],["Disulfiram","Causes a severe reaction with any alcohol, even mouthwash",1],["Naloxone","Opioid antagonist; reverses overdose but may wear off first",2],["COWS","Clinical Opiate Withdrawal Scale",2],["Buprenorphine","Opioid treatment; start only once withdrawal has begun",2],["Stimulant toxicity","High HR, BP and temperature, chest pain, seizures, paranoia",3],["Stimulant crash","Fatigue and depression after stopping; suicide risk",3],["Motivational interviewing","Nonjudgmental talk that helps clients find their own reasons to change",3]], "MH Ch. 7": [["Cluster A","Odd or eccentric: paranoid, schizoid, schizotypal",0],["Cluster B","Dramatic: borderline, antisocial, histrionic, narcissistic",0],["Cluster C","Anxious: avoidant, dependent, OCPD",0],["Splitting","Seeing people as all good or all bad",1],["DBT","Dialectical behavior therapy; teaches emotion control",1],["Fear of abandonment","Core feature of borderline personality disorder",1],["Antisocial","Disregards rights of others; no remorse",2],["Limit setting","State the rule and the consequence, then follow through",2],["Narcissistic","Grandiose, needs admiration, lacks empathy",2],["Paranoid","Distrust and suspicion of others",3],["Ego-syntonic","The client sees the trait as acceptable (OCPD)",3],["Dependent","Can't make decisions without others",3]], "MH Ch. 8": [["Anorexia nervosa","Restriction, fear of weight gain, distorted body image, very low weight",0],["Bulimia nervosa","Binging and purging, usually at a normal weight",0],["Lanugo","Fine body hair seen with starvation in anorexia",0],["Russell's sign","Calluses on knuckles from self-induced vomiting",0],["Metabolic alkalosis","Acid-base change from losing stomach acid by vomiting",1],["Hypokalemia on ECG","Flat T waves and U waves",1],["Bupropion","Avoid in eating disorders because of seizure risk",1],["Post-meal observation","Watch the client 1–2 hours after eating to prevent purging",2],["Blind weight","Weighing with the client's back to the scale",2],["Water loading","Drinking lots of water before weigh-ins to raise weight",2],["Refeeding syndrome","Dangerous drop in phosphorus, potassium and magnesium when feeding restarts",3],["Hypophosphatemia","Low phosphorus; the hallmark of refeeding syndrome",3]], "MH Ch. 9": [["Delirium","Sudden, fluctuating confusion with poor attention; often reversible",0],["Dementia","Slow, progressive loss of memory and thinking",0],["CAM","Confusion Assessment Method: screening tool for delirium",0],["Aphasia","Trouble using or understanding language",1],["Apraxia","Can't carry out tasks even though the body works",1],["Agnosia","Can't recognize objects or people",1],["Donepezil","Cholinesterase inhibitor; GI upset and bradycardia",1],["Memantine","Dementia drug for moderate to severe Alzheimer disease",1],["Validation therapy","Respond to the feeling behind the words instead of correcting",2],["Sundowning","More confusion and agitation late in the day",2],["Least restrictive","Try the safest, least limiting option first",3],["Boxed warning","Antipsychotics raise death risk in older adults with dementia",3]], "MH Ch. 10": [["ADHD","Inattention, hyperactivity or impulsivity in 2 or more settings, before age 12",0],["Methylphenidate","Stimulant for ADHD; insomnia, poor appetite",0],["Atomoxetine","Nonstimulant ADHD drug; boxed warning for suicidal thinking",0],["Autism spectrum disorder","Social communication problems plus repeated behaviors",1],["M-CHAT","Autism screening at 18 and 24 months",1],["Sensory overload","Too much light, noise or touch; can trigger meltdowns",1],["Oppositional defiant disorder","Angry, argues and defies adults without serious violence",2],["Conduct disorder","Harms people or animals, destroys property, breaks major rules",2],["Consistent limits","The whole team uses the same rules and consequences",2],["Boxed warning (SSRIs)","Possible rise in suicidal thinking under age 25",3],["Irritability","A common sign of depression in children and teens",3],["Means restriction","Locking up medicines and firearms to prevent suicide",3]], "MH Ch. 11": [["Mandatory reporter","Must report suspected child abuse; proof not needed",1],["Spiral fracture","Twisting fracture; in a young child, suggests abuse",0],["Immersion burn","Stocking-glove burn with clear lines from being held in hot water",0],["Abusive head trauma","Shaken baby; retinal hemorrhages, seizures, vomiting",0],["Neglect","Failure to meet basic needs: food, hygiene, medical care",0],["Cycle of violence","Tension building, battering, honeymoon; repeats",1],["Safety plan","A plan to leave safely: bag, documents, place to go, hotline",1],["SANE","Sexual assault nurse examiner",2],["Chain of custody","Record of who handled evidence, to keep it valid",2],["Crisis","Short period when usual coping fails; about 4–6 weeks",3],["Maturational crisis","Crisis tied to a life stage, like adolescence or retirement",3],["Adventitious crisis","Crisis from an unexpected event such as a disaster or violence",3]], "MH Ch. 12": [["SSRI","Antidepressant class; 2–6 weeks for full effect",0],["MAOI","Antidepressant that needs a low-tyramine diet",0],["Metabolic syndrome","Weight gain, high glucose and lipids from second-generation antipsychotics",0],["Lithium range","0.6–1.2 mEq/L; toxicity risk above 1.5",1],["Lithium toxicity signs","Vomiting, diarrhea, coarse tremor, unsteady gait",1],["Valproate","Mood stabilizer; check liver function and platelets",1],["Serotonin syndrome","Fast onset; agitation, sweating, clonus, hyperreflexia",2],["NMS","Antipsychotic reaction; high fever, lead-pipe rigidity, high CK",2],["Dantrolene","Muscle relaxant used for NMS",2],["Tyramine","Food amine that causes hypertensive crisis with MAOIs",3],["Agranulocytosis","Dangerously low white cells; clozapine risk",3],["ANC","Absolute neutrophil count; monitored with clozapine",3]]};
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
    const PLAIN = {"MH Ch. 1": [["The relationship has a beginning, a middle and an end. Each phase has its own job, and the nurse keeps it professional the whole time.","Questions often ask what the nurse should do in a certain phase, or how to respond when a client tests a boundary."],["Good responses keep the client talking about their own feelings. They are open, calm and focused on the client.","On NCLEX, the right answer to a communication question is almost always the one that is therapeutic and client-centered."],["Don't argue with a false belief and don't go along with it. Gently say what is real, then focus on the feeling.","These responses are tested often, and the wrong choices sound kind but reinforce the false belief."],["Defense mechanisms are mostly unconscious ways the mind protects itself from anxiety. Each one has a pattern you can learn to spot.","NCLEX gives a short client quote and asks you to name the defense mechanism."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 2": [["Ask about suicide directly. Asking does not put the idea in someone's head, and it is the only way to judge how much danger the client is in.","Suicide risk is a top safety priority, and NCLEX tests the warning signs and the exact question to ask."],["Remove anything the client could use to hurt themselves, keep them in sight, and build a written safety plan with them.","Questions ask which action is the priority once a client says they want to die."],["Try the least restrictive option first: talking, space and choices. Restraints or seclusion are a last resort for immediate danger.","NCLEX tests the order of interventions and the rules for restraint and seclusion."],["Clients in mental health units keep their rights. They can only be held against their will if they are a danger or can't care for themselves.","Questions test admission types, client rights and when you must break confidentiality."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 3": [["Depression is more than sadness. It changes sleep, appetite, energy and thinking for at least 2 weeks.","You need to spot the signs, check for suicide risk and choose the right nursing care."],["Antidepressants take weeks to work. Each class has one dangerous effect you must know.","Medication questions focus on onset time, serotonin syndrome, MAOI diet and overdose risk."],["Bipolar disorder swings between depression and mania. In mania, clients may not sleep, eat or stay safe.","NCLEX tests how to protect a client in acute mania and meet basic needs."],["Lithium works well but the safe range is narrow. Changes in salt and water can push it into the toxic range.","Lithium levels and toxicity are some of the most tested numbers in mental health."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 4": [["Positive symptoms are things added to normal experience, like voices. Negative symptoms are things taken away, like motivation.","NCLEX asks you to sort symptoms and plan care for each type."],["First-generation drugs cause more movement side effects. Second-generation drugs cause more weight gain and high blood sugar.","You need to know which side effects go with which group and what to monitor."],["Antipsychotics can cause movement problems. Some appear in hours, some after years, and one is an emergency.","NCLEX gives you a symptom and asks which side effect it is and what to do."],["Clozapine helps when other drugs fail but can wipe out white blood cells. Watch blood counts and any sign of infection.","Clozapine monitoring and medication adherence are common NCLEX topics."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 5": [["Mild anxiety can help you learn. As anxiety rises, the client notices less and less, until they can't follow directions at all.","NCLEX asks you to match the level of anxiety to the right nursing action, especially when teaching won't work."],["Antidepressants are used long term. Benzodiazepines work fast but are for short-term use because of sedation and dependence.","Medication questions test which drug works fast, which needs weeks, and which can be dangerous to stop suddenly."],["Obsessions are unwanted thoughts. Compulsions are rituals the client does to lower the anxiety the thoughts cause.","The classic NCLEX question is what to do about a client's rituals early in care."],["PTSD happens after a trauma. The client relives it, avoids reminders, feels on edge, and has negative changes in mood and thinking.","NCLEX tests the signs, trauma-informed care and the medicines used for PTSD."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 6": [["Alcohol withdrawal starts within a day of the last drink and can progress to seizures and delirium tremens, which can kill.","Alcohol withdrawal is one of the most tested emergencies in mental health and med-surg."],["People with heavy alcohol use are often low in thiamine. Giving sugar first can trigger brain damage, so thiamine comes first.","The thiamine-before-glucose rule and disulfiram teaching are favorite NCLEX items."],["Opioid overdose slows breathing until it stops. Withdrawal looks like a bad flu with dilated pupils and goosebumps.","You must recognize overdose fast and know how withdrawal and its medicines work."],["Stimulants push the heart and body too hard. Coming down brings crashing mood and suicide risk.","NCLEX tests stimulant toxicity, benzodiazepine withdrawal and how to talk with clients about substance use."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 7": [["Personality disorders are long-lasting patterns of thinking and behaving that cause problems with others. They are grouped into 3 clusters.","NCLEX gives a behavior and asks which disorder or cluster it fits, then which nursing approach works."],["Clients with borderline personality disorder have unstable moods and relationships, fear being left and may harm themselves.","Splitting and self-harm are common NCLEX scenarios."],["Clients with antisocial personality disorder break rules and use others without guilt. Clear limits with consequences work best.","Manipulation and limit-setting questions are common."],["Cluster A clients are suspicious or withdrawn. Cluster C clients are anxious and depend on others.","You need to match the approach: honest and simple for cluster A, supportive and confidence-building for cluster C."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 8": [["Anorexia is restriction with very low weight. Bulimia is binging and purging, usually at a normal weight.","NCLEX gives physical findings and asks which disorder they fit or which finding is most dangerous."],["Starvation and purging strain the heart. Very low heart rate, low blood pressure or low potassium can mean the client needs the hospital.","Priority questions focus on vital signs, potassium and heart rhythm before anything else."],["The team supervises meals and the time right after, weighs the client the same way each time, and focuses on feelings rather than food.","NCLEX asks how to prevent purging and how to weigh and talk with these clients."],["When a starved client starts eating again, electrolytes rush into cells. Blood levels of phosphorus, potassium and magnesium can drop fast.","Refeeding syndrome can cause heart failure and death, and it is a classic NCLEX trap."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 9": [["Delirium comes on fast and can clear up when you fix the cause. Dementia comes on slowly and keeps getting worse.","NCLEX expects you to spot new confusion as delirium, an emergency with a medical cause, not \"just dementia.\""],["Alzheimer disease is the most common dementia. Medicines can slow the symptoms for a while but can't stop the disease.","Questions test the stages, what to expect, and the side effects of the dementia medicines."],["Reorient a client with delirium. With late dementia, don't argue; meet them where they are.","The \"best response\" question changes depending on whether the client has delirium or dementia."],["Confused clients fall, wander and pull out lines. Use the least restrictive step that keeps them safe.","Safety questions ask which intervention comes first and which one to avoid."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 10": [["ADHD is trouble with attention, impulse control or overactivity that shows up in more than one setting, like home and school.","Stimulant teaching is one of the most tested pediatric mental health topics."],["Autism affects social communication and includes repeated behaviors and strong need for routine.","Questions focus on keeping routines, lowering stimulation and safe communication."],["Oppositional defiant disorder is arguing and defying adults. Conduct disorder is harming people, animals or property and breaking major rules.","NCLEX tests the difference and the use of firm, consistent limits."],["Depressed children and teens are often irritable instead of sad. Suicide is a leading cause of death in teens.","You must know the warning signs and the boxed warning on antidepressants for young people."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 11": [["Abuse can be physical, sexual, emotional, financial or neglect. Look for injuries that don't match the story.","NCLEX asks you to pick the finding that suggests abuse and what to do next."],["Nurses must report suspected child abuse and, in most states, elder abuse. Rules for adult partner violence vary by state.","Questions test who must be reported, how to interview, and the cycle of violence."],["Care starts with safety and support, then evidence collection by a trained examiner if the client agrees.","NCLEX tests evidence preservation and the client's right to choose."],["A crisis is a short period when usual coping fails. The nurse takes a direct, here-and-now approach to restore safety and coping.","You need the first priority in a crisis and how long a crisis lasts."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]], "MH Ch. 12": [["Each class has one big danger you must know. Learn that first.","Pharmacology is 13–19% of the NCLEX-RN, and psychiatric drugs show up often."],["Lithium works well, but the safe level is narrow. Salt and water levels change the lithium level.","Lithium toxicity is a favorite NCLEX question."],["Both cause fever and confusion. Serotonin syndrome is fast and twitchy; NMS is slower and rigid.","This pair is a classic \"which is it\" question."],["Some psych drugs need special diets, blood tests or waiting periods to stay safe.","Diet teaching, blood monitoring and switching rules are common NCLEX questions."],["The five facts from this chapter you should know cold.","These show up again and again on exams."]]};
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
      nbM1: key === "Mental Health|Chapter 1",
      nbM2: key === "Mental Health|Chapter 2",
      nbM3: key === "Mental Health|Chapter 3",
      nbM4: key === "Mental Health|Chapter 4",
      nbM5: key === "Mental Health|Chapter 5",
      nbM6: key === "Mental Health|Chapter 6",
      nbM7: key === "Mental Health|Chapter 7",
      nbM8: key === "Mental Health|Chapter 8",
      nbM9: key === "Mental Health|Chapter 9",
      nbM10: key === "Mental Health|Chapter 10",
      nbM11: key === "Mental Health|Chapter 11",
      nbM12: key === "Mental Health|Chapter 12",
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
