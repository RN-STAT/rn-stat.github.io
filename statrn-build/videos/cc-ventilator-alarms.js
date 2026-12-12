// Ventilator alarms: high = blocked, low = leak, can't fix it = bag
const pv = (x, y, w, id, text, fill = '#0F1B2D', size = 36) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 13}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const vent = (x, y, id) => `<g id="${id}"><rect x="${x}" y="${y}" width="250" height="300" rx="26" fill="#E3E7EC" stroke="#0F1B2D" stroke-width="6"/>
  <rect x="${x + 25}" y="${y + 25}" width="200" height="130" rx="12" fill="#0F1B2D"/>
  <circle cx="${x + 70}" cy="${y + 220}" r="26" fill="#fff" stroke="#0F1B2D" stroke-width="5"/><circle cx="${x + 180}" cy="${y + 220}" r="26" fill="#fff" stroke="#0F1B2D" stroke-width="5"/></g>`;
const air = (n, cls) => Array.from({ length: n }, () => `<circle class="${cls}" r="13" fill="#7FB6E0"/>`).join('');
export default {
  title: 'Ventilator<br>alarms', titleLines: 2, titleKicker: 'icu in motion',
  sub: 'Check the patient, then the vent', sub2: 'High, low, and when to bag',
  endTitle: 'Full Critical Care notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · High-pressure alarm', badge: 'Something blocks flow', d: 8,
      caption: 'High pressure: <r>something blocks flow</r>. Secretions? Suction. Also check for biting, kinks, coughing, or bronchospasm.',
      art: (A) => `${vent(80, 470, 'v1')}<text id="pk" x="205" y="590" text-anchor="middle" font-size="46" fill="#7FB6E0">22</text>${A.label(205, 525, 'PEAK', { size: 22, fill: '#fff' })}
        <rect x="330" y="580" width="690" height="110" fill="#EAF4FB" stroke="#0F1B2D" stroke-width="6"/>
        ${air(14, 'a1')}<path id="plug" d="M820,580 C860,610 790,640 840,690 L880,690 C840,640 900,610 870,580Z" fill="#E7D27A" stroke="#0F1B2D" stroke-width="5"/>
        ${A.label(840, 560, 'SECRETIONS', { size: 24, id: 'pl' })}
        ${pv(540, 800, 440, 'hp', 'HIGH PRESSURE', '#C8102E', 38)}
        ${A.chip(250, 960, 'secretions: suction', { fill: '#C8102E', id: 'c1', size: 28 })}${A.chip(780, 960, 'biting the tube', { fill: '#0F1B2D', id: 'c2', size: 28 })}
        ${A.chip(250, 1080, 'kinked tubing', { fill: '#0F1B2D', id: 'c3', size: 28 })}${A.chip(780, 1080, 'coughing', { fill: '#0F1B2D', id: 'c4', size: 28 })}
        ${A.chip(540, 1200, 'bronchospasm', { fill: '#7A4FB5', id: 'c5', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.35);
        q('#plug').setAttribute('transform', `translate(850 635) scale(${0.2 + 0.8 * k} 1) translate(-850 -635)`); A.op(q('#pl'), k);
        qa('.a1').forEach((d, i) => { const x = 340 + ((i * 50 + lt * 220) % 680); const stop = 790 - (i % 5) * 26; d.setAttribute('cx', k > 0.9 ? Math.min(x, stop) : x); d.setAttribute('cy', 610 + (i * 23) % 50); });
        const p = Math.round(22 + 26 * A.seg(u, 0.2, 0.45)); q('#pk').textContent = p; q('#pk').setAttribute('fill', p > 40 ? '#FF6B6B' : '#7FB6E0');
        A.op(q('#hp'), A.seg(u, 0.4, 0.46) * (0.7 + 0.3 * Math.abs(Math.sin(lt * 5))));
        ['#c1', '#c2', '#c3', '#c4', '#c5'].forEach((id, i) => A.op(q(id), A.seg(u, 0.45 + i * 0.07, 0.5 + i * 0.07)));
      } },
    { kicker: 'Step 2 · Low-pressure alarm', badge: 'A leak', d: 8,
      caption: 'Low pressure: <r>a leak or disconnection</r>. Follow the tubing and check every connection and the cuff.',
      art: (A) => `${vent(80, 470, 'v2')}<text id="pk2" x="205" y="590" text-anchor="middle" font-size="46" fill="#7FB6E0">22</text>${A.label(205, 525, 'PEAK', { size: 22, fill: '#fff' })}
        <rect x="330" y="580" width="300" height="110" fill="#EAF4FB" stroke="#0F1B2D" stroke-width="6"/>
        <g id="tr"><rect x="630" y="580" width="320" height="110" fill="#EAF4FB" stroke="#0F1B2D" stroke-width="6"/></g>
        ${air(14, 'a2')}${A.label(480, 540, 'DISCONNECTED', { size: 24, fill: '#C8102E', id: 'dl' })}
        ${pv(540, 820, 420, 'lp', 'LOW PRESSURE', '#2B6CB0', 38)}
        ${A.chip(300, 990, 'check connections', { fill: '#0F1B2D', id: 'd1', size: 28 })}${A.chip(800, 990, 'check the cuff', { fill: '#0F1B2D', id: 'd2', size: 28 })}
        <g id="cuff"><rect x="380" y="1120" width="420" height="40" rx="20" fill="#E3E7EC" stroke="#0F1B2D" stroke-width="5"/><ellipse id="cb" cx="700" cy="1140" rx="70" ry="50" fill="#7FB6E0" fill-opacity=".5" stroke="#0F1B2D" stroke-width="5"/></g>
        ${A.label(590, 1240, 'ET TUBE CUFF', { size: 24 })}`,
      anim(u, lt, q, qa, A) {
        const g = A.seg(u, 0.1, 0.35); A.tf(q('#tr'), `translate(${70 * g} 0) rotate(${12 * g} 630 635)`); A.op(q('#dl'), g);
        qa('.a2').forEach((d, i) => { const x = 340 + ((i * 50 + lt * 220) % 680); let y = 610 + (i * 23) % 50, o = 1;
          if (g > 0.5 && x > 630) { const e = Math.min(1, (x - 630) / 180); y -= e * 150; o = 1 - e; } d.setAttribute('cx', x); d.setAttribute('cy', y); A.op(d, o); });
        const p = Math.round(22 - 16 * A.seg(u, 0.25, 0.5)); q('#pk2').textContent = p;
        A.op(q('#lp'), A.seg(u, 0.45, 0.5) * (0.7 + 0.3 * Math.abs(Math.sin(lt * 5))));
        A.op(q('#d1'), A.seg(u, 0.5, 0.56)); A.op(q('#d2'), A.seg(u, 0.6, 0.66)); A.op(q('#cuff'), A.seg(u, 0.6, 0.68));
        const c = A.seg(u, 0.72, 0.9); q('#cb').setAttribute('ry', 50 - 26 * c); q('#cb').setAttribute('rx', 70 - 20 * c);
      } },
    { kicker: 'Step 3 · Can’t fix it fast?', badge: 'Bag the patient', d: 8,
      caption: 'Can’t find the problem fast? <r>Disconnect and bag</r> with a manual resuscitation bag at 100% O₂. Never just silence an alarm.',
      art: (A) => `${A.lungs(540, 920, 0.85, 'lg')}
        <rect x="515" y="635" width="50" height="80" fill="#E3E7EC" stroke="#0F1B2D" stroke-width="5"/>
        <g id="bag"><ellipse id="bb" cx="540" cy="570" rx="200" ry="80" fill="#F2C230" stroke="#0F1B2D" stroke-width="6"/></g>
        <path d="M340,570 C250,570 200,640 200,700" stroke="#2E8B57" stroke-width="10" fill="none"/>${A.chip(200, 740, '100% O₂', { fill: '#2E8B57', id: 'o2' })}
        ${A.label(540, 465, 'MANUAL RESUSCITATION BAG', { size: 26 })}
        ${A.chip(540, 1240, 'never just silence an alarm', { fill: '#C8102E', id: 'ns' })}`,
      anim(u, lt, q, qa, A) {
        const s = Math.max(0, Math.sin(lt * 2.6)) * A.seg(u, 0.1, 0.2);
        q('#bb').setAttribute('ry', 80 - 40 * s); q('#lg').setAttribute('transform', `translate(540 920) scale(${0.85 * (1 + 0.1 * s)})`);
        A.op(q('#o2'), A.seg(u, 0.25, 0.32)); A.op(q('#ns'), A.seg(u, 0.6, 0.68));
      } },
    { kicker: 'Nursing · Every vented patient', d: 9, itemStart: 0.6, itemGap: 1.1,
      list: ['Head of bed 30 to 45 degrees', 'Oral care per protocol (VAP bundle)', 'Daily sedation break and weaning check', 'Note tube depth at the lip each shift', 'Manual resuscitation bag at the bedside'],
      art: () => '', anim() {} },
    { kicker: 'Key points · Alarms', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['High pressure', 'Something blocks flow', 'Suction secretions. Check for biting, kinks, coughing, bronchospasm.'],
        ['Low pressure', 'Leak or disconnection', 'Check every connection and the cuff.'],
        ['Can’t fix it fast', 'Bag the patient', 'Disconnect and bag at 100% O₂.'],
        ['VAP bundle', 'Prevention', 'HOB 30 to 45 degrees and oral care.']],
      trap: 'never just silence an alarm. Look at your patient first.' },
    { kind: 'end', d: 4 },
  ],
};
