// Blood flow through the heart: body -> right side -> lungs -> left side -> body
const BLU = '#2B6CB0', RED = '#C8102E';
// one loop: body, vena cava, RA, tricuspid, RV, pulmonary valve, lungs, pulmonary veins, LA, mitral, LV, aortic valve, aorta, body
const P = [[540, 1300], [120, 1300], [120, 790], [310, 790], [310, 1040], [500, 1040], [500, 590], [580, 590], [580, 790], [770, 790], [770, 1040], [960, 1040], [960, 1300], [540, 1300]];
const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
const TOT = L[L.length - 1];
const at = (f) => { const d = f * TOT; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; };
const fr = (pt) => L[P.findIndex((p, i) => i > 0 && p[0] === pt[0] && p[1] === pt[1])] / TOT;
const LUNG = (L[6] + 40) / TOT; // past the lungs = oxygen-rich
const ptsStr = (a, b) => P.slice(a, b + 1).map((p) => p.join(',')).join(' ');
const valve = (x, y, t, id) => `<g id="${id}"><rect x="${x - t.length * 7.6 - 18}" y="${y - 22}" width="${t.length * 15.2 + 36}" height="44" rx="22" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="25" fill="#0F1B2D">${t}</text></g>`;
const base = (A) => `${A.lungs(540, 560, 0.5, 'lu')}
  <rect x="180" y="690" width="260" height="190" rx="34" fill="#DCE8F7" stroke="${BLU}" stroke-width="7"/>
  <rect x="180" y="900" width="260" height="270" rx="40" fill="#DCE8F7" stroke="${BLU}" stroke-width="7" id="rv"/>
  <rect x="640" y="690" width="260" height="190" rx="34" fill="#FBDDE2" stroke="${RED}" stroke-width="7"/>
  <rect x="640" y="900" width="260" height="270" rx="40" fill="#FBDDE2" stroke="${RED}" stroke-width="16" id="lv"/>
  <polyline points="${ptsStr(0, 6)}" fill="none" stroke="${BLU}" stroke-width="16" stroke-opacity=".35" stroke-linejoin="round"/>
  <polyline points="${ptsStr(6, 13)}" fill="none" stroke="${RED}" stroke-width="16" stroke-opacity=".35" stroke-linejoin="round"/>
  ${A.label(310, 735, 'RIGHT ATRIUM', { size: 20, fill: BLU, ls: 2 })}${A.label(310, 1140, 'RIGHT VENTRICLE', { size: 20, fill: BLU, ls: 2 })}
  ${A.label(770, 735, 'LEFT ATRIUM', { size: 20, fill: RED, ls: 2 })}${A.label(770, 1140, 'LEFT VENTRICLE', { size: 20, fill: RED, ls: 2 })}
  ${valve(310, 890, 'tricuspid', 'v1')}${valve(530, 1040, 'pulmonary', 'v2')}${valve(770, 890, 'mitral', 'v3')}${valve(930, 1040, 'aortic', 'v4')}
  ${Array.from({ length: 7 }, () => '<circle class="bd" r="17" stroke="#0F1B2D" stroke-width="3"/>').join('')}
  <g><rect x="440" y="1270" width="200" height="64" rx="32" fill="#0F1B2D"/><text x="540" y="1313" text-anchor="middle" font-size="30" fill="#fff">BODY</text></g>`;
// dots move along fraction a..b of the loop
const flow = (qa, lt, a, b, on = 1) => qa('.bd').forEach((d, i) => { const f = a + (b - a) * ((lt * 0.16 + i / 7) % 1); const [x, y] = at(f); d.setAttribute('cx', x); d.setAttribute('cy', y); d.setAttribute('fill', f > LUNG ? RED : BLU); d.setAttribute('opacity', on); });
const hi = (q, A, ids, u) => ['#v1', '#v2', '#v3', '#v4'].forEach((id) => A.op(q(id), ids.includes(id) ? 1 : 0.3));
export default {
  title: '<span style="font-size:140px;letter-spacing:-4px">Blood flow<br>in the heart</span>', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Right side, lungs, left side', sub2: 'Four chambers, four valves, in order',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Right side', badge: 'Oxygen-poor', d: 8,
      caption: 'Oxygen-poor blood comes back through the <r>vena cava</r> into the right atrium, then through the tricuspid valve.',
      art: (A) => base(A) + A.chip(120, 1210, 'vena cava', { fill: BLU, id: 'c1', size: 24, anchor: 'start' }),
      anim(u, lt, q, qa, A) { flow(qa, lt, 0, fr(P[4]) + 0.02); hi(q, A, ['#v1'], u); A.op(q('#c1'), A.seg(u, 0.05, 0.15)); } },
    { kicker: 'Step 2 · To the lungs', badge: 'Pick up O₂', d: 8,
      caption: 'The right ventricle pumps it through the <r>pulmonary valve</r> to the lungs. It drops off CO₂ and picks up O₂.',
      art: (A) => base(A) + A.chip(250, 500, 'CO₂ out', { fill: '#5B6676', id: 'c1', size: 26 }) + A.chip(830, 500, 'O₂ in', { fill: RED, id: 'c2', size: 26 }),
      anim(u, lt, q, qa, A) {
        flow(qa, lt, fr(P[4]) - 0.03, fr(P[8])); hi(q, A, ['#v2'], u);
        const b = 1 + 0.06 * Math.sin(lt * 3); q('#lu').setAttribute('transform', `translate(540 560) scale(${0.5 * b})`);
        A.op(q('#c1'), A.seg(u, 0.3, 0.4)); A.op(q('#c2'), A.seg(u, 0.45, 0.55));
      } },
    { kicker: 'Step 3 · Left side', badge: 'Oxygen-rich', d: 9,
      caption: 'Oxygen-rich blood enters the left atrium, passes the <r>mitral valve</r>, and leaves the left ventricle through the <r>aortic valve</r>.',
      art: (A) => base(A) + A.chip(960, 1210, 'aorta', { fill: RED, id: 'c1', size: 24, anchor: 'end' }) + A.chip(1000, 650, 'thickest wall', { fill: '#0F1B2D', id: 'c2', size: 24, anchor: 'end' }),
      anim(u, lt, q, qa, A) {
        flow(qa, lt, fr(P[7]), 1); hi(q, A, ['#v3', '#v4'], u);
        const s = 1 + 0.03 * Math.max(0, Math.sin(lt * 6)); q('#lv').setAttribute('transform', `translate(770 1035) scale(${s}) translate(-770 -1035)`);
        A.op(q('#c1'), A.seg(u, 0.4, 0.5)); A.op(q('#c2'), A.seg(u, 0.2, 0.3));
      } },
    { kicker: 'Why it matters · Heart failure', d: 8,
      caption: 'Left side fails: blood backs up into the <r>lungs</r>. Right side fails: it backs up into the <r>body</r>.',
      art: (A) => base(A) + `<g id="fl" opacity="0"><ellipse cx="490" cy="630" rx="40" ry="26" fill="#5AA9E6" opacity=".8"/><ellipse cx="590" cy="630" rx="40" ry="26" fill="#5AA9E6" opacity=".8"/></g>`
        + A.chip(250, 500, 'crackles', { fill: RED, id: 'c1', size: 26 }) + A.chip(830, 500, 'short of breath', { fill: RED, id: 'c2', size: 24 })
        + A.chip(240, 1240, 'edema', { fill: BLU, id: 'c3', size: 26 }) + A.chip(820, 1240, 'JVD', { fill: BLU, id: 'c4', size: 26 }),
      anim(u, lt, q, qa, A) {
        flow(qa, lt, 0, 1, 0.35); hi(q, A, [], u);
        const l = A.seg(u, 0.05, 0.35); q('#lv').style.filter = `grayscale(${l})`; A.op(q('#fl'), l); A.op(q('#c1'), A.seg(u, 0.2, 0.3)); A.op(q('#c2'), A.seg(u, 0.3, 0.4));
        const r = A.seg(u, 0.5, 0.8); q('#rv').style.filter = `grayscale(${r})`; A.op(q('#c3'), A.seg(u, 0.6, 0.7)); A.op(q('#c4'), A.seg(u, 0.7, 0.8));
      } },
    { kicker: 'Key facts · Valves in order', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['1. Tricuspid', 'Right atrium to right ventricle', '“Tri before you bi”: tricuspid is on the right.'],
        ['2. Pulmonary', 'Right ventricle to lungs', 'Opens into the pulmonary trunk.'],
        ['3. Mitral (bicuspid)', 'Left atrium to left ventricle', 'Two cusps, on the left side.'],
        ['4. Aortic', 'Left ventricle to aorta', 'The thick left ventricle pumps to the body.']],
      trap: 'pulmonary arteries carry oxygen-poor blood. Pulmonary veins carry oxygen-rich blood.' },
    { kind: 'end', d: 4 },
  ],
};
