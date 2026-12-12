// Med-Surg I: post-op complications on a timeline
const NODES = [[170, 'HOURS'], [400, 'DAYS 1–2'], [650, 'DAYS 3–5'], [890, 'DAYS 5–8']];
const timeline = (A, n) => `<line x1="110" y1="450" x2="970" y2="450" stroke="#C9CED6" stroke-width="10" stroke-linecap="round"/>
  <line id="tl${n}" x1="110" y1="450" x2="110" y2="450" stroke="#C8102E" stroke-width="10" stroke-linecap="round"/>
  ${NODES.map(([x, t], i) => `<circle cx="${x}" cy="450" r="${i === n ? 22 : 14}" fill="${i <= n ? '#C8102E' : '#C9CED6'}" stroke="#fff" stroke-width="4"/>${A.label(x, 510, t, { size: 22, fill: i === n ? '#C8102E' : '#8A93A3' })}`).join('')}`;
const growLine = (q, n, u, A) => { const x0 = n ? NODES[n - 1][0] : 110, x1 = NODES[n][0]; q(`#tl${n}`).setAttribute('x2', x0 + (x1 - x0) * A.seg(u, 0, 0.15)); };
const vital = (x, y, w, id, text) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="#0F1B2D"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="36" fill="#fff">${text}</text></g>`;
const ALV = [[0, 0], [-70, -60], [70, -60], [-90, 40], [90, 40], [0, 95], [0, -110]];
export default {
  title: '<span style="font-size:124px;letter-spacing:-5px">Post-op<br>complications</span>', titleLines: 2, titleKicker: 'med-surg in motion',
  sub: 'What goes wrong, and when', sub2: 'Bleeding, lungs, clots, the wound',
  endTitle: 'Full Med-Surg notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Bleeding', badge: 'First hours', d: 7,
      caption: 'Early on, watch for <r>bleeding</r>: a soaked dressing, falling BP, rising HR, and low urine output.',
      art: (A) => `${timeline(A, 0)}
        <rect x="90" y="600" width="460" height="560" rx="60" fill="#FBDDE2" stroke="#C8102E" stroke-width="5"/>
        <rect x="230" y="680" width="180" height="400" rx="14" fill="#fff" stroke="#0F1B2D" stroke-width="5"/>
        <ellipse id="stain" cx="320" cy="880" rx="0" ry="0" fill="#C8102E" opacity=".8"/>
        ${A.label(320, 1220, 'DRESSING', { size: 24 })}
        ${vital(790, 700, 380, 'bp', 'BP 118/76')}${vital(790, 840, 380, 'hr', 'HR 82')}${vital(790, 980, 380, 'uo', 'Urine 50 mL/hr')}
        ${A.chip(790, 1130, 'hypovolemia', { fill: '#C8102E', id: 'c1' })}`,
      anim(u, lt, q, qa, A) {
        growLine(q, 0, u, A);
        const k = A.seg(u, 0.15, 0.75); q('#stain').setAttribute('rx', 75 * k); q('#stain').setAttribute('ry', 170 * k);
        const m = A.seg(u, 0.25, 0.8);
        q('#bp-t').textContent = `BP ${Math.round(118 - 30 * m)}/${Math.round(76 - 20 * m)}`; q('#hr-t').textContent = `HR ${Math.round(82 + 42 * m)}`; q('#uo-t').textContent = `Urine ${Math.round(50 - 30 * m)} mL/hr`;
        ['#bp', '#hr', '#uo'].forEach((id) => q(id + ' rect').setAttribute('fill', m > 0.5 ? '#C8102E' : '#0F1B2D'));
        A.op(q('#c1'), A.seg(u, 0.7, 0.8));
      } },
    { kicker: 'Step 2 · Atelectasis', badge: 'Days 1–2', d: 8,
      caption: 'Shallow breaths collapse alveoli: <r>atelectasis</r>. Use the <r>incentive spirometer</r>, cough, deep breathe, and walk early.',
      art: (A) => `${timeline(A, 1)}
        ${ALV.map(([dx, dy]) => `<circle class="alv" cx="${300 + dx}" cy="${830 + dy}" r="52" fill="#F4B6C1" stroke="#C8102E" stroke-width="6"/>`).join('')}
        <path d="M300,1060 L300,960" stroke="#0F1B2D" stroke-width="12" stroke-linecap="round"/>${A.label(300, 1110, 'ALVEOLI', { size: 24 })}
        <rect x="640" y="600" width="200" height="520" rx="24" fill="#fff" stroke="#0F1B2D" stroke-width="7"/>
        ${[0, 1, 2, 3, 4].map((i) => `<line x1="640" x2="675" y1="${1040 - i * 100}" y2="${1040 - i * 100}" stroke="#0F1B2D" stroke-width="4"/>`).join('')}
        <rect id="pis" x="665" y="1060" width="150" height="40" rx="10" fill="#F2C230" stroke="#0F1B2D" stroke-width="5"/>
        <rect x="610" y="1120" width="260" height="40" rx="12" fill="#5B6676"/>
        <path d="M870,1140 C940,1140 960,1080 960,1000 L960,760" fill="none" stroke="#0F1B2D" stroke-width="14" stroke-linecap="round"/>
        <rect x="935" y="720" width="50" height="50" rx="8" fill="#E3E7EC" stroke="#0F1B2D" stroke-width="5"/>
        ${A.label(740, 1210, 'INCENTIVE SPIROMETER', { size: 22 })}
        ${A.chip(300, 1290, 'cough + deep breathe', { fill: '#2B6CB0', id: 'c1', size: 28 })}${A.chip(780, 1290, 'walk early', { fill: '#2E8B57', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        growLine(q, 1, u, A);
        const col = A.seg(u, 0.1, 0.3) * (1 - A.seg(u, 0.4, 0.75)), r = 52 - 30 * col;
        qa('.alv').forEach((c) => { c.setAttribute('r', r); c.setAttribute('fill', col > 0.5 ? '#C9CED6' : '#F4B6C1'); });
        const br = A.seg(u, 0.35, 0.75) * (0.5 + 0.5 * Math.sin(lt * 2 - 1.5)); q('#pis').setAttribute('y', 1060 - 380 * br);
        A.op(q('#c1'), A.seg(u, 0.55, 0.65)); A.op(q('#c2'), A.seg(u, 0.65, 0.75));
      } },
    { kicker: 'Step 3 · DVT and PE', badge: 'Days 3–5', d: 8,
      caption: 'A <r>clot</r> in a leg vein (DVT) can travel to the lungs (PE). Prevent it: leg exercises, <r>SCDs</r>, anticoagulants as ordered.',
      art: (A) => `${timeline(A, 2)}
        <path d="M200,580 L420,580 L410,1180 L540,1240 L540,1310 L200,1310Z" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="7" stroke-linejoin="round"/>
        <path id="vein" d="M300,1260 C300,1100 320,900 305,580" fill="none" stroke="#2B6CB0" stroke-width="16" stroke-linecap="round"/>
        <rect id="scd" x="190" y="960" width="240" height="240" rx="30" fill="#7FB6E0" stroke="#0F1B2D" stroke-width="5" opacity="0"/>
        <ellipse id="clot" cx="303" cy="1080" rx="0" ry="0" fill="#7A1020"/>
        <circle id="emb" r="16" fill="#7A1020" opacity="0"/>
        ${A.chip(740, 640, 'can travel to lungs: PE', { fill: '#7A1020', id: 'c0', size: 28 })}
        ${A.chip(740, 790, 'move the legs', { fill: '#2E8B57', id: 'c1' })}${A.chip(740, 910, 'SCDs', { fill: '#2B6CB0', id: 'c2' })}${A.chip(740, 1030, 'anticoagulant as ordered', { fill: '#7A4FB5', id: 'c3', size: 28 })}
        ${A.label(740, 1180, 'DVT SIGNS: CALF PAIN,', { size: 22, fill: '#5B6676', id: 'sg' })}${A.label(740, 1215, 'SWELLING, WARMTH', { size: 22, fill: '#5B6676', id: 'sg2' })}`,
      anim(u, lt, q, qa, A) {
        growLine(q, 2, u, A);
        const k = A.seg(u, 0.1, 0.3); q('#clot').setAttribute('rx', 16 * k); q('#clot').setAttribute('ry', 50 * k);
        const t = A.seg(u, 0.3, 0.5), p = q('#vein'), L = p.getTotalLength(), P = p.getPointAtLength(L * (0.25 + 0.75 * t));
        q('#emb').setAttribute('cx', P.x); q('#emb').setAttribute('cy', P.y); A.op(q('#emb'), t > 0 && t < 1 ? 1 : 0); A.op(q('#c0'), A.seg(u, 0.42, 0.5));
        A.op(q('#sg'), A.seg(u, 0.15, 0.25)); A.op(q('#sg2'), A.seg(u, 0.15, 0.25));
        const sc = A.seg(u, 0.62, 0.7); A.op(q('#scd'), 0.75 * sc); const sq = sc * 12 * Math.max(0, Math.sin(lt * 3));
        q('#scd').setAttribute('x', 190 + sq); q('#scd').setAttribute('width', 240 - 2 * sq);
        A.op(q('#c1'), A.seg(u, 0.55, 0.62)); A.op(q('#c2'), A.seg(u, 0.64, 0.71)); A.op(q('#c3'), A.seg(u, 0.73, 0.8));
      } },
    { kicker: 'Step 4 · The wound', badge: 'Days 5–8', d: 9,
      caption: 'Wound opens (<r>dehiscence</r>) or organs push out (<r>evisceration</r>)? Cover with a <r>sterile saline-moist</r> dressing and call the surgeon.',
      art: (A) => `${timeline(A, 3)}
        <rect x="80" y="600" width="480" height="520" rx="60" fill="#FBDDE2" stroke="#C8102E" stroke-width="5"/>
        <ellipse id="gap" cx="320" cy="860" rx="170" ry="0" fill="#7A1020"/>
        <g id="bow" opacity="0">${[[-90, 0], [-30, -10], [30, 5], [90, -5]].map(([dx, dy]) => `<circle cx="${320 + dx}" cy="${860 + dy}" r="42" fill="#F4B6C1" stroke="#C8102E" stroke-width="5"/>`).join('')}</g>
        <g id="lo">${[0, 1, 2, 3, 4].map((i) => `<line x1="${180 + i * 70}" y1="845" x2="${180 + i * 70}" y2="875" stroke="#0F1B2D" stroke-width="5"/>`).join('')}<line x1="150" y1="860" x2="490" y2="860" stroke="#0F1B2D" stroke-width="6"/></g><g id="up">${[0, 1, 2, 3, 4].map((i) => `<line x1="${180 + i * 70}" y1="845" x2="${180 + i * 70}" y2="875" stroke="#0F1B2D" stroke-width="5"/>`).join('')}<line x1="150" y1="860" x2="490" y2="860" stroke="#0F1B2D" stroke-width="6"/></g>
        <g id="drs" opacity="0"><rect x="130" y="730" width="380" height="260" rx="16" fill="#D6EAF8" stroke="#2B6CB0" stroke-width="6"/>${A.label(320, 850, 'STERILE,', { size: 26, fill: '#2B6CB0' })}${A.label(320, 890, 'SALINE-MOIST', { size: 26, fill: '#2B6CB0' })}</g>
        ${A.chip(320, 1180, 'do not push organs back', { fill: '#C8102E', id: 'c1', size: 26 })}
        <g id="bed" opacity="0">${A.label(800, 720, 'LOW FOWLER’S,', { size: 24 })}${A.label(800, 756, 'KNEES BENT', { size: 24 })}
          <rect x="610" y="1000" width="390" height="30" rx="10" fill="#5B6676"/><line x1="630" y1="1030" x2="630" y2="1090" stroke="#5B6676" stroke-width="10"/><line x1="980" y1="1030" x2="980" y2="1090" stroke="#5B6676" stroke-width="10"/>
          <g id="torso"><line x1="800" y1="980" x2="660" y2="980" stroke="#0F1B2D" stroke-width="30" stroke-linecap="round"/><circle cx="620" cy="975" r="38" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/></g>
          <polyline id="legs" points="800,980 880,980 970,980" fill="none" stroke="#0F1B2D" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/></g>
        ${A.chip(800, 1200, 'call the surgeon', { fill: '#0F1B2D', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        growLine(q, 3, u, A);
        const o = A.seg(u, 0.05, 0.25); q('#gap').setAttribute('ry', 70 * o); q('#up').setAttribute('transform', `translate(0 ${-60 * o})`); q('#lo').setAttribute('transform', `translate(0 ${60 * o})`);
        A.op(q('#bow'), A.seg(u, 0.18, 0.3)); A.op(q('#drs'), A.seg(u, 0.38, 0.46)); A.op(q('#c1'), A.seg(u, 0.42, 0.5));
        A.op(q('#bed'), A.seg(u, 0.52, 0.58)); const r = A.seg(u, 0.58, 0.72);
        q('#torso').setAttribute('transform', `rotate(${30 * r} 800 980)`);
        q('#legs').setAttribute('points', `800,980 ${880 - 10 * r},${980 - 60 * r} 970,980`);
        A.op(q('#c2'), A.seg(u, 0.75, 0.83));
      } },
    { kicker: 'Nursing · Prevent and catch', d: 13, itemStart: 0.7, itemGap: 1.4, trapAt: 7.5,
      cards: [['Incentive spirometer', '10 times an hour while awake', 'Slow, deep breath in. Hold it, then breathe out.'],
        ['Early ambulation', 'The best all-around prevention', 'Helps the lungs, prevents clots, wakes up the bowel.'],
        ['Wound infection', 'Red, warm, drainage, fever', 'Report pus, spreading redness, or a fever.'],
        ['Evisceration', 'Emergency', 'Saline-moist sterile dressing. Stay with the patient.']],
      trap: 'never push eviscerated organs back in. Cover, position, and call the surgeon.' },
    { kind: 'end', d: 4 },
  ],
};
