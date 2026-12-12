// DIC: clotting everywhere uses everything up, then bleeding
const tube = `<rect x="60" y="640" width="960" height="260" fill="#FBDDE2"/><line x1="60" x2="1020" y1="640" y2="640" stroke="#C8102E" stroke-width="12"/><line x1="60" x2="1020" y1="900" y2="900" stroke="#C8102E" stroke-width="12"/>`;
const tank = (x, label, id, fill) => `<rect x="${x - 110}" y="480" width="220" height="400" rx="24" fill="#fff" stroke="#0F1B2D" stroke-width="6"/>
  <rect id="${id}" x="${x - 104}" y="486" width="208" height="388" rx="20" fill="${fill}"/><text x="${x}" y="940" text-anchor="middle" font-size="28" letter-spacing="3" fill="#0F1B2D">${label}</text>`;
const row = (y, name, id, dir, color) => `<g id="${id}"><rect x="100" y="${y - 55}" width="880" height="110" rx="24" fill="#fff" stroke="#0F1B2D" stroke-width="5"/>
  <text x="140" y="${y + 14}" font-size="42" fill="#0F1B2D">${name}</text>
  <text x="900" y="${y + 16}" text-anchor="end" font-size="40" fill="${color}">${dir}</text></g>`;
export default {
  title: 'DIC', titleLines: 1, titleKicker: 'icu in motion',
  sub: 'Clots everywhere, then bleeding', sub2: 'Trigger, labs, and bleeding precautions',
  endTitle: 'Full Critical Care notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Clots everywhere', badge: 'Sepsis, trauma, OB', d: 7,
      caption: 'A trigger like sepsis, trauma, or an OB complication sets off <r>clotting everywhere</r> in the small vessels.',
      art: (A) => `${tube}${A.label(80, 610, 'SMALL VESSEL', { anchor: 'start', fill: '#C8102E', size: 24 })}
        ${Array.from({ length: 10 }, () => `<ellipse class="rb" rx="26" ry="14" fill="#C8102E"/>`).join('')}
        ${Array.from({ length: 8 }, () => `<ellipse class="pl" rx="14" ry="8" fill="#F2C230" stroke="#0F1B2D" stroke-width="3"/>`).join('')}
        ${[[200, 655], [420, 885], [600, 655], [820, 885], [940, 655], [320, 655], [700, 885]].map(([x, y], i) => `<ellipse class="cl" cx="${x}" cy="${y}" rx="0" ry="0" fill="#6B0A16" stroke="#0F1B2D" stroke-width="4"/>`).join('')}
        ${A.chip(220, 1030, 'sepsis', { fill: '#2E8B57', id: 'c1' })}${A.chip(540, 1030, 'trauma', { fill: '#0F1B2D', id: 'c2' })}${A.chip(860, 1030, 'OB complications', { fill: '#7A4FB5', id: 'c3', size: 26 })}
        ${A.chip(540, 1180, 'tiny clots form', { fill: '#6B0A16', id: 'c4' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.25, 0.75);
        qa('.rb').forEach((r, i) => { r.setAttribute('cx', 60 + ((i * 96 + lt * 160) % 960)); r.setAttribute('cy', 770 + ((i * 41) % 120 - 60)); });
        qa('.pl').forEach((p, i) => { const x = 60 + ((i * 120 + 40 + lt * 160) % 960); p.setAttribute('cx', x); p.setAttribute('cy', 770 + ((i * 53) % 100 - 50)); A.op(p, 1 - 0.85 * k); });
        qa('.cl').forEach((c, i) => { const g = A.seg(u, 0.25 + i * 0.05, 0.45 + i * 0.05); c.setAttribute('rx', 46 * g); c.setAttribute('ry', 30 * g); });
        ['#c1', '#c2', '#c3'].forEach((id, i) => A.op(q(id), A.seg(u, 0.05 + i * 0.08, 0.12 + i * 0.08))); A.op(q('#c4'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 2 · Used up', badge: 'Then bleeding', d: 7,
      caption: 'All that clotting <r>uses up platelets and clotting factors</r>, so now the patient bleeds.',
      art: (A) => `${tank(300, 'PLATELETS', 't1', '#F2C230')}${tank(780, 'CLOTTING FACTORS', 't2', '#7FB6E0')}
        ${Array.from({ length: 3 }, (_, i) => `<path class="dr" d="M0,-26 C14,-6 20,6 20,14 A20,20 0 0 1 -20,14 C-20,6 -14,-6 0,-26Z" fill="#C8102E"/>`).join('')}
        ${A.chip(250, 1180, 'oozing IV sites', { fill: '#C8102E', id: 'b1', size: 28 })}${A.chip(780, 1180, 'petechiae, bruising', { fill: '#C8102E', id: 'b2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.55); [['#t1', 0.9], ['#t2', 0.85]].forEach(([id, m]) => { const h = 388 * (1 - m * k); q(id).setAttribute('y', 874 - h); q(id).setAttribute('height', h); });
        qa('.dr').forEach((d, i) => { const f = (lt * 0.8 + i / 3) % 1; A.tf(d, `translate(${440 + i * 100} ${1000 + f * 90})`); A.op(d, A.seg(u, 0.5, 0.6) * (1 - f)); });
        A.op(q('#b1'), A.seg(u, 0.55, 0.62)); A.op(q('#b2'), A.seg(u, 0.65, 0.72));
      } },
    { kicker: 'Step 3 · The labs', badge: 'Low, low, high, long', d: 7,
      caption: 'Labs: <r>low platelets</r>, low fibrinogen, high D-dimer, and a prolonged PT and aPTT.',
      art: (A) => `${row(500, 'Platelets', 'r1', '▼ LOW', '#C8102E')}${row(660, 'Fibrinogen', 'r2', '▼ LOW', '#C8102E')}${row(820, 'D-dimer', 'r3', '▲ HIGH', '#C8102E')}${row(980, 'PT and aPTT', 'r4', 'PROLONGED', '#C8102E')}
        <g id="clk"><circle cx="540" cy="1190" r="80" fill="#fff" stroke="#0F1B2D" stroke-width="6"/><line id="hd" x1="540" y1="1190" x2="540" y2="1130" stroke="#C8102E" stroke-width="8" stroke-linecap="round"/><circle cx="540" cy="1190" r="8" fill="#0F1B2D"/></g>`,
      anim(u, lt, q, qa, A) {
        ['#r1', '#r2', '#r3', '#r4'].forEach((id, i) => { const k = A.seg(u, 0.05 + i * 0.14, 0.15 + i * 0.14); A.op(q(id), k); A.tf(q(id), `translate(${(1 - k) * 60} 0)`); });
        A.op(q('#clk'), A.seg(u, 0.55, 0.62)); q('#hd').setAttribute('transform', `rotate(${lt * 120} 540 1190)`);
      } },
    { kicker: 'Step 4 · Act', badge: 'Treat the cause', d: 7,
      caption: '<r>Treat the cause</r>, replace blood products as ordered, and start bleeding precautions.',
      art: (A) => `<g transform="translate(540 660)"><rect x="-130" y="-190" width="260" height="320" rx="40" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="6"/>
        <clipPath id="bbc"><rect x="-124" y="-184" width="248" height="308" rx="36"/></clipPath><rect id="bbf" x="-124" y="-120" width="248" height="250" fill="#C8102E" clip-path="url(#bbc)"/>
        <rect x="-80" y="-110" width="160" height="70" rx="10" fill="#fff" stroke="#0F1B2D" stroke-width="4"/><text x="0" y="-62" text-anchor="middle" font-size="28" fill="#0F1B2D">BLOOD</text>
        <path d="M-20,130 L20,130 L10,175 L-10,175Z" fill="#E3E7EC" stroke="#0F1B2D" stroke-width="5"/><line x1="0" y1="175" x2="0" y2="330" stroke="#C8102E" stroke-width="8"/>
        <circle id="bdr" cx="0" cy="200" r="10" fill="#C8102E"/></g>
        ${A.chip(200, 1120, 'platelets', { fill: '#F2C230', color: '#0F1B2D', id: 'p1' })}${A.chip(540, 1120, 'plasma', { fill: '#0F1B2D', id: 'p2' })}${A.chip(870, 1120, 'cryo', { fill: '#2B6CB0', id: 'p3' })}
        ${A.chip(540, 1240, 'as ordered', { fill: '#5B6676', id: 'p4', size: 26 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.9); q('#bbf').setAttribute('y', -120 + 200 * k); q('#bbf').setAttribute('height', 250 - 200 * k);
        const d = (lt * 1.3) % 1; q('#bdr').setAttribute('cy', 190 + 130 * d); A.op(q('#bdr'), d < 0.9 ? 1 : 0);
        ['#p1', '#p2', '#p3', '#p4'].forEach((id, i) => A.op(q(id), A.seg(u, 0.3 + i * 0.08, 0.36 + i * 0.08)));
      } },
    { kicker: 'Nursing · Bleeding precautions', d: 8, itemStart: 0.6, itemGap: 1.1,
      list: ['Soft toothbrush and electric razor', 'Avoid IM shots; hold pressure longer on sticks', 'Check IV sites, gums, urine, and stool for blood', 'Watch for changes in LOC (brain bleed)', 'No aspirin or NSAIDs'],
      art: () => '', anim() {} },
    { kicker: 'Key points · DIC labs', d: 13, itemStart: 0.7, itemGap: 1.5, trapAt: 7.4,
      cards: [['Platelets', 'Low', 'Used up by all the clotting.'],
        ['Fibrinogen', 'Low', 'Used up making clots.'],
        ['D-dimer', 'High', 'Clots are being broken down.'],
        ['PT and aPTT', 'Prolonged', 'Clotting factors are used up.']],
      trap: 'DIC clots and bleeds at the same time. Low fibrinogen, high D-dimer.' },
    { kind: 'end', d: 4 },
  ],
};
