// OB: fetal heart monitoring. Baseline, accels, decels (VEAL CHOP), late decel actions
import * as K from './_kit.js';
const gauss = (p, c, s) => Math.exp(-((p - c) ** 2) / (2 * s * s));
const wig = (p) => 3 * Math.sin(p * 95) + 2 * Math.sin(p * 41 + 1);
// grid paper strip
const strip = (x, y, w, h, id) => `<g id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFF6F7" stroke="#0F1B2D" stroke-width="5"/>
  ${Array.from({ length: Math.floor(w / 60) - 1 }, (_, i) => `<line x1="${x + (i + 1) * 60}" y1="${y}" x2="${x + (i + 1) * 60}" y2="${y + h}" stroke="#F4B6C1" stroke-width="2"/>`).join('')}
  ${Array.from({ length: Math.floor(h / 60) - 1 }, (_, i) => `<line x1="${x}" y1="${y + (i + 1) * 60}" x2="${x + w}" y2="${y + (i + 1) * 60}" stroke="#F4B6C1" stroke-width="2"/>`).join('')}</g>`;
// polyline points from fn(p) -> y, drawn up to k
const pts = (fn, x0, w, k, n = 160) => { const o = []; const m = Math.max(1, Math.round(n * k)); for (let i = 0; i <= m; i++) { const p = i / n; o.push(`${(x0 + p * w).toFixed(1)},${fn(p).toFixed(1)}`); } return o.join(' '); };
const pillv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const row = (y, l, lw, r, rw, id) => `<g id="${id}" opacity=".35"><rect x="80" y="${y - 72}" width="240" height="144" rx="24" fill="#0F1B2D"/>
  <text x="200" y="${y + 10}" text-anchor="middle" font-size="76" fill="#fff">${l}</text><text x="200" y="${y + 52}" text-anchor="middle" font-size="22" fill="#F4B6C1" letter-spacing="2">${lw}</text>
  <path d="M338,${y} L392,${y} M376,${y - 16} L394,${y} L376,${y + 16}" stroke="#0F1B2D" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="410" y="${y - 72}" width="590" height="144" rx="24" fill="#FBDDE2" stroke="#C8102E" stroke-width="5"/>
  <text x="462" y="${y + 26}" text-anchor="middle" font-size="72" fill="#C8102E">${r}</text><text x="520" y="${y + 14}" font-size="36" fill="#0F1B2D">${rw}</text></g>`;
const tile = (x, y, n, text, inner, id) => `<g id="${id}" opacity="0"><rect x="${x}" y="${y}" width="440" height="390" rx="30" fill="#FFFFFF" stroke="#0F1B2D" stroke-width="5"/>
  <circle cx="${x + 44}" cy="${y + 44}" r="28" fill="#C8102E"/><text x="${x + 44}" y="${y + 56}" text-anchor="middle" font-size="34" fill="#fff">${n}</text>
  ${inner}<text x="${x + 220}" y="${y + 362}" text-anchor="middle" font-size="32" fill="#0F1B2D">${text}</text></g>`;
export default {
  title: '<span style="font-size:140px;letter-spacing:-4px">Fetal heart<br>monitoring</span>', titleLines: 2, titleKicker: 'ob in motion',
  sub: 'Read the strip, protect the baby', sub2: 'Baseline, decels, and what you do first',
  endTitle: 'Full OB notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Baseline', badge: '110–160 bpm', d: 8,
      caption: 'A normal fetal heart rate baseline is <r>110 to 160 bpm</r>. Accelerations, brief rises above baseline, are reassuring.',
      art: (A) => `${A.label(170, 455, 'FETAL HEART RATE', { size: 24, anchor: 'start', fill: '#C8102E' })}
        ${strip(170, 480, 820, 480, 's1')}
        <rect x="170" y="${480 + 480 - (160 - 90) / 90 * 480}" width="820" height="${50 / 90 * 480}" fill="#2E8B57" opacity=".14"/>
        ${A.label(155, 480 + 480 - (160 - 90) / 90 * 480 + 9, '160', { size: 26, anchor: 'end', ls: 0 })}${A.label(155, 480 + 480 - (110 - 90) / 90 * 480 + 9, '110', { size: 26, anchor: 'end', ls: 0 })}
        <polyline id="tr1" fill="none" stroke="#0F1B2D" stroke-width="6" stroke-linejoin="round"/>
        <circle id="dot1" r="12" fill="#C8102E"/>
        ${pillv(330, 1080, 300, 'bpm', '140 bpm')}
        ${A.chip(760, 1080, 'acceleration', { fill: '#2E8B57', id: 'c1', size: 32 })}
        ${A.chip(540, 1210, 'baseline: average over 10 minutes', { fill: '#5B6676', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const fy = (p) => 960 - ((140 + wig(p) + 22 * gauss(p, 0.58, 0.045)) - 90) / 90 * 480;
        const k = A.seg(u, 0.05, 0.9); q('#tr1').setAttribute('points', pts(fy, 170, 820, k));
        q('#dot1').setAttribute('cx', 170 + 820 * k); q('#dot1').setAttribute('cy', fy(k));
        const b = 140 + wig(k) + 22 * gauss(k, 0.58, 0.045); q('#bpm-t').textContent = `${Math.round(b)} bpm`;
        A.op(q('#c1'), A.seg(u, 0.52, 0.6)); A.op(q('#c2'), A.seg(u, 0.75, 0.85));
      } },
    { kicker: 'Step 2 · Late decel', badge: 'After the peak', d: 8,
      caption: 'A late decel bottoms out <r>after the contraction peaks</r>. The placenta is not getting enough blood to the baby.',
      art: (A) => `${A.label(150, 455, 'FETAL HEART RATE', { size: 24, anchor: 'start', fill: '#C8102E' })}${strip(150, 480, 840, 330, 's2')}
        ${A.label(150, 865, 'CONTRACTION', { size: 24, anchor: 'start', fill: '#2B6CB0' })}${strip(150, 890, 840, 210, 's3')}
        <polyline id="tr2" fill="none" stroke="#0F1B2D" stroke-width="6" stroke-linejoin="round"/>
        <polyline id="tc2" fill="none" stroke="#2B6CB0" stroke-width="6" stroke-linejoin="round"/>
        <line id="pk" x1="${150 + 0.4 * 840}" y1="480" x2="${150 + 0.4 * 840}" y2="1100" stroke="#2B6CB0" stroke-width="5" stroke-dasharray="14 10" opacity="0"/>
        <line id="nd" x1="${150 + 0.56 * 840}" y1="480" x2="${150 + 0.56 * 840}" y2="1100" stroke="#C8102E" stroke-width="5" stroke-dasharray="14 10" opacity="0"/>
        ${A.chip(150 + 0.4 * 840 - 20, 1170, 'peak', { fill: '#2B6CB0', id: 'c1', size: 30, anchor: 'end' })}
        ${A.chip(150 + 0.56 * 840 + 20, 1170, 'low point', { fill: '#C8102E', id: 'c2', size: 30, anchor: 'start' })}
        ${A.chip(540, 1290, 'uteroplacental insufficiency', { fill: '#0F1B2D', id: 'c3', size: 30 })}`,
      anim(u, lt, q, qa, A) {
        const fy = (p) => 810 - ((145 + wig(p) * 0.5 - 28 * gauss(p, 0.56, 0.075)) - 90) / 90 * 330;
        const cy = (p) => 1090 - 180 * gauss(p, 0.4, 0.09);
        const k = A.seg(u, 0.05, 0.75); q('#tr2').setAttribute('points', pts(fy, 150, 840, k)); q('#tc2').setAttribute('points', pts(cy, 150, 840, k));
        A.op(q('#pk'), A.seg(k, 0.4, 0.45)); A.op(q('#c1'), A.seg(k, 0.4, 0.45));
        A.op(q('#nd'), A.seg(k, 0.56, 0.61)); A.op(q('#c2'), A.seg(k, 0.56, 0.61)); A.op(q('#c3'), A.seg(u, 0.8, 0.88));
      } },
    { kicker: 'Step 3 · VEAL CHOP', badge: 'Match the cause', d: 8,
      caption: 'VEAL CHOP pairs each pattern with its cause. Only <r>late decels</r> point to poor placental blood flow.',
      art: () => `${row(520, 'V', 'VARIABLE', 'C', 'Cord compression', 'r1')}${row(700, 'E', 'EARLY', 'H', 'Head compression', 'r2')}
        ${row(880, 'A', 'ACCELS', 'O', 'OK, reassuring', 'r3')}${row(1060, 'L', 'LATE', 'P', 'Placental insufficiency', 'r4')}
        <rect id="hl" x="66" width="948" height="172" rx="32" fill="none" stroke="#F2C230" stroke-width="10"/>`,
      anim(u, lt, q, qa, A) {
        const ys = [520, 700, 880, 1060]; let cur = 0;
        ys.forEach((y, i) => { const v = A.seg(u, 0.06 + i * 0.18, 0.14 + i * 0.18); A.op(q(`#r${i + 1}`), 0.35 + 0.65 * v); if (v > 0.5) cur = i; });
        const end = A.seg(u, 0.85, 0.92); q('#hl').setAttribute('y', (end > 0.5 ? 1060 : ys[cur]) - 86); A.op(q('#hl'), A.seg(u, 0.06, 0.14));
      } },
    { kicker: 'Step 4 · Act on late decels', badge: 'Intrauterine resuscitation', d: 8,
      caption: 'Late decels: <r>stop oxytocin</r>, turn her to her left side, give an IV fluid bolus, O₂ if ordered, and notify the provider.',
      art: (A) => `${tile(80, 440, 1, 'Stop oxytocin', `${K.ivbag(300, 600, 0.55, 'OXY', 'b1')}${K.noSign(300, 590, 110, 'no1')}`, 't1')}
        ${tile(560, 440, 2, 'Left side', `<rect x="610" y="690" width="340" height="30" rx="12" fill="#C9B79C" stroke="#0F1B2D" stroke-width="5"/>
          <g id="mom"><circle cx="650" cy="640" r="40" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="5"/><rect x="690" y="610" width="240" height="78" rx="38" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="5"/>
          <circle cx="790" cy="600" r="62" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="5"/></g>
          ${A.label(780, 520, 'LEFT', { size: 24, fill: '#C8102E' })}`, 't2')}
        ${tile(80, 870, 3, 'IV fluid bolus', `${K.ivbag(300, 1020, 0.55, 'LR', 'b2')}`, 't3')}
        ${tile(560, 870, 4, 'Notify provider', `<rect x="725" y="950" width="110" height="180" rx="20" fill="#0F1B2D"/><rect x="738" y="972" width="84" height="120" rx="6" fill="#5AA9E6"/><circle cx="780" cy="1112" r="9" fill="#fff"/>
          <path id="wv" d="M860,985 Q890,1040 860,1095 M885,965 Q930,1040 885,1115" stroke="#C8102E" stroke-width="7" fill="none" stroke-linecap="round"/>
          ${A.chip(790, 915, 'O₂ if ordered', { fill: '#2B6CB0', id: 'ox', size: 24 })}`, 't4')}`,
      anim(u, lt, q, qa, A) {
        ['#t1', '#t2', '#t3', '#t4'].forEach((id, i) => A.op(q(id), A.seg(u, 0.04 + i * 0.18, 0.12 + i * 0.18)));
        K.drips(qa, lt); A.op(q('#no1'), A.seg(u, 0.1, 0.18));
        A.op(q('#wv'), 0.4 + 0.6 * Math.abs(Math.sin(lt * 4)));
        const r = A.seg(u, 0.25, 0.4); q('#mom').setAttribute('transform', `rotate(${-8 * (1 - r)} 790 690)`);
      } },
    { kicker: 'OB · Key patterns', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['110–160 bpm', 'Normal baseline', 'Average over 10 minutes, between contractions.'],
        ['Accelerations', 'Reassuring', 'At 32 weeks or more: up 15 bpm for 15 seconds.'],
        ['Variable decels', 'Cord compression', 'Sudden V-shaped drop. Change her position first.'],
        ['Late decels', 'Placental insufficiency', 'Stop oxytocin, left side, IV bolus, notify.']],
      trap: 'early decels mirror the contraction from head compression. They need no action.' },
    { kind: 'end', d: 4 },
  ],
};
