// Med-Surg I: pulmonary embolism (PE)
import { ivbag, drips } from './_kit.js';
const ROUTE = 'M472,1170 C468,1060 495,985 520,935 C532,910 545,895 555,885 C572,865 590,820 600,785';
const vital = (x, y, w, id, text) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="#0F1B2D"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="38" fill="#fff">${text}</text></g>`;
export default {
  title: '<span style="font-size:140px;letter-spacing:-5px">Pulmonary<br>embolism</span>', titleLines: 2, titleKicker: 'med-surg in motion',
  sub: 'A clot lodges in the lungs', sub2: 'Spot it, act fast, treat, prevent',
  endTitle: 'Full Med-Surg notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · What happens', badge: 'DVT to PE', d: 8,
      caption: 'A clot from a leg vein (<r>DVT</r>) breaks loose, travels through the heart, and <r>blocks an artery in the lungs</r>.',
      art: (A) => `${A.person(540, 900, 1.5, 'p')}
        ${A.lungs(540, 770, 0.45, 'lg')}<path id="wedge" d="M598,790 L616,768 L620,850Z" fill="#5B6676" opacity="0"/>
        ${A.heart(555, 890, 0.28, 'ht')}
        <path id="route" d="${ROUTE}" fill="none" stroke="#2B6CB0" stroke-width="10" stroke-linecap="round" stroke-dasharray="4 14"/>
        <ellipse id="dvt" cx="472" cy="1170" rx="16" ry="34" fill="#7A1020"/>
        <circle id="emb" r="15" fill="#7A1020" stroke="#fff" stroke-width="3" opacity="0"/>
        ${A.chip(240, 1170, 'DVT', { fill: '#7A1020', id: 'c1' })}${A.chip(860, 770, 'PE', { fill: '#C8102E', id: 'c2' })}
        ${A.chip(860, 890, 'blocked flow', { fill: '#5B6676', id: 'c3', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        A.op(q('#c1'), A.seg(u, 0.03, 0.12));
        const t = A.seg(u, 0.15, 0.6), p = q('#route'), L = p.getTotalLength(), P = p.getPointAtLength(L * t);
        q('#emb').setAttribute('cx', P.x); q('#emb').setAttribute('cy', P.y); A.op(q('#emb'), t > 0 ? 1 : 0);
        q('#dvt').setAttribute('ry', 34 - 14 * (t > 0 ? 1 : 0));
        const b = 1 + 0.08 * Math.max(0, Math.sin(lt * 7)); q('#ht').setAttribute('transform', `translate(555 890) scale(${0.28 * b})`);
        A.op(q('#wedge'), 0.85 * A.seg(u, 0.6, 0.75)); A.op(q('#c2'), A.seg(u, 0.6, 0.7)); A.op(q('#c3'), A.seg(u, 0.72, 0.82));
      } },
    { kicker: 'Step 2 · Spot it', badge: 'Sudden onset', d: 8,
      caption: '<r>Sudden</r> shortness of breath, sharp chest pain when breathing in, a fast heart rate, <r>low SpO₂</r>, and anxiety.',
      art: (A) => `${A.lungs(540, 660, 0.72, 'lg2')}
        ${vital(290, 920, 380, 'hr', 'HR 84')}${vital(790, 920, 380, 'sp', 'SpO₂ 97%')}
        ${A.chip(540, 1060, 'sudden dyspnea', { fill: '#C8102E', id: 'c1' })}
        ${A.chip(540, 1160, 'pleuritic chest pain', { fill: '#0F1B2D', id: 'c2' })}
        ${A.chip(540, 1260, 'anxiety, sense of doom', { fill: '#7A4FB5', id: 'c3' })}`,
      anim(u, lt, q, qa, A) {
        const fast = A.seg(u, 0.1, 0.3), br = 1 + (0.03 + 0.03 * fast) * Math.sin(lt * (2 + 6 * fast));
        q('#lg2').setAttribute('transform', `translate(540 660) scale(${0.72 * br})`);
        const m = A.seg(u, 0.1, 0.7); q('#hr-t').textContent = `HR ${Math.round(84 + 44 * m)}`; q('#sp-t').textContent = `SpO₂ ${Math.round(97 - 11 * m)}%`;
        ['#hr', '#sp'].forEach((id) => q(id + ' rect').setAttribute('fill', m > 0.5 ? '#C8102E' : '#0F1B2D'));
        ['#c1', '#c2', '#c3'].forEach((id, i) => A.op(q(id), A.seg(u, 0.2 + i * 0.15, 0.28 + i * 0.15)));
      } },
    { kicker: 'Step 3 · Act first', badge: 'Stay with the patient', d: 8,
      caption: 'Stay with the patient. <r>Raise the head of the bed</r>, give <r>oxygen</r>, and call the <r>rapid response team</r>.',
      art: (A) => `${A.chip(100, 520, '1  raise the head of the bed', { fill: '#C8102E', id: 'c1', anchor: 'start' })}
        ${A.chip(100, 620, '2  oxygen', { fill: '#2E8B57', id: 'c2', anchor: 'start' })}
        ${A.chip(100, 720, '3  call rapid response', { fill: '#0F1B2D', id: 'c3', anchor: 'start' })}
        ${vital(800, 900, 320, 'sp', 'SpO₂ 86%')}
        <rect x="140" y="1100" width="800" height="34" rx="10" fill="#5B6676"/><line x1="170" y1="1134" x2="170" y2="1220" stroke="#5B6676" stroke-width="12"/><line x1="910" y1="1134" x2="910" y2="1220" stroke="#5B6676" stroke-width="12"/>
        <rect x="460" y="1062" width="470" height="40" rx="12" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="5"/>
        <line x1="470" y1="1040" x2="860" y2="1040" stroke="#0F1B2D" stroke-width="30" stroke-linecap="round"/>
        <g id="hob"><rect x="150" y="1062" width="320" height="40" rx="12" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="5"/>
          <line x1="300" y1="1040" x2="470" y2="1040" stroke="#0F1B2D" stroke-width="30" stroke-linecap="round"/><circle cx="235" cy="1015" r="50" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/>
          <g id="o2" opacity="0"><path d="M215,1035 C240,1060 290,1060 330,1020" fill="none" stroke="#2E8B57" stroke-width="7"/><text x="240" y="960" font-size="34" fill="#2E8B57" text-anchor="middle">O₂</text></g></g>
        <g id="rr" opacity="0"><circle cx="860" cy="620" r="70" fill="#C8102E"/><text x="860" y="640" text-anchor="middle" font-size="40" fill="#fff">RRT</text></g>`,
      anim(u, lt, q, qa, A) {
        const r = A.seg(u, 0.1, 0.35); q('#hob').setAttribute('transform', `rotate(${40 * r} 465 1082)`);
        A.op(q('#c1'), A.seg(u, 0.05, 0.12)); A.op(q('#c2'), A.seg(u, 0.35, 0.42)); A.op(q('#o2'), A.seg(u, 0.38, 0.45));
        A.op(q('#c3'), A.seg(u, 0.55, 0.62)); A.op(q('#rr'), A.seg(u, 0.58, 0.64) * (0.65 + 0.35 * Math.sin(lt * 8)));
        const s = A.seg(u, 0.42, 0.85); q('#sp-t').textContent = `SpO₂ ${Math.round(86 + 7 * s)}%`; q('#sp rect').setAttribute('fill', s > 0.6 ? '#2E8B57' : '#C8102E');
      } },
    { kicker: 'Step 4 · Confirm and treat', badge: 'Anticoagulate', d: 8,
      caption: '<r>CT angiography</r> confirms the clot. <r>Heparin</r> as ordered keeps it from growing.',
      art: (A) => `<circle cx="300" cy="800" r="210" fill="#E3E7EC" stroke="#0F1B2D" stroke-width="8"/><circle cx="300" cy="800" r="150" fill="#0F1B2D"/>
        ${A.lungs(300, 815, 0.48, 'lg3')}<circle id="def" cx="345" cy="790" r="16" fill="#0F1B2D" stroke="#fff" stroke-width="4" opacity="0"/>
        <rect id="scan" x="150" y="650" width="10" height="300" fill="#5BE38A" opacity=".8"/>
        ${A.label(300, 1060, 'CT ANGIOGRAPHY', { size: 26 })}
        ${ivbag(780, 720, 0.9, 'HEPARIN', 'bag')}
        ${A.chip(300, 1200, 'confirms the clot', { fill: '#0F1B2D', id: 'c1' })}${A.chip(780, 1200, 'stops clot growth', { fill: '#7A4FB5', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        const sw = (lt * 0.6) % 1; q('#scan').setAttribute('x', 150 + 290 * sw); A.op(q('#scan'), 0.8 * (1 - A.seg(u, 0.4, 0.45)));
        A.op(q('#def'), A.seg(u, 0.25, 0.32)); A.op(q('#c1'), A.seg(u, 0.3, 0.38));
        A.op(q('#bag'), A.seg(u, 0.45, 0.52)); drips(qa, lt); A.op(q('#c2'), A.seg(u, 0.62, 0.7));
      } },
    { kicker: 'Pharm · Treat and prevent', d: 13, itemStart: 0.7, itemGap: 1.4, trapAt: 7.5,
      cards: [['Heparin', 'IV anticoagulant', 'Monitor aPTT or anti-Xa. Antidote: protamine sulfate.'],
        ['Warfarin or a DOAC', 'Long-term', 'Warfarin: monitor INR, antidote vitamin K. Watch for bleeding.'],
        ['Alteplase', 'Massive PE with shock', 'Thrombolytic that breaks up the clot. High bleeding risk.'],
        ['Prevention', 'After surgery or bed rest', 'Walk early, leg exercises, SCDs, anticoagulant as ordered.']],
      trap: 'sudden dyspnea and chest pain after surgery or bed rest: think PE. Act first, then confirm.' },
    { kind: 'end', d: 4 },
  ],
};
