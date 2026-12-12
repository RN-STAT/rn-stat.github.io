// Hemostasis: spasm, plug, fibrin glue, then dissolve
const CY = 840, W0 = 120, G0 = 470, G1 = 610;
const wOf = (x, pinch) => W0 - pinch * 55 * Math.exp(-Math.pow((x - 540) / 210, 2));
const pts = (x0, x1, pinch, sign) => { const a = []; for (let x = x0; x <= x1; x += 10) a.push(`${x},${(CY + sign * wOf(x, pinch)).toFixed(1)}`); return a.join(' '); };
const base = (A) => `<rect x="60" y="430" width="960" height="230" rx="30" fill="#FCEBD9"/>${A.label(90, 480, 'TISSUE', { size: 24, anchor: 'start', fill: '#9E6B3A' })}
  <polygon id="lum" fill="#FBDDE2"/>
  <polyline id="wt1" fill="none" stroke="#C8102E" stroke-width="26" stroke-linecap="round"/><polyline id="wt2" fill="none" stroke="#C8102E" stroke-width="26" stroke-linecap="round"/>
  <polyline id="wb" fill="none" stroke="#C8102E" stroke-width="26" stroke-linecap="round"/>
  <g id="col"><rect x="${G0 - 12}" width="16" height="34" rx="6" fill="#E0B800" stroke="#8A6A00" stroke-width="3"/><rect x="${G1 - 4}" width="16" height="34" rx="6" fill="#E0B800" stroke="#8A6A00" stroke-width="3"/></g>
  ${Array.from({ length: 16 }, () => `<ellipse class="rbc" rx="24" ry="13" fill="#C8102E" stroke="#8E0E1E" stroke-width="3"/>`).join('')}
  ${Array.from({ length: 8 }, () => `<ellipse class="lk" rx="22" ry="12" fill="#C8102E" stroke="#8E0E1E" stroke-width="3" opacity="0"/>`).join('')}
  ${A.label(1000, 1010, 'BLOOD VESSEL', { size: 24, anchor: 'end', fill: '#C8102E' })}`;
const vessel = (q, pinch) => {
  const top = pts(60, G0, pinch, -1) + ' ' + pts(G1, 1020, pinch, -1);
  q('#wt1').setAttribute('points', pts(60, G0, pinch, -1)); q('#wt2').setAttribute('points', pts(G1, 1020, pinch, -1)); q('#wb').setAttribute('points', pts(60, 1020, pinch, 1));
  q('#lum').setAttribute('points', `${pts(60, 1020, pinch, -1)} ${pts(60, 1020, pinch, 1).split(' ').reverse().join(' ')}`);
  const yt = CY - wOf(540, pinch); q('#col').querySelectorAll('rect').forEach((r) => r.setAttribute('y', yt - 17)); return yt;
};
// flow: speed, leak strength 0..1; stopAtPlug: cells pile left of nothing (normal flow)
const flow = (qa, lt, pinch, speed, leak, A, yt) => {
  qa('.rbc').forEach((r, i) => { const x = 60 + ((i * 61 + lt * speed) % 960), w = wOf(x, pinch) - 30; r.setAttribute('cx', x); r.setAttribute('cy', CY + (((i * 37) % 100) / 50 - 1) * w * 0.8); });
  qa('.lk').forEach((d, i) => { const k = (lt * 0.6 + i / 8) % 1; d.setAttribute('cx', 540 + (i % 2 ? 1 : -1) * (10 + 120 * k * ((i % 4) / 4 + 0.3))); d.setAttribute('cy', yt - 10 - 190 * k); A.op(d, leak * (1 - k)); });
};
const PL = Array.from({ length: 17 }, (_, i) => { const row = i < 6 ? 0 : i < 12 ? 1 : 2, c = i < 6 ? i : i < 12 ? i - 6 : i - 12; return [row === 1 ? 484 + c * 28 : row === 2 ? 498 + c * 30 : 470 + c * 28 + 2, row]; });
const plates = () => PL.map(() => `<g class="pl"><circle r="18" fill="#B48ADB" stroke="#5B2F8F" stroke-width="4"/></g>`).join('');
const placePlates = (qa, A, u, yt, k0 = -1) => qa('.pl').forEach((p, i) => {
  const [tx, row] = PL[i], ty = yt + 16 - row * 28, sx = 80 + i * 22, sy = CY + ((i * 41) % 120 - 60);
  const k = k0 >= 0 ? k0 : A.seg(u, 0.12 + i * 0.035, 0.3 + i * 0.035);
  p.setAttribute('transform', `translate(${A.lerp(sx, tx, k)} ${A.lerp(sy, ty, k)}) scale(${1 + 0.15 * k})`);
});
const MESH = ['M450,690 L630,790', 'M450,790 L630,690', 'M445,740 L635,740', 'M500,672 L580,800', 'M580,672 L500,800', 'M440,715 C520,660 560,820 640,750', 'M455,765 C520,800 570,680 630,715'];
const mesh = () => `<g id="mesh">${MESH.map((d) => `<path class="fb" d="${d}" pathLength="1" fill="none" stroke="#F2C230" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 1"/>`).join('')}</g>`;

export default {
  title: '<span style="font-size:166px;letter-spacing:-5px">Hemostasis</span>', titleLines: 1, titleKicker: 'a&p in motion', sub: 'How bleeding stops', sub2: 'Spasm, plug, fibrin, dissolve',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Vascular spasm', badge: 'Squeeze', d: 7,
      caption: 'The injured vessel <r>squeezes down</r> right away to cut blood flow to the area.',
      art: (A) => base(A) + A.chip(540, 1110, 'vessel narrows', { fill: '#0F1B2D', id: 'c1', size: 30 }) + A.chip(820, 560, 'bleeding', { fill: '#C8102E', id: 'c2', size: 28 }),
      anim(u, lt, q, qa, A) {
        const p = A.seg(u, 0.2, 0.6), yt = vessel(q, p); flow(qa, lt, p, 200 - 110 * p, 1 - 0.55 * p, A, yt);
        A.op(q('#c2'), A.seg(u, 0.03, 0.12)); A.op(q('#c1'), A.seg(u, 0.4, 0.5));
      } },
    { kicker: 'Step 2 · Platelet plug', badge: 'Sticky', d: 7.5,
      caption: 'Platelets stick to the exposed <r>collagen</r>, get sticky, and pile up into a plug.',
      art: (A) => base(A) + plates() + A.chip(820, 560, 'exposed collagen', { fill: '#8A6A00', id: 'c1', size: 28 }) + A.chip(540, 1110, 'platelets pile up', { fill: '#5B2F8F', id: 'c2', size: 30 }),
      anim(u, lt, q, qa, A) {
        const yt = vessel(q, 0.5); flow(qa, lt, 0.5, 110, 0.5 * (1 - A.seg(u, 0.3, 0.75)), A, yt); placePlates(qa, A, u, yt);
        q('#col').style.filter = `drop-shadow(0 0 ${10 * A.seg(u, 0.05, 0.15)}px #F2C230)`; A.op(q('#c1'), A.seg(u, 0.05, 0.15)); A.op(q('#c2'), A.seg(u, 0.45, 0.55));
      } },
    { kicker: 'Step 3 · Coagulation', badge: 'Fibrin glue', d: 8,
      caption: 'Clotting factors make <r>thrombin</r>. Thrombin turns fibrinogen into <r>fibrin</r>, a mesh that locks the plug in place.',
      art: (A) => base(A) + plates() + mesh() + A.label(540, 1040, 'CLOTTING FACTOR CASCADE', { size: 24, fill: '#5B6676' })
        + A.chip(290, 1110, 'prothrombin', { fill: '#5B6676', id: 'r1', size: 28 }) + A.arrow(420, 1110, 520, 1110, { id: 'r2', w: 7 }) + A.chip(650, 1110, 'thrombin', { fill: '#C8102E', id: 'r3', size: 28 })
        + A.chip(290, 1220, 'fibrinogen', { fill: '#5B6676', id: 'r4', size: 28 }) + A.arrow(420, 1220, 520, 1220, { id: 'r5', w: 7 }) + A.chip(650, 1220, 'fibrin', { fill: '#B8901A', id: 'r6', size: 28 }),
      anim(u, lt, q, qa, A) {
        const yt = vessel(q, 0.4); flow(qa, lt, 0.4, 130, 0, A, yt); placePlates(qa, A, u, yt, 1);
        [['#r1', 0.05], ['#r2', 0.15], ['#r3', 0.2], ['#r4', 0.32], ['#r5', 0.42], ['#r6', 0.47]].forEach(([s, t]) => A.op(q(s), A.seg(u, t, t + 0.08)));
        qa('.fb').forEach((f, i) => f.setAttribute('stroke-dashoffset', 1 - A.seg(u, 0.5 + i * 0.05, 0.62 + i * 0.05)));
      } },
    { kicker: 'Step 4 · Fibrinolysis', badge: 'Clean-up', d: 6.5,
      caption: 'Once the vessel heals, <r>plasmin</r> breaks the clot down. That’s fibrinolysis.',
      art: (A) => base(A) + `<rect id="heal" x="${G0 - 6}" width="${G1 - G0 + 12}" height="26" rx="10" fill="#C8102E" opacity="0"/>` + plates() + mesh()
        + Array.from({ length: 4 }, () => `<circle class="pm" r="16" fill="#6BBF59" stroke="#2E8B57" stroke-width="4"/>`).join('')
        + A.chip(300, 1110, 'plasmin', { fill: '#2E8B57', id: 'c1', size: 30 }) + A.chip(720, 1110, 'clot dissolves', { fill: '#0F1B2D', id: 'c2', size: 30 }),
      anim(u, lt, q, qa, A) {
        const yt = vessel(q, 0.3 * (1 - A.seg(u, 0.1, 0.5))); flow(qa, lt, 0.3 * (1 - A.seg(u, 0.1, 0.5)), 130 + 70 * A.seg(u, 0.4, 0.8), 0, A, yt);
        const h = q('#heal'); h.setAttribute('y', yt - 13); A.op(h, A.seg(u, 0.05, 0.25));
        const d = A.seg(u, 0.35, 0.8); placePlates(qa, A, u, yt, 1); qa('.pl').forEach((p) => A.op(p, 1 - d)); A.op(q('#mesh'), 1 - d);
        qa('.fb').forEach((f) => f.setAttribute('stroke-dashoffset', 0));
        qa('.pm').forEach((m, i) => { const a = lt * 1.5 + i * 1.57; m.setAttribute('cx', 540 + 110 * Math.cos(a)); m.setAttribute('cy', 730 + 60 * Math.sin(a)); A.op(m, A.seg(u, 0.25, 0.35) * (1 - A.seg(u, 0.85, 0.95))); });
        A.op(q('#c1'), A.seg(u, 0.25, 0.35)); A.op(q('#c2'), A.seg(u, 0.55, 0.65));
      } },
    { kicker: 'Nursing · Key labs', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Platelets', '150,000–400,000/mm³', 'A low count means bleeding risk. Check gums, stool, and urine for blood.'],
        ['PT/INR', 'Monitors warfarin', 'Most patients on warfarin aim for an INR of 2–3.'],
        ['aPTT', 'Monitors IV heparin', 'Used to adjust the heparin drip.'],
        ['Antidotes', 'Heparin vs warfarin', 'Heparin: protamine sulfate. Warfarin: vitamin K.']],
      trap: 'heparin goes with aPTT and protamine. Warfarin goes with PT/INR and vitamin K.' },
    { kind: 'end', d: 4 },
  ],
};
