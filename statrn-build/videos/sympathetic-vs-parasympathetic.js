// Sympathetic vs parasympathetic: one dashboard, two moods
const GUT = 'M690,930 C760,890 860,970 930,930 C965,912 965,975 930,985 C860,1010 760,950 690,995 C655,1015 660,1065 700,1070 C770,1080 860,1030 930,1065';
const val = (x, y, w, id, text, fill = '#0F1B2D') => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 38}" width="${w}" height="76" rx="38" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 13}" text-anchor="middle" font-size="36" fill="#fff">${text}</text></g>`;
const board = (A, t) => `${A.heart(270, 560, 0.7, 'ht')}${val(270, 700, 260, 'hr', 'HR 72')}
  <path d="M680,560 Q810,465 940,560 Q810,655 680,560 Z" fill="#fff" stroke="#0F1B2D" stroke-width="6"/>
  <circle cx="810" cy="560" r="62" fill="#5AA9E6" stroke="#2B6CB0" stroke-width="4"/><circle id="pu" cx="810" cy="560" r="24" fill="#0F1B2D"/><circle cx="790" cy="540" r="8" fill="#fff"/>
  ${A.label(810, 700, t[0], { size: 26, fill: '#C8102E', id: 'l1' })}
  <circle cx="270" cy="1000" r="105" fill="#F4B6C1" stroke="#C8102E" stroke-width="6"/><circle id="aw" cx="270" cy="1000" r="50" fill="#FFFEF7" stroke="#0F1B2D" stroke-width="5"/>
  ${A.label(270, 1150, t[1], { size: 26, fill: '#C8102E', id: 'l2' })}
  <path d="${GUT}" fill="none" stroke="#0F1B2D" stroke-width="44" stroke-linecap="round"/><path d="${GUT}" fill="none" stroke="#F4B6C1" stroke-width="32" stroke-linecap="round"/>
  <path id="gw" d="${GUT}" fill="none" stroke="#C8102E" stroke-width="32" stroke-linecap="round" stroke-dasharray="40 160" opacity=".7"/>
  ${A.label(810, 1150, t[2], { size: 26, fill: '#C8102E', id: 'l3' })}
  ${A.chip(270, 1270, t[3], { fill: '#2B6CB0', size: 28, id: 'b1' })}${A.chip(810, 1270, t[4], { fill: '#5B6676', size: 28, id: 'b2' })}`;
const run = (u, lt, q, A, { hr0, hr1, p0, p1, a0, a1, g }) => {
  const k = A.seg(u, 0.1, 0.55), hr = Math.round(A.lerp(hr0, hr1, k));
  q('#hr-t').textContent = `HR ${hr}`; q('#hr rect').setAttribute('fill', hr > 100 ? '#C8102E' : hr < 65 ? '#2B6CB0' : '#0F1B2D');
  const b = 1 + 0.08 * Math.max(0, Math.sin(lt * hr / 60 * Math.PI * 2)); q('#ht').setAttribute('transform', `translate(270 560) scale(${0.7 * b})`);
  q('#pu').setAttribute('r', A.lerp(p0, p1, k)); q('#aw').setAttribute('r', A.lerp(a0, a1, k));
  q('#gw').setAttribute('stroke-dashoffset', -lt * A.lerp(g[0], g[1], k));
  ['#l1', '#l2', '#l3'].forEach((s, i) => A.op(q(s), A.seg(u, 0.3 + i * 0.08, 0.38 + i * 0.08))); A.op(q('#b1'), A.seg(u, 0.6, 0.68)); A.op(q('#b2'), A.seg(u, 0.66, 0.74));
};
const nerve = (A, x, name, nt, c, id) => `${A.label(x, 470, name, { size: 28, fill: c })}
  <path d="M${x},500 C${x - 30},600 ${x + 30},700 ${x},790" fill="none" stroke="#0F1B2D" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="${x}" cy="818" rx="46" ry="32" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="6"/>
  ${Array.from({ length: 6 }, () => `<circle class="${id}d" r="10" fill="${c}"/>`).join('')}
  ${A.heart(x, 1010, 0.62, id + 'h')}
  ${A.chip(x, 1200, nt, { fill: c, size: 30, id: id + 'c' })}`;

export default {
  title: '<span style="display:block;font-size:112px;line-height:1;letter-spacing:-4px">Sympathetic<br>vs para-<br>sympathetic</span>', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Fight or flight vs rest and digest', sub2: 'Two systems, opposite effects',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Sympathetic', badge: 'Fight or flight', d: 8.5,
      caption: 'Picture running from a bear: <r>HR up</r>, pupils dilate, airways open. The gut and bladder slow down.',
      art: (A) => board(A, ['PUPILS DILATE', 'AIRWAYS OPEN', 'GUT SLOWS', 'bladder holds urine', 'glucose rises']),
      anim(u, lt, q, qa, A) { run(u, lt, q, A, { hr0: 72, hr1: 124, p0: 20, p1: 44, a0: 50, a1: 82, g: [90, 12] }); } },
    { kicker: 'Step 2 · Parasympathetic', badge: 'Rest and digest', d: 8.5,
      caption: 'Picture the couch after a big meal: <r>HR down</r>, pupils constrict, airways narrow. The gut and bladder get moving.',
      art: (A) => board(A, ['PUPILS CONSTRICT', 'AIRWAYS NARROW', 'GUT SPEEDS UP', 'bladder empties', 'saliva flows']),
      anim(u, lt, q, qa, A) { run(u, lt, q, A, { hr0: 110, hr1: 62, p0: 40, p1: 14, a0: 78, a1: 42, g: [15, 140] }); } },
    { kicker: 'Step 3 · The messengers', badge: 'Neurotransmitters', d: 7.5,
      caption: 'Sympathetic nerves mostly use <r>norepinephrine</r>. Parasympathetic nerves, like the vagus, use <r>acetylcholine</r>.',
      art: (A) => `${nerve(A, 270, 'SYMPATHETIC', 'norepinephrine', '#C8102E', 's')}${nerve(A, 810, 'PARASYMPATHETIC', 'acetylcholine', '#2B6CB0', 'p')}
        ${A.label(870, 650, 'VAGUS', { size: 22, anchor: 'start', fill: '#5B6676' })}
        ${A.chip(270, 1120, 'HR up', { fill: '#0F1B2D', size: 26, id: 'su' })}${A.chip(810, 1120, 'HR down', { fill: '#0F1B2D', size: 26, id: 'pu2' })}
        ${A.chip(540, 1300, 'adrenal medulla adds epinephrine', { fill: '#5B6676', size: 26, id: 'ad' })}`,
      anim(u, lt, q, qa, A) {
        [['s', 2.1, 0.05], ['p', 0.9, 0.25]].forEach(([id, rate, t0]) => {
          const on = A.seg(u, t0, t0 + 0.1);
          qa(`.${id}d`).forEach((d, i) => { const k = (lt * 0.8 + i / 6) % 1, x = (id === 's' ? 270 : 810) + ((i * 29) % 60 - 30); d.setAttribute('cx', x); d.setAttribute('cy', 850 + 85 * k); A.op(d, on * (1 - k)); });
          const x = id === 's' ? 270 : 810, b = 1 + 0.09 * Math.max(0, Math.sin(lt * rate * Math.PI * 2)) * on; q(`#${id}h`).setAttribute('transform', `translate(${x} 1010) scale(${0.62 * b})`);
          A.op(q(`#${id}c`), on);
        });
        A.op(q('#su'), A.seg(u, 0.4, 0.48)); A.op(q('#pu2'), A.seg(u, 0.48, 0.56)); A.op(q('#ad'), A.seg(u, 0.62, 0.7));
      } },
    { kicker: 'Pharm · Tie-in', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Atropine', 'Blocks acetylcholine', 'Takes off the vagal brake, so HR goes up. Used for symptomatic bradycardia.'],
        ['Beta blockers', 'Block norepinephrine at beta receptors', 'HR and BP go down. Check the apical pulse first.'],
        ['Albuterol', 'Beta-2 agonist', 'Opens the airways. Expect a faster HR and tremor.'],
        ['Anticholinergic effects', 'Watch older adults', 'Dry mouth, constipation, urinary retention, fast HR, confusion.']],
      trap: 'nonselective beta blockers like propranolol can tighten the airways. Use caution in asthma.' },
    { kind: 'end', d: 4 },
  ],
};
