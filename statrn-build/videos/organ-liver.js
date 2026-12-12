// How your organs work: the liver (normal function first)
const gut = (x, y, s, id) => `<g id="${id}" transform="translate(${x} ${y}) scale(${s})">
  <path d="M-150,-60 C-80,-120 -20,-10 40,-60 C100,-110 170,-40 150,20 C135,70 60,30 0,80 C-60,125 -150,80 -150,20" fill="none" stroke="#0F1B2D" stroke-width="44" stroke-linecap="round"/>
  <path d="M-150,-60 C-80,-120 -20,-10 40,-60 C100,-110 170,-40 150,20 C135,70 60,30 0,80 C-60,125 -150,80 -150,20" fill="none" stroke="#F4B6C1" stroke-width="32" stroke-linecap="round"/></g>`;
const dots = (n, cls, r, fill, stroke = 'none') => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const along = (q, id, f) => { const p = q(id); return p.getPointAtLength(p.getTotalLength() * Math.max(0, Math.min(1, f))); };
// glycogen tree: [dx, dy, parent]
const GLY = [[0, 0, -1], [45, -25, 0], [90, -10, 1], [70, -65, 1], [-45, -25, 0], [-90, -5, 4], [-75, -65, 4], [35, 40, 0], [80, 60, 7], [-30, 45, 0], [-75, 65, 9], [130, -35, 2], [-130, -30, 5]];
const GX = 540, GY = 690;
const pear = 'M-30,-62 C-30,-82 30,-82 30,-62 L46,20 C72,84 -72,84 -46,20 Z';

export default {
  title: 'The<br>liver', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Your body’s chemical factory', sub2: 'Take in, store, clean, and make',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Blood in', badge: 'Two supplies', d: 8,
      caption: 'The <r>hepatic portal vein</r> brings blood full of nutrients from your gut. The <r>hepatic artery</r> brings oxygen-rich blood.',
      art: (A) => `<path id="pv1" d="M420,1010 C420,930 470,870 480,770" fill="none" stroke="#6D3BA8" stroke-width="28" stroke-linecap="round"/>
        <path id="ha1" d="M880,1250 L880,1000 C880,900 720,880 650,760" fill="none" stroke="#C8102E" stroke-width="22" stroke-linecap="round"/>
        ${gut(400, 1120, 1.3, 'g1')}${A.liver(540, 630, 1.25, 'L1')}${A.label(540, 650, 'LIVER', { size: 34, fill: '#fff' })}
        ${dots(7, 'pd1', 12, '#2A0F45')}${dots(5, 'nu1', 10, '#F2C230', '#B8901A')}${dots(7, 'ad1', 12, '#8E0E1E')}
        ${A.chip(300, 1320, 'portal vein (from gut)', { fill: '#6D3BA8', id: 'c1', size: 28 })}
        ${A.chip(820, 1320, 'hepatic artery (O₂)', { fill: '#C8102E', id: 'c2', size: 28 })}
        ${A.label(390, 900, 'nutrients', { size: 28, anchor: 'end', ls: 0, id: 'c3' })}`,
      anim(u, lt, q, qa, A) {
        const on1 = A.seg(u, 0.05, 0.15), on2 = A.seg(u, 0.4, 0.5);
        qa('.pd1').forEach((d, i) => { const P = along(q, '#pv1', (lt * 0.45 + i / 7) % 1); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, on1); });
        qa('.nu1').forEach((d, i) => { const P = along(q, '#pv1', (lt * 0.45 + i / 5 + 0.07) % 1); d.setAttribute('cx', P.x + 4); d.setAttribute('cy', P.y); A.op(d, on1); });
        qa('.ad1').forEach((d, i) => { const P = along(q, '#ha1', (lt * 0.5 + i / 7) % 1); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, on2); });
        A.op(q('#c1'), A.seg(u, 0.12, 0.22)); A.op(q('#c3'), A.seg(u, 0.2, 0.3)); A.op(q('#c2'), A.seg(u, 0.45, 0.55));
        const s = 1 + 0.03 * Math.sin(lt * 3); q('#L1').setAttribute('transform', `translate(540 630) scale(${1.25 * s})`);
      } },
    { kicker: 'Step 2 · Process and store', badge: 'Glycogen', d: 8,
      caption: 'Liver cells process nutrients. After a meal they store extra glucose as <r>glycogen</r>. Between meals they release it to keep blood sugar steady.',
      art: (A) => `${A.liver(540, 700, 1.5, 'L2')}
        <g id="gly">${GLY.map(([x, y, p], i) => (p >= 0 ? `<line class="gl" data-i="${i}" x1="${GX + GLY[p][0]}" y1="${GY + GLY[p][1]}" x2="${GX + x}" y2="${GY + y}" stroke="#B8901A" stroke-width="6"/>` : '') + `<circle class="gn" cx="${GX + x}" cy="${GY + y}" r="17" fill="#F2C230" stroke="#7A5A00" stroke-width="4"/>`).join('')}</g>
        ${A.vessel(100, 1010, 880, 84, 'BLOODSTREAM')}${dots(8, 'gd2', 13, '#F2C230', '#7A5A00')}
        ${A.label(540, 585, 'GLYCOGEN', { size: 26, fill: '#fff', id: 'gl2' })}
        ${A.chip(290, 1200, 'after a meal: store', { fill: '#0F1B2D', id: 'c1', size: 28 })}
        ${A.chip(790, 1200, 'between meals: release', { fill: '#C8102E', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const n = 13 * A.seg(u, 0.12, 0.55) - 8 * A.seg(u, 0.65, 0.95);
        qa('.gn').forEach((c, i) => A.op(c, A.ease(n - i))); qa('.gl').forEach((l) => A.op(l, A.ease(n - +l.dataset.i)));
        const store = u < 0.6, on = store ? A.seg(u, 0.08, 0.15) * (1 - A.seg(u, 0.52, 0.58)) : A.seg(u, 0.64, 0.7);
        qa('.gd2').forEach((d, i) => {
          const k = (lt * 0.5 + i / 8) % 1, x0 = 390 + i * 74, kk = store ? k : 1 - k;
          d.setAttribute('cx', A.lerp(x0, GX, kk)); d.setAttribute('cy', A.lerp(1052, GY, kk)); A.op(d, on * (kk > 0.92 ? 0 : 1));
        });
        A.op(q('#c1'), A.seg(u, 0.12, 0.22)); A.op(q('#c2'), A.seg(u, 0.62, 0.7)); A.op(q('#gl2'), A.seg(u, 0.3, 0.4));
      } },
    { kicker: 'Step 3 · Detox', badge: 'Cleans the blood', d: 8,
      caption: 'Your liver breaks down drugs and alcohol. It also turns toxic <r>ammonia</r> into <r>urea</r>, which the kidneys pass in urine.',
      art: (A) => `<path id="in3" d="M160,520 C260,560 360,680 440,800" fill="none" stroke="#7CC36B" stroke-width="8" stroke-dasharray="14 12"/>
        <path id="out3" d="M640,860 C720,940 800,980 860,1060" fill="none" stroke="#E0A800" stroke-width="8" stroke-dasharray="14 12"/>
        ${A.liver(540, 830, 1.05, 'L3')}${A.kidney(900, 1180, 0.55, 'k3')}
        ${Array.from({ length: 4 }, () => `<g class="nh3"><circle r="30" fill="#7CC36B" stroke="#2E8B57" stroke-width="4"/><text y="9" text-anchor="middle" font-size="24" fill="#0F1B2D">NH₃</text></g>`).join('')}
        ${Array.from({ length: 4 }, () => `<g class="ur3"><circle r="30" fill="#F2C230" stroke="#B8901A" stroke-width="4"/><text y="8" text-anchor="middle" font-size="20" fill="#0F1B2D">urea</text></g>`).join('')}
        ${A.pill(0, 0, 20, 1, '#C8102E', '#fff', 'pl3')}${A.pill(0, 0, -30, 1, '#5B6676', '#fff', 'pl3')}
        ${A.chip(260, 460, 'ammonia (toxic)', { fill: '#2E8B57', id: 'c1', size: 28 })}
        ${A.chip(260, 1230, 'drugs + alcohol', { fill: '#5B6676', id: 'c2', size: 28 })}
        ${A.chip(800, 1320, 'urea → urine', { fill: '#B8901A', id: 'c3', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.05, 0.15), b = A.seg(u, 0.35, 0.45);
        qa('.nh3').forEach((n, i) => { const k = (lt * 0.4 + i / 4) % 1, P = along(q, '#in3', k); n.setAttribute('transform', `translate(${P.x} ${P.y})`); A.op(n, a * (k > 0.9 ? 0 : 1)); });
        qa('.ur3').forEach((n, i) => { const k = (lt * 0.4 + i / 4) % 1, P = along(q, '#out3', k); n.setAttribute('transform', `translate(${P.x} ${P.y})`); A.op(n, b * (k > 0.9 ? 0 : 1)); });
        qa('.pl3').forEach((p, i) => { const k = A.seg(u, 0.5 + i * 0.12, 0.8 + i * 0.12), x = A.lerp(200 + i * 80, 470, k), y = A.lerp(1130, 900, k); p.setAttribute('transform', `translate(${x} ${y}) rotate(${i * 50 + lt * 50}) scale(${1 - 0.6 * k})`); A.op(p, A.seg(u, 0.45, 0.5) * (1 - A.seg(u, 0.75 + i * 0.1, 0.85 + i * 0.1))); });
        A.op(q('#c1'), A.seg(u, 0.08, 0.18)); A.op(q('#c3'), A.seg(u, 0.38, 0.48)); A.op(q('#c2'), A.seg(u, 0.48, 0.56));
      } },
    { kicker: 'Step 4 · Make bile and proteins', badge: 'Factory', d: 8,
      caption: 'Your liver makes <r>bile</r>, stored in the gallbladder, to break up fat. It also makes <r>albumin</r> and <r>clotting factors</r>.',
      art: (A) => `<path id="duct4" d="M490,705 C560,715 580,770 580,850 L580,1010" fill="none" stroke="#2E8B57" stroke-width="16" stroke-linecap="round"/>
        <path id="pr4" d="M640,600 C720,620 800,660 840,740" fill="none" stroke="#C8102E" stroke-width="6" stroke-dasharray="10 10"/>
        ${A.liver(440, 560, 0.9, 'L4')}
        <g transform="translate(440 760) scale(1.3)"><clipPath id="gb4c"><path d="${pear}"/></clipPath><rect id="gb4f" x="-80" y="80" width="160" height="0" fill="#5FAF5A" clip-path="url(#gb4c)"/><path d="${pear}" fill="none" stroke="#0F1B2D" stroke-width="5"/></g>
        <rect x="100" y="1010" width="620" height="120" rx="60" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="6"/>
        ${A.label(410, 1170, 'SMALL INTESTINE', { size: 22, fill: '#5B6676' })}
        <circle id="fat4" cx="300" cy="1070" r="42" fill="#F2C230" stroke="#B8901A" stroke-width="4"/>
        ${[[240, 1050], [275, 1095], [310, 1045], [345, 1090], [380, 1055], [215, 1085], [410, 1095], [445, 1050]].map(([x, y]) => `<circle class="fd4" cx="${x}" cy="${y}" r="13" fill="#F2C230" stroke="#B8901A" stroke-width="3" opacity="0"/>`).join('')}
        ${dots(5, 'bd4', 10, '#2E8B57')}${dots(6, 'pd4', 11, '#fff', '#C8102E')}
        ${A.chip(290, 790, 'bile', { fill: '#2E8B57', id: 'c1', size: 28 })}
        ${A.chip(850, 800, 'albumin', { fill: '#0F1B2D', id: 'c2', size: 28 })}
        ${A.chip(850, 900, 'clotting factors', { fill: '#C8102E', id: 'c3', size: 26 })}
        ${A.chip(300, 1260, 'breaks up fat', { fill: '#B8901A', id: 'c4', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const h = 130 * A.seg(u, 0.05, 0.35) - 50 * A.seg(u, 0.4, 0.7); q('#gb4f').setAttribute('y', 80 - h); q('#gb4f').setAttribute('height', h);
        const bon = A.seg(u, 0.35, 0.42) * (1 - A.seg(u, 0.85, 0.95));
        qa('.bd4').forEach((d, i) => { const P = along(q, '#duct4', (lt * 0.6 + i / 5) % 1); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, bon); });
        const sp = A.seg(u, 0.45, 0.65); q('#fat4').setAttribute('r', 42 * (1 - sp)); A.op(q('#fat4'), 1 - sp);
        qa('.fd4').forEach((c, i) => A.op(c, A.seg(u, 0.45 + i * 0.015, 0.6 + i * 0.015)));
        const pon = A.seg(u, 0.3, 0.38);
        qa('.pd4').forEach((d, i) => { const k = (lt * 0.45 + i / 6) % 1, P = along(q, '#pr4', k); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, pon * (k > 0.92 ? 0 : 1)); });
        A.op(q('#c1'), A.seg(u, 0.08, 0.18)); A.op(q('#c2'), A.seg(u, 0.32, 0.42)); A.op(q('#c3'), A.seg(u, 0.4, 0.5)); A.op(q('#c4'), A.seg(u, 0.55, 0.65));
      } },
    { kicker: 'Nursing · Liver labs', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['ALT and AST', 'Liver enzymes', 'They leak into the blood when liver cells are injured. A rise points to liver damage.'],
        ['Albumin', '3.5–5.0 g/dL', 'Low albumin lets fluid leak out of vessels: edema and ascites.'],
        ['Bilirubin', 'Cleared into bile', 'When it builds up, skin and the whites of the eyes turn yellow (jaundice).'],
        ['PT/INR', 'Clotting time', 'Rises when the liver makes fewer clotting factors. Watch for bleeding.']],
      trap: 'high ammonia causes confusion (hepatic encephalopathy). Lactulose lowers it. Expect 2–3 soft stools a day.' },
    { kind: 'end', d: 4 },
  ],
};
