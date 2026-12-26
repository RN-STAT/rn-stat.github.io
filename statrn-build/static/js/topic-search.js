/* STAT-RN: "Find a topic in any course". The one search on the site: its words, its ranking and its boxes.
 * Course pages load this file at once, for the box above their chapters. The home page and the menu (every page with the menu)
 * load it on first use, from the small loader in Header.dc.html.
 * Test after any change: node statrn-build/tools/topic-search-test.js */
(function () {
  'use strict';
  if (window.STATRN_FIND) return;
  var CSS = '.crs-find{display:flex;flex-direction:column;gap:6px;margin-top:4px;scroll-margin-top:88px}.crs-find-l{font-size:14px;font-weight:600;color:#0F1B2D}' +
    '.crs-find input{width:100%;min-height:48px;padding:0 14px;border:1.5px solid #8A94A3;border-radius:10px;background:#fff;color:#0F1B2D;font:inherit;font-size:16px;box-sizing:border-box}.crs-find input:focus-visible{outline:3px solid #1F5FA8;outline-offset:2px}' +
    '.crs-find-n{margin:0;min-height:0;font-size:14px;color:#3A4657}' +
    '.crs-find-r{display:flex;flex-direction:column;gap:12px}.crs-res{margin:4px 0 0;padding:0;list-style:none;border:1px solid #E1E5EB;border-radius:10px;background:#fff;overflow:hidden}.crs-res li+li{border-top:1px solid #EEF1F5}' +
    '.crs-r{display:flex;flex-direction:column;gap:2px;padding:9px 16px;min-height:44px;box-sizing:border-box;color:#0F1B2D;text-decoration:none;line-height:1.35;overflow-wrap:anywhere}.crs-r:hover{background:#F7F8FA}.crs-r:focus-visible{outline:3px solid #C8102E;outline-offset:-3px}' +
    '.crs-r-c{font-size:13px;font-weight:600;color:#5B6676}.crs-r-t{font-size:16px;font-weight:600}.crs-r-w{font-size:14px;color:#3A4657}' +
    '.crs-b{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border:1.5px solid #C5CCD6;border-radius:10px;background:#fff;color:#0F1B2D;font:inherit;font-size:15px;font-weight:600;text-decoration:none;cursor:pointer;box-sizing:border-box}.crs-b:hover{border-color:#C8102E}.crs-b:focus-visible{outline:3px solid #C8102E;outline-offset:2px}' +
    '.crs-find .crs-find-r .crs-none>p{color:#0F1B2D!important}' + /* the home page colours its first line red */
    '.crs-none{padding:16px;border:1px solid #E1E5EB;border-radius:10px;background:#fff;display:flex;flex-direction:column;gap:12px}.crs-none p{margin:0;font-size:16px;line-height:1.5;color:#0F1B2D;overflow-wrap:anywhere}.crs-none-r{display:flex;flex-wrap:wrap;gap:8px}' +
    '.crs-unit-s{display:flex;align-items:center;gap:10px;min-height:44px;margin-top:8px;cursor:pointer;list-style:none;border-radius:8px}.crs-unit-s::-webkit-details-marker{display:none}' +
    '.crs-unit-s::before{content:"";flex:none;width:8px;height:8px;border-right:2px solid #B3192E;border-bottom:2px solid #B3192E;transform:rotate(-45deg);transition:transform .15s}.crs-unit[open]>.crs-unit-s::before{transform:rotate(45deg)}' +
    '.crs-unit-s:focus-visible{outline:3px solid #C8102E;outline-offset:2px}.crs-unit-n{margin-left:auto;font-size:13px;color:#5B6676;white-space:nowrap}@media (prefers-reduced-motion:reduce){.crs-unit-s::before{transition:none}}' +
    '.crs-p{position:fixed;inset:0;height:100%;z-index:1100;display:flex;justify-content:center;align-items:flex-start;padding:72px 24px 24px;box-sizing:border-box;background:rgba(15,27,45,.55);font-family:Inter,system-ui,sans-serif;color:#0F1B2D;color-scheme:light}' +
    '.crs-p-c{position:relative;display:flex;width:100%;max-width:640px;max-height:100%;box-sizing:border-box;border-radius:16px;background:#F7F8FA;box-shadow:0 24px 60px rgba(15,27,45,.35);overflow:hidden}.crs-p .crs-find{flex:1;min-width:0;min-height:0;margin:0;padding:18px 20px 20px;gap:10px}.crs-p .crs-find-l{display:flex;align-items:center;min-height:44px;margin-right:52px;font-family:"Space Grotesk",sans-serif;font-size:20px;line-height:1.2}' +
    '.crs-p .crs-find input,.crs-p .crs-find-n{flex:none}.crs-p .crs-find-r{min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.crs-p .crs-find-r>*{flex:none}.crs-p-x{position:absolute;top:18px;right:14px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;padding:0;border:1px solid #C5CCD6;border-radius:10px;background:#fff;color:#0F1B2D;cursor:pointer}.crs-p-x:focus-visible{outline:3px solid #C8102E;outline-offset:2px}' +
    'html.statrn-dark .crs-p{background:rgba(255,255,255,.62)}html.statrn-dark .crs-p-c{box-shadow:none;border:1px solid #C5CCD6}' + /* dark mode turns colours around */
    '@media (max-width:760px){html .crs-p,html.statrn-dark .crs-p{padding:0;background:#F7F8FA}html .crs-p-c,html.statrn-dark .crs-p-c{max-width:none;height:100%;border:0;border-radius:0;box-shadow:none}.crs-p .crs-find{padding:12px 16px calc(12px + env(safe-area-inset-bottom))}.crs-p-x{top:12px;right:16px}}';

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }

  var unitState = {}, unitPath = '';
  function units() {
    var list = document.querySelectorAll('details.crs-unit');
    if (!list.length) return;
    if (unitPath !== location.pathname) { unitPath = location.pathname; unitState = {}; }
    var total = document.querySelectorAll('details.crs-unit li').length, long = total > 20;
    Array.prototype.forEach.call(list, function (d, i) {
      var h = d.querySelector('summary h3'), key = h ? h.textContent : String(i), n = d.querySelectorAll('li').length;
      var sm = d.querySelector('summary');
      if (sm && !sm.querySelector('.crs-unit-n')) sm.appendChild(el('span', 'crs-unit-n', n + (n === 1 ? ' chapter' : ' chapters')));
      if (!(key in unitState)) unitState[key] = !long || i === 0;
      if (!findQ.trim() && d.open !== unitState[key]) d.open = unitState[key];
      if (sm && !sm.__u) { sm.__u = 1; sm.addEventListener('click', function () { setTimeout(function () { if (!findQ.trim()) unitState[key] = d.open; }, 0); }); }
    });
  }

  /* ---- the search: titles first, then headings, then key terms, in every course ----
   * js/topic-index.json is made by statrn-build/tools/topic-index.js from the free chapter pages.
   * It loads when the student first uses a box. Without it, the chapter titles on a course page are still searched. */
  var IDX = '/js/topic-index.json?v=__TOPIC_V__';
  var findQ = '', findAll = false, topics = null, loading = false, failed = false, vocab = Object.create(null), sayT = null, backTo = 0;
  /* short form or everyday name -> the words the notes use */
  var SHORT = {
    tpa: 'alteplase|thrombolytic', tenecteplase: 'thrombolytic|alteplase', 'clot buster': 'thrombolytic|alteplase', 'clot busting': 'thrombolytic|alteplase',
    lab: 'lab value|laboratory', pt: 'physical therapy|prothrombin', donning: 'putting on|ppe', doffing: 'taking off|ppe', 'vital sign': 'vital', 'drug calculation': 'medication safety|dosage', 'dosage calculation': 'medication safety|dosage', 'dose calculation': 'medication safety|dosage', 'medication calculation': 'medication safety|dosage',
    htn: 'hypertension', 'high bp': 'hypertension', bp: 'blood pressure', dka: 'diabetic ketoacidosis', hhs: 'hyperosmolar', dm: 'diabetes', t1dm: 'type 1 diabetes|type 1', t2dm: 'type 2 diabetes|type 2',
    k: 'potassium', na: 'sodium', ca: 'calcium', mg: 'magnesium', phos: 'phosphate|phosphorus', 'low potassium': 'hypokalemia', 'high potassium': 'hyperkalemia', 'low sodium': 'hyponatremia', 'high sodium': 'hypernatremia',
    chf: 'heart failure|hf', hf: 'heart failure|chf', mi: 'myocardial infarction|heart attack|acute coronary syndrome', 'heart attack': 'myocardial infarction|mi', stemi: 'myocardial infarction|mi', cad: 'coronary artery disease', acs: 'acute coronary syndrome', afib: 'atrial fibrillation|a fib', 'a fib': 'atrial fibrillation|afib', vfib: 'ventricular fibrillation|v fib', ekg: 'ecg', ecg: 'ekg',
    copd: 'chronic obstructive pulmonary disease|emphysema', pe: 'pulmonary embolism', dvt: 'deep vein thrombosis|venous thromboembolism|vte', tb: 'tuberculosis', ards: 'acute respiratory distress syndrome', o2: 'oxygen', abg: 'arterial blood gas|acid base', trach: 'tracheostomy', vent: 'ventilator|mechanical ventilation',
    uti: 'urinary tract infection', aki: 'acute kidney injury', ckd: 'chronic kidney disease', esrd: 'chronic kidney disease|end stage', bph: 'benign prostatic hyperplasia', foley: 'urinary catheter|catheter bag', cauti: 'urinary catheter|urinary tract infection',
    cva: 'stroke', tia: 'transient ischemic attack', icp: 'intracranial pressure', tbi: 'traumatic brain injury|head injury', ms: 'multiple sclerosis', gbs: 'guillain barre|group b strep', sci: 'spinal cord injury', ad: 'autonomic dysreflexia',
    gerd: 'gastroesophageal reflux|reflux', gi: 'gastrointestinal', uc: 'ulcerative colitis', ibd: 'inflammatory bowel', ng: 'nasogastric|ng tube', tpn: 'parenteral nutrition', peg: 'enteral feeding|gastrostomy',
    di: 'diabetes insipidus', ra: 'rheumatoid arthritis', oa: 'osteoarthritis', sle: 'lupus', hiv: 'aids', dic: 'disseminated intravascular coagulation', sca: 'sickle cell', cbc: 'blood count', pih: 'gestational hypertension|preeclampsia', toxemia: 'preeclampsia', gdm: 'gestational diabetes', pph: 'postpartum hemorrhage', 'c section': 'cesarean', csection: 'cesarean', fhr: 'fetal heart|fetal monitoring', sids: 'sudden infant death', 'water breaking': 'rupture of membranes', rsv: 'bronchiolitis', cf: 'cystic fibrosis', tof: 'tetralogy of fallot', chd: 'congenital heart|heart defect',
    ptt: 'aptt|heparin', aptt: 'ptt|heparin', gcs: 'glasgow coma scale', ph: 'acid base|abg', 'ph level': 'acid base|abg', trough: 'therapeutic index', ammonia: 'cirrhosis|liver failure', 'respiratory rate': 'respiration', priority: 'prioritization', catheter: 'urinary elimination', phosphorus: 'phosphate', mag: 'magnesium', picc: 'central venous|central line', 'picc line': 'central venous|central line', 'v tach': 'ventricular tachycardia|ventricular rhythm', vtach: 'ventricular tachycardia', homan: 'dvt|deep vein thrombosis|venous disorder', 'chest pain': 'angina|myocardial infarction', asma: 'asthma', gtt: 'dosage|medication safety', 'gtt min': 'dosage|medication safety', 'gtt per minute': 'dosage|medication safety', 'drop per minute': 'dosage|medication safety', 'ml hr': 'dosage|medication safety', 'ml per hour': 'dosage|medication safety', 'ml per hr': 'dosage|medication safety',
    cholesterol: 'hyperlipidemia|lipid drug|statin', bicarb: 'bicarbonate|hco3|acid base', pao2: 'arterial blood gas|abg|gas exchange', paco2: 'arterial blood gas|abg', pco2: 'paco2|arterial blood gas|abg', triglyceride: 'lipid|hyperlipidemia', lactate: 'lactic acidosis|shock', 'lactic acid': 'lactic acidosis|shock', t3: 'thyroid hormone|thyroid', t4: 'thyroid hormone|thyroid', purine: 'gout', 'fundal height': 'dating the pregnancy|uterus', 'after birth': 'postpartum', bleeding: 'hemorrhage', 'weight change': 'growth|weight gain', cd4: 'hiv', hba1c: 'a1c', stoma: 'ostomy|ostomies', 'peak flow': 'asthma', hcg: 'sign of pregnancy|early pregnancy bleeding', anc: 'neutropenia', pth: 'parathyroid', 'injection site': 'medication route|route technique|injection', 'pulmonary artery wedge pressure': 'wedge', 'wedge pressure': 'wedge', 'low sodium diet': 'therapeutic diet', 'pre op': 'before surgery', 'post op': 'after surgery|postoperative', 'acute chronic pain': 'type of pain|pain mechanism',
    'dash diet': 'hypertension', 'carb counting': 'diabetes', 'low birth weight': 'preterm|high risk newborn', 'critical thinking': 'clinical judgment|clinical reasoning', 'serum sickness': 'hypersensitivity', 'stage grief': 'end of life', 'diabetic diet': 'diabetes', 'diabetic food': 'diabetes', 'after death': 'end of life', 'prone position': 'client position|ards', 'birth control': 'contraception', charting: 'documentation',
    ptsd: 'posttraumatic stress|trauma', ocd: 'obsessive compulsive', adhd: 'attention deficit', etoh: 'alcohol', ect: 'electroconvulsive', bpd: 'borderline personality', nms: 'neuroleptic malignant syndrome', eps: 'extrapyramidal',
    abx: 'antibiotic', nsaid: 'nonsteroidal', ppi: 'proton pump inhibitor', ssri: 'selective serotonin', maoi: 'mao inhibitor', ccb: 'calcium channel blocker', 'blood thinner': 'anticoagulant', 'water pill': 'diuretic', lasix: 'furosemide|loop diuretic', coumadin: 'warfarin', tylenol: 'acetaminophen', narcan: 'naloxone', zofran: 'ondansetron|antiemetic', ntg: 'nitroglycerin|nitrate', pca: 'patient controlled analgesia', ppe: 'personal protective equipment', iv: 'iv fluid|intravenous', cpr: 'compression|cardiac arrest', dnr: 'advance directive|end of life', hipaa: 'confidentiality|privacy', preop: 'before surgery', postop: 'after surgery|postoperative', dosage: 'medication safety|dose', 'med math': 'dose|dosage', calculation: 'dose|dosage|med math', 'bed sore': 'pressure injury', bedsore: 'pressure injury', 'pressure ulcer': 'pressure injury', 'low blood sugar': 'hypoglycemia', 'high blood sugar': 'hyperglycemia', 'kidney failure': 'kidney injury|kidney disease|renal failure', 'kidney stone': 'renal calculi|calculi', renal: 'kidney', kidney: 'renal', cardiac: 'heart', heart: 'cardiac', liver: 'hepatic', drug: 'medication', med: 'medication|drug', pregnant: 'pregnancy', baby: 'newborn|infant', 'miscarriage': 'abortion|pregnancy loss', 'high blood pressure': 'hypertension', 'ear infection': 'otitis media', 'pink eye': 'conjunctivitis', suicide: 'suicidal|self harm'
  };
  var CWORD = ['fund basics', 'anatomy physiology ap ap1', 'anatomy physiology ap ap2', 'patho', 'pharm drug medication', 'medsurg med surg ms1', 'medsurg med surg ms2', 'psych psychiatric mh', 'ob maternity pregnancy', 'peds pediatric child kid', 'icu cc'];
  var SKIP = /^(the|of|and|in|a|an|for|with|to|vs|versus|what|is|are|how|do|does|i|about|on|or|note|notes|nursing|chapter|ch|topic|patient|client|my|me|you|it|if|when|why|which|can|should|from|by|at|flashcard)$/;
  /* words that say what a student wants to know, not the topic. They only break ties when another word is there */
  var ASK = /^(sign|symptom|manifestation|side|adverse|effect|intervention|teach|teaching|education|cause|priority|pt|nurse|treat|treatment|management|manage|care|complication|risk|factor|definition|assessment|monitor|monitoring|toxicity|overdose)$/;
  /* words that narrow a search but never name the topic: "normal potassium level" is about potassium. They are set aside when another word is there and
   * break ties. A heading made of exactly the words typed ("Renal diet", "Normal potassium") still comes first */
  var HELP = /^(level|normal|range|value|change|difference|different|differentiate|between|compare|comparison|compared|therapeutic|diet|dietary|diagnosis|diagnose|diagnosing|diagnostic|after|during|before|high|low|elevated|critical|serum)$/;
  /* words that say little on their own: the first to go when no chapter has every word */
  var WEAK = /^(type|kind|stage|class|position|positioning|discharge|early|late|first|technique|order|step|tip|food|list|chart|example|use|purpose|function|count|test|testing|control|attack|disease|disorder|syndrome|condition|system|nclex|post|op)$/;
  /* common searches that no heading answers word for word: the sections to show first, [address, section]. A third part: the search that fills the rest of the
   * list when nothing else was typed. A kind of diet ("high fiber diet") is about diets; "diet for gout" is about gout. '$' = fill the list with the last
   * word the pattern caught ("foods high in calcium": the diet chapter, then the chapters on calcium) */
  var PICKS = [
    [/^normal (adult )?(heart rate|pulse|pulse rate|respiration|respiratory rate|breathing rate)( range)?$/, [['fundamentals/chapter-06', 0], ['pediatrics/chapter-04', 6], ['ob-maternal-newborn/chapter-11', 1]]],
    [/^normal (adult )?(body )?temperature( range)?$/, [['fundamentals/chapter-06', 1], ['pediatrics/chapter-04', 6]]],
    [/^normal (adult )?vital( sign)?( range| value)?$/, [['fundamentals/chapter-06', 0], ['ob-maternal-newborn/chapter-11', 1], ['pediatrics/chapter-04', 6]]],
    [/^(what is |what are |the |most )*(normal |adult |common |basic |abnormal |critical |high |low |elevated |decreased |important |key |serum |therapeutic |routine |nclex |panic )*(lab|lab value|lab level|lab range|lab result|lab test|value)( to know| cheat sheet| chart| list| table| that are (critical|abnormal|normal|high|low)| (normal|abnormal) and (normal|abnormal))?$/, [['med-surg-1/chapter-01', 2], ['med-surg-1/chapter-02', 0], ['pathophysiology/chapter-06', 2], ['pathophysiology/chapter-12', 0], ['pediatrics/chapter-24', 0]], 'lab value'],
    [/\b(diet|food)( that)?( are| is)?( very)?( high| low| rich)?( in| with)? (fiber|fibre|residue|fat|protein|salt|cholesterol|calorie|carb|carbohydrate|sugar)\b/, [['fundamentals/chapter-10', 1]], 'diet'],
    [/\b(diet|food)( that)?( are| is)?( very)?( high| low| rich)?( in| with)? (sodium|potassium|phosphorus|phosphate|calcium)\b/, [['fundamentals/chapter-10', 1]], '$'],
    [/\b(low |high |reduced |restricted |full |clear |mechanical )*(fiber|fibre|residue|fat|protein|salt|cholesterol|calorie|carb|carbohydrate|sugar|liquid|soft|bland|regular|special|advance|advancing)( controlled| restricted| free| rich)? (diet|food)\b|^(high |low |dietary )fib(er|re)$/, [['fundamentals/chapter-10', 1]], 'diet'],
    [/\b(sodium|potassium|phosphorus|phosphate|calcium|diabetic|cardiac|healthy|renal|kidney)( controlled| restricted| rich)? (diet|food)\b/, [['fundamentals/chapter-10', 1]]],
    [/^(drug|medication) toxicity$|^adverse (drug )?(reaction|effect|event)$/, [['pharmacology/chapter-01', 3]]],
    [/^(clot buster|clot busting|tpa|alteplase|tenecteplase)( (drug|med|medication))?$/, [['pharmacology/chapter-06', 4], ['med-surg-2/chapter-04', 1]]],
    [/\b(tpa|alteplase|tenecteplase|thrombolytic|clot buster|clot busting)\b.*\bstroke\b|\bstroke\b.*\b(tpa|alteplase|tenecteplase|thrombolytic|clot buster|clot busting)\b/, [['med-surg-2/chapter-04', 1], ['pharmacology/chapter-06', 4]]],
    [/\bheparin (antidote|reversal)\b|\b(antidote|reversal|reverse|reversing) (for |of |to )?heparin\b|^protamine( sulfate)?$/, [['pharmacology/chapter-06', 0], ['pathophysiology/chapter-12', 0]]],
    [/\b(warfarin|coumadin) (antidote|reversal)\b|\b(antidote|reversal|reverse|reversing) (for |of |to )?(warfarin|coumadin)\b/, [['pharmacology/chapter-06', 1], ['pathophysiology/chapter-12', 0]]],
    [/\b(anticoagulant|blood thinner) (antidote|reversal)\b|\b(antidote|reversal|reverse|reversing) (for |of |to )?(anticoagulant|blood thinner)\b/, [['pathophysiology/chapter-12', 0], ['pharmacology/chapter-06', 0]]],
    [/^(partially |partly |fully )?(un)?compensated( (vs|versus|or|and))?( (partially |partly |fully )?(un)?compensated)?$/, [['med-surg-1/chapter-02', 2]]],
    [/\b(skeletal|cardiac|smooth)\b.*\b(skeletal|cardiac|smooth)\b.*\bmuscle\b/, [['anatomy-physiology-1/chapter-10', 0]]],
    [/^epidural (side effect|adverse effect|complication|risk)$|^(side effect|adverse effect|complication|risk) of (an )?epidural$/, [['ob-maternal-newborn/chapter-08', 0]]],
    [/^priority setting$|^setting priority$/, [['fundamentals/chapter-01', 0]]],
    [/^(basic |hospital |nursing )?infection (control|prevention|precaution)( (nursing|measure|practice|precaution|basic|and prevention|and control|and safety|and isolation))?$|^prevent(ing|ion of)? (an )?infection$/, [['fundamentals/chapter-03', 0]]],
    [/^critical care$/, [['critical-care/chapter-01', 0]]],
    [/^early intervention$/, [['pediatrics/chapter-18', 0]]],
    [/^(drug|dose|dosage|med|medication|iv)? ?(calculation|calc|math)$|^(iv )?(drip rate|drop factor|flow rate|gtt|gtt min|gtt per min(ute)?|drop per min(ute)?|ml hr|ml per (hour|hr))$/, [['fundamentals/chapter-07', 0], ['pediatrics/chapter-20', 5]]]
  ];
  /* a mineral or lab word inside a drug's name ("calcium channel blockers", "potassium-sparing", "magnesium sulfate"). Someone who types only the mineral wants the
   * chapters about it first; these come after them */
  var MINERAL = /^(calcium|potassium|sodium|magnesium|iron|glucose|phosphate|phosphorus|chloride|bicarbonate)$/;
  var DRUG = '(?:channel|sparing|iodide|sulfate|sulphate|gluconate|chloride|carbonate|bicarbonate|citrate|binder|polystyrene|nitroprusside|supplement|dextran|sucrose|lowering|antagonist)';
  var MATH = /\b(calculation|calculate|calc|math|drip rate|drop factor|flow rate|gtt|ml hr|ml per (?:hour|hr)|drop per min(?:ute)?)\b/;

  /* searches for a study tool instead of a topic: [words, tab on the Study tools page, name, what it is, 1 = no chapters under it] */
  var TOOLS = [
    [MATH, 'math', 'Dosage & med math', 'Practice problems, worked out step by step'],
    [/\bflash ?card\b/, 'weak', 'Flashcards due and missed questions', 'Every chapter also has its own flashcards'],
    [/^(?:nclex |nursing |free |timed |mock )*(?:practice (?:question|quiz|quizze|exam|test|nclex)|quiz|quizze|question|exam|exam question|test question|quiz question|mock (?:exam|test)|nclex(?: (?:style|question|practice|exam|test|prep|review))*)$/, 'exam', 'Timed practice exam', 'Mixed questions. Every chapter also has its own quiz', 1]
  ];
  function toolFor(q) { var k = key(q); return TOOLS.filter(function (t) { return t[0].test(k); })[0]; }

  function stem(w) {
    if (w.length < 4) return w;
    if (/ies$/.test(w) && w.length > 4) return w.slice(0, -3) + 'y';
    if (/(ss|x|ch|sh|[rtn]u)es$/.test(w)) return w.slice(0, -2);
    return /[^siu]s$/.test(w) ? w.slice(0, -1) : w;
  }
  /* one spelling for both sides: k+ = k, crohn's = crohns, pre-eclampsia = preeclampsia, haemorrhage = hemorrhage */
  function plain(s) {
    s = String(s).toLowerCase(); if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/['’™®]/g, '').replace(/a&p/g, 'ap').replace(/\bi ?(?:&|\/|and) ?o\b/g, 'intake output').replace(/\bi ?: ?e\b/g, 'ventilator').replace(/[^a-z0-9]+/g, ' ')
      .replace(/\b(pre|post|non|anti|hypo|hyper|intra|peri) (?=[a-z]{4})/g, '$1').replace(/\b(peak|onset|duration) times?\b/g, '$1').replace(/\bflash cards?\b/g, 'flashcard').replace(/[ao]e(?=[a-z]{2})/g, 'e').trim();
  }
  function key(s) { return plain(s).split(' ').map(stem).join(' '); }
  var SH = Object.create(null); Object.keys(SHORT).forEach(function (k) { SH[key(k)] = [k].concat(SHORT[k].split('|')).map(key); });

  function ready(j) {
    var add = function (s) { s = s.replace(/ *\([^)]*\d[^)]*\)/g, ''); /* lab ranges in brackets don't count */ plain(s).split(' ').forEach(function (w) { if (w.length > 3) vocab[w] = (vocab[w] || 0) + 1; }); return ' ' + key(s) + ' '; };
    topics = j.h.map(function (h) {
      return { ci: h[0], slug: j.c[h[0]][0], course: j.c[h[0]][1], url: '/' + j.c[h[0]][0] + '/' + h[1] + '/', num: h[2], title: h[3], t: add(h[3]), n: ' ' + key(h[2]) + ' ', cw: ' ' + key(j.c[h[0]][1] + ' ' + CWORD[h[0]]) + ' ',
        at: j.c[h[0]][0] + '/' + h[1], s: h[4].map(function (s) { return { name: s[0], n: add(s[0]), h: s[1].map(function (x) { return [x, add(x)]; }), x: s[2].map(function (x) { return [x, add(x)]; }) }; }) };
    });
    topics.forEach(function (c) { c.all = c.cw + c.t + c.s.map(function (s) { return s.n + s.h.concat(s.x).map(function (x) { return x[1]; }).join(''); }).join(''); });
  }
  function load() {
    if (topics || loading || !window.fetch) return;
    loading = true;
    fetch(IDX).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { ready(j); failed = false; })
      .catch(function () { topics = null; failed = true; }).then(function () { loading = false; applyFind(); });
  }

  /* how many typing slips apart two words are (a swap counts as one) */
  function slips(a, b) {
    var i, j, p2, p = [], c; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) {
      c = [i];
      for (j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
      }
      p2 = p; p = c;
    }
    return p[b.length];
  }
  function near(w) {
    if (w.length < 4) return [];
    var max = w.length < 7 ? 1 : 2, best = max + 0.9, out = [];
    Object.keys(vocab).forEach(function (v) {
      if (Math.abs(v.length - w.length) > max && v.length < w.length) return;
      var d = Math.min(Math.abs(v.length - w.length) > max ? 9 : slips(w, v), v.length > w.length && w.length > 5 ? slips(w, v.slice(0, w.length)) + 0.6 : 9);
      if (d <= max + 0.6 && v[0] !== w[0]) d += 0.5;
      if (d < best) { best = d; out = [v]; } else if (d === best && best <= max + 0.6) out.push(v);
    });
    return out.sort(function (a, b) { return vocab[b] - vocab[a]; }).slice(0, 3);
  }
  /* the words that carry the topic, and the "signs of" kind that were set aside */
  function words(q) {
    var raw = plain(q).split(' ').filter(Boolean), keep = raw.filter(function (x) { return !SKIP.test(stem(x)); }); if (keep.length) raw = keep;
    var isAsk = function (x, i) { return ASK.test(stem(x)) && raw[i - 1] !== 'vital'; }, main = raw.filter(function (x, i) { return !isAsk(x, i); });
    var W = { main: main.length ? main : raw, ask: main.length ? raw.filter(isAsk).map(stem) : [], help: [] }, w = W.main.map(stem);
    /* "low potassium" and "chest pain" style names stay whole */
    var named = function (i) { for (var a = Math.max(0, i - 3); a <= i; a++) for (var b = Math.max(i + 1, a + 2); b <= a + 4 && b <= w.length; b++) if (SH[w.slice(a, b).join(' ')]) return true; return false; };
    var topic = W.main.filter(function (x, i) { return !HELP.test(w[i]) || named(i); });
    if (topic.some(function (x) { return !WEAK.test(stem(x)); }) && topic.length < w.length) { W.help = w.filter(function (x, i) { return HELP.test(x) && !named(i); }); W.main = topic; }
    return W;
  }
  /* the search as a list of ideas; each idea is a list of ways the notes may write it. alt.x = the whole word only */
  function ideas(q) {
    var W = words(q), raw = W.main, w = raw.map(stem), out = [], fixed = [], i, n, k, z0;
    for (i = 0; i < w.length;) {
      for (n = Math.min(4, w.length - i); n > 0; n--) { k = w.slice(i, i + n).join(' '); if (SH[k]) break; }
      if (n) { out.push(SH[k].map(function (t, z) { return { t: t, x: 1, a: z > 0 }; })); i += n; continue; }
      z0 = i; k = w[i++]; var alts = [{ t: k, x: k.length < 2 }];
      if (!/^\d+$/.test(k) && !known(k)) {
        var inside = k.length > 4 ? Object.keys(vocab).filter(function (v) { return v.indexOf(k) > 0; }) : [];
        if (inside.length) alts = inside.slice(0, 6).map(function (v) { return { t: stem(v), x: 1, a: 1 }; });
        else { var nr = near(raw[z0]); if (nr.length) { fixed = fixed.concat(nr); alts = nr.map(function (v) { return { t: stem(v), x: 1 }; }); alts.guess = true; } }
      }
      out.push(alts);
    }
    return { list: out, fixed: fixed, ask: W.ask.concat(W.help), help: W.help };
  }
  function known(k) { return topics.some(function (c) { return c.all.indexOf(' ' + k) > -1; }); }
  /* 0 = no match; higher = closer: whole field, first word, whole word, start of a word */
  function one(f, alts) {
    var b = 0;
    alts.forEach(function (a) {
      var v = 0, p = f.indexOf(' ' + a.t + ' ');
      if (p > -1) v = f.length === a.t.length + 2 ? 4 : p === 0 ? 2.2 : 2; else if (!a.x && f.indexOf(' ' + a.t) > -1) v = 1;
      if (v && a.a) v -= 0.2; if (v > b) b = v;
    });
    return b;
  }
  function field(f, list) { var s = 0, i, v; for (i = 0; i < list.length; i++) { v = one(f, list[i]); if (!v) return 0; s += v; } s = s / list.length;
    if (list.length > 1) { var p = ' ' + list.map(function (a) { return a[0].t; }).join(' ') + ' '; if (f === p) return 4; s = Math.min(s, 2.2) + (f.indexOf(p) > -1 ? 0.4 : 0); } return s; }

  function search(q) {
    var me = location.pathname.split('/')[1], id = ideas(q), L = id.list, m = /^(?:ch(?:apter)?\.? *)?(\d{1,2})$/i.exec(q.trim()), out = [];
    if (!L.length) return { list: [], fixed: [] };
    if (m) return { fixed: [], list: topics.filter(function (c) { return (c.slug === me || !topics.some(function (x) { return x.slug === me; })) && c.num === 'Chapter ' + +m[1]; }).map(function (c) { return { c: c, k: -1, what: '' }; }) };
    var bag = function (s) { return s.split(' ').filter(function (x) { return x && x !== 'adult' && !SKIP.test(x); }).sort().join(' '); }, only = L.length === 1 && id.ask.length === id.help.length && MINERAL.test(L[0][L[0].length > 1 ? 1 : 0].t) && new RegExp(' (?:' + L[0].map(function (a) { return a.t; }).join('|') + ') (?=' + DRUG + '(?: |$))', 'g'), exact = id.help.length ? bag(key(q)) : '', start = ' ' + key(q) + ' ';
    topics.forEach(function (c) {
      var t = field(c.t, L), best = null, hits = 0, same = 0; if (t) id.help.forEach(function (a) { if (c.t.indexOf(' ' + a) > -1) t += 1.5; });
      c.s.forEach(function (s, k) {
        var see = function (f, base, what) { var v = field(f, L), inDrug; if (!v) return; hits++; inDrug = only && !field(f.replace(only, ' '), L); v = (!inDrug ? base : / magnesium (sulfate|sulphate) /.test(f) ? Math.min(base, 100) : 45) + v * (base < 200 ? 5 : 10) - k / 2; id.ask.forEach(function (a) { if (f.indexOf(' ' + a) > -1) v += 6; }); if (exact && (bag(f) === exact || f.indexOf(start) === 0)) { v += 60; same = 1; } if (!best || v > best.v) best = { v: v, k: k, what: what }; };
        see(s.n, 205, ''); s.h.forEach(function (h) { see(h[1], 200, h[0]); }); s.x.forEach(function (x) { see(x[1], /^[a-z]/.test(x[0]) ? 88 : 100, x[0]); /* flashcard terms before highlighted words */ });
      });
      /* the whole chapter is about it: start at the first section on it, unless one is named exactly that or answers the "signs of" part */
      if (t && best && best.k > 0 && !best.what && field(c.s[best.k].n, L) < 3.8 && !id.ask.some(function (a) { return c.s[best.k].n.indexOf(' ' + a) > -1; })) c.s.some(function (s, k) { if (field(s.n, L)) { best.k = k; return true; } });
      /* "Nursing care for ..." is not the place to start when an earlier section explains the topic itself */
      if (best && best.k > 0 && !id.ask.length && /care|treat|teach/i.test(c.s[best.k].name)) c.s.slice(0, best.k).some(function (s, k) { var x = s.h.concat(s.x).filter(function (y) { return field(y[1], L) >= 3.8; })[0]; if (x) { best.k = k; best.what = x[0]; } return x; });
      if (!t && !best && L.length > 1) { /* the words are spread over the course, title, section and terms */
        var top = 0; c.s.forEach(function (s, k) {
          var all = c.cw + c.t + s.n + s.h.concat(s.x).map(function (x) { return x[1]; }).join(''), v = field(all, L); if (!v) return; hits++;
          var in1 = [s.n].concat(s.h.map(function (x) { return x[1]; }), s.x.map(function (x) { return x[1]; })), a = L.filter(function (i) { return in1.some(function (f) { return one(f, i); }); }).length;
          if (!a) return; if (id.help.some(function (x) { return s.n.indexOf(' ' + x) > -1; })) a += 0.5; if (!best || a > top) { top = a; var w = s.x.concat(s.h).filter(function (x) { return L.some(function (i) { return one(x[1], i) && !one(c.cw, i); }); })[0]; best = { v: 40 + a * 8, k: k, what: w ? w[0] : '' }; }
        });
      }
      if (!t && !best && field(c.cw + c.t, L)) best = { v: 30, k: -1, what: '' };
      if (!t && !best) return;
      out.push({ c: c, k: best ? best.k : -1, what: best ? best.what : '', course: best && best.v === 30, v: (t ? 400 + t * 10 : 0) + (best ? best.v / (t ? 20 : 1) : 0) + (same ? 300 : 0) + (c.slug === me ? 12 : c.slug === 'pediatrics' ? -6 : 0) + Math.min(hits, 8) });
    });
    out.sort(function (a, b) { return b.v - a.v; });
    PICKS.forEach(function (p) {
      var kq = key(q); if (!p[0].test(kq)) return;
      if (p[2] && kq !== p[2]) out = search(p[2] === '$' ? p[0].exec(kq).pop() : kq.replace(p[0], '').split(' ').filter(function (x) { return x && !SKIP.test(x); }).join(' ') || p[2]).list;
      var first = p[1].map(function (a) { return { c: topics.filter(function (c) { return c.at === a[0]; })[0], k: a[1], what: '', v: 0 }; }).filter(function (x) { return x.c && x.c.s[x.k]; });
      out = first.concat(out.filter(function (r) { return !first.some(function (x) { return x.c === r.c; }); }));
    });
    /* nothing has every word: show what has most of them */
    if (!out.length && L.length > 1) {
      /* leave out a word the notes never use, then one that says little ("stages"), then a guessed one, then one that names no chapter, section or term, then one with no chapter or section of its own ("liver enzymes": keep liver), then the most common one: what is left is usually the topic */
      var r = null, many = L.map(function (i) { return topics.filter(function (c) { return one(c.all, i); }).length || 999; }), named = L.map(function (i) { return topics.some(function (c) { return one(c.t, i) >= 1.8 || c.s.some(function (s) { return one(s.n, i) >= 1.8 || s.h.concat(s.x).some(function (x) { return one(x[1], i) >= 2; }); }); }); }), own = L.map(function (i) { return topics.some(function (c) { return one(c.t, i) >= 1.8 || c.s.some(function (s) { return one(s.n, i) >= 1.8; }); }); }), order = L.map(function (x, z) { return z; }).sort(function (a, b) { return (many[b] === 999) - (many[a] === 999) || WEAK.test(L[b][0].t) - WEAK.test(L[a][0].t) || (L[b].guess ? 1 : 0) - (L[a].guess ? 1 : 0) || named[a] - named[b] || own[a] - own[b] || many[b] - many[a] || b - a; });
      order.forEach(function (z) { if (r) return; var left = L.filter(function (x, y) { return y !== z; }).map(function (x) { return x[0].t; }), g = search((left.some(function (x) { return !WEAK.test(x); }) ? left.concat(id.ask) : left).join(' ')); if (g.list.length) { r = g; r.cut = L[z]; } });
      /* only one or two chapters are that close: add the ones that match one word less */
      if (r && r.list.length < 3) order.forEach(function (z) { if (r.list.length > 2 || L.length < 3) return; search(L.filter(function (x, y) { return y !== z; }).map(function (x) { return x[0].t; }).join(' ')).list.forEach(function (x) { if (!r.list.some(function (y) { return y.c === x.c; })) r.list.push(x); }); });
      /* the word left out may be the topic after all: a chapter with a heading or term on it is third at the latest */
      if (r && !r.cut.guess && !WEAK.test(r.cut[0].t)) { var o = search(r.cut[0].t).list[0]; if (o && o.v > 100 && !r.list.slice(0, 3).some(function (y) { return y.c === o.c; })) { r.list = r.list.filter(function (y) { return y.c !== o.c; }); r.list.splice(2, 0, o); } }
      if (r) { r.part = true; r.fixed = []; return r; }
    }
    /* any other "... diet" ("vegan diet"): the chapter on diets is third at the latest */
    if (/\bdiet$/.test(key(q)) && !out.slice(0, 3).some(function (r) { return r.c.at === 'fundamentals/chapter-10'; })) { var d = topics.filter(function (c) { return c.at === 'fundamentals/chapter-10'; })[0]; if (d) { out = out.filter(function (r) { return r.c !== d; }); out.splice(2, 0, { c: d, k: 1, what: '', v: 0 }); } }
    return { list: out, fixed: id.fixed };
  }

  function setText(n, s) { if (n.textContent !== s) { n.textContent = s; if (n.firstChild) n.firstChild.__dcKeep = 1; } }
  function say(s) { clearTimeout(sayT); sayT = setTimeout(function () { var m = document.getElementById('crs-find-n'); if (m) setText(m, s); }, s ? 450 : 0); }
  function titlesOnly(q) {
    var shown = 0;
    Array.prototype.forEach.call(document.querySelectorAll('details.crs-unit'), function (d) {
      var n = 0;
      Array.prototype.forEach.call(d.querySelectorAll('li'), function (li) { var hit = !q || (li.textContent.toLowerCase() + ' ' + key(li.textContent)).indexOf(q) > -1; li.style.display = hit ? '' : 'none'; if (hit) n++; });
      d.style.display = n ? 'flex' : 'none'; shown += n;
      if (q && n && !d.open) d.open = true;
    });
    return shown;
  }
  function put(out, n) { n.__dcKeep = 1; out.appendChild(n); } /* __dcKeep: the page script leaves it alone when it draws again */
  function result(r) {
    var li = el('li'), a = el('a', 'crs-r'), sec = r.k > -1 ? r.c.s[r.k] : null;
    a.href = r.c.url + (r.k > 0 || (sec && r.v < 400) ? '#section-' + (r.k + 1) : '');
    a.appendChild(el('span', 'crs-r-c', r.c.course + ' · ' + r.c.num)); a.appendChild(el('span', 'crs-r-t', r.c.title));
    var same = sec && r.what && key(sec.name).indexOf(key(r.what)) > -1;
    if (sec || r.course) a.appendChild(el('span', 'crs-r-w', sec ? 'Topic: ' + (r.what && !same ? r.what + ' (in “' + sec.name + '”)' : sec.name) : 'Part of this course'));
    li.appendChild(a); return li;
  }
  function toolRow(t) {
    var li = el('li'), a = el('a', 'crs-r'); a.href = '/study-tools/';
    a.appendChild(el('span', 'crs-r-c', 'Study tools')); a.appendChild(el('span', 'crs-r-t', t[2])); a.appendChild(el('span', 'crs-r-w', t[3]));
    a.addEventListener('click', function () { try { localStorage.setItem('statrn-tools-tab', t[1]); } catch (e) {} });
    li.appendChild(a); return li;
  }
  /* Back from a result brings the search back. It is kept with this page's place in the browser history only */
  function keepFind() { try { history.replaceState(Object.assign({}, history.state, { crsFind: findQ, crsAll: findAll, crsY: window.pageYOffset }), ''); } catch (e) {} }
  function dropFind() { try { if (history.state && history.state.crsFind) history.replaceState(Object.assign({}, history.state, { crsFind: '' }), ''); } catch (e) {} }
  function applyFind() {
    var q = findQ.trim(), w = document.getElementById('crs-find'), out = document.getElementById('crs-find-r'); if (!w || !out) return;
    var state = [q, findAll, !!topics, failed].join('|');
    var units = document.querySelectorAll('details.crs-unit'), full = q && topics, here = units.length > 0;
    if (full && (!/^[a-z]$/.test(plain(q)) || SH[plain(q)])) Array.prototype.forEach.call(units, function (d) { if (d.style.display !== 'none') d.style.display = 'none'; });
    if (q && !out.firstChild && !here) w.__s = null; /* the page was drawn again */
    if (w.__s === state && !(!full && q)) return;
    if (w.__s === state && w.__li === document.querySelector('details.crs-unit li')) return;
    w.__s = state; w.__li = document.querySelector('details.crs-unit li');
    out.textContent = '';
    if (!q) { titlesOnly(''); say(''); return; }
    if (/^[a-z]$/.test(plain(q)) && !SH[plain(q)]) { titlesOnly(''); say('Keep typing…'); return; }
    if (!full && !here) { if (failed) noIndex(out); else say('Looking through the topics…'); return; }
    if (!full) {
      var n = titlesOnly(q.toLowerCase()) || titlesOnly(key(q));
      say((n ? n + (n === 1 ? ' chapter title matches.' : ' chapter titles match.') : loading && !failed ? 'Looking through the topics…' : 'No chapter title here matches. Try a shorter word.') + (failed ? ' Topic search did not load, so only chapter titles were checked.' : ''));
      if (failed) put(out, again());
      return;
    }
    titlesOnly(''); Array.prototype.forEach.call(units, function (d) { d.style.display = 'none'; });
    var tool = toolFor(q), r = tool && tool[4] ? { list: [], fixed: [] } : search(q), list = r.list, max = findAll || list.length === 5 ? list.length : 4; /* four fit a phone screen; the rest are one tap away */
    if (!list.length && !tool) {
      var no = el('div', 'crs-none'); no.appendChild(el('p', null, 'We could not find “' + q + '” in the chapters. It may go by another name in the notes. Try one main word, such as the body part, the drug or the condition.'));
      var row = el('div', 'crs-none-r'), b = el('button', 'crs-b', here ? 'Show all chapters here' : 'Clear the search'); b.type = 'button'; b.addEventListener('click', clear);
      var g = el('a', 'crs-b', 'See all courses'), h = el('a', 'crs-b', 'Practice questions'), f = el('a', 'crs-b', 'Tell us what is missing'); g.href = '/study-guides/'; h.href = '/study-tools/'; f.href = '/about/#feedback';
      row.appendChild(b); row.appendChild(g); row.appendChild(h); row.appendChild(f); no.appendChild(row); put(out, no);
      say('No chapters found for ' + q + '. Some ideas are below.'); return;
    }
    var ul = el('ul', 'crs-res'); ul.setAttribute('aria-label', 'Search results'); if (tool) ul.appendChild(toolRow(tool));
    list.slice(0, max).forEach(function (x) { ul.appendChild(result(x)); }); put(out, ul);
    var ends = el('div', 'crs-none-r'), cl = el('button', 'crs-b', 'Clear'); cl.type = 'button'; cl.setAttribute('aria-label', 'Clear the search'); cl.addEventListener('click', clear);
    if (list.length > max) {
      var more = el('button', 'crs-b', 'Show all ' + list.length + ' chapters'); more.type = 'button';
      more.addEventListener('click', function () { findAll = true; applyFind(); var a = document.querySelectorAll('.crs-r')[max + (tool ? 1 : 0)]; if (a) a.focus(); }); ends.appendChild(more);
    }
    ends.appendChild(cl); put(out, ends);
    if (backTo) { var y = backTo; backTo = 0; window.scrollTo(0, y); }
    if (!list.length) { say('One study tool matches.'); return; }
    say((r.fixed.length ? 'Showing results for ' + r.fixed.filter(function (x, i, a) { return a.indexOf(x) === i; }).join(' or ') + '. ' : '') + (r.part ? 'Closest matches: ' : '') +
      list.length + (list.length === 1 ? ' chapter' : ' chapters') + (r.part ? '. For more, type one main word.' : list.length === 1 ? ' matches.' : ' match, from all courses.') + (list.length > max ? ' The best ' + max + ' are first.' : ''));
  }
  function again() {
    var b = el('button', 'crs-b', 'Try again'); b.type = 'button';
    b.addEventListener('click', function () { failed = false; load(); applyFind(); var i = document.getElementById('crs-find-i'); if (i) i.focus(); });
    return b;
  }
  /* the list of topics could not be fetched (no signal, or something blocked it) */
  function noIndex(out) {
    var no = el('div', 'crs-none'), row = el('div', 'crs-none-r'), g = el('a', 'crs-b', 'See all courses');
    no.appendChild(el('p', null, 'Topic search did not load. Check your connection and try again, or open a course and look through its chapters.'));
    g.href = '/#courses'; row.appendChild(again()); row.appendChild(g); no.appendChild(row); put(out, no); say('Topic search did not load. You can try again below.');
  }
  function clear() { var i = document.getElementById('crs-find-i'); findQ = ''; findAll = false; dropFind(); if (i) { i.defaultValue = ''; i.value = ''; i.focus(); } applyFind(); units(); }
  /* one box on a page: on a course page above its chapters, on the home page the one in the page itself, anywhere else the panel below */
  function parts(w) {
    var lb = el('label', 'crs-find-l', 'Find a topic in any course'); lb.setAttribute('for', 'crs-find-i');
    var i = el('input'); i.id = 'crs-find-i'; i.type = 'search'; i.placeholder = 'Type a topic, like potassium'; i.autocomplete = 'off'; i.setAttribute('autocapitalize', 'none'); i.setAttribute('spellcheck', 'false'); i.setAttribute('enterkeyhint', 'search');
    var m = el('p', 'crs-find-n'); m.id = 'crs-find-n'; m.setAttribute('role', 'status');
    var r = el('div', 'crs-find-r'); r.id = 'crs-find-r';
    w.className = 'crs-find'; w.id = 'crs-find'; w.setAttribute('role', 'search');
    w.appendChild(lb); w.appendChild(i); w.appendChild(m); w.appendChild(r);
  }
  function wire(w) {
    var i = w.querySelector('#crs-find-i'), old = null; try { old = history.state; } catch (e) {}
    if (!findQ && i.value.trim()) findQ = i.value; /* typed before this file arrived */
    if (!findQ && old && old.crsFind) { findQ = old.crsFind; findAll = !!old.crsAll; backTo = panel ? 0 : old.crsY || 0; kept = true; load(); }
    if (i.value !== findQ) i.value = findQ;
    if (document.activeElement === i) { load(); if (!panel) settle(); } /* tapped before this file arrived */
    i.addEventListener('focus', function () {
      load();
      if (kept) { kept = false; if (i.value) i.select(); } /* back from a result: typing starts a new search */
      /* on a phone, bring the box up so the results are not under the keyboard */
      if (!panel && !opening && touch()) up(calm());
    });
    w.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a'); if (a) { keepFind(); start(); if (panel) follow(e, a); } });
    i.addEventListener('input', function () { kept = false; findQ = i.value; findAll = false; backTo = 0; dropFind(); load(); applyFind(); if (!findQ.trim()) units(); });
    /* Down arrow or Enter goes to the results, the arrows move through them, Escape comes back to the box (in the panel it closes) */
    w.addEventListener('keydown', function (e) {
      var l = Array.prototype.slice.call(w.querySelectorAll('.crs-r')), at = l.indexOf(document.activeElement);
      if (e.target === i && e.key === 'Enter') { e.preventDefault(); if (l[0]) l[0].focus(); else i.blur(); }
      else if (e.key === 'ArrowDown' && l.length && (e.target === i || at > -1)) { e.preventDefault(); l[Math.min(at + 1, l.length - 1)].focus(); }
      else if (e.key === 'ArrowUp' && at > -1) { e.preventDefault(); (at ? l[at - 1] : i).focus(); }
      else if (e.key === 'Escape' && !panel) { if (e.target !== i) i.focus(); else if (i.value) { e.preventDefault(); clear(); } }
    });
  }
  function touch() { return !!window.matchMedia && matchMedia('(pointer:coarse)').matches; }
  /* the part of the screen that the sticky menu covers */
  function bar() { var h = document.querySelector('.hdr-nav'); for (; h && h !== document.body; h = h.parentElement) if (/sticky|fixed/.test(getComputedStyle(h).position)) return h.offsetHeight; return 0; }
  /* put the page's own box just under the menu if the menu covers it, it is off the screen, or (on a phone) the keyboard would hide the results.
   * The phone menu pushes the page down while it is open, so wait until it has closed. */
  var opening = false, moved = 0, kept = false;
  /* Going Back can bring the page back whole, but Safari then resets the box to its starting value, a moment after "pageshow".
   * So on the way out the word becomes that starting value, and after coming back the box is checked a few times. */
  function start() { var i = document.getElementById('crs-find-i'); if (i) i.defaultValue = findQ; }
  function heal() { var i = document.getElementById('crs-find-i'); if (!i || i.value === findQ) return; if (i.value) { findQ = i.value; applyFind(); } else { i.value = findQ; kept = true; } }
  window.addEventListener('pagehide', start);
  window.addEventListener('pageshow', function () { if (findQ) kept = true; [0, 50, 200, 600, 1500].forEach(function (ms) { setTimeout(heal, ms); }); });
  ['touchstart', 'wheel'].forEach(function (n) { window.addEventListener(n, function () { moved++; }, { passive: true }); });
  /* the menu closing, the keyboard or a late picture can still move the page: look again a few times, unless the student moves it */
  function settle() { var was = moved; up(); [80, 200, 400, 700].forEach(function (ms) { setTimeout(function () { var i = document.getElementById('crs-find-i'); if (moved === was && i && document.activeElement === i) up(); }, ms); }); }
  function up(how, n) {
    var w = document.getElementById('crs-find'), m = document.querySelector('.hdr-menu[aria-expanded="true"]'); if (!w || panel) return;
    if (m && (n || 0) < 30) { setTimeout(function () { up(how, (n || 0) + 1); }, 20); return; }
    var r = w.getBoundingClientRect(), i = document.getElementById('crs-find-i'), top = bar() + 12;
    if (r.top >= top - 4 && (touch() ? r.top <= Math.max(top, window.innerHeight * 0.3) : i.getBoundingClientRect().bottom < window.innerHeight * 0.9)) return;
    var h = document.documentElement, y = Math.max(0, window.pageYOffset + r.top - top);
    if (how === 'smooth') { window.scrollTo({ top: y, behavior: 'smooth' }); return; }
    var was = h.style.scrollBehavior; h.style.scrollBehavior = 'auto'; window.scrollTo(0, y); h.style.scrollBehavior = was;
  }
  function calm() { return window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'; }
  function finder() {
    var first = document.querySelector('details.crs-unit'), w = document.getElementById('crs-find');
    if (first && !w) { w = el('div'); w.__dcKeep = 1; parts(w); first.parentNode.insertBefore(w, first); }
    if (!w) return;
    if (!w.__on) { w.__on = 1; wire(w); }
    if (findQ.trim()) applyFind();
  }

  /* ---- the panel, for pages without a box of their own ----
   * It has its own step in the browser history, so Back closes it, and Back from a result shows the results again. */
  var panel = null, opener = null, under = [];
  function mine() { try { return !!(history.state && history.state.crsPanel); } catch (e) { return false; } }
  function fit() { var v = window.visualViewport; if (panel && v) { panel.style.height = v.height + 'px'; panel.style.top = v.offsetTop + 'px'; } } /* above the on-screen keyboard */
  /* on the whole page, because a click on plain text takes the focus out of the panel: Escape closes it, Tab goes round inside it */
  function keys(e) {
    if (!panel || e.isComposing) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key !== 'Tab') return;
    var l = Array.prototype.filter.call(panel.querySelectorAll('input,button,a[href]'), function (n) { return n.offsetWidth; }), a = document.activeElement, end = e.shiftKey ? 0 : l.length - 1;
    if (panel.contains(a) && a !== l[end]) return;
    e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus();
  }
  function show(typed) {
    if (panel) return;
    panel = el('div', 'crs-p'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'Find a topic');
    var card = el('div', 'crs-p-c'), x = el('button', 'crs-p-x'), w = el('div');
    x.type = 'button'; x.setAttribute('aria-label', 'Close search'); x.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>';
    x.addEventListener('click', close); parts(w); card.appendChild(w); card.appendChild(x); panel.appendChild(card);
    panel.addEventListener('mousedown', function (e) { if (e.target === panel) { e.preventDefault(); close(); } });
    document.addEventListener('keydown', keys, true);
    under = Array.prototype.filter.call(document.body.children, function (n) { return !n.inert && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(n.tagName); });
    document.body.appendChild(panel);
    var h = document.documentElement, gap = window.innerWidth - h.clientWidth; h.style.overflow = 'hidden'; if (gap > 0) h.style.paddingRight = gap + 'px';
    var i = w.querySelector('#crs-find-i'); if (typed) i.value = findQ = typed;
    finder(); load(); i.focus(); if (i.value && !typed) i.select();
    under.forEach(function (n) { n.inert = true; });
    fit(); if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }
  }
  function hide() {
    if (!panel) return;
    under.forEach(function (n) { n.inert = false; }); panel.parentNode.removeChild(panel); panel = null; document.removeEventListener('keydown', keys, true);
    var h = document.documentElement; h.style.overflow = ''; h.style.paddingRight = '';
    if (window.visualViewport) { visualViewport.removeEventListener('resize', fit); visualViewport.removeEventListener('scroll', fit); }
    /* the button that opened it. After Back that is not known, and on a phone it sits in the menu, which has closed */
    var o = [opener].concat(['.hdr-find-d', '.hdr-menu', '.hdr-find'].map(function (s) { return document.querySelector(s); })).filter(function (x) { return x && x.isConnected && x.offsetWidth; })[0];
    if (o) o.focus({ preventScroll: true });
  }
  function close() { var step = mine(); hide(); if (step) history.back(); }
  /* a result in the chapter that is already open: go to the section, without loading the page again */
  function follow(e, a) {
    if (a.pathname !== location.pathname || e.ctrlKey || e.metaKey || e.shiftKey || e.button || !a.classList.contains('crs-r')) return;
    var k = (/^#section-(\d+)$/.exec(a.hash) || [0, 1])[1], nav = document.querySelector('nav[aria-label="Note sections"]');
    var b = nav && Array.prototype.filter.call(nav.querySelectorAll('button'), function (x) { return x.textContent.trim().indexOf(k + '. ') === 0; })[0];
    e.preventDefault(); hide();
    if (!b) { history.replaceState(null, '', a.pathname + a.hash); location.reload(); return; }
    var go = function () { b.click(); b.focus({ preventScroll: true }); };
    if (!mine()) { go(); return; }
    window.addEventListener('popstate', function () { setTimeout(go, 0); }, { once: true }); history.back();
  }
  function open(from, typed) {
    var i = document.getElementById('crs-find-i'); opener = from || null;
    if (i && !panel) { if (typed) { i.value = typed; i.dispatchEvent(new Event('input')); } opening = true; i.focus({ preventScroll: true }); opening = false; settle(); return; }
    if (panel) return;
    try { history.pushState(Object.assign({}, history.state, { crsPanel: 1, crsFind: '' }), ''); } catch (e) {}
    show(typed);
  }
  window.addEventListener('popstate', function () { if (panel && !mine()) hide(); else if (!panel && mine()) show(); });

  function run() { units(); finder(); }
  function boot() {
    if (!document.getElementById('crs-css')) { var st = el('style'); st.id = 'crs-css'; st.textContent = CSS; document.head.appendChild(st); }
    /* reloading a page is a fresh start: do not lay the search over the chapter again */
    try { var nv = performance.getEntriesByType('navigation')[0]; if (mine() && nv && nv.type === 'reload') history.replaceState(Object.assign({}, history.state, { crsPanel: 0, crsFind: '' }), ''); } catch (e) {}
    setTimeout(function () { run(); if (mine() && !document.getElementById('crs-find')) show(); }, 0);
    /* a course page or the home page may be drawn again: put the box, the open groups and the results back */
    if (!document.querySelector('details.crs-unit,#crs-find')) return;
    var t = null;
    new MutationObserver(function () { if (t) return; t = setTimeout(function () { t = null; run(); }, 60); }).observe(document.body, { childList: true, subtree: true });
  }
  window.STATRN_FIND = { open: open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
