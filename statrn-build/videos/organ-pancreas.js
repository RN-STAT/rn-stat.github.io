// How your organs work: the pancreas. Two jobs: digestive juice for the gut, hormones for the blood.
const DUO = 'M560,640 C400,630 290,680 290,880 C290,1080 400,1170 600,1160 C700,1155 780,1130 900,1120';
const PANC = 'M380,880 C380,800 470,780 540,820 C640,870 780,770 920,760 C965,760 975,815 935,835 C800,880 660,960 560,1000 C480,1040 390,1000 380,880Z';
const DUCT = 'M905,795 C780,810 660,880 560,920 C480,950 420,935 335,925';
const ISL = [[520, 900], [660, 875], [800, 830]];
const tube = (d, w, fill, id = '') => `<path d="${d}" fill="none" stroke="#0F1B2D" stroke-width="${w + 14}" stroke-linecap="round"/><path ${id ? `id="${id}"` : ''} d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`;
const gland = (p, islets = true) => `${tube(DUO, 70, '#FBDDE2', `${p}-duo`)}<path d="${PANC}" fill="#F2C9A0" stroke="#0F1B2D" stroke-width="7"/>
  <path id="${p}-duct" d="${DUCT}" fill="none" stroke="#B8901A" stroke-width="8" stroke-linecap="round"/>
  ${islets ? ISL.map(([x, y], i) => `<circle id="${p}-is${i}" cx="${x}" cy="${y}" r="20" fill="#F4B6C1" stroke="#C8102E" stroke-width="4"/>`).join('') : ''}`;
const dots = (n, cls, r, fill, stroke) => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const along = (P, els, lt, speed, on, A) => { const L = P.getTotalLength(); els.forEach((d, i) => { const k = (lt * speed + i / els.length) % 1, pt = P.getPointAtLength(L * k); d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y); A.op(d, on * Math.min(1, (1 - k) * 8, k * 8)); }); };
// glucose story for the islet scene: [u, value]
const GL = [[0, 90], [0.12, 160], [0.4, 95], [0.55, 62], [0.82, 88], [1, 90]];
const glu = (u) => { for (let i = 1; i < GL.length; i++) if (u <= GL[i][0]) { const [u0, v0] = GL[i - 1], [u1, v1] = GL[i]; const k = (u - u0) / (u1 - u0); return v0 + (v1 - v0) * k * k * (3 - 2 * k); } return 90; };
const CELLS = []; for (let r = -3; r <= 3; r++) for (let c = -3; c <= 3; c++) { const x = c * 68 + (r % 2 ? 34 : 0), y = r * 60, d = Math.hypot(x, y); if (d < 200) CELLS.push([330 + x, 820 + y, d > 150 && (r + c) % 2 === 0]); }

export default {
  title: 'The<br>pancreas', titleLines: 2, titleKicker: 'a&p in motion', sub: 'One organ, two jobs', sub2: 'Digestive juice and blood sugar hormones',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Two jobs', badge: 'Exocrine + endocrine', d: 8,
      caption: 'Your pancreas makes <r>digestive juice</r> for the gut and <r>hormones</r> for the blood.',
      art: (A) => `<line x1="110" y1="480" x2="970" y2="480" stroke="#0F1B2D" stroke-width="60" stroke-linecap="round"/><line id="bv" x1="110" y1="480" x2="970" y2="480" stroke="#C8102E" stroke-width="46" stroke-linecap="round"/>
        ${A.label(960, 550, 'BLOOD', { size: 22, anchor: 'end', fill: '#C8102E' })}
        ${gland('g1')}${dots(8, 'en', 10, '#F2C230', '#8A6A10')}${dots(6, 'ho', 11, '#5AA9E6', '#2B6CB0')}
        ${A.label(760, 1070, 'PANCREAS', { size: 24 })}${A.label(150, 1210, 'DUODENUM', { size: 22, anchor: 'start' })}
        ${A.chip(400, 560, 'hormones → blood', { fill: '#C8102E', id: 'c1', size: 28 })}${A.chip(780, 1250, 'juice → gut', { fill: '#B8901A', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        along(q('#g1-duct'), qa('.en'), lt, 0.4, A.seg(u, 0.4, 0.5), A);
        qa('.ho').forEach((d, i) => { const [x, y] = ISL[1 + (i % 2)], k = (lt * 0.45 + i / 6) % 1; d.setAttribute('cx', x + 10 * Math.sin(lt * 3 + i)); d.setAttribute('cy', A.lerp(y, 480, k)); A.op(d, A.seg(u, 0.1, 0.2) * Math.min(1, (1 - k) * 6, k * 8)); });
        ISL.forEach((_, i) => q(`#g1-is${i}`).setAttribute('r', 20 + 3 * Math.sin(lt * 4 + i)));
        A.op(q('#c1'), A.seg(u, 0.12, 0.22)); A.op(q('#c2'), A.seg(u, 0.42, 0.52));
      } },
    { kicker: 'Job 1 · Digest', badge: 'Exocrine', d: 8,
      caption: 'A duct carries <r>enzymes</r> and <r>bicarbonate</r> into the duodenum. Bicarbonate neutralizes stomach acid.',
      art: (A) => `${gland('g2', false)}${dots(8, 'ch', 13, '#E0485E', '#8E0E1E')}${dots(8, 'en2', 10, '#F2C230', '#8A6A10')}
        ${A.chip(300, 450, 'amylase: carbs', { fill: '#B8901A', id: 'e1', size: 28 })}${A.chip(760, 450, 'lipase: fats', { fill: '#B8901A', id: 'e2', size: 28 })}
        ${A.chip(300, 540, 'trypsin: proteins', { fill: '#B8901A', id: 'e3', size: 28 })}${A.chip(760, 540, 'HCO₃⁻: neutralizes', { fill: '#2B6CB0', id: 'e4', size: 28 })}
        ${A.label(150, 1210, 'DUODENUM', { size: 22, anchor: 'start' })}${A.label(625, 650, 'ACID CHYME IN', { size: 20, anchor: 'start', fill: '#C8102E' })}
        ${A.chip(820, 1250, 'neutral', { fill: '#2B6CB0', id: 'c3', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        along(q('#g2-duct'), qa('.en2'), lt, 0.45, A.seg(u, 0.05, 0.12), A);
        const P = q('#g2-duo'); along(P, qa('.ch'), lt, 0.12, A.seg(u, 0.02, 0.08), A);
        const on = A.seg(u, 0.4, 0.6);
        qa('.ch').forEach((d) => { const y = +d.getAttribute('cy'), x = +d.getAttribute('cx'); const past = y > 925 || (x < 330 && y > 860); d.setAttribute('fill', past && on > 0.5 ? '#9BC7E0' : '#E0485E'); d.setAttribute('stroke', past && on > 0.5 ? '#2B6CB0' : '#8E0E1E'); });
        ['e1', 'e2', 'e3', 'e4'].forEach((id, i) => A.op(q('#' + id), A.seg(u, 0.1 + i * 0.1, 0.18 + i * 0.1)));
        A.op(q('#c3'), A.seg(u, 0.6, 0.7));
      } },
    { kicker: 'Job 2 · Blood sugar', badge: 'Islets', d: 9,
      caption: 'In the islets, <r>beta cells</r> release insulin to lower blood glucose. <r>Alpha cells</r> release glucagon to raise it.',
      art: (A) => `<circle cx="330" cy="820" r="235" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="7"/>
        ${CELLS.map(([x, y, outer], i) => `<circle class="${outer ? 'al' : 'be'}" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="28" fill="${outer ? '#F2C230' : '#5AA9E6'}" stroke="#0F1B2D" stroke-width="4"/>`).join('')}
        ${A.label(330, 1100, 'ISLET (ZOOMED IN)', { size: 22 })}
        <rect x="660" y="500" width="320" height="380" rx="40" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="7"/>
        <rect x="695" y="540" width="250" height="190" rx="18" fill="#fff" stroke="#0F1B2D" stroke-width="5"/>
        <text id="num" x="820" y="670" text-anchor="middle" font-size="100" fill="#0F1B2D">90</text>${A.label(820, 712, 'mg/dL', { size: 24, fill: '#8A93A3' })}
        ${A.label(820, 790, 'BLOOD', { size: 24 })}${A.label(820, 830, 'GLUCOSE', { size: 24 })}
        <text id="dir" x="820" y="465" text-anchor="middle" font-size="48" fill="#C8102E"></text>
        ${dots(7, 'ins', 12, '#2B6CB0', '#0F1B2D')}${dots(7, 'gcg', 12, '#B8901A', '#0F1B2D')}
        ${A.chip(540, 1190, 'beta cells: insulin, glucose down', { fill: '#2B6CB0', id: 'c1', size: 28 })}
        ${A.chip(540, 1280, 'alpha cells: glucagon, glucose up', { fill: '#B8901A', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const v = glu(u), n = q('#num'); n.textContent = Math.round(v); n.setAttribute('fill', v < 70 ? '#C8102E' : v > 140 ? '#B8901A' : '#0F1B2D');
        const insOn = A.seg(u, 0.12, 0.16) * (1 - A.seg(u, 0.4, 0.44)), gOn = A.seg(u, 0.55, 0.59) * (1 - A.seg(u, 0.82, 0.86));
        q('#dir').textContent = insOn > 0.5 ? 'insulin ↓' : gOn > 0.5 ? 'glucagon ↑' : ''; q('#dir').setAttribute('fill', insOn > 0.5 ? '#2B6CB0' : '#B8901A');
        qa('.be').forEach((c) => c.setAttribute('fill', insOn > 0.5 ? '#2B6CB0' : '#5AA9E6')); qa('.al').forEach((c) => c.setAttribute('fill', gOn > 0.5 ? '#E0A800' : '#F2C230'));
        const fly = (els, on, src) => els.forEach((d, i) => { const k = (lt * 0.5 + i / els.length) % 1, [x0, y0] = src[i % src.length]; d.setAttribute('cx', A.lerp(x0, 690, k)); d.setAttribute('cy', A.lerp(y0, 640, k) - 60 * Math.sin(k * Math.PI)); A.op(d, on * Math.min(1, (1 - k) * 6, k * 8)); });
        fly(qa('.ins'), insOn, CELLS.filter((c) => !c[2])); fly(qa('.gcg'), gOn, CELLS.filter((c) => c[2]));
        A.op(q('#c1'), A.seg(u, 0.15, 0.25)); A.op(q('#c2'), A.seg(u, 0.57, 0.67));
      } },
    { kicker: 'Nursing · Key numbers', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Fasting glucose', 'Normal: 70–99 mg/dL', '100–125 is prediabetes. 126 or higher on two tests points to diabetes.'],
        ['Lipase and amylase', 'Rise in pancreatitis', 'Lipase is more specific. Expect severe upper abdominal pain that can spread to the back.'],
        ['Hypoglycemia', 'Under 70 mg/dL', 'Shaky, sweaty, fast heart rate, confused, or irritable.'],
        ['Hyperglycemia', 'Too much glucose', 'Thirst, frequent urination, and blurred vision.']],
      trap: 'rule of 15. Glucose under 70 mg/dL and able to swallow: give 15 g of fast-acting carbs, then recheck in 15 minutes.' },
    { kind: 'end', d: 4 },
  ],
};
