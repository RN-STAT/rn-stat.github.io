/* STAT-RN Fundamentals batch 3: chapters 9-12. Same shape as CH in fund-data.js. */
module.exports = {
  9: {
    big: 'how to spot too little or too much fluid, choose IV fluids, watch key electrolytes and care for IV sites.',
    secs: [
      { name: 'Too little or too much fluid', plain: 'A dry client has a fast heart rate, low BP and dark urine. A client with too much fluid has swelling, crackles and weight gain.',
        why: 'Fluid balance shows up in almost every body system on the NCLEX.',
        bullets: [
          '**Daily weight** is the best measure of fluid change: same time, same scale, same clothes. **1 kg = about 1 L** of fluid.',
          'Urine output should be at least **30 mL/h** (about **0.5 mL/kg/h**).',
          'Track **intake and output** for clients at risk.',
          'Older adults and infants dry out faster: older adults may not feel thirsty.'
        ],
        table: { label: 'Fluid deficit vs excess', head: ['Finding', 'Fluid volume deficit', 'Fluid volume excess'], rows: [
          ['Heart rate and pulse', '**Fast, weak** pulse', '**Bounding** pulse'],
          ['Blood pressure', '**Low**; drops on standing', '**High**'],
          ['Lungs and veins', 'Flat neck veins', '**Crackles**, distended neck veins'],
          ['Skin and weight', 'Dry mouth, poor turgor, **weight loss**', '**Edema**, **weight gain**'],
          ['Urine and labs', 'Dark urine, high specific gravity, high BUN and hematocrit', 'Dilute urine; low hematocrit (diluted)']
        ] },
        notes: [['trap', 'A weight gain of about **1 kg in a day** is fluid, not fat. Report it, especially with heart failure.']] },
      { name: 'IV fluid types', plain: 'IV fluids are matched to the body\'s concentration. Some stay in the vessels, some move into cells, and some pull water out of cells.',
        why: 'Choosing the right IV fluid, and knowing who shouldn\'t get it, is a common question.',
        bullets: [
          '**D5W** is isotonic in the bag but acts **hypotonic** once the sugar is used. Avoid it with **brain swelling**.',
          'Watch for **fluid overload** with any IV fluid: crackles, shortness of breath, rising BP.',
          'Give **hypertonic** saline slowly with close **sodium** checks, often through a central line.'
        ],
        table: { label: 'IV fluids', head: ['Type', 'Examples', 'What it does and when'], rows: [
          ['**Isotonic**', '**0.9% sodium chloride** (normal saline), **lactated Ringer\'s**', 'Stays in the vessels: **dehydration, bleeding, shock**. Only normal saline with blood.'],
          ['**Hypotonic**', '**0.45% sodium chloride**', 'Moves water **into cells**: cell dehydration, as in DKA after the first fluids. **Avoid with brain swelling or burns.**'],
          ['**Hypertonic**', '**3% sodium chloride**', 'Pulls water **out of cells**: severe low sodium, brain swelling. Watch for overload.']
        ] },
        notes: [['hook', '**Hypo = cells swell (hippo is big). Hyper = cells shrink.**']] },
      { name: 'Key electrolytes', plain: 'Sodium, potassium, calcium and magnesium keep nerves, muscles and the heart working. Small changes in potassium can be deadly.',
        why: 'Electrolyte ranges and their ECG and muscle signs are tested every year.',
        bullets: [
          '**Sodium 135–145 mEq/L**: low or high sodium mostly affects the **brain** (confusion, seizures).',
          '**Potassium 3.5–5.0 mEq/L**: high = **peaked T waves**; low = **U waves**, weakness, leg cramps.',
          '**Never give potassium IV push.** Check **urine output** before giving potassium.',
          '**Calcium 9–10.5 mg/dL**: low calcium causes **tetany**, a twitching face when tapped (Chvostek) and a hand spasm under a BP cuff (Trousseau).',
          '**Magnesium about 1.7–2.2 mg/dL**: low magnesium makes low potassium hard to fix.'
        ],
        notes: [['tie', 'Diuretics like furosemide waste potassium. Check the potassium before giving them.']] },
      { name: 'IV sites and complications', plain: 'Check the IV site often. If it looks swollen, red or the client says it hurts, stop the infusion and look closely.',
        why: 'IV complications are common, and what to do first is a frequent question.',
        bullets: [
          'Start **distal** (lower on the arm) and use the **nondominant** arm when you can.',
          'Don\'t use an arm with a **fistula**, a **mastectomy** on that side, or a blood clot.',
          'Check the site often per policy, and every time the pump alarms.',
          '**Infiltration**: site is **cool, pale and swollen**. Stop, remove the IV, **elevate** the arm, restart in the other arm.',
          '**Phlebitis**: site is **red, warm** and tender, sometimes with a hard cord. Stop, remove, apply a **warm compress**.',
          '**Extravasation** (a drug that damages tissue leaks out): **stop the infusion** and follow the antidote policy. Notify the provider.',
          '**Air embolism**: clamp the line; turn the client onto the **left side, head down**; give oxygen.'
        ],
        notes: [['hook', 'Infiltration = **cool and pale**. Phlebitis = **red and hot**.']] }
    ],
    top: ['Daily weight: 1 kg = 1 L of fluid', 'Deficit: fast weak pulse, low BP; excess: bounding pulse, crackles, edema', 'Isotonic for volume; hypotonic into cells; hypertonic out of cells', 'Potassium 3.5–5.0; never IV push; check urine output first', 'Infiltration cool and pale; phlebitis red and warm'],
    cards: [
      ['Daily weight', 'Best measure of fluid change: 1 kg = about 1 L', 0], ['Minimum urine output', 'At least 30 mL/h (0.5 mL/kg/h)', 0], ['Fluid volume excess', 'Bounding pulse, high BP, crackles, edema, weight gain', 0],
      ['Isotonic fluids', '0.9% sodium chloride, lactated Ringer\'s: stay in the vessels', 1], ['Hypotonic fluid', '0.45% sodium chloride: moves water into cells', 1], ['Hypertonic fluid', '3% sodium chloride: pulls water out of cells', 1],
      ['Normal potassium', '3.5–5.0 mEq/L', 2], ['Hyperkalemia ECG', 'Peaked T waves', 2], ['Trousseau\'s sign', 'Hand spasm with a BP cuff inflated: low calcium', 2],
      ['Infiltration', 'Cool, pale, swollen site: stop, remove, elevate', 3], ['Phlebitis', 'Red, warm, tender site: stop, remove, warm compress', 3], ['Air embolism position', 'Left side, head down', 3]
    ],
    qs: [
      ['Which finding best shows a fluid volume excess?', ['Weight loss of 1 kg', 'Bounding pulse and crackles', 'Dry mouth', 'Flat neck veins'], 1, 'Extra fluid fills the vessels and lungs.'],
      ['A client gained 2 kg since yesterday. How much fluid is this about?', ['200 mL', '1 L', '2 L', '4 L'], 2, '1 kg is about 1 L.'],
      ['Which IV fluid is used first for a client in shock from bleeding?', ['0.45% sodium chloride', '0.9% sodium chloride', 'D5W', '3% sodium chloride'], 1, 'Isotonic fluid stays in the vessels.'],
      ['Which fluid should be avoided in a client with brain swelling?', ['0.45% sodium chloride', '0.9% sodium chloride', 'Lactated Ringer\'s', '3% sodium chloride'], 0, 'Hypotonic fluid moves into brain cells and worsens swelling.'],
      ['Which ECG change goes with a potassium of 6.6 mEq/L?', ['U waves', 'Peaked T waves', 'Flat T waves', 'No change'], 1, 'Peaked T waves are a classic sign of high potassium.'],
      ['Before giving IV potassium, the nurse checks:', ['Bowel sounds', 'Urine output', 'Pupil size', 'Capillary refill'], 1, 'Potassium leaves through the kidneys; poor output causes buildup.'],
      ['An IV site is cool, pale and swollen. What does the nurse do first?', ['Flush the IV', 'Stop the infusion', 'Apply a warm compress and continue', 'Raise the bag higher'], 1, 'This is infiltration: stop, then remove and elevate.'],
      ['Which are signs of fluid volume deficit? Select all that apply.', ['Fast, weak pulse', 'Low BP on standing', 'Dark urine', 'Crackles', 'Weight loss'], [0, 1, 2, 4], 'Crackles point to excess fluid.'],
      ['A client\'s face twitches when the cheek is tapped. Which lab does the nurse check?', ['Sodium', 'Calcium', 'Glucose', 'Potassium'], 1, 'Chvostek\'s sign means low calcium.'],
      ['Air is seen in the IV tubing, and the client becomes short of breath. How is the client positioned?', ['Right side, head up', 'Left side, head down', 'Flat on the back', 'Sitting upright'], 1, 'Left side, head down traps air in the right side of the heart.']
    ]
  },
  10: {
    big: 'how to assess nutrition, choose therapeutic diets, give tube feedings safely and manage TPN.',
    secs: [
      { name: 'Nutrition assessment and safe eating', plain: 'Check weight and intake, and make sure the client can swallow safely before eating.',
        why: 'Malnutrition slows healing, and aspiration is a big safety risk.',
        bullets: [
          '**BMI 18.5–24.9** is the normal range.',
          'Unplanned **weight loss of 5% or more in a month** is significant.',
          '**Albumin** shows long-term protein status; **prealbumin** changes in a few days and shows recent change.',
          'Screen **swallowing** before food or drink after a stroke or with new trouble swallowing.',
          'To eat safely: sit **upright (90°)**, **tuck the chin**, take **small bites**, use **thickened liquids** if ordered, and stay upright **30 minutes** after.',
          'Watch for **coughing, drooling or a wet voice** while eating: signs of aspiration.'
        ],
        notes: [['trap', 'Don\'t use **straws** for a client with dysphagia unless the speech therapist says it\'s safe.']] },
      { name: 'Therapeutic diets', plain: 'Some health problems need a special diet. Know what each diet allows and limits.',
        why: '"Which food choice shows understanding?" is one of the most common NCLEX question types.',
        bullets: [
          'Advance diets **slowly** after surgery: clear liquid, then full liquid, then soft or regular, as tolerated.',
          'Foods **high in potassium**: bananas, oranges, potatoes, tomatoes, spinach, avocado.',
          'Foods **high in sodium**: canned soups, deli meats, pickles, cheese, frozen dinners, fast food.'
        ],
        table: { label: 'Therapeutic diets', head: ['Diet', 'Used for', 'Key points'], rows: [
          ['**Clear liquid**', 'Before or after procedures, GI upset', 'Broth, gelatin, apple juice, ice pops. **No milk or pulp.**'],
          ['**Full liquid**', 'Next step after clear liquid', 'Adds milk, pudding, cream soups, ice cream'],
          ['**Low sodium**', 'Heart failure, high BP, ascites', 'Avoid processed, canned and cured foods'],
          ['**Renal**', 'Kidney failure', 'Limit **sodium, potassium and phosphorus**; control fluid and protein'],
          ['**Low fat**', 'Gallbladder disease, pancreatitis', 'Avoid fried and greasy foods'],
          ['**Gluten free**', 'Celiac disease', 'No **wheat, barley or rye** (BRW)'],
          ['**High fiber**', 'Constipation, diverticulosis', 'Whole grains, fruits, vegetables, plus fluids']
        ] },
        notes: [['hook', 'Gluten free: skip **BRW**: **B**arley, **R**ye, **W**heat. Oats only if labeled gluten free.']] },
      { name: 'Tube feedings', plain: 'Make sure the tube is in the stomach, keep the head raised, and flush with water to keep the tube open.',
        why: 'Tube feeding safety centers on preventing aspiration and clogged tubes.',
        bullets: [
          'Confirm placement with an **X-ray** before the **first** use. After that, check the **tube mark** at the nose and the **pH** of the aspirate (stomach usually **5 or lower**).',
          'Keep the **head of the bed at least 30°** during feedings and for 30–60 minutes after.',
          'Flush with about **30 mL of water** before and after medicines and every 4 hours (per policy).',
          'Give each medicine **separately**, flushing between them. Don\'t mix medicines into the formula.',
          '**Stop** the feeding if the client vomits, coughs a lot or the abdomen swells; check for aspiration.',
          'Diarrhea is common; check for infection (C. diff) and the feeding rate.'
        ],
        notes: [['trap', 'The **air bubble (whoosh) test** is **not** a reliable way to check placement.']] },
      { name: 'Total parenteral nutrition (TPN)', plain: 'TPN is IV nutrition with lots of sugar. Watch the glucose, prevent infection and never stop it suddenly.',
        why: 'TPN safety points are classic test material.',
        bullets: [
          'Give through a **central line** (or PICC) on an **infusion pump**, using its own line.',
          'Check **blood glucose** every 4–6 hours; the client may need insulin.',
          '**Don\'t stop TPN suddenly**: the glucose can drop. If the bag runs out, hang **10% dextrose** until the new bag comes.',
          'Use **strict sterile technique**; change the tubing per policy (often every 24 hours). Infection is the biggest risk.',
          'Weigh the client **daily** and track intake and output.',
          '**Refeeding syndrome**: when feeding starts after starvation, **phosphorus**, potassium and magnesium can drop fast.'
        ],
        notes: [['tie', 'Don\'t try to "catch up" a TPN infusion that is behind. Run it at the ordered rate.']] }
    ],
    top: ['Upright 90°, chin tuck, small bites for dysphagia', 'Low sodium: avoid canned, cured and processed foods', 'X-ray before the first tube feeding; head of bed at least 30°', 'Flush with water before and after each medicine', 'TPN: check glucose; never stop suddenly (hang 10% dextrose)'],
    cards: [
      ['Normal BMI', '18.5–24.9', 0], ['Prealbumin', 'Shows recent changes in protein status', 0], ['Dysphagia eating position', 'Upright 90°, chin tucked, small bites', 0],
      ['Clear liquid diet', 'Broth, gelatin, apple juice, ice pops; no milk or pulp', 1], ['Renal diet', 'Limit sodium, potassium and phosphorus', 1], ['Celiac disease diet', 'No wheat, barley or rye', 1], ['High-potassium foods', 'Bananas, oranges, potatoes, tomatoes, spinach', 1],
      ['First tube placement check', 'X-ray before first use', 2], ['Gastric aspirate pH', 'Usually 5 or lower', 2], ['Tube feeding position', 'Head of bed at least 30°', 2],
      ['TPN glucose checks', 'Every 4–6 hours', 3], ['TPN bag runs out', 'Hang 10% dextrose until the new bag arrives', 3]
    ],
    qs: [
      ['Which food is allowed on a clear liquid diet?', ['Milk', 'Orange juice with pulp', 'Gelatin', 'Cream soup'], 2, 'Clear liquids you can see through, with no milk or pulp.'],
      ['Which choice shows understanding of a low-sodium diet?', ['Canned soup', 'Deli turkey sandwich', 'Fresh grilled chicken with steamed vegetables', 'Pickles'], 2, 'Fresh foods are lowest in sodium.'],
      ['Which foods should a client with celiac disease avoid? Select all that apply.', ['Wheat bread', 'Barley soup', 'Rye crackers', 'Rice', 'Corn tortillas'], [0, 1, 2], 'Rice and corn are naturally gluten free.'],
      ['Which food is highest in potassium?', ['Apple', 'Banana', 'White rice', 'Bread'], 1, 'Bananas, oranges and potatoes are high in potassium.'],
      ['What is the best way to confirm placement of a new feeding tube before first use?', ['Air bubble test', 'X-ray', 'Ask the client', 'Check for coughing'], 1, 'X-ray is the gold standard.'],
      ['How is the client positioned during a continuous tube feeding?', ['Flat', 'Head of bed at least 30°', 'Left side, head down', 'Prone'], 1, 'Raising the head prevents aspiration.'],
      ['Which actions are correct for giving medicines through a feeding tube? Select all that apply.', ['Flush with water before and after', 'Give each medicine separately', 'Mix all medicines into the formula', 'Crush extended-release tablets', 'Flush between medicines'], [0, 1, 4], 'Never mix medicines into formula or crush extended-release pills.'],
      ['The TPN bag is empty and the new bag isn\'t ready. What does the nurse hang?', ['0.9% sodium chloride', '10% dextrose', 'Lactated Ringer\'s', 'Nothing; stop the line'], 1, 'Dextrose prevents a sudden drop in glucose.'],
      ['Which lab does the nurse check most often during TPN?', ['Blood glucose', 'Hemoglobin', 'Platelets', 'INR'], 0, 'TPN is high in sugar.'],
      ['A client with dysphagia coughs and has a wet-sounding voice while eating. What does the nurse do?', ['Offer a straw', 'Stop the meal and report it', 'Give larger bites', 'Lay the client flat'], 1, 'These are signs of aspiration.']
    ]
  },
  11: {
    big: 'urinary and bowel care, ostomies, pressure injury prevention and staging, and wound care.',
    secs: [
      { name: 'Urinary elimination', plain: 'Keep catheters clean and drain downhill, and take them out as soon as you can.',
        why: 'Catheter-related infections are common and preventable, and they show up on the test.',
        bullets: [
          'Insert urinary catheters with **sterile technique**.',
          'Keep the bag **below the bladder** and **off the floor**; keep the tubing free of kinks.',
          '**Remove the catheter as soon as possible** to prevent a urinary tract infection (CAUTI).',
          'After removal, the client should **void within about 6–8 hours**. Use a **bladder scan** if they can\'t.',
          'Get a urine sample from the **catheter port** with a sterile syringe, **never from the bag**.',
          'In older adults, a UTI may show up only as **new confusion**.'
        ],
        notes: [['trap', 'Don\'t raise the drainage bag above the bladder, even when moving the client: urine flows back in.']] },
      { name: 'Bowel elimination and ostomies', plain: 'Fiber, fluids and activity prevent constipation. A healthy stoma is pink, red and moist.',
        why: 'Enema technique and ostomy care are common skills questions.',
        bullets: [
          'Prevent constipation: **fiber** (about 25–30 g a day), **fluids** unless restricted, and **activity**.',
          '**Enema**: client on the **left side (Sims)**; insert the tip about **3–4 inches** in adults; hold the bag about **12–18 inches** above the anus. Stop and wait if cramping.',
          'Liquid stool **seeping** around hard stool can mean a **fecal impaction**.',
          'A healthy **stoma** is **pink-red and moist**. **Pale, dusky, purple or black** = poor blood flow: report it right away.',
          'Cut the pouch opening about **1/8 inch (3 mm) larger** than the stoma. Empty the pouch when it is **1/3 to 1/2 full**.',
          'An **ileostomy** drains liquid stool: watch for **dehydration** and low potassium.'
        ],
        notes: [['hook', 'Enema: lie on the **Left** so it flows **Lower** into the colon.']] },
      { name: 'Pressure injuries', plain: 'Pressure over bony areas cuts off blood flow. Turn the client often, protect the skin, and know the stages.',
        why: 'Pressure injury prevention and staging are tested in almost every fundamentals exam.',
        bullets: [
          'Use the **Braden scale** to check risk: **18 or less** means the client is at risk (lower = higher risk).',
          'Reposition at least **every 2 hours in bed** and **every hour in a chair**.',
          'Keep the head of the bed at **30° or lower** when you can, to reduce **shear**. Use a **lift sheet**; don\'t drag.',
          'Keep skin **clean and dry**; manage incontinence quickly.',
          'Support **nutrition**: protein, calories, vitamin C, zinc and fluids.',
          '**Don\'t massage** red areas over bony spots.'
        ],
        table: { label: 'Pressure injury stages', head: ['Stage', 'What you see'], rows: [
          ['**Stage 1**', 'Intact skin with redness that **doesn\'t blanch**'],
          ['**Stage 2**', 'Shallow, open, **partial-thickness** wound or a blister'],
          ['**Stage 3**', '**Full thickness**; fat may show, **no bone or tendon**'],
          ['**Stage 4**', '**Bone, tendon or muscle** exposed'],
          ['**Unstageable**', 'Wound base covered by slough or eschar'],
          ['**Deep tissue injury**', 'Intact **purple or maroon** skin, or a blood-filled blister']
        ] },
        notes: [['trap', 'Never "reverse stage" a healing wound: a healing stage 4 is still a stage 4.']] },
      { name: 'Wound care', plain: 'Watch wounds for infection and know the emergency when a wound opens and organs come through.',
        why: 'Drainage types and wound emergencies are common NCLEX items.',
        bullets: [
          'Drainage: **serous** (clear), **sanguineous** (bloody), **serosanguineous** (pink), **purulent** (thick, cloudy: infection).',
          'Signs of infection: **redness, warmth, swelling, pus, fever** and rising pain.',
          'Clean from the **cleanest area to the dirtiest**: from the incision outward.',
          '**Dehiscence**: the wound edges separate.',
          '**Evisceration** (organs come through): cover with a **sterile saline-soaked dressing**, place in **low Fowler\'s with knees bent**, keep **NPO**, call the surgeon. **Don\'t push the organs back.**',
          'Use **cold** in the first 24–48 hours after an injury; **heat** later to improve blood flow.'
        ],
        notes: [['tie', 'Splinting the incision with a pillow when coughing helps prevent dehiscence.']] }
    ],
    top: ['Catheter bag below the bladder; remove the catheter as soon as possible', 'Enema: left side, 3–4 inches, bag 12–18 inches up', 'Healthy stoma: pink-red and moist; dusky or black = report', 'Turn every 2 hours in bed; don\'t massage red bony areas', 'Evisceration: sterile saline dressing, knees bent, call the surgeon'],
    cards: [
      ['Catheter bag', 'Below the bladder and off the floor', 0], ['Urine sample from a catheter', 'From the port with a sterile syringe, never the bag', 0], ['Void after catheter removal', 'Within about 6–8 hours', 0],
      ['Enema position', 'Left side-lying (Sims)', 1], ['Healthy stoma', 'Pink-red and moist', 1], ['Ostomy pouch opening', 'About 1/8 inch (3 mm) larger than the stoma', 1],
      ['Braden scale', '18 or less = at risk for pressure injury', 2], ['Stage 1 pressure injury', 'Intact skin with redness that doesn\'t blanch', 2], ['Stage 4 pressure injury', 'Bone, tendon or muscle exposed', 2],
      ['Serosanguineous drainage', 'Pink, thin drainage', 3], ['Purulent drainage', 'Thick and cloudy: infection', 3], ['Evisceration care', 'Sterile saline-soaked dressing, knees bent, call the surgeon', 3]
    ],
    qs: [
      ['Where does the nurse get a urine sample from a client with a catheter?', ['The drainage bag', 'The catheter port with a sterile syringe', 'By disconnecting the tubing', 'From the bedpan'], 1, 'The bag holds old, contaminated urine.'],
      ['How is the client positioned for an enema?', ['Right side', 'Left side (Sims)', 'Prone', 'High Fowler\'s'], 1, 'Left side follows the shape of the colon.'],
      ['Which stoma finding does the nurse report right away?', ['Pink and moist', 'Red and moist', 'Dark purple', 'Slight bleeding when cleaned'], 2, 'Dusky or purple means poor blood flow.'],
      ['A client with an ileostomy has watery output. What is the priority risk?', ['Constipation', 'Dehydration', 'Weight gain', 'High blood pressure'], 1, 'Ileostomies lose fluid and electrolytes.'],
      ['Intact skin over the sacrum is red and doesn\'t blanch. What stage is this?', ['Stage 1', 'Stage 2', 'Stage 3', 'Unstageable'], 0, 'Nonblanchable redness on intact skin is stage 1.'],
      ['Which actions help prevent pressure injuries? Select all that apply.', ['Reposition at least every 2 hours in bed', 'Massage red bony areas', 'Use a lift sheet to move the client', 'Keep the skin clean and dry', 'Raise the head of the bed to 60° all day'], [0, 2, 3], 'Massage and high head-of-bed angles cause damage and shear.'],
      ['A wound with exposed bone is staged as:', ['Stage 2', 'Stage 3', 'Stage 4', 'Deep tissue injury'], 2, 'Bone, tendon or muscle means stage 4.'],
      ['Which drainage suggests infection?', ['Serous', 'Serosanguineous', 'Purulent', 'Sanguineous'], 2, 'Thick, cloudy drainage suggests infection.'],
      ['A client coughs and says, "Something popped." Intestine is visible in the incision. What does the nurse do first?', ['Push the intestine back in', 'Cover with a sterile saline-soaked dressing', 'Give a drink of water', 'Have the client walk'], 1, 'Keep the organs moist and protected, then call the surgeon.'],
      ['Which actions prevent catheter-associated UTIs? Select all that apply.', ['Keep the bag below the bladder', 'Remove the catheter as soon as possible', 'Place the bag on the floor', 'Keep tubing free of kinks', 'Use sterile technique to insert'], [0, 1, 3, 4], 'The bag should never touch the floor.']
    ]
  },
  12: {
    big: 'preventing problems from immobility, using canes, walkers and crutches, positioning, and caring for clients at the end of life.',
    secs: [
      { name: 'Immobility and safe moving', plain: 'Lying in bed harms almost every body system. Get clients moving safely and early.',
        why: 'Immobility complications and safe transfers are tested often.',
        bullets: [
          'Immobility causes **blood clots**, **pneumonia**, **pressure injuries**, **constipation**, **muscle loss**, **contractures**, bone loss and **kidney stones**.',
          'Prevent it with **range of motion**, turning, deep breathing, fluids and **early walking**.',
          'Use **sequential compression devices** as ordered to prevent DVT.',
          'Before standing, have the client **dangle** at the edge of the bed to prevent **orthostatic hypotension**.',
          'Use a **gait belt**. If a client starts to fall, **ease them to the floor**; don\'t try to hold them up.',
          'Transfer **toward the client\'s strong side**, with the wheelchair **locked**.',
          'Body mechanics: **wide base**, **bend the knees**, keep the load **close**, lift with the **legs**.'
        ],
        notes: [['trap', 'Pushing up on a walker, cane or the bed rail is fine; letting the client hold onto **your neck** is not.']] },
      { name: 'Canes, walkers and crutches', plain: 'Each device has rules. The cane goes on the strong side, and the weak leg moves with it.',
        why: '"Which action shows correct use?" questions about devices are very common.',
        bullets: [
          'Fit: the top of the cane or walker should be at the **wrist crease**, with elbows bent about **15–30°**.',
          'Crutches: **2–3 finger widths** below the armpit; weight goes on the **hands**, not the armpits.',
          'Stairs with crutches: **"Up with the good, down with the bad."**'
        ],
        table: { label: 'Assistive devices', head: ['Device', 'How to use it', 'Common mistake'], rows: [
          ['**Cane**', 'Hold on the **strong side**; move the **cane and weak leg together**', 'Holding it on the weak side'],
          ['**Walker**', 'Move the walker forward, then **step into it**, weak leg first', 'Walking too far into or behind it; using it on stairs'],
          ['**Crutches**', 'Pads **2–3 finger widths** below the armpit; weight on the hands', 'Leaning on the armpits (nerve damage)']
        ] },
        notes: [['hook', 'Stairs: **Up with the good** (strong leg first), **down with the bad** (weak leg and crutches first).']] },
      { name: 'Common client positions', plain: 'Positions are used to help breathing, prevent harm and support procedures.',
        why: 'Positioning questions often hide a safety point.',
        bullets: [
          '**Semi-Fowler\'s** (30–45°) and **high Fowler\'s** (about 90°): breathing problems, eating, tube feedings.',
          '**Sims\' (left side-lying)**: enemas and rectal exams.',
          '**Trendelenburg** (head down): placing a central line in the neck; **avoid** with brain swelling or breathing trouble.',
          '**Side-lying**: unconscious clients and after a tonsillectomy, to let secretions drain.',
          'After a **liver biopsy**: lie on the **right side** to put pressure on the site.',
          '**Prone**: can improve oxygenation in severe ARDS.',
          '**Supine with legs raised** can help a client who is fainting.'
        ],
        notes: [['tie', 'After a cardiac catheterization through the groin, keep the leg **straight** for the ordered time.']] },
      { name: 'End-of-life care', plain: 'At the end of life, comfort comes first. Support the family and respect their beliefs.',
        why: 'End-of-life and grief questions test both clinical signs and communication.',
        bullets: [
          '**Palliative care** focuses on comfort and can be given **with** curative care. **Hospice** is for a life expectancy of about **6 months or less**.',
          'Signs death is near: **mottled, cool** hands and feet, **Cheyne-Stokes** breathing, less urine, less responsiveness, and a **"death rattle"**.',
          'For a death rattle: **reposition** the client on the side; give **glycopyrrolate or atropine** as ordered.',
          'Treat **pain and air hunger** with opioids; keep the **mouth moist**.',
          '**Hearing** is often the **last sense** to go: keep talking to the client.',
          'After death: respect **cultural and religious** practices, place the body **flat** with a pillow under the head, put dentures in, and let the family visit.',
          'Grief stages (Kübler-Ross): **denial, anger, bargaining, depression, acceptance**. People move back and forth.'
        ],
        notes: [['trap', 'Use **open, honest** communication. Avoid "Everything will be fine" or "I know how you feel."']] }
    ],
    top: ['Dangle before standing; transfer toward the strong side', 'Cane on the strong side; move cane and weak leg together', 'Crutches: 2–3 finger widths below the armpit; up with the good, down with the bad', 'Death rattle: reposition; hearing is the last sense', 'Hospice = about 6 months or less; palliative care can run with cure'],
    cards: [
      ['Immobility complications', 'Clots, pneumonia, pressure injuries, constipation, contractures', 0], ['Dangling', 'Sitting at the edge of the bed before standing to prevent orthostatic hypotension', 0], ['Transfer direction', 'Toward the client\'s strong side', 0],
      ['Cane', 'Hold on the strong side; move the cane and weak leg together', 1], ['Crutch fit', '2–3 finger widths below the armpit; weight on the hands', 1], ['Crutches on stairs', 'Up with the good, down with the bad', 1],
      ['Sims\' position', 'Left side-lying: enemas', 2], ['After a liver biopsy', 'Lie on the right side', 2], ['High Fowler\'s', 'Head of bed about 90°: breathing and eating', 2],
      ['Hospice', 'For a life expectancy of about 6 months or less', 3], ['Death rattle', 'Reposition; glycopyrrolate or atropine as ordered', 3], ['Last sense to go', 'Hearing', 3]
    ],
    qs: [
      ['On which side does the client hold a cane?', ['The weak side', 'The strong side', 'Either side', 'The dominant hand'], 1, 'The cane supports the weak leg from the strong side.'],
      ['How does a client with crutches go up stairs?', ['Crutches first', 'Weak leg first', 'Strong leg first', 'Both legs together'], 2, 'Up with the good.'],
      ['Where should the crutch pads rest?', ['In the armpit', '2–3 finger widths below the armpit', 'At the waist', 'At the elbow'], 1, 'Pressure in the armpit can injure nerves.'],
      ['Which are complications of immobility? Select all that apply.', ['Pneumonia', 'Blood clots', 'Constipation', 'Contractures', 'Weight gain from muscle'], [0, 1, 2, 3], 'Immobility causes muscle loss, not muscle gain.'],
      ['A client feels dizzy when standing after 3 days in bed. What should the nurse have done first?', ['Have the client dangle at the edge of the bed', 'Stand the client quickly', 'Give a sedative', 'Lower the head of the bed'], 0, 'Dangling lets the BP adjust.'],
      ['What position is used for an enema?', ['Right side', 'Left Sims\'', 'Supine', 'Trendelenburg'], 1, 'Left side follows the colon.'],
      ['After a liver biopsy, the client lies:', ['On the left side', 'On the right side', 'Prone', 'High Fowler\'s'], 1, 'The right side puts pressure on the biopsy site.'],
      ['A dying client has noisy, gurgling breathing. What does the nurse do first?', ['Suction deeply every hour', 'Turn the client onto the side', 'Give IV fluids', 'Start oxygen at 15 L/min'], 1, 'Repositioning lets secretions drain.'],
      ['Which signs show death is near? Select all that apply.', ['Mottled, cool feet', 'Cheyne-Stokes breathing', 'Less urine output', 'Increased appetite', 'Less responsive'], [0, 1, 2, 4], 'Appetite decreases near death.'],
      ['A family member asks if the dying client can still hear them. What does the nurse say?', ['"No, they are unconscious."', '"Hearing is often the last sense to go, so keep talking to them."', '"Only if they open their eyes."', '"It doesn\'t matter now."'], 1, 'Hearing often stays until the end.']
    ]
  }
};
