// ABGs step by step: pH, PaCO2, HCO3, ROME, then compensation, plus one worked example
const val = (x, y, w, id, text, fill = '#0F1B2D', fs = 40) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="88" rx="44" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${fs}" fill="#fff">${text}</text></g>`;
const co2 = (cls) => `<g class="${cls}"><circle r="34" fill="#E8F0FA" stroke="#5B6676" stroke-width="4"/><text y="10" text-anchor="middle" font-size="26" fill="#0F1B2D">CO₂</text></g>`;
const bic = (cls) => `<g class="${cls}"><circle r="30" fill="#2E8B57"/><text y="9" text-anchor="middle" font-size="20" fill="#fff">HCO₃</text></g>`;
// pH scale 7.10 to 7.70 across x 140..940
const PX = (ph) => 140 + 800 * (ph - 7.1) / 0.6;
const vArrow = (x, up, id, c) => `<g id="${id}"><line x1="${x}" y1="${up ? 1000 : 760}" x2="${x}" y2="${up ? 790 : 970}" stroke="${c}" stroke-width="22" stroke-linecap="round"/><path d="M${x},${up ? 740 : 1020} l-44,${up ? 64 : -64} h88z" fill="${c}"/></g>`;
export default {
  title: 'Reading<br>ABGs', titleLines: 2, titleKicker: 'patho in motion', sub: 'ROME: Respiratory Opposite, Metabolic Equal', sub2: 'pH, CO₂, bicarb, then compensation',
  endTitle: 'Full patho notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Look at the pH', badge: '7.35 to 7.45', d: 7,
      caption: 'Start with the pH. <r>Under 7.35 is acidosis.</r> Over 7.45 is alkalosis.',
      art: (A) => `<rect x="140" y="700" width="${PX(7.35) - 140}" height="90" rx="20" fill="#C8102E"/><rect x="${PX(7.35)}" y="700" width="${PX(7.45) - PX(7.35)}" height="90" fill="#2E8B57"/><rect x="${PX(7.45)}" y="700" width="${940 - PX(7.45)}" height="90" rx="20" fill="#2B6CB0"/>
        ${A.label((140 + PX(7.35)) / 2, 630, 'ACIDOSIS', { size: 28, fill: '#C8102E' })}${A.label((PX(7.35) + PX(7.45)) / 2, 630, 'NORMAL', { size: 24, fill: '#2E8B57' })}${A.label((PX(7.45) + 940) / 2, 630, 'ALKALOSIS', { size: 28, fill: '#2B6CB0' })}
        ${A.label(PX(7.35), 685, '7.35', { size: 26, ls: 1 })}${A.label(PX(7.45), 685, '7.45', { size: 26, ls: 1 })}
        <path id="ptr" d="M0,0 l-30,50 h60z" fill="#0F1B2D"/>
        ${val(540, 1010, 360, 'ph', 'pH 7.40', '#0F1B2D', 48)}
        ${A.chip(540, 1170, 'acidosis', { fill: '#C8102E', id: 'c1', size: 36 })}`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.08, 0.3), b = A.seg(u, 0.38, 0.62); const ph = 7.40 + 0.12 * a - 0.27 * b;
        q('#ptr').setAttribute('transform', `translate(${PX(ph)} 800)`); q('#ph-t').textContent = `pH ${ph.toFixed(2)}`;
        q('#ph rect').setAttribute('fill', ph < 7.35 ? '#C8102E' : ph > 7.45 ? '#2B6CB0' : '#0F1B2D'); A.op(q('#c1'), A.seg(u, 0.62, 0.7));
      } },
    { kicker: 'Step 2 · Lungs vs kidneys', badge: 'CO₂ = acid, HCO₃ = base', d: 8,
      caption: 'PaCO₂ (35–45) is the <r>lungs</r>: CO₂ is an acid. HCO₃ (22–26) is the <r>kidneys</r>: bicarb is a base.',
      art: (A) => `${A.lungs(280, 690, 0.72, 'lu')}${A.kidney(800, 680, 0.82, 'kd')}
        ${A.label(280, 480, 'RESPIRATORY', { size: 26, fill: '#2B6CB0' })}${A.label(800, 480, 'METABOLIC', { size: 26, fill: '#2E8B57' })}
        ${Array.from({ length: 6 }, () => co2('cb')).join('')}${Array.from({ length: 6 }, () => bic('hb')).join('')}
        ${val(280, 1000, 380, 'pc', 'PaCO₂ 40')}${A.label(280, 1080, 'NORMAL 35–45', { size: 24 })}
        ${val(800, 1000, 380, 'hc', 'HCO₃ 24')}${A.label(800, 1080, 'NORMAL 22–26', { size: 24 })}
        ${A.chip(280, 1200, 'high CO₂ = acidosis', { fill: '#C8102E', id: 'c1', size: 28 })}${A.chip(800, 1200, 'low HCO₃ = acidosis', { fill: '#C8102E', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.45), m = A.seg(u, 0.4, 0.65);
        q('#lu').setAttribute('transform', `translate(280 690) scale(${0.72 * (1 + 0.04 * Math.sin(lt * 3))})`);
        qa('.cb').forEach((c, i) => { const a = i / 6 * Math.PI * 2 + lt * 0.5; c.setAttribute('transform', `translate(${280 + Math.cos(a) * 150} ${700 + Math.sin(a) * 150})`); A.op(c, i < 6 * k ? 1 : 0); });
        qa('.hb').forEach((c, i) => { const a = i / 6 * Math.PI * 2 + lt * 0.5; c.setAttribute('transform', `translate(${800 + Math.cos(a) * 150} ${680 + Math.sin(a) * 150})`); A.op(c, i < 6 * (1 - 0.67 * m) ? 1 : 0); });
        const pc = Math.round(40 + 16 * k), hc = Math.round(24 - 8 * m);
        q('#pc-t').textContent = `PaCO₂ ${pc}`; q('#pc rect').setAttribute('fill', pc > 45 ? '#C8102E' : '#0F1B2D'); q('#hc-t').textContent = `HCO₃ ${hc}`; q('#hc rect').setAttribute('fill', hc < 22 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c1'), A.seg(u, 0.4, 0.48)); A.op(q('#c2'), A.seg(u, 0.62, 0.69));
      } },
    { kicker: 'Step 3 · Match it (ROME)', badge: 'Find the cause', d: 8,
      caption: 'The value that matches the pH is the cause. <r>Respiratory: Opposite. Metabolic: Equal.</r>',
      art: (A) => `<rect x="70" y="440" width="450" height="820" rx="30" fill="#E8F0FA"/><rect x="560" y="440" width="450" height="820" rx="30" fill="#E6F3EA"/>
        ${A.label(295, 510, 'RESPIRATORY', { size: 28, fill: '#2B6CB0' })}${A.label(785, 510, 'METABOLIC', { size: 28, fill: '#2E8B57' })}
        ${A.label(195, 640, 'pH', { size: 40, ls: 0 })}${A.label(395, 640, 'PaCO₂', { size: 40, ls: 0 })}${A.label(685, 640, 'pH', { size: 40, ls: 0 })}${A.label(885, 640, 'HCO₃', { size: 40, ls: 0 })}
        ${vArrow(195, false, 'a1', '#C8102E')}${vArrow(395, true, 'a2', '#2B6CB0')}${vArrow(685, false, 'a3', '#C8102E')}${vArrow(885, false, 'a4', '#2E8B57')}
        ${A.chip(295, 1150, 'OPPOSITE', { fill: '#2B6CB0', id: 'c1', size: 38 })}${A.chip(785, 1150, 'EQUAL', { fill: '#2E8B57', id: 'c2', size: 38 })}`,
      anim(u, lt, q, qa, A) {
        [['#a1', 0.06], ['#a2', 0.18], ['#a3', 0.36], ['#a4', 0.48]].forEach(([id, a]) => { const k = A.seg(u, a, a + 0.12); A.op(q(id), k); });
        A.op(q('#c1'), A.seg(u, 0.28, 0.35)); A.op(q('#c2'), A.seg(u, 0.58, 0.65));
      } },
    { kicker: 'Step 4 · Compensation', badge: 'The other value', d: 8,
      caption: 'If the other value moves the <r>opposite way</r>, the body is compensating. A normal pH with both values off is fully compensated.',
      art: (A) => `${A.lungs(540, 660, 0.78, 'lu2')}${Array.from({ length: 8 }, () => co2('ob')).join('')}
        ${A.chip(540, 920, 'lungs blow off CO₂', { fill: '#2B6CB0', id: 'c1' })}
        ${val(200, 1080, 290, 'p2', 'pH 7.22', '#C8102E', 36)}${val(540, 1080, 330, 'c2v', 'PaCO₂ 40', '#0F1B2D', 36)}${val(880, 1080, 290, 'h2', 'HCO₃ 16', '#C8102E', 36)}
        ${A.label(880, 1170, 'THE CAUSE', { size: 24, fill: '#C8102E' })}${A.label(540, 1170, 'COMPENSATING', { size: 24, fill: '#2B6CB0', id: 'l2' })}
        ${A.chip(540, 1280, 'partly compensated', { fill: '#0F1B2D', id: 'c2', size: 32 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.15, 0.7); q('#lu2').setAttribute('transform', `translate(540 660) scale(${0.78 * (1 + 0.1 * k * Math.sin(lt * 8))})`);
        qa('.ob').forEach((c, i) => { const p = (lt * 0.7 + i / 8) % 1; c.setAttribute('transform', `translate(${540 + (i % 2 ? 1 : -1) * (180 + p * 200)} ${640 - p * 180})`); A.op(c, (1 - p) * A.seg(u, 0.12, 0.22)); });
        const pc = Math.round(40 - 8 * k), ph = 7.22 + 0.10 * k; q('#c2v-t').textContent = `PaCO₂ ${pc}`; q('#c2v rect').setAttribute('fill', pc < 35 ? '#2B6CB0' : '#0F1B2D');
        q('#p2-t').textContent = `pH ${ph.toFixed(2)}`; A.op(q('#l2'), A.seg(u, 0.45, 0.55)); A.op(q('#c1'), A.seg(u, 0.12, 0.2)); A.op(q('#c2'), A.seg(u, 0.6, 0.68));
      } },
    { kicker: 'Worked example', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['pH 7.30', 'Under 7.35', 'Acidosis.'],
        ['PaCO₂ 38', 'Normal (35–45)', 'The lungs are not the cause.'],
        ['HCO₃ 18', 'Low (under 22)', 'Low bicarb matches the low pH: metabolic.'],
        ['Metabolic acidosis', 'The answer', 'Uncompensated: the CO₂ has not moved yet.']],
      trap: 'Kussmaul breathing in DKA is the lungs compensating for metabolic acidosis, not a lung problem.' },
    { kind: 'end', d: 4 },
  ],
};
