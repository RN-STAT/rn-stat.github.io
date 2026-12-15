// A&P in motion: membrane transport (diffusion, osmosis, active transport, tonicity)
const NA = '#F2C230', KC = '#7A4FB5', WAT = '#BFE0F5', WATS = '#2B6CB0';
const rnd = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const ion = (cls, c, t) => `<g class="${cls}"><circle r="27" fill="${c}" stroke="#0F1B2D" stroke-width="3"/><text y="9" text-anchor="middle" font-size="24" fill="${c === NA ? '#0F1B2D' : '#fff'}">${t}</text></g>`;
const sion = (x, y, c, t) => `<g transform="translate(${x} ${y})" opacity=".55"><circle r="24" fill="${c}" stroke="#0F1B2D" stroke-width="3"/><text y="8" text-anchor="middle" font-size="21" fill="${c === NA ? '#0F1B2D' : '#fff'}">${t}</text></g>`;
// diffusion: 16 particles start on the left; half end on the right
const DN = 16;
const D0 = Array.from({ length: DN }, (_, i) => [140 + 350 * rnd(i, 1), 580 + 560 * rnd(i, 2)]);
const D1 = Array.from({ length: DN }, (_, i) => (i % 2 ? [590 + 350 * rnd(i, 3), 580 + 560 * rnd(i, 4)] : [140 + 350 * rnd(i, 5), 580 + 560 * rnd(i, 6)]));
// osmosis solute: 3 on the left, 11 on the right (fx = 0..1 across the side, fy = 0..1 depth in the water)
const OL = Array.from({ length: 3 }, (_, i) => [0.2 + 0.3 * i, 0.3 + 0.5 * rnd(i, 7)]);
const OR = Array.from({ length: 11 }, (_, i) => [0.08 + 0.84 * rnd(i, 8), 0.12 + 0.8 * rnd(i, 9)]);
// pump scene
const PX = 540, MY = 850;
const lipids = () => { let s = ''; for (let x = 100; x <= 980; x += 34) { if (Math.abs(x - PX) < 90) continue; s += `<circle cx="${x}" cy="${MY - 28}" r="13" fill="#F4B6C1" stroke="#C8102E" stroke-width="3"/><circle cx="${x}" cy="${MY + 28}" r="13" fill="#F4B6C1" stroke="#C8102E" stroke-width="3"/><line x1="${x}" y1="${MY - 15}" x2="${x}" y2="${MY + 15}" stroke="#C8102E" stroke-width="3"/>`; } return s; };
const NAS = [[470, 1010], [540, 1050], [610, 1010]], NAE = [[420, 610], [540, 560], [660, 610]];
const KS = [[440, 730], [640, 730]], KE = [[480, 1040], [600, 1040]];
const via = (a, b, k, A) => { const m = [PX, MY]; return k < 0.5 ? [A.lerp(a[0], m[0], k * 2), A.lerp(a[1], m[1], k * 2)] : [A.lerp(m[0], b[0], k * 2 - 1), A.lerp(m[1], b[1], k * 2 - 1)]; };
// tonicity
const COLS = [[210, 'isotonic', '#1B6E45', 'same size', 'water in = water out'], [540, 'hypotonic', '#1F5FA8', 'swells', 'water moves in'], [870, 'hypertonic', '#C8102E', 'shrinks', 'water moves out']];
const rbc = (r, cren) => { const n = 28, p = []; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI, rr = r * (1 - (i % 2 ? cren : 0)); p.push(`${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)}`); } return p.join(' '); };

export default {
  title: 'Membrane<br>transport', titleLines: 2, titleKicker: 'a&p in motion', sub: 'How things cross the cell membrane', sub2: 'Diffusion, osmosis, pumps, and tonicity',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Diffusion', badge: 'No energy needed', d: 7,
      caption: 'In <r>diffusion</r>, particles spread from <r>high</r> concentration to <r>low</r>. It needs no energy. O₂ and CO₂ cross this way.',
      art: (A) => `<rect x="100" y="540" width="880" height="640" rx="28" fill="#fff" stroke="#0F1B2D" stroke-width="6"/>
        <line x1="540" y1="540" x2="540" y2="1180" stroke="#C8102E" stroke-width="10" stroke-dasharray="26 22"/>
        ${D0.map(() => `<circle class="ad" r="17" fill="#1F5FA8" stroke="#0F1B2D" stroke-width="3"/>`).join('')}
        ${A.chip(320, 470, 'high', { fill: '#0F1B2D', id: 'a1', size: 30 })}${A.chip(760, 470, 'low', { fill: '#8A93A3', id: 'a2', size: 30 })}
        ${A.chip(320, 470, 'equal', { fill: '#1B6E45', id: 'a3', size: 30 })}${A.chip(760, 470, 'equal', { fill: '#1B6E45', id: 'a4', size: 30 })}
        ${A.arrow(400, 1260, 680, 1260, { c: '#C8102E', w: 10, id: 'a5' })}${A.label(540, 1330, 'HIGH TO LOW · NO ATP', { size: 26, fill: '#C8102E', id: 'a6' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.15, 0.75);
        qa('.ad').forEach((d, i) => { const kk = A.ease(Math.max(0, Math.min(1, k * 1.5 - (i / DN) * 0.5))); d.setAttribute('cx', A.lerp(D0[i][0], D1[i][0], kk) + 7 * Math.sin(lt * 2.2 + i)); d.setAttribute('cy', A.lerp(D0[i][1], D1[i][1], kk) + 7 * Math.cos(lt * 1.9 + i * 2)); });
        const e = A.seg(u, 0.78, 0.88); A.op(q('#a1'), 1 - e); A.op(q('#a2'), 1 - e); A.op(q('#a3'), e); A.op(q('#a4'), e);
        A.op(q('#a5'), A.seg(u, 0.1, 0.2)); A.op(q('#a6'), A.seg(u, 0.1, 0.2));
      } },
    { kicker: 'Step 2 · Osmosis', badge: 'Water follows solute', d: 8,
      caption: '<r>Osmosis</r> is water crossing a membrane toward the side with <r>more solute</r>. The solute cannot cross, so the water moves.',
      art: (A) => `<rect id="bwl" x="160" y="850" width="380" height="350" fill="${WAT}"/><rect id="bwr" x="540" y="850" width="380" height="350" fill="${WAT}"/>
        <path d="M160,560 L160,1200 L920,1200 L920,560" fill="none" stroke="#0F1B2D" stroke-width="8" stroke-linejoin="round"/>
        <line x1="540" y1="600" x2="540" y2="1200" stroke="#C8102E" stroke-width="10" stroke-dasharray="26 22"/>
        ${OL.map(() => `<circle class="bl" r="20" fill="${KC}" stroke="#0F1B2D" stroke-width="3"/>`).join('')}${OR.map(() => `<circle class="br" r="20" fill="${KC}" stroke="#0F1B2D" stroke-width="3"/>`).join('')}
        ${Array.from({ length: 4 }, () => `<g class="bw" opacity="0"><path d="M-30,0 L14,0" stroke="${WATS}" stroke-width="9" stroke-linecap="round"/><path d="M30,0 L8,-14 L8,14Z" fill="${WATS}"/></g>`).join('')}
        ${A.chip(350, 500, 'less solute', { fill: '#8A93A3', id: 'b1', size: 28 })}${A.chip(730, 500, 'more solute', { fill: KC, id: 'b2', size: 28 })}
        ${A.label(350, 1260, 'LEVEL FALLS', { size: 24, fill: '#5B6676', id: 'b3' })}${A.label(730, 1260, 'LEVEL RISES', { size: 24, fill: WATS, id: 'b4' })}
        ${A.chip(540, 1330, 'water moves, solute stays', { fill: WATS, id: 'b5', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.2, 0.8), yl = 850 + 150 * k, yr = 850 - 170 * k;
        q('#bwl').setAttribute('y', yl); q('#bwl').setAttribute('height', 1200 - yl); q('#bwr').setAttribute('y', yr); q('#bwr').setAttribute('height', 1200 - yr);
        qa('.bl').forEach((d, i) => { d.setAttribute('cx', 190 + 320 * OL[i][0] + 5 * Math.sin(lt * 2 + i)); d.setAttribute('cy', yl + 30 + (1140 - yl) * OL[i][1]); });
        qa('.br').forEach((d, i) => { d.setAttribute('cx', 570 + 320 * OR[i][0] + 5 * Math.sin(lt * 2 + i * 3)); d.setAttribute('cy', yr + 30 + (1140 - yr) * OR[i][1]); });
        const on = A.seg(u, 0.15, 0.22) * (1 - A.seg(u, 0.8, 0.88));
        qa('.bw').forEach((g, i) => { const t = (lt * 0.7 + i / 4) % 1; g.setAttribute('transform', `translate(${A.lerp(470, 610, t)} ${1030 + i * 42})`); A.op(g, on * Math.sin(Math.PI * t)); });
        A.op(q('#b1'), A.seg(u, 0.03, 0.1)); A.op(q('#b2'), A.seg(u, 0.07, 0.14)); A.op(q('#b3'), A.seg(u, 0.5, 0.6)); A.op(q('#b4'), A.seg(u, 0.5, 0.6)); A.op(q('#b5'), A.seg(u, 0.65, 0.75));
      } },
    { kicker: 'Step 3 · Active transport', badge: 'Uses ATP', d: 9,
      caption: '<r>Active transport</r> pushes particles from low to high, so it costs ATP. The Na⁺/K⁺ pump moves <r>3 Na⁺ out</r> and <r>2 K⁺ in</r>.',
      art: (A) => `${A.label(110, 470, 'OUTSIDE · HIGH Na⁺', { anchor: 'start', size: 24, fill: '#5B6676' })}${A.label(110, 1240, 'INSIDE · HIGH K⁺', { anchor: 'start', size: 24, fill: '#5B6676' })}
        ${[[150, 650], [310, 720], [820, 560], [930, 690], [200, 760], [880, 760]].map(([x, y]) => sion(x, y, NA, 'Na⁺')).join('')}
        ${[[190, 1000], [320, 1100], [880, 950], [250, 1160], [930, 1200], [950, 1070]].map(([x, y]) => sion(x, y, KC, 'K⁺')).join('')}
        ${lipids()}
        <rect x="${PX - 78}" y="${MY - 80}" width="156" height="160" rx="44" fill="#4FB3A5" stroke="#0F1B2D" stroke-width="6"/>${A.label(PX, MY - 96, 'PUMP', { size: 22 })}
        <rect x="${PX - 26}" y="${MY - 80}" width="52" height="160" fill="#2E8B7C"/>
        ${NAS.map(() => ion('cn', NA, 'Na⁺')).join('')}${KS.map(() => ion('ck', KC, 'K⁺')).join('')}
        <g id="catp"><rect x="676" y="930" width="120" height="56" rx="28" fill="#C8102E" stroke="#0F1B2D" stroke-width="4"/><text id="catpt" x="736" y="969" text-anchor="middle" font-size="30" fill="#fff">ATP</text></g>
        ${A.chip(290, 550, '3 Na⁺ out', { fill: '#B8901A', id: 'c1', size: 30 })}${A.chip(780, 1140, '2 K⁺ in', { fill: KC, id: 'c2', size: 30 })}
        ${A.chip(540, 1320, 'low to high = needs ATP', { fill: '#C8102E', id: 'c3', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const kn = A.seg(u, 0.12, 0.45), kk = A.seg(u, 0.5, 0.82);
        qa('.cn').forEach((g, i) => { const k = A.ease(Math.max(0, Math.min(1, kn * 1.3 - i * 0.15))), [x, y] = via(NAS[i], NAE[i], k, A); g.setAttribute('transform', `translate(${x} ${y})`); });
        qa('.ck').forEach((g, i) => { const k = A.ease(Math.max(0, Math.min(1, kk * 1.2 - i * 0.2))), [x, y] = via(KS[i], KE[i], k, A); g.setAttribute('transform', `translate(${x} ${y})`); });
        const used = u > 0.3; q('#catpt').textContent = used ? 'ADP' : 'ATP'; q('#catp rect').setAttribute('fill', used ? '#8A93A3' : '#C8102E');
        q('#catp').setAttribute('transform', `translate(0 ${u < 0.3 ? -6 * Math.abs(Math.sin(lt * 5)) : 0})`);
        A.op(q('#c1'), A.seg(u, 0.38, 0.46)); A.op(q('#c2'), A.seg(u, 0.75, 0.83)); A.op(q('#c3'), A.seg(u, 0.84, 0.92));
      } },
    { kicker: 'Step 4 · Tonicity', badge: 'Red blood cells', d: 9,
      caption: '<r>Isotonic</r>: the cell stays the same. <r>Hypotonic</r>: water moves in and the cell swells. <r>Hypertonic</r>: water moves out and it shrinks.',
      art: (A) => COLS.map(([x, name, c, res, why], i) => `<g id="dg${i}">${A.chip(x, 500, name, { fill: c, size: 30 })}
          <rect x="${x - 150}" y="570" width="300" height="440" rx="28" fill="#EAF4FB" stroke="#0F1B2D" stroke-width="5"/>
          ${Array.from({ length: 6 }, () => `<circle class="dw${i}" r="10" fill="${WATS}" opacity="0"/>`).join('')}
          <g transform="translate(${x} 790)"><polygon id="dc${i}" points="${rbc(80, 0)}" fill="#C8102E" stroke="#0F1B2D" stroke-width="5" stroke-linejoin="round"/><circle id="dd${i}" r="32" fill="#E0596B"/></g>
          <g id="dr${i}">${A.chip(x, 1080, res, { fill: '#0F1B2D', size: 28 })}${A.label(x, 1160, why, { size: 22, ls: 0, fill: c })}</g></g>`).join('')
        + A.label(540, 1240, 'can burst (lysis)', { size: 22, ls: 0, fill: '#5B6676', id: 'dx1' }) + A.label(870, 1240, 'crenation', { size: 22, ls: 0, fill: '#5B6676', id: 'dx2' }),
      anim(u, lt, q, qa, A) {
        const st = [0.04, 0.3, 0.58];
        COLS.forEach(([x], i) => {
          const on = A.seg(u, st[i], st[i] + 0.08), k = A.seg(u, st[i] + 0.06, st[i] + 0.3);
          A.op(q(`#dg${i}`), 0.25 + 0.75 * on); A.op(q(`#dr${i}`), A.seg(u, st[i] + 0.2, st[i] + 0.3));
          const r = i === 0 ? 80 : i === 1 ? 80 + 42 * k : 80 - 26 * k;
          q(`#dc${i}`).setAttribute('points', rbc(r, i === 2 ? 0.14 * k : 0)); q(`#dd${i}`).setAttribute('r', i === 1 ? 32 - 20 * k : 32 * (r / 80));
          qa(`.dw${i}`).forEach((d, j) => {
            const a = (j / 6) * 2 * Math.PI + 0.4, t = (lt * 0.5 + j / 6) % 1, f = i === 2 ? t : i === 1 ? 1 - t : (j % 2 ? t : 1 - t), rr = A.lerp(r * 0.75, 190, f);
            d.setAttribute('cx', x + Math.min(132, Math.max(-132, rr * Math.cos(a)))); d.setAttribute('cy', 790 + rr * Math.sin(a)); A.op(d, on * Math.sin(Math.PI * t) * (i === 0 ? 0.7 : 1));
          });
        });
        A.op(q('#dx1'), A.seg(u, 0.5, 0.58)); A.op(q('#dx2'), A.seg(u, 0.8, 0.88));
      } },
    { kicker: 'Nursing · IV fluids', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Isotonic', '0.9% NaCl, lactated Ringer\'s', 'No net water shift into or out of cells. Used to replace fluid volume.'],
        ['Hypotonic', '0.45% NaCl', 'Water moves into cells. Avoid with increased ICP: it can worsen brain swelling.'],
        ['Hypertonic', '3% NaCl', 'Pulls water out of cells. Give slowly and monitor sodium closely.'],
        ['D5W', 'Isotonic in the bag', 'Acts hypotonic in the body once the glucose is used up.']],
      trap: 'hypotonic fluid makes cells swell, not shrink. Low solute outside means water moves in.' },
    { kind: 'end', d: 4 },
  ],
};
