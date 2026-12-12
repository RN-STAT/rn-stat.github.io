// Med-Surg I: myocardial infarction (MI)
const LAD = 'M8,-84 C30,-70 40,-50 30,-20 C20,15 10,45 2,84';
const rbcs = (n, cls = 'rbc') => Array.from({ length: n }, () => `<ellipse class="${cls}" rx="24" ry="13" fill="#C8102E"/>`).join('');
const tube = (cy, w, label) => `<rect x="60" y="${cy - w}" width="960" height="${2 * w}" fill="#FBDDE2"/><line x1="60" x2="1020" y1="${cy - w}" y2="${cy - w}" stroke="#C8102E" stroke-width="12"/><line x1="60" x2="1020" y1="${cy + w}" y2="${cy + w}" stroke="#C8102E" stroke-width="12"/>
  <text x="80" y="${cy - w - 24}" font-size="26" fill="#C8102E" letter-spacing="3">${label}</text>`;
// ECG with adjustable ST elevation
const stEcg = (lt, x0, y0, w, st) => {
  const pts = []; const n = 160;
  for (let i = 0; i <= n; i++) {
    const x = x0 + (i / n) * w, p = ((i / n) * 3 + lt) % 1; let y = 0;
    if (p > 0.1 && p < 0.16) y = -16 * Math.sin((p - 0.1) / 0.06 * Math.PI);
    else if (p > 0.22 && p < 0.24) y = 12; else if (p >= 0.24 && p < 0.27) y = -110;
    else if (p >= 0.27 && p < 0.6) { const s = (p - 0.27) / 0.33; y = -st * Math.pow(Math.sin(Math.PI * s), 0.4) - (p > 0.42 && p < 0.58 ? 28 * Math.sin((p - 0.42) / 0.16 * Math.PI) : 0); }
    pts.push(`${x.toFixed(1)},${(y0 + y).toFixed(1)}`);
  }
  return pts.join(' ');
};
export default {
  title: '<span style="font-size:140px;letter-spacing:-5px">Myocardial<br>infarction</span>', titleLines: 2, titleKicker: 'med-surg in motion',
  sub: 'A clot starves the heart muscle', sub2: 'Spot it, ECG in 10, treat, open the artery',
  endTitle: 'Full Med-Surg notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · What happens', badge: 'Plaque + clot', d: 8,
      caption: 'A <r>plaque ruptures</r> and a clot blocks a coronary artery. Heart muscle past the block starts to die.',
      art: (A) => `${A.heart(540, 640, 1.3, 'ht')}
        <g transform="translate(540 640) scale(1.3)"><path d="${LAD}" fill="none" stroke="#F2C230" stroke-width="7" stroke-linecap="round"/><ellipse id="dead" cx="-6" cy="48" rx="46" ry="34" fill="#0F1B2D" opacity="0"/></g>
        ${A.chip(860, 560, 'muscle dies', { fill: '#0F1B2D', id: 'c3' })}
        ${tube(1020, 110, 'CORONARY ARTERY')}${rbcs(14)}
        <path d="M540,910 C560,850 760,850 780,910Z" fill="#F2C230" stroke="#0F1B2D" stroke-width="5"/>
        <path id="tear" d="M640,880 L660,905 L680,878" stroke="#C8102E" stroke-width="6" fill="none" opacity="0"/>
        <ellipse id="clot" cx="660" cy="1020" rx="0" ry="0" fill="#7A1020" stroke="#0F1B2D" stroke-width="5"/>
        ${A.chip(330, 1250, 'plaque ruptures', { fill: '#B8901A', id: 'c1' })}${A.chip(770, 1250, 'clot blocks flow', { fill: '#7A1020', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        const b = 1 + 0.05 * Math.max(0, Math.sin(lt * 6)); q('#ht').setAttribute('transform', `translate(540 640) scale(${1.3 * b})`);
        A.op(q('#tear'), A.seg(u, 0.1, 0.2)); A.op(q('#c1'), A.seg(u, 0.1, 0.2));
        const k = A.seg(u, 0.22, 0.55); q('#clot').setAttribute('rx', 95 * k); q('#clot').setAttribute('ry', 105 * k); A.op(q('#c2'), A.seg(u, 0.45, 0.55));
        qa('.rbc').forEach((r, i) => {
          let x = 60 + ((i * 66 + lt * 170) % 960); const stop = 560 - (i % 5) * 46;
          if (k > 0.75 && x > stop && x < 760) x = stop;
          r.setAttribute('cx', x); r.setAttribute('cy', 1020 + ((i * 37) % 120 - 60) * 1.1); A.op(r, x > 760 ? 1 - A.seg(u, 0.4, 0.6) : 1);
        });
        A.op(q('#dead'), 0.75 * A.seg(u, 0.55, 0.85)); A.op(q('#c3'), A.seg(u, 0.65, 0.75));
      } },
    { kicker: 'Step 2 · Spot it', badge: 'Know the atypical signs', d: 8,
      caption: 'Chest pain or pressure that may spread to the arm, jaw, or back. <r>Women, older adults, and people with diabetes</r> may have vague signs.',
      art: (A) => `${A.person(330, 900, 1.4, 'p')}
        ${[0, 1, 2].map(() => '<circle class="pr" cx="350" cy="760" r="30" fill="none" stroke="#C8102E" stroke-width="8"/>').join('')}
        <circle cx="350" cy="760" r="24" fill="#C8102E"/>
        ${A.arrow(350, 730, 345, 660, { c: '#C8102E', w: 9, id: 'a1' })}${A.arrow(375, 770, 480, 860, { c: '#C8102E', w: 9, id: 'a2' })}
        ${A.chip(780, 540, 'chest pain or pressure', { fill: '#C8102E', id: 'c1', size: 28 })}
        ${A.chip(780, 650, 'arm, jaw, or back', { fill: '#0F1B2D', id: 'c2', size: 28 })}
        ${A.chip(780, 760, 'short of breath', { fill: '#2B6CB0', id: 'c3', size: 28 })}
        ${A.chip(780, 870, 'sweaty, nauseated', { fill: '#5B6676', id: 'c4', size: 28 })}
        <g id="atyp" opacity="0"><rect x="560" y="970" width="440" height="270" rx="30" fill="#FFF6E0" stroke="#B8901A" stroke-width="6"/>
        ${A.label(780, 1025, 'ATYPICAL', { size: 26, fill: '#B8901A' })}${A.label(780, 1080, 'fatigue', { size: 34, ls: 0 })}${A.label(780, 1130, 'shortness of breath', { size: 34, ls: 0 })}${A.label(780, 1180, 'nausea, indigestion', { size: 34, ls: 0 })}</g>`,
      anim(u, lt, q, qa, A) {
        qa('.pr').forEach((r, i) => { const k = (lt * 0.7 + i / 3) % 1; r.setAttribute('r', 30 + 90 * k); A.op(r, (1 - k) * 0.8); });
        A.op(q('#a1'), A.seg(u, 0.12, 0.22)); A.op(q('#a2'), A.seg(u, 0.12, 0.22));
        ['#c1', '#c2', '#c3', '#c4'].forEach((id, i) => A.op(q(id), A.seg(u, 0.04 + i * 0.1, 0.12 + i * 0.1)));
        A.op(q('#atyp'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 3 · Confirm it', badge: 'ECG within 10 min', d: 8,
      caption: 'Get a <r>12-lead ECG within 10 minutes</r> of arrival. Draw <r>troponin</r>: it rises as heart cells die.',
      art: (A) => `<rect x="80" y="460" width="920" height="400" rx="36" fill="#0F1B2D"/>
        ${A.label(120, 520, '12-LEAD ECG', { size: 26, fill: '#fff', anchor: 'start' })}
        <polyline id="tr" fill="none" stroke="#5BE38A" stroke-width="7" stroke-linejoin="round"/>
        <g id="stc" opacity="0"><rect x="680" y="485" width="290" height="56" rx="28" fill="#C8102E"/><text x="825" y="524" text-anchor="middle" font-size="28" fill="#fff">ST elevation</text></g>
        <circle cx="270" cy="1090" r="130" fill="#fff" stroke="#0F1B2D" stroke-width="8"/>
        <path id="sweep" fill="#C8102E" opacity=".35"/>
        <line id="hand" x1="270" y1="1090" x2="270" y2="985" stroke="#0F1B2D" stroke-width="10" stroke-linecap="round"/><circle cx="270" cy="1090" r="10" fill="#0F1B2D"/>
        <text id="mins" x="270" y="1280" text-anchor="middle" font-size="40" fill="#0F1B2D">0 min</text>
        ${A.label(730, 1010, 'TROPONIN', { size: 28 })}
        <rect x="490" y="1050" width="480" height="70" rx="35" fill="#E3E7EC"/><rect id="trop" x="490" y="1050" width="70" height="70" rx="35" fill="#C8102E"/>
        ${A.chip(730, 1210, 'rises as cells die', { fill: '#C8102E', id: 'c1' })}`,
      anim(u, lt, q, qa, A) {
        const st = 45 * A.seg(u, 0.15, 0.45); q('#tr').setAttribute('points', stEcg(lt * 0.8, 120, 720, 840, st)); A.op(q('#stc'), A.seg(u, 0.4, 0.5));
        const m = A.seg(u, 0.05, 0.6), ang = m * 2 * Math.PI * (10 / 60);
        q('#hand').setAttribute('transform', `rotate(${m * 60} 270 1090)`);
        const ex = 270 + 120 * Math.sin(ang), ey = 1090 - 120 * Math.cos(ang); q('#sweep').setAttribute('d', m > 0 ? `M270,1090 L270,970 A120,120 0 0 1 ${ex.toFixed(1)},${ey.toFixed(1)}Z` : '');
        q('#mins').textContent = `${Math.round(10 * m)} min`;
        q('#trop').setAttribute('width', 70 + 410 * A.seg(u, 0.45, 0.85)); A.op(q('#c1'), A.seg(u, 0.7, 0.8));
      } },
    { kicker: 'Step 4 · Act fast', badge: 'Time is muscle', d: 9,
      caption: '<r>Aspirin</r> to chew, <r>nitroglycerin</r> SL, and oxygen only if SpO₂ is under 90%. Then <r>open the artery</r> in the cath lab.',
      art: (A) => `<g id="r1" opacity="0">${A.pill(160, 510, -20, 1.1, '#fff', '#fff', 'p1')}${A.chip(250, 510, 'aspirin: chew it', { fill: '#C8102E', anchor: 'start', size: 30 })}</g>
        <g id="r2" opacity="0">${A.pill(160, 615, -20, 0.8, '#7A4FB5', '#fff', 'p2')}${A.chip(250, 615, 'nitroglycerin SL', { fill: '#7A4FB5', anchor: 'start', size: 30 })}</g>
        <g id="r3" opacity="0"><circle cx="160" cy="720" r="40" fill="#2E8B57"/><text x="160" y="732" text-anchor="middle" font-size="32" fill="#fff">O₂</text>${A.chip(250, 720, 'only if SpO₂ under 90%', { fill: '#2E8B57', anchor: 'start', size: 30 })}</g>
        ${tube(1010, 105, 'CATH LAB: OPEN THE ARTERY')}${rbcs(14, 'rb2')}
        <path d="M560,905 C580,860 740,860 760,905Z" fill="#F2C230" stroke="#0F1B2D" stroke-width="5"/>
        <ellipse id="clot2" cx="660" cy="1020" rx="90" ry="90" fill="#7A1020" stroke="#0F1B2D" stroke-width="5"/>
        <line id="cath" x1="60" y1="1010" x2="200" y2="1010" stroke="#0F1B2D" stroke-width="10" stroke-linecap="round"/>
        <ellipse id="bal" cx="200" cy="1010" rx="70" ry="0" fill="#7FB6E0" stroke="#0F1B2D" stroke-width="5"/>
        <g id="stent" opacity="0">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${590 + i * 25},915 L${602 + i * 25},1105" stroke="#5B6676" stroke-width="5"/>`).join('')}<line x1="585" y1="915" x2="740" y2="915" stroke="#5B6676" stroke-width="5"/><line x1="585" y1="1105" x2="740" y2="1105" stroke="#5B6676" stroke-width="5"/></g>
        ${A.chip(540, 1250, 'blood flows again', { fill: '#2E8B57', id: 'c1' })}`,
      anim(u, lt, q, qa, A) {
        A.op(q('#r1'), A.seg(u, 0.03, 0.1)); A.op(q('#r2'), A.seg(u, 0.12, 0.19)); A.op(q('#r3'), A.seg(u, 0.21, 0.28));
        const go = A.seg(u, 0.32, 0.5), tip = 200 + 460 * go; q('#cath').setAttribute('x2', tip); q('#bal').setAttribute('cx', tip);
        const inf = A.seg(u, 0.52, 0.62) * (1 - A.seg(u, 0.68, 0.76)); q('#bal').setAttribute('ry', 95 * inf);
        const open = A.seg(u, 0.55, 0.66); q('#clot2').setAttribute('ry', 90 * (1 - open)); q('#clot2').setAttribute('rx', 90 * (1 - 0.6 * open)); A.op(q('#clot2'), 1 - open);
        A.op(q('#stent'), A.seg(u, 0.62, 0.7)); A.op(q('#c1'), A.seg(u, 0.75, 0.85));
        const flowOn = A.seg(u, 0.66, 0.8);
        qa('.rb2').forEach((r, i) => {
          let x = 60 + ((i * 66 + lt * 170) % 960); const stop = 560 - (i % 5) * 46;
          if (flowOn < 0.5 && x > stop) x = stop;
          r.setAttribute('cx', x); r.setAttribute('cy', 1010 + ((i * 37) % 120 - 60) * 1.0); A.op(r, A.seg(u, 0.3, 0.38));
        });
      } },
    { kicker: 'Nursing · Key numbers', d: 13, itemStart: 0.7, itemGap: 1.4, trapAt: 7.5,
      cards: [['12-lead ECG', 'Within 10 minutes', 'Of arrival with chest pain. Look for ST elevation.'],
        ['Aspirin', 'Chewed', '162 to 325 mg as ordered. Stops platelets from clumping.'],
        ['Nitroglycerin', '0.4 mg SL every 5 min', 'Up to 3 doses. Hold if SBP under 90 or a recent PDE5 inhibitor.'],
        ['STEMI', 'Open the artery fast', 'PCI goal: 90 minutes or less. Time is muscle.']],
      trap: 'oxygen only if SpO₂ is under 90%. Routine oxygen does not help a stable MI.' },
    { kind: 'end', d: 4 },
  ],
};
