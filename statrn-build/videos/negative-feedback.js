// Negative feedback: hypothalamus -> pituitary -> thyroid, and the brake
const box = (y, text, id) => `<g id="${id}"><rect x="380" y="${y - 45}" width="320" height="90" rx="45" fill="#0F1B2D"/><text x="540" y="${y + 13}" text-anchor="middle" font-size="36" fill="#fff">${text}</text></g>`;
const thyroid = (id = 'thy') => `<g id="${id}"><ellipse cx="485" cy="1040" rx="55" ry="85" fill="#E0485E" stroke="#0F1B2D" stroke-width="6"/><ellipse cx="595" cy="1040" rx="55" ry="85" fill="#E0485E" stroke="#0F1B2D" stroke-width="6"/><rect x="515" y="1050" width="50" height="34" fill="#E0485E" stroke="#0F1B2D" stroke-width="5"/><rect x="519" y="1053" width="42" height="28" fill="#E0485E"/></g>`;
const dots = (n, cls, r, fill, stroke) => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const base = (A) => `${A.brain(215, 500, 0.42, 'br')}
  ${box(500, 'Hypothalamus', 'hy')}${box(780, 'Pituitary', 'pi')}${thyroid()}
  ${A.label(680, 1050, 'THYROID', { size: 26, anchor: 'start' })}
  ${A.arrow(540, 550, 540, 728, { w: 8, id: 'a1' })}${A.chip(640, 640, 'TRH', { fill: '#B8901A', size: 28 })}
  ${A.arrow(540, 830, 540, 948, { w: 8, id: 'a2' })}${A.chip(640, 890, 'TSH', { fill: '#2B6CB0', size: 28 })}
  ${A.arrow(540, 1130, 540, 1222, { w: 8, id: 'a3' })}${A.chip(540, 1265, 'T₃ + T₄', { fill: '#C8102E', size: 32, id: 'th' })}
  ${dots(4, 'h1', 11, '#F2C230', '#B8901A')}${dots(4, 'h2', 11, '#5AA9E6', '#2B6CB0')}${dots(4, 'h3', 11, '#E0485E', '#8E0E1E')}`;
// rate: how strongly each level fires (0..1)
const flow = (qa, lt, r1, r2, r3, A) => {
  const run = (cls, y0, y1, r) => qa(cls).forEach((d, i) => { const k = (lt * 0.6 + i / 4) % 1; d.setAttribute('cx', 540 + (i % 2 ? 14 : -14)); d.setAttribute('cy', A.lerp(y0, y1, k)); A.op(d, i / 4 < r ? 1 - k * k * 0.5 : 0); });
  run('.h1', 555, 720, r1); run('.h2', 835, 940, r2); run('.h3', 1130, 1215, r3);
};
const gauge = (A, x, id, name) => `<rect x="${x - 32}" y="700" width="64" height="480" rx="20" fill="#fff" stroke="#0F1B2D" stroke-width="5"/>
  <rect id="${id}" x="${x - 24}" y="940" width="48" height="232" rx="14" fill="#5AA9E6"/>
  <line x1="${x - 44}" y1="940" x2="${x + 44}" y2="940" stroke="#8A93A3" stroke-width="4" stroke-dasharray="8 6"/>
  ${A.label(x, 1228, name, { size: 30, ls: 0 })}<text id="${id}-t" x="${x}" y="672" text-anchor="middle" font-size="28" fill="#C8102E"></text>`;
const setG = (q, id, lv) => { const h = 464 * lv; q('#' + id).setAttribute('y', 1176 - h); q('#' + id).setAttribute('height', h); q('#' + id).setAttribute('fill', lv > 0.62 ? '#C8102E' : lv < 0.38 ? '#7A4FB5' : '#5AA9E6'); q('#' + id + '-t').textContent = lv > 0.62 ? 'HIGH' : lv < 0.38 ? 'LOW' : ''; };
const broken = (x, y, id, r = 60) => `<g id="${id}" opacity="0"><line x1="${x - r}" y1="${y - r}" x2="${x + r}" y2="${y + r}" stroke="#C8102E" stroke-width="16" stroke-linecap="round"/><line x1="${x + r}" y1="${y - r}" x2="${x - r}" y2="${y + r}" stroke="#C8102E" stroke-width="16" stroke-linecap="round"/></g>`;

export default {
  title: 'Negative<br>feedback', titleLines: 2, titleKicker: 'a&p in motion', sub: 'How hormones switch themselves off', sub2: 'The thyroid loop, step by step',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · The chain', badge: 'Thyroid example', d: 8,
      caption: 'The hypothalamus sends <r>TRH</r> to the pituitary. The pituitary sends <r>TSH</r> to the thyroid, which makes T₃ and T₄.',
      art: (A) => base(A),
      anim(u, lt, q, qa, A) {
        const s1 = A.seg(u, 0.05, 0.15), s2 = A.seg(u, 0.3, 0.4), s3 = A.seg(u, 0.55, 0.65);
        A.op(q('#a1'), 0.25 + 0.75 * s1); A.op(q('#a2'), 0.25 + 0.75 * s2); A.op(q('#a3'), 0.25 + 0.75 * s3); A.op(q('#th'), 0.25 + 0.75 * s3);
        flow(qa, lt, s1, s2, s3, A); const p = 1 + 0.04 * Math.sin(lt * 5) * s3; q('#thy').setAttribute('transform', `translate(540 1040) scale(${p}) translate(-540 -1040)`);
      } },
    { kicker: 'Step 2 · The brake', badge: 'Negative feedback', d: 8,
      caption: 'When T₃ and T₄ are high enough, they tell the hypothalamus and pituitary to <r>slow down</r>. That’s negative feedback.',
      art: (A) => base(A) + `<g id="fbk" fill="none" stroke="#C8102E" stroke-width="8" stroke-dasharray="20 14">
          <path id="f1" d="M650,1265 C940,1260 940,800 712,782"/><path id="f2" d="M650,1265 C1010,1250 1010,520 712,502"/></g>
        ${A.arrow(752, 786, 708, 782, { c: '#C8102E', w: 8, id: 'h1a' })}${A.arrow(752, 506, 708, 502, { c: '#C8102E', w: 8, id: 'h2a' })}
        <g id="m1"><circle cx="876" cy="1030" r="30" fill="#C8102E"/><rect x="862" y="1025" width="28" height="10" fill="#fff"/></g>
        <g id="m2"><circle cx="929" cy="885" r="30" fill="#C8102E"/><rect x="915" y="880" width="28" height="10" fill="#fff"/></g>
        ${A.chip(212, 1000, 'like a thermostat', { fill: '#5B6676', size: 26, id: 'tm' })}${A.label(212, 1070, 'warm enough = heat off', { size: 22, ls: 0, fill: '#5B6676', id: 'tm2' })}`,
      anim(u, lt, q, qa, A) {
        const fb = A.seg(u, 0.2, 0.45), slow = A.seg(u, 0.5, 0.8);
        A.op(q('#fbk'), fb); q('#fbk').setAttribute('stroke-dashoffset', -lt * 40); ['#h1a', '#h2a', '#m1', '#m2'].forEach((s) => A.op(q(s), A.seg(u, 0.4, 0.5)));
        flow(qa, lt, 1 - 0.75 * slow, 1 - 0.75 * slow, 1 - 0.5 * slow, A);
        const s = 1 + 0.12 * A.seg(u, 0.05, 0.25); q('#th').setAttribute('transform', `translate(540 1265) scale(${s}) translate(-540 -1265)`);
        A.op(q('#a1'), 1 - 0.6 * slow); A.op(q('#a2'), 1 - 0.6 * slow); A.op(q('#tm'), A.seg(u, 0.55, 0.65)); A.op(q('#tm2'), A.seg(u, 0.6, 0.7));
      } },
    { kicker: 'Step 3 · Primary problem', badge: 'The gland fails', d: 7.5,
      caption: 'Primary: the <r>thyroid itself</r> fails. T₄ stays low, so there is no brake and TSH goes high.',
      art: (A) => base(A) + broken(540, 1040, 'x1') + gauge(A, 120, 'gT', 'TSH') + gauge(A, 250, 'g4', 'T₄'),
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.35), r = A.seg(u, 0.3, 0.7);
        A.op(q('#x1'), k); q('#thy').style.filter = `saturate(${1 - 0.8 * k})`;
        flow(qa, lt, 0.5 + 0.5 * r, 0.5 + 0.5 * r, 1 - 0.75 * k, A);
        setG(q, 'g4', 0.5 - 0.3 * k); setG(q, 'gT', 0.5 + 0.4 * r);
      } },
    { kicker: 'Step 4 · Secondary problem', badge: 'The pituitary fails', d: 7.5,
      caption: 'Secondary: the <r>pituitary</r> fails. TSH is low, so the thyroid gets no push and T₄ is low too.',
      art: (A) => base(A) + broken(755, 780, 'x2', 34) + gauge(A, 120, 'gT', 'TSH') + gauge(A, 250, 'g4', 'T₄'),
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.35), r = A.seg(u, 0.3, 0.65);
        A.op(q('#x2'), k); q('#pi rect').setAttribute('fill', k > 0.5 ? '#5B6676' : '#0F1B2D');
        flow(qa, lt, 1, 1 - 0.75 * k, 1 - 0.75 * r, A);
        setG(q, 'gT', 0.5 - 0.3 * k); setG(q, 'g4', 0.5 - 0.3 * r);
      } },
    { kicker: 'Labs · Read the pattern', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Primary hypothyroidism', 'Gland fails', 'TSH high, free T₄ low. The most common pattern.'],
        ['Hyperthyroidism (Graves)', 'Gland overworks', 'Free T₄ high, so feedback pushes TSH low.'],
        ['Secondary hypothyroidism', 'Pituitary fails', 'TSH low or normal, free T₄ low.'],
        ['Long-term steroids', 'Same brake, adrenal loop', 'They shut down the body’s own cortisol. Taper; never stop suddenly.']],
      trap: 'a high TSH usually means an underactive thyroid, not an overactive one.' },
    { kind: 'end', d: 4 },
  ],
};
