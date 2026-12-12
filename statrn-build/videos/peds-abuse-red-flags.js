// Peds child abuse red flags: the story, the bruise pattern, the fractures, and your duty to report
const bruise = (x, y, rx = 20, ry = 14, rot = 0) => `<ellipse class="br" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#7A4FB5" opacity="0"/>`;
const TEN = [['T', 'torso'], ['E', 'ears'], ['N', 'neck'], ['F', 'frenulum'], ['A', 'angle of jaw'], ['C', 'cheeks'], ['E', 'eyelids'], ['S', 'subconjunctivae'], ['p', 'patterned']];
export default {
  title: '<span style="font-size:150px;letter-spacing:-5px">Abuse<br>red flags</span>', titleLines: 2, titleKicker: 'peds in motion',
  sub: 'The story, the pattern, the timing', sub2: 'Suspicion is enough to report',
  endTitle: 'Full peds notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · The story', badge: 'Doesn’t fit', d: 7,
      caption: 'Red flag: the story <r>doesn’t match</r> the injury or the child’s development, or care was delayed.',
      art: (A) => `<g id="bub"><rect x="160" y="450" width="760" height="140" rx="40" fill="#fff" stroke="#0F1B2D" stroke-width="6"/><path d="M300,588 L280,650 L350,588Z" fill="#fff" stroke="#0F1B2D" stroke-width="6" stroke-linejoin="round"/><rect x="290" y="580" width="70" height="14" fill="#fff"/>
        <text x="540" y="535" text-anchor="middle" font-size="44" fill="#0F1B2D">“She rolled off the bed.”</text></g>
        ${A.chip(260, 820, '6 weeks old', { fill: '#2B6CB0', id: 'c1' })}${A.label(260, 900, 'CAN’T ROLL YET', { size: 24, id: 'l1' })}
        <text id="neq" x="540" y="860" text-anchor="middle" font-size="150" fill="#C8102E">≠</text>
        ${A.chip(820, 820, 'femur fracture', { fill: '#C8102E', id: 'c2' })}${A.label(820, 900, 'THE INJURY', { size: 24, id: 'l2' })}
        <g id="clk"><circle cx="380" cy="1150" r="80" fill="#fff" stroke="#0F1B2D" stroke-width="7"/><line id="hand" x1="380" y1="1150" x2="380" y2="1090" stroke="#C8102E" stroke-width="8" stroke-linecap="round"/>
        <text id="dly" x="510" y="1170" font-size="48" fill="#0F1B2D">care delayed 0 days</text></g>`,
      anim(u, lt, q, qa, A) {
        A.op(q('#bub'), A.seg(u, 0.02, 0.12)); A.op(q('#c1'), A.seg(u, 0.15, 0.25)); A.op(q('#l1'), A.seg(u, 0.15, 0.25));
        A.op(q('#c2'), A.seg(u, 0.25, 0.35)); A.op(q('#l2'), A.seg(u, 0.25, 0.35)); A.op(q('#neq'), A.seg(u, 0.38, 0.45));
        A.op(q('#clk'), A.seg(u, 0.5, 0.58)); const k = A.seg(u, 0.55, 0.85); q('#hand').setAttribute('transform', `rotate(${k * 720} 380 1150)`); const dd = Math.round(2 * k); q('#dly').textContent = `care delayed ${dd} day${dd === 1 ? '' : 's'}`;
      } },
    { kicker: 'Step 2 · TEN-4-FACESp', badge: 'Under age 4', d: 7,
      caption: 'Under age 4, bruises on the <r>torso, ears, neck</r>, or FACES areas are red flags. So are patterned bruises.',
      art: (A) => `${A.person(270, 900, 1.2, 'p')}
        ${bruise(300, 820, 26, 18)}${bruise(190, 624, 10, 16)}${bruise(270, 720, 22, 10)}${bruise(245, 655, 12, 8)}${bruise(230, 640, 12, 10)}${bruise(310, 640, 14, 10)}${bruise(300, 600, 12, 7)}
        ${TEN.map((t, i) => `<g class="tn" opacity=".25"><text x="560" y="${500 + i * 98}" font-size="56" fill="#C8102E">${t[0]}</text><text x="630" y="${494 + i * 98}" font-size="34" fill="#0F1B2D">${t[1]}</text></g>`).join('')}`,
      anim(u, lt, q, qa, A) {
        qa('.tn').forEach((g, i) => A.op(g, 0.25 + 0.75 * A.seg(u, 0.08 + i * 0.07, 0.14 + i * 0.07)));
        qa('.br').forEach((b, i) => A.op(b, 0.8 * A.seg(u, 0.1 + i * 0.08, 0.18 + i * 0.08)));
      } },
    { kicker: 'Step 3 · Babies and patterns', badge: 'Not cruising', d: 7,
      caption: 'Any bruise on a baby who <r>isn’t cruising yet</r> is a red flag. Babies who don’t cruise rarely bruise.',
      art: (A) => `<g id="baby"><ellipse cx="300" cy="900" rx="190" ry="95" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/><circle cx="560" cy="880" r="85" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/>
        <path d="M530,870 Q545,880 560,870 M580,870 Q595,880 610,870" stroke="#0F1B2D" stroke-width="5" fill="none"/></g>
        ${bruise(300, 880, 30, 20)}
        ${A.chip(300, 1060, 'any bruise', { fill: '#7A4FB5', id: 'c1' })}${A.chip(560, 700, 'under 4 months or not cruising', { fill: '#2B6CB0', id: 'c2', size: 28 })}
        <g id="pat" opacity="0">${A.label(860, 1000, 'PATTERNS', { size: 24, fill: '#7A4FB5' })}
        <path d="M800,1080 Q800,1140 860,1140 Q920,1140 920,1080" stroke="#7A4FB5" stroke-width="12" fill="none" stroke-linecap="round"/>
        ${[0, 1, 2, 3].map((i) => `<rect x="${790 + i * 38}" y="1180" width="22" height="90" rx="11" fill="#7A4FB5" opacity=".75"/>`).join('')}</g>`,
      anim(u, lt, q, qa, A) {
        A.op(q('#c2'), A.seg(u, 0.05, 0.15)); qa('.br').forEach((b) => A.op(b, 0.8 * A.seg(u, 0.2, 0.35))); A.op(q('#c1'), A.seg(u, 0.3, 0.4));
        A.op(q('#pat'), A.seg(u, 0.5, 0.62)); q('#baby').setAttribute('transform', `translate(0 ${3 * Math.sin(lt * 2)})`);
      } },
    { kicker: 'Step 4 · Fractures', badge: 'Posterior ribs', d: 7,
      caption: '<r>Posterior rib fractures</r> in infants come from squeezing the chest. Fractures of different ages are red flags too.',
      art: (A) => `${A.label(540, 470, 'BACK VIEW', { size: 26, fill: '#5B6676' })}
        ${Array.from({ length: 7 }, (_, i) => `<rect x="518" y="${520 + i * 80}" width="44" height="60" rx="10" fill="#E3E7EC" stroke="#0F1B2D" stroke-width="4"/>`).join('')}
        ${Array.from({ length: 6 }, (_, i) => { const y = 560 + i * 80; return `<path d="M510,${y} C420,${y - 20} 330,${y + 10} 300,${y + 80}" stroke="#0F1B2D" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M570,${y} C660,${y - 20} 750,${y + 10} 780,${y + 80}" stroke="#0F1B2D" stroke-width="12" fill="none" stroke-linecap="round"/>`; }).join('')}
        ${[1, 2, 3].map((i) => { const y = 560 + i * 80 - 6; return `<g class="fx" opacity="0"><circle cx="470" cy="${y}" r="20" fill="none" stroke="#C8102E" stroke-width="7"/><circle cx="610" cy="${y}" r="20" fill="none" stroke="#C8102E" stroke-width="7"/></g>`; }).join('')}
        <g id="sq">${A.arrow(110, 820, 260, 820, { c: '#C8102E', w: 14 })}${A.arrow(970, 820, 820, 820, { c: '#C8102E', w: 14 })}</g>
        ${A.chip(540, 1150, 'squeezing injury', { fill: '#C8102E', id: 'c1' })}${A.chip(540, 1260, 'different healing stages', { fill: '#5B6676', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const sq = Math.max(0, Math.sin(lt * 5)) * A.seg(u, 0.05, 0.15); q('#sq').setAttribute('transform', `translate(0 0)`);
        q('#sq').children[0].setAttribute('transform', `translate(${30 * sq} 0)`); q('#sq').children[1].setAttribute('transform', `translate(${-30 * sq} 0)`);
        qa('.fx').forEach((f, i) => A.op(f, A.seg(u, 0.25 + i * 0.08, 0.32 + i * 0.08)));
        A.op(q('#c1'), A.seg(u, 0.35, 0.45)); A.op(q('#c2'), A.seg(u, 0.6, 0.7));
      } },
    { kicker: 'Nursing · Your duty', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['You are a mandated reporter', 'Report suspicion; you don’t need proof', 'Document objectively: size, color, location', 'Quote the child’s own words exactly', 'Keep the child safe'],
      art: () => '', anim() {} },
    { kicker: 'Peds · Key facts', d: 13, itemStart: 0.7, itemGap: 1.4, trapAt: 7.5,
      cards: [['TEN-4-FACESp', 'Bruising rule', 'Torso, ears, neck, FACES areas, or patterned under age 4. Any bruise at 4 months or younger.'],
        ['Posterior ribs', 'Infant fractures', 'From squeezing the chest. Highly suspicious in infants.'],
        ['Report', 'Suspicion is enough', 'Report to child protective services as your state requires.'],
        ['Document', 'Objective and exact', 'Measure and describe. Quote the child; don’t interpret.']],
      trap: 'don’t wait for proof or confront the caregiver. Report the suspicion.' },
    { kind: 'end', d: 4 },
  ],
};
