// OB: postpartum hemorrhage. Atony, boggy fundus, massage, bladder, 4 Ts
import * as K from './_kit.js';
const UT = 'M0,-150 C110,-150 145,-60 125,20 C105,90 55,120 35,165 L-35,165 C-55,120 -105,90 -125,20 C-145,-60 -110,-150 0,-150Z';
const uterus = (id, fill = '#F4B6C1') => `<g id="${id}"><path d="${UT}" fill="${fill}" stroke="#0F1B2D" stroke-width="6"/>
  <path d="M0,-95 C60,-95 80,-40 70,10 C60,55 30,80 15,120 L-15,120 C-30,80 -60,55 -70,10 C-80,-40 -60,-95 0,-95Z" fill="#FBDDE2" stroke="#C8102E" stroke-width="4" stroke-opacity=".5"/>
  <rect x="-35" y="160" width="70" height="40" rx="10" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="6"/></g>`;
const drops = (n, cls) => Array.from({ length: n }, () => `<path class="${cls}" d="M0,-18 C8,-6 12,2 12,8 A12,12 0 0 1 -12,8 C-12,2 -8,-6 0,-18Z" fill="#C8102E"/>`).join('');
const fall = (qa, cls, lt, x, y0, dist, rate, amt, A) => qa(`.${cls}`).forEach((d, i) => { const k = (lt * rate + i / 8) % 1; d.setAttribute('transform', `translate(${x + ((i * 23) % 40) - 20} ${y0 + k * dist})`); A.op(d, amt * (1 - k * 0.6)); });
const pillv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const hand = (id) => `<g id="${id}"><ellipse cx="0" cy="0" rx="95" ry="48" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/>${[-54, -18, 18, 54].map((dx) => `<rect x="${dx - 14}" y="-30" width="28" height="70" rx="14" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="4"/>`).join('')}</g>`;
const fmt = (n) => Math.round(n).toLocaleString('en-US');
export default {
  title: '<span style="font-size:140px;letter-spacing:-4px">Postpartum<br>hemorrhage</span>', titleLines: 2, titleKicker: 'ob in motion',
  sub: 'A leading cause of maternal death', sub2: 'Spot the boggy fundus, massage first',
  endTitle: 'Full OB notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · What it is', badge: 'Atony is #1', d: 7,
      caption: 'After birth, the uterus must contract to clamp its blood vessels shut. If it stays soft (<r>uterine atony</r>), it bleeds.',
      art: (A) => `${uterus('u1')}${drops(8, 'd1')}
        ${A.chip(250, 470, 'firm = vessels clamped', { fill: '#2E8B57', id: 'c1', size: 28 })}
        ${A.chip(800, 1270, 'soft = bleeding', { fill: '#C8102E', id: 'c2', size: 30 })}
        ${A.label(540, 1300, 'UTERUS', { size: 26, fill: '#5B6676', id: 'lb' })}`,
      anim(u, lt, q, qa, A) {
        const b = A.seg(u, 0.35, 0.75), s = 1.25 + 0.45 * b + 0.02 * b * Math.sin(lt * 3);
        q('#u1').setAttribute('transform', `translate(540 ${760 + 40 * b}) scale(${s})`);
        q('#u1 path').setAttribute('fill', b > 0.5 ? '#FBDDE2' : '#F4B6C1');
        fall(qa, 'd1', lt, 540, 760 + 40 * b + 200 * s, 150, 1.1, b, A);
        A.op(q('#c1'), A.seg(u, 0.05, 0.15) * (1 - A.seg(u, 0.4, 0.5))); A.op(q('#c2'), A.seg(u, 0.6, 0.7)); A.op(q('#lb'), 1 - A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 2 · Spot it', badge: '≥1,000 mL', d: 7,
      caption: 'Boggy fundus, heavy bleeding, and a rising heart rate. PPH is <r>1,000 mL or more</r> of cumulative blood loss.',
      art: (A) => `<rect x="110" y="450" width="440" height="820" rx="150" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/>
        <g id="u2">${uterus('u2i', '#FBDDE2')}</g>
        <circle cx="330" cy="760" r="12" fill="#0F1B2D"/>${A.label(330, 680, 'UMBILICUS', { size: 22, fill: '#5B6676' })}
        ${A.chip(330, 1220, 'boggy fundus', { fill: '#C8102E', id: 'c1', size: 30 })}
        <rect x="660" y="460" width="260" height="360" rx="60" fill="#fff" stroke="#0F1B2D" stroke-width="6"/>
        <clipPath id="pc"><rect x="660" y="460" width="260" height="360" rx="60"/></clipPath>
        <rect id="pad" x="660" y="820" width="260" height="0" fill="#C8102E" clip-path="url(#pc)"/>${A.label(790, 860, 'PADS', { size: 24, fill: '#5B6676' })}
        ${pillv(790, 960, 380, 'bl', '0 mL', '#0F1B2D', 40)}${A.label(790, 1030, 'CUMULATIVE LOSS', { size: 22 })}
        ${pillv(790, 1140, 300, 'hr', 'HR 84', '#0F1B2D', 40)}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.85); q('#u2').setAttribute('transform', `translate(330 ${930 - 40 * k}) scale(${0.95 + 0.2 * k})`);
        q('#pad').setAttribute('y', 820 - 330 * k); q('#pad').setAttribute('height', 330 * k);
        const ml = 1050 * k; q('#bl-t').textContent = `${fmt(ml)} mL`; q('#bl rect').setAttribute('fill', ml >= 1000 ? '#C8102E' : '#0F1B2D');
        const h = Math.round(84 + 34 * A.seg(u, 0.3, 0.85)); q('#hr-t').textContent = `HR ${h}`; q('#hr rect').setAttribute('fill', h > 100 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c1'), A.seg(u, 0.2, 0.3));
      } },
    { kicker: 'Step 3 · Act', badge: 'Massage first', d: 7,
      caption: 'Massage the fundus first, with one hand supporting the lower uterus. Then give <r>uterotonics</r> like oxytocin as ordered.',
      art: (A) => `${uterus('u3')}${drops(8, 'd3')}${hand('h1')}<g id="h2w">${hand('h2')}</g>
        ${A.chip(400, 450, 'massage the fundus', { fill: '#0F1B2D', id: 'c1', size: 28 })}${A.chip(400, 1290, 'support the lower uterus', { fill: '#5B6676', id: 'c2', size: 26 })}
        ${K.ivbag(860, 700, 0.6, 'OXYTOCIN', 'ox')}${A.chip(860, 960, 'as ordered', { fill: '#2E8B57', id: 'c3', size: 28 })}
        ${A.chip(860, 1120, 'firm', { fill: '#2E8B57', id: 'c4', size: 34 })}`,
      anim(u, lt, q, qa, A) {
        const f = A.seg(u, 0.25, 0.75), s = 1.45 - 0.35 * f; q('#u3').setAttribute('transform', `translate(400 780) scale(${s})`);
        q('#u3 path').setAttribute('fill', f > 0.5 ? '#E8909F' : '#FBDDE2');
        const a = lt * 5; q('#h1').setAttribute('transform', `translate(${400 + 40 * Math.cos(a)} ${780 - 160 * s + 15 * Math.sin(a)})`);
        q('#h2w').setAttribute('transform', `translate(400 ${780 + 150 * s}) rotate(180) scale(.9)`); fall(qa, 'd3', lt, 400, 780 + 200 * s, 120, 1.1, 1 - f, A);
        A.op(q('#c1'), A.seg(u, 0.05, 0.12)); A.op(q('#c2'), A.seg(u, 0.12, 0.2));
        A.op(q('#ox'), A.seg(u, 0.55, 0.65)); A.op(q('#c3'), A.seg(u, 0.6, 0.7)); A.op(q('#c4'), A.seg(u, 0.75, 0.82)); K.drips(qa, lt);
      } },
    { kicker: 'Step 4 · Check the bladder', badge: 'Empty it', d: 7,
      caption: 'A <r>full bladder</r> pushes the uterus up and to the side, so it cannot contract well. Help her void, or cath as ordered.',
      art: (A) => `<line x1="540" y1="440" x2="540" y2="1300" stroke="#8A93A3" stroke-width="4" stroke-dasharray="14 12"/>${A.label(560, 470, 'MIDLINE', { size: 22, anchor: 'start', fill: '#8A93A3' })}
        <ellipse id="bd" cx="540" cy="1150" rx="230" ry="130" fill="#F6E7B8" stroke="#B8901A" stroke-width="6"/>${A.label(540, 1160, 'BLADDER', { size: 26, fill: '#8A6A1A', id: 'bdl' })}
        ${uterus('u4')}
        ${A.chip(250, 560, 'full bladder', { fill: '#B8901A', id: 'c1', size: 30 })}${A.chip(830, 560, 'back to midline', { fill: '#2E8B57', id: 'c2', size: 30 })}`,
      anim(u, lt, q, qa, A) {
        const v = A.seg(u, 0.35, 0.75); q('#bd').setAttribute('rx', 230 - 120 * v); q('#bd').setAttribute('ry', 130 - 65 * v); q('#bd').setAttribute('cy', 1150 + 60 * v);
        A.op(q('#bdl'), 1 - v);
        q('#u4').setAttribute('transform', `translate(${540 + 180 * (1 - v)} ${740 + 100 * v}) rotate(${22 * (1 - v)}) scale(${1.25 - 0.15 * v})`);
        q('#u4 path').setAttribute('fill', v > 0.5 ? '#E8909F' : '#FBDDE2');
        A.op(q('#c1'), A.seg(u, 0.05, 0.15) * (1 - A.seg(u, 0.4, 0.5))); A.op(q('#c2'), A.seg(u, 0.75, 0.85));
      } },
    { kicker: 'Nursing · Watch closely', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['Fundus: firm and midline', 'Weigh pads: 1 g is about 1 mL', 'Track HR and BP: low BP is a late sign', 'Large-bore IV access, labs as ordered', 'Call for help early'],
      art: () => '', anim() {} },
    { kicker: 'OB · The 4 Ts', d: 13, itemStart: 0.7, itemGap: 1.4, trapAt: 7.5,
      cards: [['Tone', 'Uterine atony', 'The most common cause. Massage, then uterotonics.'],
        ['Trauma', 'Tears and hematomas', 'Bleeding with a firm fundus.'],
        ['Tissue', 'Retained placenta', 'Pieces left inside keep it from clamping down.'],
        ['Thrombin', 'Clotting problems', 'The blood cannot form clots.']],
      trap: 'a firm fundus with a steady trickle of bright red blood points to a tear, not atony.' },
    { kind: 'end', d: 4 },
  ],
};
