// ARDS: damaged alveoli flood, stiff lungs, O2 that won't rise
const pv = (x, y, w, id, text, fill = '#0F1B2D', size = 36) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 40}" width="${w}" height="80" rx="40" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 13}" text-anchor="middle" font-size="${size}" fill="#fff">${text}</text></g>`;
const alv = (id) => `<clipPath id="${id}c"><circle cx="540" cy="700" r="190"/></clipPath>
  <circle cx="540" cy="700" r="190" fill="#FFFEF7"/><rect id="${id}f" x="340" y="900" width="400" height="0" fill="#5AA9E6" opacity=".6" clip-path="url(#${id}c)"/>
  <circle cx="540" cy="700" r="190" fill="none" stroke="#C8102E" stroke-width="8"/>`;
const cap = (id) => `<rect x="60" y="930" width="960" height="120" fill="#FBDDE2"/><line x1="60" x2="1020" y1="930" y2="930" stroke="#C8102E" stroke-width="10"/><line x1="60" x2="1020" y1="1050" y2="1050" stroke="#C8102E" stroke-width="10"/>
  ${Array.from({ length: 12 }, () => `<ellipse class="${id}r" rx="26" ry="14" fill="#C8102E"/>`).join('')}`;
const flow = (qa, cls, lt) => qa('.' + cls).forEach((r, i) => { r.setAttribute('cx', 60 + ((i * 80 + lt * 150) % 960)); r.setAttribute('cy', 990 + ((i * 37) % 60 - 30)); });
export default {
  title: 'ARDS', titleLines: 1, titleKicker: 'icu in motion',
  sub: 'Wet, stiff lungs that won’t take O₂', sub2: 'Cause, hallmark signs, and how we ventilate',
  endTitle: 'Full Critical Care notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · The injury', badge: 'Sepsis, pneumonia, trauma', d: 8,
      caption: 'A trigger like sepsis, pneumonia, or trauma <r>damages the wall</r> between the alveoli and the capillaries.',
      art: (A) => `${alv('a1')}${cap('a1')}${A.label(540, 710, 'ALVEOLUS', { size: 28, fill: '#5B6676' })}${A.label(80, 1100, 'CAPILLARY', { size: 24, anchor: 'start', fill: '#C8102E' })}
        <g id="dmg" opacity="0" stroke="#0F1B2D" stroke-width="7" fill="none" stroke-linecap="round"><path d="M430,860 L450,900 L430,935"/><path d="M540,885 L560,915 L535,940"/><path d="M650,860 L630,900 L655,935"/></g>
        ${A.chip(200, 520, 'sepsis', { fill: '#2E8B57', id: 'c1' })}${A.chip(880, 520, 'pneumonia', { fill: '#0F1B2D', id: 'c2' })}${A.chip(880, 760, 'trauma', { fill: '#7A4FB5', id: 'c3' })}`,
      anim(u, lt, q, qa, A) {
        flow(qa, 'a1r', lt); ['#c1', '#c2', '#c3'].forEach((id, i) => A.op(q(id), A.seg(u, 0.05 + i * 0.1, 0.12 + i * 0.1)));
        A.op(q('#dmg'), A.seg(u, 0.45, 0.6) * (0.75 + 0.25 * Math.sin(lt * 6)));
      } },
    { kicker: 'Step 2 · Leak and flood', badge: 'Stiff lungs', d: 8,
      caption: 'Leaky capillaries <r>flood the alveoli</r> with fluid. The lungs get stiff, and oxygen can’t cross.',
      art: (A) => `${alv('a2')}${cap('a2')}
        ${Array.from({ length: 10 }, () => `<circle class="lk" r="12" fill="#5AA9E6"/>`).join('')}
        ${Array.from({ length: 5 }, () => `<g class="ox"><circle r="22" fill="#fff" stroke="#2B6CB0" stroke-width="5"/><text y="9" text-anchor="middle" font-size="24" fill="#2B6CB0">O₂</text></g>`).join('')}
        ${A.chip(540, 450, 'fluid in the alveoli', { fill: '#2B6CB0', id: 'c4' })}${A.chip(540, 1160, 'O₂ can’t cross', { fill: '#C8102E', id: 'c5' })}`,
      anim(u, lt, q, qa, A) {
        flow(qa, 'a2r', lt); const f = A.seg(u, 0.1, 0.75), h = 330 * f; q('#a2f').setAttribute('y', 890 - h); q('#a2f').setAttribute('height', h);
        qa('.lk').forEach((d, i) => { const k = (lt * 0.6 + i / 10) % 1; d.setAttribute('cx', 470 + i * 16); d.setAttribute('cy', 950 - k * 140); A.op(d, A.seg(u, 0.05, 0.15) * (1 - k)); });
        qa('.ox').forEach((o, i) => { const k = (lt * 0.35 + i / 5) % 1, x = 430 + i * 55, top = 600, stop = 890 - h - 20; const y = Math.min(top + k * 300, Math.max(top, stop)); A.tf(o, `translate(${x} ${y})`); A.op(o, 1); });
        A.op(q('#c4'), A.seg(u, 0.35, 0.45)); A.op(q('#c5'), A.seg(u, 0.6, 0.7));
      } },
    { kicker: 'Step 3 · Spot it', badge: 'Refractory hypoxemia', d: 8,
      caption: 'Hallmark: <r>refractory hypoxemia</r>, a low PaO₂ even on high FiO₂. Chest X-ray shows bilateral infiltrates.',
      art: (A) => `<rect x="80" y="470" width="420" height="480" rx="20" fill="#0F1B2D"/>
        <g opacity=".85"><path d="M270,540 C200,530 150,620 140,760 C135,850 160,900 230,900 C260,900 275,870 275,820Z" fill="#3A4658"/><path d="M310,540 C380,530 430,620 440,760 C445,850 420,900 350,900 C320,900 305,870 305,820Z" fill="#3A4658"/></g>
        <g id="inf" opacity="0" fill="#E3E7EC">${[[190, 700], [220, 800], [240, 640], [380, 700], [350, 810], [340, 640]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${34 + (i % 2) * 10}" opacity=".75"/>`).join('')}</g>
        ${A.label(290, 1000, 'CHEST X-RAY', { size: 24 })}
        ${pv(780, 560, 380, 'fi', 'FiO₂ 40%')}${pv(780, 760, 380, 'pa', 'PaO₂ 55', '#C8102E')}${A.label(780, 840, 'MM HG, STAYS LOW', { size: 22, fill: '#C8102E' })}
        ${A.chip(290, 1120, 'bilateral infiltrates', { fill: '#5B6676', id: 'c6' })}${A.chip(780, 1000, 'O₂ up, PaO₂ stuck', { fill: '#0F1B2D', id: 'c7' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.6); q('#fi-t').textContent = `FiO₂ ${Math.round(40 + 60 * k)}%`; q('#pa-t').textContent = `PaO₂ ${Math.round(55 + 3 * k)}`;
        A.op(q('#c7'), A.seg(u, 0.5, 0.58)); A.op(q('#inf'), A.seg(u, 0.55, 0.75)); A.op(q('#c6'), A.seg(u, 0.7, 0.78));
      } },
    { kicker: 'Step 4 · Ventilate gently', badge: 'Lung-protective', d: 8,
      caption: 'Use <r>low tidal volumes</r>, about 6 mL/kg ideal body weight, plus PEEP to keep alveoli open. Prone positioning helps.',
      art: (A) => `${A.lungs(300, 720, 0.85, 'lg')}${A.chip(300, 1000, 'about 6 mL/kg IBW', { fill: '#C8102E', id: 'c8', size: 28 })}${A.chip(300, 1110, 'PEEP keeps alveoli open', { fill: '#0F1B2D', id: 'c9', size: 26 })}
        <rect x="620" y="800" width="380" height="36" rx="12" fill="#8A93A3"/>
        <g id="pt"><rect x="700" y="740" width="270" height="60" rx="30" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="5"/><circle cx="665" cy="770" r="38" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="5"/><circle cx="655" cy="752" r="7" fill="#0F1B2D"/><path d="M640,740 L630,728" stroke="#0F1B2D" stroke-width="5"/></g>
        ${A.label(810, 700, 'PRONE', { size: 28, id: 'pl', fill: '#2E8B57' })}${A.label(810, 900, 'BELLY DOWN', { size: 22, id: 'pl2', fill: '#5B6676' })}`,
      anim(u, lt, q, qa, A) {
        const s = Math.max(0, Math.sin(lt * 2.4)); q('#lg').setAttribute('transform', `translate(300 720) scale(${0.85 * (1 + 0.05 * s)})`);
        A.op(q('#c8'), A.seg(u, 0.1, 0.18)); A.op(q('#c9'), A.seg(u, 0.3, 0.38));
        const f = A.seg(u, 0.5, 0.7); A.tf(q('#pt'), `translate(0 770) scale(1 ${1 - 2 * f}) translate(0 -770)`); A.op(q('#pl'), A.seg(u, 0.65, 0.72)); A.op(q('#pl2'), A.seg(u, 0.7, 0.78));
      } },
    { kicker: 'Key points · ARDS', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Refractory hypoxemia', 'Hallmark sign', 'Low PaO₂ despite high FiO₂.'],
        ['Bilateral infiltrates', 'Chest X-ray', 'White patches in both lungs.'],
        ['Low tidal volume', 'Lung-protective ventilation', 'About 6 mL/kg ideal body weight, plus PEEP.'],
        ['Prone positioning', 'Improves oxygenation', 'Belly down, per protocol.']],
      trap: 'a PaO₂ that won’t rise with more O₂ points to ARDS.' },
    { kind: 'end', d: 4 },
  ],
};
