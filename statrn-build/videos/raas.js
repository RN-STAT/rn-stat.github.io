// RAAS: the kidney senses low pressure and fights to raise it
const val = (x, y, w, id, text, fill = '#0F1B2D') => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="38" fill="#fff">${text}</text></g>`;
const dots = (n, cls, r, fill, stroke = 'none') => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const bp = (q, A, m) => { const s = Math.round(A.lerp(118, 84, m)), d = Math.round(A.lerp(76, 52, m)); q('#bp-t').textContent = `BP ${s}/${d}`; q('#bp rect').setAttribute('fill', m > 0.5 ? '#C8102E' : '#0F1B2D'); };
const adrenal = (A, x, y, s, id) => `<g id="${id}">${A.kidney(x, y + 30 * s, s * 0.9, id + 'k')}<path d="M${x - 55 * s},${y - 95 * s} Q${x},${y - 175 * s} ${x + 55 * s},${y - 95 * s} Z" fill="#F2C230" stroke="#0F1B2D" stroke-width="5"/></g>`;

export default {
  title: 'RAAS', titleLines: 1, titleKicker: 'a&p in motion', sub: 'How the kidney raises blood pressure', sub2: 'Renin, angiotensin, aldosterone',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · The trigger', badge: 'Low BP', d: 7,
      caption: 'When BP or blood flow to the kidney drops, the kidney releases <r>renin</r>.',
      art: (A) => `<line x1="60" y1="820" x2="300" y2="820" stroke="#C8102E" stroke-width="26" stroke-linecap="round" id="art"/>
        ${[0, 1, 2].map(() => `<circle class="rg" cx="360" cy="820" r="60" fill="none" stroke="#C8102E" stroke-width="6"/>`).join('')}
        ${A.kidney(360, 820, 1.15, 'kd')}${dots(10, 'rn', 13, '#6BBF59', '#2E8B57')}
        ${val(780, 560, 330, 'bp', 'BP 118/76')}${A.label(780, 650, 'BLOOD PRESSURE', { size: 24 })}
        ${A.chip(360, 1060, 'kidney senses low flow', { fill: '#0F1B2D', id: 'c1', size: 28 })}
        ${A.chip(820, 1000, 'renin', { fill: '#2E8B57', id: 'c2', size: 34 })}`,
      anim(u, lt, q, qa, A) {
        const m = A.seg(u, 0.05, 0.4); bp(q, A, m); q('#art').setAttribute('stroke-width', 26 - 12 * m);
        qa('.rg').forEach((r, i) => { const k = (lt * 0.7 + i / 3) % 1; r.setAttribute('r', 120 + 160 * k); A.op(r, (1 - k) * 0.6 * A.seg(u, 0.3, 0.4)); });
        qa('.rn').forEach((d, i) => { const k = (lt * 0.45 + i / 10) % 1; d.setAttribute('cx', 470 + 480 * k); d.setAttribute('cy', 820 + ((i * 53) % 240 - 120) * k); A.op(d, A.seg(u, 0.45, 0.55) * (1 - k * k)); });
        A.op(q('#c1'), A.seg(u, 0.3, 0.4)); A.op(q('#c2'), A.seg(u, 0.55, 0.65));
      } },
    { kicker: 'Step 2 · The chain', d: 8,
      caption: 'Renin turns angiotensinogen into angiotensin I. <r>ACE</r>, mostly in the lungs, turns it into <r>angiotensin II</r>.',
      art: (A) => `<g id="i1">${A.liver(210, 500, 0.27, 'lv')}${A.label(210, 575, 'LIVER', { size: 22 })}</g>
        <g id="i2">${A.kidney(210, 640, 0.3, 'kd')}${A.label(210, 720, 'KIDNEY', { size: 22 })}</g>
        <g id="i3">${A.lungs(210, 900, 0.36, 'lg')}${A.label(210, 1010, 'LUNGS', { size: 22 })}</g>
        ${A.chip(620, 500, 'angiotensinogen', { fill: '#0F1B2D', id: 'g1', size: 32 })}
        ${A.arrow(620, 535, 620, 715, { id: 'a1', w: 8 })}${A.chip(800, 625, 'renin', { fill: '#2E8B57', id: 'l1', size: 28 })}
        ${A.chip(620, 750, 'angiotensin I', { fill: '#0F1B2D', id: 'g2', size: 32 })}
        ${A.arrow(620, 785, 620, 960, { id: 'a2', w: 8 })}${A.chip(800, 875, 'ACE', { fill: '#7A4FB5', id: 'l2', size: 28 })}
        ${A.chip(620, 1000, 'angiotensin II', { fill: '#C8102E', id: 'g3', size: 40 })}
        <circle id="tok" cx="620" cy="500" r="16" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/>
        ${A.chip(620, 1200, 'the strong one', { fill: '#5B6676', id: 'g4', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        A.op(q('#g1'), A.seg(u, 0.03, 0.1)); A.op(q('#i1'), A.seg(u, 0.03, 0.1));
        A.op(q('#a1'), A.seg(u, 0.18, 0.26)); A.op(q('#l1'), A.seg(u, 0.18, 0.26)); A.op(q('#i2'), A.seg(u, 0.18, 0.26));
        A.op(q('#g2'), A.seg(u, 0.3, 0.38));
        A.op(q('#a2'), A.seg(u, 0.45, 0.53)); A.op(q('#l2'), A.seg(u, 0.45, 0.53)); A.op(q('#i3'), A.seg(u, 0.45, 0.53));
        A.op(q('#g3'), A.seg(u, 0.58, 0.66)); A.op(q('#g4'), A.seg(u, 0.75, 0.83));
        const y = u < 0.3 ? A.lerp(530, 720, A.seg(u, 0.15, 0.3)) : A.lerp(780, 965, A.seg(u, 0.42, 0.58)); q('#tok').setAttribute('cy', y); A.op(q('#tok'), A.seg(u, 0.12, 0.16) * (1 - A.seg(u, 0.58, 0.62)));
        const s = 1 + 0.05 * Math.max(0, Math.sin(lt * 5)) * A.seg(u, 0.66, 0.7); q('#g3').setAttribute('transform', `translate(620 1000) scale(${s}) translate(-620 -1000)`);
      } },
    { kicker: 'Step 3 · Angiotensin II acts', badge: 'Four jobs', d: 8,
      caption: 'Angiotensin II <r>squeezes vessels</r> and triggers aldosterone, ADH, and thirst.',
      art: (A) => `${A.chip(540, 840, 'angiotensin II', { fill: '#C8102E', size: 36 })}
        <g id="e1"><rect id="lum" x="120" y="520" width="260" height="80" fill="#FBDDE2"/><line id="w1" x1="120" x2="380" y1="520" y2="520" stroke="#C8102E" stroke-width="12"/><line id="w2" x1="120" x2="380" y1="600" y2="600" stroke="#C8102E" stroke-width="12"/>
          ${A.chip(250, 670, 'vessels squeeze', { fill: '#0F1B2D', size: 28 })}${A.arrow(420, 805, 330, 710, { w: 7 })}</g>
        <g id="e2">${adrenal(A, 830, 560, 0.42, 'ad')}${A.chip(830, 670, 'aldosterone', { fill: '#B8901A', size: 28 })}${A.arrow(660, 805, 750, 710, { w: 7 })}</g>
        <g id="e3">${A.brain(240, 1050, 0.48, 'br')}${A.chip(250, 1210, 'ADH', { fill: '#7A4FB5', size: 28 })}${A.arrow(420, 875, 330, 970, { w: 7 })}</g>
        <g id="e4">${A.cup(830, 1050, 0.62, 'cw')}${A.chip(830, 1185, 'thirst', { fill: '#2B6CB0', size: 28 })}${A.arrow(660, 875, 750, 970, { w: 7 })}</g>
        ${A.chip(540, 1310, 'BP goes up', { fill: '#C8102E', id: 'up', size: 32 })}`,
      anim(u, lt, q, qa, A) {
        [1, 2, 3, 4].forEach((i) => A.op(q('#e' + i), A.seg(u, 0.05 + 0.13 * (i - 1), 0.13 + 0.13 * (i - 1))));
        const k = A.seg(u, 0.1, 0.35), h = 40 - 20 * k; q('#lum').setAttribute('y', 560 - h); q('#lum').setAttribute('height', 2 * h); q('#w1').setAttribute('y1', 560 - h); q('#w1').setAttribute('y2', 560 - h); q('#w2').setAttribute('y1', 560 + h); q('#w2').setAttribute('y2', 560 + h);
        A.setFill(q, 'cw', 0.75 - 0.55 * A.seg(u, 0.5, 0.85)); A.op(q('#up'), A.seg(u, 0.7, 0.8));
      } },
    { kicker: 'Step 4 · BP back up', badge: 'Salt and water', d: 7,
      caption: 'Aldosterone makes the kidneys keep <r>Na⁺ and water</r> and get rid of K⁺. Volume and BP go up.',
      art: (A) => `${A.vessel(60, 440, 960, 120, 'BLOODSTREAM', 'vs')}
        <line x1="540" y1="970" x2="540" y2="1150" stroke="#E0B800" stroke-width="14" stroke-linecap="round"/>
        ${A.kidney(540, 820, 1.0, 'kd')}${A.cup(540, 1230, 0.6, 'cp')}
        ${dots(6, 'na', 12, '#fff', '#B8901A')}${dots(6, 'wa', 12, '#5AA9E6', '#2B6CB0')}${dots(5, 'kk', 12, '#7A4FB5', '#4B2C7A')}
        ${A.chip(830, 700, 'Na⁺ + water kept', { fill: '#2B6CB0', id: 'c1', size: 28 })}
        ${A.chip(820, 1120, 'K⁺ lost in urine', { fill: '#7A4FB5', id: 'c2', size: 28 })}
        ${val(230, 1000, 300, 'bp', 'BP 84/52', '#C8102E')}`,
      anim(u, lt, q, qa, A) {
        const on = A.seg(u, 0.05, 0.15);
        qa('.na').forEach((d, i) => { const k = (lt * 0.45 + i / 6) % 1; d.setAttribute('cx', 470 + i * 14); d.setAttribute('cy', A.lerp(740, 500, k)); A.op(d, on * (1 - k * k)); });
        qa('.wa').forEach((d, i) => { const k = (lt * 0.45 + i / 6 + 0.08) % 1; d.setAttribute('cx', 540 + i * 14); d.setAttribute('cy', A.lerp(740, 500, k)); A.op(d, on * (1 - k * k)); });
        qa('.kk').forEach((d, i) => { const k = (lt * 0.4 + i / 5) % 1; d.setAttribute('cx', 540); d.setAttribute('cy', A.lerp(960, 1190, k)); A.op(d, A.seg(u, 0.2, 0.3) * (1 - k * k)); });
        A.setFill(q, 'cp', 0.35); A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.25, 0.35));
        const m = 1 - A.seg(u, 0.3, 0.75); bp(q, A, m); q('#bp rect').setAttribute('fill', m > 0.3 ? '#C8102E' : '#2E8B57');
        q('#vs rect').setAttribute('height', 120 + 20 * (1 - m)); q('#vs rect').setAttribute('y', 440 - 10 * (1 - m));
      } },
    { kicker: 'Pharm · Tie-in', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['ACE inhibitors', 'The “-prils” (lisinopril)', 'Block ACE, so less angiotensin II. Watch for a dry cough and angioedema.'],
        ['ARBs', 'The “-sartans” (losartan)', 'Block angiotensin II at its receptor. Less cough than ACE inhibitors.'],
        ['Hyperkalemia', 'K⁺ above 5.0 mEq/L', 'Both drugs lower aldosterone, so the kidneys keep K⁺. Check K⁺ and avoid salt substitutes.'],
        ['Pregnancy', 'Avoid both', 'ACE inhibitors and ARBs can harm the fetus.']],
      trap: 'swelling of the lips, tongue, or face on a “-pril” is angioedema. Stop the drug and protect the airway.' },
    { kind: 'end', d: 4 },
  ],
};
