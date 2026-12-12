// Peds congenital heart defects: more flow to the lungs, less flow to the lungs, or a block
const pillv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
// simple heart schematic: right heart on the viewer's left (blue), left heart on the viewer's right (pink), hole in the septum
const heart2 = (A, pa = 'pa') => `<path id="${pa}" d="M420,820 C420,760 450,730 500,700" stroke="#5AA9E6" stroke-width="30" fill="none" stroke-linecap="round"/>
  <rect x="300" y="820" width="230" height="390" rx="50" fill="#DCEBF8" stroke="#0F1B2D" stroke-width="7"/>
  <rect x="550" y="820" width="230" height="390" rx="50" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="7"/>
  <rect x="522" y="985" width="36" height="60" fill="#F4E3F0"/>
  ${A.label(415, 1180, 'RIGHT', { size: 26, fill: '#2B6CB0' })}${A.label(665, 1180, 'LEFT', { size: 26, fill: '#C8102E' })}
  ${A.label(540, 1268, 'HOLE IN THE WALL', { size: 24, fill: '#5B6676' })}`;
const dots = (cls, n, fill) => Array.from({ length: n }, () => `<circle class="${cls}" r="13" fill="${fill}" stroke="#0F1B2D" stroke-width="2"/>`).join('');
const limb = (x1, y1, x2, y2, w, fill = '#E8F0FA') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0F1B2D" stroke-width="${w + 12}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`;
export default {
  title: '<span style="font-size:150px;letter-spacing:-5px">Heart<br>defects</span>', titleLines: 2, titleKicker: 'peds in motion',
  sub: 'Group them by blood flow', sub2: 'More flow, less flow, or a block',
  endTitle: 'Full peds notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · More blood to the lungs', badge: 'Acyanotic', d: 7,
      caption: 'VSD, ASD, PDA: blood shunts <r>left to right</r> and floods the lungs. The child is pink but shows heart failure signs.',
      art: (A) => `${A.lungs(540, 590, 0.62, 'lu')}<g opacity=".75"><ellipse id="f1" cx="465" cy="690" rx="46" ry="0" fill="#5AA9E6"/><ellipse id="f2" cx="615" cy="690" rx="46" ry="0" fill="#5AA9E6"/></g>
        ${heart2(A)}${dots('sd', 6, '#C8102E')}
        ${A.chip(190, 560, 'fast breathing', { fill: '#C8102E', id: 'c1', size: 28 })}${A.chip(880, 560, 'poor weight gain', { fill: '#0F1B2D', id: 'c2', size: 26 })}${A.chip(190, 700, 'sweats with feeds', { fill: '#5B6676', id: 'c3', size: 24 })}`,
      anim(u, lt, q, qa, A) {
        const on = A.seg(u, 0.05, 0.2);
        qa('.sd').forEach((d, i) => { const k = (lt * 0.6 + i / 6) % 1; d.setAttribute('cx', A.lerp(690, 390, k)); d.setAttribute('cy', 1015 + ((i * 23) % 40 - 20) * (1 - Math.abs(k - 0.5) * 2)); A.op(d, on); });
        const k = A.seg(u, 0.25, 0.8); ['#f1', '#f2'].forEach((id) => { q(id).setAttribute('ry', 34 * k); q(id).setAttribute('cy', 695 - 20 * k); });
        q('#pa').setAttribute('stroke-width', 30 + 14 * k);
        A.op(q('#c1'), A.seg(u, 0.35, 0.45)); A.op(q('#c2'), A.seg(u, 0.5, 0.6)); A.op(q('#c3'), A.seg(u, 0.65, 0.75));
      } },
    { kicker: 'Step 2 · Less blood to the lungs', badge: 'Cyanotic', d: 7,
      caption: 'Tetralogy of Fallot: <r>less blood reaches the lungs</r>, and blue blood shunts right to left. The child turns blue.',
      art: (A) => `${A.lungs(540, 590, 0.62, 'lu2')}${heart2(A, 'pa2')}${dots('bd', 6, '#5AA9E6')}
        ${pillv(870, 560, 270, 'sp', 'SpO₂ 95%')}${A.chip(190, 560, 'tetralogy', { fill: '#7A4FB5', id: 'c1', size: 28 })}
        <circle id="face" cx="870" cy="760" r="70" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="6"/><circle cx="848" cy="750" r="7" fill="#0F1B2D"/><circle cx="892" cy="750" r="7" fill="#0F1B2D"/><path id="lip" d="M848,795 L892,795" stroke="#C8102E" stroke-width="7" fill="none" stroke-linecap="round"/>`,
      anim(u, lt, q, qa, A) {
        const on = A.seg(u, 0.1, 0.25);
        qa('.bd').forEach((d, i) => { const k = (lt * 0.5 + i / 6) % 1; d.setAttribute('cx', A.lerp(390, 690, k)); d.setAttribute('cy', 1015 + ((i * 23) % 40 - 20) * (1 - Math.abs(k - 0.5) * 2)); A.op(d, on); });
        const k = A.seg(u, 0.15, 0.75); q('#pa2').setAttribute('stroke-width', 30 - 18 * k); q('#lu2').style.filter = `grayscale(${0.7 * k}) opacity(${1 - 0.35 * k})`;
        const s = Math.round(95 - 17 * k); q('#sp-t').textContent = `SpO₂ ${s}%`; q('#sp rect').setAttribute('fill', s < 90 ? '#C8102E' : '#0F1B2D');
        q('#face').setAttribute('fill', k > 0.5 ? '#B9B8E6' : '#F4B6C1'); q('#lip').setAttribute('stroke', k > 0.5 ? '#5B4FB5' : '#C8102E');
        A.op(q('#c1'), A.seg(u, 0.05, 0.15));
      } },
    { kicker: 'Step 3 · Tet spell', badge: 'Knee-chest', d: 7,
      caption: 'Tet spell: sudden, deep cyanosis. Put the child in <r>knee-chest position</r>, give oxygen, and keep them calm.',
      art: (A) => `<line x1="140" y1="1160" x2="940" y2="1160" stroke="#0F1B2D" stroke-width="6"/>
        <g id="kid">${limb(640, 960, 560, 1100, 80)}${limb(560, 1100, 740, 1125, 56)}${limb(430, 1000, 650, 950, 120)}${limb(470, 1010, 520, 1110, 46)}
        <circle cx="365" cy="1010" r="66" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/></g>
        <path d="M300,1000 L262,990 L262,1040 L300,1035Z" fill="#7FB6E0" stroke="#0F1B2D" stroke-width="4"/><path d="M262,1015 C200,1015 170,900 170,820" stroke="#7FB6E0" stroke-width="10" fill="none"/>
        ${A.chip(190, 780, 'oxygen', { fill: '#2B6CB0', id: 'c1' })}${A.chip(560, 800, 'knees to chest', { fill: '#C8102E', id: 'c2' })}${A.chip(870, 560, 'keep calm', { fill: '#2E8B57', id: 'c3' })}
        ${pillv(540, 560, 300, 'sp2', 'SpO₂ 70%', '#C8102E')}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.35, 0.85), s = Math.round(70 + 18 * k); q('#sp2-t').textContent = `SpO₂ ${s}%`; q('#sp2 rect').setAttribute('fill', s < 80 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c2'), A.seg(u, 0.1, 0.2)); A.op(q('#c1'), A.seg(u, 0.25, 0.35)); A.op(q('#c3'), A.seg(u, 0.4, 0.5));
        const b = 1 + 0.015 * Math.sin(lt * 4); q('#kid').setAttribute('transform', `translate(540 1100) scale(${b}) translate(-540 -1100)`);
      } },
    { kicker: 'Step 4 · A block: coarctation', badge: 'Arms vs legs', d: 7,
      caption: 'Coarctation: the aorta is <r>narrowed</r>. BP and pulses are higher in the arms than in the legs.',
      art: (A) => `<rect x="120" y="470" width="840" height="100" rx="50" fill="#FBDDE2" stroke="#C8102E" stroke-width="6"/>
        <path d="M480,466 Q540,510 600,466 L600,460 L480,460Z M480,574 Q540,530 600,574 L600,580 L480,580Z" fill="#FFFEF7" stroke="#C8102E" stroke-width="6"/>
        ${dots('ad', 10, '#C8102E')}${A.label(540, 625, 'NARROWED AORTA', { size: 24, fill: '#C8102E' })}
        ${A.person(300, 960, 1.05, 'p')}<circle id="r1" cx="431" cy="1025" r="20" fill="none" stroke="#C8102E" stroke-width="6"/><circle id="r2" cx="340" cy="1225" r="20" fill="none" stroke="#C8102E" stroke-width="6"/>
        ${pillv(770, 820, 360, 'arm', 'Arm 110/70')}${A.label(770, 910, 'STRONG PULSE', { size: 24 })}
        ${pillv(770, 1120, 360, 'leg', 'Leg 110/70')}${A.label(770, 1210, 'WEAK PULSE', { size: 24 })}`,
      anim(u, lt, q, qa, A) {
        qa('.ad').forEach((d, i) => { const k = (lt * 0.35 + i / 10) % 1, x = 140 + 800 * k; d.setAttribute('cx', x); d.setAttribute('cy', 520 + ((i * 29) % 50 - 25) * (Math.abs(x - 540) < 70 ? 0.2 : 1)); A.op(d, x > 600 && i % 2 ? 0 : 1); });
        const k = A.seg(u, 0.2, 0.7);
        q('#arm-t').textContent = `Arm ${Math.round(110 + 20 * k)}/${Math.round(70 + 8 * k)}`; q('#leg-t').textContent = `Leg ${Math.round(110 - 22 * k)}/${Math.round(70 - 16 * k)}`;
        q('#arm rect').setAttribute('fill', k > 0.5 ? '#C8102E' : '#0F1B2D'); q('#leg rect').setAttribute('fill', k > 0.5 ? '#2B6CB0' : '#0F1B2D');
        const ph = Math.max(0, Math.sin(lt * 7)); q('#r1').setAttribute('r', 20 + 26 * ph); A.op(q('#r1'), 1 - 0.5 * ph); q('#r2').setAttribute('r', 20 + 26 * ph * (1 - 0.8 * k)); A.op(q('#r2'), 1 - 0.5 * ph);
      } },
    { kicker: 'Nursing · Heart babies', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['Feed small amounts often; let the baby rest', 'Weigh daily; watch for heart failure signs', 'Pulse ox screen: right hand and a foot', 'Tet spell: knee-chest, oxygen, calm', 'Compare arm and leg BP and pulses'],
      art: () => '', anim() {} },
    { kicker: 'Peds · Key groups', d: 13, itemStart: 0.7, itemGap: 1.4, trapAt: 7.5,
      cards: [['VSD, ASD, PDA', 'More flow to the lungs', 'Pink. Heart failure signs: fast breathing, sweating with feeds, poor weight gain.'],
        ['Tetralogy of Fallot', 'Less flow to the lungs', 'Blue. Tet spells. Clubbing over time.'],
        ['Coarctation', 'Blocked flow out', 'Strong arm pulses and BP, weak leg pulses and BP.'],
        ['Prostaglandin E1', 'Keeps the ductus open', 'Some newborns need it until surgery. Watch for apnea.']],
      trap: 'left-to-right shunts are acyanotic. A child with a VSD is pink, not blue.' },
    { kind: 'end', d: 4 },
  ],
};
