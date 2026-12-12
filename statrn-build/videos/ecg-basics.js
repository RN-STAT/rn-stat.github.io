// Cardiac conduction and the ECG: each wave = a part of the heart
const RED = '#C8102E', NAVY = '#0F1B2D', GRAY = '#C9CFD8';
const HEART = 'M0,90 C-60,40 -120,0 -120,-50 C-120,-95 -85,-120 -50,-120 C-25,-120 -8,-105 0,-85 C8,-105 25,-120 50,-120 C85,-120 120,-95 120,-50 C120,0 60,40 0,90Z';
// conduction paths in heart-local coords
const SA = [-72, -78], AV = [-12, -28];
const PATHS = {
  sa_av: `M${SA} L${AV}`,
  his: `M${AV} L0,-5`,
  rbb: 'M0,-5 L-10,30 L-18,58',
  lbb: 'M0,-5 L10,30 L18,58',
  pkr: 'M-18,58 C-30,62 -50,40 -65,15 C-75,-2 -80,-15 -82,-30',
  pkl: 'M18,58 C30,62 50,40 65,15 C75,-2 80,-15 82,-30',
};
const condHeart = (x, y, s, pre) => `<g transform="translate(${x} ${y}) scale(${s})">
  <clipPath id="${pre}cl"><path d="${HEART}"/></clipPath>
  <path d="${HEART}" fill="#FBDDE2" stroke="${NAVY}" stroke-width="${6 / s}"/>
  <g clip-path="url(#${pre}cl)"><rect id="${pre}at" x="-130" y="-130" width="260" height="95" fill="${RED}" opacity="0"/><rect id="${pre}vt" x="-130" y="-35" width="260" height="140" fill="${RED}" opacity="0"/></g>
  <line x1="-125" y1="-35" x2="125" y2="-35" stroke="${NAVY}" stroke-width="${4 / s}" stroke-dasharray="${10 / s} ${8 / s}" opacity=".5"/>
  <line x1="0" y1="-85" x2="0" y2="80" stroke="${NAVY}" stroke-width="${4 / s}" opacity=".35"/>
  ${Object.entries(PATHS).map(([k, d]) => `<path d="${d}" fill="none" stroke="${GRAY}" stroke-width="${10 / s}" stroke-linecap="round"/><path id="${pre}${k}" d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" fill="none" stroke="${RED}" stroke-width="${10 / s}" stroke-linecap="round"/>`).join('')}
  <circle id="${pre}sa" cx="${SA[0]}" cy="${SA[1]}" r="${16 / s}" fill="${GRAY}" stroke="${NAVY}" stroke-width="${4 / s}"/>
  <circle id="${pre}av" cx="${AV[0]}" cy="${AV[1]}" r="${16 / s}" fill="${GRAY}" stroke="${NAVY}" stroke-width="${4 / s}"/></g>`;
const dash = (q, id, k) => q(id).setAttribute('stroke-dashoffset', 1 - k);
// one beat, x = 0..1 of 1.0 s; P 0.10-0.19, QRS 0.26-0.34, T 0.44-0.62
const beat = (x) => {
  if (x > 0.10 && x < 0.19) return 38 * Math.sin(((x - 0.10) / 0.09) * Math.PI);
  if (x >= 0.26 && x < 0.28) return -18 * ((x - 0.26) / 0.02);
  if (x >= 0.28 && x < 0.30) return -18 + 278 * ((x - 0.28) / 0.02);
  if (x >= 0.30 && x < 0.32) return 260 - 320 * ((x - 0.30) / 0.02);
  if (x >= 0.32 && x < 0.34) return -60 + 60 * ((x - 0.32) / 0.02);
  if (x > 0.44 && x < 0.62) return 70 * Math.sin(((x - 0.44) / 0.18) * Math.PI);
  return 0;
};
const GX = 120, GW = 840, BY = 1240;
const bx = (x) => GX + x * GW;
const pts = (a, b) => { const p = []; for (let i = 0; i <= 200; i++) { const x = a + (b - a) * (i / 200); p.push(`${bx(x).toFixed(1)},${(BY - beat(x)).toFixed(1)}`); } return p.join(' '); };
const ecgArt = (A, pre) => `<polyline id="${pre}bt" fill="none" stroke="${NAVY}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
  <polyline id="${pre}hP" points="${pts(0.09, 0.20)}" fill="none" stroke="${RED}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" opacity="0"/>
  <polyline id="${pre}hQ" points="${pts(0.255, 0.345)}" fill="none" stroke="${RED}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" opacity="0"/>
  <polyline id="${pre}hT" points="${pts(0.43, 0.63)}" fill="none" stroke="${RED}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" opacity="0"/>
  <g id="${pre}lP" opacity="0">${A.label(bx(0.145), BY - 70, 'P', { size: 44, fill: RED, ls: 0 })}</g>
  <g id="${pre}lQ" opacity="0">${A.label(bx(0.30) + 70, BY - 230, 'QRS', { size: 44, fill: RED, ls: 0, anchor: 'start' })}</g>
  <g id="${pre}lT" opacity="0">${A.label(bx(0.53), BY - 100, 'T', { size: 44, fill: RED, ls: 0 })}</g>`;
export default {
  title: 'ECG<br>basics', titleLines: 2, titleKicker: 'a&p in motion', sub: 'P, QRS, and T, one wave at a time', sub2: 'From the SA node to the Purkinje fibers',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · The wiring', badge: 'SA node = pacemaker', d: 8,
      caption: 'The <r>SA node</r> fires first. The signal runs to the AV node, bundle of His, bundle branches, and Purkinje fibers.',
      art: (A) => condHeart(540, 790, 3.0, 'a') + [['SA node', 230, 1170, 'n1'], ['AV node', 540, 1170, 'n2'], ['bundle of His', 850, 1170, 'n3'], ['bundle branches', 360, 1270, 'n4'], ['Purkinje fibers', 730, 1270, 'n5']]
        .map(([t, x, y, id]) => A.chip(x, y, t, { fill: '#8A93A3', id, size: 28 })).join(''),
      anim(u, lt, q, qa, A) {
        const st = [A.seg(u, 0.05, 0.12), A.seg(u, 0.12, 0.3), A.seg(u, 0.3, 0.42), A.seg(u, 0.42, 0.56), A.seg(u, 0.56, 0.72)];
        q('#asa').setAttribute('fill', st[0] > 0.5 ? RED : GRAY); dash(q, '#asa_av', st[1]); q('#aav').setAttribute('fill', st[1] > 0.98 ? RED : GRAY);
        dash(q, '#ahis', st[2]); dash(q, '#arbb', st[3]); dash(q, '#albb', st[3]); dash(q, '#apkr', st[4]); dash(q, '#apkl', st[4]);
        const on = [st[0] > 0.5, st[1] > 0.98, st[2] > 0.98, st[3] > 0.98, st[4] > 0.98];
        on.forEach((v, i) => q(`#n${i + 1} rect`).setAttribute('fill', v ? RED : '#8A93A3'));
        A.op(q('#aat'), 0.35 * A.seg(u, 0.1, 0.2) * (1 - A.seg(u, 0.4, 0.5))); A.op(q('#avt'), 0.35 * A.seg(u, 0.7, 0.8));
      } },
    { kicker: 'Step 2 · P wave', badge: 'Atria', d: 8,
      caption: 'The atria depolarize: the <r>P wave</r>. Then the AV node holds the signal briefly so the ventricles can fill.',
      art: (A) => condHeart(540, 640, 1.7, 'b') + ecgArt(A, 'b') + A.chip(bx(0.22), BY + 70, 'AV node pause', { fill: NAVY, id: 'bc', size: 26 }),
      anim(u, lt, q, qa, A) {
        const x = 0.26 * A.seg(u, 0.05, 0.8); q('#bbt').setAttribute('points', pts(0, Math.max(0.002, x)));
        const p = A.seg(u, 0.25, 0.35); A.op(q('#bhP'), p); A.op(q('#blP'), p); A.op(q('#bat'), 0.4 * p);
        q('#bsa').setAttribute('fill', u > 0.15 ? RED : GRAY); dash(q, '#bsa_av', A.seg(u, 0.2, 0.45)); q('#bav').setAttribute('fill', u > 0.45 ? RED : GRAY);
        A.op(q('#bc'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 3 · QRS and T', badge: 'Ventricles', d: 8,
      caption: '<r>QRS</r>: the ventricles depolarize and contract. <r>T wave</r>: the ventricles repolarize, or reset.',
      art: (A) => condHeart(540, 640, 1.7, 'c') + ecgArt(A, 'c'),
      anim(u, lt, q, qa, A) {
        const x = 0.26 + 0.6 * A.seg(u, 0.05, 0.8); q('#cbt').setAttribute('points', pts(0, x));
        A.op(q('#chP'), 0); A.op(q('#clP'), 0.5);
        const qr = A.seg(u, 0.12, 0.2), t = A.seg(u, 0.45, 0.55);
        A.op(q('#chQ'), qr); A.op(q('#clQ'), qr); A.op(q('#chT'), t); A.op(q('#clT'), t);
        A.op(q('#cvt'), 0.45 * qr * (1 - 0.6 * t));
        q('#csa').setAttribute('fill', RED); q('#cav').setAttribute('fill', RED);
        ['sa_av', 'his', 'rbb', 'lbb', 'pkr', 'pkl'].forEach((k, i) => dash(q, '#c' + k, i === 0 ? 1 : A.seg(u, 0.08, 0.2)));
      } },
    { kicker: 'Step 4 · Measure it', badge: '1 small box = 0.04 s', d: 9,
      caption: 'Normal PR: <r>0.12 to 0.20 s</r>. Normal QRS: <r>under 0.12 s</r>. Each small box is 0.04 s.',
      art: (A) => {
        let g = ''; const sb = GW * 0.04;
        for (let i = 0; i <= 25; i++) g += `<line x1="${GX + i * sb}" y1="880" x2="${GX + i * sb}" y2="1320" stroke="#F4B6C1" stroke-width="${i % 5 ? 2 : 4}"/>`;
        for (let j = 0; j <= 13; j++) g += `<line x1="${GX}" y1="${880 + j * sb}" x2="${GX + GW}" y2="${880 + j * sb}" stroke="#F4B6C1" stroke-width="${j % 5 ? 2 : 4}"/>`;
        const br = (a, b, y, c, id) => `<g id="${id}" opacity="0"><line x1="${bx(a)}" y1="${y}" x2="${bx(b)}" y2="${y}" stroke="${c}" stroke-width="7"/><line x1="${bx(a)}" y1="${y - 20}" x2="${bx(a)}" y2="${y + 20}" stroke="${c}" stroke-width="7"/><line x1="${bx(b)}" y1="${y - 20}" x2="${bx(b)}" y2="${y + 20}" stroke="${c}" stroke-width="7"/></g>`;
        return `${g}<polyline points="${pts(0, 1)}" fill="none" stroke="${NAVY}" stroke-width="8" stroke-linejoin="round"/>
          ${br(0.10, 0.26, 1300, NAVY, 'pr')}${br(0.26, 0.34, 940, RED, 'qr')}
          <g id="prl" opacity="0"><rect x="150" y="560" width="380" height="150" rx="28" fill="${NAVY}"/><text x="340" y="622" text-anchor="middle" font-size="34" fill="#fff">PR interval</text><text id="prv" x="340" y="680" text-anchor="middle" font-size="40" fill="#F2C230">0.12–0.20 s</text></g>
          <g id="qrl" opacity="0"><rect x="560" y="560" width="380" height="150" rx="28" fill="${RED}"/><text x="750" y="622" text-anchor="middle" font-size="34" fill="#fff">QRS</text><text x="750" y="680" text-anchor="middle" font-size="40" fill="#fff">under 0.12 s</text></g>
          ${A.label(340, 770, '3 TO 5 SMALL BOXES', { size: 24, fill: NAVY, id: 'pb' })}${A.label(750, 770, 'UNDER 3 SMALL BOXES', { size: 24, fill: RED, id: 'qb' })}`;
      },
      anim(u, lt, q, qa, A) {
        A.op(q('#pr'), A.seg(u, 0.08, 0.16)); A.op(q('#prl'), A.seg(u, 0.12, 0.2)); A.op(q('#pb'), A.seg(u, 0.2, 0.28));
        A.op(q('#qr'), A.seg(u, 0.4, 0.48)); A.op(q('#qrl'), A.seg(u, 0.44, 0.52)); A.op(q('#qb'), A.seg(u, 0.52, 0.6));
      } },
    { kicker: 'Key facts · Read the strip', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['P wave', 'Atria depolarize', 'The SA node fired and the atria contract.'],
        ['PR interval', '0.12 to 0.20 s', 'Includes the AV node pause.'],
        ['QRS complex', 'Under 0.12 s', 'Ventricles depolarize and contract.'],
        ['T wave', 'Ventricles repolarize', 'The reset. Peaked T waves can mean high K⁺.']],
      trap: 'treat the patient, not the monitor. A flat line on a talking patient is a loose lead.' },
    { kind: 'end', d: 4 },
  ],
};
