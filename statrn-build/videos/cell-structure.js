// A&P in motion: the cell, its membrane, nucleus, and organelles
const CX = 540, CY = 900, RX = 400, RY = 350;
const NUC = [410, 840], PUR = '#5A3D9A', ERC = '#2B6CB0', GOL = '#E0A800', MIT = '#F5A65B', MITS = '#B85C10', LYS = '#6BBF59', LYSS = '#2E8B57';
const along = (q, id, f) => { const p = q(id); return p.getPointAtLength(p.getTotalLength() * Math.max(0, Math.min(1, f))); };
const pt = (r, deg) => [NUC[0] + r * Math.cos(deg * Math.PI / 180), NUC[1] + r * Math.sin(deg * Math.PI / 180)];
const arc = (r, a1, a2) => { const [x1, y1] = pt(r, a1), [x2, y2] = pt(r, a2); return `M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}`; };
const mito = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-80" y="-38" width="160" height="76" rx="38" fill="${MIT}" stroke="${MITS}" stroke-width="6"/>
  <polyline points="-56,0 -40,-20 -24,18 -8,-20 8,18 24,-20 40,18 56,0" fill="none" stroke="${MITS}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></g>`;
// the whole cell; parts not in `hi` are dimmed. p = id prefix (unique per scene)
const cell = (p, hi) => {
  const o = (k) => (hi.includes(k) ? 1 : 0.22);
  let ribo = '';
  [140, 172, 204].forEach((r, j) => { for (let a = -44 + j * 4; a <= 50; a += 13) { const [x, y] = pt(r + 15, a); ribo += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#0F1B2D"/>`; } });
  return `<g id="${p}mem" opacity="${o('mem')}"><ellipse cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}" fill="#FDEFF1" stroke="#C8102E" stroke-width="12"/><ellipse cx="${CX}" cy="${CY}" rx="${RX - 14}" ry="${RY - 14}" fill="none" stroke="#F4B6C1" stroke-width="6"/></g>
    <g id="${p}er" opacity="${o('er')}">${[140, 172, 204].map((r, j) => `<path d="${arc(r, -48 + j * 4, 54)}" fill="none" stroke="${ERC}" stroke-width="16" stroke-linecap="round"/>`).join('')}${ribo}</g>
    <g id="${p}nuc" opacity="${o('nuc')}"><circle cx="${NUC[0]}" cy="${NUC[1]}" r="110" fill="#D9C7EE" stroke="${PUR}" stroke-width="7"/><circle cx="${NUC[0] - 22}" cy="${NUC[1] + 14}" r="34" fill="${PUR}"/>
      <path d="M${NUC[0] + 10},${NUC[1] - 60} q22,14 0,30 q-22,16 0,32 q22,14 0,30" fill="none" stroke="${PUR}" stroke-width="5" stroke-linecap="round"/></g>
    <g id="${p}gol" opacity="${o('gol')}">${[0, 1, 2, 3].map((i) => `<path d="M${696 + i * 6},${915 + i * 30} Q750,${941 + i * 30} ${804 - i * 6},${915 + i * 30}" fill="none" stroke="${GOL}" stroke-width="17" stroke-linecap="round"/>`).join('')}
      <circle cx="838" cy="962" r="13" fill="${GOL}"/><circle cx="668" cy="1010" r="11" fill="${GOL}"/></g>
    <g id="${p}mit" opacity="${o('mit')}">${mito(690, 690, -20)}${mito(330, 1070, 15)}</g>
    <g id="${p}lys" opacity="${o('lys')}"><circle id="${p}ly1" cx="560" cy="1130" r="34" fill="${LYS}" stroke="${LYSS}" stroke-width="6"/><circle cx="830" cy="830" r="28" fill="${LYS}" stroke="${LYSS}" stroke-width="6"/>
      ${[[548, 1120], [572, 1124], [560, 1144], [822, 824], [840, 836]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${LYSS}"/>`).join('')}</g>`;
};
const lead = (x1, y1, x2, y2, id) => `<line id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0F1B2D" stroke-width="4" stroke-dasharray="4 8" stroke-linecap="round"/>`;
// bilayer strip for the zoom box
const LANES = [330, 560, 800];
const bilayer = () => {
  let s = '';
  for (let x = 134; x <= 946; x += 34) { if (Math.abs(x - LANES[1]) < 52) continue; s += `<circle cx="${x}" cy="1108" r="13" fill="#F4B6C1" stroke="#C8102E" stroke-width="3"/><circle cx="${x}" cy="1164" r="13" fill="#F4B6C1" stroke="#C8102E" stroke-width="3"/><line x1="${x}" y1="1121" x2="${x}" y2="1151" stroke="#C8102E" stroke-width="3"/>`; }
  return s + `<rect x="${LANES[1] - 44}" y="1088" width="26" height="96" rx="10" fill="#7FB6E0" stroke="#0F1B2D" stroke-width="4"/><rect x="${LANES[1] + 18}" y="1088" width="26" height="96" rx="10" fill="#7FB6E0" stroke="#0F1B2D" stroke-width="4"/>`;
};

export default {
  title: 'The<br>cell', titleLines: 2, titleKicker: 'a&p in motion', sub: 'The smallest living unit of your body', sub2: 'Membrane, nucleus, and the organelles',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Part 1 · Cell membrane', badge: 'The gatekeeper', d: 8,
      caption: 'The <r>cell membrane</r> is a double layer of phospholipids. It controls what gets <r>in</r> and what stays <r>out</r>.',
      art: (A) => `<g transform="translate(540 650) scale(.5) translate(${-CX} ${-CY})">${cell('a', ['mem'])}</g>
        <path id="az" d="M440,812 L100,960 M640,812 L980,960" stroke="#0F1B2D" stroke-width="4" stroke-dasharray="4 8" fill="none"/>
        <g id="abox"><rect x="100" y="960" width="880" height="350" rx="28" fill="#fff" stroke="#0F1B2D" stroke-width="5"/>
          ${A.label(126, 1010, 'OUTSIDE', { anchor: 'start', size: 22, fill: '#5B6676' })}${A.label(126, 1240, 'INSIDE', { anchor: 'start', size: 22, fill: '#5B6676' })}
          ${bilayer()}
          ${[0, 1].map(() => `<g class="ao"><circle r="20" fill="#E8F0FA" stroke="#1F5FA8" stroke-width="4"/><text y="8" text-anchor="middle" font-size="20" fill="#0F1B2D">O₂</text></g>`).join('')}
          <g id="ag"><path d="M0,-26 L23,-13 L23,13 L0,26 L-23,13 L-23,-13Z" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/></g>
          <g id="ab"><ellipse rx="46" ry="34" fill="#C9CFD8" stroke="#0F1B2D" stroke-width="4"/></g>
          ${A.label(LANES[0], 1288, 'O₂, CO₂ slip through', { size: 20, ls: 0, id: 'al0' })}${A.label(LANES[1] + 10, 1288, 'glucose needs a protein', { size: 20, ls: 0, id: 'al1' })}${A.label(LANES[2] + 30, 1288, 'too big: blocked', { size: 20, ls: 0, fill: '#C8102E', id: 'al2' })}</g>
        ${A.chip(540, 905, 'zoom in on the membrane', { fill: '#C8102E', id: 'ac', size: 26 })}`,
      anim(u, lt, q, qa, A) {
        const z = A.seg(u, 0.08, 0.2); A.op(q('#az'), z); A.op(q('#abox'), z); A.op(q('#ac'), A.seg(u, 0.02, 0.1));
        qa('.ao').forEach((g, i) => { const k = (lt * 0.28 + i * 0.5) % 1; g.setAttribute('transform', `translate(${LANES[0] - 40 + i * 80} ${A.lerp(1030, 1236, k)})`); A.op(g, z * Math.sin(Math.PI * k) * 1.6); });
        const kg = A.seg(u, 0.4, 0.7); q('#ag').setAttribute('transform', `translate(${LANES[1]} ${A.lerp(1030, 1236, kg)})`);
        const kb = A.seg(u, 0.62, 0.74) - A.seg(u, 0.74, 0.86); q('#ab').setAttribute('transform', `translate(${LANES[2]} ${A.lerp(1020, 1060, kb)})`);
        A.op(q('#al0'), A.seg(u, 0.2, 0.3)); A.op(q('#al1'), A.seg(u, 0.45, 0.55)); A.op(q('#al2'), A.seg(u, 0.72, 0.8));
      } },
    { kicker: 'Part 2 · Nucleus', badge: 'Control center', d: 7,
      caption: 'The <r>nucleus</r> holds your DNA. It sends out instructions, called <r>mRNA</r>, for building proteins.',
      art: (A) => `${cell('b', ['mem', 'nuc'])}
        ${[-30, 5, 40].map(() => `<path class="bm" d="M-22,0 q8,-14 16,0 q8,14 16,0 q8,-14 16,0" fill="none" stroke="#C8102E" stroke-width="6" stroke-linecap="round" opacity="0"/>`).join('')}
        ${lead(300, 500, 360, 742, 'bl1')}${A.chip(300, 470, 'nucleus: holds DNA', { fill: PUR, id: 'bc1', size: 28 })}
        ${lead(770, 500, 640, 800, 'bl2')}${A.chip(770, 470, 'mRNA goes out', { fill: '#C8102E', id: 'bc2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        A.op(q('#bc1'), A.seg(u, 0.05, 0.15)); A.op(q('#bl1'), A.seg(u, 0.05, 0.15)); const m = A.seg(u, 0.35, 0.45); A.op(q('#bc2'), m); A.op(q('#bl2'), m);
        A.op(q('#ber'), 0.22 + 0.5 * m);
        qa('.bm').forEach((g, i) => { const a = [-30, 5, 40][i], k = (lt * 0.4 + i / 3) % 1, [x, y] = pt(A.lerp(90, 235, k), a); g.setAttribute('transform', `translate(${x} ${y}) rotate(${a})`); A.op(g, m * Math.sin(Math.PI * k) * 1.5); });
      } },
    { kicker: 'Part 3 · Protein line', badge: 'Build, pack, ship', d: 9,
      caption: '<r>Ribosomes</r> on the rough ER build proteins. The <r>Golgi</r> packs them into vesicles and ships them out.',
      art: (A) => `${cell('c', ['mem', 'er', 'gol'])}
        <path id="cp" d="M588,800 C640,860 690,900 750,960 C820,1000 880,985 926,991 L1010,1012" fill="none" stroke="none"/>
        ${Array.from({ length: 5 }, () => `<circle class="cd" r="13" fill="#2E8B57" stroke="#0F1B2D" stroke-width="4" opacity="0"/>`).join('')}
        ${lead(560, 500, 566, 690, 'cl1')}${A.chip(560, 470, '1 · ribosomes build', { fill: ERC, id: 'cc1', size: 28 })}
        ${lead(700, 1280, 740, 1030, 'cl2')}${A.chip(640, 1310, '2 · Golgi packs', { fill: '#B8901A', id: 'cc2', size: 28 })}
        ${A.chip(920, 1310, '3 · ships out', { fill: '#2E8B57', id: 'cc3', size: 26 })}`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.05, 0.14), b = A.seg(u, 0.35, 0.44), c = A.seg(u, 0.62, 0.7);
        A.op(q('#cc1'), a); A.op(q('#cl1'), a); A.op(q('#cc2'), b); A.op(q('#cl2'), b); A.op(q('#cc3'), c);
        const reach = 0.12 + 0.36 * A.seg(u, 0.3, 0.45) + 0.52 * A.seg(u, 0.58, 0.72); // how far along the path proteins may travel so far
        qa('.cd').forEach((d, i) => { const k = (lt * 0.22 + i / 5) % 1, P = along(q, '#cp', Math.min(k, reach)); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, a * (k > reach - 0.01 && reach < 0.99 ? 0.9 : 1) * (k > 0.96 ? 0 : 1)); });
      } },
    { kicker: 'Part 4 · Power and cleanup', badge: 'ATP', d: 8,
      caption: '<r>Mitochondria</r> use oxygen to make <r>ATP</r>, the cell\'s energy. <r>Lysosomes</r> digest worn-out parts and invaders.',
      art: (A) => `${cell('d', ['mem', 'mit', 'lys'])}
        ${Array.from({ length: 6 }, () => `<g class="da" opacity="0"><rect x="-36" y="-19" width="72" height="38" rx="19" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/><text y="9" text-anchor="middle" font-size="24" fill="#0F1B2D">ATP</text></g>`).join('')}
        <g id="dw"><path d="M-22,-10 L4,-22 L24,-4 L12,20 L-16,18Z" fill="#8A93A3" stroke="#0F1B2D" stroke-width="4"/></g>
        ${lead(640, 500, 676, 640, 'dl1')}${A.chip(600, 470, 'mitochondria: make ATP', { fill: MITS, id: 'dc1', size: 28 })}
        ${lead(540, 1280, 556, 1170, 'dl2')}${A.chip(540, 1310, 'lysosomes: clean up', { fill: LYSS, id: 'dc2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.05, 0.14), b = A.seg(u, 0.5, 0.58);
        A.op(q('#dc1'), a); A.op(q('#dl1'), a); A.op(q('#dc2'), b); A.op(q('#dl2'), b);
        const src = [[690, 690], [330, 1070]], dir = [[70, 110], [-150, 70], [160, -10], [110, -90], [150, 40], [40, -170]];
        qa('.da').forEach((g, i) => { const k = (lt * 0.35 + i / 6) % 1, s = src[i % 2], d = dir[i]; g.setAttribute('transform', `translate(${s[0] + d[0] * k} ${s[1] + d[1] * k})`); A.op(g, a * Math.sin(Math.PI * k) * 1.4); });
        const w = A.seg(u, 0.55, 0.8), sh = A.seg(u, 0.8, 0.95);
        q('#dw').setAttribute('transform', `translate(${A.lerp(700, 566, w)} ${A.lerp(1180, 1134, w)}) scale(${1 - sh})`); A.op(q('#dw'), b);
        q('#dly1').setAttribute('r', 34 + 8 * w * (1 - sh) + 3 * b * Math.sin(lt * 6));
      } },
    { kicker: 'Nursing · Why cells matter', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['No oxygen', 'Less ATP', 'Mitochondria need O₂. Without it, cells make lactic acid. A high lactate can mean poor perfusion.'],
        ['Cell injury', 'Contents leak out', 'Damaged cells spill what is inside. That is why troponin rises after an MI.'],
        ['Smooth ER', 'Breaks down drugs', 'Liver cells are packed with it. Liver disease slows drug metabolism.'],
        ['Red blood cells', 'No nucleus', 'They cannot divide or repair themselves, so they last about 120 days.']],
      trap: 'ribosomes build proteins. The Golgi only modifies, packs, and ships them.' },
    { kind: 'end', d: 4 },
  ],
};
