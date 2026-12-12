// Action potentials: the inside flips from negative to positive, then back
const NA = '#F2C230', KC = '#7A4FB5';
const GX0 = 190, GW = 800;
const vy = (mv) => 925 + (40 - mv) * (380 / 130); // mV -> y (graph 925..1305)
// one action potential across the graph, x = 0..1
const V = (x) => {
  if (x < 0.22) return -70;
  if (x < 0.32) return -70 + 15 * ((x - 0.22) / 0.10);
  if (x < 0.40) return -55 + 85 * Math.sin(((x - 0.32) / 0.08) * Math.PI / 2);
  if (x < 0.56) return 30 - 110 * (1 - Math.cos(((x - 0.40) / 0.16) * Math.PI)) / 2;
  if (x < 0.78) return -80 + 10 * (1 - Math.cos(((x - 0.56) / 0.22) * Math.PI)) / 2;
  return -70;
};
const trace = (x1) => { const p = []; for (let i = 0; i <= 160; i++) { const x = (i / 160) * x1; p.push(`${(GX0 + x * GW).toFixed(1)},${vy(V(x)).toFixed(1)}`); } return p.join(' '); };
const NAH = [[150, 540], [270, 490], [470, 480], [600, 545], [820, 470], [930, 545]];
const NAIN = [[230, 770], [330, 830], [450, 780], [400, 860], [170, 850], [520, 840]];
const KH = [[640, 780], [760, 850], [880, 770], [950, 850], [820, 800], [560, 860]];
const KOUT = [[640, 480], [520, 480], [800, 500], [700, 450], [880, 590], [580, 580]];
const ion = (cls, c, t) => `<g class="${cls}"><circle r="27" fill="${c}" stroke="#0F1B2D" stroke-width="3"/><text y="9" text-anchor="middle" font-size="24" fill="${c === NA ? '#0F1B2D' : '#fff'}">${t}</text></g>`;
const base = (A) => {
  let lip = ''; for (let x = 70; x <= 1010; x += 34) { if (Math.abs(x - 380) < 50 || Math.abs(x - 700) < 50) continue; lip += `<circle cx="${x}" cy="632" r="13" fill="#F4B6C1" stroke="#C8102E" stroke-width="3"/><circle cx="${x}" cy="688" r="13" fill="#F4B6C1" stroke="#C8102E" stroke-width="3"/><line x1="${x}" y1="645" x2="${x}" y2="675" stroke="#C8102E" stroke-width="3"/>`; }
  const chan = (x, c, id) => `<rect x="${x - 46}" y="612" width="26" height="96" rx="10" fill="${c}" stroke="#0F1B2D" stroke-width="4"/><rect x="${x + 20}" y="612" width="26" height="96" rx="10" fill="${c}" stroke="#0F1B2D" stroke-width="4"/><rect id="${id}" x="${x - 20}" y="650" width="40" height="20" fill="#0F1B2D"/>`;
  let signs = ''; for (let i = 0; i < 8; i++) signs += `<text class="sg" x="${110 + i * 120}" y="${i % 2 ? 740 : 742}" text-anchor="middle" font-size="40" fill="#0F1B2D">−</text>`;
  return `${A.label(70, 446, 'OUTSIDE', { anchor: 'start', size: 24, fill: '#5B6676' })}${A.label(70, 900, 'INSIDE', { anchor: 'start', size: 24, fill: '#5B6676' })}
    ${lip}${chan(380, NA, 'gna')}${chan(700, KC, 'gk')}${signs}
    ${A.label(380, 600, 'Na⁺ GATE', { size: 20 })}${A.label(700, 600, 'K⁺ GATE', { size: 20 })}
    ${NAH.map(() => ion('na', NA, 'Na⁺')).join('')}${KH.map(() => ion('k', KC, 'K⁺')).join('')}
    <line x1="${GX0}" y1="925" x2="${GX0}" y2="1305" stroke="#0F1B2D" stroke-width="4"/>
    <line x1="${GX0}" y1="${vy(0)}" x2="${GX0 + GW}" y2="${vy(0)}" stroke="#C9CFD8" stroke-width="3"/>
    <line x1="${GX0}" y1="${vy(-55)}" x2="${GX0 + GW}" y2="${vy(-55)}" stroke="#C8102E" stroke-width="4" stroke-dasharray="14 10" id="thr"/>
    <line x1="${GX0}" y1="${vy(-70)}" x2="${GX0 + GW}" y2="${vy(-70)}" stroke="#8A93A3" stroke-width="3" stroke-dasharray="6 8"/>
    ${A.label(GX0 - 14, vy(30) + 9, '+30', { anchor: 'end', size: 26, ls: 0 })}${A.label(GX0 - 14, vy(0) + 9, '0', { anchor: 'end', size: 26, ls: 0 })}
    ${A.label(GX0 - 14, vy(-55) + 4, '−55', { anchor: 'end', size: 26, ls: 0, fill: '#C8102E' })}${A.label(GX0 - 14, vy(-70) + 18, '−70', { anchor: 'end', size: 26, ls: 0 })}
    ${A.label(GX0 + GW, vy(-55) - 14, 'THRESHOLD', { anchor: 'end', size: 22, fill: '#C8102E' })}
    <polyline id="tr" fill="none" stroke="#0F1B2D" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
    <g id="rd"><rect x="770" y="960" width="230" height="76" rx="38" fill="#0F1B2D"/><text id="rdt" x="885" y="1012" text-anchor="middle" font-size="38" fill="#fff">−70 mV</text></g>`;
};
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const via = (a, ch, b, k) => (k < 0.5 ? mix(a, ch, k * 2) : mix(ch, b, k * 2 - 1));
// state: naK = 0..1 (Na moved in), nNa = how many Na ions move, kK = 0..1 (K moved out), x = trace end
const draw = (q, qa, lt, s) => {
  qa('.na').forEach((g, i) => { const k = i < s.nNa ? Math.min(1, Math.max(0, s.naK * 1.6 - i * 0.12)) : 0; const [x, y] = via(NAH[i], [380, 660], NAIN[i], k); const j = k > 0 && k < 1 ? 0 : 4 * Math.sin(lt * 3 + i); g.setAttribute('transform', `translate(${x} ${y + j})`); });
  qa('.k').forEach((g, i) => { const k = Math.min(1, Math.max(0, s.kK * 1.6 - i * 0.12)); const [x, y] = via(KH[i], [700, 660], KOUT[i], k); const j = k > 0 && k < 1 ? 0 : 4 * Math.sin(lt * 3 + i * 2); g.setAttribute('transform', `translate(${x} ${y + j})`); });
  q('#gna').setAttribute('opacity', s.naOpen ? 0 : 1); q('#gk').setAttribute('opacity', s.kOpen ? 0 : 1);
  q('#tr').setAttribute('points', trace(Math.max(0.002, s.x)));
  const mv = Math.round(V(s.x)); q('#rdt').textContent = `${mv > 0 ? '+' : mv < 0 ? '−' : ''}${Math.abs(mv)} mV`;
  q('#rd rect').setAttribute('fill', mv > 0 ? '#C8102E' : '#0F1B2D');
  qa('.sg').forEach((t) => { t.textContent = mv > 0 ? '+' : '−'; t.setAttribute('fill', mv > 0 ? '#C8102E' : '#0F1B2D'); });
};
export default {
  title: 'Action<br>potentials', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Na⁺ in = on. K⁺ out = off.', sub2: 'Rest, threshold, and the flip',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Rest', badge: 'About −70 mV', d: 7,
      caption: 'At rest, the inside of the cell is <r>negative</r>, about −70 mV. Na⁺ waits outside. K⁺ stays inside.',
      art: (A) => base(A),
      anim(u, lt, q, qa, A) { draw(q, qa, lt, { naK: 0, nNa: 0, kK: 0, x: 0.21 * A.seg(u, 0.05, 0.9) }); } },
    { kicker: 'Step 2 · Threshold', badge: 'All or none', d: 7,
      caption: 'A stimulus lets a little Na⁺ in. If the cell reaches <r>threshold</r>, about −55 mV, it fires all the way.',
      art: (A) => base(A) + A.chip(590, 1080, 'all or none', { fill: '#C8102E', id: 'c1' }),
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.6); draw(q, qa, lt, { naK: k * 0.6, nNa: 1, kK: 0, x: 0.21 + 0.11 * k, naOpen: u > 0.1 && u < 0.65 });
        const f = A.seg(u, 0.58, 0.64); q('#thr').setAttribute('stroke-width', 4 + 6 * f * (0.5 + 0.5 * Math.sin(lt * 10))); A.op(q('#c1'), A.seg(u, 0.6, 0.68));
      } },
    { kicker: 'Step 3 · Depolarization', badge: 'Na⁺ in', d: 7,
      caption: 'Na⁺ gates open and <r>Na⁺ rushes in</r>. The inside turns positive, up to about +30 mV.',
      art: (A) => base(A),
      anim(u, lt, q, qa, A) { const k = A.seg(u, 0.1, 0.75); draw(q, qa, lt, { naK: 0.35 + 0.65 * k, nNa: 6, kK: 0, x: 0.32 + 0.08 * k, naOpen: u < 0.85 }); } },
    { kicker: 'Step 4 · Repolarization', badge: 'K⁺ out', d: 7,
      caption: 'Na⁺ gates close and K⁺ gates open. <r>K⁺ flows out</r>, and the inside goes negative again.',
      art: (A) => base(A) + A.chip(700, 1335, 'dips below rest', { fill: '#7A4FB5', id: 'c2', size: 26 }),
      anim(u, lt, q, qa, A) { const k = A.seg(u, 0.1, 0.85); draw(q, qa, lt, { naK: 1, nNa: 6, kK: A.seg(u, 0.1, 0.6), x: 0.40 + 0.40 * k, kOpen: u > 0.08 && u < 0.7 }); A.op(q('#c2'), A.seg(u, 0.45, 0.55)); } },
    { kicker: 'Nursing · Why K⁺ matters', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['High K⁺', 'Over 5.0 mEq/L', 'At rest, closer to threshold. Peaked T waves.'],
        ['Low K⁺', 'Under 3.5 mEq/L', 'At rest, further from threshold. Weakness, flat T waves.'],
        ['Both are dangerous', 'Heart rhythm', 'Either one can cause deadly dysrhythmias.'],
        ['Check K⁺ first', 'Digoxin, furosemide', 'Low K⁺ raises the risk of digoxin toxicity.']],
      trap: 'depolarization is Na⁺ moving in. K⁺ moving out is repolarization.' },
    { kind: 'end', d: 4 },
  ],
};
