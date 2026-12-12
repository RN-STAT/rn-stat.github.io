// Peds respiratory distress vs failure: kids compensate, then crash fast
const pillv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
// chest: lungs with a subcostal line that pulls in (retractions)
const chest = (A, id) => `${A.lungs(540, 770, 0.95, id)}<path id="${id}-rt" d="M370,1010 Q540,1010 710,1010" stroke="#0F1B2D" stroke-width="8" fill="none" stroke-linecap="round"/>`;
const breathe = (q, id, ph, amp) => { const s = 0.95 * (1 + amp * Math.sin(ph * Math.PI * 2)); q('#' + id).setAttribute('transform', `translate(540 770) scale(${s})`); };
// ECG with a given heart rate; the trace scrolls with time
const ecgHR = (lt, x0, y0, w, hr, amp = 110) => {
  const pts = [], n = 160, win = 3, P = 60 / hr;
  for (let i = 0; i <= n; i++) {
    const tau = (i / n) * win + lt, p = (tau % P) / P; let y = 0;
    if (p > 0.1 && p < 0.16) y = -14 * Math.sin((p - 0.1) / 0.06 * Math.PI);
    else if (p > 0.22 && p < 0.24) y = 12; else if (p >= 0.24 && p < 0.27) y = -amp; else if (p >= 0.27 && p < 0.3) y = 26;
    else if (p > 0.42 && p < 0.58) y = -24 * Math.sin((p - 0.42) / 0.16 * Math.PI);
    pts.push(`${(x0 + (i / n) * w).toFixed(1)},${(y0 + y).toFixed(1)}`);
  }
  return pts.join(' ');
};
export default {
  title: '<span style="font-size:150px;letter-spacing:-5px">Distress<br>vs failure</span>', titleLines: 2, titleKicker: 'peds in motion',
  sub: 'Kids compensate, then crash fast', sub2: 'Spot the late signs early',
  endTitle: 'Full peds notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Distress', badge: 'Compensating', d: 7,
      caption: 'Distress: the child <r>works hard</r> to breathe. Fast rate, retractions, nasal flaring, grunting.',
      art: (A) => `${chest(A, 'l1')}${A.chip(180, 620, 'retractions', { fill: '#C8102E', id: 'c1', size: 28 })}${A.chip(900, 620, 'nasal flaring', { id: 'c2', size: 26 })}
        ${A.chip(180, 820, 'grunting', { fill: '#5B6676', id: 'c3', size: 28 })}${A.chip(900, 820, 'alert, restless', { fill: '#2E8B57', id: 'c4', size: 24 })}
        ${pillv(300, 1180, 340, 'rr', 'RR 30')}${pillv(780, 1180, 340, 'hr', 'HR 120')}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.5), rate = 0.5 + 0.5 * k; breathe(q, 'l1', lt * rate, 0.05);
        const pull = k * Math.max(0, Math.sin(lt * rate * Math.PI * 2)); q('#l1-rt').setAttribute('d', `M370,1010 Q540,${1010 - 70 * pull} 710,1010`);
        q('#rr-t').textContent = `RR ${Math.round(30 + 30 * k)}`; q('#hr-t').textContent = `HR ${Math.round(120 + 50 * k)}`;
        q('#rr rect').setAttribute('fill', k > 0.5 ? '#C8102E' : '#0F1B2D'); q('#hr rect').setAttribute('fill', k > 0.5 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c1'), A.seg(u, 0.2, 0.3)); A.op(q('#c2'), A.seg(u, 0.32, 0.42)); A.op(q('#c3'), A.seg(u, 0.44, 0.54)); A.op(q('#c4'), A.seg(u, 0.56, 0.66));
      } },
    { kicker: 'Step 2 · Tiring out', badge: 'Not better', d: 7,
      caption: 'Then the child tires. The rate slows and retractions fade. That is <r>not improvement</r>.',
      art: (A) => `${chest(A, 'l2')}${A.chip(180, 620, 'harder to wake', { fill: '#7A4FB5', id: 'c1', size: 24 })}${A.chip(900, 620, 'less effort', { fill: '#5B6676', id: 'c2', size: 28 })}
        ${pillv(300, 1180, 340, 'rr', 'RR 60', '#C8102E')}${pillv(780, 1180, 340, 'hr', 'HR 170', '#C8102E')}
        <g id="warn" opacity="0">${A.chip(540, 1300, 'falling RR + sleepy = tiring', { fill: '#C8102E', size: 28 })}</g>`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.7), rate = 1 - 0.7 * k; breathe(q, 'l2', lt * rate, 0.05 - 0.03 * k);
        const pull = (1 - k) * Math.max(0, Math.sin(lt * rate * Math.PI * 2)); q('#l2-rt').setAttribute('d', `M370,1010 Q540,${1010 - 70 * pull} 710,1010`);
        q('#rr-t').textContent = `RR ${Math.round(60 - 42 * k)}`; q('#hr-t').textContent = `HR ${Math.round(170 - 30 * k)}`;
        A.op(q('#c1'), A.seg(u, 0.4, 0.5)); A.op(q('#c2'), A.seg(u, 0.25, 0.35)); A.op(q('#warn'), A.seg(u, 0.65, 0.75));
      } },
    { kicker: 'Step 3 · Failure', badge: 'Act now', d: 7,
      caption: 'Failure: weak effort, a sleepy or limp child, <r>rising CO₂</r>, and a falling heart rate.',
      art: (A) => `<rect x="120" y="440" width="840" height="420" rx="36" fill="#0F1B2D"/>
        <polyline id="ecg" fill="none" stroke="#6BE38A" stroke-width="6" stroke-linejoin="round"/>
        <text x="160" y="510" font-size="30" fill="#8A93A3" letter-spacing="3">HR</text><text id="hrv" x="920" y="530" text-anchor="end" font-size="76" fill="#6BE38A">140</text>
        <rect x="120" y="980" width="840" height="60" rx="30" fill="#E3E7EC"/><rect id="co2" x="120" y="980" width="0" height="60" rx="30" fill="#C8102E"/>
        <line x1="400" y1="950" x2="400" y2="1070" stroke="#0F1B2D" stroke-width="6" stroke-dasharray="10 8"/>${A.label(400, 1110, 'CO₂ 45', { size: 26 })}
        <text id="cv" x="960" y="950" text-anchor="end" font-size="46" fill="#C8102E">CO₂ 40 mm Hg</text>
        ${A.chip(300, 1250, 'sleepy or limp', { fill: '#7A4FB5', id: 'c1', size: 28 })}${A.chip(780, 1250, 'weak effort', { fill: '#5B6676', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.75), hr = Math.round(140 - 85 * k);
        q('#ecg').setAttribute('points', ecgHR(lt, 160, 720, 760, hr)); q('#hrv').textContent = hr; q('#hrv').setAttribute('fill', hr < 80 ? '#FF5A6E' : '#6BE38A');
        const c = 40 + 35 * A.seg(u, 0.1, 0.8); q('#co2').setAttribute('width', 840 * c / 90); q('#cv').textContent = `CO₂ ${Math.round(c)} mm Hg`;
        A.op(q('#c1'), A.seg(u, 0.35, 0.45)); A.op(q('#c2'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 4 · Slow HR = hypoxia', badge: 'Breathe for them', d: 7,
      caption: 'Bradycardia in a child usually means <r>hypoxia</r>. Fix it with oxygen and breaths first.',
      art: (A) => `<circle cx="230" cy="800" r="120" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/>
        <path d="M330,730 L400,760 L400,840 L330,870Z" fill="#DCEBF8" stroke="#0F1B2D" stroke-width="6" stroke-linejoin="round"/>
        <path d="M200,775 Q225,790 250,775" stroke="#0F1B2D" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="175" cy="830" r="16" fill="#F4B6C1"/><rect x="400" y="780" width="90" height="40" fill="#8A93A3" stroke="#0F1B2D" stroke-width="5"/>
        <ellipse id="bag" cx="640" cy="800" rx="190" ry="110" fill="#F2C230" stroke="#0F1B2D" stroke-width="6"/>
        <path d="M830,800 C880,800 900,760 950,760" stroke="#7FB6E0" stroke-width="12" fill="none"/>${A.label(950, 720, 'O₂', { size: 36, fill: '#2B6CB0', anchor: 'end' })}
        ${A.label(640, 970, 'BAG-MASK', { size: 26 })}
        ${pillv(300, 1170, 340, 'hr', 'HR 55', '#C8102E')}${pillv(780, 1170, 340, 'sp', 'SpO₂ 78%', '#C8102E')}`,
      anim(u, lt, q, qa, A) {
        const on = A.seg(u, 0.1, 0.2), sq = on * Math.max(0, Math.sin(lt * Math.PI * 2 * 0.45));
        q('#bag').setAttribute('ry', 110 - 50 * sq); q('#bag').setAttribute('rx', 190 - 25 * sq);
        const k = A.seg(u, 0.3, 0.85), hr = Math.round(55 + 75 * k), sp = Math.round(78 + 17 * k);
        q('#hr-t').textContent = `HR ${hr}`; q('#sp-t').textContent = `SpO₂ ${sp}%`;
        q('#hr rect').setAttribute('fill', hr < 90 ? '#C8102E' : '#2E8B57'); q('#sp rect').setAttribute('fill', sp < 90 ? '#C8102E' : '#2E8B57');
      } },
    { kicker: 'Nursing · Act early', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['Upright or position of comfort', 'Oxygen; suction the nose in infants', 'Trust the trend: RR, HR, SpO₂, alertness', 'Call for help; have the bag-mask ready', 'HR under 60 with poor perfusion despite breaths: start CPR'],
      art: () => '', anim() {} },
    { kicker: 'Peds · Key signs', d: 13, itemStart: 0.7, itemGap: 1.4, trapAt: 7.5,
      cards: [['Distress', 'Still compensating', 'Fast RR, retractions, flaring, grunting. Alert or restless.'],
        ['Failure', 'Decompensating', 'Slow or irregular breathing, sleepy or limp, rising CO₂.'],
        ['Bradycardia', 'Late, ominous sign', 'In a child, usually from hypoxia. Oxygenate and ventilate first.'],
        ['Bag-mask', 'When effort fails', 'Breaths with oxygen. Watch for chest rise.']],
      trap: 'a falling RR in a sleepy child means tiring out, not getting better.' },
    { kind: 'end', d: 4 },
  ],
};
