// Autonomic dysreflexia: SCI at T6 or above, trigger below, sympathetic surge; sit up, find the cause
const val = (x, y, w, id, text, fill = '#0F1B2D', fs = 40) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="88" rx="44" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${fs}" fill="#fff">${text}</text></g>`;
// spinal cord with vertebrae, from y0 to y1 at x
const cord = (x, y0, y1) => `<rect x="${x - 16}" y="${y0}" width="32" height="${y1 - y0}" rx="16" fill="#F2C230" stroke="#0F1B2D" stroke-width="5"/>
  ${Array.from({ length: Math.floor((y1 - y0 - 40) / 70) }, (_, i) => `<rect x="${x - 60}" y="${y0 + 40 + i * 70}" width="34" height="52" rx="10" fill="#E3E7EC" stroke="#0F1B2D" stroke-width="4"/>`).join('')}`;
const bladder = (x, y, s, id) => `<g transform="translate(${x} ${y}) scale(${s})"><clipPath id="${id}-c"><path d="M-120,-60 C-120,-150 120,-150 120,-60 C120,60 60,110 0,110 C-60,110 -120,60 -120,-60Z"/></clipPath>
  <rect id="${id}-f" x="-130" y="110" width="260" height="0" fill="#F2C230" clip-path="url(#${id}-c)"/>
  <path d="M-120,-60 C-120,-150 120,-150 120,-60 C120,60 60,110 0,110 C-60,110 -120,60 -120,-60Z" fill="none" stroke="#0F1B2D" stroke-width="7"/></g>`;
export default {
  title: '<span style="font-size:132px;letter-spacing:-4px">Autonomic<br>dysreflexia</span>', titleLines: 2, titleKicker: 'med-surg in motion',
  sub: 'A hidden trigger, a BP crisis', sub2: 'Sit up, find the cause, recheck BP',
  endTitle: 'Full Med-Surg notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · What it is', badge: 'T6 or above', d: 8,
      caption: 'With a spinal cord injury at <r>T6 or above</r>, a trigger below the injury sets off a sympathetic surge. The brain can’t send the calming signal down.',
      art: (A) => `${A.brain(300, 520, 0.5, 'br')}${cord(300, 600, 1320)}
        <path d="M270,770 L330,780 L270,795 L330,808" stroke="#C8102E" stroke-width="10" fill="none" stroke-linecap="round"/>
        ${A.label(190, 795, 'T6', { size: 32, fill: '#C8102E', anchor: 'end' })}
        ${bladder(720, 1180, 0.75, 'bl')}${A.label(720, 1300, 'BLADDER', { size: 24 })}
        <path d="M630,1150 C520,1150 420,1120 318,1120" stroke="#0F1B2D" stroke-width="6" fill="none" stroke-dasharray="4 10" stroke-linecap="round"/>
        <circle id="sig" r="16" fill="#C8102E" opacity="0"/>
        <circle id="brk" cx="300" cy="640" r="16" fill="#2E8B57" opacity="0"/>
        <g id="x1" opacity="0"><line x1="370" y1="715" x2="420" y2="765" stroke="#C8102E" stroke-width="10"/><line x1="420" y1="715" x2="370" y2="765" stroke="#C8102E" stroke-width="10"/></g>
        ${A.chip(690, 600, 'calming signal blocked', { fill: '#2E8B57', id: 'c2', size: 28 })}
        <g id="ves"><rect id="vr" x="540" y="880" width="420" height="80" rx="40" fill="#FBDDE2" stroke="#C8102E" stroke-width="6"/></g>
        ${A.label(750, 860, 'VESSELS BELOW', { size: 22, fill: '#C8102E' })}
        ${A.chip(750, 1020, 'squeeze tight: BP spikes', { fill: '#C8102E', id: 'c3', size: 28 })}
        ${A.chip(900, 1180, 'trigger', { fill: '#0F1B2D', id: 'c1', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const f = A.seg(u, 0.0, 0.25); const r = q('#bl-f'); r.setAttribute('y', 110 - 220 * f); r.setAttribute('height', 220 * f);
        A.op(q('#c1'), A.seg(u, 0.05, 0.15));
        // signal: bladder -> cord -> up to injury
        const a = A.seg(u, 0.2, 0.4), b = A.seg(u, 0.4, 0.55); const s = q('#sig');
        const x = a < 1 ? A.lerp(630, 318, a) : 300, y = a < 1 ? A.lerp(1150, 1120, a) : A.lerp(1120, 830, b);
        s.setAttribute('cx', x); s.setAttribute('cy', y); A.op(s, A.seg(u, 0.18, 0.22));
        // calming signal from brain stops at injury
        const c = A.seg(u, 0.5, 0.65); q('#brk').setAttribute('cy', 640 + 100 * c); A.op(q('#brk'), A.seg(u, 0.48, 0.52));
        A.op(q('#x1'), A.seg(u, 0.64, 0.7)); A.op(q('#c2'), A.seg(u, 0.64, 0.72));
        const v = A.seg(u, 0.7, 0.85); q('#vr').setAttribute('y', 880 + 22 * v); q('#vr').setAttribute('height', 80 - 44 * v); A.op(q('#c3'), A.seg(u, 0.78, 0.88));
      } },
    { kicker: 'Step 2 · The trigger', badge: 'Bladder first', d: 7,
      caption: 'The most common trigger is a <r>full bladder</r> or a kinked catheter. Next come the bowel (constipation) and the skin (pressure, tight clothes).',
      art: (A) => `${bladder(300, 780, 1.1, 'b2')}
        <path d="M300,905 L300,990 L340,1020 L280,1050 L300,1080 L300,1180" stroke="#0F1B2D" stroke-width="10" fill="none" stroke-linejoin="round"/>
        ${A.label(395, 1040, 'KINK', { size: 24, fill: '#C8102E', anchor: 'start' })}
        ${A.chip(300, 1270, '#1 full bladder', { fill: '#C8102E', id: 'c1', size: 32 })}
        <g id="bw"><path d="M640,560 C640,500 900,500 900,560 C900,620 680,600 680,660 C680,720 900,700 900,760" stroke="#B5473A" stroke-width="44" fill="none" stroke-linecap="round"/>
        <circle cx="900" cy="740" r="22" fill="#5B3A2A"/><circle cx="860" cy="700" r="18" fill="#5B3A2A"/></g>
        ${A.chip(770, 850, '#2 bowel', { fill: '#0F1B2D', id: 'c2' })}
        <g id="sk"><rect x="620" y="980" width="300" height="120" rx="14" fill="#FBDDE2" stroke="#0F1B2D" stroke-width="6"/><rect x="620" y="980" width="300" height="30" fill="#F4B6C1"/>
        <rect id="band" x="740" y="960" width="60" height="160" rx="10" fill="#5B6676"/></g>
        ${A.chip(770, 1190, '#3 skin', { fill: '#7A4FB5', id: 'c3' })}${A.label(770, 1260, 'PRESSURE, TIGHT CLOTHES', { size: 22, id: 'l3' })}`,
      anim(u, lt, q, qa, A) {
        const f = A.seg(u, 0.05, 0.4); const r = q('#b2-f'); r.setAttribute('y', 110 - 220 * f); r.setAttribute('height', 220 * f);
        A.op(q('#c1'), A.seg(u, 0.3, 0.4)); A.op(q('#bw'), 0.25 + 0.75 * A.seg(u, 0.45, 0.55)); A.op(q('#c2'), A.seg(u, 0.5, 0.58));
        A.op(q('#sk'), 0.25 + 0.75 * A.seg(u, 0.62, 0.72)); A.op(q('#c3'), A.seg(u, 0.68, 0.76)); A.op(q('#l3'), A.seg(u, 0.72, 0.8));
        const sq = A.seg(u, 0.7, 0.85); q('#band').setAttribute('width', 60 - 24 * sq); q('#band').setAttribute('x', 740 + 12 * sq);
      } },
    { kicker: 'Step 3 · Spot it', badge: 'BP crisis', d: 8,
      caption: 'Watch for <r>severe hypertension</r>, a pounding headache, flushing and sweating above the injury, and a <r>slow heart rate</r>.',
      art: (A) => `${A.person(330, 820, 1.2, 'p')}<circle id="fl" cx="330" cy="544" r="84" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="7" opacity="0"/>
        <g id="ha" stroke="#C8102E" stroke-width="8" stroke-linecap="round" fill="none"><path d="M210,470 L180,450 M450,470 L480,450 M220,560 L185,565 M440,560 L475,565"/></g>
        <g id="sw" fill="#5AA9E6" stroke="#0F1B2D" stroke-width="3"><path d="M268,560 q-16,26 0,34 q16,-8 0,-34Z"/><path d="M392,556 q-16,26 0,34 q16,-8 0,-34Z"/><path d="M330,470 q-14,22 0,30 q14,-8 0,-30Z"/></g>
        <line x1="170" y1="700" x2="490" y2="700" stroke="#0F1B2D" stroke-width="5" stroke-dasharray="14 10"/>
        ${A.label(500, 708, 'INJURY', { size: 22, anchor: 'start' })}
        ${A.chip(330, 1180, 'pale, cool below', { fill: '#5B6676', id: 'c3', size: 28 })}
        ${A.chip(800, 470, 'flushed, sweaty above', { fill: '#C8102E', id: 'c2', size: 28 })}
        ${A.label(800, 600, 'BLOOD PRESSURE', { size: 24 })}${val(800, 680, 340, 'bp', '120/80')}
        ${A.label(800, 840, 'HEART RATE', { size: 24 })}${val(800, 920, 340, 'hr', '76')}
        ${A.chip(800, 1080, 'pounding headache', { fill: '#C8102E', id: 'c1', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.5), sys = Math.round(120 + 100 * k), dia = Math.round(80 + 40 * k);
        q('#bp-t').textContent = `${sys}/${dia}`; q('#bp rect').setAttribute('fill', sys > 160 ? '#C8102E' : '#0F1B2D');
        const h = Math.round(76 - 28 * A.seg(u, 0.3, 0.7)); q('#hr-t').textContent = `${h}`; q('#hr rect').setAttribute('fill', h < 60 ? '#2B6CB0' : '#0F1B2D');
        const pulse = 0.6 + 0.4 * Math.abs(Math.sin(lt * 5)); A.op(q('#ha'), A.seg(u, 0.25, 0.35) * pulse); A.op(q('#c1'), A.seg(u, 0.28, 0.38));
        A.op(q('#fl'), A.seg(u, 0.45, 0.6)); A.op(q('#c2'), A.seg(u, 0.5, 0.6));
        const d = (lt * 0.8) % 1; q('#sw').setAttribute('transform', `translate(0 ${20 * d})`); A.op(q('#sw'), A.seg(u, 0.55, 0.65) * (1 - d * 0.6));
        A.op(q('#c3'), A.seg(u, 0.7, 0.8));
      } },
    { kicker: 'Step 4 · Act first', badge: 'Sit up', d: 8,
      caption: '<r>Sit the patient up</r> and lower the legs. Loosen clothing, then find and remove the cause: <r>check the bladder and catheter first</r>.',
      art: (A) => `<rect x="160" y="1040" width="720" height="22" rx="8" fill="#8A93A3"/><rect x="510" y="880" width="20" height="170" fill="#8A93A3"/><circle cx="200" cy="1080" r="20" fill="#5B6676"/><circle cx="840" cy="1080" r="20" fill="#5B6676"/>
        <g id="tor"><rect x="0" y="-34" width="300" height="34" rx="10" fill="#5B6676"/><rect x="10" y="0" width="250" height="70" rx="30" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/><circle cx="315" cy="40" r="52" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/></g>
        <g id="leg"><rect x="0" y="0" width="280" height="34" rx="10" fill="#5B6676"/><rect x="0" y="-60" width="270" height="56" rx="26" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/></g>
        <circle cx="520" cy="866" r="14" fill="#0F1B2D"/>
        ${A.chip(300, 1160, '1 · sit up', { fill: '#C8102E', id: 'c1', size: 30 })}${A.chip(780, 1160, '2 · lower legs', { fill: '#0F1B2D', id: 'c2', size: 30 })}
        ${A.chip(300, 1270, '3 · loosen clothing', { fill: '#2B6CB0', id: 'c3', size: 30 })}${A.chip(780, 1270, '4 · check bladder', { fill: '#C8102E', id: 'c4', size: 30 })}
        ${val(830, 560, 320, 'bp2', 'BP 220/120', '#C8102E', 36)}${A.label(830, 650, 'RECHECK OFTEN', { size: 22, id: 'rl' })}`,
      anim(u, lt, q, qa, A) {
        const s = A.seg(u, 0.05, 0.3), l = A.seg(u, 0.25, 0.45);
        q('#tor').setAttribute('transform', `translate(520 866) rotate(${180 + 75 * s})`);
        q('#leg').setAttribute('transform', `translate(520 866) rotate(${30 * l})`);
        A.op(q('#c1'), A.seg(u, 0.1, 0.18)); A.op(q('#c2'), A.seg(u, 0.32, 0.4)); A.op(q('#c3'), A.seg(u, 0.48, 0.56)); A.op(q('#c4'), A.seg(u, 0.62, 0.7));
        const d = A.seg(u, 0.72, 0.95), sys = Math.round(220 - 70 * d), dia = Math.round(120 - 35 * d);
        q('#bp2-t').textContent = `BP ${sys}/${dia}`; q('#bp2 rect').setAttribute('fill', sys > 165 ? '#C8102E' : '#0F1B2D'); A.op(q('#rl'), A.seg(u, 0.72, 0.8));
      } },
    { kicker: 'Nursing · Priority actions', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Sit up', 'First action', 'Raise the head of the bed and lower the legs. Loosen anything tight.'],
        ['Bladder', 'Check first', 'Scan or drain the bladder. Look for a kinked or blocked catheter.'],
        ['Bowel + skin', 'Check next', 'Look for constipation, pressure areas, and tight clothing.'],
        ['Recheck BP', 'Often', 'Give an antihypertensive as ordered if BP stays high.']],
      trap: 'don’t lay the patient flat. Sit them up first, then hunt for the trigger.' },
    { kind: 'end', d: 4 },
  ],
};
