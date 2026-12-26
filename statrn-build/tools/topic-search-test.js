/* Checks "Find a chapter" (js/topic-search.js + js/topic-index.json) against real student searches.
 *
 *   node statrn-build/tools/topic-search-test.js [--all] [site folder]...     (default: ../../statrn-site)
 *
 * Every phrase must bring an acceptable chapter into the first 3 results, on more than one course page.
 * Acceptable chapters were chosen by reading the notes (the chapter teaches the topic, or answers the question), never
 * from what the search returned. Change them only when the notes change.
 * Give two or more site folders to compare versions: a phrase that passed in an earlier folder and fails in the last one is "worse".
 * ORDER holds the searches where it matters which chapter comes first; they count as phrases ("order: ...").
 * Exit code 1: under 95% pass, something got worse, or a guard failed.  --all prints every phrase that fails in any folder. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), { spawn } = require('child_process');
const GOAL = 0.95, PAGES = ['fundamentals', 'pharmacology', 'pediatrics', 'critical-care'];
const SHORT = { f: 'fundamentals', a1: 'anatomy-physiology-1', a2: 'anatomy-physiology-2', p: 'pathophysiology', ph: 'pharmacology', m1: 'med-surg-1', m2: 'med-surg-2', mh: 'mental-health', ob: 'ob-maternal-newborn', pd: 'pediatrics', cc: 'critical-care' };

/* acceptable chapters :: searches.  "tool" = the Dosage & med math tool */
const CASES = `
# electrolytes and fluids
p/06 m1/01 f/09 ph/14 :: potassium ; k+ ; k ; potasium ; potassium level ; potassium levels ; normal potassium ; normal potassium level ; potassium normal range ; normal range for potassium ; what is a normal potassium level ; serum potassium ; high potassium level ; low potassium level
p/06 m1/01 f/09 ph/14 p/24 pd/26 :: hyperkalemia ; hyprkalemia ; high potassium ; treatment of hyperkalemia
p/06 m1/01 f/09 a2/20 mh/08 pd/26 :: hyperkalemia ecg changes ; ekg changes in hypokalemia ; hypokalemia ecg changes ; ecg changes with high potassium
p/06 m1/01 f/09 mh/08 ph/14 :: low potassium ; hypokalmia ; hypokalmeia ; signs of hypokalemia ; symptoms of hypokalemia ; valueof hypokalemia
p/16 a2/19 a2/25 ph/04 ph/14 m1/01 m1/08 f/10 p/06 :: foods high in potassium
p/06 m1/01 f/09 ph/14 :: na ; sodium level ; normal sodium level ; normal sodium range
p/06 m1/01 f/09 p/31 m2/02 :: hyponatremia ; signs and symptoms of hyponatremia
p/06 m1/01 f/09 ph/14 :: mg ; magnesium level ; magnesium levels ; normal magnesium level ; normal mag level
p/06 m1/01 f/09 ob/04 ph/14 ph/16 :: magnesium toxicity
ob/04 ph/16 ph/14 :: magnesium sulfate ; therapeutic magnesium level in preeclampsia
p/06 m1/01 f/09 ph/14 p/31 p/41 a2/18 :: calcium levels ; calcium level ; normal calcium level ; normal range for calcium
p/06 m1/01 p/31 pd/28 f/09 a2/18 :: hypocalcemia signs trousseau ; chvostek sign ; trousseau sign ; difference between hypocalcemia and hypercalcemia
p/06 ph/14 f/09 m1/01 :: normal phosphorus level ; electrolyte levels ; difference between hyponatremia and hypernatremia ; hypokalemia hyperkalemia hyponatremia hypernatremia hypocalcemia hypercalcemia
pd/22 m1/01 f/09 :: signs of dehydration ; peds dehydration
m1/01 f/09 ph/14 :: iv fluids ; types of iv fluids ; difference between hypotonic and hypertonic fluids
pd/20 a1/01 f/02 pd/26 p/24 pd/28 :: i&o ; i/o ; i and o ; intake and output
# labs
m1/01 m1/02 p/06 p/12 p/22 pd/24 a2/19 f/09 :: labs ; normal lab ; lab values ; normal lab values ; normal lab levels ; normal lab ranges
a2/19 pd/24 p/13 :: normal hemoglobin ; hemoglobin level ; hemoglobin levels ; normal hemoglobin range
p/12 a2/19 pd/24 :: normal platelet count ; platelet level ; platelet levels ; low platelet count ; blood types vs platelets
p/11 a2/19 pd/24 :: wbc ; normal wbc ; wbc count ; normal white blood cell count
ph/06 p/12 a2/19 p/28 p/17 m1/07 ph/01 :: inr ; normal inr ; therapeutic inr ; pt inr ; inr level ; normal inr range ; therapeutic range for inr
ph/06 p/12 a2/19 m1/07 pd/24 cc/07 :: ptt ; aptt ; lab for heparin ; normal ptt ; therapeutic ptt for heparin
p/12 pd/24 :: pt
p/22 p/24 pd/26 m1/08 a2/25 :: creatinine ; normal creatinine ; creatinine level ; creatinine levels ; normal creatinine range ; bun ; bun level ; bun levels ; normal bun ; bun and creatinine ; difference between bun and creatinine
p/32 m2/01 pd/28 :: a1c ; normal a1c ; a1c level
m2/01 p/32 pd/28 a2/18 ph/08 pd/24 ob/12 :: blood sugar ; normal blood sugar ; normal glucose level ; glucose level ; blood glucose levels ; normal range for glucose ; blood sugar levels
p/31 m2/02 a2/18 pd/28 p/30 :: thyroid labs ; tsh levels ; normal tsh
m1/02 p/06 :: abg ; abgs ; normal abg values ; normal ph level
ph/01 ph/11 p/23 :: peak and trough levels ; vancomycin trough level
p/28 a2/24 m1/10 :: ammonia level ; liver enzymes ; labs for pancreatitis
# acid-base
m1/02 p/06 :: causes of metabolic acidosis ; difference between metabolic and respiratory acidosis
# drugs
ph/04 p/18 m1/06 ph/01 pd/23 m2/10 f/07 :: digoxin ; side effects of digoxin ; signs of digoxin toxicity ; digoxin toxicity ; digoxen toxicity ; digoxin level ; therapeutic digoxin level ; normal digoxin level ; therapeutic range for digoxin
mh/03 mh/12 ph/13 :: lithium ; lithum ; side effects of lithium ; lithium toxicity ; lithium toxicity signs ; toxicity of lithium ; lithium level ; therapeutic lithium level ; therapeutic range for lithium ; normal lithium range
ph/06 p/12 a2/19 m1/07 :: coumadin ; warfrin ; pt teaching for warfarin ; warfarin teaching ; teaching for warfarin ; warfarin and vitamin k ; warfarin inr ; diet for warfarin
ph/06 m1/07 p/12 f/07 a2/19 :: heparin ; antidote for heparin ; difference between heparin and warfarin
ph/03 mh/06 pd/05 p/39 :: antidote for opioids ; opioids
ph/06 ph/03 ph/02 p/12 a2/19 m1/07 p/39 ph/14 ph/16 m2/10 pd/13 :: antidote ; antidotes
ph/03 pd/05 pd/20 :: morphine
ph/09 p/43 m2/02 ph/07 p/31 pd/21 p/21 :: what are the side effects of prednisone
ph/04 p/16 p/18 :: ace inhibitors ; adverse effects of ace inhibitors ; lisinopril ; difference between ace inhibitors and arbs
ph/04 p/16 m1/07 a2/21 :: meds for hypertension ; drugs for hypertension
ph/04 m1/06 p/18 pd/23 :: heart failure drugs ; heart failure meds ; drugs for heart failure ; chf treatment
ph/04 ph/02 m1/06 m1/07 :: beta blockers ; metoprolol
ph/04 p/18 p/06 :: furosemide ; lasix
ph/05 p/15 :: statins
ph/11 p/24 p/40 p/23 :: aminoglycosides
ph/11 pd/21 :: vancomycin ; vancomicin ; antibiotics
ph/07 m1/04 pd/21 p/21 a2/16 :: medications for asthma
ph/12 p/38 m2/05 a2/15 :: drugs for parkinsons
mh/03 mh/12 ph/13 mh/05 :: ssris ; ssri side effects ; difference between ssri and maoi
mh/12 mh/03 ph/13 :: serotonin syndrome
mh/12 mh/04 ph/13 :: nms ; difference between nms and serotonin syndrome
ph/03 pd/13 p/28 m2/10 pd/05 :: tylenol overdose ; acetaminophen overdose
ph/16 ob/08 ob/10 a2/18 :: pitocin ; oxytocin
ob/05 ph/16 a2/19 p/13 pd/08 ob/01 a2/22 :: rhogam
ph/15 m2/06 pd/25 p/05 :: chemo ; chemo side effects
tool :: flashcards ; flash cards ; practice questions ; practice test ; nclex questions ; practice exam ; quizzes
ph/06 m2/04 :: tpa ; clot buster ; clot busting drugs ; alteplase ; tpa stroke ; tpa for stroke
ph/06 :: heparin antidote ; warfarin antidote ; antidote for warfarin ; protamine ; protamine sulfate ; heparin reversal ; blood thinner antidote
ph/08 m2/01 p/32 pd/28 :: insulin peak ; insulin onset times ; insulin peak time
ob/04 ph/16 :: preeclampsia magnesium
tool :: drug calculations ; dosage calculation ; med math ; iv drip rate ; drip rate ; gtt/min ; ml/hr ; gtts/min ; mL per hour ; drop factor ; gtt per minute
# diabetes
m2/01 ph/08 p/32 pd/28 a2/18 :: insulin ; types of insulin ; insulin types ; insulin peak times ; patient teaching for insulin ; nclex tips for insulin ; difference between insulin types
m2/01 p/32 pd/28 a2/18 ph/08 :: diabeetus ; diabetis ; complications of diabetes ; type 1 vs type 2 diabetes ; difference between type 1 and type 2 diabetes ; diabetes pizza ; diet for diabetes ; diagnosis of diabetes
m2/01 p/32 pd/28 a2/18 :: dka ; how to treat dka ; treatment for dka ; symtoms of dka ; labs for dka ; dka vs hhs ; difference between dka and hhs
m2/01 ph/08 p/32 pd/28 ob/12 pd/08 :: low blood sugar ; low blood sugar symptoms ; symptoms of hypoglycemia ; s/s of hypoglycemia ; what do i do for low blood sugar
ob/04 a2/26 :: diabetes in pregnancy ; pregnancy diabetes
# endocrine
m2/02 p/31 ph/09 a2/18 pd/28 :: thyroid ; hypo vs hyperthyroidism ; difference between hypo and hyperthyroidism ; difference between hypothyroidism and hyperthyroidism ; hypothyroidism vs hyperthyroidism ; thyroid hormone levels
p/31 ph/09 pd/28 m2/02 :: thyroid storm
m2/02 p/31 a2/18 pd/28 :: nursing care after thyroidectomy ; addisons ; addison disease ; cushings ; difference between addisons and cushings
m2/02 p/31 p/06 ph/09 pd/28 a2/18 :: siadh ; diabetes insipidus ; difference between siadh and di
# heart
m1/06 p/18 ph/04 pd/23 a2/20 :: heart failure ; chf ; hf ; interventions for heart failure ; heart failure teaching ; pathophysiology of heart failure ; right sided heart failure ; left vs right heart failure ; left sided vs right sided heart failure ; difference between left and right heart failure ; diet for heart failure
m1/06 p/17 a2/20 :: mi ; discharge teaching after mi ; heart attack heart attack heart attack
m1/06 m1/07 p/17 a2/20 ph/05 :: chest pain
p/16 m1/07 ph/04 ob/04 a2/21 pd/23 :: hypertension ; htn ; hypertention ; hypert ; stages of hypertension
f/06 p/16 m1/07 :: bp ; normal blood pressure ; normal bp range
f/06 pd/04 ob/11 a2/20 :: normal heart rate ; normal heart rate range
p/14 p/18 a2/20 :: what is preload ; difference between preload and afterload ; cardiac cycle
m1/07 cc/06 ph/05 p/17 a2/20 pd/23 :: ecg rhythms ; tachycardi ; v tach ; svt ; difference between afib and aflutter
m1/07 cc/06 ph/05 p/37 :: afib
m1/07 p/15 ob/10 a2/21 p/12 a1/09 :: dvt ; risk factors for dvt ; homans sign ; diagnosis of dvt
m1/07 p/15 a2/21 :: difference between arterial and venous ulcers ; difference between pad and pvd
p/18 m2/10 cc/05 pd/23 :: shock ; types of shock ; shock treatment
m2/10 p/18 cc/09 pd/23 ob/12 pd/08 :: sepsis ; septic shock ; early signs of sepsis ; priority care for sepsis ; sepsis bundle first hour ; sepsis one hour bundle ; difference between sepsis and septic shock
pd/23 :: kawasaki ; kawasaki disease
m1/06 m1/07 m1/08 m1/09 m1/10 m1/01 m2/04 p/14 p/17 p/18 a2/20 pd/23 :: med surg heart
cc/01 :: cvp ; normal cvp
# lungs
m1/05 p/20 pd/21 a2/23 :: pnemonia ; nursing interventions for pneumonia ; diagnosis of pneumonia
m1/04 p/21 f/08 a2/23 ph/07 :: copd ; nursing interventions for copd ; nursing diagnosis for copd ; patho of copd ; difference between asthma and copd
m1/04 pd/21 p/21 ph/07 a2/23 :: asthma ; asma
m1/05 p/20 f/03 pd/21 pd/06 ph/11 a2/23 :: tb ; diagnosis of tb ; isolation precautions tb ; tb test ; diagnosis for tuberculosis
m1/05 p/21 :: pulmonary embolism ; diagnosis of pe
cc/03 m1/05 p/21 pd/21 :: ards
m1/05 p/21 a2/23 cc/05 cc/03 :: chest tube ; chest tubes ; chest tube care
f/08 pd/20 a2/23 cc/02 m1/04 :: trach ; tracheostomy ; trach care ; tracheostomy suctioning
f/08 m1/04 pd/20 :: oxygen therapy ; late signs of hypoxia ; first signs of hypoxia ; difference between nasal cannula and venturi mask
f/06 f/08 m1/04 p/19 :: normal oxygen saturation ; normal o2 level ; oxygen levels
cc/02 :: ventilator ; ventilator settings ; vent alarms ; i:e
pd/21 p/20 a2/23 :: croup ; nursing care for a child with croup ; epiglottitis ; difference between croup and epiglottitis
pd/21 p/20 pd/06 :: rsv
pd/21 a2/24 :: cystic fibrosis ; diet for cystic fibrosis
pd/06 p/20 a2/22 :: covid
# kidney and urinary
m1/08 p/24 pd/26 cc/10 a2/25 :: aki ; kidney failure ; dialysis ; hemodialysis ; difference between aki and ckd ; difference between hemodialysis and peritoneal dialysis
p/24 m1/08 pd/26 p/22 :: stages of ckd
f/10 p/24 m1/08 pd/26 :: diet for renal failure ; diet for ckd ; renal diet
m1/08 p/23 pd/26 a2/25 :: uti ; diagnosis of uti
p/33 m1/08 a2/26 a2/25 :: bph
a2/25 p/22 :: nephron
f/11 f/03 p/25 :: catheter ; foley ; foley care ; foley catheter care
# stomach, bowel, liver
m1/09 p/27 pd/22 ph/10 a2/24 :: gerd ; diet for gerd
m1/10 p/27 pd/22 a2/24 :: ibd ; crohns ; crohn's ; crohns vs ulcerative colitis ; difference between crohns and ulcerative colitis ; apendicitis ; abdominal pain appendicitis position
m1/09 p/27 cc/10 :: gi bleed
pd/22 ph/10 p/27 a2/24 :: diarhea
p/28 m1/10 a2/24 cc/10 :: liver ; cirrhosis ; diet for cirrhosis ; diet for liver disease
p/28 m1/10 :: position for paracentesis
p/28 m1/10 ob/05 a2/24 pd/22 :: hepatitis b ; difference between hepatitis a and b
m1/10 p/28 a2/24 cc/10 :: pancreatitis ; pancreatitus ; cullen sign ; diet for pancreatitis ; diagnosis of pancreatitis
m1/10 f/11 pd/20 pd/22 p/27 :: colostomy
f/10 m1/09 p/29 pd/20 pd/22 :: tpn
f/10 m1/09 pd/20 :: enteral feeding ; ng tube ; ng tube placement
f/10 p/24 :: therapeutic diet ; therapeutic diets ; types of diets
pd/22 a2/24 :: pyloric stenosis
pd/22 p/04 a1/04 :: cleft lip
# nerves and brain
m2/04 p/37 a2/15 :: stroke ; cva ; tia ; symptoms of stroke ; sings of stroke ; stroke care ; nursing care for stroke ; positioning after stroke ; difference between ischemic and hemorrhagic stroke
m2/03 p/37 cc/08 pd/27 :: signs of increased icp ; normal icp ; icp levels ; meningitis ; menigitis
p/37 pd/27 m2/03 :: gcs ; glasgow coma scale ; glascow coma scale ; levels of consciousness ; level of consciousness ; altered level of consciousness
m2/04 p/37 pd/27 f/04 ph/12 cc/08 :: siezure ; siezures ; seizure precautions
pd/27 m2/03 :: kernig sign ; brudzinski
p/38 m2/05 ph/12 a2/15 :: parkinsons ; myasthenia gravis
m2/05 a2/14 pd/30 p/38 :: guillain barre
m2/05 a2/13 p/38 :: ms ; multiple sclerosis ; difference between ms and myasthenia gravis
a2/15 p/36 :: cranial nerves
a2/13 a1/10 p/36 p/01 a2/20 :: action potential
pd/27 a2/15 :: hydrocephalus
mh/09 p/37 ph/12 a2/15 :: alzheimers ; difference between delirium and dementia
a2/17 p/40 :: cataracts ; glaucoma ; difference between cataracts and glaucoma
# bones, joints, skin
p/43 a1/09 m2/08 :: rheumatoid arthritis ; ra ; gout ; diet for gout ; difference between osteoarthritis and rheumatoid arthritis ; difference between ra and oa
p/43 m2/07 p/10 a2/22 pd/29 :: sle ; lupus
m2/08 a1/08 p/42 a1/09 :: hip fracture ; post op care hip replacement
m2/08 pd/29 p/42 :: cast care
m2/08 p/42 a1/12 pd/29 p/15 :: compartment syndrome
a1/06 a1/07 a1/08 p/41 :: bones
a1/10 a1/11 a1/12 :: muscles
f/11 m2/09 p/44 p/15 :: pressure ulcers ; pressure ulcer stages ; stages of pressure injury
f/11 p/09 pd/31 :: wound care
m2/09 p/44 pd/31 a1/05 :: burns
# blood and immune
p/13 a2/19 pd/24 :: anemia ; anaemia ; sickle cell ; sickle cell anemia levels ; diagnosis of anemia
pd/24 p/13 a2/19 pd/10 ph/15 p/04 :: iron ; iron level
a2/19 m2/07 :: blood types ; difference between blood types
m2/07 pd/24 a2/19 :: blood transfusion ; blood transfusions ; blood transfusion reaction
m2/07 p/10 pd/24 a2/22 :: hiv ; difference between hiv and aids
p/05 m2/06 pd/25 :: cancer ; difference between benign and malignant
# mental health
mh/06 :: alcohol withdrawal ; stages of alcohol withdrawal
mh/03 ph/13 :: bipolar ; bipolar disorder ; diagnosis of bipolar
mh/04 :: schizophrenia ; schizophenia ; schizofrenia ; difference between positive and negative symptoms
mh/02 mh/03 mh/10 pd/16 :: suicide ; suicide precautions
mh/01 pd/04 :: therapeutic communication ; therapeutic communication techniques
mh/01 :: defense mechanisms ; therapeutic relationship
mh/05 p/07 :: ptsd ; diagnosis of ptsd
mh/05 :: levels of anxiety ; anxiety levels
mh/08 p/29 pd/16 :: difference between anorexia and bulimia
# pregnancy and newborn
ob/04 a2/26 :: preeclampsia ; pre-eclampsia ; preclampsia ; signs of preeclampsia ; diagnosis of preeclampsia
ob/10 ph/16 :: postpartum hemorrhage
ob/10 ob/05 pd/08 p/12 cc/09 :: hemorhage
ob/05 a1/04 a2/26 :: placenta previa ; placenta previa vs abruption ; difference between placenta previa and abruption
ob/06 a2/26 :: stages of labor ; labor stages ; true vs false labor ; signs of labor ; difference between true and false labor
ob/07 :: veal chop ; fetal heart rate ; fetal heart rate decelerations ; normal fetal heart rate ; difference between early and late decelerations
ob/01 :: positive signs of pregnancy
ob/03 a2/26 :: changes in pregnancy ; skin changes in pregnancy ; diet for pregnancy
ob/08 ob/06 :: c-section
ob/11 pd/07 :: apgar ; apgar score ; newborn ; normal newborn vital signs
ob/11 pd/08 p/28 pd/07 :: jaundice ; bilirubin levels
ob/09 pd/07 pd/09 pd/08 :: breastfeeding
ob/09 a2/26 :: postpartum changes
# children
pd/09 pd/03 pd/11 pd/12 :: developmental milestones ; milestones 6 months ; difference between infant and toddler milestones
pd/03 :: erikson ; erikson stages ; piaget ; levels of development
pd/06 pd/09 a2/22 ph/15 pd/15 :: immunization schedule ; vaccines ; vaccines for infants
pd/21 :: infant cpr
pd/21 pd/09 :: choking infant
pd/05 p/39 :: pain assessment in children
pd/04 ob/11 pd/07 :: normal pediatric vital signs
# fundamentals
f/06 pd/04 ob/11 :: vital signs ; vitals ; normal vital signs ; normal vital sign ranges ; normal respiratory rate
f/06 :: normal temperature ; normal temperature range
f/04 :: fall risk ; risk for falls ; fall precautions
f/04 mh/02 pd/20 :: restraints
f/03 pd/06 :: airborne precautions ; isolation precautions ; donning ; ppe order ; difference between airborne and droplet
f/03 f/11 pd/20 :: sterile technique
f/02 :: delegation ; delegation uap lpn ; lpn ; difference between rn and lpn
f/01 :: sbar ; maslow ; priority patient to see first ; priority
f/12 cc/11 pd/17 pd/05 :: end of life care
a2/21 cc/01 pd/20 ph/14 f/10 :: picc ; picc line ; central line care
pd/07 pd/19 ob/09 :: discharge teaching
# body basics
a1/02 p/03 :: mitosis ; difference between mitosis and meiosis
a2/16 p/36 ph/02 :: difference between sympathetic and parasympathetic
a1/02 p/01 :: difference between osmosis and diffusion
a1/01 :: levels of organization
p/22 p/19 p/13 p/41 pd/05 :: age related changes
p/30 a2/18 :: hormone levels
f/12 p/41 a1/09 :: range of motion
# written after the first fix, before it was tried on them
p/06 m1/01 f/09 ph/14 :: critical potassium level ; what happens when potassium is too high ; range for sodium ; how to treat low sodium ; potassium values ; high calcium level ; low magnesium symptoms
a2/19 pd/24 p/13 :: low hemoglobin ; low hemoglobin level ; normal hematocrit ; hematocrit level
p/22 p/24 pd/26 m1/08 a2/25 :: high creatinine level ; elevated bun and creatinine ; normal gfr ; gfr levels
p/15 ph/05 :: cholesterol levels ; normal cholesterol ; ldl level
p/28 a2/24 m1/10 :: normal liver enzymes ; alt and ast levels
p/28 p/29 a2/19 f/10 :: albumin level
ph/01 mh/12 p/37 ph/12 pd/27 :: phenytoin level ; therapeutic range for phenytoin
ob/12 pd/08 m2/01 ob/11 :: normal newborn blood sugar ; newborn glucose level
ob/11 pd/07 pd/04 pd/23 :: normal newborn heart rate ; normal respirations newborn
m1/06 p/17 a2/20 :: troponin level ; diagnosis of mi ; ecg changes in mi
p/12 cc/09 pd/24 a2/19 :: diagnosis of dic ; d dimer levels
pd/21 a2/24 :: diagnosis of cystic fibrosis
f/10 pd/22 a2/24 m1/10 p/27 :: diet for celiac disease ; diet for crohns ; low sodium diet ; clear liquid diet
m1/08 p/23 p/24 pd/26 :: diet for kidney stones ; difference between nephrotic and nephritic syndrome ; diet for dialysis patients
m1/09 p/27 ph/10 :: difference between gastric and duodenal ulcer ; diet for peptic ulcer
p/28 m1/10 a2/24 :: diet for gallbladder disease ; difference between cholecystitis and pancreatitis
m1/03 :: preop teaching ; post op complications
m2/08 pd/29 p/42 a1/06 a1/09 :: types of fractures ; difference between strain and sprain
m2/08 pd/29 :: traction care
m2/05 a2/14 p/38 pd/30 p/25 :: autonomic dysreflexia ; levels of spinal cord injury
mh/04 ph/13 mh/12 :: difference between eps and nms ; clozapine monitoring ; positive symptoms of schizophrenia
mh/07 :: difference between borderline and antisocial ; cluster b personality
mh/03 mh/12 ph/13 f/10 :: diet for maoi ; tyramine foods
ob/03 ob/01 :: normal weight gain in pregnancy ; nutrition in pregnancy ; body changes in pregnancy
ob/04 ph/16 a2/26 :: difference between preeclampsia and eclampsia ; diagnosis of gestational diabetes
ob/09 ob/10 :: difference between lochia rubra and serosa ; fundal height after birth ; normal lochia
pd/21 p/20 :: difference between bronchitis and bronchiolitis
pd/23 p/04 p/17 :: tetralogy of fallot ; difference between asd and vsd
f/05 pd/20 m1/03 :: informed consent
cc/02 cc/03 pd/20 p/18 pd/21 :: difference between cpap and bipap
cc/02 :: low pressure alarm
cc/06 m1/07 :: difference between defibrillation and cardioversion
cc/01 :: normal map ; normal pulmonary artery wedge pressure
m1/02 p/06 :: normal co2 level ; normal bicarb ; normal hco3
f/03 pd/06 :: difference between contact and droplet precautions ; order for removing ppe
p/39 ph/03 f/06 pd/05 :: difference between acute and chronic pain ; pain levels
a2/19 p/12 m1/07 ph/06 :: normal clotting time ; ptt levels ; heparin levels ; inr range for warfarin
p/31 m2/02 a2/18 pd/28 p/16 :: diagnosis of cushings ; diet for addisons ; cortisol level
p/33 m1/08 a2/26 :: psa level ; diet for bph
m2/07 pd/06 p/10 a2/22 :: cd4 levels ; difference between active and passive immunity
p/08 a2/22 :: difference between innate and adaptive immunity ; types of immunity
a2/19 :: difference between rbc and wbc ; normal rbc
cc/01 p/14 p/18 a2/20 :: normal cardiac output ; normal ejection fraction
m1/01 f/09 pd/22 p/06 :: fluid volume deficit vs excess ; diet for fluid overload ; signs of fluid volume excess
m1/08 ph/14 p/06 p/22 a2/25 pd/26 f/11 :: normal urine output ; normal specific gravity
pd/04 pd/09 pd/03 pd/07 :: infant growth chart ; normal head circumference ; weight changes in infants
pd/13 :: lead level ; lead poisoning diagnosis
pd/28 pd/05 m2/01 p/32 :: diagnosis of type 1 diabetes in children
mh/08 p/29 pd/16 :: lab changes in anorexia ; diet for anorexia ; refeeding syndrome
mh/09 p/37 :: changes in dementia ; diet for alzheimers ; stages of dementia
mh/05 mh/12 ph/13 :: panic level anxiety ; difference between buspirone and benzodiazepines
m2/04 p/37 a2/15 :: difference between left and right brain stroke ; diet after stroke
m2/06 p/11 pd/24 a2/19 :: normal anc
m2/06 p/11 pd/25 ph/15 a2/19 :: neutropenic diet ; neutropenic precautions
m2/09 p/44 pd/31 :: burn degrees difference ; rule of nines ; diet for burns
m2/08 p/43 a1/06 p/41 :: osteoporosis diet ; calcium in bones
p/31 pd/28 a2/18 :: normal pth
p/31 pd/28 :: difference between hypoparathyroidism and hyperparathyroidism
f/04 pd/01 :: fire safety race ; disaster triage levels
f/12 :: cane vs walker ; difference between crutch gaits ; semi fowlers position
f/05 :: hipaa ; difference between assault and battery ; negligence
f/07 ph/01 ph/08 :: rights of medication administration ; routes of medication
ph/08 m2/01 p/32 pd/28 f/07 :: insulin injection sites
ob/02 a1/04 a2/26 :: fetal circulation changes ; amniotic fluid levels ; teratogens
ob/01 a2/26 :: normal fundal height
ob/01 :: difference between gravida and para ; diagnosis of pregnancy
ob/10 ob/09 mh/03 :: difference between baby blues and postpartum depression ; normal bleeding after birth
ph/02 a2/16 p/36 :: difference between adrenergic and cholinergic ; anticholinergic effects
ph/10 :: antiemetics ; difference between h2 blockers and ppis
cc/08 m2/03 pd/27 p/37 :: normal cerebral perfusion pressure ; high icp treatment
cc/09 p/12 pd/24 a2/19 :: dic lab values ; platelets in dic
a2/23 p/19 :: tidal volume normal ; normal pao2 ; lung volumes
# two more sets of phrases
p/06 m1/01 f/09 ph/14 :: diet for hyperkalemia ; potassium range ; calcium and phosphorus relationship ; treatment for low magnesium
m1/08 p/24 pd/26 cc/10 :: potassium levels in kidney failure ; bun creatinine changes in aki
p/32 m2/01 pd/28 :: diagnosis of dka ; hba1c normal range ; metabolic changes in diabetes
ph/05 p/17 m1/06 :: nitroglycerin teaching ; angina types
ph/05 cc/06 :: amiodarone ; adenosine for svt
p/17 a2/20 cc/05 :: cardiac tamponade signs ; difference between pericarditis and mi
p/15 cc/05 a2/21 :: aortic aneurysm ; difference between aneurysm and dissection
p/16 a2/21 ph/04 :: orthostatic hypotension ; raas
f/03 pd/06 p/20 :: ppe for tb ; ppe for chickenpox ; types of isolation
pd/21 m1/04 ph/07 p/21 :: peak flow levels ; inhaler technique ; asthma changes in lungs
p/19 a2/23 :: control of breathing ; gas exchange levels
m1/09 p/27 cc/10 pd/22 :: peptic ulcer diet ; upper gi bleed treatment
m1/10 p/27 a2/24 pd/22 :: diet for diverticulitis ; bowel obstruction signs
f/11 m1/10 :: ostomy care ; stoma normal color
p/43 a1/09 m2/08 :: osteoarthritis vs rheumatoid ; diagnosis of gout ; uric acid level
p/13 pd/24 a2/19 ph/15 :: iron deficiency anemia diet
p/13 a2/24 p/26 p/27 pd/10 ph/15 :: b12 deficiency
ob/03 p/13 :: hemoglobin changes in pregnancy
pd/24 a2/19 p/12 :: hemophilia ; diagnosis of hemophilia ; difference between hemophilia and von willebrand
p/11 pd/25 a2/19 :: leukemia lab values ; difference between leukemia and lymphoma
p/11 pd/25 a2/22 :: hodgkin vs non hodgkin
mh/10 pd/16 ph/13 :: adhd meds
mh/10 pd/16 :: diagnosis of adhd
mh/10 pd/18 :: autism ; levels of autism
mh/05 :: ocd interventions ; panic attack ; difference between fear and anxiety
mh/06 ph/03 :: opioid withdrawal ; opioid withdrawal levels
mh/03 mh/10 ph/13 :: depression diagnosis ; major depression
mh/11 pd/13 :: signs of abuse ; difference between abuse and neglect
ob/05 a1/04 a2/26 p/34 :: ectopic pregnancy ; types of abortion ; hcg levels
ob/08 m1/03 pd/05 :: epidural side effects
ob/08 ob/06 ob/07 :: prolapsed cord ; difference between shoulder dystocia and breech
ob/12 pd/08 :: preterm baby ; neonatal abstinence syndrome ; newborn respiratory distress
pd/23 :: difference between cyanotic and acyanotic heart defects ; blood pressure levels in coarctation
pd/29 a1/07 p/42 :: scoliosis ; diagnosis of hip dysplasia
pd/12 pd/14 pd/03 :: preschool development ; school age milestones ; types of play
pd/06 :: measles ; difference between measles and rubella ; normal vaccine reactions
a1/03 :: epithelial tissue types ; difference between connective and epithelial tissue
a1/10 a1/03 a2/20 :: difference between skeletal and cardiac muscle ; muscle contraction
a2/18 p/30 :: pituitary hormones ; difference between anterior and posterior pituitary ; negative feedback
cc/04 ph/02 :: vasopressors ; norepinephrine drip ; difference between dopamine and dobutamine
cc/07 :: ecmo ; difference between vv and va ecmo
pd/08 p/13 p/28 a2/24 pd/07 :: normal bilirubin level ; high bilirubin in newborn
p/15 ph/05 :: triglyceride levels ; difference between ldl and hdl
p/31 p/06 :: urine osmolality in diabetes insipidus
m2/10 p/18 p/06 p/01 :: lactate level ; lactic acid level
p/31 a2/18 p/30 pd/28 ph/09 m2/02 :: t4 levels ; normal t3 t4 ; levothyroxine ; levothyroxine teaching
p/27 m1/10 pd/22 a2/24 :: diet for ulcerative colitis ; celiac disease diet
p/43 p/23 a1/09 :: low purine diet ; diet for gout attack
pd/08 p/04 :: diet for pku ; pku
p/31 pd/28 a2/18 :: pheochromocytoma ; diagnosis of pheochromocytoma
p/28 m1/10 a2/24 pd/22 ph/10 :: hepatic encephalopathy ; diet for ascites ; ascites ; difference between cirrhosis and hepatitis
p/21 a2/23 m1/05 cc/03 :: tension pneumothorax ; difference between pneumothorax and hemothorax
ph/07 ph/01 p/21 :: theophylline level ; therapeutic theophylline level
p/10 m2/07 ph/01 m2/10 a2/22 pd/06 :: anaphylaxis ; treatment for anaphylaxis
p/17 pd/23 a2/20 :: endocarditis ; difference between endocarditis and pericarditis ; mitral valve stenosis
a1/05 p/44 pd/31 :: melanoma ; abcde of melanoma
a2/17 p/40 pd/21 :: otitis media ; acute otitis media
pd/22 a2/24 :: intussusception ; hirschsprung
a2/25 pd/26 p/23 :: nephrotic syndrome ; glomerulonephritis ; diet for nephrotic syndrome
p/40 :: macular degeneration ; difference between macular degeneration and glaucoma
p/38 a2/14 :: als ; huntingtons disease
p/44 pd/31 :: impetigo ; scabies ; difference between impetigo and scabies
p/18 a2/18 m1/06 p/16 :: bnp ; normal bnp ; bnp level
p/06 m1/01 f/09 ph/14 pd/22 :: potassium level range normal ; levels of sodium ; hypokalemia range ; magnesium normal value ; ecg changes hypocalcemia ; hypercalcemia ecg ; difference between isotonic and hypotonic
p/13 pd/24 a2/19 :: low hgb ; diet for anemia ; difference between sickle cell trait and disease
m1/07 cc/06 p/17 ph/05 :: ecg changes in afib ; difference between svt and v tach
p/38 m2/05 a2/15 :: diet for parkinsons ; difference between parkinsons and ms
m1/02 p/06 :: normal pco2 ; difference between respiratory acidosis and alkalosis ; compensated vs uncompensated
m1/04 p/21 :: diet for copd ; oxygen level for copd
# words that usually only narrow a search, where they are the topic: kinds of diet
f/10 :: foods high in fiber ; what foods are high in fiber ; diet high in fiber ; foods rich in fiber ; foods with fiber ; foods high in fat ; foods low in fat ; foods low in sodium ; foods high in sodium ; diet low in salt ; diet low in fat ; foods high in cholesterol ; foods low in potassium ; foods high in phosphorus ; diet high in protein ; foods that are high in fiber
f/10 p/06 m1/01 f/09 p/31 p/41 a2/18 :: foods high in calcium
m1/01 m1/02 p/06 p/12 pd/24 a2/19 f/09 :: lab values cheat sheet ; labs normal and abnormal ; lab values that are critical ; panic values ; normal lab values cheat sheet ; lab values chart ; nclex lab values list
f/10 :: high fiber diet ; high fiber foods ; low residue diet ; diabetic diet ; cardiac diet ; low fat diet ; low protein diet ; bland diet ; high fibre diet ; low fiber diet ; low fat foods ; low salt diet ; low sodium foods ; high sodium foods ; low potassium diet ; full liquid diet ; full liquids ; clear liquids ; liquid diet ; soft diet ; mechanical soft diet ; regular diet ; heart healthy diet ; low cholesterol diet ; kidney diet ; renal diets ; types of therapeutic diets ; low phosphorus diet ; what is a low residue diet ; foods on a clear liquid diet ; advancing diet after surgery ; special diets ; diet ; diets ; fiber rich foods ; dietary fiber ; high fiber ; low fiber foods ; soft foods ; diabetic diet foods ; low residue diet for crohns ; vegan diet
f/10 p/27 a2/24 :: gluten free diet ; gluten free foods
f/10 p/21 m1/04 m2/09 pd/31 pd/21 p/44 pd/30 :: high protein diet ; high calorie diet ; high protein foods
f/10 p/32 m2/01 pd/28 :: carb controlled diet ; low carb diet ; diabetic foods
f/10 p/24 m1/08 :: low potassium foods ; restricted protein diet
p/16 m1/07 pd/23 f/10 :: dash diet
p/43 p/23 a1/09 f/10 :: high purine foods ; gout diet
p/13 pd/09 pd/10 pd/24 a2/19 f/10 :: iron rich foods ; high iron foods
mh/03 mh/12 ph/13 p/38 f/10 :: low tyramine diet ; high tyramine foods
ph/06 p/12 m1/07 f/10 :: vitamin k foods
p/27 pd/16 p/38 f/10 :: diet for constipation ; high fiber diet for constipation
p/16 m1/07 pd/23 ph/04 f/10 :: diet for hypertension ; diet for high blood pressure
# the same, for labs
m1/01 m1/02 p/06 p/12 p/22 pd/24 a2/19 f/09 pd/26 :: abnormal lab values ; critical lab values ; high lab values ; low lab values ; abnormal labs ; critical labs ; elevated labs ; elevated lab values ; high labs ; low labs ; important lab values ; common lab values ; key lab values ; abnormal lab results ; critical values ; lab results ; lab tests ; adult lab values ; therapeutic lab values ; serum lab values ; what are critical lab values ; lab values to know ; most important lab values
pd/24 pd/26 :: pediatric lab values
p/24 m1/08 p/22 pd/26 a2/25 p/23 :: renal labs ; kidney lab values
p/28 m1/10 a2/24 ob/04 :: liver labs ; liver function tests ; elevated liver enzymes
p/12 a2/19 pd/24 ph/06 m1/07 :: clotting labs ; coagulation lab values
# the same, for the other words of that kind (level, range, normal, critical, stage, position, test, control, care ...)
mh/05 :: panic attacks ; severe level of anxiety
m2/03 p/37 pd/27 :: consciousness level ; change in level of consciousness ; neuro assessment
m1/02 p/06 cc/02 cc/03 :: abg values ; normal abg
a2/17 :: value of pain
ph/14 f/09 m1/01 a2/19 :: normal saline
ob/11 pd/07 ob/12 :: normal newborn ; newborn assessment ; normal newborn findings
f/12 a1/09 p/41 pd/29 :: passive range of motion ; range of motion exercises
f/11 p/44 m2/09 f/12 :: position changes for pressure injury
p/02 a1/02 p/05 :: cell changes
ph/01 mh/12 ph/12 :: therapeutic index ; drug toxicity ; adverse reactions
p/30 pd/27 :: diagnostic tests ; diagnostic procedures
m1/03 :: before surgery ; after surgery ; during surgery ; preoperative teaching
f/12 cc/11 :: care after death ; after death care
ob/08 ph/16 ob/06 :: pain relief during labor
ob/04 ob/05 ob/01 :: high risk pregnancy
ob/12 pd/08 :: high risk newborn ; low birth weight
cc/01 cc/02 cc/04 :: critical care ; hemodynamic monitoring
f/01 pd/01 :: critical thinking ; steps of the nursing process ; nursing process ; priority setting
p/22 p/24 pd/26 m1/08 a2/25 :: serum creatinine
p/10 :: serum sickness
p/37 cc/08 p/31 p/06 m1/01 :: serum osmolality
a2/19 m2/07 pd/24 ob/01 :: blood type
f/12 :: stages of grief ; complications of immobility
ob/07 :: late decelerations ; early decelerations ; fetal monitoring
ob/06 p/07 a2/26 :: first stage of labor
ob/01 ob/02 ob/03 :: first trimester
f/12 p/21 cc/03 pd/21 :: prone position
f/12 f/08 p/20 cc/02 f/10 m1/04 :: high fowlers position
pd/19 pd/07 f/02 ob/09 m1/03 :: discharge planning ; discharge instructions
f/04 pd/13 :: first aid
f/07 ph/01 pd/20 :: injection technique
pd/09 pd/10 p/10 :: food allergies
mh/03 pd/11 pd/09 p/37 mh/09 :: finger foods
f/05 :: charting ; nurse practice act
mh/06 pd/16 :: substance use
f/04 mh/02 pd/20 :: restraint use
p/22 a2/25 p/24 pd/26 :: kidney function
p/32 m2/01 pd/28 f/10 ph/08 :: carb counting
p/20 f/07 pd/20 pd/21 p/10 :: tb skin test
ph/16 pd/16 :: birth control
f/03 pd/06 pd/20 pd/21 :: infection control
ph/07 m1/04 p/21 pd/21 :: asthma attack
pd/06 :: communicable diseases
mh/08 p/29 pd/16 :: eating disorders
mh/07 :: personality disorders
mh/12 p/29 p/32 ph/13 mh/04 :: metabolic syndrome
p/44 pd/31 m2/09 a1/05 :: skin conditions
p/08 a2/22 p/10 :: immune system
mh/04 :: positive symptoms
mh/06 ph/03 :: withdrawal symptoms ; opioid overdose
mh/11 :: crisis intervention
pd/18 :: early intervention
f/05 mh/02 f/07 pd/20 :: right to refuse treatment
pd/05 f/06 ph/03 p/39 :: pain management
f/12 cc/11 pd/17 :: palliative care
ob/10 :: postpartum complications
mh/02 :: suicide risk
f/05 mh/02 f/07 :: client rights
# added 26 December 2026: minerals and lab words, drug names that contain one, infection control
f/03 :: infection prevention ; preventing infection ; infection control measures ; infection prevention and control
f/10 :: calcium rich foods ; foods rich in calcium ; diet high in calcium
p/06 m1/01 f/09 :: calcium ; ca ; low calcium ; high calcium ; serum calcium ; sodium ; magnesium ; phosphorus ; mag
p/06 ph/14 a1/06 a2/25 :: phosphate
pd/24 p/13 a2/19 :: iron levels ; low iron
m2/01 p/32 pd/28 a2/18 cc/05 :: glucose ; high glucose ; serum glucose
ph/04 p/16 :: calcium channel blocker ; calcium channel blockers ; calcium channel ; ccb ; ccbs
ph/04 :: potassium sparing diuretics ; potassium sparing
ob/04 ph/16 ph/14 :: mag sulfate
`;
/* the order matters: [searches, chapter that must be the first result ('' = any), chapters that must come before..., ...these]. A chapter of the page's own course may be first */
const ORDER = [
  ['calcium ; ca ; calcium level ; calcium levels ; low calcium ; high calcium', '', 'p/06 m1/01 p/41 p/31', 'ph/04 p/16'],
  ['potassium ; k ; potassium level', '', 'p/06 m1/01', 'ph/04'],
  ['magnesium ; mg ; magnesium level', '', 'p/06 m1/01', 'ph/16 ph/14'],
  ['sodium ; na ; sodium level', '', 'm1/01 p/06', 'ph/14'],
  ['phosphorus ; phosphate', '', 'p/06', 'ph/14'],
  ['iron ; iron level', '', 'pd/24', 'p/27 p/34'],
  ['calcium channel blocker ; calcium channel blockers ; ccb', '', 'ph/04', 'p/06 m1/01 p/41'],
  ['heparin antidote ; warfarin antidote ; antidote for warfarin ; heparin reversal', 'ph/06', 'ph/06 p/12', ''],
  ['tpa ; clot buster', 'ph/06', 'ph/06 m2/04', ''],
  ['tpa stroke ; tpa for stroke', 'm2/04', 'm2/04 ph/06', ''],
  ['infection control ; infection prevention ; preventing infection', 'f/03', '', ''],
  ['foods high in calcium ; foods rich in calcium', 'f/10', 'f/10', 'p/06 m1/01 p/41 p/31 ph/14']
];
/* searched for by students, but the notes have no section on it: shown as "not in the notes", never counted as a pass */
const NOT_IN_NOTES = ['levels of prevention', 'hourly rounding', 'nclex', 'ngn', 'pizza', 'side effects', 'care', 'signs', 'nurse', 'assessment', 'teaching', 'nursing care', 'nursing interventions'];
/* must not break, and must not bring the wrong kind of answer */
const JUNK = ['qwertyuiop', '!!!', '???', '&&', '<script>alert(1)</script>', '"><svg onload=alert(1)>', "' or 1=1 --", '\\', '(.*)+$', '[a-z', '%00', '%', 'the', 'of the', 'zebra unicorn', 'zzzz', 'constructor', 'toString', '__proto__', 'hasOwnProperty', 'constructor signs', 'level', 'levels', 'normal', 'normal level', 'difference between', 'range', 'changes', 'a'.repeat(3000)];
/* a lab or illness search must never lead with these: [words in the search, chapter that must not be in the first 3] */
const NEVER = [[/\b(potassium|calcium|magnesium|sodium|creatinine|bun|hemoglobin|platelet|glucose|inr)\b/, 'mh/05'], [/kalemia/, 'ob/03'], [/thyroid/, 'p/05'], [/thyroid/, 'a1/03']];

const full = (a) => a === 'tool' ? a : SHORT[a.split('/')[0]] + '/' + (/^\d/.test(a.split('/')[1]) ? 'chapter-' : '') + a.split('/')[1];
const list = [];
CASES.split('\n').forEach((l) => { if (!l || l[0] === '#') return; const [ok, qs] = l.split(' :: '); qs.split(' ; ').forEach((q) => list.push([q, ok.split(' ').map(full)])); });

ORDER.forEach(([qs, top, before, after]) => qs.split(' ; ').forEach((q) => list.push(['order: ' + q, (before + ' ' + top).split(' ').filter(Boolean).map(full), 1])));

/* runs the real search code of a site folder, without a browser */
function open(site, course) {
  const at = '\n  function setText(', own = path.join(site, 'js', 'topic-search.js'), src = fs.readFileSync(fs.existsSync(own) ? own : path.join(site, 'js', 'ngn-links.js'), 'utf8'); /* before 26 December 2026 the search was in ngn-links.js */
  if (src.split(at).length !== 2) throw new Error('topic search test: cannot find the search code in ' + site);
  const box = { location: { pathname: '/' + course + '/' }, document: {}, window: {} }; vm.createContext(box);
  vm.runInContext(src.replace(at, '\n  globalThis.T = { ready: ready, search: search, key: key, tool: typeof toolFor === "function" ? toolFor : function (q) { return typeof MATH !== "undefined" && MATH.test(key(q)); } }; return;' + at), box);
  const T = box.T; T.ready(JSON.parse(fs.readFileSync(path.join(site, 'js', 'topic-index.json'), 'utf8')));
  /* same order as the page: the study tool, when one is offered, is the first result */
  return (q) => (T.tool(q) ? ['tool'] : []).concat(T.search(q).list.map((r) => r.c.url.slice(1, -1)));
}
function check(site) {
  const fail = {}, broken = [];
  PAGES.forEach((page) => {
    const find = open(site, page);
    list.forEach(([q, ok, order]) => { if (order) return; const got = find(q).slice(0, 3); if (!got.some((g) => ok.includes(g))) { (fail[q] = fail[q] || []).push([page, got]); }
      NEVER.forEach(([re, ch]) => { if (re.test(q) && got.includes(full(ch))) broken.push(page + ': "' + q + '" shows ' + full(ch)); }); });
    JUNK.concat(NOT_IN_NOTES).forEach((q) => { try { if (!Array.isArray(find(q))) throw new Error('no list'); } catch (e) { broken.push(page + ': "' + q.slice(0, 40) + '" ' + e.message); } });
    ORDER.forEach(([qs, top, before, after]) => qs.split(' ; ').forEach((q) => {
      const got = find(q), at = (c) => { const i = got.indexOf(full(c)); return i < 0 ? 999 : i; }, L = (s) => s.split(' ').filter(Boolean);
      const bad = (top && got[0] !== full(top)) || L(before).some((b) => at(b) === 999) || L(before).some((b) => L(after).some((a) => at(a) < at(b)));
      if (bad) (fail['order: ' + q] = fail['order: ' + q] || []).push([page, got.slice(0, 6)]);
    }));
  });
  return { fail, broken };
}
/* each version in its own process, so three take no longer than one */
const run = (site) => new Promise((ok, no) => { let o = ''; const p = spawn(process.execPath, [__filename, '--json', site], { stdio: ['ignore', 'pipe', 'inherit'] }); p.stdout.on('data', (d) => { o += d; }); p.on('close', (c) => c ? no(new Error('failed on ' + site)) : ok(JSON.parse(o))); });

async function main() {
  const args = process.argv.slice(2), all = args.includes('--all'), sites = args.filter((a) => a.slice(0, 2) !== '--').map((a) => path.resolve(a));
  if (args.includes('--json')) { process.stdout.write(JSON.stringify(check(sites[0]))); return; }
  if (!sites.length) sites.push(path.join(__dirname, '../../statrn-site'));
  if (new Set(list.map((x) => x[0])).size !== list.length) { const s = new Set(); console.error('a phrase is listed twice: ' + list.map((x) => x[0]).filter((q) => s.has(q) || !s.add(q)).join(', ')); process.exit(1); }
  list.forEach(([q, ok]) => ok.forEach((c) => { if (c !== 'tool' && !fs.existsSync(path.join(__dirname, '../../statrn-site', c, 'index.html'))) { console.error('no such chapter: ' + c + ' (' + q + ')'); process.exit(1); } }));
  const R = await Promise.all(sites.map(run)), last = R[R.length - 1], n = list.length, bad = (x) => Object.keys(x.fail).length, pass = n - bad(last);
  R.forEach((r, i) => console.log(sites[i] + ': ' + (n - bad(r)) + ' of ' + n + ' phrases pass (' + ((n - bad(r)) / n * 100).toFixed(1) + '%) on ' + PAGES.length + ' course pages' + (r.broken.length ? ', ' + r.broken.length + ' guards failed' : '')));
  list.forEach(([q, ok]) => {
    const f = R.map((r) => r.fail[q]); if (!(all ? f.some(Boolean) : f[f.length - 1])) return;
    console.log((f[f.length - 1] ? 'FAIL ' : 'fixed ') + '"' + q + '"' + (R.length > 1 ? ' [' + f.map((x) => (x ? 'x' : 'ok')).join(' ') + ']' : '') + ' wants ' + ok.join(', ') + (f[f.length - 1] ? '\n     got ' + f[f.length - 1].map((x) => x[0] + ': ' + (x[1].join(', ') || 'nothing')).join('\n         ') : ''));
  });
  const worse = list.filter(([q]) => last.fail[q] && R.slice(0, -1).some((r) => !r.fail[q])).map((x) => x[0]);
  if (R.length > 1) console.log('worse than an earlier version: ' + (worse.join('; ') || 'none'));
  last.broken.forEach((b) => console.log('GUARD ' + b));
  process.exit(pass / n < GOAL || worse.length || last.broken.length ? 1 : 0);
}
module.exports = { open, list, check };
if (require.main === module) main().catch((e) => { console.error(e.message); process.exit(1); });
