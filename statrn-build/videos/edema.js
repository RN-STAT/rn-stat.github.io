// Edema: Starling forces (push out, pull in) and the 4 ways fluid ends up in the tissue
// Capillary across the middle, tissue below, lymph vessel on the right
const CY = 640, HW = 90; // capillary center and half-height
const base = (A, { leaky = false, lymph = true } = {}) => `
  <rect x="60" y="${CY + HW + 20}" width="960" height="${1290 - CY - HW - 20}" rx="30" fill="#FFF4E0"/>${A.label(90, 1270, 'TISSUE', { size: 26, anchor: 'start', fill: '#B8901A' })}
  <ellipse id="sw" cx="${lymph ? 470 : 540}" cy="1040" rx="0" ry="0" fill="#5AA9E6" opacity=".35"/>
  <rect x="60" y="${CY - HW}" width="960" height="${2 * HW}" fill="#FBDDE2"/>
  <line x1="60" y1="${CY - HW}" x2="1020" y2="${CY - HW}" stroke="#C8102E" stroke-width="12"/>
  <line id="wall" x1="60" y1="${CY + HW}" x2="1020" y2="${CY + HW}" stroke="#C8102E" stroke-width="12" ${leaky ? 'stroke-dasharray="1000 0"' : ''}/>
  ${A.label(80, CY - HW - 24, 'CAPILLARY', { size: 26, anchor: 'start', fill: '#C8102E' })}
  ${Array.from({ length: 8 }, () => `<g class="alb"><circle r="26" fill="#F2C230" stroke="#B8901A" stroke-width="4"/><text y="8" text-anchor="middle" font-size="18" fill="#0F1B2D">Alb</text></g>`).join('')}
  ${Array.from({ length: 12 }, () => `<circle class="wd" r="14" fill="#5AA9E6"/>`).join('')}
  ${lymph ? `<rect x="870" y="${CY + HW + 70}" width="70" height="440" rx="35" fill="#DFF1E4" stroke="#2E8B57" stroke-width="6"/>${A.label(905, CY + HW + 545, 'LYMPH', { size: 24, fill: '#2E8B57' })}` : ''}
  <g id="push">${A.arrow(250, CY - 10, 250, CY + HW + 120, { c: '#C8102E', w: 14 })}</g>
  <g id="pull">${A.arrow(560, CY + HW + 120, 560, CY - 10, { c: '#2B6CB0', w: 14 })}</g>`;
// albumin drift inside the capillary; n = how many are shown
const alb = (qa, lt, n) => qa('.alb').forEach((g, i) => { const x = 100 + ((i * 120 + lt * 70) % 860); g.setAttribute('transform', `translate(${x} ${CY + ((i * 37) % 90 - 45)})`); g.setAttribute('opacity', i < n ? 1 : 0); });
// water drops: share out = fraction that leaves; back = fraction of those that return
const water = (qa, lt, out, back, A, x0 = 140, span = 680) => qa('.wd').forEach((d, i) => {
  const p = (lt * 0.35 + i / 12) % 1, x = x0 + (i / 12) * span, leaves = i / 12 < out, returns = (i * 7 % 12) / 12 < back;
  let y; if (!leaves) y = CY + ((i * 29) % 120 - 60); else if (returns) y = CY + HW + 160 * Math.sin(p * Math.PI) - 20; else y = Math.min(CY + HW + 20 + p * 600, 1180 - (i % 4) * 40);
  d.setAttribute('cx', x); d.setAttribute('cy', y);
});
const scaleArrow = (q, id, x, y, k) => q(id).setAttribute('transform', `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`);
const swell = (q, k, cx = 470) => { q('#sw').setAttribute('rx', 330 * k); q('#sw').setAttribute('ry', 150 * k); q('#sw').setAttribute('cx', cx); };
export default {
  title: 'Edema', titleLines: 1, titleKicker: 'patho in motion', sub: 'Push, pull, leak, block', sub2: 'Starling forces and third spacing',
  endTitle: 'Full patho notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Push vs pull', badge: 'Starling forces', d: 7,
      caption: 'Capillary pressure <r>pushes</r> fluid out. Albumin in the blood <r>pulls</r> it back in.',
      art: (A) => base(A, { lymph: false }) + `${A.chip(250, 1150, 'push: pressure', { fill: '#C8102E', id: 'c1' })}${A.chip(700, 1150, 'pull: albumin', { fill: '#2B6CB0', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        alb(qa, lt, 8); water(qa, lt, 0.6, 1, A);
        A.op(q('#push'), A.seg(u, 0.1, 0.2)); A.op(q('#pull'), A.seg(u, 0.35, 0.45)); A.op(q('#c1'), A.seg(u, 0.15, 0.25)); A.op(q('#c2'), A.seg(u, 0.4, 0.5)); swell(q, 0);
      } },
    { kicker: 'Problem 1 · Too much push', badge: 'High pressure', d: 7,
      caption: 'Too much push: <r>heart failure</r> or fluid overload raises the pressure in the capillaries.',
      art: (A) => base(A) + `${A.chip(250, 450, 'heart failure', { fill: '#C8102E', id: 'c1' })}${A.chip(720, 450, 'fluid overload', { fill: '#C8102E', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.5); alb(qa, lt, 8); water(qa, lt, 0.5 + 0.5 * k, 1 - 0.8 * k, A);
        scaleArrow(q, '#push', 250, CY - 10, 1 + 0.5 * k); swell(q, A.seg(u, 0.3, 0.85)); A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.25, 0.35));
      } },
    { kicker: 'Problem 2 · Too little pull', badge: 'Low albumin', d: 7,
      caption: 'Too little pull: <r>low albumin</r> from liver disease, nephrotic syndrome, or malnutrition.',
      art: (A) => base(A) + `${A.chip(540, 450, 'liver · kidneys · nutrition', { fill: '#2B6CB0', id: 'c1' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.5); alb(qa, lt, Math.round(8 - 6 * k)); water(qa, lt, 0.6, 1 - 0.8 * k, A);
        scaleArrow(q, '#pull', 560, CY + HW + 120, 1 - 0.55 * k); swell(q, A.seg(u, 0.3, 0.85)); A.op(q('#c1'), A.seg(u, 0.15, 0.25));
      } },
    { kicker: 'Problem 3 + 4 · Leak, block', badge: 'Leaky or blocked', d: 7,
      caption: 'Leaky capillaries (<r>inflammation, burns, sepsis</r>) let fluid escape. Blocked lymph can’t drain it away.',
      art: (A) => base(A, { leaky: true }) + `<g id="blk"><circle cx="905" cy="1000" r="70" fill="#fff" stroke="#C8102E" stroke-width="10"/><path d="M865,960 L945,1040 M945,960 L865,1040" stroke="#C8102E" stroke-width="14" stroke-linecap="round"/></g>
        ${A.chip(330, 450, 'leaky walls', { fill: '#C8102E', id: 'c1' })}${A.chip(780, 450, 'blocked lymph', { fill: '#2E8B57', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.4); q('#wall').setAttribute('stroke-dasharray', `${A.lerp(1000, 70, k)} ${A.lerp(0, 40, k)}`); alb(qa, lt, 8);
        water(qa, lt, 0.4 + 0.6 * k, 1 - 0.9 * k, A); swell(q, A.seg(u, 0.3, 0.85)); A.op(q('#pull'), 0.35);
        const b = A.seg(u, 0.5, 0.6); A.op(q('#blk'), b); q('#blk').setAttribute('transform', `translate(905 1000) scale(${0.6 + 0.4 * b}) translate(-905 -1000)`);
        A.op(q('#c1'), A.seg(u, 0.15, 0.25)); A.op(q('#c2'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Nursing · Track the fluid', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['Daily weight: 1 kg is about 1 L of fluid', 'Strict I&amp;O', 'Watch BP, HR, and urine output', 'Elevate swollen legs', 'Protect swollen skin; turn often'],
      art: (A) => `<rect x="380" y="1150" width="320" height="150" rx="26" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="7"/><rect x="430" y="1175" width="220" height="80" rx="12" fill="#0F1B2D"/>
        <text id="wt" x="540" y="1232" text-anchor="middle" font-size="50" fill="#6BBF59">70.0 kg</text>`,
      anim(u, lt, q, qa, A) { q('#wt').textContent = `${(70 + 1.5 * A.seg(u, 0.2, 0.7)).toFixed(1)} kg`; } },
    { kicker: 'Push, pull, leak, block', d: 13, itemStart: 0.7, itemGap: 1.5, trapAt: 7.5,
      cards: [['Push', 'High capillary pressure', 'Heart failure, fluid overload.'],
        ['Pull', 'Low albumin (low oncotic pressure)', 'Liver disease, nephrotic syndrome, malnutrition.'],
        ['Leak', 'Leaky capillaries', 'Inflammation, burns, sepsis.'],
        ['Block', 'Blocked lymph', 'Lymph can’t carry the fluid away.']],
      trap: 'third spacing: a swollen patient can still be low on fluid inside the vessels. Watch BP, HR, and urine output.' },
    { kind: 'end', d: 4 },
  ],
};
