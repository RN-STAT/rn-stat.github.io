// Hypersensitivity types I to IV (ACID): one picture and one example for each
const Y = (x, y, rot = 0, c = '#2B6CB0', cls = '', s = 1) => `<g ${cls ? `class="${cls}"` : ''} transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0,0 V-34 M0,-34 L-20,-58 M0,-34 L20,-58" stroke="${c}" stroke-width="9" stroke-linecap="round" fill="none"/></g>`;
const rbc = (x, y, id) => `<g id="${id}"><ellipse cx="${x}" cy="${y}" rx="120" ry="80" fill="#C8102E" stroke="#0F1B2D" stroke-width="6"/><ellipse cx="${x}" cy="${y}" rx="60" ry="34" fill="#A50D26"/></g>`;
const clock = (x, y, r, id) => `<g id="${id}"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#0F1B2D" stroke-width="7"/><line id="${id}-h" x1="${x}" y1="${y}" x2="${x}" y2="${y - r * 0.75}" stroke="#C8102E" stroke-width="9" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="9" fill="#0F1B2D"/></g>`;
export default {
  title: '<span style="font-size:140px;letter-spacing:-4px">Hyper-<br>sensitivity</span>', titleLines: 2, titleKicker: 'patho in motion', sub: 'ACID: types I to IV', sub2: 'One example for each type',
  endTitle: 'Full patho notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Type I · Anaphylactic', badge: 'IgE · minutes', d: 7,
      caption: 'Type I: <r>IgE</r> on mast cells sets off histamine within minutes. For anaphylaxis, give <r>epinephrine IM first</r>.',
      art: (A) => `<circle id="mc" cx="540" cy="760" r="210" fill="#F4E1F5" stroke="#7A4FB5" stroke-width="8"/><circle cx="540" cy="760" r="60" fill="#7A4FB5"/>
        ${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return Y(540 + Math.cos(a) * 210, 760 + Math.sin(a) * 210, a * 180 / Math.PI + 90, '#2B6CB0'); }).join('')}
        ${Array.from({ length: 10 }, () => `<circle class="ag" r="16" fill="#2E8B57"/>`).join('')}
        ${Array.from({ length: 14 }, () => `<circle class="gr" r="18" fill="#C8102E"/>`).join('')}
        ${A.label(540, 445, 'MAST CELL + IgE', { size: 26, fill: '#7A4FB5' })}
        ${A.chip(220, 1140, 'allergen', { fill: '#2E8B57', id: 'c1' })}${A.chip(540, 1140, 'histamine', { fill: '#C8102E', id: 'c2' })}${A.chip(860, 1140, 'minutes', { fill: '#0F1B2D', id: 'c3' })}
        ${A.chip(540, 1270, 'epinephrine IM first', { fill: '#C8102E', id: 'c4', size: 36 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.35);
        qa('.ag').forEach((g, i) => { const a = i / 10 * Math.PI * 2, r = A.lerp(420, 270, k); g.setAttribute('cx', 540 + Math.cos(a) * r); g.setAttribute('cy', 760 + Math.sin(a) * r * 0.85); A.op(g, A.seg(u, 0.02, 0.1)); });
        const b = A.seg(u, 0.35, 0.7);
        qa('.gr').forEach((g, i) => { const a = i / 14 * Math.PI * 2 + 0.2, r = A.lerp(120, 330 + (i % 3) * 30, b); g.setAttribute('cx', 540 + Math.cos(a) * r); g.setAttribute('cy', 760 + Math.sin(a) * r * 0.7); A.op(g, 1 - 0.5 * A.seg(u, 0.75, 1)); });
        A.op(q('#c1'), A.seg(u, 0.1, 0.18)); A.op(q('#c2'), A.seg(u, 0.4, 0.48)); A.op(q('#c3'), A.seg(u, 0.5, 0.58)); A.op(q('#c4'), A.seg(u, 0.62, 0.7));
      } },
    { kicker: 'Type II · Cytotoxic', badge: 'Antibodies attack cells', d: 7,
      caption: 'Type II: antibodies attack <r>cells</r>. Example: a transfusion reaction. <r>Stop the transfusion</r>.',
      art: (A) => `${rbc(330, 680, 'r1')}${rbc(750, 820, 'r2')}
        ${Array.from({ length: 10 }, () => `<g class="ab">${Y(0, 0, 0, '#2B6CB0', '', 1.3)}</g>`).join('')}
        <g id="burst" opacity="0">${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<line x1="${750 + Math.cos(a) * 140}" y1="${820 + Math.sin(a) * 100}" x2="${750 + Math.cos(a) * 200}" y2="${820 + Math.sin(a) * 150}" stroke="#C8102E" stroke-width="10" stroke-linecap="round"/>`; }).join('')}</g>
        ${A.label(330, 560, 'DONOR RBC', { size: 24 })}${A.label(540, 1060, 'ANTIBODIES (Y)', { size: 24, fill: '#2B6CB0' })}
        ${A.chip(540, 1200, 'stop the transfusion', { fill: '#C8102E', id: 'c1', size: 36 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.4);
        qa('.ab').forEach((g, i) => { const tgt = i < 5 ? [330, 680] : [750, 820], a = (i % 5) / 5 * Math.PI * 2 + 0.3, ex = tgt[0] + Math.cos(a) * 125, ey = tgt[1] + Math.sin(a) * 88, sx = tgt[0] + Math.cos(a) * 330, sy = tgt[1] + Math.sin(a) * 250;
          g.setAttribute('transform', `translate(${A.lerp(sx, ex, k)} ${A.lerp(sy, ey, k)}) rotate(${a * 180 / Math.PI - 90})`); });
        const b = A.seg(u, 0.4, 0.55); A.op(q('#burst'), b * (1 - A.seg(u, 0.75, 0.95))); q('#r2').style.filter = `opacity(${1 - 0.6 * b}) saturate(${1 - 0.5 * b})`; q('#r1').style.filter = `opacity(${1 - 0.6 * A.seg(u, 0.5, 0.65)})`;
        A.op(q('#c1'), A.seg(u, 0.6, 0.68));
      } },
    { kicker: 'Type III · Immune complex', badge: 'Clumps in tissue', d: 7,
      caption: 'Type III: antibody–antigen <r>clumps</r> lodge in tissue and inflame it. Examples: lupus, serum sickness.',
      art: (A) => `${A.vessel(60, 440, 960, 180, 'BLOODSTREAM')}
        ${A.kidney(330, 960, 0.95, 'kd')}${A.label(330, 1150, 'KIDNEY', { size: 24 })}
        <g id="jt"><rect x="700" y="780" width="70" height="170" rx="30" fill="#F4D7C4" stroke="#0F1B2D" stroke-width="6"/><circle cx="735" cy="975" r="48" fill="#F4D7C4" stroke="#0F1B2D" stroke-width="6"/><rect x="700" y="1000" width="70" height="140" rx="30" fill="#F4D7C4" stroke="#0F1B2D" stroke-width="6"/></g>${A.label(735, 1185, 'JOINT', { size: 24 })}
        ${Array.from({ length: 6 }, () => `<g class="cx"><circle r="22" fill="#2E8B57"/>${Y(-18, 6, -60, '#2B6CB0', '', 0.8)}${Y(18, 6, 60, '#2B6CB0', '', 0.8)}${Y(0, -14, 0, '#2B6CB0', '', 0.8)}</g>`).join('')}
        <circle id="in1" cx="330" cy="960" r="0" fill="#C8102E" opacity=".25"/><circle id="in2" cx="735" cy="975" r="0" fill="#C8102E" opacity=".25"/>
        ${A.chip(330, 1270, 'lupus', { fill: '#7A4FB5', id: 'c1' })}${A.chip(735, 1270, 'serum sickness', { fill: '#7A4FB5', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        const s = A.seg(u, 0.3, 0.6);
        qa('.cx').forEach((g, i) => { const tgt = i % 2 ? [735, 975] : [330, 960], fx = 150 + ((i * 160 + lt * 140) % 760), j = Math.floor(i / 2);
          const x = A.lerp(fx, tgt[0] + (j - 1) * 40, s), y = A.lerp(530, tgt[1] + (j - 1) * 30, s); g.setAttribute('transform', `translate(${x} ${y})`); });
        const f = A.seg(u, 0.55, 0.8); q('#in1').setAttribute('r', 150 * f); q('#in2').setAttribute('r', 110 * f);
        A.op(q('#c1'), A.seg(u, 0.55, 0.62)); A.op(q('#c2'), A.seg(u, 0.6, 0.67));
      } },
    { kicker: 'Type IV · Delayed', badge: '24 to 72 hours', d: 7,
      caption: 'Type IV: <r>T cells</r>, not antibodies, react 24–72 hours later. TB skin test, contact dermatitis, transplant rejection.',
      art: (A) => `<rect x="120" y="640" width="840" height="230" rx="110" fill="#F4D7C4" stroke="#0F1B2D" stroke-width="7"/>${A.label(540, 600, 'FOREARM: TB SKIN TEST', { size: 26 })}
        <ellipse id="ind" cx="540" cy="755" rx="0" ry="0" fill="#E89A8E" stroke="#C8102E" stroke-width="5"/>
        ${Array.from({ length: 8 }, () => `<g class="tc"><circle r="26" fill="#7A4FB5"/><text y="9" text-anchor="middle" font-size="24" fill="#fff">T</text></g>`).join('')}
        ${clock(540, 1080, 110, 'ck')}<text id="hrs" x="740" y="1100" font-size="56" fill="#0F1B2D">0 h</text>
        ${A.chip(540, 1290, 'read at 48–72 hours', { fill: '#0F1B2D', id: 'c1' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.6); q('#ck-h').setAttribute('transform', `rotate(${k * 720} 540 1080)`); q('#hrs').textContent = `${Math.round(72 * k)} h`;
        qa('.tc').forEach((g, i) => { const a = i / 8 * Math.PI * 2, r = A.lerp(420, 110, A.seg(u, 0.2 + i * 0.03, 0.55 + i * 0.03)); g.setAttribute('transform', `translate(${540 + Math.cos(a) * r} ${755 + Math.sin(a) * r * 0.3})`); A.op(g, A.seg(u, 0.15, 0.25)); });
        const ind = A.seg(u, 0.35, 0.65); q('#ind').setAttribute('rx', 90 * ind); q('#ind').setAttribute('ry', 60 * ind); A.op(q('#c1'), A.seg(u, 0.62, 0.7));
      } },
    { kicker: 'Nursing · Anaphylaxis + transfusion', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['Epinephrine IM, outer thigh, first', 'Airway and oxygen', 'IV fluids for low BP', 'Then antihistamines and steroids', 'Transfusion reaction: stop it, keep the IV open with NS'],
      art: (A) => `<g id="pen" transform="rotate(-20 540 1200)"><rect x="300" y="1150" width="420" height="100" rx="40" fill="#F2C230" stroke="#0F1B2D" stroke-width="7"/><rect x="720" y="1165" width="90" height="70" rx="20" fill="#E8711C" stroke="#0F1B2D" stroke-width="7"/><rect x="230" y="1165" width="80" height="70" rx="20" fill="#2B6CB0" stroke="#0F1B2D" stroke-width="7"/><text x="510" y="1213" text-anchor="middle" font-size="34" fill="#0F1B2D">EPINEPHRINE</text></g>${A.label(540, 1360, 'IM, OUTER THIGH', { size: 28, fill: '#C8102E' })}`,
      anim(u, lt, q, qa, A) { q('#pen').setAttribute('transform', `rotate(${-20 + 10 * A.seg(u, 0.1, 0.3)} 540 1200)`); } },
    { kicker: 'ACID · One example each', d: 13, itemStart: 0.7, itemGap: 1.5, trapAt: 7.5,
      cards: [['I · Anaphylactic', 'Immediate, within minutes', 'IgE. Anaphylaxis, allergies, asthma.'],
        ['II · Cytotoxic', 'Antibodies attack cells', 'Transfusion reaction.'],
        ['III · Immune complex', 'Clumps lodge in tissue', 'Lupus, serum sickness.'],
        ['IV · Delayed', 'T cells, 24–72 hours', 'TB skin test, contact dermatitis, transplant rejection.']],
      trap: 'a TB skin test read at <i style="font-style:normal;white-space:nowrap">48–72 hours</i> is Type IV: delayed and driven by T cells.' },
    { kind: 'end', d: 4 },
  ],
};
