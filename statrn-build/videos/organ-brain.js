// How your organs work: the brain (cerebrum, cerebellum, brainstem, neurons)
const mix = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`; };
const SPARK = [[-130, -60], [-60, -110], [40, -90], [120, -40], [-120, 40], [-20, 0], [80, 40], [150, -90]];
const pulseFill = (el, k, from = '#FBDDE2', to = '#FFD86B') => { if (el) el.setAttribute('fill', mix(from, to, k)); };

export default {
  title: 'The<br>brain', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Your body’s control center', sub2: 'Think, balance, breathe, signal',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Part 1 · Cerebrum', badge: 'Think, move, sense', d: 7,
      caption: 'The <r>cerebrum</r> is the biggest part. It lets you think, remember, move on purpose, and make sense of what you see, hear, and feel.',
      art: (A) => `${A.brain(540, 820, 1.9, 'b1')}
        ${SPARK.map(([x, y]) => `<circle class="sp" cx="${540 + x * 1.9}" cy="${820 + y * 1.9}" r="16" fill="#F2C230" stroke="#B8901A" stroke-width="4" opacity="0"/>`).join('')}
        ${A.label(500, 850, 'CEREBRUM', { size: 34, fill: '#C8102E' })}
        ${A.chip(250, 470, 'think', { id: 'c1', size: 34 })}${A.chip(820, 470, 'move', { fill: '#C8102E', id: 'c2', size: 34 })}${A.chip(260, 1200, 'sense', { fill: '#2B6CB0', id: 'c3', size: 34 })}`,
      anim(u, lt, q, qa, A) {
        pulseFill(q('#b1 path'), 0.45 * A.seg(u, 0.05, 0.25) * (0.6 + 0.4 * Math.sin(lt * 4)));
        qa('.sp').forEach((s, i) => A.op(s, A.seg(u, 0.1, 0.2) * Math.max(0, Math.sin(lt * 3 + i * 1.7))));
        A.op(q('#c1'), A.seg(u, 0.2, 0.3)); A.op(q('#c2'), A.seg(u, 0.35, 0.45)); A.op(q('#c3'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Part 2 · Cerebellum', badge: 'Balance', d: 7,
      caption: 'The <r>cerebellum</r> sits low at the back. It keeps your balance and makes your movements smooth and coordinated.',
      art: (A) => `${A.brain(440, 650, 1.3, 'b2')}
        ${A.arrow(790, 830, 620, 805, { c: '#C8102E', w: 8, id: 'ar' })}${A.label(800, 880, 'CEREBELLUM', { size: 30, fill: '#C8102E', id: 'lb' })}
        <g id="bal"><g transform="translate(540 1240)"><rect x="-300" y="0" width="600" height="22" rx="11" fill="#0F1B2D"/>
        <g transform="translate(0 -118) scale(0.45)"><circle cx="0" cy="-230" r="70" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="10"/>
        <path d="M-110,-140 C-110,-160 -90,-150 0,-150 C90,-150 110,-160 110,-140 L80,-50 L75,240 C75,262 30,262 28,240 L10,60 L-10,60 L-28,240 C-30,262 -75,262 -75,240 L-80,-50Z" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="10" stroke-linejoin="round"/>
        <path d="M-100,-130 L-300,-170 M100,-130 L300,-170" stroke="#0F1B2D" stroke-width="30" stroke-linecap="round"/></g></g></g>
        <path d="M540,1262 L500,1320 L580,1320Z" fill="#5B6676"/>
        ${A.chip(220, 1080, 'balance', { id: 'c1' })}${A.chip(850, 1080, 'smooth moves', { fill: '#C8102E', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        pulseFill(q('#b2 ellipse'), A.seg(u, 0.05, 0.2) * (0.6 + 0.4 * Math.sin(lt * 4)), '#F4B6C1', '#FFD86B');
        A.op(q('#ar'), A.seg(u, 0.1, 0.2)); A.op(q('#lb'), A.seg(u, 0.1, 0.2));
        const wob = 16 * (1 - A.seg(u, 0.25, 0.75)) * Math.sin(lt * 4.5); q('#bal').setAttribute('transform', `rotate(${wob} 540 1262)`);
        A.op(q('#c1'), A.seg(u, 0.3, 0.4)); A.op(q('#c2'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Part 3 · Brainstem', badge: 'Autopilot', d: 7,
      caption: 'The <r>brainstem</r> connects the brain to the spinal cord. It runs breathing and heart rate on autopilot, even while you sleep.',
      art: (A) => `<path id="pL" d="M492,900 C470,980 330,960 300,1040" fill="none" stroke="#5B6676" stroke-width="6" stroke-dasharray="12 10"/>
        <path id="pH" d="M492,900 C520,980 740,960 760,1060" fill="none" stroke="#5B6676" stroke-width="6" stroke-dasharray="12 10"/>
        ${A.brain(420, 650, 1.3, 'b3')}
        ${A.arrow(740, 860, 560, 860, { c: '#C8102E', w: 8, id: 'ar' })}${A.label(755, 870, 'BRAINSTEM', { size: 30, fill: '#C8102E', anchor: 'start', id: 'lb' })}
        <g id="lu">${A.lungs(300, 1170, 0.5, 'lu0')}</g><g id="ht">${A.heart(760, 1170, 0.7, 'ht0')}</g>
        ${Array.from({ length: 8 }, () => `<circle class="sg" r="11" fill="#F2C230" stroke="#B8901A" stroke-width="3" opacity="0"/>`).join('')}
        ${A.label(300, 1330, 'BREATHING', { size: 28 })}${A.label(760, 1330, 'HEART RATE', { size: 28 })}`,
      anim(u, lt, q, qa, A) {
        pulseFill(q('#b3 rect'), A.seg(u, 0.05, 0.2) * (0.6 + 0.4 * Math.sin(lt * 4)), '#F4B6C1', '#FFD86B');
        A.op(q('#ar'), A.seg(u, 0.08, 0.18)); A.op(q('#lb'), A.seg(u, 0.08, 0.18));
        const on = A.seg(u, 0.2, 0.3), pL = q('#pL'), pH = q('#pH');
        qa('.sg').forEach((d, i) => { const p = i % 2 ? pH : pL, k = (lt * 0.5 + Math.floor(i / 2) / 4) % 1, P = p.getPointAtLength(p.getTotalLength() * k); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, on * (k < 0.9 ? 1 : 0)); });
        const br = 1 + 0.08 * Math.sin(lt * 2.2); q('#lu').setAttribute('transform', `translate(300 1170) scale(${br}) translate(-300 -1170)`);
        const hb = 1 + 0.07 * Math.max(0, Math.sin(lt * 7.5)); q('#ht').setAttribute('transform', `translate(760 1170) scale(${hb}) translate(-760 -1170)`);
      } },
    { kicker: 'Part 4 · Neurons', badge: 'Signals', d: 8,
      caption: '<r>Neurons</r> carry messages as electrical signals. At the <r>synapse</r>, chemical messengers pass the signal to the next cell.',
      art: (A) => `<g stroke="#0F1B2D" stroke-width="8" stroke-linecap="round" fill="none"><path d="M180,700 L120,620 M150,660 L95,670 M160,820 L100,880 M130,850 L80,830 M240,690 L250,600 M245,640 L290,600"/></g>
        <line x1="270" y1="740" x2="840" y2="740" stroke="#0F1B2D" stroke-width="14"/>
        <g stroke="#0F1B2D" stroke-width="8" stroke-linecap="round" fill="none"><path d="M840,740 L900,680 M840,740 L915,740 M840,740 L900,800"/></g>
        ${[[900, 680], [915, 740], [900, 800]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="5"/>`).join('')}
        ${[330, 450, 570, 690].map((x) => `<rect x="${x}" y="712" width="100" height="56" rx="28" fill="#FFF3C4" stroke="#0F1B2D" stroke-width="5"/>`).join('')}
        <circle cx="210" cy="750" r="75" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="7"/><circle cx="210" cy="750" r="26" fill="#C8102E" opacity=".7"/>
        <circle id="sig" cx="270" cy="740" r="24" fill="#F2C230" stroke="#B8901A" stroke-width="5" opacity="0"/>
        ${A.label(250, 905, 'CELL BODY', { size: 24 })}${A.label(560, 820, 'AXON', { size: 26 })}
        <circle cx="900" cy="740" r="88" fill="none" stroke="#5B6676" stroke-width="5" stroke-dasharray="12 10"/><line x1="860" y1="820" x2="560" y2="1010" stroke="#5B6676" stroke-width="5" stroke-dasharray="12 10"/>
        <path d="M300,1050 C300,980 400,990 470,1030 C530,1060 530,1240 470,1270 C400,1310 300,1320 300,1250Z" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="7"/>
        <rect x="620" y="1000" width="200" height="320" rx="40" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="7"/>
        ${[1060, 1120, 1180, 1240].map((y) => `<rect x="610" y="${y}" width="22" height="34" rx="6" fill="#2B6CB0"/>`).join('')}
        ${Array.from({ length: 10 }, () => `<circle class="nt" r="10" fill="#F2C230" stroke="#B8901A" stroke-width="3" opacity="0"/>`).join('')}
        ${A.label(560, 1350, 'SYNAPSE', { size: 26, fill: '#C8102E' })}
        ${A.chip(540, 600, 'electrical signal', { id: 'c1', fill: '#B8901A' })}${A.chip(860, 1350, 'next cell', { id: 'c2', size: 26 })}`,
      anim(u, lt, q, qa, A) {
        const k = (lt * 0.8) % 1, on = A.seg(u, 0.05, 0.15); q('#sig').setAttribute('cx', A.lerp(270, 860, k)); A.op(q('#sig'), on * (k < 0.95 ? 1 : 0));
        A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.5, 0.6));
        qa('.nt').forEach((d, i) => { const p = (lt * 0.6 + i / 10) % 1, y = 1070 + (i * 53) % 200; d.setAttribute('cx', A.lerp(510, 612, p)); d.setAttribute('cy', y + 10 * Math.sin(lt * 3 + i)); A.op(d, A.seg(u, 0.35, 0.45) * (p < 0.92 ? 1 : 0)); });
      } },
    { kicker: 'Nursing · Neuro checks', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Level of consciousness', 'Check it first, every time', 'Is the patient alert and oriented to person, place, time, and situation? Any drop matters.'],
        ['Glasgow Coma Scale', 'Scores 3 to 15', 'Eyes, verbal, and motor. 15 is normal. 8 or less: protect the airway.'],
        ['Pupils', 'PERRLA', 'Pupils equal, round, reactive to light and accommodation. Note the size in mm.'],
        ['Motor and sensation', 'Compare both sides', 'Grip, movement, and feeling. Report new weakness on one side.']],
      trap: 'a change in LOC is the earliest sign of rising ICP. Pupil changes come later.' },
    { kind: 'end', d: 4 },
  ],
};
