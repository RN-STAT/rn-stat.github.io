// Acid-base: pH, CO2 (lungs, fast), HCO3 (kidneys, slow), compensation
const RED = '#C8102E', NAVY = '#0F1B2D', BLU = '#2B6CB0', GOLD = '#F2C230';
const PX0 = 120, PW = 840; // pH 7.0..7.8 scale
const px = (ph) => PX0 + ((ph - 7.0) / 0.8) * PW;
const bubble = (cls, t, c) => `<g class="${cls}"><circle r="${t.length > 3 ? 46 : 34}" fill="${c}" stroke="${NAVY}" stroke-width="3"/><text y="8" text-anchor="middle" font-size="${t.length > 3 ? 22 : 24}" fill="#fff">${t}</text></g>`;
const val = (x, y, w, id, text, fill = NAVY) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="38" fill="#fff">${text}</text></g>`;
export default {
  title: 'Acid–base<br>balance', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Lungs act fast. Kidneys act slowly.', sub2: 'pH, CO₂, HCO₃⁻, and compensation',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · pH', badge: 'Normal 7.35 to 7.45', d: 7,
      caption: 'Normal blood pH is <r>7.35 to 7.45</r>. Below 7.35 is acidosis. Above 7.45 is alkalosis.',
      art: (A) => `<defs><linearGradient id="abg1" x1="0" x2="1"><stop offset="0" stop-color="${RED}"/><stop offset=".5" stop-color="#F4EFE2"/><stop offset="1" stop-color="${BLU}"/></linearGradient></defs>
        <rect x="${PX0}" y="820" width="${PW}" height="90" rx="45" fill="url(#abg1)" stroke="${NAVY}" stroke-width="5"/>
        <rect x="${px(7.35)}" y="800" width="${px(7.45) - px(7.35)}" height="130" rx="14" fill="none" stroke="#2E8B57" stroke-width="8"/>
        ${A.label(px(7.35), 980, '7.35', { size: 32, ls: 0 })}${A.label(px(7.45), 980, '7.45', { size: 32, ls: 0 })}
        ${A.label(px(7.1), 1060, 'ACIDOSIS', { size: 34, fill: RED })}${A.label(px(7.7), 1060, 'ALKALOSIS', { size: 34, fill: BLU })}${A.label(px(7.4), 1060, 'NORMAL', { size: 28, fill: '#2E8B57' })}
        <g id="nd"><path d="M0,0 L-26,-46 L26,-46Z" fill="${NAVY}"/><line x1="0" y1="-46" x2="0" y2="-130" stroke="${NAVY}" stroke-width="8"/></g>
        ${val(540, 560, 300, 'ph', 'pH 7.40')}`,
      anim(u, lt, q, qa, A) {
        const ph = u < 0.33 ? 7.40 : u < 0.66 ? A.lerp(7.40, 7.22, A.seg(u, 0.33, 0.45)) : A.lerp(7.22, 7.58, A.seg(u, 0.66, 0.8));
        q('#nd').setAttribute('transform', `translate(${px(ph)} 815)`); q('#ph-t').textContent = 'pH ' + ph.toFixed(2);
        q('#ph rect').setAttribute('fill', ph < 7.35 ? RED : ph > 7.45 ? BLU : '#2E8B57');
      } },
    { kicker: 'Step 2 · CO₂ = acid', badge: 'Lungs · fast', d: 8,
      caption: 'CO₂ acts as an <r>acid</r>. The lungs control it, and they adjust fast, within minutes.',
      art: (A) => `${A.lungs(540, 820, 1.1, 'lu')}${Array.from({ length: 6 }, () => bubble('cb', 'CO₂', '#5B6676')).join('')}
        ${A.chip(200, 1240, 'normal 35–45 mm Hg', { fill: NAVY, id: 'c1', size: 28, anchor: 'start' })}${val(800, 1240, 300, 'rr', 'RR 16')}`,
      anim(u, lt, q, qa, A) {
        const fast = A.seg(u, 0.35, 0.55), rate = 1.2 + 2.2 * fast, b = 1 + 0.07 * Math.sin(lt * rate * 2);
        q('#lu').setAttribute('transform', `translate(540 820) scale(${1.1 * b})`);
        qa('.cb').forEach((g, i) => { const k = (lt * (0.25 + 0.45 * fast) + i / 6) % 1; const x = 540 + (i % 2 ? 1 : -1) * (40 + 30 * (i % 3)), y = 760 - 330 * k; g.setAttribute('transform', `translate(${x} ${y})`); A.op(g, Math.min(1, (1 - k) * 2) * A.seg(u, 0.05, 0.15)); });
        q('#rr-t').textContent = 'RR ' + Math.round(16 + 12 * fast); A.op(q('#c1'), A.seg(u, 0.15, 0.25));
      } },
    { kicker: 'Step 3 · HCO₃⁻ = base', badge: 'Kidneys · slow', d: 8,
      caption: 'Bicarbonate (HCO₃⁻) is a <r>base</r>. The kidneys control it, but slowly, over hours to days.',
      art: (A) => `${A.kidney(400, 820, 1.4, 'kd')}${Array.from({ length: 5 }, () => bubble('hb', 'HCO₃⁻', BLU)).join('')}
        <g transform="translate(800 820)"><rect x="-150" y="-150" width="300" height="300" rx="28" fill="#fff" stroke="${NAVY}" stroke-width="7"/><rect x="-150" y="-150" width="300" height="70" rx="28" fill="${RED}"/>
        <text id="dy" y="70" text-anchor="middle" font-size="110" fill="${NAVY}">1</text>${A.label(0, -102, 'DAY', { size: 30, fill: '#fff' })}</g>
        ${A.chip(200, 1240, 'normal 22–26 mEq/L', { fill: BLU, id: 'c1', size: 28, anchor: 'start' })}`,
      anim(u, lt, q, qa, A) {
        qa('.hb').forEach((g, i) => { const k = (lt * 0.12 + i / 5) % 1; const a = i * 1.3 + k * 2; g.setAttribute('transform', `translate(${400 + Math.cos(a) * (60 + 140 * k)} ${820 + Math.sin(a) * 160 * k})`); A.op(g, Math.min(1, (1 - k) * 3) * A.seg(u, 0.05, 0.15)); });
        q('#dy').textContent = 1 + Math.floor(2.99 * A.seg(u, 0.2, 0.85)); A.op(q('#c1'), A.seg(u, 0.15, 0.25));
      } },
    { kicker: 'Step 4 · Compensation', badge: 'The other system helps', d: 8,
      caption: 'If one system causes the problem, the other <r>compensates</r>. In DKA, fast, deep breathing blows off CO₂.',
      art: (A) => `<path d="M480,1170 L600,1170 L540,1060Z" fill="${NAVY}"/>
        <g id="bm"><rect x="160" y="1030" width="760" height="24" rx="12" fill="${NAVY}"/>
          <g transform="translate(270 1030)"><rect x="-100" y="-90" width="200" height="90" rx="20" fill="${RED}"/><text y="-32" text-anchor="middle" font-size="34" fill="#fff">ACID</text></g>
          <g transform="translate(810 1030)"><rect x="-100" y="-90" width="200" height="90" rx="20" fill="${BLU}"/><text y="-32" text-anchor="middle" font-size="34" fill="#fff">BASE</text></g></g>
        ${A.chip(300, 470, 'DKA: low HCO₃⁻', { fill: RED, id: 'c1', size: 30 })}${A.chip(780, 470, 'Kussmaul breathing', { fill: NAVY, id: 'c2', size: 30 })}
        ${A.lungs(780, 720, 0.55, 'lu2')}${Array.from({ length: 4 }, () => bubble('cb2', 'CO₂', '#5B6676')).join('')}
        ${val(300, 720, 300, 'ph2', 'pH 7.40')}`,
      anim(u, lt, q, qa, A) {
        const tilt = 12 * A.seg(u, 0.05, 0.3) * (1 - 0.6 * A.seg(u, 0.5, 0.9));
        q('#bm').setAttribute('transform', `rotate(${-tilt} 540 1042)`);
        const comp = A.seg(u, 0.4, 0.5); A.op(q('#c1'), A.seg(u, 0.05, 0.15)); A.op(q('#c2'), comp);
        const b = 1 + 0.1 * comp * Math.sin(lt * 9); q('#lu2').setAttribute('transform', `translate(780 720) scale(${0.55 * b})`);
        qa('.cb2').forEach((g, i) => { const k = (lt * 0.6 + i / 4) % 1; g.setAttribute('transform', `translate(${780 + (i % 2 ? 50 : -50)} ${650 - 110 * k})`); A.op(g, comp * (1 - k)); });
        const ph = 7.40 - 0.18 * A.seg(u, 0.05, 0.3) + 0.1 * A.seg(u, 0.5, 0.9); q('#ph2-t').textContent = 'pH ' + ph.toFixed(2); q('#ph2 rect').setAttribute('fill', ph < 7.35 ? RED : '#2E8B57');
      } },
    { kicker: 'Key numbers · Read the ABG', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['pH', '7.35 to 7.45', 'Under 7.35 is acidosis. Over 7.45 is alkalosis.'],
        ['PaCO₂', '35 to 45 mm Hg', 'Acid, lungs. Respiratory: pH and CO₂ move opposite.'],
        ['HCO₃⁻', '22 to 26 mEq/L', 'Base, kidneys. Metabolic: pH and HCO₃⁻ move together.'],
        ['ROME', 'Memory hook', 'Respiratory Opposite, Metabolic Equal.']],
      trap: 'slow breathing from opioids keeps CO₂ in. That is respiratory acidosis.' },
    { kind: 'end', d: 4 },
  ],
};
