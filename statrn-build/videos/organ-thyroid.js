// How your organs work: the thyroid (TRH -> TSH -> T3/T4, metabolism, negative feedback, calcitonin)
const mix = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`; };
const TH = '#E07A8B';
// butterfly gland wrapped around the front of the trachea; local size about 330 x 380
const thy = (x, y, s, id, para = false) => `<g id="${id}" transform="translate(${x} ${y}) scale(${s})">
  <rect x="-40" y="-190" width="80" height="380" rx="30" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/>
  ${[-150, -100, -50, 0, 50, 100, 150].map((yy) => `<line x1="-34" y1="${yy}" x2="34" y2="${yy}" stroke="#B8C4D6" stroke-width="6"/>`).join('')}
  <ellipse class="lobe" cx="-95" cy="10" rx="62" ry="128" transform="rotate(-10 -95 10)" fill="${TH}" stroke="#0F1B2D" stroke-width="6"/>
  <ellipse class="lobe" cx="95" cy="10" rx="62" ry="128" transform="rotate(10 95 10)" fill="${TH}" stroke="#0F1B2D" stroke-width="6"/>
  <rect class="lobe" x="-70" y="30" width="140" height="56" rx="24" fill="${TH}" stroke="#0F1B2D" stroke-width="6"/>
  ${para ? [[-110, -60], [-110, 80], [110, -60], [110, 80]].map(([px, py]) => `<circle class="pt" cx="${px}" cy="${py}" r="20" fill="#F2C230" stroke="#0F1B2D" stroke-width="4" stroke-dasharray="6 5"/>`).join('') : ''}</g>`;
const glow = (qa, k) => qa('.lobe').forEach((l) => l.setAttribute('fill', mix(TH, '#FFB547', k)));
const tag = (cls, t, r, fill, stroke, color = '#0F1B2D') => `<g class="${cls}" opacity="0"><circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="4"/><text y="${r * 0.34}" text-anchor="middle" font-size="${r * 0.85}" fill="${color}">${t}</text></g>`;
const bar = (x, y, w, id, label, fill) => `<text x="${x}" y="${y - 16}" font-size="30" fill="#0F1B2D">${label}</text><rect x="${x}" y="${y}" width="${w}" height="50" rx="25" fill="#fff" stroke="#0F1B2D" stroke-width="5"/><rect id="${id}" x="${x + 5}" y="${y + 5}" width="0" height="40" rx="20" fill="${fill}"/>`;

export default {
  title: 'The<br>thyroid', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Your body’s metabolism dial', sub2: 'Brain signal, hormones, feedback, calcium',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · The signal', badge: 'Brain to neck', d: 8,
      caption: 'The <r>hypothalamus</r> releases TRH. TRH tells the <r>pituitary</r> to release TSH, and TSH tells the thyroid to get to work.',
      art: (A) => `${A.brain(620, 600, 1.05, 'br')}
        <path d="M612,736 L605,770" stroke="#0F1B2D" stroke-width="8"/><ellipse cx="603" cy="785" rx="26" ry="18" fill="#7A4FB5" stroke="#0F1B2D" stroke-width="5"/>
        <circle cx="618" cy="708" r="18" fill="#F2C230" stroke="#0F1B2D" stroke-width="5"/>
        <path id="tshp" d="M600,805 C560,880 560,930 540,1000" fill="none" stroke="#5B6676" stroke-width="5" stroke-dasharray="10 10"/>
        ${thy(540, 1150, 0.8, 'th')}
        <line x1="356" y1="640" x2="600" y2="705" stroke="#0F1B2D" stroke-width="4"/><line x1="356" y1="800" x2="578" y2="788" stroke="#0F1B2D" stroke-width="4"/>
        ${A.chip(60, 640, 'hypothalamus: TRH', { fill: '#B8901A', size: 26, anchor: 'start', id: 'c1' })}
        ${A.chip(60, 800, 'pituitary: TSH', { fill: '#7A4FB5', size: 26, anchor: 'start', id: 'c2' })}
        ${A.chip(800, 1150, 'thyroid', { fill: '#C8102E', size: 30, id: 'c3' })}
        ${Array.from({ length: 3 }, () => '<circle class="trh" r="8" fill="#F2C230" stroke="#B8901A" stroke-width="3" opacity="0"/>').join('')}
        ${Array.from({ length: 6 }, () => '<circle class="tsh" r="12" fill="#7A4FB5" stroke="#4B2C7A" stroke-width="3" opacity="0"/>').join('')}`,
      anim(u, lt, q, qa, A) {
        const a1 = A.seg(u, 0.08, 0.18), a2 = A.seg(u, 0.3, 0.4);
        qa('.trh').forEach((d, i) => { const k = (lt * 0.8 + i / 3) % 1; d.setAttribute('cx', A.lerp(618, 604, k)); d.setAttribute('cy', A.lerp(712, 785, k)); A.op(d, a1); });
        const p = q('#tshp'), L = p.getTotalLength();
        qa('.tsh').forEach((d, i) => { const k = (lt * 0.4 + i / 6) % 1, P = p.getPointAtLength(L * k); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, a2 * (k < 0.92 ? 1 : 0)); });
        glow(qa, A.seg(u, 0.5, 0.65) * (0.6 + 0.4 * Math.sin(lt * 4)));
        A.op(q('#c1'), a1); A.op(q('#c2'), A.seg(u, 0.2, 0.3)); A.op(q('#c3'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 2 · T3 and T4', badge: 'Metabolism', d: 8,
      caption: 'Using <r>iodine</r> from food, the thyroid makes T4 and T3. They set your <r>metabolic rate</r>: how fast your cells burn fuel and make heat.',
      art: (A) => `${thy(300, 760, 0.95, 'th2')}
        ${A.chip(300, 470, 'iodine from food', { fill: '#7A4FB5', size: 28, id: 'c1' })}
        <path id="hp" d="M410,780 C600,780 760,820 760,1000" fill="none" stroke="#F4B6C1" stroke-width="40" stroke-linecap="round"/>
        ${Array.from({ length: 5 }, () => tag('io', 'I', 20, '#B79AE0', '#7A4FB5')).join('')}
        ${Array.from({ length: 6 }, (_, i) => tag('hm', i % 3 ? 'T4' : 'T3', 28, '#FFD86B', '#B8901A')).join('')}
        <path d="M570,1180 A190,190 0 0 1 950,1180" fill="none" stroke="#0F1B2D" stroke-width="10"/>
        <path d="M580,1140 A180,180 0 0 1 640,1050" fill="none" stroke="#5AA9E6" stroke-width="22"/><path d="M880,1050 A180,180 0 0 1 940,1140" fill="none" stroke="#C8102E" stroke-width="22"/>
        <line id="ndl" x1="760" y1="1180" x2="760" y2="1030" stroke="#0F1B2D" stroke-width="10" stroke-linecap="round"/><circle cx="760" cy="1180" r="18" fill="#0F1B2D"/>
        ${A.label(585, 1230, 'SLOW', { size: 26, fill: '#2B6CB0' })}${A.label(935, 1230, 'FAST', { size: 26, fill: '#C8102E' })}${A.label(760, 1290, 'METABOLIC RATE', { size: 28 })}
        ${A.chip(820, 600, 'into the blood', { fill: '#B8901A', size: 28, id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        qa('.io').forEach((g, i) => { const k = (lt * 0.5 + i / 5) % 1, x = 230 + (i * 37) % 140; g.setAttribute('transform', `translate(${x} ${A.lerp(520, 730, k)})`); A.op(g, A.seg(u, 0.05, 0.15) * (k < 0.85 ? 1 : 0)); });
        const p = q('#hp'), L = p.getTotalLength();
        qa('.hm').forEach((g, i) => { const k = (lt * 0.3 + i / 6) % 1, P = p.getPointAtLength(L * k); g.setAttribute('transform', `translate(${P.x} ${P.y})`); A.op(g, A.seg(u, 0.25, 0.35) * (k < 0.92 ? 1 : 0)); });
        glow(qa, A.seg(u, 0.15, 0.3) * 0.6); A.op(q('#c2'), A.seg(u, 0.3, 0.4));
        const ang = A.lerp(-70, 20, A.seg(u, 0.35, 0.8)) + 2 * Math.sin(lt * 5); q('#ndl').setAttribute('transform', `rotate(${ang} 760 1180)`);
      } },
    { kicker: 'Step 3 · Feedback', badge: 'Self-correcting', d: 8,
      caption: 'When T3 and T4 run high, they tell the hypothalamus and pituitary to <r>slow down</r>. Less TSH means less hormone. That’s <r>negative feedback</r>.',
      art: (A) => `${A.chip(300, 500, 'hypothalamus', { fill: '#B8901A', id: 'n1' })}${A.chip(300, 740, 'pituitary', { fill: '#7A4FB5', id: 'n2' })}
        ${A.arrow(300, 540, 300, 690, { c: '#0F1B2D', w: 8 })}${A.label(320, 625, 'TRH', { size: 26, anchor: 'start' })}
        ${A.arrow(300, 780, 300, 925, { c: '#0F1B2D', w: 8 })}${A.label(320, 865, 'TSH', { size: 26, anchor: 'start' })}
        ${thy(300, 1080, 0.55, 'th3')}
        <path id="fb" d="M420,1060 C760,1060 760,500 440,500" fill="none" stroke="#C8102E" stroke-width="12" stroke-dasharray="22 14"/>
        <path id="fb2" d="M660,760 L430,742" fill="none" stroke="#C8102E" stroke-width="10" stroke-dasharray="22 14"/>
        <g id="minus"><circle cx="690" cy="780" r="46" fill="#C8102E"/><rect x="666" y="773" width="48" height="14" rx="7" fill="#fff"/></g>
        ${Array.from({ length: 4 }, () => '<circle class="tsh" r="12" fill="#7A4FB5" stroke="#4B2C7A" stroke-width="3"/>').join('')}
        ${bar(540, 1190, 450, 'b1', 'T3 + T4', '#F2C230')}${bar(540, 1300, 450, 'b2', 'TSH', '#7A4FB5')}`,
      anim(u, lt, q, qa, A) {
        const hi = A.seg(u, 0.05, 0.4), fb = A.seg(u, 0.4, 0.55), dn = A.seg(u, 0.55, 0.9);
        const t4 = 0.45 + 0.5 * hi - 0.45 * dn, tsh = 0.6 - 0.45 * dn;
        q('#b1').setAttribute('width', 440 * t4); q('#b2').setAttribute('width', 440 * tsh);
        ['#fb', '#fb2', '#minus'].forEach((id) => A.op(q(id), fb)); q('#fb').setAttribute('stroke-dashoffset', -lt * 60); q('#fb2').setAttribute('stroke-dashoffset', -lt * 60);
        glow(qa, 0.6 * hi * (1 - dn));
        qa('.tsh').forEach((d, i) => { const k = (lt * 0.6 + i / 4) % 1; d.setAttribute('cx', 300); d.setAttribute('cy', A.lerp(790, 920, k)); A.op(d, 1 - 0.85 * dn); });
      } },
    { kicker: 'Step 4 · Calcium', badge: 'Calcitonin', d: 8,
      caption: 'The thyroid also makes <r>calcitonin</r>, which lowers blood calcium by slowing its release from bone. The <r>parathyroids</r> behind it raise calcium.',
      art: (A) => `${thy(280, 700, 0.95, 'th4', true)}
        <g transform="translate(800 700)"><rect x="-40" y="-150" width="80" height="300" fill="#F5EEDC" stroke="#0F1B2D" stroke-width="6"/>
          ${[[-34, -165], [34, -165], [-34, 165], [34, 165]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="44" fill="#F5EEDC" stroke="#0F1B2D" stroke-width="6"/>`).join('')}
          <rect x="-34" y="-150" width="68" height="300" fill="#F5EEDC"/></g>
        ${A.label(800, 965, 'BONE', { size: 26 })}
        <path id="ctp" d="M410,680 C540,620 640,640 740,690" fill="none" stroke="#5B6676" stroke-width="5" stroke-dasharray="10 10"/>
        ${Array.from({ length: 4 }, () => '<circle class="ct" r="13" fill="#2E8B57" stroke="#1B5E3A" stroke-width="3" opacity="0"/>').join('')}
        ${A.chip(580, 560, 'calcitonin', { fill: '#2E8B57', size: 28, id: 'c1' })}
        ${A.chip(280, 960, 'parathyroids: PTH raises Ca²⁺', { fill: '#F2C230', color: '#0F1B2D', size: 26, id: 'c2' })}
        ${A.vessel(80, 1030, 920, 110, 'BLOOD', 'vs')}
        ${Array.from({ length: 12 }, () => tag('ca', 'Ca', 22, '#fff', '#5B6676')).join('')}
        ${A.chip(540, 1250, 'blood calcium falls', { fill: '#C8102E', size: 28, id: 'c3' })}`,
      anim(u, lt, q, qa, A) {
        const p = q('#ctp'), L = p.getTotalLength(), on = A.seg(u, 0.1, 0.2);
        qa('.ct').forEach((d, i) => { const k = (lt * 0.5 + i / 4) % 1, P = p.getPointAtLength(L * k); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, on * (k < 0.9 ? 1 : 0)); });
        A.op(q('#c1'), on); A.op(q('#c2'), A.seg(u, 0.55, 0.65)); A.op(q('#c3'), A.seg(u, 0.4, 0.5));
        qa('.pt').forEach((c) => c.setAttribute('r', 20 + 4 * A.seg(u, 0.55, 0.65) * Math.max(0, Math.sin(lt * 4))));
        const drop = A.seg(u, 0.2, 0.55);
        qa('.ca').forEach((g, i) => { const x = 150 + ((lt * 60 + i * 75) % 820); g.setAttribute('transform', `translate(${x} ${1100 - (i % 2) * 22})`); A.op(g, i % 2 && i > 4 ? 1 - drop : 1); });
      } },
    { kicker: 'Nursing · Hypo vs hyper', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Hypothyroidism', 'Everything slows down', 'Slow HR, feels cold, weight gain, tired, constipation, dry skin.'],
        ['Hyperthyroidism', 'Everything speeds up', 'Fast HR, feels hot, weight loss, anxious, tremor, diarrhea.'],
        ['TSH', 'About 0.4–4.0 mIU/L', 'High in primary hypothyroidism: the pituitary pushes harder. Low in primary hyperthyroidism.'],
        ['Thyroid storm', 'Hyperthyroid emergency', 'High fever, very fast HR, agitation. Get help fast.']],
      trap: 'after a thyroidectomy, watch for low calcium (the parathyroids sit right behind the thyroid) and for airway trouble.' },
    { kind: 'end', d: 4 },
  ],
};
