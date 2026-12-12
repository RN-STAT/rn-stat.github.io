// How your organs work: the large intestine. Path, absorb water, gut bacteria, store and empty.
const COLON = 'M290,1130 L290,640 C290,580 320,560 380,560 L720,560 C780,560 800,590 800,640 L800,1000 C800,1080 720,1085 660,1110 C600,1135 545,1150 545,1210 L545,1300';
const ILEUM = 'M480,1060 C420,1080 380,1110 330,1120';
// colon with haustra; p = id prefix
const colon = (p, fill = '#E8B49A') => `
  <path d="${ILEUM}" fill="none" stroke="#0F1B2D" stroke-width="50" stroke-linecap="round"/><path d="${ILEUM}" fill="none" stroke="#F9D3DA" stroke-width="36" stroke-linecap="round"/>
  <path d="M265,1195 C250,1240 225,1260 205,1285" fill="none" stroke="#0F1B2D" stroke-width="30" stroke-linecap="round"/><path d="M265,1195 C250,1240 225,1260 205,1285" fill="none" stroke="${fill}" stroke-width="18" stroke-linecap="round"/>
  <path d="${COLON}" fill="none" stroke="#0F1B2D" stroke-width="104" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="290" cy="1150" r="66" fill="${fill}" stroke="#0F1B2D" stroke-width="8"/>
  <path id="${p}" d="${COLON}" fill="none" stroke="${fill}" stroke-width="88" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="290" cy="1150" r="58" fill="${fill}"/>
  <path d="${COLON}" fill="none" stroke="#0F1B2D" stroke-opacity=".55" stroke-width="88" stroke-dasharray="5 55" stroke-dashoffset="30"/>`;
const dots = (n, cls, r, fill, stroke) => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const mix = (a, b, k) => `rgb(${[0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * k)).join(',')})`;
const NAMES = [['CECUM', 150, 1060, 0, 'middle'], ['ASCENDING', 365, 850, 0.12, 'start'], ['TRANSVERSE', 540, 480, 0.35, 'middle'], ['DESCENDING', 730, 800, 0.6, 'end'], ['SIGMOID', 760, 1180, 0.8, 'middle'], ['RECTUM', 610, 1300, 0.92, 'start']];
const POUCH = 'M572,655 C500,700 470,820 480,950 C490,1080 540,1150 570,1220 L620,1220 C650,1150 700,1080 710,950 C720,820 690,700 628,655 Z';

export default {
  title: 'The large<br>intestine', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Your body’s water saver', sub2: 'Absorb water, make vitamin K, store stool',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · The path', badge: 'About 1.5 m long', d: 8,
      caption: 'Leftovers enter at the <r>cecum</r>, then travel up, across, and down the colon to the <r>rectum</r>.',
      art: (A) => colon('co1') + dots(7, 'cd', 14, '#B07A4A', '#6B3F1D')
        + NAMES.map(([t, x, y, , an], i) => A.label(x, y, t, { size: 24, id: `n${i}`, anchor: an })).join('')
        + A.label(500, 1030, 'FROM ILEUM', { size: 20, anchor: 'start' }),
      anim(u, lt, q, qa, A) {
        const P = q('#co1'), L = P.getTotalLength();
        qa('.cd').forEach((d, i) => { const k = (lt * 0.12 + i / 7) % 1, pt = P.getPointAtLength(L * k); d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y); A.op(d, A.seg(u, 0.03, 0.1) * Math.min(1, (1 - k) * 10, k * 10)); });
        NAMES.forEach(([, , , t], i) => A.op(q(`#n${i}`), A.seg(u, 0.08 + t * 0.6, 0.14 + t * 0.6)));
      } },
    { kicker: 'Step 2 · Save water', badge: 'Liquid to solid', d: 8,
      caption: 'The colon takes back <r>water and electrolytes</r>, so liquid leftovers slowly firm up into stool.',
      art: (A) => colon('co2') + dots(9, 'sd', 15, '#9BC7E0', '#2B6CB0') + dots(10, 'wd', 10, '#5AA9E6', '#2B6CB0')
        + A.chip(545, 760, 'water + Na⁺', { fill: '#2B6CB0', id: 'c1' }) + A.label(545, 830, 'BACK TO THE BLOOD', { size: 22, fill: '#2B6CB0', id: 'c1b' })
        + A.chip(140, 960, 'liquid', { fill: '#5AA9E6', id: 'c2', size: 28 }) + A.chip(800, 1280, 'formed stool', { fill: '#6B3F1D', id: 'c3', size: 28 }),
      anim(u, lt, q, qa, A) {
        const P = q('#co2'), L = P.getTotalLength();
        qa('.sd').forEach((d, i) => { const k = (lt * 0.1 + i / 9) % 1, pt = P.getPointAtLength(L * k); d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y); d.setAttribute('fill', mix([155, 199, 224], [122, 79, 40], A.seg(k, 0.1, 0.75))); d.setAttribute('r', 15 + 6 * k); A.op(d, A.seg(u, 0.03, 0.1) * Math.min(1, (1 - k) * 10, k * 10)); });
        qa('.wd').forEach((d, i) => {
          const s = 0.08 + (i / 10) * 0.6, pt = P.getPointAtLength(L * s), pt2 = P.getPointAtLength(L * s + 1), nx = -(pt2.y - pt.y), ny = pt2.x - pt.x, m = (lt * 0.6 + i * 0.37) % 1;
          d.setAttribute('cx', pt.x + nx * 130 * m); d.setAttribute('cy', pt.y + ny * 130 * m); A.op(d, A.seg(u, 0.15, 0.25) * (1 - m));
        });
        A.op(q('#c1'), A.seg(u, 0.2, 0.3)); A.op(q('#c1b'), A.seg(u, 0.25, 0.35)); A.op(q('#c2'), A.seg(u, 0.05, 0.15)); A.op(q('#c3'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 3 · Gut bacteria', badge: 'Vitamin K', d: 7,
      caption: 'Trillions of <r>gut bacteria</r> break down leftovers and make <r>vitamin K</r>, which your liver uses to make clotting factors.',
      art: (A) => `<line x1="100" y1="500" x2="980" y2="500" stroke="#0F1B2D" stroke-width="64" stroke-linecap="round"/><line x1="100" y1="500" x2="980" y2="500" stroke="#C8102E" stroke-width="50" stroke-linecap="round"/>
        ${A.label(90, 570, 'BLOOD', { size: 22, anchor: 'start', fill: '#C8102E' })}
        <rect x="70" y="650" width="940" height="420" rx="70" fill="#E8B49A" stroke="#0F1B2D" stroke-width="8"/>
        <rect x="100" y="680" width="880" height="360" rx="50" fill="#F6E1D3"/>
        ${[1, 2, 3, 4, 5].map((i) => `<line x1="${70 + i * 157}" y1="650" x2="${70 + i * 157}" y2="690" stroke="#0F1B2D" stroke-width="6"/><line x1="${70 + i * 157}" y1="1030" x2="${70 + i * 157}" y2="1070" stroke="#0F1B2D" stroke-width="6"/>`).join('')}
        ${Array.from({ length: 10 }, (_, i) => A.bacterium(170 + (i % 5) * 180, 790 + Math.floor(i / 5) * 150, i * 37, 1.3, 'bg')).join('')}
        ${Array.from({ length: 6 }, () => `<g class="vk" opacity="0"><circle r="24" fill="#F2C230" stroke="#8A6A10" stroke-width="4"/><text y="9" text-anchor="middle" font-size="26" fill="#0F1B2D">K</text></g>`).join('')}
        ${A.label(540, 1120, 'COLON (ZOOMED IN)', { size: 22 })}
        ${A.chip(540, 1230, 'vitamin K → clotting factors', { fill: '#B8901A', id: 'c1' })}`,
      anim(u, lt, q, qa, A) {
        qa('.bg').forEach((b, i) => { const x = 170 + (i % 5) * 180 + 14 * Math.sin(lt * 2 + i), y = 790 + Math.floor(i / 5) * 150 + 10 * Math.cos(lt * 2.4 + i); b.setAttribute('transform', `translate(${x} ${y}) rotate(${i * 37 + 12 * Math.sin(lt * 3 + i)}) scale(1.3)`); });
        qa('.vk').forEach((k, i) => { const m = (lt * 0.35 + i / 6) % 1, x0 = 210 + i * 140; let x = x0, y; if (m < 0.6) y = A.lerp(840, 500, m / 0.6); else { y = 500; x = x0 + (m - 0.6) * 300; } k.setAttribute('transform', `translate(${x} ${y})`); A.op(k, A.seg(u, 0.15, 0.25) * Math.min(1, (1 - m) * 6, m * 10)); });
        A.op(q('#c1'), A.seg(u, 0.45, 0.55));
      } },
    { kicker: 'Step 4 · Store and empty', badge: 'Defecation reflex', d: 8,
      caption: 'Stool collects in the <r>rectum</r>. The stretch sends a signal, the <r>defecation reflex</r>, and you feel the urge to go.',
      art: (A) => `<path d="M960,430 C960,560 640,540 600,690" fill="none" stroke="#0F1B2D" stroke-width="104" stroke-linecap="round"/>
        <rect x="575" y="1210" width="40" height="110" fill="#E8B49A" stroke="#0F1B2D" stroke-width="7"/>
        <g id="pw"><clipPath id="pclip"><path d="${POUCH}"/></clipPath><path d="${POUCH}" fill="#E8B49A"/>
          <rect id="st" x="460" y="1220" width="280" height="0" fill="#7A4F28" clip-path="url(#pclip)"/><path d="${POUCH}" fill="none" stroke="#0F1B2D" stroke-width="8"/></g><path id="sg" d="M960,430 C960,560 640,540 600,690" fill="none" stroke="#E8B49A" stroke-width="88" stroke-linecap="round"/>
        <rect x="550" y="1222" width="22" height="40" rx="8" fill="#0F1B2D"/><rect x="618" y="1222" width="22" height="40" rx="8" fill="#0F1B2D"/>
        <ellipse id="lump" rx="38" ry="30" fill="#7A4F28" stroke="#3E2410" stroke-width="4"/>
        <rect x="130" y="560" width="70" height="720" rx="35" fill="#FFF6D8" stroke="#0F1B2D" stroke-width="6"/>${A.label(165, 1330, 'SPINAL CORD', { size: 20 })}
        <path id="nv" d="M480,980 C360,980 260,980 200,980" fill="none" stroke="#7A4FB5" stroke-width="7" stroke-dasharray="14 10"/>
        <path id="up" d="M165,960 L165,580" fill="none" stroke="none"/>
        <circle id="sig" r="16" fill="#7A4FB5" opacity="0"/><circle id="sig2" r="16" fill="#7A4FB5" opacity="0"/>
        <g id="sa">${A.arrow(450, 900, 400, 900, { c: '#C8102E' })}${A.arrow(740, 900, 790, 900, { c: '#C8102E' })}</g>
        ${A.chip(340, 470, 'urge to go', { fill: '#7A4FB5', id: 'c2' })}${A.chip(870, 900, 'stretch', { fill: '#C8102E', id: 'c1', size: 28 })}
        ${A.label(700, 1300, 'SPHINCTERS', { size: 20, anchor: 'start' })}`,
      anim(u, lt, q, qa, A) {
        const P = q('#sg'), L = P.getTotalLength(), k = A.seg(u, 0.03, 0.3), pt = P.getPointAtLength(L * k);
        q('#lump').setAttribute('transform', `translate(${k < 1 ? pt.x : 595} ${k < 1 ? pt.y : 700})`); A.op(q('#lump'), 1 - A.seg(u, 0.28, 0.33));
        const f = A.seg(u, 0.25, 0.5); q('#st').setAttribute('y', 1220 - 380 * f); q('#st').setAttribute('height', 380 * f);
        const s = 1 + 0.14 * A.seg(u, 0.3, 0.5); q('#pw').setAttribute('transform', `translate(595 930) scale(${s} 1) translate(-595 -930)`);
        A.op(q('#sa'), A.seg(u, 0.35, 0.45)); A.op(q('#c1'), A.seg(u, 0.35, 0.45));
        const n = q('#nv'), m = (lt * 0.8) % 1, a = n.getPointAtLength(n.getTotalLength() * m); q('#sig').setAttribute('cx', a.x); q('#sig').setAttribute('cy', a.y); A.op(q('#sig'), A.seg(u, 0.5, 0.55));
        const up = q('#up'), b = up.getPointAtLength(up.getTotalLength() * ((lt * 0.8 + 0.5) % 1)); q('#sig2').setAttribute('cx', b.x); q('#sig2').setAttribute('cy', b.y); A.op(q('#sig2'), A.seg(u, 0.55, 0.6));
        A.op(q('#nv'), A.seg(u, 0.45, 0.52)); A.op(q('#c2'), A.seg(u, 0.58, 0.66));
      } },
    { kicker: 'Nursing · Key checks', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Stool form', 'Bristol scale idea', '<span style="white-space:nowrap">Types 1–2</span> (hard lumps): constipation. <span style="white-space:nowrap">Types 3–4</span> (smooth, soft): normal. <span style="white-space:nowrap">Types 6–7</span> (watery): diarrhea.'],
        ['Diarrhea', 'Fluid and K⁺ loss', 'Watch for dehydration and low potassium. Track I&amp;O.'],
        ['Constipation', 'Common with opioids', 'Expect it and give a bowel regimen as ordered.'],
        ['Prevention', 'Fiber + fluids + activity', 'Unless restricted, encourage fiber, fluids, and walking.']],
      trap: '<i>C. diff</i> spores survive alcohol rub. Wash your hands with soap and water, and use contact precautions.' },
    { kind: 'end', d: 4 },
  ],
};
