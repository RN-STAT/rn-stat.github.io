// Adult burns: airway, depth, rule of nines, Parkland, urine output
const pillv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const N = '#0F1B2D';
// simple front-view body built from regions so each can be shaded
const body = (A) => {
  const reg = (id, shape, tx, ty, t) => `${shape.replace('/>', ` fill="#E8F0FA" stroke="${N}" stroke-width="6"/>`)}${shape.replace('<', `<`).replace('/>', ` id="${id}" fill="#C8102E" opacity="0"/>`)}<text x="${tx}" y="${ty}" text-anchor="middle" font-size="34" fill="${N}">${t}</text>`;
  return reg('zh', '<circle cx="330" cy="520" r="72"/>', 330, 532, '9')
    + reg('za1', '<rect x="168" y="620" width="70" height="290" rx="30"/>', 203, 780, '9')
    + reg('za2', '<rect x="422" y="620" width="70" height="290" rx="30"/>', 457, 780, '9')
    + reg('zl1', '<rect x="250" y="930" width="76" height="320" rx="30"/>', 288, 1110, '18')
    + reg('zl2', '<rect x="334" y="930" width="76" height="320" rx="30"/>', 372, 1110, '18')
    + reg('zt', '<rect x="246" y="606" width="168" height="314" rx="34"/>', 330, 770, '18')
    + reg('zg', '<rect x="306" y="900" width="48" height="44" rx="10"/>', 330, 934, '<tspan font-size="26">1</tspan>');
};
export default {
  title: 'Burns', titleLines: 1, titleKicker: 'med-surg in motion',
  sub: 'Airway first, then fluids', sub2: 'Depth, rule of nines, Parkland, urine output',
  endTitle: 'Full Med-Surg notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Airway first', badge: 'Inhalation injury', d: 7,
      caption: 'Burns to the face or neck, singed nose hair, soot, or a hoarse voice: <r>airway first</r>. Swelling can close it fast.',
      art: (A) => `<circle cx="540" cy="830" r="230" fill="#FBDDE2" stroke="#C8102E" stroke-width="8"/>
        <circle id="sw" cx="540" cy="830" r="160" fill="#F4B6C1"/><circle id="lum" cx="540" cy="830" r="160" fill="#FFFEF7" stroke="${N}" stroke-width="6"/>
        ${A.label(540, 840, 'AIRWAY', { size: 28, fill: '#5B6676', id: 'al' })}
        ${A.chip(270, 510, 'face or neck burns', { fill: '#7A4FB5', id: 'c1', size: 28 })}${A.chip(830, 510, 'singed nose hair', { fill: '#C8102E', id: 'c2', size: 28 })}
        ${A.chip(230, 1150, 'soot', { fill: N, id: 'c3' })}${A.chip(850, 1150, 'hoarse voice', { fill: '#5B6676', id: 'c4' })}
        ${A.chip(540, 1270, 'swelling narrows it', { fill: '#C8102E', id: 'c5', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.25, 0.85); q('#lum').setAttribute('r', 160 - 105 * k); q('#sw').setAttribute('r', 160 + 30 * k);
        ['#c1', '#c2', '#c3', '#c4'].forEach((id, i) => A.op(q(id), A.seg(u, 0.05 + i * 0.1, 0.13 + i * 0.1))); A.op(q('#c5'), A.seg(u, 0.55, 0.65));
        A.op(q('#al'), 1 - A.seg(u, 0.4, 0.55));
      } },
    { kicker: 'Step 2 · Depth', badge: '3 depths', d: 7,
      caption: 'Superficial: red, painful. Partial thickness: <r>blisters</r>, very painful. Full thickness: white or leathery, less pain.',
      art: (A) => `<rect x="100" y="560" width="500" height="90" fill="#F4B6C1" stroke="${N}" stroke-width="5"/>
        <rect x="100" y="650" width="500" height="230" fill="#FBDDE2" stroke="${N}" stroke-width="5"/>
        <rect x="100" y="880" width="500" height="220" fill="#F6E7B8" stroke="${N}" stroke-width="5"/>
        ${A.label(120, 545, 'EPIDERMIS', { size: 22, anchor: 'start', fill: '#5B6676' })}${A.label(120, 700, 'DERMIS', { size: 22, anchor: 'start', fill: '#5B6676' })}${A.label(120, 930, 'FAT', { size: 22, anchor: 'start', fill: '#5B6676' })}
        <path id="bl" d="M250,560 Q350,470 450,560Z" fill="#FFF6E0" stroke="${N}" stroke-width="5" opacity="0"/>
        <rect id="burn" x="100" y="560" width="500" height="0" fill="#C8102E" opacity=".45"/>
        <g id="d1" opacity=".3">${A.label(640, 610, 'SUPERFICIAL', { size: 26, anchor: 'start', fill: '#C8102E' })}${A.label(640, 650, 'red, painful', { size: 30, anchor: 'start', ls: 0 })}</g>
        <g id="d2" opacity=".3">${A.label(640, 760, 'PARTIAL', { size: 26, anchor: 'start', fill: '#C8102E' })}${A.label(640, 800, 'blisters, very painful', { size: 30, anchor: 'start', ls: 0 })}</g>
        <g id="d3" opacity=".3">${A.label(640, 960, 'FULL', { size: 26, anchor: 'start', fill: '#C8102E' })}${A.label(640, 1000, 'white or leathery,', { size: 30, anchor: 'start', ls: 0 })}${A.label(640, 1040, 'less pain', { size: 30, anchor: 'start', ls: 0 })}</g>
        ${A.chip(540, 1230, 'nerve endings destroyed', { fill: '#5B6676', id: 'c1', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.05, 0.2), b = A.seg(u, 0.3, 0.45), c = A.seg(u, 0.55, 0.7);
        q('#burn').setAttribute('height', 90 * a + 200 * b + 250 * c);
        A.op(q('#d1'), 0.3 + 0.7 * a * (1 - 0.6 * b)); A.op(q('#d2'), 0.3 + 0.7 * b * (1 - 0.6 * c)); A.op(q('#d3'), 0.3 + 0.7 * c);
        A.op(q('#bl'), b * (1 - c)); q('#burn').setAttribute('fill', c > 0.5 ? '#8A6A5A' : '#C8102E'); A.op(q('#c1'), A.seg(u, 0.72, 0.8));
      } },
    { kicker: 'Step 3 · Size', badge: 'Rule of nines', d: 8,
      caption: 'Use the <r>rule of nines</r> for adults. Count only partial and full thickness burns toward the TBSA.',
      art: (A) => `${body(A)}
        ${A.chip(560, 520, 'head 9%', { fill: '#2B6CB0', id: 'r1', size: 28, anchor: 'start' })}
        ${A.chip(560, 610, 'each arm 9%', { fill: '#2B6CB0', id: 'r2', size: 28, anchor: 'start' })}
        ${A.chip(560, 700, 'trunk front 18%', { fill: '#2B6CB0', id: 'r3', size: 28, anchor: 'start' })}
        ${A.chip(560, 790, 'trunk back 18%', { fill: '#2B6CB0', id: 'r4', size: 28, anchor: 'start' })}
        ${A.chip(560, 880, 'each leg 18%', { fill: '#2B6CB0', id: 'r5', size: 28, anchor: 'start' })}
        ${A.chip(560, 970, 'groin 1%', { fill: '#2B6CB0', id: 'r6', size: 28, anchor: 'start' })}
        ${A.label(760, 1100, 'EXAMPLE BURN', { size: 24, fill: '#C8102E', id: 'el' })}${pillv(760, 1180, 340, 'tb', 'TBSA 0%', '#C8102E')}`,
      anim(u, lt, q, qa, A) {
        ['#r1', '#r2', '#r3', '#r4', '#r5', '#r6'].forEach((id, i) => A.op(q(id), A.seg(u, 0.03 + i * 0.06, 0.08 + i * 0.06)));
        A.op(q('#el'), A.seg(u, 0.45, 0.5)); A.op(q('#tb'), A.seg(u, 0.45, 0.5));
        const t = A.seg(u, 0.5, 0.62), a = A.seg(u, 0.68, 0.8); A.op(q('#zt'), 0.6 * t); A.op(q('#za2'), 0.6 * a);
        q('#tb-t').textContent = `TBSA ${Math.round(18 * t + 9 * a)}%`;
      } },
    { kicker: 'Step 4 · Parkland', badge: '4 × kg × %', d: 8.5,
      caption: 'Parkland: <r>4&nbsp;mL × kg × %TBSA</r> of lactated Ringer’s over 24 hours. Half goes in the first 8 hours from the <r>time of the burn</r>.',
      art: (A) => `${A.label(540, 470, 'EXAMPLE: 80 KG, 27% TBSA', { size: 28, fill: '#C8102E' })}
        ${pillv(540, 560, 560, 'calc', '4 × 80 × 27', N, 40)}
        <text id="tot" x="540" y="710" text-anchor="middle" font-size="84" fill="${N}">0 mL</text>${A.label(540, 760, 'LACTATED RINGER’S, 24 HOURS', { size: 24 })}
        <rect x="120" y="840" width="840" height="80" rx="16" fill="#E3E7EC"/>
        <rect id="h1" x="120" y="840" width="0" height="80" fill="#C8102E"/><rect id="h2" x="400" y="840" width="0" height="80" fill="${N}"/>
        <text id="t1" x="260" y="895" text-anchor="middle" font-size="34" fill="#fff" opacity="0">4,320 mL</text><text id="t2" x="680" y="895" text-anchor="middle" font-size="34" fill="#fff" opacity="0">4,320 mL</text>
        ${A.label(120, 970, '0 H (BURN)', { size: 22, anchor: 'start' })}${A.label(400, 970, '8 H', { size: 22 })}${A.label(960, 970, '24 H', { size: 22, anchor: 'end' })}
        <g id="uo">${A.label(540, 1090, 'URINE GOAL', { size: 24, fill: '#2E8B57' })}${A.chip(540, 1160, '0.5 mL/kg/h × 80 kg = 40 mL/h', { fill: '#2E8B57', size: 32 })}</g>
        ${A.chip(540, 1270, 'titrate fluids to urine output', { fill: '#5B6676', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.28); q('#tot').textContent = `${fmt(8640 * k)} mL`;
        const a = A.seg(u, 0.3, 0.43), b = A.seg(u, 0.43, 0.56); q('#h1').setAttribute('width', 280 * a); q('#h2').setAttribute('width', 560 * b);
        A.op(q('#t1'), a); A.op(q('#t2'), b); A.op(q('#uo'), A.seg(u, 0.6, 0.68)); A.op(q('#c2'), A.seg(u, 0.72, 0.8));
      } },
    { kicker: 'Nursing · Key numbers', d: 13.5, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Parkland', '4 mL × kg × %TBSA', 'Lactated Ringer’s. Half in the first 8 hours, half over the next 16.'],
        ['0.5 mL/kg/h', 'Urine output goal', 'About 30–50 mL/h in most adults. The best sign fluids are enough.'],
        ['Infection', 'Skin barrier lost', 'Strict aseptic technique. Watch the wound and the temperature.'],
        ['Hypothermia', 'Heat escapes fast', 'Keep the room and the patient warm. Cover burns.']],
      trap: 'the 8 hours start at the time of the burn, not when the patient arrives.' },
    { kind: 'end', d: 4 },
  ],
};
