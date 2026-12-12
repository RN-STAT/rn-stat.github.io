// OB: newborn first hour. Dry and warm, Apgar, vitals, vitamin K and eye prophylaxis
import * as K from './_kit.js';
const pillv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const baby = (id) => `<g id="${id}"><ellipse cx="-70" cy="70" rx="26" ry="50" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="5" transform="rotate(25 -70 70)"/><ellipse cx="70" cy="70" rx="26" ry="50" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="5" transform="rotate(-25 70 70)"/>
  <ellipse cx="0" cy="30" rx="75" ry="95" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="6"/><circle cx="0" cy="-110" r="62" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="6"/>
  <path d="M-22,-110 q8,6 16,0 M8,-110 q8,6 16,0" stroke="#0F1B2D" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
const apg = (y, l, w, s, i) => `<g id="ar${i}" opacity=".3"><rect x="80" y="${y - 50}" width="100" height="100" rx="20" fill="#0F1B2D"/><text x="130" y="${y + 20}" text-anchor="middle" font-size="60" fill="#fff">${l}</text>
  <text x="210" y="${y + 13}" font-size="36" fill="#0F1B2D">${w}</text>
  ${[0, 1, 2].map((n) => `<circle cx="${760 + n * 90}" cy="${y}" r="36" fill="${n === s ? '#C8102E' : '#fff'}" stroke="#0F1B2D" stroke-width="4"/><text x="${760 + n * 90}" y="${y + 12}" text-anchor="middle" font-size="34" fill="${n === s ? '#fff' : '#8A93A3'}">${n}</text>`).join('')}</g>`;
const SC = [1, 2, 2, 2, 2];
export default {
  title: '<span style="font-size:140px;letter-spacing:-4px">Newborn:<br>first hour</span>', titleLines: 2, titleKicker: 'ob in motion',
  sub: 'Warm, check, protect', sub2: 'Skin-to-skin, Apgar, vitals, and first meds',
  endTitle: 'Full OB notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Dry and warm', badge: 'Skin-to-skin', d: 7,
      caption: 'Dry the baby right away and place them <r>skin-to-skin</r> on the parent’s chest. Wet skin loses heat fast.',
      art: (A) => `<circle cx="760" cy="520" r="80" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/>
        <path d="M580,1260 L580,700 C580,620 640,610 760,610 C880,610 940,620 940,700 L940,1260Z" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/>
        ${A.label(760, 1230, 'PARENT', { size: 24, fill: '#5B6676' })}
        <g id="bw">${baby('b1')}${[[-40, 10], [30, -20], [10, 60], [-20, -140], [40, 90], [-50, 80]].map(([x, y]) => `<path class="wd" transform="translate(${x} ${y})" d="M0,-14 C6,-4 9,2 9,6 A9,9 0 0 1 -9,6 C-9,2 -6,-4 0,-14Z" fill="#5AA9E6"/>`).join('')}</g>
        <rect id="tw" x="-90" y="-60" width="180" height="120" rx="20" fill="#F2C230" stroke="#B8901A" stroke-width="5"/>
        <rect id="bk" x="640" y="860" width="240" height="150" rx="30" fill="#F2C230" stroke="#B8901A" stroke-width="5" opacity="0"/>
        ${[0, 1, 2].map((i) => `<path class="hw" d="M${700 + i * 60},0 q-14,-20 0,-40 q14,-20 0,-40" stroke="#C8102E" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}
        ${A.chip(300, 470, 'dry right away', { fill: '#2B6CB0', id: 'c1', size: 30 })}${A.chip(300, 1200, 'skin-to-skin', { fill: '#C8102E', id: 'c2', size: 32 })}`,
      anim(u, lt, q, qa, A) {
        const d = A.seg(u, 0.05, 0.4), m = A.seg(u, 0.45, 0.7);
        const bx = A.lerp(300, 760, m), by = A.lerp(820, 830, m), s = A.lerp(1.15, 0.85, m);
        q('#bw').setAttribute('transform', `translate(${bx} ${by}) scale(${s})`);
        qa('.wd').forEach((w, i) => A.op(w, 1 - A.seg(d, i / 7, i / 7 + 0.2)));
        q('#tw').setAttribute('transform', `translate(${300 + 70 * Math.sin(lt * 5)} ${700 + 260 * d})`); A.op(q('#tw'), d > 0 && d < 1 ? 1 : 0);
        A.op(q('#bk'), A.seg(u, 0.72, 0.8));
        qa('.hw').forEach((h, i) => { const k = (lt * 0.7 + i / 3) % 1; h.setAttribute('transform', `translate(0 ${860 - 80 * k})`); A.op(h, A.seg(u, 0.78, 0.86) * (1 - k)); });
        A.op(q('#c1'), A.seg(u, 0.05, 0.12) * (1 - A.seg(u, 0.42, 0.48))); A.op(q('#c2'), A.seg(u, 0.6, 0.7));
      } },
    { kicker: 'Step 2 · Apgar', badge: '1 and 5 minutes', d: 8,
      caption: 'Score the Apgar at <r>1 and 5 minutes</r>: color, heart rate, reflexes, tone, and breathing, each 0 to 2.',
      art: (A) => `${A.label(850, 470, 'SCORE', { size: 24, fill: '#5B6676' })}
        ${apg(540, 'A', 'Appearance · color', SC[0], 0)}${apg(670, 'P', 'Pulse · heart rate', SC[1], 1)}${apg(800, 'G', 'Grimace · reflexes', SC[2], 2)}
        ${apg(930, 'A', 'Activity · tone', SC[3], 3)}${apg(1060, 'R', 'Respiration · breathing', SC[4], 4)}
        ${pillv(380, 1220, 380, 'tot', 'Apgar 0', '#0F1B2D', 40)}${A.chip(780, 1220, '7–10: reassuring', { fill: '#2E8B57', id: 'c1', size: 30 })}`,
      anim(u, lt, q, qa, A) {
        let t = 0; SC.forEach((s, i) => { const v = A.seg(u, 0.06 + i * 0.13, 0.14 + i * 0.13); A.op(q(`#ar${i}`), 0.3 + 0.7 * v); if (v > 0.5) t += s; });
        q('#tot-t').textContent = `Apgar ${t}`; q('#tot rect').setAttribute('fill', t >= 7 ? '#2E8B57' : '#0F1B2D'); A.op(q('#c1'), A.seg(u, 0.75, 0.83));
      } },
    { kicker: 'Step 3 · Vital signs', badge: 'Full minute', d: 7,
      caption: 'Normal newborn <r>HR 110 to 160</r> and <r>RR 30 to 60</r>. Count each for a full minute.',
      art: (A) => `${A.heart(290, 620, 0.9, 'ht')}${A.lungs(790, 640, 0.6, 'lu')}
        ${pillv(290, 820, 300, 'hr', 'HR 0')}${A.label(290, 900, 'NORMAL 110–160', { size: 24, fill: '#2E8B57' })}
        ${pillv(790, 820, 300, 'rr', 'RR 0')}${A.label(790, 900, 'NORMAL 30–60', { size: 24, fill: '#2E8B57' })}
        <circle cx="540" cy="1110" r="130" fill="#fff" stroke="#0F1B2D" stroke-width="8"/><rect x="520" y="955" width="40" height="30" rx="6" fill="#0F1B2D"/>
        <path id="sw" fill="#F4B6C1"/><line id="hand" x1="540" y1="1110" x2="540" y2="1000" stroke="#C8102E" stroke-width="8" stroke-linecap="round"/><circle cx="540" cy="1110" r="12" fill="#0F1B2D"/>
        ${A.label(830, 1120, '60 SECONDS', { size: 26 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.9), a = k * 2 * Math.PI, hx = 540 + 110 * Math.sin(a), hy = 1110 - 110 * Math.cos(a);
        q('#hand').setAttribute('x2', hx); q('#hand').setAttribute('y2', hy);
        q('#sw').setAttribute('d', k > 0.001 ? `M540,1110 L540,1000 A110,110 0 ${k > 0.5 ? 1 : 0} 1 ${hx.toFixed(1)},${hy.toFixed(1)}Z` : '');
        q('#hr-t').textContent = `HR ${Math.round(142 * k)}`; q('#rr-t').textContent = `RR ${Math.round(46 * k)}`;
        const b = 1 + 0.08 * Math.max(0, Math.sin(lt * 15)); q('#ht').setAttribute('transform', `translate(290 620) scale(${0.9 * b})`);
        const r = 1 + 0.06 * Math.sin(lt * 5); q('#lu').setAttribute('transform', `translate(790 640) scale(${0.6 * r})`);
      } },
    { kicker: 'Step 4 · First meds', badge: 'Vitamin K + eyes', d: 7,
      caption: '<r>Vitamin K</r> IM in the thigh prevents bleeding. <r>Erythromycin</r> eye ointment prevents eye infection.',
      art: (A) => `<rect x="120" y="690" width="420" height="130" rx="65" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="6"/>
        <ellipse cx="560" cy="770" rx="40" ry="80" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="6"/>${A.label(330, 860, 'THIGH', { size: 22, fill: '#5B6676' })}
        <circle id="site" cx="330" cy="690" r="16" fill="#C8102E"/>
        ${K.syringe(0, 0, 45, 0.6, 'sy', '#F2C230')}
        ${A.chip(820, 560, 'vitamin K', { fill: '#B8901A', id: 'c1', size: 32 })}${A.chip(820, 660, 'IM, outer thigh', { fill: '#0F1B2D', id: 'c2', size: 28 })}${A.chip(820, 760, 'prevents bleeding', { fill: '#C8102E', id: 'c3', size: 28 })}
        <path d="M150,1100 Q330,960 510,1100 Q330,1240 150,1100Z" fill="#fff" stroke="#0F1B2D" stroke-width="6"/><circle cx="330" cy="1100" r="58" fill="#5B6676"/><circle cx="330" cy="1100" r="26" fill="#0F1B2D"/>
        <path id="rib" d="M190,1135 Q330,1200 470,1135" stroke="#F2C230" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="320" stroke-dashoffset="320"/>
        <g id="tube"><rect x="0" y="-22" width="140" height="44" rx="10" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="5"/><path d="M0,-12 L-30,-6 L-30,6 L0,12Z" fill="#5B6676"/></g>
        ${A.chip(820, 1040, 'erythromycin ointment', { fill: '#B8901A', id: 'c4', size: 28 })}${A.chip(820, 1140, 'both eyes', { fill: '#0F1B2D', id: 'c5', size: 28 })}${A.chip(820, 1240, 'prevents eye infection', { fill: '#C8102E', id: 'c6', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const p = A.seg(u, 0.08, 0.22) * (1 - A.seg(u, 0.4, 0.48)); q('#sy').setAttribute('transform', `translate(${230 + 30 * p} ${560 + 30 * p}) rotate(45) scale(.6)`);
        A.op(q('#sy'), 1 - A.seg(u, 0.45, 0.5)); A.op(q('#site'), 0.5 + 0.5 * Math.abs(Math.sin(lt * 4)));
        ['#c1', '#c2', '#c3'].forEach((id, i) => A.op(q(id), A.seg(u, 0.05 + i * 0.08, 0.1 + i * 0.08)));
        const r = A.seg(u, 0.55, 0.85); q('#rib').setAttribute('stroke-dashoffset', 320 * (1 - r));
        q('#tube').setAttribute('transform', `translate(${A.lerp(220, 500, r)} ${1150 + 30 * Math.sin(r * Math.PI)})`); A.op(q('#tube'), A.seg(u, 0.48, 0.55));
        ['#c4', '#c5', '#c6'].forEach((id, i) => A.op(q(id), A.seg(u, 0.52 + i * 0.08, 0.57 + i * 0.08)));
      } },
    { kicker: 'Newborn · Key numbers', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Apgar 7–10', 'Reassuring', 'Scored at 1 and 5 minutes.'],
        ['HR 110–160', 'Apical, full minute', 'Listen at the chest, not a peripheral pulse.'],
        ['RR 30–60', 'Full minute', 'Watch for grunting, flaring, and retractions.'],
        ['Cold stress', 'Prevent it', 'Burns O₂ and glucose. Can cause low blood sugar.']],
      trap: 'never wait for the 1-minute Apgar to start resuscitation.' },
    { kind: 'end', d: 4 },
  ],
};
