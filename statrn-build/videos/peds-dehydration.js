// Peds dehydration and fluid math: assess, ORS first, maintenance, bolus
import { ivbag, drips } from './_kit.js';
const pillv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const ROWS = [['Fontanel', 'flat', 'sunken'], ['Mouth', 'moist', 'dry'], ['Tears', 'yes', 'none'], ['Cap refill', 'brisk', 'slow'], ['Urine', 'normal', 'very little']];
export default {
  title: '<span style="font-size:140px;letter-spacing:-5px">Dehydration<br>+ fluid math</span>', titleLines: 2, titleKicker: 'peds in motion',
  sub: 'Assess, rehydrate, calculate', sub2: 'Oral first, maintenance, and the bolus',
  endTitle: 'Full peds notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · How dry?', badge: 'Mild to severe', d: 8,
      caption: 'Check the fontanel, mouth, tears, cap refill, and <r>urine output</r>. More signs mean a sicker child.',
      art: (A) => `<circle cx="300" cy="790" r="190" fill="#F8E1D4" stroke="#0F1B2D" stroke-width="7"/>
        <path id="font" d="M230,610 Q300,610 370,610" stroke="#0F1B2D" stroke-width="7" fill="none" stroke-linecap="round"/>
        <circle cx="235" cy="770" r="14" fill="#0F1B2D"/><circle cx="365" cy="770" r="14" fill="#0F1B2D"/>
        <path id="tear" d="M235,800 Q222,830 235,842 Q248,830 235,800Z" fill="#5AA9E6"/>
        <ellipse id="mouth" cx="300" cy="880" rx="50" ry="22" fill="#E88A9A" stroke="#0F1B2D" stroke-width="5"/>
        ${ROWS.map((r, i) => `${A.label(560, 575 + i * 100, r[0], { size: 30, anchor: 'start', ls: 0 })}<g id="v${i}">${pillv(880, 565 + i * 100, 230, 'vv' + i, r[1], '#2E8B57', 30)}</g>`).join('')}
        <rect x="120" y="1120" width="280" height="50" fill="#9AD1A6"/><rect x="400" y="1120" width="280" height="50" fill="#F2C230"/><rect x="680" y="1120" width="280" height="50" fill="#C8102E"/>
        ${A.label(260, 1220, 'MILD', { size: 24 })}${A.label(540, 1220, 'MODERATE', { size: 24 })}${A.label(820, 1220, 'SEVERE', { size: 24 })}
        <path id="mk" d="M0,0 L-22,-34 L22,-34Z" fill="#0F1B2D"/>`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.8);
        q('#font').setAttribute('d', `M230,610 Q300,${610 + 55 * k} 370,610`); A.op(q('#tear'), 1 - A.seg(u, 0.3, 0.45));
        q('#mouth').setAttribute('fill', k > 0.5 ? '#D9C2C2' : '#E88A9A');
        ROWS.forEach((r, i) => { const bad = k > 0.15 + i * 0.15; q(`#vv${i}-t`).textContent = bad ? r[2] : r[1]; q(`#vv${i} rect`).setAttribute('fill', bad ? '#C8102E' : '#2E8B57'); });
        q('#mk').setAttribute('transform', `translate(${A.lerp(180, 860, k)} 1114)`);
      } },
    { kicker: 'Step 2 · Oral first', badge: 'ORS', d: 7,
      caption: 'Mild to moderate: <r>oral rehydration solution</r>, small amounts often, like 5&nbsp;mL every few minutes.',
      art: (A) => `<circle cx="300" cy="760" r="160" fill="#fff" stroke="#0F1B2D" stroke-width="8"/><line id="hand" x1="300" y1="760" x2="300" y2="630" stroke="#C8102E" stroke-width="10" stroke-linecap="round"/><circle cx="300" cy="760" r="12" fill="#0F1B2D"/>
        ${A.label(300, 980, 'EVERY FEW MINUTES', { size: 24 })}
        ${A.cup(770, 760, 1.4, 'cp')}${A.label(770, 980, 'ORS', { size: 28, fill: '#C8102E' })}
        ${A.chip(770, 520, '5 mL', { fill: '#2B6CB0', id: 'c1' })}
        ${pillv(540, 1180, 420, 'tot', 'Total 0 mL')}`,
      anim(u, lt, q, qa, A) {
        q('#hand').setAttribute('transform', `rotate(${lt * 120} 300 760)`);
        const sips = Math.min(12, Math.floor(lt / 0.5)); q('#tot-t').textContent = `Total ${sips * 5} mL`;
        A.setFill(q, 'cp', 0.85 - 0.06 * sips); A.op(q('#c1'), 1 - ((lt / 0.5) % 1));
      } },
    { kicker: 'Step 3 · Maintenance', badge: '100-50-20', d: 8,
      caption: 'Per day: <r>100&nbsp;mL/kg</r> for the first 10 kg, 50 for the next 10, and 20 for each kg above 20.',
      art: (A) => `${A.label(540, 500, 'EXAMPLE: 25 KG CHILD', { size: 30, fill: '#C8102E' })}
        <rect x="120" y="620" width="840" height="110" rx="20" fill="#E3E7EC"/>
        <rect id="s1" x="120" y="620" width="0" height="110" fill="#0F1B2D"/><rect id="s2" x="456" y="620" width="0" height="110" fill="#2B6CB0"/><rect id="s3" x="792" y="620" width="0" height="110" fill="#C8102E"/>
        <g id="l1">${A.label(288, 595, 'FIRST 10 KG', { size: 22 })}${A.label(288, 800, '× 100 = 1,000', { size: 30, ls: 0 })}</g>
        <g id="l2">${A.label(624, 595, 'NEXT 10 KG', { size: 22 })}${A.label(624, 800, '× 50 = 500', { size: 30, ls: 0 })}</g>
        <g id="l3">${A.label(876, 595, 'LAST 5 KG', { size: 22 })}${A.label(876, 800, '× 20 = 100', { size: 30, ls: 0 })}</g>
        <text id="tot" x="540" y="990" text-anchor="middle" font-size="84" fill="#0F1B2D">0 mL/day</text>
        <g id="hr">${A.chip(540, 1150, '÷ 24 hours ≈ 67 mL/hr', { fill: '#2E8B57', size: 34 })}</g>`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.05, 0.25), b = A.seg(u, 0.25, 0.42), c = A.seg(u, 0.42, 0.55);
        q('#s1').setAttribute('width', 336 * a); q('#s2').setAttribute('width', 336 * b); q('#s3').setAttribute('width', 168 * c);
        A.op(q('#l1'), a); A.op(q('#l2'), b); A.op(q('#l3'), c);
        const t = Math.round(1000 * a + 500 * b + 100 * c); q('#tot').textContent = `${t.toLocaleString('en-US')} mL/day`;
        A.op(q('#hr'), A.seg(u, 0.58, 0.68));
      } },
    { kicker: 'Step 4 · Shock', badge: '20 mL/kg', d: 7,
      caption: 'Shock: give a <r>20&nbsp;mL/kg isotonic</r> bolus, then reassess. Heart concern? Use 5 to 10&nbsp;mL/kg.',
      art: (A) => `${ivbag(280, 700, 1.15, 'NS or LR', 'bag')}<rect id="lvl" x="160" y="520" width="240" height="320" rx="30" fill="#5AA9E6" opacity=".35"/>
        ${pillv(720, 560, 420, 'calc', '20 kg × 20 mL/kg', '#0F1B2D', 34)}
        <text id="ml" x="720" y="740" text-anchor="middle" font-size="84" fill="#C8102E">0 mL</text>
        ${pillv(720, 900, 300, 'hrv', 'HR 180', '#C8102E')}${A.chip(720, 1010, 'reassess', { fill: '#2E8B57', id: 'c1' })}
        ${A.chip(540, 1250, 'heart concern: 5 to 10 mL/kg', { fill: '#7A4FB5', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        drips(qa, lt); const k = A.seg(u, 0.1, 0.65);
        q('#lvl').setAttribute('y', 520 + 280 * k); q('#lvl').setAttribute('height', 320 - 280 * k);
        q('#ml').textContent = `${Math.round(400 * k)} mL`;
        const h = Math.round(180 - 45 * A.seg(u, 0.5, 0.8)); q('#hrv-t').textContent = `HR ${h}`; q('#hrv rect').setAttribute('fill', h > 150 ? '#C8102E' : '#2E8B57');
        A.op(q('#c1'), A.seg(u, 0.55, 0.65)); A.op(q('#c2'), A.seg(u, 0.35, 0.45));
      } },
    { kicker: 'Peds · Key numbers', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['ORS', 'Mild to moderate', 'First choice if the child can drink. Small sips, often.'],
        ['100-50-20', 'Maintenance per day', 'About the same as 4-2-1 per hour. 25 kg: 1,600 mL/day.'],
        ['20 mL/kg', 'Isotonic bolus for shock', 'NS or LR, then reassess. 5 to 10 mL/kg if the heart is a concern.'],
        ['1 mL/kg/hr', 'Urine output goal', 'Weigh diapers: 1 g = 1 mL.']],
      trap: 'no potassium in IV fluids until the child is voiding.' },
    { kind: 'end', d: 4 },
  ],
};
