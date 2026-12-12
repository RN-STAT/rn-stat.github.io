// The nephron: filter, take back, add, then save water if needed
const T = {
  pct: 'M341,641 C400,700 430,560 480,620 C530,680 560,560 610,620 Q640,650 640,700',
  loop: 'M640,700 L640,1160 Q680,1250 720,1160 L720,700',
  dct: 'M720,700 Q720,640 770,660 C820,690 850,600 900,630 Q925,645 940,645',
  cd: 'M940,460 L940,1300',
};
const KNOT = [[225, 580], [262, 568], [288, 598], [270, 632], [232, 630], [250, 602]];
const base = (A, hi = [], pre = '') => `
  <line x1="60" y1="555" x2="215" y2="590" stroke="#C8102E" stroke-width="22" stroke-linecap="round"/>
  <line x1="215" y1="618" x2="60" y2="655" stroke="#C8102E" stroke-width="16" stroke-linecap="round"/>
  ${pre}
  ${Object.values(T).map((d) => `<path d="${d}" fill="none" stroke="#0F1B2D" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
  <circle cx="250" cy="602" r="96" fill="${hi.includes('glom') ? '#FFE9A8' : '#FFF6D8'}"/>
  ${Object.entries(T).map(([k, d]) => `<path id="t-${k}" d="${d}" fill="none" stroke="${hi.includes(k) ? '#F7D45C' : '#FFF6D8'}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
  <g id="knot">${KNOT.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="25" fill="#E0485E" stroke="#8E0E1E" stroke-width="4"/>`).join('')}</g>
  <path d="M175,535 A100,100 0 0 1 347.4,624.5 M333.4,657.2 A100,100 0 0 1 175,669" fill="none" stroke="#0F1B2D" stroke-width="8" stroke-linecap="round"/>`;
const pt = (q, k, f) => { const p = q('#t-' + k); return p.getPointAtLength(p.getTotalLength() * Math.max(0, Math.min(1, f))); };
const dots = (n, cls, r, fill, stroke = 'none') => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const rbcs = (n) => Array.from({ length: n }, () => `<ellipse class="rb" rx="17" ry="10" fill="#8E0E1E"/>`).join('');
const pulse = (q, lt) => { const s = 1 + 0.04 * Math.sin(lt * 5); q('#knot').setAttribute('transform', `translate(250 602) scale(${s}) translate(-250 -602)`); };

export default {
  title: 'The<br>nephron', titleLines: 2, titleKicker: 'a&p in motion', sub: 'How blood becomes urine', sub2: 'Filter, take back, add, save water',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Filtration', badge: 'Glomerulus', d: 7,
      caption: 'Blood pressure pushes water and small solutes out of the <r>glomerulus</r>. Cells and big proteins stay in the blood.',
      art: (A) => base(A, ['glom'], rbcs(6)) + dots(10, 'fd', 9, '#5AA9E6', '#2B6CB0')
        + A.label(250, 742, 'GLOMERULUS', { size: 24, fill: '#C8102E' })
        + `<g id="c1"><circle cx="110" cy="960" r="16" fill="#5AA9E6" stroke="#2B6CB0" stroke-width="4"/>${A.chip(150, 960, 'water, Na⁺, glucose pass', { fill: '#2B6CB0', size: 28, anchor: 'start' })}</g>`
        + `<g id="c2"><ellipse cx="110" cy="1060" rx="20" ry="12" fill="#8E0E1E"/>${A.chip(150, 1060, 'cells + protein stay', { fill: '#C8102E', size: 28, anchor: 'start' })}</g>`
        + A.label(90, 880, 'THROUGH THE FILTER?', { size: 24, anchor: 'start', fill: '#5B6676' }),
      anim(u, lt, q, qa, A) {
        pulse(q, lt);
        qa('.rb').forEach((r, i) => { const k = (lt * 0.4 + i / 6) % 1; const [x, y] = k < 0.5 ? [A.lerp(60, 228, k * 2), A.lerp(555, 596, k * 2)] : [A.lerp(228, 60, (k - 0.5) * 2), A.lerp(612, 655, (k - 0.5) * 2)]; r.setAttribute('cx', x); r.setAttribute('cy', y); });
        const on = A.seg(u, 0.1, 0.22);
        qa('.fd').forEach((d, i) => {
          const p = (lt * 0.3 + i / 10) % 1, [x0, y0] = KNOT[i % 6];
          let x, y; if (p < 0.25) { const k = p / 0.25; x = A.lerp(x0, 335, k); y = A.lerp(y0, 640, k); } else { const P = pt(q, 'pct', (p - 0.25) / 0.7); x = P.x; y = P.y; }
          d.setAttribute('cx', x); d.setAttribute('cy', y); A.op(d, on * (p < 0.93 ? 1 : 0));
        });
        A.op(q('#c1'), A.seg(u, 0.25, 0.35)); A.op(q('#c2'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 2 · Reabsorption', badge: 'Most in the PCT', d: 7,
      caption: 'The <r>proximal tubule</r> takes back most of the water and sodium, and all the glucose.',
      art: (A) => base(A, ['pct']) + `<path d="M320,500 C420,470 520,520 660,478" fill="none" stroke="#C8102E" stroke-width="20" stroke-linecap="round" opacity=".85"/>`
        + A.label(300, 470, 'BLOOD', { size: 22, fill: '#C8102E', anchor: 'end' })
        + dots(9, 'rw', 10, '#5AA9E6', '#2B6CB0') + dots(3, 'rg', 10, '#F2C230', '#B8901A')
        + A.label(470, 780, 'PROXIMAL TUBULE', { size: 24, fill: '#0F1B2D' })
        + A.label(90, 880, 'TAKEN BACK IN THE PCT', { size: 24, anchor: 'start', fill: '#5B6676' })
        + [['m1', 950, 'water + Na⁺', '#5AA9E6'], ['m2', 1110, 'glucose', '#F2C230']].map(([id, y, t, c]) => `${A.label(90, y - 22, t, { size: 30, anchor: 'start', ls: 0 })}<rect x="90" y="${y}" width="460" height="50" rx="25" fill="#fff" stroke="#0F1B2D" stroke-width="5"/><rect id="${id}" x="95" y="${y + 5}" width="0" height="40" rx="20" fill="${c}"/><text id="${id}-t" x="550" y="${y - 22}" text-anchor="end" font-size="30" fill="#C8102E">0%</text>`).join(''),
      anim(u, lt, q, qa, A) {
        pulse(q, lt); const on = A.seg(u, 0.05, 0.15);
        const move = (d, p, ti, back) => {
          let x, y, o = 1;
          if (!back || p < ti) { const P = pt(q, 'pct', back ? p : p * 1.0); x = P.x; y = P.y; if (!back && p > 0.93) o = 0; }
          else { const P = pt(q, 'pct', ti), k = Math.min(1, (p - ti) / 0.22); x = P.x; y = A.lerp(P.y, 492, k); if (k >= 1) o = 0; }
          d.setAttribute('cx', x); d.setAttribute('cy', y); A.op(d, on * o);
        };
        qa('.rw').forEach((d, i) => move(d, (lt * 0.22 + i / 9) % 1, 0.2 + 0.08 * (i % 6), i % 3 !== 2));
        qa('.rg').forEach((d, i) => move(d, (lt * 0.22 + i / 3 + 0.05) % 1, 0.25 + 0.15 * i, true));
        const m1 = 65 * A.seg(u, 0.15, 0.6), m2 = 100 * A.seg(u, 0.15, 0.6);
        q('#m1').setAttribute('width', 4.5 * m1); q('#m2').setAttribute('width', 4.5 * m2);
        q('#m1-t').textContent = `about ${Math.round(m1)}%`; q('#m2-t').textContent = m2 > 99.5 ? 'all of it' : `${Math.round(m2)}%`;
      } },
    { kicker: 'Step 3 · Loop of Henle', badge: 'Concentrates', d: 7,
      caption: 'The loop lets water out going down and pumps salt out coming up. That builds a <r>salty zone</r> that helps concentrate urine.',
      art: (A) => base(A, ['loop'], `<linearGradient id="nephsalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBDDE2" stop-opacity="0"/><stop offset="1" stop-color="#F4B6C1"/></linearGradient>
          <rect id="zone" x="470" y="760" width="440" height="520" rx="30" fill="url(#nephsalt)" opacity="0"/>`)
        + dots(8, 'wd', 10, '#5AA9E6', '#2B6CB0') + dots(8, 'sd', 9, '#fff', '#B8901A')
        + A.label(300, 960, 'LOOP OF HENLE', { size: 26, fill: '#0F1B2D' })
        + A.chip(470, 780, 'water out', { fill: '#2B6CB0', id: 'c1', size: 28 })
        + A.chip(830, 780, 'salt out', { fill: '#B8901A', id: 'c2', size: 28 })
        + A.chip(420, 1250, 'saltier deep down', { fill: '#C8102E', id: 'c3', size: 28 }),
      anim(u, lt, q, qa, A) {
        pulse(q, lt); A.op(q('#zone'), A.seg(u, 0.2, 0.75));
        qa('.wd').forEach((d, i) => { const k = (lt * 0.5 + i / 8) % 1, y = 840 + (i * 47) % 320; d.setAttribute('cx', 640 - 85 * k); d.setAttribute('cy', y); A.op(d, A.seg(u, 0.1, 0.2) * (1 - k)); });
        qa('.sd').forEach((d, i) => { const k = (lt * 0.5 + i / 8 + 0.3) % 1, y = 860 + (i * 53) % 300; d.setAttribute('cx', 720 + 100 * k); d.setAttribute('cy', y); A.op(d, A.seg(u, 0.3, 0.4) * (1 - k)); });
        A.op(q('#c1'), A.seg(u, 0.12, 0.22)); A.op(q('#c2'), A.seg(u, 0.32, 0.42)); A.op(q('#c3'), A.seg(u, 0.6, 0.7));
      } },
    { kicker: 'Step 4 · Secretion and hormones', badge: 'Fine-tuning', d: 8,
      caption: '<r>Aldosterone</r> keeps Na⁺ and secretes K⁺. <r>ADH</r> opens water channels in the collecting duct, so urine gets concentrated.',
      art: (A) => base(A, ['dct', 'cd']) + `<path d="M700,560 C780,540 860,575 905,545" fill="none" stroke="#C8102E" stroke-width="16" stroke-linecap="round" opacity=".85"/>`
        + dots(5, 'na', 9, '#fff', '#B8901A') + dots(5, 'kk', 10, '#7A4FB5', '#4B2C7A') + dots(8, 'wa', 10, '#5AA9E6', '#2B6CB0') + dots(8, 'ur', 8, '#E0A800')
        + A.chip(790, 480, 'aldosterone', { fill: '#0F1B2D', id: 'c1', size: 28 })
        + `<g id="c3">${[['#fff', '#B8901A', 'Na⁺ back to the blood'], ['#7A4FB5', '#4B2C7A', 'K⁺ into the urine'], ['#5AA9E6', '#2B6CB0', 'water back (ADH)']].map(([f, st, t], i) => `<circle cx="110" cy="${880 + i * 70}" r="15" fill="${f}" stroke="${st}" stroke-width="4"/>${A.label(145, 891 + i * 70, t, { size: 30, anchor: 'start', ls: 0 })}`).join('')}</g>`
        + A.cup(190, 1200, 0.6, 'uc') + A.label(260, 1210, 'less, darker urine', { size: 30, anchor: 'start', ls: 0, id: 'c4' })
        + A.chip(830, 900, 'ADH', { fill: '#C8102E', id: 'c2', size: 30 })
        + A.label(1010, 1345, 'COLLECTING DUCT', { size: 22, anchor: 'end' }),
      anim(u, lt, q, qa, A) {
        pulse(q, lt); const a1 = A.seg(u, 0.08, 0.18), a2 = A.seg(u, 0.45, 0.55);
        qa('.na').forEach((d, i) => { const k = (lt * 0.5 + i / 5) % 1, P = pt(q, 'dct', 0.2 + 0.15 * i); d.setAttribute('cx', P.x); d.setAttribute('cy', A.lerp(P.y, 565, k)); A.op(d, a1 * (1 - k)); });
        qa('.kk').forEach((d, i) => { const k = (lt * 0.5 + i / 5 + 0.5) % 1, P = pt(q, 'dct', 0.28 + 0.15 * i); d.setAttribute('cx', P.x); d.setAttribute('cy', A.lerp(560, P.y, k)); A.op(d, A.seg(u, 0.2, 0.3) * (1 - k * k)); });
        qa('.wa').forEach((d, i) => { const k = (lt * 0.5 + i / 8) % 1, y = 980 + (i * 41) % 280; d.setAttribute('cx', 940 - 90 * k); d.setAttribute('cy', y); A.op(d, a2 * (1 - k)); });
        qa('.ur').forEach((d, i) => { const k = (lt * 0.35 + i / 8) % 1; d.setAttribute('cx', 940); d.setAttribute('cy', 470 + 820 * k); A.op(d, A.seg(u, 0.5, 0.6)); });
        const c = A.seg(u, 0.5, 0.9); q('#t-cd').setAttribute('stroke', `rgb(${Math.round(A.lerp(247, 224, c))},${Math.round(A.lerp(212, 160, c))},${Math.round(A.lerp(92, 0, c))})`);
        A.op(q('#c1'), a1); A.op(q('#c3'), A.seg(u, 0.15, 0.25)); A.op(q('#c2'), a2); A.op(q('#c4'), A.seg(u, 0.6, 0.7));
        A.setFill(q, 'uc', 0.6 - 0.3 * c); q('#uc-fill').setAttribute('fill', `rgb(${Math.round(A.lerp(247, 214, c))},${Math.round(A.lerp(212, 140, c))},${Math.round(A.lerp(92, 0, c))})`);
      } },
    { kicker: 'Nursing · Key numbers', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Urine output', 'At least 0.5 mL/kg/h', 'About 30 mL/h for an adult. Report less.'],
        ['GFR', 'How well the filter works', 'An eGFR of 90 or higher is normal. Under 60 for 3 months or more points to CKD.'],
        ['Creatinine', 'Best routine lab for the filter', 'Rises when the GFR falls. Watch the trend.'],
        ['Protein or blood in urine', 'Leaky filter', 'Points to glomerular damage. Report it.']],
      trap: 'creatinine and GFR move in opposite directions. Creatinine up means GFR down.' },
    { kind: 'end', d: 4 },
  ],
};
