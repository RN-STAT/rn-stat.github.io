// Hemodynamic monitoring: MAP, arterial line leveling, CVP, trends
const pv = (x, y, w, id, text, fill = '#0F1B2D', size = 38) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const wave = (lt, x0, y0, w, amp) => { const pts = []; for (let i = 0; i <= 100; i++) { const x = x0 + (i / 100) * w, p = ((i / 100) * 3 + lt) % 1; let y = 0;
  if (p < 0.15) y = -amp * Math.sin((p / 0.15) * Math.PI / 2); else if (p < 0.35) y = -amp + (p - 0.15) / 0.2 * amp * 0.55; else if (p < 0.4) y = -amp * 0.45 - (p - 0.35) / 0.05 * amp * 0.1; else y = -amp * 0.55 * (1 - (p - 0.4) / 0.6);
  pts.push(`${x.toFixed(1)},${(y0 + y).toFixed(1)}`); } return pts.join(' '); };
export default {
  title: '<span style="font-size:136px;letter-spacing:-4px">Hemodynamic<br>monitoring</span>', titleLines: 2, titleKicker: 'icu in motion',
  sub: 'The numbers behind perfusion', sub2: 'MAP, arterial lines, and CVP',
  endTitle: 'Full Critical Care notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · MAP', badge: 'Keep it 65 or higher', d: 8,
      caption: 'MAP = (SBP + 2 × DBP) ÷ 3. Keep it <r>65 mm Hg or higher</r> so the organs stay perfused.',
      art: (A) => `<rect x="80" y="440" width="920" height="150" rx="30" fill="#fff" stroke="#0F1B2D" stroke-width="5"/>
        <text x="540" y="535" text-anchor="middle" font-size="52" fill="#0F1B2D">MAP = (SBP + 2 × DBP) ÷ 3</text>
        <rect x="120" y="660" width="840" height="330" rx="36" fill="#0F1B2D"/>
        ${A.label(180, 730, 'BP', { size: 28, fill: '#8A93A3', anchor: 'start' })}<text id="bp" x="180" y="830" font-size="86" fill="#fff">120/60</text>
        ${A.label(900, 730, 'MAP', { size: 28, fill: '#8A93A3', anchor: 'end' })}<text id="mp" x="900" y="830" text-anchor="end" font-size="86" fill="#6BBF59">80</text>
        <polyline id="aw" fill="none" stroke="#C8102E" stroke-width="6"/>
        <rect x="120" y="1090" width="840" height="50" rx="25" fill="#E3E7EC"/><rect id="bar" x="120" y="1090" width="0" height="50" rx="25" fill="#2E8B57"/>
        <line x1="${120 + 840 * 65 / 120}" y1="1060" x2="${120 + 840 * 65 / 120}" y2="1170" stroke="#0F1B2D" stroke-width="6" stroke-dasharray="10 8"/>${A.label(120 + 840 * 65 / 120, 1210, 'MAP 65', { size: 26 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.25, 0.8), s = Math.round(120 - 30 * k), d = Math.round(60 - 10 * k), m = Math.round((s + 2 * d) / 3);
        q('#bp').textContent = `${s}/${d}`; q('#mp').textContent = m; q('#mp').setAttribute('fill', m < 65 ? '#FF6B6B' : '#6BBF59');
        q('#bar').setAttribute('width', 840 * m / 120); q('#bar').setAttribute('fill', m < 65 ? '#C8102E' : '#2E8B57');
        q('#aw').setAttribute('points', wave(lt * 1.2, 180, 950, 720, 70 - 25 * k));
      } },
    { kicker: 'Step 2 · Arterial line', badge: 'Phlebostatic axis', d: 8,
      caption: 'Level the transducer at the <r>phlebostatic axis</r>: 4th intercostal space, mid-axillary line. Then zero it.',
      art: (A) => `<path d="M260,470 C200,470 170,520 170,600 L170,1080 C170,1140 210,1170 260,1170 L620,1170 C670,1170 710,1140 710,1080 L710,600 C710,520 680,470 620,470Z" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M215,${560 + i * 75} Q440,${600 + i * 75} 665,${560 + i * 75}" fill="none" stroke="#8A93A3" stroke-width="5"/>`).join('')}
        <line id="ics" x1="190" y1="${600 + 3 * 75 - 18}" x2="690" y2="${600 + 3 * 75 - 18}" stroke="#C8102E" stroke-width="6" opacity="0"/>
        <line id="max" x1="440" y1="480" x2="440" y2="1160" stroke="#2B6CB0" stroke-width="6" stroke-dasharray="14 10" opacity="0"/>
        <circle id="ax" cx="440" cy="${600 + 3 * 75 - 18}" r="22" fill="#C8102E" stroke="#0F1B2D" stroke-width="5" opacity="0"/>
        <line id="lv" x1="460" y1="${600 + 3 * 75 - 18}" x2="900" y2="${600 + 3 * 75 - 18}" stroke="#0F1B2D" stroke-width="5" stroke-dasharray="12 10" opacity="0"/>
        <line x1="900" y1="460" x2="900" y2="1200" stroke="#8A93A3" stroke-width="12"/>
        <g id="tx"><rect x="850" y="-40" width="100" height="80" rx="14" fill="#F2C230" stroke="#0F1B2D" stroke-width="5"/></g>
        ${A.label(900, 1250, 'TRANSDUCER', { size: 24 })}
        ${A.chip(300, 755, '4th ICS', { fill: '#C8102E', id: 'l1', size: 26 })}${A.label(440, 440, 'CHEST, SIDE VIEW', { size: 24, fill: '#5B6676' })}${A.chip(440, 1240, 'mid-axillary line', { fill: '#2B6CB0', id: 'l2', size: 26 })}`,
      anim(u, lt, q, qa, A) {
        const y = 600 + 3 * 75 - 18; A.op(q('#ics'), A.seg(u, 0.05, 0.15)); A.op(q('#l1'), A.seg(u, 0.05, 0.15)); A.op(q('#max'), A.seg(u, 0.2, 0.3)); A.op(q('#l2'), A.seg(u, 0.2, 0.3));
        A.op(q('#ax'), A.seg(u, 0.35, 0.42) * (0.75 + 0.25 * Math.sin(lt * 6))); A.op(q('#lv'), A.seg(u, 0.42, 0.5));
        A.tf(q('#tx'), `translate(0 ${A.lerp(560, y, A.seg(u, 0.5, 0.75))})`);
      } },
    { kicker: 'Step 3 · CVP', badge: 'Normal about 2 to 6', d: 8,
      caption: 'CVP: normal about 2 to 6 mm Hg. <r>Low = hypovolemia</r>. High = fluid overload or right heart failure.',
      art: (A) => { const X = (v) => 120 + 840 * v / 16; return `<rect x="120" y="760" width="840" height="80" rx="40" fill="#E3E7EC"/>
        <rect x="${X(2)}" y="760" width="${X(6) - X(2)}" height="80" fill="#2E8B57" opacity=".85"/>
        ${[0, 2, 6, 10, 14].map((v) => A.label(X(v), 900, v, { size: 30 })).join('')}${A.label(540, 960, 'CVP, MM HG', { size: 24, fill: '#5B6676' })}
        ${A.label(X(4), 735, 'NORMAL', { size: 24, fill: '#2E8B57' })}
        <g id="nd"><path d="M0,0 L-22,-50 L22,-50Z" fill="#0F1B2D" transform="translate(0 760)"/></g>
        ${pv(540, 600, 260, 'cv', 'CVP 4')}
        ${A.chip(260, 1110, 'low: hypovolemia', { fill: '#2B6CB0', id: 'lo', size: 28 })}${A.chip(780, 1110, 'high: overload', { fill: '#C8102E', id: 'hi', size: 28 })}${A.chip(780, 1220, 'or right HF', { fill: '#C8102E', id: 'hi2', size: 28 })}`; },
      anim(u, lt, q, qa, A) {
        const a = A.seg(u, 0.1, 0.3), b = A.seg(u, 0.5, 0.7), v = 4 - 3 * a + 11 * b, X = 120 + 840 * v / 16;
        A.tf(q('#nd'), `translate(${X} 0)`); q('#cv-t').textContent = `CVP ${Math.round(v)}`;
        q('#cv rect').setAttribute('fill', v < 2 ? '#2B6CB0' : v > 6 ? '#C8102E' : '#0F1B2D');
        A.op(q('#lo'), A.seg(u, 0.28, 0.35)); A.op(q('#hi'), A.seg(u, 0.68, 0.75)); A.op(q('#hi2'), A.seg(u, 0.74, 0.8));
      } },
    { kicker: 'Step 4 · Trends', badge: 'Trend over single numbers', d: 7,
      caption: 'One number can mislead. <r>Watch the trend</r>, and check it against your patient.',
      art: (A) => { const pts = [86, 82, 78, 75, 71, 68], X = (i) => 180 + i * 150, Y = (v) => 1150 - (v - 50) * 14;
        return `<line x1="140" y1="470" x2="140" y2="1170" stroke="#0F1B2D" stroke-width="6"/><line x1="140" y1="1170" x2="980" y2="1170" stroke="#0F1B2D" stroke-width="6"/>
        <line x1="140" y1="${Y(65)}" x2="980" y2="${Y(65)}" stroke="#C8102E" stroke-width="5" stroke-dasharray="12 10"/>${A.label(970, Y(65) + 40, 'MAP 65', { size: 24, fill: '#C8102E', anchor: 'end' })}
        <polyline id="tl" points="${pts.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="#2B6CB0" stroke-width="8" stroke-linejoin="round"/>
        ${pts.map((v, i) => `<g class="tp"><circle cx="${X(i)}" cy="${Y(v)}" r="16" fill="#2B6CB0" stroke="#0F1B2D" stroke-width="4"/>${A.label(X(i), Y(v) - 32, v, { size: 28 })}</g>`).join('')}
        ${A.label(560, 1220, 'MAP EVERY HOUR', { size: 24, fill: '#5B6676' })}${A.chip(620, 520, 'all above 65, but falling', { fill: '#C8102E', id: 'tc', size: 28 })}`; },
      anim(u, lt, q, qa, A) {
        const L = q('#tl').getTotalLength(), k = A.seg(u, 0.05, 0.6); q('#tl').setAttribute('stroke-dasharray', `${L * k} ${L}`);
        qa('.tp').forEach((p, i) => A.op(p, A.seg(u, 0.05 + i * 0.1, 0.1 + i * 0.1))); A.op(q('#tc'), A.seg(u, 0.65, 0.72));
      } },
    { kicker: 'Key points · Numbers', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['MAP 65 mm Hg or higher', 'Organ perfusion', 'MAP = (SBP + 2 × DBP) ÷ 3.'],
        ['Phlebostatic axis', 'Level the transducer', '4th intercostal space, mid-axillary line.'],
        ['CVP about 2 to 6 mm Hg', 'Right-side filling', 'Low: hypovolemia. High: overload or right HF.'],
        ['Trends', 'Over single numbers', 'Compare with the baseline and your assessment.']],
      trap: 'a transducer below the axis reads falsely high; above it reads falsely low.' },
    { kind: 'end', d: 4 },
  ],
};
