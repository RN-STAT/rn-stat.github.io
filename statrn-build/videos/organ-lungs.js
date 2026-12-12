// How your organs work: the lungs (breathe, branch, swap gases, stay open)
// airway tree: trachea -> bronchi -> bronchioles -> alveoli
const SEGS = [], LEAVES = [], PATHS = [];
(function grow(x, y, ang, len, w, d, trail) {
  const x2 = x + Math.sin(ang) * len, y2 = y + Math.cos(ang) * len; SEGS.push({ x, y, x2, y2, w, d }); const t = [...trail, [x2, y2]];
  if (d === 4) { LEAVES.push([x2, y2, ang]); PATHS.push(t); return; }
  const sp = [0.5, 0.4, 0.34, 0.3][d];
  grow(x2, y2, ang - sp, len * 0.8, w * 0.68, d + 1, t); grow(x2, y2, ang + sp, len * 0.8, w * 0.68, d + 1, t);
})(540, 430, 0, 200, 40, 0, [[540, 430]]);
const along = (pts, k) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); tot += l; }
  let r = k * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i]) { const f = r / L[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } r -= L[i]; } return pts[pts.length - 1]; };
const gas = (cls, t, r, fill, stroke) => `<g class="${cls}" opacity="0"><circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="4"/><text y="${r * 0.32}" text-anchor="middle" font-size="${r * 0.8}" fill="#0F1B2D">${t}</text></g>`;
const breath = (lt) => (1 - Math.cos(lt * Math.PI * 2 / 3.2)) / 2; // 0 = out, 1 = full in; 3.2 s per breath

export default {
  title: 'The<br>lungs', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Oxygen in, carbon dioxide out', sub2: 'Breathe, branch, swap, stay open',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Breathe in', badge: 'Diaphragm', d: 8,
      caption: 'To breathe in, your <r>diaphragm</r> contracts and flattens. Your chest gets bigger, and air rushes in. Breathing out at rest is passive.',
      art: (A) => `<g id="lw">${A.lungs(540, 800, 1.5, 'lu')}</g>
        <path id="dia" d="M180,1170 Q540,1040 900,1170" fill="none" stroke="#C8102E" stroke-width="22" stroke-linecap="round"/>
        ${Array.from({ length: 5 }, () => '<circle class="air" r="13" fill="#5AA9E6" stroke="#2B6CB0" stroke-width="3"/>').join('')}
        ${A.label(540, 1290, 'DIAPHRAGM', { size: 28, fill: '#C8102E' })}
        <g id="in">${A.chip(840, 470, 'breathe in', { fill: '#2B6CB0', size: 30 })}</g><g id="out">${A.chip(840, 470, 'breathe out', { fill: '#5B6676', size: 30 })}</g>
        ${A.arrow(160, 1090, 160, 1230, { c: '#C8102E', w: 10, id: 'dn' })}${A.arrow(920, 1090, 920, 1230, { c: '#C8102E', w: 10, id: 'dn2' })}`,
      anim(u, lt, q, qa, A) {
        const b = breath(lt), inh = Math.sin(lt * Math.PI * 2 / 3.2) > 0;
        q('#lw').setAttribute('transform', `translate(540 640) scale(${1 + 0.09 * b}) translate(-540 -640)`);
        q('#dia').setAttribute('d', `M180,${1170 + 25 * b} Q540,${1040 + 150 * b} 900,${1170 + 25 * b}`);
        qa('.air').forEach((d, i) => { const k = (lt * 0.7 + i / 5) % 1, y = inh ? A.lerp(450, 700, k) : A.lerp(700, 450, k); d.setAttribute('cx', 540); d.setAttribute('cy', y); A.op(d, A.seg(u, 0.05, 0.12) * (k < 0.9 ? 1 : 0)); });
        A.op(q('#in'), inh ? 1 : 0); A.op(q('#out'), inh ? 0 : 1); A.op(q('#dn'), inh ? 1 : 0); A.op(q('#dn2'), inh ? 1 : 0);
      } },
    { kicker: 'Step 2 · Airways', badge: 'A branching tree', d: 8,
      caption: 'Air flows down the <r>trachea</r> into the bronchi, then into smaller and smaller tubes. They end in millions of tiny air sacs: the <r>alveoli</r>.',
      art: (A) => `${SEGS.map((s) => `<line x1="${s.x}" y1="${s.y}" x2="${s.x2}" y2="${s.y2}" stroke="#0F1B2D" stroke-width="${s.w + 10}" stroke-linecap="round"/>`).join('')}
        ${SEGS.map((s) => `<line class="aw d${s.d}" x1="${s.x}" y1="${s.y}" x2="${s.x2}" y2="${s.y2}" stroke="#F4B6C1" stroke-width="${s.w}" stroke-linecap="round"/>`).join('')}
        ${LEAVES.map(([x, y, a]) => [[-0.6, 0], [0, 1], [0.6, 0]].map(([o]) => `<circle class="alv" cx="${x + Math.sin(a + o) * 22}" cy="${y + Math.cos(a + o) * 22}" r="14" fill="#FBDDE2" stroke="#C8102E" stroke-width="4"/>`).join('')).join('')}
        ${Array.from({ length: 12 }, () => '<circle class="air" r="9" fill="#5AA9E6" stroke="#2B6CB0" stroke-width="3" opacity="0"/>').join('')}
        ${A.chip(330, 500, 'trachea', { id: 'c1', size: 28 })}${A.chip(820, 660, 'bronchi', { id: 'c2', size: 28 })}${A.chip(200, 860, 'bronchioles', { id: 'c3', size: 28 })}${A.chip(540, 1290, 'alveoli', { fill: '#C8102E', id: 'c4', size: 30 })}`,
      anim(u, lt, q, qa, A) {
        [0, 1, 2, 3, 4].forEach((d) => { const k = A.seg(u, 0.08 + d * 0.1, 0.18 + d * 0.1); qa('.d' + d).forEach((l) => l.setAttribute('stroke', k > 0.5 ? '#BFD6EE' : '#F4B6C1')); });
        const inf = A.seg(u, 0.55, 0.7); qa('.alv').forEach((c, i) => { c.setAttribute('r', 14 + 6 * inf * (0.7 + 0.3 * Math.sin(lt * 2 + i))); c.setAttribute('fill', inf > 0.5 ? '#D6E6F5' : '#FBDDE2'); });
        qa('.air').forEach((d, i) => { const k = (lt * 0.35 + i / 12) % 1, [x, y] = along(PATHS[(i * 5) % PATHS.length], k); d.setAttribute('cx', x); d.setAttribute('cy', y); A.op(d, A.seg(u, 0.1, 0.2) * (k < 0.92 ? 1 : 0)); });
        A.op(q('#c1'), A.seg(u, 0.08, 0.16)); A.op(q('#c2'), A.seg(u, 0.2, 0.28)); A.op(q('#c3'), A.seg(u, 0.35, 0.43)); A.op(q('#c4'), A.seg(u, 0.58, 0.66));
      } },
    { kicker: 'Step 3 · Gas exchange', badge: 'Alveolus', d: 8,
      caption: 'Each alveolus is wrapped in tiny capillaries. <r>O₂</r> moves across the thin wall into the blood, and <r>CO₂</r> moves out to be breathed away.',
      art: (A) => `<linearGradient id="capg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7A4FB5"/><stop offset="1" stop-color="#C8102E"/></linearGradient>
        <circle cx="370" cy="830" r="270" fill="#EAF4FB" stroke="#0F1B2D" stroke-width="6"/>
        <path id="cap" d="M720,1320 C640,1100 640,560 720,440" fill="none" stroke="url(#capg)" stroke-width="120" stroke-linecap="round" opacity=".85"/>
        ${Array.from({ length: 7 }, () => '<ellipse class="rbc" rx="26" ry="15" fill="#8E0E1E" opacity=".75"/>').join('')}
        ${Array.from({ length: 6 }, () => gas('o2', 'O₂', 30, '#5AA9E6', '#2B6CB0')).join('')}
        ${Array.from({ length: 4 }, () => gas('co2', 'CO₂', 34, '#D5D9E0', '#5B6676')).join('')}
        ${A.label(370, 1150, 'ALVEOLUS (AIR)', { size: 28 })}${A.label(915, 1330, 'CAPILLARY', { size: 26, fill: '#7A4FB5' })}
        ${A.label(880, 470, 'O₂-RICH', { size: 26, fill: '#C8102E', ls: 1 })}${A.label(880, 1250, 'O₂-POOR', { size: 26, fill: '#7A4FB5', ls: 1 })}
        ${A.arrow(900, 1150, 900, 560, { c: '#C8102E', w: 8, id: 'fl' })}`,
      anim(u, lt, q, qa, A) {
        const p = q('#cap'), L = p.getTotalLength();
        qa('.rbc').forEach((r, i) => { const k = (lt * 0.15 + i / 7) % 1, P = p.getPointAtLength(L * k); r.setAttribute('cx', P.x); r.setAttribute('cy', P.y); });
        const on = A.seg(u, 0.1, 0.2), on2 = A.seg(u, 0.35, 0.45);
        qa('.o2').forEach((g, i) => { const k = (lt * 0.4 + i / 6) % 1, y = 600 + i * 85, x = A.lerp(330, 690, k); g.setAttribute('transform', `translate(${x} ${y})`); A.op(g, on * (k < 0.85 ? 1 : 1 - (k - 0.85) / 0.15)); });
        qa('.co2').forEach((g, i) => { const k = (lt * 0.35 + i / 4) % 1, y = 650 + i * 120, x = A.lerp(690, 300, k); g.setAttribute('transform', `translate(${x} ${y})`); A.op(g, on2 * (k < 0.85 ? 1 : 1 - (k - 0.85) / 0.15)); });
      } },
    { kicker: 'Step 4 · Surfactant', badge: 'Keeps alveoli open', d: 7,
      caption: '<r>Surfactant</r> coats the inside of the alveoli. It lowers surface tension, so they don’t collapse when you breathe out.',
      art: (A) => `<line x1="300" y1="470" x2="300" y2="640" stroke="#0F1B2D" stroke-width="30" stroke-linecap="round"/><line x1="780" y1="470" x2="780" y2="640" stroke="#0F1B2D" stroke-width="30" stroke-linecap="round"/>
        <ellipse id="a1" cx="300" cy="830" rx="190" ry="190" fill="#EAF4FB" stroke="#C8102E" stroke-width="7"/>
        <ellipse id="s1" cx="300" cy="830" rx="170" ry="170" fill="none" stroke="#F2C230" stroke-width="12" stroke-dasharray="6 14" stroke-linecap="round"/>
        <ellipse id="a2" cx="780" cy="830" rx="190" ry="190" fill="#EAF4FB" stroke="#C8102E" stroke-width="7"/>
        ${A.label(300, 1100, 'WITH SURFACTANT', { size: 26 })}${A.label(780, 1100, 'WITHOUT', { size: 26 })}
        ${A.chip(300, 1190, 'stays open', { fill: '#2E8B57', id: 'c1' })}${A.chip(780, 1190, 'collapses', { fill: '#C8102E', id: 'c2' })}
        <g id="in">${A.chip(540, 1290, 'breathe in', { fill: '#2B6CB0', size: 28 })}</g><g id="out">${A.chip(540, 1290, 'breathe out', { fill: '#5B6676', size: 28 })}</g>`,
      anim(u, lt, q, qa, A) {
        const b = breath(lt), inh = Math.sin(lt * Math.PI * 2 / 3.2) > 0, top = 640;
        const r1 = 150 + 45 * b; q('#a1').setAttribute('rx', r1); q('#a1').setAttribute('ry', r1); q('#a1').setAttribute('cy', top + r1);
        q('#s1').setAttribute('rx', r1 - 20); q('#s1').setAttribute('ry', r1 - 20); q('#s1').setAttribute('cy', top + r1);
        const rx2 = 60 + 95 * b, ry2 = 20 + 130 * b; q('#a2').setAttribute('rx', rx2); q('#a2').setAttribute('ry', ry2); q('#a2').setAttribute('cy', top + ry2);
        A.op(q('#in'), inh ? 1 : 0); A.op(q('#out'), inh ? 0 : 1); A.op(q('#c1'), A.seg(u, 0.2, 0.3)); A.op(q('#c2'), A.seg(u, 0.35, 0.45));
      } },
    { kicker: 'Nursing · Key numbers', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Respiratory rate', '12–20 /min at rest', 'Also note depth, rhythm, and effort.'],
        ['SpO₂', '95–100% for most adults', 'Some patients with COPD have a lower ordered target, often 88–92%.'],
        ['PaO₂', '80–100 mm Hg', 'Oxygen dissolved in arterial blood, from an ABG.'],
        ['PaCO₂', '35–45 mm Hg', 'High: CO₂ is building up (respiratory acidosis). Low: breathing it off too fast.']],
      trap: 'restlessness, anxiety, or new confusion can be an early sign of hypoxia. Check SpO₂ before you blame anxiety.' },
    { kind: 'end', d: 4 },
  ],
};
