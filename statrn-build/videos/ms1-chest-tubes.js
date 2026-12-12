// Med-Surg I: chest tubes
const LUNG_L = 'M-30,-40 C-60,-90 -150,-60 -175,40 C-195,120 -185,190 -150,205 C-110,220 -60,200 -40,180 C-25,120 -20,40 -30,-40Z';
const LUNG_R = 'M30,-40 C60,-90 150,-60 175,40 C195,120 185,190 150,205 C110,220 60,200 40,180 C25,120 20,40 30,-40Z';
const TUBE1 = 'M760,980 C820,1040 870,1080 870,1170';
const bubbles = (n, cls) => Array.from({ length: n }, () => `<circle class="${cls}" r="12" fill="#fff" stroke="#2B6CB0" stroke-width="4" opacity="0"/>`).join('');
// water seal column with a dip tube; ids prefixed
const seal = (x, id, label) => `<rect x="${x - 110}" y="560" width="220" height="560" rx="24" fill="#fff" stroke="#0F1B2D" stroke-width="7"/>
  <rect x="${x - 104}" y="860" width="208" height="254" rx="18" fill="#BFD9F2"/>
  <rect id="${id}-w" x="${x - 18}" y="860" width="36" height="200" fill="#7FB6E0"/>
  <rect x="${x - 22}" y="500" width="44" height="560" fill="none" stroke="#0F1B2D" stroke-width="6"/>
  <text x="${x}" y="1170" text-anchor="middle" font-size="26" fill="#0F1B2D" letter-spacing="3">${label}</text>`;
export default {
  title: 'Chest<br>tubes', titleLines: 2, titleKicker: 'med-surg in motion',
  sub: 'Drain the air, drain the fluid', sub2: '3 chambers, what to watch, what to do',
  endTitle: 'Full Med-Surg notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · What it does', badge: 'Pleural space', d: 7,
      caption: 'A chest tube drains <r>air</r> or <r>fluid</r> from the pleural space so the lung can <r>expand again</r>.',
      art: (A) => `<g transform="translate(540 760) scale(1.5)">
          <path d="M0,-230 L0,-80 M0,-80 L-60,-30 M0,-80 L60,-30" stroke="#0F1B2D" stroke-width="10" stroke-linecap="round" fill="none"/>
          <path d="${LUNG_R}" transform="translate(30 -40) scale(1.07) translate(-30 40)" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="4" stroke-dasharray="12 8"/>
          <path d="${LUNG_L}" fill="#F4B6C1" stroke="#C8102E" stroke-width="5"/>
          <g id="rl"><path d="${LUNG_R}" fill="#F4B6C1" stroke="#C8102E" stroke-width="5"/></g>
          <path d="M90,170 Q130,160 175,160 L170,200 Q150,215 120,212Z" id="fl" fill="#5AA9E6" opacity=".8"/>
        </g>
        ${bubbles(6, 'ab')}
        <path id="tb" d="${TUBE1}" fill="none" stroke="#0F1B2D" stroke-width="18" stroke-linecap="round"/><path d="${TUBE1}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
        ${Array.from({ length: 6 }, () => '<circle class="dd" r="7" fill="#2B6CB0"/>').join('')}
        <rect x="760" y="1170" width="220" height="160" rx="18" fill="#fff" stroke="#0F1B2D" stroke-width="6"/><rect id="bx" x="766" y="1324" width="208" height="0" fill="#5AA9E6"/>
        ${A.label(740, 1270, 'DRAIN', { size: 24, anchor: 'end' })}
        ${A.chip(880, 470, 'air', { fill: '#2B6CB0', id: 'c1' })}${A.chip(600, 1170, 'fluid', { fill: '#2B6CB0', id: 'c2' })}
        ${A.label(1020, 800, 'PLEURAL', { size: 24, fill: '#5B6676', anchor: 'end' })}${A.label(1020, 834, 'SPACE', { size: 24, fill: '#5B6676', anchor: 'end' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.3, 0.9); q('#rl').setAttribute('transform', `translate(30 -40) scale(${0.6 + 0.4 * k}) translate(-30 40)`);
        A.op(q('#fl'), 0.8 * (1 - k)); A.op(q('#c1'), A.seg(u, 0.05, 0.15)); A.op(q('#c2'), A.seg(u, 0.12, 0.22));
        qa('.ab').forEach((b, i) => { b.setAttribute('cx', 720 + (i % 3) * 50); b.setAttribute('cy', 560 + Math.floor(i / 3) * 50 + 8 * Math.sin(lt * 3 + i)); A.op(b, A.seg(u, 0.05, 0.15) * (1 - k)); });
        const p = q('#tb'), L = p.getTotalLength(); qa('.dd').forEach((d, i) => { const t = (lt * 0.6 + i / 6) % 1, P = p.getPointAtLength(L * t); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, A.seg(u, 0.25, 0.35) * (1 - A.seg(u, 0.9, 1))); });
        const f = A.seg(u, 0.3, 0.95); q('#bx').setAttribute('y', 1324 - 90 * f); q('#bx').setAttribute('height', 90 * f);
      } },
    { kicker: 'Step 2 · The drainage unit', badge: '3 chambers', d: 8,
      caption: 'Three chambers: <r>collection</r>, <r>water seal</r> (air out, not back in), and <r>suction control</r>.',
      art: (A) => `<path d="M290,420 L290,560" stroke="#0F1B2D" stroke-width="16" stroke-linecap="round"/>${A.label(320, 450, 'FROM PATIENT', { size: 22, anchor: 'start' })}
        <rect x="150" y="540" width="780" height="660" rx="30" fill="#F4F6F9" stroke="#0F1B2D" stroke-width="8"/>
        <rect id="k1" x="180" y="570" width="220" height="600" rx="16" fill="#fff" stroke="#0F1B2D" stroke-width="6"/>
        <rect id="k2" x="430" y="570" width="220" height="600" rx="16" fill="#fff" stroke="#0F1B2D" stroke-width="6"/>
        <rect id="k3" x="680" y="570" width="220" height="600" rx="16" fill="#fff" stroke="#0F1B2D" stroke-width="6"/>
        <rect id="col" x="186" y="1164" width="208" height="0" fill="#D9707F"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="180" x2="220" y1="${1070 - i * 90}" y2="${1070 - i * 90}" stroke="#0F1B2D" stroke-width="4"/>`).join('')}
        <rect x="436" y="1020" width="208" height="144" fill="#BFD9F2"/><line x1="540" y1="570" x2="540" y2="1100" stroke="#0F1B2D" stroke-width="10"/>
        <rect x="686" y="840" width="208" height="324" fill="#BFD9F2"/><line x1="790" y1="500" x2="790" y2="1080" stroke="#0F1B2D" stroke-width="10"/>
        ${A.arrow(790, 520, 790, 430, { c: '#2E8B57', w: 10, id: 'sa' })}${A.label(820, 450, 'TO SUCTION', { size: 22, anchor: 'start', fill: '#2E8B57' })}
        ${bubbles(4, 'b2')}${bubbles(6, 'b3')}
        ${A.label(290, 1250, 'COLLECTION', { size: 24, id: 'l1' })}${A.label(540, 1250, 'WATER SEAL', { size: 24, id: 'l2' })}${A.label(790, 1250, 'SUCTION', { size: 24, id: 'l3' })}
        ${A.label(290, 1290, 'drainage', { size: 26, ls: 0, fill: '#5B6676', id: 'd1' })}${A.label(540, 1290, 'one-way valve', { size: 26, ls: 0, fill: '#5B6676', id: 'd2' })}${A.label(790, 1290, 'control', { size: 26, ls: 0, fill: '#5B6676', id: 'd3' })}`,
      anim(u, lt, q, qa, A) {
        const h = [A.seg(u, 0.05, 0.2), A.seg(u, 0.3, 0.45), A.seg(u, 0.55, 0.7)];
        ['#k1', '#k2', '#k3'].forEach((id, i) => { const on = h[i] * (i < 2 ? 1 - h[i + 1] : 1); q(id).setAttribute('stroke', on > 0.5 ? '#C8102E' : '#0F1B2D'); q(id).setAttribute('stroke-width', 6 + 4 * on); });
        ['#l1', '#l2', '#l3'].forEach((id, i) => { A.op(q(id), 0.35 + 0.65 * h[i]); A.op(q(id.replace('l', 'd')), h[i]); });
        const f = A.seg(u, 0.05, 0.9); q('#col').setAttribute('y', 1164 - 300 * f); q('#col').setAttribute('height', 300 * f);
        qa('.b2').forEach((b, i) => { const k = (lt * 0.5 + i / 4) % 1, burst = Math.sin(lt * 1.6) > 0.3; b.setAttribute('cx', 540 + (i % 2 ? 22 : -22)); b.setAttribute('cy', 1095 - 75 * k); A.op(b, burst ? h[1] * (1 - k) : 0); });
        qa('.b3').forEach((b, i) => { const k = (lt * 0.7 + i / 6) % 1; b.setAttribute('cx', 790 + ((i % 3) - 1) * 26); b.setAttribute('cy', 1075 - 235 * k); A.op(b, h[2] * (1 - k)); });
        A.op(q('#sa'), h[2]);
      } },
    { kicker: 'Step 3 · Read the water seal', badge: 'Tidaling vs bubbling', d: 8,
      caption: '<r>Tidaling</r>, water rising and falling with breaths, is normal. <r>Continuous bubbling</r> means an air leak.',
      art: (A) => `${seal(300, 's1', 'WATER SEAL')}${seal(780, 's2', 'WATER SEAL')}${bubbles(8, 'b4')}
        ${A.arrow(380, 700, 380, 610, { c: '#2E8B57', w: 8, id: 'up' })}${A.arrow(380, 760, 380, 850, { c: '#2E8B57', w: 8, id: 'dn' })}
        ${A.chip(300, 1260, 'tidaling: normal', { fill: '#2E8B57', id: 'c1' })}${A.chip(780, 1260, 'nonstop bubbles: leak', { fill: '#C8102E', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const s = Math.sin(lt * 2.2), lv = 860 - 70 * s * A.seg(u, 0.05, 0.15); q('#s1-w').setAttribute('y', lv); q('#s1-w').setAttribute('height', 1060 - lv);
        A.op(q('#up'), s > 0 ? 1 : 0.2); A.op(q('#dn'), s > 0 ? 0.2 : 1);
        q('#s2-w').setAttribute('y', 1050); q('#s2-w').setAttribute('height', 10);
        const on = A.seg(u, 0.4, 0.5); qa('.b4').forEach((b, i) => { const k = (lt * 0.9 + i / 8) % 1; b.setAttribute('cx', 780 + ((i % 3) - 1) * 30 + 6 * Math.sin(lt * 5 + i)); b.setAttribute('cy', 1060 - 210 * k); A.op(b, on * (1 - k * 0.6)); });
        A.op(q('#c1'), A.seg(u, 0.12, 0.22)); A.op(q('#c2'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 4 · If something goes wrong', badge: 'Keep supplies at bedside', d: 8,
      caption: 'Tube <r>disconnects</r>? Put the end in sterile water. Tube <r>comes out</r>? Sterile dressing <r>taped on 3 sides</r>.',
      art: (A) => `${A.label(290, 480, 'IF IT DISCONNECTS', { size: 26, fill: '#C8102E' })}${A.label(790, 480, 'IF IT COMES OUT', { size: 26, fill: '#C8102E' })}
        <path d="M150,920 L150,1180 Q150,1220 190,1220 L390,1220 Q430,1220 430,1180 L430,920 L380,880 L380,840 L200,840 L200,880Z" fill="#fff" stroke="#0F1B2D" stroke-width="6"/>
        <rect x="156" y="1010" width="268" height="204" fill="#BFD9F2"/>${A.label(290, 1120, 'STERILE', { size: 24 })}${A.label(290, 1155, 'WATER', { size: 24 })}
        <line id="tend" x1="290" y1="540" x2="290" y2="760" stroke="#0F1B2D" stroke-width="18" stroke-linecap="round"/>
        <rect x="560" y="580" width="460" height="560" rx="40" fill="#FBDDE2" stroke="#C8102E" stroke-width="5"/>
        <circle cx="790" cy="860" r="22" fill="#C8102E"/>
        <rect id="drs" x="680" y="750" width="220" height="220" fill="#fff" stroke="#0F1B2D" stroke-width="5" opacity="0"/>
        <rect id="t1" x="650" y="725" width="280" height="40" fill="#F2C230" stroke="#0F1B2D" stroke-width="4" opacity="0"/>
        <rect id="t2" x="655" y="725" width="40" height="250" fill="#F2C230" stroke="#0F1B2D" stroke-width="4" opacity="0"/>
        <rect id="t3" x="885" y="725" width="40" height="250" fill="#F2C230" stroke="#0F1B2D" stroke-width="4" opacity="0"/>
        ${A.arrow(790, 975, 790, 1080, { c: '#2B6CB0', w: 8, id: 'air' })}${A.label(860, 1060, 'air out', { size: 26, ls: 0, fill: '#2B6CB0', anchor: 'start', id: 'airl' })}
        ${A.chip(290, 1290, 'end in sterile water', { fill: '#2B6CB0', id: 'c1', size: 28 })}${A.chip(790, 1290, 'tape 3 sides', { fill: '#B8901A', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const d = A.seg(u, 0.08, 0.35); q('#tend').setAttribute('y2', 760 + 300 * d); A.op(q('#c1'), A.seg(u, 0.3, 0.4));
        A.op(q('#drs'), A.seg(u, 0.45, 0.52)); A.op(q('#t1'), A.seg(u, 0.55, 0.6)); A.op(q('#t2'), A.seg(u, 0.62, 0.67)); A.op(q('#t3'), A.seg(u, 0.69, 0.74));
        const a = A.seg(u, 0.78, 0.86) * (0.6 + 0.4 * Math.sin(lt * 5)); A.op(q('#air'), a); A.op(q('#airl'), A.seg(u, 0.78, 0.86)); A.op(q('#c2'), A.seg(u, 0.72, 0.8));
      } },
    { kicker: 'Nursing · Chest tube rules', d: 13, itemStart: 0.7, itemGap: 1.4, trapAt: 7.5,
      cards: [['Below the chest', 'Keep the unit upright', 'Gravity drains it. Never lift it above the chest.'],
        ['No clamping', 'Unless ordered', 'Clamping can trap air and cause a tension pneumothorax.'],
        ['Tidaling', 'Normal', 'If it stops: a kink, a clot, or the lung has expanded.'],
        ['Continuous bubbling', 'In the water seal', 'Air leak. Check the connections from the chest down.']],
      trap: 'gentle bubbling in the suction chamber is normal. Nonstop bubbling in the water seal is not.' },
    { kind: 'end', d: 4 },
  ],
};
