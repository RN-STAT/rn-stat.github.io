// OB: preeclampsia. New high BP after 20 weeks, severe features, magnesium, toxicity
import * as K from './_kit.js';
const pillv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const bolt = (x, y, r) => `<path class="bolt" transform="translate(${x} ${y}) rotate(${r})" d="M10,-70 L-30,10 L0,10 L-15,70 L35,-15 L5,-15 L20,-70Z" fill="#F2C230" stroke="#B8901A" stroke-width="4"/>`;
const meter = (y, name, id, text, note) => `<text x="100" y="${y + 12}" font-size="36" fill="#0F1B2D">${name}</text>${pillv(560, y, 300, id, text)}<text x="740" y="${y + 12}" font-size="28" fill="#5B6676">${note}</text>`;
export default {
  title: '<span style="font-size:140px;letter-spacing:-4px">Pre-<br>eclampsia</span>', titleLines: 2, titleKicker: 'ob in motion',
  sub: 'High BP that can turn into seizures', sub2: 'Spot severe features, give magnesium safely',
  endTitle: 'Full OB notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · What it is', badge: 'After 20 weeks', d: 7,
      caption: 'Preeclampsia: <r>new BP of 140/90 or higher</r> after 20 weeks, often with protein in the urine.',
      art: (A) => `${A.label(100, 490, 'BLOOD VESSEL', { size: 24, anchor: 'start', fill: '#C8102E' })}
        <rect x="80" y="520" width="920" height="300" fill="#FBDDE2"/>
        <rect id="w1" x="80" y="520" width="920" height="30" fill="#E8909F" stroke="#C8102E" stroke-width="5"/>
        <rect id="w2" x="80" y="790" width="920" height="30" fill="#E8909F" stroke="#C8102E" stroke-width="5"/>
        ${Array.from({ length: 10 }, () => '<ellipse class="rbc" rx="26" ry="14" fill="#C8102E"/>').join('')}
        ${pillv(540, 960, 380, 'bp', 'BP 118/76', '#0F1B2D', 42)}
        ${A.chip(300, 1120, 'after 20 weeks', { fill: '#2B6CB0', id: 'c1', size: 30 })}${A.chip(760, 1120, 'protein in urine', { fill: '#B8901A', id: 'c2', size: 30 })}
        ${A.chip(540, 1250, 'vasospasm', { fill: '#C8102E', id: 'c3', size: 30 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.15, 0.7), t = 30 + 85 * k; q('#w1').setAttribute('height', t); q('#w2').setAttribute('y', 820 - t); q('#w2').setAttribute('height', t);
        qa('.rbc').forEach((r, i) => { r.setAttribute('cx', 80 + ((i * 96 + lt * 260 * (1 + k)) % 920)); r.setAttribute('cy', 670 + (((i * 37) % 90) - 45) * (1 - 0.8 * k)); });
        const m = A.seg(u, 0.2, 0.75); q('#bp-t').textContent = `BP ${Math.round(118 + 30 * m)}/${Math.round(76 + 18 * m)}`; q('#bp rect').setAttribute('fill', m > 0.75 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.55, 0.65)); A.op(q('#c3'), A.seg(u, 0.75, 0.85));
      } },
    { kicker: 'Step 2 · Severe features', badge: '160/110', d: 8,
      caption: 'Severe features: <r>BP 160/110 or higher</r>, headache, vision changes, RUQ or epigastric pain, and low platelets.',
      art: (A) => `${A.person(300, 900, 1.25, 'p')}
        <circle id="g1" cx="300" cy="612" r="40" fill="none" stroke="#C8102E" stroke-width="8"/>
        <circle id="g2" cx="300" cy="790" r="40" fill="none" stroke="#C8102E" stroke-width="8"/>
        ${A.chip(740, 520, 'headache', { fill: '#C8102E', id: 'c1', size: 32 })}
        ${A.chip(740, 650, 'vision changes', { fill: '#7A4FB5', id: 'c2', size: 32 })}
        ${A.chip(740, 780, 'RUQ or epigastric pain', { fill: '#C8102E', id: 'c3', size: 30 })}
        ${A.chip(740, 910, 'low platelets', { fill: '#5B6676', id: 'c4', size: 32 })}
        ${pillv(740, 1080, 400, 'bp2', 'BP 148/94', '#0F1B2D', 42)}${A.label(740, 1160, 'SEVERE RANGE', { size: 24, fill: '#C8102E', id: 'sv' })}`,
      anim(u, lt, q, qa, A) {
        ['#c1', '#c2', '#c3', '#c4'].forEach((id, i) => A.op(q(id), A.seg(u, 0.05 + i * 0.13, 0.12 + i * 0.13)));
        const p = 0.4 + 0.6 * Math.abs(Math.sin(lt * 4)); A.op(q('#g1'), A.seg(u, 0.05, 0.12) * p); A.op(q('#g2'), A.seg(u, 0.31, 0.38) * p);
        const m = A.seg(u, 0.55, 0.85); q('#bp2-t').textContent = `BP ${Math.round(148 + 16 * m)}/${Math.round(94 + 18 * m)}`; q('#bp2 rect').setAttribute('fill', m > 0.7 ? '#C8102E' : '#0F1B2D');
        A.op(q('#sv'), A.seg(u, 0.8, 0.88));
      } },
    { kicker: 'Step 3 · Prevent seizures', badge: 'Magnesium', d: 7,
      caption: 'Give <r>magnesium sulfate</r> as ordered to prevent seizures (eclampsia). It is not the drug that lowers BP.',
      art: (A) => `${K.ivbag(250, 650, 0.9, 'MAG', 'mg')}${A.brain(720, 720, 1.05, 'br')}
        ${bolt(560, 500, 20)}${bolt(900, 520, -20)}${bolt(540, 880, 10)}${bolt(920, 900, -15)}
        ${A.arrow(380, 720, 500, 720, { c: '#2E8B57', w: 10, id: 'ar' })}
        ${A.chip(720, 1080, 'calmer nerves', { fill: '#2E8B57', id: 'c1', size: 32 })}
        ${A.chip(540, 1230, 'BP drugs: labetalol, hydralazine, nifedipine', { fill: '#5B6676', id: 'c2', size: 26 })}`,
      anim(u, lt, q, qa, A) {
        K.drips(qa, lt); const k = A.seg(u, 0.25, 0.6);
        qa('.bolt').forEach((b, i) => A.op(b, (1 - k) * (0.6 + 0.4 * Math.sin(lt * 9 + i * 2))));
        A.op(q('#ar'), A.seg(u, 0.1, 0.2)); A.op(q('#c1'), A.seg(u, 0.6, 0.7)); A.op(q('#c2'), A.seg(u, 0.75, 0.85));
      } },
    { kicker: 'Step 4 · Watch for toxicity', badge: 'Check often', d: 8,
      caption: 'Toxicity: <r>lost DTRs</r>, RR under 12, urine under 30 mL/hr. Stop the infusion. Antidote: <r>calcium gluconate</r>.',
      art: (A) => `${meter(520, 'DTRs', 'm1', '2+', 'first sign')}${meter(680, 'RR', 'm2', '16', 'under 12')}${meter(840, 'Urine', 'm3', '45 mL/hr', 'under 30')}
        ${A.chip(540, 990, 'stop the infusion and call', { fill: '#C8102E', id: 'c1', size: 32 })}
        ${K.syringe(560, 1150, 0, 0.9, 'cg', '#EAF4FB')}${A.chip(560, 1270, 'antidote: calcium gluconate', { fill: '#0F1B2D', id: 'c2', size: 30 })}`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.08, 0.25), b = A.seg(u, 0.22, 0.4), c = A.seg(u, 0.36, 0.54);
        q('#m1-t').textContent = a > 0.5 ? '0' : '2+'; q('#m1 rect').setAttribute('fill', a > 0.5 ? '#C8102E' : '#0F1B2D');
        const rr = Math.round(16 - 6 * b); q('#m2-t').textContent = `${rr}`; q('#m2 rect').setAttribute('fill', rr < 12 ? '#C8102E' : '#0F1B2D');
        const uo = Math.round(45 - 23 * c); q('#m3-t').textContent = `${uo} mL/hr`; q('#m3 rect').setAttribute('fill', uo < 30 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c1'), A.seg(u, 0.55, 0.63)); A.op(q('#cg'), A.seg(u, 0.68, 0.76)); A.op(q('#c2'), A.seg(u, 0.72, 0.8));
      } },
    { kicker: 'OB · Key numbers', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['140/90', 'After 20 weeks', 'New high BP. Either number counts.'],
        ['160/110', 'Severe range', 'Treat fast with BP drugs as ordered.'],
        ['RR under 12', 'Magnesium toxicity', 'Also lost DTRs and urine under 30 mL/hr.'],
        ['Calcium gluconate', 'Antidote', 'Keep it at the bedside.']],
      trap: 'magnesium prevents seizures. It is not the drug that lowers the BP.' },
    { kind: 'end', d: 4 },
  ],
};
