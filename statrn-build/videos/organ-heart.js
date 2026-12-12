// How your organs work: the heart as a two-sided pump (organ overview)
const mix = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`; };
const BLUE_P = 'M150,1290 L150,785 L380,785 L385,1040 L540,1040 L540,690 L475,615';
const RED_P = 'M605,615 L950,615 L950,785 L700,785 L695,1040 L900,1040 L900,1290';
const CH = {
  ra: '<rect id="ch-ra" x="260" y="700" width="240" height="170" rx="44" fill="#BFD6EE" stroke="#0F1B2D" stroke-width="7"/>',
  la: '<rect id="ch-la" x="580" y="700" width="240" height="170" rx="44" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="7"/>',
  rv: '<path id="ch-rv" d="M260,910 H500 V1220 C410,1200 285,1110 260,1000 Z" fill="#BFD6EE" stroke="#0F1B2D" stroke-width="7" stroke-linejoin="round"/>',
  lv: '<path id="ch-lv" d="M580,910 H820 V1000 C800,1130 690,1220 580,1250 Z" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="11" stroke-linejoin="round"/>',
};
const base = (A, flow = true) => `
  <path id="bp" d="${BLUE_P}" fill="none" stroke="#8FB4DC" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/>
  <path id="rp" d="${RED_P}" fill="none" stroke="#E88F9E" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/>
  ${A.lungs(540, 560, 0.6, 'lg')}
  ${Object.values(CH).join('')}
  ${flow ? Array.from({ length: 9 }, () => '<circle class="bd" r="12" fill="#2B6CB0" stroke="#fff" stroke-width="3"/>').join('') + Array.from({ length: 9 }, () => '<circle class="rd" r="12" fill="#8E0E1E" stroke="#fff" stroke-width="3"/>').join('') : ''}
  ${[['RA', 320, 835], ['RV', 320, 1000], ['LA', 640, 835], ['LV', 640, 1000]].map(([t, x, y]) => A.label(x, y + 12, t, { size: 40, ls: 1 })).join('')}
  ${A.label(150, 1345, 'FROM BODY', { size: 24, fill: '#2B6CB0' })}${A.label(900, 1345, 'TO BODY', { size: 24, fill: '#C8102E' })}
  ${A.label(380, 1290, 'RIGHT', { size: 26 })}${A.label(720, 1300, 'LEFT', { size: 26 })}`;
const moveDots = (q, qa, lt, on, speed = 0.18) => {
  [['#bp', '.bd'], ['#rp', '.rd']].forEach(([pid, cls]) => {
    const p = q(pid), L = p.getTotalLength();
    qa(cls).forEach((d, i) => { const k = (lt * speed + i / 9) % 1, P = p.getPointAtLength(L * k); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); d.setAttribute('opacity', on); });
  });
};
// coronary arteries in heart-local coordinates (A.heart path spans about -120..120 x, -120..90 y)
const COR = {
  rca: 'M-12,-84 C-60,-80 -100,-50 -100,-5 C-98,35 -60,60 -25,72',
  lad: 'M8,-84 C30,-70 40,-50 30,-20 C20,15 10,45 2,84',
  cx: 'M30,-62 C70,-70 105,-40 108,0',
};

export default {
  title: 'The<br>heart', titleLines: 2, titleKicker: 'a&p in motion', sub: 'A two-sided pump that never stops', sub2: 'Pump, valves, spark, fuel',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Job 1 · Pump', badge: 'Two pumps in one', d: 8,
      caption: 'Your heart is two pumps side by side. The <r>right side</r> sends blood to the lungs. The <r>left side</r> sends it out to the body.',
      art: (A) => base(A) + A.chip(250, 470, 'to the lungs', { fill: '#2B6CB0', id: 'c1', size: 28 }) + A.chip(840, 470, 'back from lungs', { fill: '#C8102E', id: 'c2', size: 28 }),
      anim(u, lt, q, qa, A) {
        moveDots(q, qa, lt, A.seg(u, 0.05, 0.15));
        const sq = Math.max(0, Math.sin(lt * 6)); ['#ch-rv', '#ch-lv'].forEach((id, i) => q(id).setAttribute('transform', `translate(${i ? 700 : 380} 1060) scale(${1 - 0.04 * sq}) translate(${i ? -700 : -380} -1060)`));
        A.op(q('#c1'), A.seg(u, 0.2, 0.3)); A.op(q('#c2'), A.seg(u, 0.4, 0.5));
      } },
    { kicker: 'Job 2 · Valves', badge: 'One-way flow', d: 8,
      caption: 'Four <r>valves</r> work like one-way doors. They snap shut so blood can’t flow backward. Valves closing make the <r>lub-dub</r>.',
      art: (A) => base(A) + `
        ${[[300, 380], [620, 700]].map(([x0], i) => `<g class="av"><rect class="f1" x="${x0 + 8}" y="884" width="72" height="14" rx="7" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/><rect class="f2" x="${x0 + 80}" y="884" width="72" height="14" rx="7" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/></g>`).join('')}
        <rect id="pv" x="515" y="880" width="50" height="14" rx="7" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/>
        <rect id="aov" x="853" y="1015" width="14" height="50" rx="7" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/>
        <text id="lub" x="70" y="560" font-size="64" fill="#C8102E" font-weight="700" opacity="0">LUB</text>
        <text id="dub" x="70" y="640" font-size="64" fill="#0F1B2D" font-weight="700" opacity="0">DUB</text>`,
      anim(u, lt, q, qa, A) {
        const ph = (lt * 0.9) % 1, avOpen = ph < 0.4 ? 1 : 0, slOpen = ph >= 0.45 && ph < 0.85 ? 1 : 0;
        moveDots(q, qa, lt, 1, 0.15);
        qa('.av').forEach((g) => { const [a, b] = g.querySelectorAll('rect'); const ang = 70 * avOpen; const ax = +a.getAttribute('x'), bx = +b.getAttribute('x') + 72;
          a.setAttribute('transform', `rotate(${ang} ${ax} 891)`); b.setAttribute('transform', `rotate(${-ang} ${bx} 891)`); });
        q('#pv').setAttribute('transform', `rotate(${-80 * slOpen} 515 887)`); q('#aov').setAttribute('transform', `rotate(${-80 * slOpen} 860 1015)`);
        const show = A.seg(u, 0.1, 0.2);
        A.op(q('#lub'), show * (ph >= 0.4 && ph < 0.6 ? 1 : 0.15)); A.op(q('#dub'), show * (ph >= 0.85 || ph < 0.05 ? 1 : 0.15));
      } },
    { kicker: 'Job 3 · Spark', badge: 'SA node', d: 8,
      caption: 'The <r>SA node</r> in the right atrium fires each beat. The signal spreads so the atria squeeze first, then the ventricles.',
      art: (A) => base(A, false) + `<path id="cd" d="M300,735 L520,890 L540,1170 M540,1000 L420,1180 M540,1000 L660,1200" fill="none" stroke="#B8901A" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 12"/>
        <circle cx="300" cy="735" r="22" fill="#F2C230" stroke="#0F1B2D" stroke-width="5"/><circle cx="520" cy="890" r="16" fill="#F2C230" stroke="#0F1B2D" stroke-width="4"/>
        <circle id="spk" r="26" fill="#FFD86B" stroke="#B8901A" stroke-width="5" opacity="0"/>
        ${A.chip(200, 640, 'SA node', { fill: '#B8901A', id: 'c1', size: 30 })}
        <g id="hr"><rect x="790" y="420" width="230" height="84" rx="42" fill="#0F1B2D"/><text id="hr-t" x="905" y="476" text-anchor="middle" font-size="38" fill="#fff">0 beats</text></g>`,
      anim(u, lt, q, qa, A) {
        const on = A.seg(u, 0.05, 0.15), ph = (lt * 1.1) % 1;
        let x, y; if (ph < 0.35) { const k = ph / 0.35; x = A.lerp(300, 520, k); y = A.lerp(735, 890, k); } else { const k = Math.min(1, (ph - 0.35) / 0.4); x = A.lerp(520, 540, k); y = A.lerp(890, 1170, k); }
        const s = q('#spk'); s.setAttribute('cx', x); s.setAttribute('cy', y); A.op(s, on * (ph < 0.8 ? 1 : 0));
        const atr = ph < 0.4 ? Math.sin(ph / 0.4 * Math.PI) : 0, ven = ph >= 0.45 && ph < 0.9 ? Math.sin((ph - 0.45) / 0.45 * Math.PI) : 0;
        q('#ch-ra').setAttribute('fill', mix('#BFD6EE', '#FFD86B', on * atr)); q('#ch-la').setAttribute('fill', mix('#F4B6C1', '#FFD86B', on * atr));
        q('#ch-rv').setAttribute('fill', mix('#BFD6EE', '#FFD86B', on * ven)); q('#ch-lv').setAttribute('fill', mix('#F4B6C1', '#FFD86B', on * ven));
        A.op(q('#c1'), A.seg(u, 0.1, 0.2)); q('#hr-t').textContent = `${Math.floor(lt * 1.1)} beats`; A.op(q('#hr'), A.seg(u, 0.25, 0.35));
      } },
    { kicker: 'Job 4 · Fuel', badge: 'Coronary arteries', d: 8,
      caption: 'Heart muscle needs its own blood supply. The <r>coronary arteries</r> feed it. A blocked one starves the muscle: a <r>heart attack</r> (MI).',
      art: (A) => `<g id="hg" transform="translate(540 870) scale(2.9)">
          <path d="M-22,-84 L-22,-140 Q-22,-160 0,-160 L40,-160" fill="none" stroke="#0F1B2D" stroke-width="22" stroke-linecap="round"/>
          <path d="M-22,-84 L-22,-140 Q-22,-160 0,-160 L40,-160" fill="none" stroke="#F4B6C1" stroke-width="14" stroke-linecap="round"/>
          <path d="M0,90 C-60,40 -120,0 -120,-50 C-120,-95 -85,-120 -50,-120 C-25,-120 -8,-105 0,-85 C8,-105 25,-120 50,-120 C85,-120 120,-95 120,-50 C120,0 60,40 0,90Z" fill="#E0485E" stroke="#0F1B2D" stroke-width="2.4"/>
          <path id="dead" d="M-2,40 C-20,55 -10,75 0,90 C20,72 40,55 30,35 C20,25 5,28 -2,40Z" fill="#5E2A3A" opacity="0"/>
          ${Object.entries(COR).map(([k, d]) => `<path id="co-${k}" d="${d}" fill="none" stroke="#8E0E1E" stroke-width="5" stroke-linecap="round"/>`).join('')}
          ${Array.from({ length: 12 }, () => '<circle class="cd" r="2.6" fill="#FFE1E5"/>').join('')}
          <circle id="clot" cx="27" cy="-12" r="0" fill="#3A2A2A" stroke="#0F1B2D" stroke-width="1.2"/></g>
        ${A.label(700, 425, 'AORTA', { size: 26, anchor: 'start' })}
        ${A.chip(540, 1220, 'coronary arteries feed the muscle', { id: 'c1', size: 28 })}${A.chip(540, 1310, 'blocked artery = MI', { fill: '#C8102E', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const blk = A.seg(u, 0.55, 0.7);
        const ks = Object.keys(COR); qa('.cd').forEach((d, i) => { const p = q('#co-' + ks[i % 3]), L = p.getTotalLength(); let k = (lt * 0.35 + Math.floor(i / 3) / 4) % 1;
          if (ks[i % 3] === 'lad' && blk > 0.5 && k > 0.4) k = 0.4 - (k - 0.4) * 0.3; const P = p.getPointAtLength(L * k); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); });
        q('#clot').setAttribute('r', 7 * blk); A.op(q('#dead'), 0.85 * A.seg(u, 0.65, 0.85));
        const hb = 1 + 0.03 * Math.max(0, Math.sin(lt * 7)) * (1 - 0.6 * blk); q('#hg').setAttribute('transform', `translate(540 870) scale(${2.9 * hb})`);
        A.op(q('#c1'), A.seg(u, 0.15, 0.25)); A.op(q('#c2'), A.seg(u, 0.65, 0.75));
      } },
    { kicker: 'Nursing · Key numbers', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Heart rate', '60–100 /min at rest', 'Under 60 is bradycardia. Over 100 is tachycardia.'],
        ['Blood pressure', 'Normal: under 120/80 mm Hg', 'Use the right cuff size, with the arm at heart level.'],
        ['Cardiac output', 'About 4–8 L/min', 'Heart rate × stroke volume. Low output: cool skin, less urine, confusion.'],
        ['Apical pulse', '5th intercostal space, midclavicular line', 'Left chest, at the point of maximal impulse (PMI).']],
      trap: 'count the apical pulse for a full minute before giving digoxin. Hold it and notify the provider if the rate is under 60 /min.' },
    { kind: 'end', d: 4 },
  ],
};
