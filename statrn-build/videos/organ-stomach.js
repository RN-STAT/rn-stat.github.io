// How your organs work: the stomach. Store, churn, protect, empty slowly.
const SP = 'M452,566 C370,520 280,560 280,670 C280,820 330,990 450,1070 C560,1140 720,1110 800,1020 C830,990 850,960 870,945 L870,895 C830,900 800,920 770,950 C700,1010 590,1000 560,900 C535,820 535,700 528,572 Z';
const RUGAE = ['M340,700 C380,760 330,820 380,880', 'M400,760 C440,830 390,900 450,960', 'M470,880 C520,950 480,1000 560,1040', 'M600,1020 C650,1060 700,1040 740,1010'];
const DUO = 'M866,920 C940,915 975,965 968,1045 C960,1125 920,1170 850,1192';
// stomach drawing; p = id prefix (ids must be unique across the whole page)
const stomach = (A, p, { level = 0, rugae = 1, duo = false, inner = '' } = {}) => `
  ${duo ? `<path d="${DUO}" fill="none" stroke="#0F1B2D" stroke-width="64" stroke-linecap="round"/><path id="${p}-duo" d="${DUO}" fill="none" stroke="#FBDDE2" stroke-width="50" stroke-linecap="round"/>` : ''}
  <g id="${p}-g"><clipPath id="${p}-clip"><path d="${SP}"/></clipPath>
    <path d="${SP}" fill="#F4B6C1"/>
    <rect id="${p}-food" x="260" y="${1150 - level}" width="640" height="${level}" fill="#E8C27A" clip-path="url(#${p}-clip)"/>
    <g id="${p}-rug" opacity="${rugae}" fill="none" stroke="#C8102E" stroke-opacity=".45" stroke-width="7" stroke-linecap="round">${RUGAE.map((d) => `<path d="${d}"/>`).join('')}</g>
    <g id="${p}-in" clip-path="url(#${p}-clip)">${inner}</g>
    <path d="${SP}" fill="none" stroke="#0F1B2D" stroke-width="8" stroke-linejoin="round"/></g>
  <line x1="480" y1="420" x2="490" y2="574" stroke="#0F1B2D" stroke-width="84"/><line x1="480" y1="418" x2="490" y2="580" stroke="#F4B6C1" stroke-width="66"/>`;
const blobs = (n, cls, r, fill, stroke) => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="4" opacity="0"/>`).join('');
const scaleAt = (el, s, x = 490, y = 572) => el.setAttribute('transform', `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`);

export default {
  title: 'The<br>stomach', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Your body’s food blender', sub2: 'Store, churn, protect, empty slowly',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Job 1 · Store', badge: 'Stretches', d: 7,
      caption: 'Food comes down the esophagus. Your stomach <r>stretches</r> to hold a whole meal. Its folds, the rugae, flatten out.',
      art: (A) => stomach(A, 's1', { level: 0 }) + blobs(5, 'bo', 22, '#C98A3E', '#7A4F1D')
        + A.label(400, 450, 'ESOPHAGUS', { size: 24, anchor: 'end' })
        + A.chip(200, 1000, 'rugae', { fill: '#C8102E', id: 'c1', size: 28 })
        + A.chip(540, 1280, 'stretches to hold a meal', { id: 'c2' }),
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.85); scaleAt(q('#s1-g'), 0.9 + 0.12 * k);
        q('#s1-food').setAttribute('y', 1150 - 330 * k); q('#s1-food').setAttribute('height', 330 * k); A.op(q('#s1-rug'), 1 - 0.85 * A.seg(u, 0.35, 0.85));
        qa('.bo').forEach((b, i) => {
          const p = (lt * 0.45 + i / 5) % 1; let x, y;
          if (p < 0.45) { x = A.lerp(480, 490, p / 0.45); y = A.lerp(440, 600, p / 0.45); } else { const m = (p - 0.45) / 0.55; x = A.lerp(490, 360 + i * 30, m); y = A.lerp(600, 1050 - 330 * k, A.ease(m)); }
          b.setAttribute('cx', x); b.setAttribute('cy', y); A.op(b, A.seg(u, 0.03, 0.1) * Math.min(1, p * 12) * (p < 0.92 ? 1 : 0) * (1 - A.seg(u, 0.88, 0.95)));
        });
        A.op(q('#c1'), A.seg(u, 0.05, 0.15) * (1 - A.seg(u, 0.55, 0.65))); A.op(q('#c2'), A.seg(u, 0.4, 0.5));
      } },
    { kicker: 'Job 2 · Churn', badge: 'Acid + pepsin', d: 8,
      caption: 'Muscle waves churn food with <r>acid</r> and <r>pepsin</r> into a soupy mix called <r>chyme</r>. Pepsin starts protein digestion.',
      art: (A) => stomach(A, 's2', { level: 330, rugae: 0.25, inner: blobs(14, 'mx', 15, '#C98A3E', '#7A4F1D') + blobs(6, 'hc', 11, '#C8102E', '#8E0E1E') })
        + A.chip(170, 560, 'HCl', { fill: '#C8102E', id: 'c1' }) + A.chip(170, 680, 'pepsin', { id: 'c2' })
        + A.chip(170, 1110, 'chyme', { fill: '#B8901A', id: 'c3' })
        + `<g id="ph"><rect x="400" y="1230" width="280" height="90" rx="45" fill="#0F1B2D"/><text id="ph-t" x="540" y="1290" text-anchor="middle" font-size="44" fill="#fff">pH 7</text></g>`,
      anim(u, lt, q, qa, A) {
        const w = Math.sin(lt * 4); q('#s2-g').setAttribute('transform', `translate(560 850) scale(${1 + 0.025 * w} ${1 - 0.025 * w}) translate(-560 -850)`);
        const mixK = A.seg(u, 0.2, 0.8);
        qa('.mx').forEach((b, i) => {
          const a = lt * (1.4 + (i % 3) * 0.3) + i * 0.9, r = 60 + (i % 4) * 40;
          b.setAttribute('cx', 470 + r * 1.2 * Math.cos(a)); b.setAttribute('cy', 960 + r * 0.6 * Math.sin(a));
          b.setAttribute('r', 15 - 9 * mixK); A.op(b, A.seg(u, 0.03, 0.1) * (1 - 0.7 * mixK));
        });
        qa('.hc').forEach((h, i) => { const p = (lt * 0.5 + i / 6) % 1, x = 330 + i * 40; h.setAttribute('cx', x + 20 * Math.sin(lt * 3 + i)); h.setAttribute('cy', A.lerp(640, 1000, p)); A.op(h, A.seg(u, 0.12, 0.22) * (1 - p)); });
        q('#s2-food').setAttribute('fill', mixK > 0.5 ? '#EBD39A' : '#E8C27A');
        A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.25, 0.35)); A.op(q('#c3'), A.seg(u, 0.6, 0.7));
        const ph = A.lerp(7, 2, A.seg(u, 0.15, 0.6)); q('#ph-t').textContent = `pH ${Math.round(ph)}`; q('#ph rect').setAttribute('fill', ph < 4 ? '#C8102E' : '#0F1B2D');
      } },
    { kicker: 'Job 3 · Protect', badge: 'Mucus', d: 8,
      caption: 'A thick <r>mucus</r> layer keeps acid off the lining. The lining also makes <r>intrinsic factor</r>, which you need to absorb vitamin B12.',
      art: (A) => `<path d="M60,760 C160,735 260,785 360,760 C460,735 560,785 660,760 C760,735 860,785 1020,760 L1020,860 L60,860Z" fill="#CFE6F7" stroke="#5AA9E6" stroke-width="5"/>
        ${Array.from({ length: 8 }, (_, i) => `<rect x="${60 + i * 120}" y="860" width="120" height="200" fill="${i === 6 ? '#F7D45C' : '#F4B6C1'}" stroke="#0F1B2D" stroke-width="5"/><circle cx="${120 + i * 120}" cy="990" r="20" fill="#8E3A6B"/>`).join('')}
        ${A.label(80, 1110, 'STOMACH LINING', { size: 24, anchor: 'start' })}${A.label(80, 820, 'MUCUS', { size: 24, anchor: 'start', fill: '#2B6CB0' })}
        ${A.label(840, 1110, 'PARIETAL CELL', { size: 22, fill: '#B8901A' })}
        ${Array.from({ length: 7 }, () => `<g class="hp" opacity="0"><circle r="24" fill="#C8102E"/><text y="9" text-anchor="middle" font-size="24" fill="#fff">H⁺</text></g>`).join('')}
        <g id="if" opacity="0"><circle r="30" fill="#2E8B57"/><text y="9" text-anchor="middle" font-size="24" fill="#fff">IF</text></g>
        <g id="b12" opacity="0"><circle r="30" fill="#7A4FB5"/><text y="9" text-anchor="middle" font-size="22" fill="#fff">B12</text></g>
        ${A.chip(540, 1250, 'intrinsic factor + vitamin B12', { fill: '#2E8B57', id: 'c1' })}${A.chip(220, 450, 'acid bounces off', { fill: '#C8102E', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        qa('.hp').forEach((h, i) => {
          const p = (lt * 0.45 + i / 7) % 1, x = 110 + i * 80 + 30 * Math.sin(i * 2), y = p < 0.5 ? A.lerp(530, 725, p / 0.5) : A.lerp(725, 540, (p - 0.5) / 0.5);
          h.setAttribute('transform', `translate(${x} ${y})`); A.op(h, A.seg(u, 0.03, 0.12) * Math.min(1, (1 - p) * 4));
        });
        const k = A.seg(u, 0.25, 0.45), j = A.seg(u, 0.45, 0.62);
        q('#if').setAttribute('transform', `translate(${A.lerp(840, 830, j)} ${A.lerp(960, 640, k)})`); A.op(q('#if'), A.seg(u, 0.23, 0.3));
        q('#b12').setAttribute('transform', `translate(${A.lerp(1000, 890, j)} 640)`); A.op(q('#b12'), A.seg(u, 0.4, 0.46));
        A.op(q('#c2'), A.seg(u, 0.15, 0.25)); A.op(q('#c1'), A.seg(u, 0.58, 0.66));
      } },
    { kicker: 'Job 4 · Empty slowly', badge: 'Pyloric sphincter', d: 7,
      caption: 'The <r>pyloric sphincter</r> opens a little at a time, so chyme moves into the small intestine slowly.',
      art: (A) => stomach(A, 's4', { level: 280, rugae: 0.25, duo: true }) + blobs(4, 'sq', 13, '#EBD39A', '#B8901A')
        + `<rect id="gap" x="858" y="896" width="26" height="48" fill="#E8C27A" opacity="0"/><rect id="lip1" x="856" y="892" width="30" height="28" rx="10" fill="#0F1B2D"/><rect id="lip2" x="856" y="920" width="30" height="28" rx="10" fill="#0F1B2D"/>`
        + A.chip(760, 790, 'pyloric sphincter', { id: 'c1', size: 28 }) + A.label(1010, 1260, 'SMALL INTESTINE', { size: 24, anchor: 'end' })
        + A.chip(330, 1280, 'a little at a time', { fill: '#C8102E', id: 'c2', size: 28 }),
      anim(u, lt, q, qa, A) {
        const open = Math.max(0, Math.sin(lt * 2.2)) * A.seg(u, 0.12, 0.2), g = 18 * open;
        q('#lip1').setAttribute('height', 28 - g); A.op(q('#gap'), open * 3); q('#lip2').setAttribute('y', 920 + g); q('#lip2').setAttribute('height', 28 - g);
        const P = q('#s4-duo'), L = P.getTotalLength();
        const T = Math.PI / 1.1, ph = (lt % T) / T;
        qa('.sq').forEach((d, i) => { const p = Math.max(0, ph * 1.15 - i * 0.05), pt = P.getPointAtLength(L * Math.min(1, p)); d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y); A.op(d, A.seg(u, 0.15, 0.25) * (p > 0 && p < 1 ? 1 : 0)); });
        const lv = 300 - 90 * A.seg(u, 0.15, 0.95); q('#s4-food').setAttribute('y', 1150 - lv); q('#s4-food').setAttribute('height', lv);
        A.op(q('#c1'), A.seg(u, 0.05, 0.15)); A.op(q('#c2'), A.seg(u, 0.45, 0.55));
      } },
    { kicker: 'Nursing · Key checks', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Gastric pH', 'Very acidic', 'About 1.5–3.5. Acid kills many germs and turns on pepsin.'],
        ['NG tube placement', 'Check before you use it', 'X-ray is the gold standard. Aspirate pH of 5 or less supports gastric placement.'],
        ['Upper GI bleed', 'Signs to report', 'Coffee-ground emesis and black, tarry stools (melena).'],
        ['Vitamin B12', 'Needs intrinsic factor', 'After gastric surgery, B12 is often given by injection.']],
      trap: 'NSAIDs and steroids raise ulcer and bleed risk. A sudden rigid, board-like abdomen suggests perforation.' },
    { kind: 'end', d: 4 },
  ],
};
