// Peds DKA (ISPAD 2022): criteria, careful fluids, insulin drip with no bolus, then protect the brain
import * as K from './_kit.js';
const val = (x, y, w, id, text, fill = '#0F1B2D', fs = 40) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="88" rx="44" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${fs}" fill="#fff">${text}</text></g>`;
const check = (x, y, id) => `<g id="${id}" opacity="0"><circle cx="${x}" cy="${y}" r="36" fill="#2E8B57"/><path d="M${x - 16},${y + 1} l11,12 l22,-24" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const clock = (x, y, r, id) => `<g id="${id}"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#0F1B2D" stroke-width="8"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<line x1="${x + Math.sin(a) * r * 0.82}" y1="${y - Math.cos(a) * r * 0.82}" x2="${x + Math.sin(a) * r * 0.92}" y2="${y - Math.cos(a) * r * 0.92}" stroke="#0F1B2D" stroke-width="5"/>`; }).join('')}
  <path id="${id}-arc" fill="#FBDDE2"/><line id="${id}-h" x1="${x}" y1="${y}" x2="${x}" y2="${y - r * 0.75}" stroke="#C8102E" stroke-width="10" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="10" fill="#0F1B2D"/></g>`;
const sweep = (q, id, x, y, r, k) => { const a = k * Math.PI * 2 * 0.999, x2 = x + Math.sin(a) * r * 0.78, y2 = y - Math.cos(a) * r * 0.78; q(`#${id}-arc`).setAttribute('d', k > 0.001 ? `M${x},${y} L${x},${y - r * 0.78} A${r * 0.78},${r * 0.78} 0 ${a > Math.PI ? 1 : 0} 1 ${x2},${y2} Z` : ''); q(`#${id}-h`).setAttribute('transform', `rotate(${k * 360} ${x} ${y})`); };
export default {
  title: 'Peds<br>DKA', titleLines: 2, titleKicker: 'peds in motion', sub: 'Fluids, insulin, potassium, then protect the brain', sub2: 'ISPAD 2022, step by step',
  endTitle: 'Full peds notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Is it DKA?', badge: 'All 3', d: 7,
      caption: 'DKA needs all 3: glucose <r>over 200 mg/dL</r>, pH under 7.3 or HCO₃ under 18, and ketones.',
      art: (A) => `${A.label(360, 470, 'THE CHILD', { size: 26 })}${A.label(800, 470, 'THE CUTOFF', { size: 26 })}
        ${val(360, 560, 440, 'g', 'Glucose 120')}${A.chip(800, 560, 'over 200 mg/dL', { fill: '#5B6676', size: 28 })}${check(985, 560, 'k1')}
        ${val(360, 760, 440, 'p', 'pH 7.40')}${A.chip(800, 735, 'pH under 7.3', { fill: '#5B6676', size: 28 })}${A.label(800, 812, 'OR', { size: 24 })}${check(985, 760, 'k2')}
        ${val(360, 900, 440, 'b', 'HCO₃ 24')}${A.chip(800, 890, 'HCO₃ under 18', { fill: '#5B6676', size: 28 })}
        ${val(360, 1100, 440, 'kt', 'Ketones: none')}${A.chip(800, 1100, 'blood or urine', { fill: '#5B6676', size: 28 })}${check(985, 1100, 'k3')}
        <line x1="140" y1="1210" x2="940" y2="1210" stroke="#0F1B2D" stroke-width="4" stroke-dasharray="12 10"/>
        ${A.chip(540, 1290, '3 of 3 = DKA', { fill: '#C8102E', id: 'c1', size: 34 })}`,
      anim(u, lt, q, qa, A) {
        const k1 = A.seg(u, 0.05, 0.3), k2 = A.seg(u, 0.25, 0.5), k3 = A.seg(u, 0.45, 0.65);
        const g = Math.round(120 + 330 * k1); q('#g-t').textContent = `Glucose ${g}`; q('#g rect').setAttribute('fill', g > 200 ? '#C8102E' : '#0F1B2D');
        const p = 7.40 - 0.22 * k2; q('#p-t').textContent = `pH ${p.toFixed(2)}`; q('#p rect').setAttribute('fill', p < 7.3 ? '#C8102E' : '#0F1B2D');
        const b = Math.round(24 - 12 * k2); q('#b-t').textContent = `HCO₃ ${b}`; q('#b rect').setAttribute('fill', b < 18 ? '#C8102E' : '#0F1B2D');
        q('#kt-t').textContent = k3 > 0.5 ? 'Ketones: high' : 'Ketones: none'; q('#kt rect').setAttribute('fill', k3 > 0.5 ? '#C8102E' : '#0F1B2D');
        A.op(q('#k1'), A.seg(u, 0.28, 0.33)); A.op(q('#k2'), A.seg(u, 0.48, 0.53)); A.op(q('#k3'), A.seg(u, 0.62, 0.67)); A.op(q('#c1'), A.seg(u, 0.72, 0.8));
      } },
    { kicker: 'Step 2 · Fluids, carefully', badge: '10–20 mL/kg', d: 7,
      caption: 'Start with a <r>10–20 mL/kg</r> bolus of 0.9% saline. Then replace the deficit slowly, over 24–48 hours.',
      art: (A) => `${K.ivbag(300, 680, 0.85, '0.9% NS', 'bag2')}${A.person(760, 830, 0.95, 'kid')}
        ${A.chip(300, 430, '10–20 mL/kg', { fill: '#C8102E', id: 'c1' })}
        <rect x="120" y="1150" width="840" height="56" rx="28" fill="#E3E7EC"/>
        <rect id="tb1" x="120" y="1150" width="0" height="56" rx="28" fill="#C8102E"/><rect id="tb2" x="230" y="1150" width="0" height="56" fill="#2B6CB0"/>
        ${A.label(175, 1260, 'BOLUS', { size: 24, fill: '#C8102E' })}${A.label(600, 1260, 'DEFICIT OVER 24–48 H', { size: 24, fill: '#2B6CB0' })}
        <text id="tm" x="960" y="1120" text-anchor="end" font-size="40" fill="#0F1B2D">0 h</text>`,
      anim(u, lt, q, qa, A) {
        K.drips(qa, lt); A.op(q('#c1'), A.seg(u, 0.05, 0.15));
        const b1 = A.seg(u, 0.1, 0.3), b2 = A.seg(u, 0.35, 0.9); q('#tb1').setAttribute('width', 140 * b1); q('#tb2').setAttribute('width', 730 * b2);
        q('#tm').textContent = b2 > 0 ? `${Math.round(1 + 47 * b2)} h` : `${Math.round(60 * b1)} min`;
      } },
    { kicker: 'Step 3 · Insulin drip', badge: 'No bolus', d: 7,
      caption: 'About <r>1 hour after fluids start</r>, run insulin at 0.05–0.1 units/kg/h. No insulin bolus. Check K⁺ first.',
      art: (A) => `${clock(250, 640, 150, 'ck')}${A.label(250, 850, '1 HOUR OF FLUIDS', { size: 24 })}
        <rect x="490" y="470" width="480" height="340" rx="30" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="7"/><rect x="520" y="500" width="420" height="190" rx="16" fill="#0F1B2D"/>
        <text id="rate" x="730" y="600" text-anchor="middle" font-size="60" fill="#6BBF59">0.00</text>${A.label(730, 655, 'units/kg/h', { size: 28, fill: '#6BBF59', ls: 1 })}
        ${[0, 1, 2].map((i) => `<circle cx="${630 + i * 100}" cy="750" r="30" fill="#fff" stroke="#0F1B2D" stroke-width="5"/>`).join('')}
        ${A.label(730, 850, 'REGULAR INSULIN IV', { size: 24 })}
        ${K.syringe(330, 1110, 0, 0.75, 'sy', '#9BD3F0')}${K.noSign(330, 1110, 160, 'no')}${A.label(330, 1320, 'NO BOLUS', { size: 28, fill: '#C8102E' })}
        ${A.chip(770, 1110, 'check K⁺ first', { fill: '#7A4FB5', id: 'c1', size: 34 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.35); sweep(q, 'ck', 250, 640, 150, k);
        const r = 0.1 * A.seg(u, 0.35, 0.5); q('#rate').textContent = r.toFixed(2);
        const n = A.seg(u, 0.5, 0.62); q('#no').setAttribute('transform', `translate(330 1110) scale(${0.6 + 0.4 * n}) translate(-330 -1110)`); A.op(q('#no'), n);
        A.op(q('#c1'), A.seg(u, 0.65, 0.75));
      } },
    { kicker: 'Step 4 · Watch the brain', badge: 'Cerebral edema', d: 7,
      caption: 'Headache, <r>slowing HR, rising BP</r>, or a change in LOC can mean cerebral edema. Report it right away.',
      art: (A) => `<circle cx="540" cy="680" r="250" fill="none" stroke="#0F1B2D" stroke-width="10" stroke-dasharray="4 0"/>
        <g id="bw">${A.brain(540, 690, 0.95, 'br')}</g>
        ${[0, 1, 2].map(() => `<circle class="pr" cx="540" cy="680" r="250" fill="none" stroke="#C8102E" stroke-width="8"/>`).join('')}
        ${val(290, 1080, 360, 'hr', 'HR 110')}${val(790, 1080, 400, 'bp', 'BP 100/60')}
        ${A.chip(170, 470, 'headache', { fill: '#C8102E', id: 'c1' })}${A.chip(540, 1240, 'change in LOC', { fill: '#7A4FB5', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.75); q('#bw').setAttribute('transform', `translate(540 690) scale(${1 + 0.16 * k}) translate(-540 -690)`);
        qa('.pr').forEach((r, i) => { const p = (lt * 0.6 + i / 3) % 1; r.setAttribute('r', 250 - 40 * p); A.op(r, (1 - p) * 0.8 * A.seg(u, 0.3, 0.45)); });
        const hr = Math.round(110 - 50 * k); q('#hr-t').textContent = `HR ${hr}`; q('#hr rect').setAttribute('fill', hr < 80 ? '#C8102E' : '#0F1B2D');
        const s = Math.round(100 + 38 * k), d = Math.round(60 + 24 * k); q('#bp-t').textContent = `BP ${s}/${d}`; q('#bp rect').setAttribute('fill', s > 120 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c1'), A.seg(u, 0.15, 0.25)); A.op(q('#c2'), A.seg(u, 0.6, 0.7));
      } },
    { kicker: 'Nursing · Every hour', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['Hourly glucose and neuro checks', 'Strict I&amp;O', 'Add K⁺ to IV fluids as ordered (hold if K⁺ is high)', 'Add dextrose as glucose nears <span style="white-space:nowrap">250–300 mg/dL</span>', 'Keep mannitol or 3% saline close by'],
      art: (A) => `${clock(540, 1180, 120, 'ck2')}${A.label(540, 1350, 'CHECK EVERY HOUR', { size: 28, fill: '#C8102E' })}`,
      anim(u, lt, q, qa, A) { sweep(q, 'ck2', 540, 1180, 120, (lt / 3) % 1); } },
    { kicker: 'Key numbers · Peds DKA', d: 13, itemStart: 0.7, itemGap: 1.5, trapAt: 7.5,
      cards: [['Glucose over 200 mg/dL', 'Plus pH under 7.3 or HCO₃ under 18', 'And ketones in the blood or urine.'],
        ['10–20 mL/kg', 'First fluid bolus', '0.9% saline. Then replace the deficit over 24–48 h.'],
        ['0.05–0.1 units/kg/h', 'Regular insulin IV', 'Start about 1 hour after fluids. No bolus.'],
        ['Mannitol or 3% saline', 'Cerebral edema', 'Give as ordered. Raise the head of the bed.']],
      trap: 'a headache and a slowing heart rate during treatment mean cerebral edema, not recovery.' },
    { kind: 'end', d: 4 },
  ],
};
