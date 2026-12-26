/* OBChapter page logic, from design/OBChapter.dc.html */
DC.define('OBChapter', class Component extends DCLogic {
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
      "OB / Maternal-Newborn": [
        { title: "Pregnancy", chapters: [ch("Chapter 1", "Pregnancy basics and prenatal care", "OB Ch. 1"), ch("Chapter 2", "Fetal development and the placenta", "OB Ch. 2"), ch("Chapter 3", "Changes and discomforts of pregnancy", "OB Ch. 3")] },
        { title: "Pregnancy complications", chapters: [ch("Chapter 4", "High blood pressure and diabetes in pregnancy", "OB Ch. 4"), ch("Chapter 5", "Bleeding, Rh and infections in pregnancy", "OB Ch. 5")] },
        { title: "Labor and birth", chapters: [ch("Chapter 6", "Labor and birth", "OB Ch. 6"), ch("Chapter 7", "Fetal heart monitoring", "OB Ch. 7"), ch("Chapter 8", "Labor pain relief, induction and emergencies", "OB Ch. 8")] },
        { title: "Postpartum", chapters: [ch("Chapter 9", "Postpartum assessment and care", "OB Ch. 9"), ch("Chapter 10", "Postpartum complications", "OB Ch. 10")] },
        { title: "Newborn", chapters: [ch("Chapter 11", "Newborn assessment and care", "OB Ch. 11"), ch("Chapter 12", "High-risk newborns", "OB Ch. 12")] }
      ]
    };
    const NOTES = {
      "OB / Maternal-Newborn|Chapter 1": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%201%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%201%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%201%20Slides.pptx',
        slides: ["o1-01", "o1-02", "o1-03", "o1-04", "o1-05", "o1-06", "o1-07", "o1-08", "o1-09", "o1-10", "o1-11", "o1-12", "o1-13", "o1-14", "o1-15", "o1-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which is a positive sign of pregnancy?", ["Missed period", "Positive urine hCG", "Fetal heart tones on Doppler", "Chadwick sign"], 2, "Only the fetus can cause fetal heart tones."], ["The LMP was June 10. Using Naegele rule, what is the due date?", ["March 3", "March 17", "February 17", "April 10"], 1, "June 10 minus 3 months is March 10; plus 7 days is March 17."], ["When is the glucose challenge test usually done?", ["8–10 weeks", "16–18 weeks", "24–28 weeks", "36–37 weeks"], 2, "Screening for gestational diabetes happens at 24–28 weeks."], ["A woman is pregnant with twins. She has a 3-year-old born at 39 weeks. What is her GTPAL?", ["G2 T1 P0 A0 L1", "G3 T1 P0 A0 L1", "G2 T2 P0 A0 L2", "G3 T2 P0 A0 L3"], 0, "The twins are one current pregnancy, so G2; one term birth, one living child."], ["At 20 weeks, where should the fundus be?", ["At the symphysis pubis", "At the umbilicus", "Below the xiphoid", "Halfway between pubis and umbilicus"], 1, "At 20 weeks the fundus reaches the umbilicus."], ["When is the GBS swab collected?", ["First visit", "20 weeks", "28 weeks", "36–37 weeks"], 3, "GBS is swabbed at 36–37 weeks."], ["Which report needs the fastest follow-up?", ["Heartburn after meals", "Severe headache with blurred vision", "Leg cramps at night", "Mild ankle swelling at day's end"], 1, "These can be signs of preeclampsia with severe features."]]
      },
      "OB / Maternal-Newborn|Chapter 2": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%202%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%202%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%202%20Slides.pptx',
        slides: ["o2-01", "o2-02", "o2-03", "o2-04", "o2-05", "o2-06", "o2-07", "o2-08", "o2-09", "o2-10", "o2-11", "o2-12", "o2-13", "o2-14", "o2-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["When is the fetus most vulnerable to teratogens?", ["Weeks 3–8", "Weeks 20–24", "Weeks 28–32", "Weeks 36–40"], 0, "Organs form during the embryonic period, weeks 3–8."], ["How many vessels does a normal umbilical cord have?", ["1 artery, 2 veins", "2 arteries, 1 vein", "2 arteries, 2 veins", "1 artery, 1 vein"], 1, "Remember AVA: two arteries, one vein."], ["Which shunt lets blood bypass the fetal liver?", ["Foramen ovale", "Ductus arteriosus", "Ductus venosus", "Umbilical artery"], 2, "The ductus venosus bypasses the liver."], ["Polyhydramnios is most linked to which condition?", ["Maternal diabetes", "Fetal kidney failure", "Post-term pregnancy", "Ruptured membranes"], 0, "Maternal diabetes is a common cause of extra fluid."], ["Which placental hormone keeps the uterus from contracting?", ["hCG", "Progesterone", "Oxytocin", "Prolactin"], 1, "Progesterone keeps the uterus calm."], ["Amniotic fluid is green at rupture. What does this suggest?", ["Normal fluid", "Infection", "Meconium", "Blood"], 2, "Green fluid means meconium."], ["Why is betamethasone given before an early preterm birth?", ["To stop contractions", "To speed fetal lung maturity", "To prevent infection", "To raise blood pressure"], 1, "It helps the fetal lungs make surfactant."]]
      },
      "OB / Maternal-Newborn|Chapter 3": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%203%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%203%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%203%20Slides.pptx',
        slides: ["o3-01", "o3-02", "o3-03", "o3-04", "o3-05", "o3-06", "o3-07", "o3-08", "o3-09", "o3-10", "o3-11", "o3-12", "o3-13", "o3-14", "o3-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A pregnant woman lying on her back feels dizzy and pale. What should the nurse do first?", ["Raise her legs", "Turn her to her left side", "Give oxygen", "Check her blood sugar"], 1, "Turning left takes the uterus off the vena cava."], ["Why does hemoglobin fall slightly in pregnancy?", ["Blood loss", "Plasma rises more than red cells", "Iron is lost in urine", "The fetus destroys red cells"], 1, "This is physiologic anemia."], ["Which advice helps a leg cramp?", ["Point the toes down", "Point the toes up toward the knee", "Massage with ice", "Walk on tiptoes"], 1, "Stretching the calf by flexing the foot relieves the cramp."], ["About how many extra calories a day are needed in the third trimester?", ["0", "100", "450", "1,000"], 2, "About 450 extra calories in the third trimester."], ["Which food should a pregnant woman avoid?", ["Cooked chicken", "Unpasteurized soft cheese", "Pasteurized yogurt", "Salmon cooked through"], 1, "Unpasteurized cheese can carry listeria."], ["Which finding is not a normal change of pregnancy?", ["Linea nigra", "Heartburn", "Facial swelling with BP 150/96", "Urinary frequency"], 2, "Facial swelling with high blood pressure suggests preeclampsia."], ["What is the recommended weight gain for a woman of normal pre-pregnancy weight?", ["11–20 lb", "15–25 lb", "25–35 lb", "40–50 lb"], 2, "25–35 lb for a normal BMI."]]
      },
      "OB / Maternal-Newborn|Chapter 4": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%204%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%204%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%204%20Slides.pptx',
        slides: ["o4-01", "o4-02", "o4-03", "o4-04", "o4-05", "o4-06", "o4-07", "o4-08", "o4-09", "o4-10", "o4-11", "o4-12", "o4-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A woman at 32 weeks has BP 162/112 twice in 15 minutes. What does this mean?", ["Normal for pregnancy", "Gestational hypertension only", "Severe-range BP needing treatment", "Chronic hypertension"], 2, "160/110 or higher is severe range and needs treatment within 30–60 minutes."], ["What is the main reason for giving magnesium sulfate in preeclampsia?", ["Lower BP", "Prevent seizures", "Stop contractions", "Mature fetal lungs"], 1, "Magnesium prevents eclamptic seizures."], ["A woman on magnesium has absent reflexes and breathing of 10 a minute. What is the priority?", ["Recheck in 1 hour", "Stop the infusion and get calcium gluconate", "Increase the rate", "Give oxygen only"], 1, "These are signs of toxicity; the antidote is calcium gluconate."], ["Which lab pattern fits HELLP syndrome?", ["High platelets, low liver enzymes", "Low platelets, high liver enzymes, hemolysis", "High hemoglobin, high platelets", "Low glucose, high sodium"], 1, "Hemolysis, elevated liver enzymes, low platelets."], ["A woman with preeclampsia reports pain under her right ribs. What should the nurse suspect?", ["Heartburn", "Liver involvement", "Round ligament pain", "Gas"], 1, "Right upper belly pain can mean liver swelling."], ["When is gestational diabetes usually screened?", ["8–12 weeks", "16–20 weeks", "24–28 weeks", "36 weeks"], 2, "24–28 weeks."], ["The baby of a mother with gestational diabetes is at risk for which problem after birth?", ["High blood sugar", "Low blood sugar", "Low birth weight", "Post-term birth"], 1, "The baby's insulin stays high after the glucose supply stops."]]
      },
      "OB / Maternal-Newborn|Chapter 5": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%205%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%205%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%205%20Slides.pptx',
        slides: ["o5-01", "o5-02", "o5-03", "o5-04", "o5-05", "o5-06", "o5-07", "o5-08", "o5-09", "o5-10", "o5-11", "o5-12", "o5-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A woman at 34 weeks has bright red, painless bleeding. What should the nurse avoid?", ["Fetal monitoring", "IV access", "A vaginal exam", "Left side-lying"], 2, "A vaginal exam can cause heavy bleeding with previa."], ["Which finding fits placental abruption?", ["Soft, painless uterus", "Board-like, painful uterus", "Bright red painless bleeding", "Normal fetal heart rate always"], 1, "Abruption causes a hard, painful uterus."], ["At 7 weeks a woman has right lower belly pain and right shoulder pain. What should the nurse suspect?", ["Round ligament pain", "Ruptured ectopic pregnancy", "Normal implantation", "Constipation"], 1, "Shoulder pain suggests blood under the diaphragm from a rupture."], ["Who receives Rh immune globulin?", ["The Rh-positive newborn", "The Rh-negative mother", "The Rh-positive mother", "The father"], 1, "Only the Rh-negative mother."], ["A GBS-positive woman is in labor. What does the nurse expect?", ["Oral antibiotics after birth", "IV penicillin in labor", "A cesarean", "No treatment"], 1, "IV penicillin, ideally 4 hours or more before birth."], ["A woman is not immune to rubella. When should she get the vaccine?", ["First trimester", "Third trimester", "After she gives birth", "Never"], 2, "It's a live vaccine, so it waits until after birth."], ["What should a woman taking methotrexate for an ectopic pregnancy avoid?", ["Folic acid vitamins", "Acetaminophen", "Water", "Rest"], 0, "Folic acid works against methotrexate."]]
      },
      "OB / Maternal-Newborn|Chapter 6": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%206%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%206%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%206%20Slides.pptx',
        slides: ["o6-01", "o6-02", "o6-03", "o6-04", "o6-05", "o6-06", "o6-07", "o6-08", "o6-09", "o6-10", "o6-11", "o6-12", "o6-13", "o6-14", "o6-15", "o6-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which finding confirms true labor?", ["Contractions that stop with walking", "Cervical change", "Back pain", "Bloody show"], 1, "Only cervical change confirms true labor."], ["The presenting part is at the ischial spines. What is the station?", ["-2", "0", "+2", "+5"], 1, "At the spines is station 0."], ["What is the first nursing action after the membranes rupture?", ["Check the fetal heart rate", "Change the pads", "Check her temperature", "Note the time"], 0, "Check for a prolapsed cord right away."], ["What marks the end of the third stage of labor?", ["Full dilation", "Birth of the baby", "Delivery of the placenta", "Two hours after birth"], 2, "The third stage ends with the placenta."], ["A woman at 9 cm says, \"I can't do this anymore.\" What does this most likely mean?", ["She needs a cesarean", "She is in transition", "She is in false labor", "She is in the latent phase"], 1, "Transition is the most intense part, at 8–10 cm."], ["Where are fetal heart tones loudest?", ["Over the fetal back", "Over the fetal head", "At the fundus always", "Over the fetal limbs"], 0, "Heart tones are heard best through the fetal back."], ["Which describes tachysystole?", ["2 contractions in 10 minutes", "More than 5 contractions in 10 minutes", "Contractions lasting 30 seconds", "A soft uterus between contractions"], 1, "More than 5 in 10 minutes, averaged over 30 minutes."]]
      },
      "OB / Maternal-Newborn|Chapter 7": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%207%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%207%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%207%20Slides.pptx',
        slides: ["o7-01", "o7-02", "o7-03", "o7-04", "o7-05", "o7-06", "o7-07", "o7-08", "o7-09", "o7-10", "o7-11", "o7-12", "o7-13", "o7-14", "o7-15", "o7-16"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is a normal fetal heart rate baseline?", ["90–120", "100–140", "110–160", "140–200"], 2, "110–160 bpm."], ["A decel mirrors each contraction. What causes it?", ["Cord compression", "Head compression", "Placental insufficiency", "Fetal anemia"], 1, "Early decels are from head compression."], ["Late decels are seen while oxytocin is running. What is the first action?", ["Increase the oxytocin", "Stop the oxytocin", "Document and keep watching", "Have her push"], 1, "Stop the oxytocin."], ["Which shows moderate variability?", ["0 bpm", "3 bpm", "10 bpm", "30 bpm"], 2, "Moderate is 6–25 bpm."], ["Variable decels are most often caused by what?", ["Cord compression", "Head compression", "Maternal fever", "Normal labor"], 0, "Variables come from cord compression."], ["Which strip is Category III?", ["Baseline 140, moderate variability, early decels", "Absent variability with recurrent late decels", "Accelerations with fetal movement", "Baseline 150 with minimal variability for 20 minutes"], 1, "Absent variability with recurrent lates is Category III."], ["What is the first action for early decelerations?", ["Turn her left", "Give oxygen", "No action needed", "Call for a cesarean"], 2, "Early decels are normal."]]
      },
      "OB / Maternal-Newborn|Chapter 8": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%208%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%208%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%208%20Slides.pptx',
        slides: ["o8-01", "o8-02", "o8-03", "o8-04", "o8-05", "o8-06", "o8-07", "o8-08", "o8-09", "o8-10", "o8-11", "o8-12", "o8-13"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["A woman just had an epidural placed. What should the nurse check first?", ["Temperature", "Blood pressure", "Urine output", "Pain level"], 1, "Low BP is the most common epidural problem."], ["Oxytocin is running and she has 6 contractions in 10 minutes. What should the nurse do first?", ["Increase the oxytocin", "Stop the oxytocin", "Have her push", "Document only"], 1, "Stop oxytocin for tachysystole."], ["The nurse sees the cord at the vaginal opening. What is the first action?", ["Push the cord back in", "Lift the presenting part off the cord", "Have her push hard", "Get a blood pressure"], 1, "Relieve pressure on the cord; never push it back."], ["Which helps with shoulder dystocia?", ["Fundal pressure", "McRoberts maneuver", "Supine with legs flat", "Pulling hard on the head"], 1, "McRoberts and suprapubic pressure."], ["What does a Bishop score of 9 mean?", ["The cervix is ready for induction", "Induction will fail", "She needs a cesarean", "She is in active labor"], 0, "8 or more means a favorable cervix."], ["Long, high-dose oxytocin can cause which problem?", ["High sodium", "Water intoxication", "High blood sugar", "Bradycardia in the mother"], 1, "Oxytocin acts like antidiuretic hormone."], ["Why are IV opioids avoided close to birth?", ["They stop contractions", "They can slow the newborn's breathing", "They raise BP", "They cause bleeding"], 1, "If the baby breathes poorly, support breathing first; naloxone is not a first step."]]
      },
      "OB / Maternal-Newborn|Chapter 9": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%209%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%209%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%209%20Slides.pptx',
        slides: ["o9-01", "o9-02", "o9-03", "o9-04", "o9-05", "o9-06", "o9-07", "o9-08", "o9-09", "o9-10", "o9-11", "o9-12", "o9-13", "o9-14", "o9-15"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["One day after birth, where should the fundus be?", ["At the xiphoid", "About 1 cm below the umbilicus", "Behind the pubic bone", "5 cm above the umbilicus"], 1, "It drops about 1 cm a day after rising to the umbilicus."], ["The fundus is boggy. What is the first action?", ["Call the provider", "Massage the fundus", "Give oxytocin", "Check vital signs"], 1, "Massage first."], ["The fundus is high and pushed to the right. What should the nurse do?", ["Massage harder", "Have her empty her bladder", "Give methylergonovine", "Lower the head of the bed"], 1, "A full bladder pushes the uterus up and to the side."], ["On day 5, what lochia is expected?", ["Rubra", "Serosa", "Alba", "None"], 1, "Serosa runs from about day 4 to day 10."], ["The fundus is firm, but bright red blood trickles steadily. What is likely?", ["Uterine atony", "A laceration", "Normal lochia", "A full bladder"], 1, "Firm fundus plus steady bleeding = laceration."], ["A temperature of 100.2°F 12 hours after birth most likely means what?", ["Sepsis", "Dehydration", "Mastitis", "A blood clot"], 1, "Under 100.4°F in the first 24 hours is often dehydration."], ["How often should a newborn breastfeed?", ["Every 6 hours", "4–6 times a day", "8–12 times in 24 hours", "Only when crying"], 2, "8–12 times in 24 hours."]]
      },
      "OB / Maternal-Newborn|Chapter 10": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%2010%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%2010%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%2010%20Slides.pptx',
        slides: ["o10-01", "o10-02", "o10-03", "o10-04", "o10-05", "o10-06", "o10-07", "o10-08", "o10-09", "o10-10", "o10-11", "o10-12", "o10-13", "o10-14", "o10-15", "o10-16", "o10-17", "o10-18"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["What is the most common cause of postpartum hemorrhage?", ["Lacerations", "Retained placenta", "Uterine atony", "Clotting disorders"], 2, "Tone (atony) is the top cause."], ["Which drug should not be given to a woman with BP 158/102?", ["Oxytocin", "Methylergonovine", "Misoprostol", "Tranexamic acid"], 1, "Methylergonovine raises blood pressure."], ["Which drug should be avoided in a woman with asthma?", ["Oxytocin", "Carboprost", "Misoprostol", "Methylergonovine"], 1, "Carboprost can cause bronchospasm."], ["A breastfeeding woman has a red, hot, painful area on one breast and a fever. What should she do?", ["Stop breastfeeding", "Keep breastfeeding from both breasts", "Feed only from the other side", "Bind her breasts"], 1, "Feeding on demand helps mastitis heal; avoid extra pumping."], ["A woman has severe perineal pain and pressure, a firm fundus and normal lochia, with a rising heart rate. What should the nurse suspect?", ["Atony", "Hematoma", "Endometritis", "Normal afterpains"], 1, "A hematoma causes severe pressure pain with a firm uterus."], ["On day 3 a woman cries easily but cares for her baby well. What is this most likely?", ["Postpartum psychosis", "Baby blues", "Postpartum depression", "Bipolar disorder"], 1, "Baby blues are common and short."], ["A woman says she hears voices telling her the baby is evil. What is the priority?", ["Reassure her it's normal", "Keep her and the baby safe and get help now", "Schedule a follow-up", "Encourage rest"], 1, "Postpartum psychosis is an emergency."]]
      },
      "OB / Maternal-Newborn|Chapter 11": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%2011%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%2011%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%2011%20Slides.pptx',
        slides: ["o11-01", "o11-02", "o11-03", "o11-04", "o11-05", "o11-06", "o11-07", "o11-08", "o11-09", "o11-10", "o11-11", "o11-12", "o11-13", "o11-14", "o11-15", "o11-16", "o11-17", "o11-18"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["When are Apgar scores done?", ["At birth and 30 minutes", "At 1 and 5 minutes", "At 5 and 15 minutes", "Only if the baby is in trouble"], 1, "At 1 and 5 minutes."], ["Which newborn heart rate is normal at rest?", ["80", "100", "140", "190"], 2, "Normal is 110–160."], ["Why is vitamin K given?", ["Prevent jaundice", "Prevent bleeding", "Prevent eye infection", "Boost immunity"], 1, "Newborns lack vitamin K."], ["A newborn has jaundice at 18 hours of life. What should the nurse do?", ["Document as normal", "Report it", "Stop breastfeeding", "Put the baby in sunlight"], 1, "Jaundice before 24 hours is pathologic."], ["Which finding is normal?", ["Central cyanosis", "Acrocyanosis", "Bulging fontanel", "No urine at 36 hours"], 1, "Blue hands and feet are normal at first."], ["How should a newborn sleep?", ["On the stomach", "On the side with a blanket roll", "On the back, alone, in a crib", "In the parents' bed"], 2, "Back, alone, crib."], ["Which swelling crosses the suture lines?", ["Cephalohematoma", "Caput succedaneum", "Hydrocephalus", "Craniosynostosis"], 1, "Caput crosses sutures; cephalohematoma doesn't."]]
      },
      "OB / Maternal-Newborn|Chapter 12": {
        notebook: true,
        pdf: '../../files/ob-maternal-newborn/notes/STAT-RN%20OB%20Chapter%2012%20Notes.pdf',
        sprite: '../../files/ob-maternal-newborn/slide-images/STAT-RN%20OB%20Chapter%2012%20Sprite.jpg',
        pptx: '../../files/ob-maternal-newborn/slides/STAT-RN%20OB%20Chapter%2012%20Slides.pptx',
        slides: ["o12-01", "o12-02", "o12-03", "o12-04", "o12-05", "o12-06", "o12-07", "o12-08", "o12-09", "o12-10", "o12-11", "o12-12", "o12-13", "o12-14"],
        sections: [],
        trap: '',
        tieIn: '',
        questions: [["Which newborn is most at risk for low blood sugar?", ["A 3,400 g term baby of a healthy mother", "A large baby of a diabetic mother", "A baby born at 40 weeks after a fast labor", "A baby with acrocyanosis"], 1, "The baby's insulin stays high after the cord is cut."], ["A newborn is jittery. What should the nurse check first?", ["Blood glucose", "Bilirubin", "Hemoglobin", "Temperature only"], 0, "Low glucose is a common cause of jitters."], ["A baby born by cesarean breathes 70 times a minute, and it clears by day 2. What is likely?", ["RDS", "TTN", "Meconium aspiration", "Pneumonia"], 1, "TTN is common after cesarean and clears in 1–3 days."], ["What causes respiratory distress syndrome?", ["Too much surfactant", "Not enough surfactant", "Fluid in the stomach", "Meconium"], 1, "Low surfactant, usually from preterm birth."], ["Which can be a sign of newborn sepsis?", ["Temperature 96.5°F", "Feeding well", "Pink and active", "Normal glucose"], 0, "A low temperature can be a sign of sepsis."], ["A newborn has a high-pitched cry, tremors and sneezing on day 2. What should the nurse expect?", ["Bright lights and stimulation", "A quiet, dim room and swaddling", "Stop all feeding", "Keep the baby away from the parent"], 1, "Lower stimulation helps withdrawal."], ["Which is a sign of breathing distress in a newborn?", ["Breathing 44 a minute", "Grunting", "Pink tongue", "Sleeping after a feed"], 1, "Grunting is a distress sign."]]
      }
    };
    const courses = Object.keys(CHAPTERS);
    let sCourse = null, sNum = null;
    try { sCourse = window.localStorage.getItem('statrn-course'); sNum = window.localStorage.getItem('statrn-chapter'); } catch (e) {}
    const course = "OB / Maternal-Newborn";
    const flat = [];
    CHAPTERS[course].forEach((p) => p.chapters.forEach((x) => flat.push({ num: x.num, title: x.title, id: x.id, part: p.title.split(' · ').pop() })));
    let idx = st.idx;
    if (idx === undefined) { idx = flat.findIndex((x) => x.num === sNum); if (idx < 0) idx = 0; }
    const cur = flat[idx];
    const key = course + '|' + cur.num;
    const KEY = cur.id || cur.num;
    const FNAME = 'OB ' + cur.num;
    const note = NOTES[key];
    const abs = (u) => { if (!u) return ''; try { return new URL(u, window.location.href).href; } catch (e) { return u; } };
    const WS = {"OB Ch. 1": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%201%20Worksheet.pdf", "OB Ch. 2": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%202%20Worksheet.pdf", "OB Ch. 3": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%203%20Worksheet.pdf", "OB Ch. 4": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%204%20Worksheet.pdf", "OB Ch. 5": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%205%20Worksheet.pdf", "OB Ch. 6": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%206%20Worksheet.pdf", "OB Ch. 7": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%207%20Worksheet.pdf", "OB Ch. 8": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%208%20Worksheet.pdf", "OB Ch. 9": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%209%20Worksheet.pdf", "OB Ch. 10": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%2010%20Worksheet.pdf", "OB Ch. 11": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%2011%20Worksheet.pdf", "OB Ch. 12": "../../files/ob-maternal-newborn/worksheets/STAT-RN%20OB%20Chapter%2012%20Worksheet.pdf"};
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
    const SECS = {"OB Ch. 1": ["Signs of pregnancy", "Dating the pregnancy", "GTPAL: writing the pregnancy history", "Prenatal visits and screening", "Danger signs to teach"], "OB Ch. 2": ["Conception to fetus", "The placenta and cord", "Amniotic fluid", "Fetal circulation", "Teratogens to know"], "OB Ch. 3": ["Heart, blood and lungs", "Other body changes", "Common discomforts and what helps", "Nutrition and weight gain", "Emotional changes"], "OB Ch. 4": ["Hypertensive disorders", "Nursing care for preeclampsia", "Magnesium sulfate", "Gestational diabetes"], "OB Ch. 5": ["Early pregnancy bleeding", "Late pregnancy bleeding: previa vs abruption", "Rh incompatibility", "Infections that can harm the baby"], "OB Ch. 6": ["True vs false labor", "The 4 Ps that affect labor", "Contractions", "The stages of labor", "Rupture of membranes"], "OB Ch. 7": ["Reading the strip", "Decelerations: VEAL CHOP", "What to do: LIONS for lates", "The three categories", "Monitoring tools"], "OB Ch. 8": ["Pain relief", "Induction and augmentation", "Cesarean birth", "Labor emergencies"], "OB Ch. 9": ["The postpartum check: BUBBLE-LE", "The uterus", "Lochia", "Vital signs and other changes", "Teaching before discharge"], "OB Ch. 10": ["Postpartum hemorrhage (PPH)", "Drugs for uterine atony", "Hematoma", "Infection", "Blood clots (VTE)", "Mood after birth"], "OB Ch. 11": ["The first minutes", "Normal vital signs", "Normal findings vs report", "Routine care and medicines", "Keeping the newborn safe", "Jaundice"], "OB Ch. 12": ["Low blood sugar (hypoglycemia)", "Breathing problems", "The preterm baby", "Newborn infection (sepsis)", "Withdrawal (neonatal opioid withdrawal)"]};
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
    const FLASH = {"OB Ch. 1": [["Presumptive signs of pregnancy", "What it means: What the woman notices; could be something else · Examples: Missed period, nausea, breast tenderness, fatigue, urinary frequency, quickening", 0], ["Probable signs of pregnancy", "What it means: What the examiner finds; still not proof · Examples: Positive pregnancy test, Goodell sign (soft cervix), Chadwick sign (bluish cervix), Hegar sign (soft lower uterus), ballottement, Braxton Hicks", 0], ["Positive signs of pregnancy", "What it means: Only the fetus can cause it · Examples: Fetal heart tones, fetus seen on ultrasound, fetal movement felt by the examiner", 0], ["Naegele rule", "first day of the last menstrual period (LMP) minus 3 months, plus 7 days (and plus 1 year if needed).", 1], ["Trimesters", "first = up to 13 weeks, second = 14–27 weeks, third = 28 weeks to birth.", 1], ["Term pregnancy", "37 0/7 to 41 6/7 weeks. Preterm = before 37 weeks. Post-term = 42 weeks or more.", 1], ["G (gravida)", "number of pregnancies, including the current one.", 2], ["T (term)", "births at 37 weeks or later.", 2], ["P (preterm)", "births from 20 to 36 6/7 weeks.", 2], ["A (abortions)", "losses before 20 weeks, spontaneous or induced.", 2], ["L (living)", "children alive now.", 2], ["Prenatal test at 24–28 weeks", "Test or step: Glucose challenge test (1 hour) · Why: Screen for gestational diabetes", 3], ["Prenatal care at 28 weeks", "Test or step: Rh immune globulin if Rh-negative · Why: Prevent antibodies against an Rh-positive baby", 3], ["Prenatal test at 36–37 weeks", "Test or step: Group B strep (GBS) vaginal-rectal swab · Why: If positive, IV antibiotics in labor", 3]], "OB Ch. 2": [["Embryo", "weeks 3–8. All major organs form, so this is when teratogens do the most harm.", 0], ["Fetus", "week 9 to birth. Organs grow and mature.", 0], ["Oligohydramnios", "think kidney problems, poor placenta, ruptured membranes. Risk of cord compression.", 2], ["Polyhydramnios", "think maternal diabetes or a fetus that can't swallow (esophageal atresia).", 2], ["Ductus venosus", "What it bypasses: The liver · After birth: Closes, becomes a ligament", 3], ["Foramen ovale", "What it bypasses: The lungs (right atrium to left atrium) · After birth: Closes as left heart pressure rises with the first breaths", 3], ["Ductus arteriosus", "What it bypasses: The lungs (pulmonary artery to aorta) · After birth: Closes in the first days as oxygen rises", 3], ["Alcohol", "fetal alcohol spectrum disorder.", 4], ["Smoking", "low birth weight, placenta problems.", 4], ["Drugs", "isotretinoin, warfarin, ACE inhibitors, valproate, tetracyclines.", 4], ["Infections (TORCH)", "toxoplasmosis, other (syphilis, HIV), rubella, cytomegalovirus, herpes. Teach: avoid cat litter and undercooked meat.", 4]], "OB Ch. 3": [["Kidneys", "urinary frequency early and late; higher risk of UTIs.", 1], ["GI changes in pregnancy", "progesterone slows the gut, so heartburn and constipation are common.", 1], ["Skin changes in pregnancy", "darker line on the belly (linea nigra), facial darkening (chloasma), stretch marks.", 1], ["Musculoskeletal", "the back curves more (lordosis) and joints loosen (relaxin), so back pain is common.", 1], ["Endocrine", "insulin resistance rises in the second half, which can unmask gestational diabetes.", 1], ["Avoid", "alcohol, raw or undercooked meat, fish, and eggs, unpasteurized dairy, deli meats unless heated (listeria), and high-mercury fish (shark, swordfish, king mackerel, tilefish).", 3]], "OB Ch. 4": [["Chronic hypertension", "BP 140/90 or higher before pregnancy or before 20 weeks", 0], ["Gestational hypertension", "New BP 140/90 or higher after 20 weeks, no protein in urine, no organ damage", 0], ["Preeclampsia", "New BP 140/90 or higher after 20 weeks plus protein in urine or signs of organ damage", 0], ["Preeclampsia with severe features", "BP 160/110 or higher, or platelets under 100,000, rising liver enzymes, creatinine over 1.1, pulmonary edema, new headache, or vision changes", 0], ["Eclampsia", "Preeclampsia plus seizures", 0], ["HELLP syndrome", "Hemolysis, Elevated Liver enzymes, Low Platelets", 0], ["Screening at 24–28 weeks", "1-hour 50 g glucose test; if high, a 3-hour 100 g test (or one 2-hour 75 g test).", 3]], "OB Ch. 5": [["Miscarriage (spontaneous abortion)", "loss before 20 weeks. Bleeding and cramping. Threatened = cervix closed; inevitable = cervix opening; incomplete = some tissue left; complete = all tissue passed.", 0], ["Ectopic pregnancy", "the egg implants outside the uterus, usually in a fallopian tube. Signs: missed period, one-sided lower belly pain, spotting. If it ruptures: sudden sharp pain, shoulder pain (blood irritating the diaphragm), and shock.", 0], ["Molar pregnancy", "abnormal placental tissue; very high hCG, bleeding, uterus larger than dates, severe vomiting. Follow hCG until zero; avoid pregnancy during follow-up.", 0], ["Group B strep", "swab at 36–37 weeks; if positive, IV penicillin in labor (ideally at least 4 hours before birth).", 3], ["HIV", "antiretrovirals in pregnancy, IV zidovudine in labor if the viral load is high, newborn gets medicine too; formula removes all risk; if the viral load stays undetectable on ART, the parent may choose to breastfeed with support.", 3], ["Hepatitis B", "baby gets hepatitis B vaccine and HBIG within 12 hours of birth.", 3], ["Herpes", "active lesions at labor = cesarean. Antivirals from 36 weeks prevent outbreaks.", 3], ["Syphilis", "screen everyone; treat with penicillin.", 3], ["Rubella", "if not immune, give the vaccine after birth, not during pregnancy (live vaccine).", 3]], "OB Ch. 6": [["Passenger", "the fetus. Presentation (head first = cephalic, most common; breech; shoulder), position (e.g., LOA, OP), size, attitude (flexed is best).", 1], ["Passageway", "the pelvis and soft tissues.", 1], ["Powers", "contractions and pushing.", 1], ["Psyche", "fear, support, and culture.", 1], ["Station", "where the presenting part is compared with the ischial spines. 0 = at the spines (engaged). Minus numbers are above; plus numbers are below. +4 to +5 = crowning.", 1], ["Frequency", "start of one to the start of the next.", 2], ["Duration", "start to end of one contraction.", 2], ["Intensity", "mild, moderate, strong (or mm Hg with an internal monitor).", 2], ["Resting tone", "the uterus must relax between contractions so the placenta refills with oxygenated blood.", 2], ["First stage of labor – latent phase", "From and to: 0 to about 6 cm · Key nursing care: Teach, walk, fluids, support", 3], ["First stage of labor – active phase", "From and to: About 6 to 10 cm · Key nursing care: Pain relief, monitor mom and baby, positioning", 3], ["First stage of labor – transition", "From and to: 8 to 10 cm · Key nursing care: Most intense: nausea, shaking, \"I can't do this,\" urge to push", 3], ["Second stage of labor", "From and to: 10 cm to birth of the baby · Key nursing care: Coach pushing, watch the perineum", 3], ["Third stage of labor", "From and to: Baby to placenta · Key nursing care: Watch for separation: gush of blood, cord lengthens, uterus rises", 3], ["Fourth stage of labor", "From and to: First 1–2 hours after the placenta · Key nursing care: Fundus and bleeding checks every 15 minutes, skin-to-skin", 3]], "OB Ch. 7": [["Baseline", "the average rate over 10 minutes. Normal 110–160 bpm.", 0], ["Tachycardia", "maternal fever or infection, dehydration, drugs (terbutaline), early hypoxia.", 0], ["Bradycardia", "hypoxia, cord problems, maternal low BP.", 0], ["Variability", "the wiggle of the baseline. It shows the nervous system is getting oxygen.", 0], ["Accelerations", "rises of 15 bpm for 15 seconds (at 32 weeks or later). They're reassuring.", 0], ["Variable decel", "Cause: Cord compression · Shape: Sudden V, U or W drop", 1], ["Early decel", "Cause: Head compression · Shape: Mirrors the contraction", 1], ["Acceleration", "Cause: OK · Shape: Rise above baseline", 1], ["Late decel", "Cause: Placental insufficiency · Shape: Gradual drop that starts after the contraction peaks", 1], ["Variable decels", "change her position; if from a cord prolapse, it's an emergency.", 1], ["FHR Category II", "Means: Unclear; watch and act · Examples: Minimal variability, recurrent variables with moderate variability", 3], ["FHR Category III", "Means: Abnormal; act now, prepare for fast birth · Examples: Absent variability with recurrent lates, recurrent variables or bradycardia; sinusoidal pattern", 3], ["External", "ultrasound for the heart rate, toco for contractions. Toco shows timing, not true strength.", 4], ["Internal", "fetal scalp electrode and intrauterine pressure catheter (IUPC). Needs ruptured membranes and some dilation.", 4]], "OB Ch. 8": [["Non-drug", "position changes, walking, birthing ball, warm water, massage, counter-pressure, breathing, a calm support person.", 0], ["IV opioids", "ease pain, but avoid close to birth; they can slow the newborn's breathing. If the baby breathes poorly, support breathing first; naloxone is not a first step.", 0], ["Nitrous oxide", "she holds the mask herself; works fast and wears off fast.", 0], ["Prolapsed cord", "Clues: Cord seen or felt; sudden severe decel · Nurse does first: Push the presenting part up off the cord with a gloved hand; knee-chest or steep Trendelenburg; call for help; cover a visible cord with warm sterile saline gauze; prepare for emergency cesarean", 3], ["Shoulder dystocia", "Clues: Head delivers then pulls back (turtle sign) · Nurse does first: Call for help; McRoberts (thighs to belly) and suprapubic pressure. Never fundal pressure", 3], ["Uterine rupture", "Clues: Sudden tearing pain, loss of station, fetal heart rate drops, shock · Nurse does first: Call for help, prepare for emergency surgery", 3], ["Amniotic fluid embolism", "Clues: Sudden trouble breathing, low oxygen, low BP, then bleeding (DIC) · Nurse does first: Call a code, support airway and circulation", 3]], "OB Ch. 9": [["Lochia rubra", "Days: 1–3 · Color: Dark red, small clots", 2], ["Lochia serosa", "Days: 4–10 · Color: Pink to brown", 2], ["Lochia alba", "Days: 10 days to about 6 weeks · Color: Yellow-white", 2], ["Breastfeeding", "feed 8–12 times in 24 hours; good latch = wide mouth, lips flanged out, areola in the mouth, no pain. Engorgement: feed often, warm before, cold after.", 4], ["Not breastfeeding", "snug bra, ice packs, avoid nipple stimulation and warm water on the breasts.", 4], ["Perineum", "peri-bottle after voiding, front to back, ice packs for the first 24 hours, then sitz baths.", 4]], "OB Ch. 10": [["Tone (cause of PPH)", "uterine atony, the most common cause.", 0], ["Trauma", "tears, hematoma.", 0], ["Tissue", "retained placenta.", 0], ["Thrombin", "clotting problems (DIC).", 0], ["Nurse does first", "massage the fundus, call for help, empty the bladder, start or open IV fluids, weigh pads (1 g = 1 mL), give uterotonics as ordered, watch vitals.", 0], ["Oxytocin", "Key point: First choice, IV or IM", 1], ["Methylergonovine (Methergine)", "Key point: IM; check BP first · Do not give if: High blood pressure or preeclampsia", 1], ["Carboprost (Hemabate)", "Key point: IM; can cause diarrhea and fever · Do not give if: Asthma", 1], ["Misoprostol", "Key point: Rectal, oral or under the tongue", 1], ["Tranexamic acid (TXA)", "Key point: Helps clotting; give within 3 hours of birth", 1], ["Endometritis", "fever, a tender uterus, foul lochia. More common after cesarean.", 3], ["Wound infection", "redness, warmth, drainage at the incision.", 3], ["Mastitis", "usually 2–4 weeks after birth; one breast red, hot, painful, wedge-shaped, flu-like with fever.", 3], ["UTI", "burning, frequency, fever.", 3], ["DVT", "one leg swollen, warm, tender, red. Pulmonary embolism: sudden shortness of breath, chest pain, fast heart rate, low oxygen. Emergency.", 4]], "OB Ch. 11": [["Apgar score 7–10", "doing well. 4–6: needs some help. 0–3: low score; keep supporting the baby and repeat every 5 minutes.", 0], ["Acrocyanosis (blue hands and feet)", "Central cyanosis (blue lips, trunk)", 2], ["Thermoregulation", "newborns lose heat fast. Dry them, hat, skin-to-skin, keep away from drafts and cold surfaces. Cold stress uses up glucose and oxygen.", 4], ["Safe sleep", "on the back, alone, in a crib with a firm flat mattress, no blankets, pillows or bumpers; room-share, not bed-share.", 4], ["Car seat", "rear-facing, in the back seat.", 4], ["Security", "matching ID bands; only staff with proper badges take the baby.", 4], ["Cord care", "keep it clean and dry; it falls off in 10–14 days.", 4], ["Circumcision", "petroleum jelly, watch for bleeding, first void after.", 4], ["Physiologic", "appears after 24 hours, peaks around days 3–5. From extra red cells breaking down and an immature liver.", 5], ["Pathologic", "appears in the first 24 hours, or rises fast. Think blood group or Rh problems, infection.", 5], ["Phototherapy", "eyes covered, diaper only (or small diaper), turn often, watch temperature and hydration, frequent feeds.", 5]], "OB Ch. 12": [["Normal transition", "some fast breathing in the first hours.", 1], ["Transient tachypnea of the newborn (TTN)", "fluid left in the lungs, often after cesarean. Fast breathing that clears in 1–3 days.", 1], ["Respiratory distress syndrome (RDS)", "not enough surfactant, mostly in preterm babies. Grunting, nasal flaring, retractions, fast breathing, cyanosis. Treated with CPAP, oxygen, surfactant.", 1], ["Meconium aspiration", "green fluid, breathing trouble. Suction is no longer routine for a vigorous baby.", 1]]};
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
    const PLAIN = {"OB Ch. 1": [["Some signs only suggest pregnancy; only seeing or hearing the baby proves it.", "A positive test alone can be wrong, so you rely on heart tones or ultrasound for proof."], ["Count from the first day of the last period to find the due date and how far along she is.", "Fundal height that doesn't match the weeks is an early clue that the baby isn't growing right."], ["GTPAL is a short code for every pregnancy and birth a woman has had.", "It tells the whole team her risks at a glance, so you must count twins and losses correctly."], ["Each visit has a job: early labs, a mid-pregnancy scan, a sugar test, RhoGAM, and a GBS swab.", "Knowing the week each test happens lets you catch missed care and teach what's next."], ["Some symptoms mean she should call right away, not wait for the next visit.", "Teaching these signs catches preeclampsia, preterm labor and a struggling baby early."]], "OB Ch. 2": [["The baby's organs form in the first two months, then the rest of pregnancy is about growing.", "That early window is when drugs and alcohol do the most damage, often before she knows she's pregnant."], ["The placenta feeds the baby and makes the hormones that keep the pregnancy going.", "Its hormones explain why diabetes can appear in pregnancy, and the cord's vessels are a check at birth."], ["The baby floats in fluid that is mostly its own urine.", "Too little or too much fluid points to problems with the kidneys, swallowing or diabetes."], ["Before birth, blood skips the lungs and liver through three shortcuts that close after the first breaths.", "When a shortcut fails to close, the baby can have a heart problem you may first notice as a murmur or blue color."], ["Some drugs, infections and habits can hurt the developing baby.", "A careful, judgment-free history at the first visit is how you protect the baby."]], "OB Ch. 3": [["The heart pumps more blood and the blood clots more easily during pregnancy.", "Lying flat can drop her blood pressure, and clots are a real risk, so position and movement matter."], ["Hormones slow the gut, loosen joints and darken the skin.", "Knowing what's normal keeps you from worrying her and helps you spot what isn't normal."], ["Most pregnancy discomforts are normal and ease with simple changes.", "You can teach small, practical fixes, and know when vomiting is too much."], ["She needs only a little more food, plus folic acid and iron, and some foods are unsafe.", "Good teaching prevents birth defects and food-borne infections like listeria."], ["Pregnancy brings big emotional changes for her and the family.", "It's also a time violence can start, so you ask privately at every visit."]], "OB Ch. 4": [["High blood pressure in pregnancy ranges from mild to life-threatening, and it starts in the placenta.", "Headache, vision change or right upper belly pain can mean organs are being damaged."], ["Care focuses on watching blood pressure, reflexes, breathing and urine, and preventing seizures.", "Too much IV fluid can flood her lungs, so you track every intake and output."], ["Magnesium calms the brain to prevent seizures, but too much slows breathing and reflexes.", "Checking reflexes and breathing every hour catches toxicity before it's dangerous."], ["Pregnancy hormones make the body resist insulin, so sugar can run high.", "The baby can be born big and with low blood sugar, so you check the newborn right away."]], "OB Ch. 5": [["Early bleeding can mean a miscarriage, a pregnancy in the wrong place, or a molar pregnancy.", "Belly pain with shoulder pain can mean a ruptured ectopic, which is an emergency."], ["Later bleeding is usually the placenta: either covering the cervix or pulling away early.", "Painless bleeding means no vaginal exam; painful bleeding with a hard belly means shock risk."], ["An Rh-negative mother can make antibodies against an Rh-positive baby.", "RhoGAM at the right times protects her future babies."], ["Some infections pass to the baby during pregnancy or birth.", "Testing and treating on time, like antibiotics for GBS, prevents serious newborn illness."]], "OB Ch. 6": [["Real labor changes the cervix; practice contractions don't.", "Checking the cervix keeps you from sending her home too soon or admitting too early."], ["Labor depends on the baby, the pelvis, the contractions and her state of mind.", "Knowing the baby's position explains back labor and tells you where to place the monitor."], ["You time contractions from start to start and make sure the uterus relaxes in between.", "Too many contractions cut the baby's oxygen, so you watch for tachysystole."], ["Labor moves through four stages, from early dilation to recovery after the placenta.", "Each stage has its own priorities, and the woman who says she can't go on is often almost there."], ["When the water breaks, check the baby first, then the fluid.", "A sudden heart rate drop after rupture can mean the cord slipped down."]], "OB Ch. 7": [["The strip shows the baby's heart rate and how much it wiggles.", "A steady wiggle means the baby's brain is getting oxygen, which is the best sign you have."], ["Each type of dip has a cause, and the shape tells you which.", "Matching the dip to its cause tells you whether to relax, reposition, or act fast."], ["Late dips mean the placenta isn't giving enough oxygen, so you act in a set order.", "Stopping oxytocin and turning her is the fastest help you can give."], ["Strips are sorted into normal, unclear and abnormal.", "Category III means you prepare for a fast birth while you call for help."], ["Monitors can be on the belly or inside the uterus.", "Internal monitors give exact readings but need the water broken and some dilation."]], "OB Ch. 8": [["Labor pain can be eased with comfort measures, IV medicine or an epidural.", "Epidurals often drop blood pressure, so you check it first and keep fluids ready."], ["Oxytocin starts or strengthens contractions, and the cervix must be ready first.", "It's high-alert: too much can overwork the uterus and hurt the baby, so you stop it fast."], ["A cesarean is major surgery with its own before and after care.", "Antibiotics before the cut and early walking after help prevent infection and clots."], ["A few labor emergencies need fast, specific actions.", "For a prolapsed cord you lift the baby off it; for shoulder dystocia you never push on the top of the uterus."]], "OB Ch. 9": [["You check her head to toe in a set order after birth.", "A routine order means you won't miss the bleeding, the bladder or a clot."], ["The uterus should be firm and shrink about a finger-width each day.", "A soft uterus bleeds, so you massage it; a full bladder pushes it aside, so she voids first."], ["Bleeding after birth changes from red to pink to white over weeks.", "Soaking a pad an hour, a bad smell, or red bleeding with a firm uterus needs a report."], ["Vitals and body fluids shift a lot in the first days after birth.", "A rising heart rate can be the first sign of hidden blood loss."], ["She needs to know how to feed the baby, care for herself, and when to call.", "Good discharge teaching catches hemorrhage, infection, clots and depression at home."]], "OB Ch. 10": [["Heavy bleeding after birth is usually from a uterus that won't stay firm.", "Massage and fast teamwork in the first minutes can prevent shock."], ["Several drugs squeeze the uterus, but each has a reason not to give it.", "Checking BP and asthma first keeps a life-saving drug from causing harm."], ["Blood can pool under the skin of the vagina after birth.", "Severe pressure pain with a firm uterus is your clue, since the pad may look normal."], ["Infection can start in the uterus, the incision, the breast or the bladder.", "With mastitis she keeps feeding, which surprises many moms and helps her heal."], ["Pregnancy and birth raise the risk of blood clots.", "Sudden trouble breathing is an emergency, and you never rub a swollen leg."], ["Mood changes after birth range from short blues to a psychiatric emergency.", "Asking directly about harming herself or the baby can save two lives."]], "OB Ch. 11": [["Right after birth you dry, warm and check the baby, scoring how it's doing.", "If the baby isn't breathing, you help right away instead of waiting for the score."], ["Newborns have faster heart and breathing rates than adults.", "Knowing normal ranges lets you catch infection, cold stress or breathing trouble fast."], ["Many odd-looking newborn findings are normal, but some need a report.", "Telling the difference reassures parents and gets sick babies help sooner."], ["Every newborn gets vitamin K, eye ointment, hep B vaccine and screening tests.", "These quick steps prevent bleeding, blindness, hepatitis and missed disease."], ["Newborns lose heat fast and need safe sleep and security.", "Back to sleep, alone, in a crib is the habit that prevents sleep deaths."], ["Yellow skin is common after the first day but not before it.", "Jaundice in the first 24 hours can mean a blood problem or infection and needs a report."]], "OB Ch. 12": [["Some newborns can't keep their blood sugar up after birth.", "A jittery baby gets a glucose check first, and feeding is the first fix."], ["Breathing trouble can be leftover lung fluid or a lack of surfactant.", "Grunting, retractions and flaring mean the baby is working too hard to breathe."], ["Babies born early struggle with breathing, warmth, feeding and infection.", "Warmth, gentle care and breast milk make a real difference for preemies."], ["Infection in newborns can look like a quiet, cold, poor-feeding baby.", "Low temperature counts as a warning sign, so you don't wait for a fever."], ["Babies exposed to opioids before birth can go through withdrawal.", "A calm, dim room and a caring parent nearby are often the best treatment."]]};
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
      nbO1: key === "OB / Maternal-Newborn|Chapter 1",
      nbO2: key === "OB / Maternal-Newborn|Chapter 2",
      nbO3: key === "OB / Maternal-Newborn|Chapter 3",
      nbO4: key === "OB / Maternal-Newborn|Chapter 4",
      nbO5: key === "OB / Maternal-Newborn|Chapter 5",
      nbO6: key === "OB / Maternal-Newborn|Chapter 6",
      nbO7: key === "OB / Maternal-Newborn|Chapter 7",
      nbO8: key === "OB / Maternal-Newborn|Chapter 8",
      nbO9: key === "OB / Maternal-Newborn|Chapter 9",
      nbO10: key === "OB / Maternal-Newborn|Chapter 10",
      nbO11: key === "OB / Maternal-Newborn|Chapter 11",
      nbO12: key === "OB / Maternal-Newborn|Chapter 12",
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
