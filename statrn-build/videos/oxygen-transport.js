// Oxygen transport: hemoglobin is the delivery truck
const RED = '#C8102E', NAVY = '#0F1B2D', BLU = '#2B6CB0';
const rbc = (cls) => `<g class="${cls}"><ellipse rx="62" ry="34" fill="${RED}" stroke="#7A1020" stroke-width="4"/><ellipse rx="30" ry="12" fill="#A50E26"/>
  ${[[-40, -34], [-13, -40], [13, -40], [40, -34]].map(([x, y]) => `<circle class="o2" cx="${x}" cy="${y - 10}" r="12" fill="#5AA9E6" stroke="${NAVY}" stroke-width="3"/>`).join('')}</g>`;
// oxyhemoglobin curve: Hill equation, n 2.7
const sat = (p, p50 = 26.8) => (p <= 0 ? 0 : Math.pow(p, 2.7) / (Math.pow(p, 2.7) + Math.pow(p50, 2.7)));
const GX = 210, GW = 760, GY = 1250, GH = 640;
const cx = (p) => GX + (p / 100) * GW, cy = (s) => GY - s * GH;
const curve = (p50, pmax = 100) => { const a = []; for (let i = 0; i <= 120; i++) { const p = (i / 120) * pmax; a.push(`${cx(p).toFixed(1)},${cy(sat(p, p50)).toFixed(1)}`); } return a.join(' '); };
const axes = (A) => `<line x1="${GX}" y1="${GY}" x2="${GX + GW}" y2="${GY}" stroke="${NAVY}" stroke-width="5"/><line x1="${GX}" y1="${GY}" x2="${GX}" y2="${GY - GH - 20}" stroke="${NAVY}" stroke-width="5"/>
  ${[0, 20, 40, 60, 80, 100].map((p) => A.label(cx(p), GY + 40, String(p), { size: 24, ls: 0 })).join('')}
  ${[50, 90, 100].map((s) => A.label(GX - 14, cy(s / 100) + 9, s + '%', { size: 24, ls: 0, anchor: 'end' })).join('')}
  ${A.label(GX + GW / 2, GY + 84, 'PaO₂ (mm Hg)', { size: 26, ls: 1 })}${A.label(GX - 14, GY - GH - 40, 'SpO₂', { size: 26, ls: 1, anchor: 'start' })}`;
export default {
  title: 'Oxygen<br>transport', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Hemoglobin is the delivery truck', sub2: 'SpO₂, PaO₂, and the curve',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · The trucks', badge: 'About 98% on Hb', d: 8,
      caption: 'About <r>98% of O₂</r> rides on hemoglobin in red blood cells. Only a little dissolves in the plasma.',
      art: (A) => `<rect x="60" y="580" width="960" height="360" fill="#FBDDE2"/><line x1="60" y1="580" x2="1020" y2="580" stroke="#C8102E" stroke-width="10"/><line x1="60" y1="940" x2="1020" y2="940" stroke="#C8102E" stroke-width="10"/>${A.label(70, 550, 'ARTERY', { anchor: 'start', size: 26, fill: RED })}${Array.from({ length: 5 }, () => rbc('rb')).join('')}
        ${Array.from({ length: 4 }, () => '<circle class="fr" r="10" fill="#5AA9E6" stroke="#0F1B2D" stroke-width="3"/>').join('')}
        ${A.chip(320, 1130, 'on hemoglobin', { fill: RED, id: 'c1', size: 28 })}${A.chip(780, 1130, 'in plasma', { fill: BLU, id: 'c2', size: 28 })}
        <text id="pc" x="320" y="1260" text-anchor="middle" font-size="72" fill="${RED}">0%</text><text id="pc2" x="780" y="1260" text-anchor="middle" font-size="72" fill="${BLU}">0%</text>`,
      anim(u, lt, q, qa, A) {
        qa('.rb').forEach((g, i) => { const x = 60 + ((i * 210 + lt * 120) % 1080) - 60; const y = 760 + (i % 2 ? 70 : -60); g.setAttribute('transform', `translate(${x} ${y})`); A.op(g, Math.min(1, (x - 60) / 70, (1020 - x) / 70)); });
        qa('.fr').forEach((d, i) => { const x = 60 + ((i * 270 + 130 + lt * 120) % 1080) - 60; d.setAttribute('cx', x); d.setAttribute('cy', 760 + (i % 2 ? -10 : 20)); A.op(d, Math.min(1, (x - 60) / 40, (1020 - x) / 40)); });
        const k = A.seg(u, 0.25, 0.7); q('#pc').textContent = Math.round(98 * k) + '%'; q('#pc2').textContent = Math.round(2 * k) + '%';
        A.op(q('#c1'), A.seg(u, 0.15, 0.25)); A.op(q('#c2'), A.seg(u, 0.2, 0.3)); A.op(q('#pc'), A.seg(u, 0.2, 0.3)); A.op(q('#pc2'), A.seg(u, 0.25, 0.35));
      } },
    { kicker: 'Step 2 · Two numbers', badge: 'SpO₂ vs PaO₂', d: 8,
      caption: '<r>SpO₂</r> shows how full the hemoglobin is. <r>PaO₂</r> is the O₂ pressure in arterial blood, from an ABG.',
      art: (A) => `<rect x="80" y="470" width="430" height="560" rx="36" fill="${NAVY}"/>${A.label(295, 545, 'SpO₂', { size: 40, fill: '#fff', ls: 1 })}
        <text id="sp" x="295" y="720" text-anchor="middle" font-size="130" fill="#6BBF59">0</text>${A.label(295, 800, 'PERCENT', { size: 26, fill: '#6BBF59' })}
        <polyline id="pl" fill="none" stroke="#6BBF59" stroke-width="6" stroke-linejoin="round"/>
        <rect x="570" y="470" width="430" height="560" rx="36" fill="#fff" stroke="${NAVY}" stroke-width="7"/>${A.label(785, 545, 'PaO₂', { size: 40, fill: NAVY, ls: 1 })}
        <text id="pa" x="785" y="720" text-anchor="middle" font-size="130" fill="${RED}">0</text>${A.label(785, 800, 'MM HG', { size: 26, fill: RED })}
        ${A.label(785, 930, 'ARTERIAL BLOOD GAS', { size: 24 })}
        ${A.chip(295, 1120, 'normal 95–100%', { fill: '#2E8B57', id: 'c1', size: 28 })}${A.chip(785, 1120, 'normal 80–100', { fill: RED, id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.55); q('#sp').textContent = Math.round(98 * k); q('#pa').textContent = Math.round(92 * A.seg(u, 0.2, 0.65));
        const p = []; for (let i = 0; i <= 60; i++) { const x = 120 + i * 5.8, ph = ((i / 60) * 2 + lt * 1.2) % 1; p.push(`${x},${960 - (ph < 0.25 ? 50 * Math.sin((ph / 0.25) * Math.PI) : 0)}`); } q('#pl').setAttribute('points', p.join(' '));
        A.op(q('#c1'), A.seg(u, 0.55, 0.62)); A.op(q('#c2'), A.seg(u, 0.65, 0.72));
      } },
    { kicker: 'Step 3 · The S curve', badge: 'PaO₂ 60 ≈ SpO₂ 90%', d: 8,
      caption: 'The curve is S-shaped. A PaO₂ of 60 mm Hg still gives about <r>90% SpO₂</r>. Below that, it drops fast.',
      art: (A) => `${axes(A)}<polyline id="cv" fill="none" stroke="${RED}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
        <g id="mk" opacity="0"><line x1="${cx(60)}" y1="${GY}" x2="${cx(60)}" y2="${cy(sat(60))}" stroke="${NAVY}" stroke-width="4" stroke-dasharray="12 8"/><line x1="${GX}" y1="${cy(sat(60))}" x2="${cx(60)}" y2="${cy(sat(60))}" stroke="${NAVY}" stroke-width="4" stroke-dasharray="12 8"/>
        <circle cx="${cx(60)}" cy="${cy(sat(60))}" r="16" fill="${NAVY}"/></g>${A.chip(cx(100), cy(0.62), 'about 90%', { fill: NAVY, id: 'c1', size: 30, anchor: 'end' })}
        ${A.chip(cx(45), cy(0.2), 'steep drop', { fill: RED, id: 'c2', size: 26 })}`,
      anim(u, lt, q, qa, A) {
        const p = []; const e = 100 * A.seg(u, 0.05, 0.5); for (let i = 0; i <= 100; i++) { const pp = (i / 100) * Math.max(0.5, e); p.push(`${cx(pp).toFixed(1)},${cy(sat(pp)).toFixed(1)}`); } q('#cv').setAttribute('points', p.join(' '));
        A.op(q('#mk'), A.seg(u, 0.5, 0.6)); A.op(q('#c1'), A.seg(u, 0.55, 0.65)); A.op(q('#c2'), A.seg(u, 0.68, 0.76));
      } },
    { kicker: 'Step 4 · Right shift', badge: 'Right = release', d: 9,
      caption: 'Acidosis, fever, and high CO₂ shift the curve <r>right</r>. Hemoglobin lets go of O₂ more easily, so tissues get more.',
      art: (A) => `${axes(A)}<polyline points="${curve(26.8)}" fill="none" stroke="#8A93A3" stroke-width="7" stroke-dasharray="14 10"/>
        <polyline id="cv2" fill="none" stroke="${RED}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
        <g id="ar">${A.arrow(cx(30), cy(0.5), cx(48), cy(0.5), { c: RED, w: 10 })}</g>
        ${A.chip(cx(70), cy(0.42), 'acidosis', { fill: RED, id: 'c1', size: 28 })}${A.chip(cx(70), cy(0.30), 'fever', { fill: RED, id: 'c2', size: 28 })}${A.chip(cx(70), cy(0.18), 'high CO₂', { fill: RED, id: 'c3', size: 28 })}
        ${A.label(cx(12), cy(0.94), 'NORMAL', { size: 22, fill: '#5B6676' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.25, 0.65); q('#cv2').setAttribute('points', curve(26.8 + 10 * k)); A.op(q('#ar'), A.seg(u, 0.4, 0.55));
        A.op(q('#c1'), A.seg(u, 0.08, 0.16)); A.op(q('#c2'), A.seg(u, 0.14, 0.22)); A.op(q('#c3'), A.seg(u, 0.2, 0.28));
      } },
    { kicker: 'Key facts · Shifts and traps', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Right shift', 'Release', 'Acidosis, fever, high CO₂. More O₂ to tissues.'],
        ['Left shift', 'Latch on', 'Alkalosis, cold, low CO₂. Hb holds O₂ tighter.'],
        ['Anemia', 'Too few trucks', 'SpO₂ can look normal while O₂ delivery is low.'],
        ['Carbon monoxide', 'Fools the pulse ox', 'SpO₂ can read falsely normal. Get a COHb level.']],
      trap: 'a normal SpO₂ does not rule out poor oxygen delivery in anemia or CO poisoning.' },
    { kind: 'end', d: 4 },
  ],
};
