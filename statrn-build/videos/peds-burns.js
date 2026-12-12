// Peds burns: airway, depth, size, Parkland fluids
const pillv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const palm = (x, y, cls = 'pm') => `<g class="${cls}" opacity="0" transform="translate(${x} ${y})"><ellipse cx="0" cy="10" rx="26" ry="30" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/>${[-18, -6, 6, 18].map((dx) => `<rect x="${dx - 5}" y="-38" width="10" height="26" rx="5" fill="#F2C230" stroke="#0F1B2D" stroke-width="3"/>`).join('')}</g>`;
const fmt = (n) => Math.round(n).toLocaleString('en-US');
export default {
  title: '<span style="font-size:156px;letter-spacing:-5px">Peds<br>burns</span>', titleLines: 2, titleKicker: 'peds in motion',
  sub: 'Airway, depth, size, fluids', sub2: 'Parkland, urine output, and pain control',
  endTitle: 'Full peds notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Airway first', badge: 'Inhalation', d: 7,
      caption: 'Facial burns, singed nose hairs, soot, hoarseness, or stridor: <r>airway first</r>. Swelling can close it fast.',
      art: (A) => `<circle cx="540" cy="820" r="230" fill="#FBDDE2" stroke="#C8102E" stroke-width="8"/>
        <circle id="sw" cx="540" cy="820" r="160" fill="#F4B6C1"/><circle id="lum" cx="540" cy="820" r="160" fill="#FFFEF7" stroke="#0F1B2D" stroke-width="6"/>
        ${A.label(540, 830, 'AIRWAY', { size: 28, fill: '#5B6676', id: 'al' })}
        ${A.chip(250, 500, 'singed nose hair', { fill: '#C8102E', id: 'c1', size: 28 })}${A.chip(860, 500, 'soot', { fill: '#0F1B2D', id: 'c2' })}
        ${A.chip(230, 1140, 'hoarse voice', { fill: '#5B6676', id: 'c3' })}${A.chip(850, 1140, 'stridor', { fill: '#C8102E', id: 'c4' })}${A.chip(540, 1270, 'facial burns', { fill: '#7A4FB5', id: 'c5' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.2, 0.85); q('#lum').setAttribute('r', 160 - 100 * k); q('#sw').setAttribute('r', 160 + 30 * k);
        ['#c1', '#c2', '#c3', '#c4', '#c5'].forEach((id, i) => A.op(q(id), A.seg(u, 0.05 + i * 0.1, 0.13 + i * 0.1)));
        A.op(q('#al'), 1 - A.seg(u, 0.4, 0.55));
      } },
    { kicker: 'Step 2 · Depth', badge: '3 depths', d: 7,
      caption: 'Superficial: red, painful. Partial: <r>blisters</r>, very painful. Full thickness: white or leathery, less pain.',
      art: (A) => `<rect x="100" y="560" width="500" height="90" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="5"/>
        <rect x="100" y="650" width="500" height="230" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="5"/>
        <rect x="100" y="880" width="500" height="220" fill="#F6E7B8" stroke="#0F1B2D" stroke-width="5"/>
        ${A.label(120, 545, 'EPIDERMIS', { size: 22, anchor: 'start', fill: '#5B6676' })}${A.label(120, 700, 'DERMIS', { size: 22, anchor: 'start', fill: '#5B6676' })}${A.label(120, 930, 'FAT', { size: 22, anchor: 'start', fill: '#5B6676' })}
        <path id="bl" d="M250,560 Q350,470 450,560Z" fill="#FFF6E0" stroke="#0F1B2D" stroke-width="5" opacity="0"/>
        <rect id="burn" x="100" y="560" width="500" height="0" fill="#C8102E" opacity=".45"/>
        <g id="d1" opacity=".3">${A.label(640, 610, 'SUPERFICIAL', { size: 26, anchor: 'start', fill: '#C8102E' })}${A.label(640, 650, 'red, painful', { size: 30, anchor: 'start', ls: 0 })}</g>
        <g id="d2" opacity=".3">${A.label(640, 760, 'PARTIAL', { size: 26, anchor: 'start', fill: '#C8102E' })}${A.label(640, 800, 'blisters, very painful', { size: 30, anchor: 'start', ls: 0 })}</g>
        <g id="d3" opacity=".3">${A.label(640, 960, 'FULL', { size: 26, anchor: 'start', fill: '#C8102E' })}${A.label(640, 1000, 'white or leathery,', { size: 30, anchor: 'start', ls: 0 })}${A.label(640, 1040, 'less pain', { size: 30, anchor: 'start', ls: 0 })}</g>`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.05, 0.2), b = A.seg(u, 0.3, 0.45), c = A.seg(u, 0.55, 0.7);
        q('#burn').setAttribute('height', 90 * a + 200 * b + 250 * c);
        A.op(q('#d1'), 0.3 + 0.7 * a * (1 - 0.6 * b)); A.op(q('#d2'), 0.3 + 0.7 * b * (1 - 0.6 * c)); A.op(q('#d3'), 0.3 + 0.7 * c);
        A.op(q('#bl'), b * (1 - c)); q('#burn').setAttribute('fill', c > 0.5 ? '#8A6A5A' : '#C8102E');
      } },
    { kicker: 'Step 3 · Size', badge: 'Lund-Browder', d: 7,
      caption: 'Use <r>Lund-Browder</r> for kids: the head is a bigger share of the body. The child’s own palm is about 1%.',
      art: (A) => `${A.person(330, 930, 1.15, 'p')}<circle cx="330" cy="666" r="105" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="7"/>
        <ellipse cx="330" cy="900" rx="95" ry="110" fill="#C8102E" opacity=".35"/>
        ${palm(290, 840)}${palm(370, 840)}${palm(290, 940)}${palm(370, 940)}
        ${A.chip(780, 620, 'big head', { fill: '#2B6CB0', id: 'c1' })}
        ${A.chip(780, 820, 'palm ≈ 1%', { fill: '#B8901A', id: 'c2', size: 34 })}
        ${pillv(780, 1010, 340, 'tb', 'TBSA 0%', '#C8102E')}
        ${A.chip(540, 1290, 'count partial + full thickness only', { fill: '#5B6676', id: 'c3', size: 26 })}`,
      anim(u, lt, q, qa, A) {
        A.op(q('#c1'), A.seg(u, 0.05, 0.15)); A.op(q('#c2'), A.seg(u, 0.25, 0.35));
        let n = 0; qa('.pm').forEach((p, i) => { const v = A.seg(u, 0.3 + i * 0.08, 0.36 + i * 0.08); A.op(p, v); if (v > 0.5) n++; });
        q('#tb-t').textContent = `TBSA ${n}%`; A.op(q('#c3'), A.seg(u, 0.65, 0.75));
      } },
    { kicker: 'Step 4 · Parkland', badge: '4 × kg × %', d: 7,
      caption: 'Parkland: <r>4&nbsp;mL × kg × %TBSA</r> over 24 hours. Half goes in the first 8 hours from the time of the burn.',
      art: (A) => `${A.label(540, 490, 'EXAMPLE: 20 KG, 25% TBSA', { size: 28, fill: '#C8102E' })}
        ${pillv(540, 580, 560, 'calc', '4 × 20 × 25', '#0F1B2D', 40)}
        <text id="tot" x="540" y="740" text-anchor="middle" font-size="84" fill="#0F1B2D">0 mL</text>${A.label(540, 790, 'OVER 24 HOURS', { size: 24 })}
        <rect x="120" y="880" width="840" height="80" rx="16" fill="#E3E7EC"/>
        <rect id="h1" x="120" y="880" width="0" height="80" fill="#C8102E"/><rect id="h2" x="400" y="880" width="0" height="80" fill="#0F1B2D"/>
        <text id="t1" x="260" y="935" text-anchor="middle" font-size="34" fill="#fff" opacity="0">1,000 mL</text><text id="t2" x="680" y="935" text-anchor="middle" font-size="34" fill="#fff" opacity="0">1,000 mL</text>
        ${A.label(120, 1010, '0 H (BURN)', { size: 22, anchor: 'start' })}${A.label(400, 1010, '8 H', { size: 22 })}${A.label(960, 1010, '24 H', { size: 22, anchor: 'end' })}
        ${A.chip(540, 1150, '+ maintenance fluid in young kids', { fill: '#2E8B57', id: 'c1', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.06, 0.3); q('#tot').textContent = `${fmt(2000 * k)} mL`;
        const a = A.seg(u, 0.32, 0.45), b = A.seg(u, 0.45, 0.58); q('#h1').setAttribute('width', 280 * a); q('#h2').setAttribute('width', 560 * b);
        A.op(q('#t1'), a); A.op(q('#t2'), b); A.op(q('#c1'), A.seg(u, 0.6, 0.68));
      } },
    { kicker: 'Nursing · Burn care', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['Airway first with face or inhalation signs', 'Urine output 1 mL/kg/hr (under 30 kg)', 'Pain medicine before dressing changes', 'Prevent infection: clean technique, watch the wound', 'Keep the child warm; high-calorie, high-protein diet'],
      art: () => '', anim() {} },
    { kicker: 'Peds · Key numbers', d: 13, itemStart: 0.7, itemGap: 1.4, trapAt: 7.5,
      cards: [['Parkland', '4 mL × kg × %TBSA', 'Half in the first 8 hours, half over the next 16. Some burn centers use 3 mL for kids.'],
        ['1 mL/kg/hr', 'Urine goal under 30 kg', 'The best sign that fluids are enough.'],
        ['Palm ≈ 1%', 'The child’s own palm', 'Quick size check for scattered burns.'],
        ['Maintenance', 'Young children', 'Give maintenance fluid on top of Parkland.']],
      trap: 'the 8 hours start at the time of the burn, not when the child arrives.' },
    { kind: 'end', d: 4 },
  ],
};
