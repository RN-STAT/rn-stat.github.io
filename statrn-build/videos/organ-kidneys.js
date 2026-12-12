// How your organs work: the kidneys (organ overview; the nephron has its own video)
const dots = (n, cls, r, fill, stroke = 'none') => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const along = (q, el, f) => { const p = typeof el === 'string' ? q(el) : el; return p.getPointAtLength(p.getTotalLength() * Math.max(0, Math.min(1, f))); };
const sac = 'M-110,-30 C-110,-100 110,-100 110,-30 C110,40 50,80 0,80 C-50,80 -110,40 -110,-30Z';
const bladder = (x, y, s, id) => `<g transform="translate(${x} ${y}) scale(${s})"><clipPath id="${id}c"><path d="${sac}"/></clipPath>
  <path d="${sac}" fill="#FFF6D8"/><rect id="${id}f" x="-120" y="80" width="240" height="0" fill="#F2C230" clip-path="url(#${id}c)"/><path d="${sac}" fill="none" stroke="#0F1B2D" stroke-width="6"/></g>`;
const drop = 'M0,-30 C15,-10 22,5 22,14 C22,28 12,36 0,36 C-12,36 -22,28 -22,14 C-22,5 -15,-10 0,-30Z';
const ion = (x, t, c) => `<circle cx="${x}" cy="0" r="28" fill="${c}" stroke="#0F1B2D" stroke-width="4"/><text x="${x}" y="9" text-anchor="middle" font-size="24" fill="#0F1B2D">${t}</text>`;
const pan = (id, inner) => `<g id="${id}"><path d="M-80,0 Q0,70 80,0Z" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/><line x1="-70" y1="0" x2="0" y2="-110" stroke="#0F1B2D" stroke-width="4"/><line x1="70" y1="0" x2="0" y2="-110" stroke="#0F1B2D" stroke-width="4"/><g transform="translate(0 -30)">${inner}</g></g>`;
const bone = (x, y) => {
  const ends = [[-200, -36], [-200, 36], [200, -36], [200, 36]];
  const shapes = (st) => ends.map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="44" ${st}/>`).join('') + `<rect x="-200" y="-36" width="400" height="72" ${st}/>`;
  return `<g transform="translate(${x} ${y})">${shapes('fill="#FFF6E8" stroke="#0F1B2D" stroke-width="12"')}${shapes('fill="#FFF6E8"')}<rect x="-170" y="-18" width="340" height="36" rx="18" fill="#E0485E" opacity=".55"/></g>`;
};

export default {
  title: 'The<br>kidneys', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Your blood’s filter and balancer', sub2: 'Filter, balance, BP, and hormones',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Job 1 · Filter', badge: 'Remove wastes', d: 8,
      caption: 'Each kidney filters your blood through about <r>a million nephrons</r>. Wastes like <r>urea</r> and <r>creatinine</r> leave in the urine.',
      art: (A) => `<line x1="500" y1="520" x2="500" y2="1110" stroke="#C8102E" stroke-width="30" stroke-linecap="round"/>
        <path id="ra1" d="M500,690 L300,700" stroke="#C8102E" stroke-width="16" stroke-linecap="round" fill="none"/><path id="ra2" d="M500,690 L780,700" stroke="#C8102E" stroke-width="16" stroke-linecap="round" fill="none"/>
        <line x1="580" y1="520" x2="580" y2="1110" stroke="#3B5BA9" stroke-width="30" stroke-linecap="round"/>
        <path d="M300,748 L580,748 M780,748 L580,748" stroke="#3B5BA9" stroke-width="16" stroke-linecap="round" fill="none"/>
        <path id="ur1" d="M300,790 C320,950 420,1080 480,1180" fill="none" stroke="#E0B800" stroke-width="12" stroke-linecap="round"/>
        <path id="ur2" d="M780,790 C760,950 660,1080 600,1180" fill="none" stroke="#E0B800" stroke-width="12" stroke-linecap="round"/>
        <g transform="translate(260 730) scale(-1 1)">${A.kidney(0, 0, 0.9, 'k1a')}</g>${A.kidney(820, 730, 0.9, 'k1b')}
        ${bladder(540, 1250, 0.9, 'bl1')}
        ${dots(8, 'rd1', 10, '#8E0E1E')}${dots(8, 'yd1', 9, '#F2C230', '#B8901A')}
        ${A.chip(540, 455, 'about 1 million nephrons each', { fill: '#0F1B2D', id: 'c1', size: 28 })}
        ${A.chip(200, 1080, 'urea', { fill: '#B8901A', id: 'c2', size: 28 })}${A.chip(880, 1080, 'creatinine', { fill: '#B8901A', id: 'c3', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.05, 0.15), b = A.seg(u, 0.3, 0.4);
        qa('.rd1').forEach((d, i) => { const P = along(q, i % 2 ? '#ra2' : '#ra1', (lt * 0.6 + i / 8) % 1); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, a); });
        qa('.yd1').forEach((d, i) => { const k = (lt * 0.4 + i / 8) % 1, P = along(q, i % 2 ? '#ur2' : '#ur1', k); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, b * (k > 0.94 ? 0 : 1)); });
        const h = 50 + 70 * A.seg(u, 0.35, 0.95); q('#bl1f').setAttribute('y', 80 - h); q('#bl1f').setAttribute('height', h);
        A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.4, 0.5)); A.op(q('#c3'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Job 2 · Balance', badge: 'Water + electrolytes', d: 7,
      caption: 'Your kidneys keep <r>water</r> and electrolytes like <r>Na⁺</r> and <r>K⁺</r> in balance. Extra goes out in the urine. What you need stays in.',
      art: (A) => `${A.kidney(540, 560, 0.75, 'k2')}
        ${A.arrow(540, 700, 540, 860, { c: '#5B6676', w: 8, id: 'ar2' })}${A.chip(810, 560, 'adjusts the urine', { fill: '#B8901A', id: 'c4', size: 28 })}
        <path d="M540,900 L480,1020 L600,1020Z" fill="#0F1B2D"/>
        <line id="beam2" x1="210" y1="900" x2="870" y2="900" stroke="#0F1B2D" stroke-width="14" stroke-linecap="round"/><circle cx="540" cy="900" r="14" fill="#C8102E"/>
        ${pan('p2a', `<path d="${drop}" transform="translate(-30 -10)" fill="#5AA9E6" stroke="#2B6CB0" stroke-width="4"/><path d="${drop}" transform="translate(30 -10)" fill="#5AA9E6" stroke="#2B6CB0" stroke-width="4"/>`)}
        ${pan('p2b', ion(-32, 'Na⁺', '#fff') + ion(32, 'K⁺', '#B99BE0'))}
        ${A.chip(210, 1170, 'water', { fill: '#2B6CB0', id: 'c1', size: 28 })}${A.chip(870, 1170, 'electrolytes', { fill: '#7A4FB5', id: 'c2', size: 28 })}
        ${A.chip(540, 1280, 'kept in balance', { fill: '#2E8B57', id: 'c3', size: 30 })}`,
      anim(u, lt, q, qa, A) {
        const ang = (14 * (1 - A.seg(u, 0.15, 0.8)) * Math.cos(lt * 2.4)) * Math.PI / 180, c = Math.cos(ang), s = Math.sin(ang);
        q('#beam2').setAttribute('x1', 540 - 330 * c); q('#beam2').setAttribute('y1', 900 - 330 * s); q('#beam2').setAttribute('x2', 540 + 330 * c); q('#beam2').setAttribute('y2', 900 + 330 * s);
        q('#p2a').setAttribute('transform', `translate(${540 - 330 * c} ${900 - 330 * s + 110})`); q('#p2b').setAttribute('transform', `translate(${540 + 330 * c} ${900 + 330 * s + 110})`);
        q('#k2').setAttribute('transform', `translate(540 560) scale(${0.75 * (1 + 0.03 * Math.sin(lt * 4))})`);
        A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.2, 0.3)); A.op(q('#c3'), A.seg(u, 0.75, 0.85)); A.op(q('#c4'), A.seg(u, 0.05, 0.15)); A.op(q('#ar2'), A.seg(u, 0.05, 0.15));
      } },
    { kicker: 'Job 3 · Blood pressure', badge: 'Renin', d: 8,
      caption: 'When blood pressure drops, your kidneys release <r>renin</r>. That starts a chain that tightens vessels and holds salt and water, so BP rises.',
      art: (A) => `<path id="rn3" d="M300,820 C300,900 300,960 330,1040" fill="none" stroke="#7A4FB5" stroke-width="6" stroke-dasharray="10 10"/>
        ${A.kidney(280, 690, 0.85, 'k3')}
        <g id="v3"><rect id="v3r" x="100" y="1000" width="880" height="84" rx="42" fill="#FBDDE2" stroke="#C8102E" stroke-width="5"/></g>
        ${A.label(960, 1120, 'BLOOD VESSEL', { size: 22, fill: '#C8102E', anchor: 'end' })}
        <rect x="600" y="520" width="380" height="250" rx="36" fill="#0F1B2D"/>${A.label(790, 590, 'BLOOD PRESSURE', { size: 24, fill: '#9AA6B8' })}
        <text id="bp3" x="790" y="700" text-anchor="middle" font-size="84" fill="#FF6B7D">88/56</text>
        ${dots(7, 'rn', 12, '#B99BE0', '#4B2C7A')}
        ${A.chip(790, 460, 'BP drops', { fill: '#C8102E', id: 'c1', size: 28 })}${A.chip(420, 860, 'renin', { fill: '#7A4FB5', id: 'c2', size: 28 })}
        ${A.chip(300, 1220, 'vessels tighten', { fill: '#0F1B2D', id: 'c3', size: 28 })}${A.chip(770, 1220, 'holds salt + water', { fill: '#2B6CB0', id: 'c4', size: 28 })}
        ${A.chip(790, 860, 'BP rises', { fill: '#2E8B57', id: 'c5', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const on = A.seg(u, 0.15, 0.22) * (1 - A.seg(u, 0.85, 0.95));
        qa('.rn').forEach((d, i) => {
          const k = (lt * 0.35 + i / 7) % 1; let P;
          if (k < 0.35) P = along(q, '#rn3', k / 0.35); else P = { x: A.lerp(330, 940, (k - 0.35) / 0.65), y: 1042 };
          d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, on * (k > 0.95 ? 0 : 1));
        });
        const t = A.seg(u, 0.4, 0.6); q('#v3r').setAttribute('height', 84 - 28 * t); q('#v3r').setAttribute('y', 1000 + 14 * t);
        const r = A.seg(u, 0.55, 0.9), sy = Math.round(A.lerp(88, 118, r)), di = Math.round(A.lerp(56, 76, r));
        q('#bp3').textContent = `${sy}/${di}`; q('#bp3').setAttribute('fill', r > 0.6 ? '#7CD992' : '#FF6B7D');
        A.op(q('#c1'), A.seg(u, 0.03, 0.12)); A.op(q('#c2'), A.seg(u, 0.18, 0.28)); A.op(q('#c3'), A.seg(u, 0.4, 0.5)); A.op(q('#c4'), A.seg(u, 0.5, 0.6)); A.op(q('#c5'), A.seg(u, 0.8, 0.9));
      } },
    { kicker: 'Job 4 · Hormones', badge: 'Blood + bones', d: 8,
      caption: 'Your kidneys make <r>erythropoietin</r> (EPO), which tells bone marrow to make red blood cells. They also <r>activate vitamin D</r> for strong bones.',
      art: (A) => `<path id="ep4" d="M320,640 C450,700 600,800 640,950" fill="none" stroke="#0F1B2D" stroke-width="5" stroke-dasharray="10 10"/>
        <path id="vd4" d="M230,770 C210,950 300,1130 440,1060" fill="none" stroke="#B8901A" stroke-width="5" stroke-dasharray="10 10"/>
        ${A.kidney(230, 620, 0.8, 'k4')}${bone(680, 1000)}${A.label(680, 1120, 'BONE MARROW', { size: 22, fill: '#C8102E' })}
        ${Array.from({ length: 4 }, () => `<g class="ep"><circle r="28" fill="#0F1B2D"/><text y="7" text-anchor="middle" font-size="18" fill="#fff">EPO</text></g>`).join('')}
        ${Array.from({ length: 3 }, () => `<g class="vd"><circle r="26" fill="#F2C230" stroke="#B8901A" stroke-width="4"/><text y="10" text-anchor="middle" font-size="28" fill="#0F1B2D">D</text></g>`).join('')}
        ${Array.from({ length: 7 }, () => `<ellipse class="rbc" rx="24" ry="14" fill="#C8102E" stroke="#8E0E1E" stroke-width="3" opacity="0"/>`).join('')}
        ${A.chip(820, 560, 'red blood cells', { fill: '#C8102E', id: 'c1', size: 28 })}
        ${A.chip(230, 1230, 'active vitamin D', { fill: '#B8901A', id: 'c2', size: 28 })}${A.chip(730, 1230, 'helps absorb calcium', { fill: '#0F1B2D', id: 'c3', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.05, 0.12) * (1 - A.seg(u, 0.85, 0.95)), b = A.seg(u, 0.5, 0.58);
        qa('.ep').forEach((g, i) => { const k = (lt * 0.4 + i / 4) % 1, P = along(q, '#ep4', k); g.setAttribute('transform', `translate(${P.x} ${P.y})`); A.op(g, a * (k > 0.92 ? 0 : 1)); });
        qa('.vd').forEach((g, i) => { const k = (lt * 0.4 + i / 3) % 1, P = along(q, '#vd4', k); g.setAttribute('transform', `translate(${P.x} ${P.y})`); A.op(g, b * (k > 0.92 ? 0 : 1)); });
        const rb = A.seg(u, 0.25, 0.35);
        qa('.rbc').forEach((e, i) => { const k = (lt * 0.35 + i / 7) % 1; e.setAttribute('cx', A.lerp(700 + (i % 3) * 60, 760 + (i % 4) * 40, k)); e.setAttribute('cy', A.lerp(960, 620, k)); A.op(e, rb * (1 - k * k)); });
        A.op(q('#c1'), A.seg(u, 0.3, 0.4)); A.op(q('#c2'), A.seg(u, 0.55, 0.65)); A.op(q('#c3'), A.seg(u, 0.68, 0.78));
      } },
    { kicker: 'Nursing · Kidney numbers', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Urine output', 'At least 0.5 mL/kg/h', 'About 30 mL/h for most adults. Report less.'],
        ['Creatinine', 'About 0.6–1.2 mg/dL', 'Rises when kidney function falls.'],
        ['BUN', 'About 10–20 mg/dL', 'Blood urea nitrogen. Can also rise with dehydration or a GI bleed.'],
        ['GFR', '90 mL/min or higher', 'How much blood the kidneys filter each minute. Lower means weaker kidneys.']],
      trap: 'creatinine is the better marker of kidney function. BUN also rises with dehydration or GI bleeding.' },
    { kind: 'end', d: 4 },
  ],
};
