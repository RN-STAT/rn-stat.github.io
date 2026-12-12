// How your organs work: the small intestine. Mix, absorb, move along.
const DUO = 'M800,590 C620,570 430,560 330,640 C280,690 290,780 300,840 C320,1000 430,1090 640,1080 C740,1075 820,1040 980,1030';
const CBD = 'M430,520 C410,620 360,700 345,840';
const PDUCT = 'M905,715 C780,730 660,800 560,840 C480,870 420,860 345,846';
const PANC = 'M380,800 C380,720 470,700 540,740 C640,790 780,690 920,680 C965,680 975,735 935,755 C800,800 660,880 560,920 C480,960 390,920 380,800Z';
const tube = (d, w, fill, id = '') => `<path d="${d}" fill="none" stroke="#0F1B2D" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path ${id ? `id="${id}"` : ''} d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dots = (n, cls, r, fill, stroke) => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const along = (q, id, qa, cls, lt, speed, on, A, from = 0, to = 1) => { const P = q(id), L = P.getTotalLength(), els = qa(cls); els.forEach((d, i) => { const k = (lt * speed + i / els.length) % 1, pt = P.getPointAtLength(L * A.lerp(from, to, k)); d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y); A.op(d, on * Math.min(1, (1 - k) * 8, k * 8)); }); };
// villi: finger shapes with a brush border of microvilli
const VX = [160, 312, 464, 616, 768, 920];
const villus = (x) => { const d = `M${x - 52},1100 L${x - 52},760 C${x - 52},690 ${x + 52},690 ${x + 52},760 L${x + 52},1100`; return `<path d="${d}" fill="none" stroke="#0F1B2D" stroke-width="18" stroke-dasharray="2 10" stroke-linecap="round" transform="translate(0 -6)"/><path d="${d}" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="6"/><path d="M${x - 24},1100 L${x - 24},780 C${x - 24},745 ${x + 24},745 ${x + 24},780 L${x + 24},1100" fill="none" stroke="#C8102E" stroke-width="6"/><line x1="${x}" y1="1100" x2="${x}" y2="800" stroke="#FFF6D8" stroke-width="10" stroke-linecap="round"/>`; };
// winding gut: duodenum -> jejunum -> ileum -> large intestine
const SD = 'M120,500 L380,500', SJ = 'M380,500 L900,500 C990,500 990,660 900,660 L180,660 C90,660 90,820 180,820 L540,820', SI = 'M540,820 L900,820 C990,820 990,980 900,980 L180,980 C90,980 90,1140 180,1140 L780,1140';
const ALL = SD + SJ.replace('M380,500', '') + SI.replace('M540,820', '');

export default {
  title: 'The small<br>intestine', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Your main nutrient absorber', sub2: 'Mix, absorb, move along',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Mix', badge: 'Duodenum', d: 8,
      caption: 'Chyme enters the <r>duodenum</r>. Bile from the gallbladder and <r>enzymes</r> from the pancreas mix in here.',
      art: (A) => `<path d="${CBD}" fill="none" stroke="#0F1B2D" stroke-width="26" stroke-linecap="round"/><path id="cbd" d="${CBD}" fill="none" stroke="#9BD08A" stroke-width="14" stroke-linecap="round"/>
        <ellipse cx="440" cy="470" rx="40" ry="62" transform="rotate(20 440 470)" fill="#6BBF59" stroke="#0F1B2D" stroke-width="6"/>
        ${tube(DUO, 70, '#FBDDE2', 'duo')}
        <path d="${PANC}" fill="#F2C9A0" stroke="#0F1B2D" stroke-width="7"/><path id="pd" d="${PDUCT}" fill="none" stroke="#B8901A" stroke-width="8" stroke-linecap="round"/>
        ${dots(8, 'ch', 13, '#EBD39A', '#B8901A')}${dots(5, 'bi', 10, '#2E8B57', '#1D5E3A')}${dots(6, 'en', 10, '#F2C230', '#8A6A10')}
        ${A.label(1010, 520, 'FROM STOMACH', { size: 22, anchor: 'end' })}${A.label(760, 990, 'PANCREAS', { size: 24 })}${A.label(420, 1170, 'DUODENUM', { size: 24 })}
        ${A.chip(640, 440, 'bile', { fill: '#2E8B57', id: 'c1' })}${A.chip(820, 860, 'enzymes', { fill: '#B8901A', id: 'c2' })}
        ${A.chip(170, 940, 'mixing', { id: 'c3', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        along(q, '#duo', qa, '.ch', lt, 0.12, A.seg(u, 0.02, 0.1), A);
        along(q, '#cbd', qa, '.bi', lt, 0.5, A.seg(u, 0.15, 0.25), A);
        along(q, '#pd', qa, '.en', lt, 0.4, A.seg(u, 0.35, 0.45), A);
        A.op(q('#c1'), A.seg(u, 0.15, 0.25)); A.op(q('#c2'), A.seg(u, 0.35, 0.45)); A.op(q('#c3'), A.seg(u, 0.55, 0.65));
        qa('.bi').forEach((d) => { const y = +d.getAttribute('cy'); if (y > 535 && y < 635) A.op(d, 0); });
        qa('.ch').forEach((d) => d.setAttribute('fill', +d.getAttribute('cx') < 360 || +d.getAttribute('cy') > 900 ? '#CFE3A0' : '#EBD39A'));
      } },
    { kicker: 'Step 2 · Absorb', badge: 'Villi', d: 8,
      caption: 'Folds, <r>villi</r>, and microvilli give a huge surface. <r>Most nutrients</r> are absorbed here into the blood and lymph.',
      art: (A) => `<rect x="60" y="1100" width="960" height="110" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="6"/>
        <line x1="90" y1="1260" x2="990" y2="1260" stroke="#0F1B2D" stroke-width="54" stroke-linecap="round"/><line id="bv" x1="90" y1="1260" x2="990" y2="1260" stroke="#C8102E" stroke-width="40" stroke-linecap="round"/>
        ${VX.map(villus).join('')}
        ${dots(12, 'nu', 11, '#F2C230', '#8A6A10')}${dots(6, 'rb', 9, '#8E0E1E', '#8E0E1E')}
        ${A.label(80, 470, 'NUTRIENTS IN CHYME', { size: 24, anchor: 'start' })}${A.label(1000, 1340, 'TO THE LIVER', { size: 22, anchor: 'end', fill: '#C8102E' })}
        ${A.chip(690, 462, 'villi', { fill: '#C8102E', id: 'c1' })}${A.chip(895, 462, 'microvilli', { id: 'c2', size: 28 })}${A.chip(280, 1340, 'into the blood', { fill: '#C8102E', id: 'c3', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        qa('.nu').forEach((d, i) => {
          const k = (lt * 0.3 + i / 12) % 1, vx = VX[i % 6] + (i % 2 ? 26 : -26), x0 = vx + (i % 3 - 1) * 60;
          let x, y; if (k < 0.5) { x = A.lerp(x0, vx, k / 0.5); y = A.lerp(520, 740, k / 0.5); } else { x = vx; y = A.lerp(740, 1240, (k - 0.5) / 0.5); }
          d.setAttribute('cx', x); d.setAttribute('cy', y); A.op(d, A.seg(u, 0.05, 0.15) * Math.min(1, (1 - k) * 10, k * 10));
        });
        qa('.rb').forEach((d, i) => { const k = (lt * 0.25 + i / 6) % 1; d.setAttribute('cx', 100 + 880 * k); d.setAttribute('cy', 1260); A.op(d, 1); });
        A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.25, 0.35)); A.op(q('#c3'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 3 · Move along', badge: 'Peristalsis', d: 9,
      caption: '<r>Peristalsis</r> squeezes chyme from the duodenum to the jejunum to the ileum. The <r>terminal ileum</r> absorbs vitamin B12.',
      art: (A) => `<path id="all" d="${ALL}" fill="none" stroke="#0F1B2D" stroke-width="78" stroke-linecap="round" stroke-linejoin="round"/>
        ${[[SJ, '#F4B6C1'], [SI, '#F9D3DA'], [SD, '#E0485E']].map(([d, c]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
        <rect x="790" y="1075" width="190" height="150" rx="50" fill="#D9A07A" stroke="#0F1B2D" stroke-width="7"/>
        ${A.label(240, 509, 'DUODENUM', { size: 22, fill: '#fff', ls: 2 })}${A.label(540, 669, 'JEJUNUM', { size: 24, ls: 2 })}${A.label(540, 989, 'ILEUM', { size: 24, ls: 2 })}
        ${A.label(885, 1270, 'LARGE INTESTINE', { size: 20, ls: 1 })}
        <g id="bol"><ellipse rx="40" ry="28" fill="#EBD39A" stroke="#B8901A" stroke-width="5"/></g><line id="sq" x1="0" y1="-40" x2="0" y2="40" stroke="#0F1B2D" stroke-width="16" stroke-linecap="round"/>
        ${A.chip(470, 1250, 'B12 absorbed here', { fill: '#7A4FB5', id: 'c1', size: 28 })}
        <g id="b12a">${A.arrow(620, 1218, 690, 1165, { c: '#7A4FB5', w: 7 })}</g>`,
      anim(u, lt, q, qa, A) {
        const P = q('#all'), L = P.getTotalLength(), k = A.seg(u, 0.05, 0.85), s = L * k, a = P.getPointAtLength(s), b = P.getPointAtLength(Math.max(0, s - 1));
        const ang = Math.atan2(a.y - b.y, a.x - b.x) * 180 / Math.PI, c = P.getPointAtLength(Math.max(0, s - 52));
        const ang2 = (() => { const c2 = P.getPointAtLength(Math.max(0, s - 53)); return Math.atan2(c.y - c2.y, c.x - c2.x) * 180 / Math.PI; })();
        q('#bol').setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${ang})`); A.op(q('#bol'), A.seg(u, 0.02, 0.06) * (1 - A.seg(u, 0.88, 0.93)));
        q('#sq').setAttribute('transform', `translate(${c.x} ${c.y}) rotate(${ang2})`); A.op(q('#sq'), A.seg(u, 0.05, 0.09) * (1 - A.seg(u, 0.86, 0.9)));
        A.op(q('#c1'), A.seg(u, 0.6, 0.7)); A.op(q('#b12a'), A.seg(u, 0.62, 0.72));
      } },
    { kicker: 'Nursing · Assess the abdomen', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Bowel sounds', 'Normal: 5–30 per minute', 'Listen in all 4 quadrants with the diaphragm of the stethoscope.'],
        ['Absent sounds', 'Listen a full 5 minutes', 'Report them. Absent sounds can mean an ileus.'],
        ['Obstruction', 'Signs to report', 'Cramping pain, distention, vomiting, and no stool or gas.'],
        ['Vitamin B12', 'Terminal ileum', 'If the ileum is diseased or removed, watch for B12 deficiency.']],
      trap: 'auscultate before you palpate. Touching first can change the bowel sounds you hear.' },
    { kind: 'end', d: 4 },
  ],
};
