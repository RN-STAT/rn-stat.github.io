// How your organs work: the urinary bladder and urination
const dots = (n, cls, r, fill, stroke = 'none') => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const along = (q, id, f) => { const p = q(id); return p.getPointAtLength(p.getTotalLength() * Math.max(0, Math.min(1, f))); };
const SAC = 'M-40,120 C-150,100 -190,10 -180,-60 C-170,-150 -80,-180 0,-180 C80,-180 170,-150 180,-60 C190,10 150,100 40,120 Z';
const RUGAE = ['M-120,-60 q15,-15 30,0 q15,15 30,0', 'M40,-90 q15,-15 30,0 q15,15 30,0', 'M-60,30 q15,-15 30,0 q15,15 30,0', 'M70,20 q15,-15 30,0 q15,15 30,0'];
// bladder with detrusor wall, urine fill, urethra, and two sphincters (internal red, external blue)
const bl = (x, y, s, id, { ureters = true, rugae = false } = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-24" y="100" width="48" height="200" rx="20" fill="#FFF6D8" stroke="#0F1B2D" stroke-width="5"/>
  <g id="${id}s">${ureters ? `<path d="M-140,-120 C-190,-170 -215,-210 -230,-270 M140,-120 C190,-170 215,-210 230,-270" fill="none" stroke="#E0B800" stroke-width="16" stroke-linecap="round"/>` : ''}<clipPath id="${id}c"><path d="${SAC}"/></clipPath><path d="${SAC}" fill="#FFF6D8"/>
    <rect id="${id}f" x="-200" y="120" width="400" height="0" fill="#F2C230" clip-path="url(#${id}c)"/>
    ${rugae ? `<g id="${id}r">${RUGAE.map((d) => `<path d="${d}" fill="none" stroke="#E07A8A" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>` : ''}
    <path d="${SAC}" fill="none" stroke="#E07A8A" stroke-width="18"/><path d="${SAC}" fill="none" stroke="#0F1B2D" stroke-width="4"/></g>
  <rect id="${id}i1" x="-42" y="122" width="42" height="24" rx="6" fill="#C8102E"/><rect id="${id}i2" x="0" y="122" width="42" height="24" rx="6" fill="#C8102E"/>
  <rect id="${id}e1" x="-42" y="215" width="42" height="24" rx="6" fill="#2B6CB0"/><rect id="${id}e2" x="0" y="215" width="42" height="24" rx="6" fill="#2B6CB0"/></g>`;
const fill = (q, id, k) => { const h = 300 * k; q(`#${id}f`).setAttribute('y', 120 - h); q(`#${id}f`).setAttribute('height', h); };
const stretch = (q, id, k) => q(`#${id}s`).setAttribute('transform', `translate(0 120) scale(${k}) translate(0 -120)`);
const sph = (q, id, open) => { const w = 42 - 26 * open; q(`#${id}1`).setAttribute('width', w); q(`#${id}2`).setAttribute('x', 42 - w); q(`#${id}2`).setAttribute('width', w); };

export default {
  title: 'The<br>bladder', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Your body’s urine storage tank', sub2: 'Carry, store, sense, release',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Carry', badge: 'Ureters', d: 7,
      caption: 'Two <r>ureters</r> carry urine from the kidneys down to the bladder. Waves of muscle squeeze it along. This is <r>peristalsis</r>.',
      art: (A) => `<path id="u1a" d="M262,560 C300,750 350,900 395,1000" fill="none" stroke="#E0B800" stroke-width="16" stroke-linecap="round"/>
        <path id="u1b" d="M818,560 C780,750 730,900 685,1000" fill="none" stroke="#E0B800" stroke-width="16" stroke-linecap="round"/>
        <g transform="translate(230 520) scale(-1 1)">${A.kidney(0, 0, 0.6, 'k1a')}</g>${A.kidney(850, 520, 0.6, 'k1b')}
        ${bl(540, 1060, 0.85, 'b1', { ureters: false })}
        ${Array.from({ length: 4 }, () => `<ellipse class="wv1" rx="20" ry="13" fill="#F2C230" stroke="#C8526A" stroke-width="6" opacity="0"/>`).join('')}
        ${A.chip(160, 820, 'ureter', { fill: '#B8901A', id: 'c1', size: 28 })}
        ${A.chip(880, 820, 'peristalsis', { fill: '#C8526A', id: 'c2', size: 28 })}
        ${A.label(720, 1120, 'BLADDER', { size: 26, fill: '#0F1B2D', anchor: 'start' })}`,
      anim(u, lt, q, qa, A) {
        const on = A.seg(u, 0.1, 0.2);
        qa('.wv1').forEach((w, i) => { const k = (lt * 0.4 + (i % 2) * 0.5) % 1, P = along(q, i < 2 ? '#u1a' : '#u1b', k); w.setAttribute('cx', P.x); w.setAttribute('cy', P.y); A.op(w, on * (k > 0.93 ? 0 : 1)); });
        fill(q, 'b1', 0.12 + 0.3 * A.seg(u, 0.2, 0.95));
        A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.35, 0.45));
      } },
    { kicker: 'Step 2 · Store', badge: 'Detrusor muscle', d: 8,
      caption: 'The bladder wall is the <r>detrusor muscle</r>. It stays relaxed and stretches as urine collects, so the bladder can hold more.',
      art: (A) => `${bl(540, 820, 1, 'b2', { rugae: true })}
        ${A.chip(215, 432, 'detrusor relaxes', { fill: '#C8526A', id: 'c1', size: 28 })}
        <g id="v2"><rect x="700" y="1200" width="280" height="80" rx="40" fill="#0F1B2D"/><text id="v2t" x="840" y="1254" text-anchor="middle" font-size="40" fill="#fff">50 mL</text></g>
        ${A.label(840, 1180, 'IN THE BLADDER', { size: 22, fill: '#5B6676' })}
        ${A.chip(260, 1240, 'walls stretch', { fill: '#0F1B2D', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.9); stretch(q, 'b2', 0.7 + 0.42 * k); fill(q, 'b2', 0.2 + 0.55 * k);
        A.op(q('#b2r'), 1 - A.seg(u, 0.2, 0.6));
        q('#v2t').textContent = `${Math.round(A.lerp(50, 300, k) / 10) * 10} mL`;
        A.op(q('#c1'), A.seg(u, 0.08, 0.18)); A.op(q('#c2'), A.seg(u, 0.4, 0.5));
      } },
    { kicker: 'Step 3 · Sense', badge: 'Stretch receptors', d: 8,
      caption: 'At about <r>200–400 mL</r>, stretch receptors in the wall signal the spinal cord and brain. You feel the <r>urge to go</r>.',
      art: (A) => `<line x1="850" y1="700" x2="850" y2="1250" stroke="#0F1B2D" stroke-width="44" stroke-linecap="round"/><line x1="850" y1="700" x2="850" y2="1250" stroke="#F4B6C1" stroke-width="32" stroke-linecap="round"/>
        ${A.brain(740, 600, 0.75, 'br3')}<circle id="glow3" cx="740" cy="590" r="170" fill="#C8102E" opacity="0"/>
        <path id="n3" d="M470,960 C600,1000 760,1120 850,1100 L850,720 C850,680 800,660 780,640" fill="none" stroke="#C8102E" stroke-width="5" stroke-dasharray="10 10"/>
        ${bl(320, 1000, 0.85, 'b3')}
        ${dots(6, 'sg', 12, '#FF6B7D', '#C8102E')}
        ${A.chip(740, 440, 'urge to go', { fill: '#C8102E', id: 'c1', size: 30 })}
        ${A.chip(300, 680, 'stretch receptors', { fill: '#0F1B2D', id: 'c2', size: 28 })}
        ${A.label(850, 1310, 'SPINAL CORD', { size: 22, fill: '#5B6676' })}
        <g id="v3"><rect x="190" y="1280" width="260" height="70" rx="35" fill="#0F1B2D"/><text id="v3t" x="320" y="1328" text-anchor="middle" font-size="36" fill="#fff">150 mL</text></g>`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.6); fill(q, 'b3', 0.35 + 0.4 * k); stretch(q, 'b3', 0.85 + 0.15 * k);
        const v = Math.round(A.lerp(150, 400, k) / 10) * 10; q('#v3t').textContent = `${v} mL`; q('#v3 rect').setAttribute('fill', v >= 200 ? '#C8102E' : '#0F1B2D');
        const on = A.seg(u, 0.25, 0.32);
        qa('.sg').forEach((d, i) => { const t = (lt * 0.55 + i / 6) % 1, P = along(q, '#n3', t); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, on * (t > 0.95 ? 0 : 1)); });
        A.op(q('#glow3'), 0.18 * A.seg(u, 0.5, 0.65) * (0.7 + 0.3 * Math.sin(lt * 6)));
        A.op(q('#c2'), A.seg(u, 0.2, 0.3)); A.op(q('#c1'), A.seg(u, 0.55, 0.65));
      } },
    { kicker: 'Step 4 · Release', badge: 'Two sphincters', d: 8,
      caption: 'The <r>internal sphincter</r> is involuntary. The <r>external sphincter</r> is voluntary. When both relax, the bladder squeezes urine out the <r>urethra</r>.',
      art: (A) => `${bl(540, 720, 1.1, 'b4')}
        ${dots(7, 'dr4', 10, '#F2C230', '#B8901A')}
        ${A.chip(540, 450, 'detrusor squeezes', { fill: '#C8526A', id: 'c3', size: 28 })}
        ${A.chip(250, 864, 'internal (involuntary)', { fill: '#C8102E', id: 'c1', size: 26 })}
        ${A.chip(830, 974, 'external (voluntary)', { fill: '#2B6CB0', id: 'c2', size: 26 })}
        ${A.label(580, 1110, 'URETHRA', { size: 24, anchor: 'start' })}`,
      anim(u, lt, q, qa, A) {
        const o1 = A.seg(u, 0.25, 0.35), o2 = A.seg(u, 0.4, 0.5); sph(q, 'b4i', o1); sph(q, 'b4e', o2);
        const v = A.seg(u, 0.5, 0.95); stretch(q, 'b4', 1 - 0.3 * v); fill(q, 'b4', 0.7 - 0.55 * v);
        qa('.dr4').forEach((d, i) => { const k = (lt * 0.9 + i / 7) % 1; d.setAttribute('cx', 540); d.setAttribute('cy', A.lerp(860, 1300, k)); A.op(d, A.seg(u, 0.5, 0.55) * (1 - A.seg(u, 0.92, 0.98)) * (k > 0.9 ? 0 : 1)); });
        A.op(q('#c1'), A.seg(u, 0.1, 0.2)); A.op(q('#c2'), A.seg(u, 0.2, 0.3)); A.op(q('#c3'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Nursing · Bladder checks', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Urinary retention', 'Bladder can’t empty', 'Lower belly fullness or pain, or small, frequent voids. Check with a bladder scan.'],
        ['Bladder scan', 'Painless ultrasound', 'Shows how much urine is in the bladder. Use it when the patient can’t void.'],
        ['UTI signs', 'Burning, urgency, frequency', 'Also cloudy or foul-smelling urine. Fever or flank pain can mean the kidneys are involved.'],
        ['Catheter care', 'Keep urine flowing', 'Keep the bag below the bladder and the tubing free of kinks. Keep the system closed.']],
      trap: 'in older adults, new confusion can be the first sign of a UTI, sometimes before any urinary symptoms.' },
    { kind: 'end', d: 4 },
  ],
};
