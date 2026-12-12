// How your organs work: the skin, your largest organ
const dots = (n, cls, r, fill, stroke = 'none') => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3" opacity="0"/>`).join('');
const along = (q, id, f) => { const p = q(id); return p.getPointAtLength(p.getTotalLength() * Math.max(0, Math.min(1, f))); };
const EPI = '#F3D2B5', DER = '#FBDDE2', HYP = '#FFF1C9';
const drop = 'M0,-18 C9,-6 13,3 13,8 C13,16 7,21 0,21 C-7,21 -13,16 -13,8 C-13,3 -9,-6 0,-18Z';
// mini skin panel for the temperature scene
const panel = (x0, w, id, hot) => `<g>
  <rect x="${x0}" y="760" width="${w}" height="40" fill="${EPI}"/><rect id="${id}d" x="${x0}" y="800" width="${w}" height="200" fill="${hot ? '#F8C9D1' : '#F6E7EA'}"/>
  <line id="${id}v" x1="${x0 + 20}" y1="900" x2="${x0 + w - 20}" y2="900" stroke="#C8102E" stroke-width="20" stroke-linecap="round"/>
  ${hot ? [0.3, 0.7].map((f) => `<path d="M${x0 + w * f},800 L${x0 + w * f},850 q-12,10 0,20 q12,10 0,20" fill="none" stroke="#2B6CB0" stroke-width="5"/><circle cx="${x0 + w * f}" cy="895" r="16" fill="none" stroke="#2B6CB0" stroke-width="5"/>`).join('') : ''}
  <rect x="${x0}" y="760" width="${w}" height="240" fill="none" stroke="#0F1B2D" stroke-width="5"/></g>`;
const SENS = [[250, 'touch'], [540, 'pain'], [830, 'temperature']];

export default {
  title: 'The<br>skin', titleLines: 2, titleKicker: 'a&p in motion', sub: 'Your largest organ', sub2: 'Protect, cool, make vitamin D, sense',
  endTitle: 'Full A&P notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Job 1 · Protect', badge: 'Three layers', d: 8,
      caption: 'The <r>epidermis</r> is a barrier of keratin and melanin. The <r>dermis</r> holds vessels, nerves, and glands. The <r>hypodermis</r> is fat that insulates.',
      art: (A) => `<g id="L1a"><rect x="100" y="520" width="600" height="80" fill="${EPI}"/>
          ${Array.from({ length: 10 }, (_, i) => `<rect x="${108 + i * 59}" y="526" width="50" height="16" rx="6" fill="#E9BE99"/>`).join('')}
          ${Array.from({ length: 14 }, (_, i) => `<circle cx="${120 + i * 42}" cy="588" r="7" fill="#7A4A2A"/>`).join('')}</g>
        <g id="L1b"><rect x="100" y="600" width="600" height="340" fill="${DER}"/>
          <path d="M100,900 L370,900 C410,900 430,690 465,690" fill="none" stroke="#C8102E" stroke-width="14"/><path d="M465,690 C500,690 515,900 545,900 L700,900" fill="none" stroke="#3B5BA9" stroke-width="14"/>
          <path id="vl1" d="M100,900 L370,900 C410,900 430,690 465,690 C500,690 515,900 545,900 L700,900" fill="none" stroke="none"/>
          <path d="M240,940 L240,640" stroke="#7A4A2A" stroke-width="30" stroke-linecap="round" opacity=".35"/><line id="hair1" x1="240" y1="860" x2="240" y2="440" stroke="#3A2A20" stroke-width="8" stroke-linecap="round"/>
          <ellipse cx="282" cy="730" rx="26" ry="20" fill="#F2C230" stroke="#B8901A" stroke-width="4"/>
          <path d="M600,600 L600,770" stroke="#2B6CB0" stroke-width="5"/><circle cx="600" cy="800" r="30" fill="none" stroke="#2B6CB0" stroke-width="6"/><circle cx="600" cy="800" r="16" fill="none" stroke="#2B6CB0" stroke-width="5"/>
          <path d="M672,940 C662,800 682,720 670,650" fill="none" stroke="#E0B800" stroke-width="6"/><ellipse cx="670" cy="642" rx="12" ry="18" fill="#F2C230" stroke="#B8901A" stroke-width="3"/>
          ${A.label(316, 737, 'oil gland', { size: 20, anchor: 'start', ls: 0 })}${A.label(605, 862, 'sweat gland', { size: 20, ls: 0 })}${A.label(256, 460, 'hair', { size: 22, anchor: 'start', ls: 0 })}</g>
        <g id="L1c"><rect x="100" y="940" width="600" height="280" fill="${HYP}"/>
          ${Array.from({ length: 18 }, (_, i) => [140 + (i % 6) * 104 + (Math.floor(i / 6) % 2) * 50, 990 + Math.floor(i / 6) * 85]).filter(([x]) => x < 670).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="38" fill="#FBE49A" stroke="#D9B24A" stroke-width="4"/>`).join('')}</g>
        <rect x="100" y="520" width="600" height="700" fill="none" stroke="#0F1B2D" stroke-width="6"/>
        ${dots(6, 'bd1', 9, '#8E0E1E')}
        <g id="c1"><line x1="700" y1="560" x2="770" y2="560" stroke="#0F1B2D" stroke-width="4"/>${A.chip(870, 560, 'epidermis', { fill: '#B5773F', size: 28 })}</g>
        <g id="c2"><line x1="700" y1="770" x2="790" y2="770" stroke="#0F1B2D" stroke-width="4"/>${A.chip(870, 770, 'dermis', { fill: '#C8102E', size: 28 })}</g>
        <g id="c3"><line x1="700" y1="1080" x2="750" y2="1080" stroke="#0F1B2D" stroke-width="4"/>${A.chip(870, 1080, 'hypodermis', { fill: '#B8901A', size: 28 })}</g>`,
      anim(u, lt, q, qa, A) {
        A.op(q('#L1a'), 0.25 + 0.75 * A.seg(u, 0.05, 0.15)); A.op(q('#L1b'), 0.25 + 0.75 * A.seg(u, 0.3, 0.4)); A.op(q('#L1c'), 0.25 + 0.75 * A.seg(u, 0.55, 0.65));
        A.op(q('#c1'), A.seg(u, 0.05, 0.15)); A.op(q('#c2'), A.seg(u, 0.3, 0.4)); A.op(q('#c3'), A.seg(u, 0.55, 0.65));
        const on = A.seg(u, 0.35, 0.45);
        qa('.bd1').forEach((d, i) => { const P = along(q, '#vl1', (lt * 0.3 + i / 6) % 1); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, on); });
      } },
    { kicker: 'Job 2 · Temperature', badge: 'Sweat + vessels', d: 8,
      caption: 'Too hot: vessels in the dermis <r>dilate</r> and you <r>sweat</r>, so heat escapes. Too cold: vessels <r>constrict</r> to hold heat in.',
      art: (A) => `${panel(80, 440, 'h2', true)}${panel(560, 440, 'k2', false)}
        ${Array.from({ length: 4 }, () => `<path class="sw2" d="${drop}" fill="#5AA9E6" stroke="#2B6CB0" stroke-width="3" opacity="0"/>`).join('')}
        ${Array.from({ length: 3 }, (_, i) => `<path class="ht2" d="M${170 + i * 130},740 q-20,-25 0,-50 q20,-25 0,-50" fill="none" stroke="#E07A1F" stroke-width="8" stroke-linecap="round" opacity="0"/>`).join('')}
        ${dots(6, 'hb2', 9, '#8E0E1E')}${dots(3, 'kb2', 6, '#8E0E1E')}
        ${A.chip(300, 480, 'too hot', { fill: '#C8102E', id: 'c1', size: 30 })}${A.chip(780, 480, 'too cold', { fill: '#2B6CB0', id: 'c2', size: 30 })}
        ${A.chip(300, 1080, 'dilate + sweat', { fill: '#0F1B2D', id: 'c3', size: 28 })}${A.chip(780, 1080, 'constrict', { fill: '#0F1B2D', id: 'c4', size: 28 })}
        ${A.label(300, 1190, 'HEAT ESCAPES', { size: 24, fill: '#C8102E', id: 'c5' })}${A.label(780, 1190, 'HEAT STAYS IN', { size: 24, fill: '#2B6CB0', id: 'c6' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.12, 0.45); q('#h2v').setAttribute('stroke-width', 20 + 18 * k); q('#k2v').setAttribute('stroke-width', 20 - 13 * k);
        q('#k2v').setAttribute('stroke', k > 0.5 ? '#D46A7A' : '#C8102E');
        qa('.hb2').forEach((d, i) => { const t = (lt * 0.45 + i / 6) % 1; d.setAttribute('cx', A.lerp(105, 495, t)); d.setAttribute('cy', 900 + ((i % 3) - 1) * 9 * k); A.op(d, 1); });
        qa('.kb2').forEach((d, i) => { const t = (lt * 0.2 + i / 3) % 1; d.setAttribute('cx', A.lerp(585, 975, t)); d.setAttribute('cy', 900); A.op(d, 1); });
        const sw = A.seg(u, 0.35, 0.45);
        qa('.sw2').forEach((d, i) => { const t = (lt * 0.5 + i / 4) % 1, x = 80 + 440 * (i % 2 ? 0.7 : 0.3); d.setAttribute('transform', `translate(${x} ${A.lerp(790, 640, t)})`); A.op(d, sw * (1 - t)); });
        qa('.ht2').forEach((h, i) => { const t = (lt * 0.6 + i / 3) % 1; h.setAttribute('transform', `translate(0 ${-60 * t})`); A.op(h, A.seg(u, 0.45, 0.55) * Math.sin(Math.PI * t)); });
        A.op(q('#c1'), A.seg(u, 0.03, 0.12)); A.op(q('#c2'), A.seg(u, 0.08, 0.16)); A.op(q('#c3'), A.seg(u, 0.3, 0.4)); A.op(q('#c4'), A.seg(u, 0.38, 0.48));
        A.op(q('#c5'), A.seg(u, 0.55, 0.65)); A.op(q('#c6'), A.seg(u, 0.62, 0.72));
      } },
    { kicker: 'Job 3 · Vitamin D', badge: 'Sunlight', d: 8,
      caption: 'Sunlight (UVB) on your skin starts making <r>vitamin D</r>. The liver and kidneys then activate it, so your gut can absorb <r>calcium</r>.',
      art: (A) => `<g id="sun3"><circle cx="190" cy="520" r="64" fill="#F2C230" stroke="#B8901A" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${190 + 82 * Math.cos(a)}" y1="${520 + 82 * Math.sin(a)}" x2="${190 + 108 * Math.cos(a)}" y2="${520 + 108 * Math.sin(a)}" stroke="#E0A800" stroke-width="8" stroke-linecap="round"/>`; }).join('')}</g>
        ${[300, 400, 500].map((x, i) => `<line class="ray3" x1="${240 + i * 20}" y1="${590 + i * 10}" x2="${x}" y2="760" stroke="#E0A800" stroke-width="6" stroke-dasharray="14 10"/>`).join('')}
        <rect x="100" y="760" width="880" height="40" fill="${EPI}"/><rect x="100" y="800" width="880" height="70" fill="${DER}"/><rect x="100" y="760" width="880" height="110" fill="none" stroke="#0F1B2D" stroke-width="5"/>
        ${A.label(960, 845, 'SKIN', { size: 22, anchor: 'end' })}
        <path id="vd3" d="M400,830 C420,950 480,1060 560,1100 C680,1170 780,1170 870,1110" fill="none" stroke="#B8901A" stroke-width="5" stroke-dasharray="10 10"/>
        ${A.liver(560, 1110, 0.4, 'L3')}${A.kidney(870, 1110, 0.45, 'K3')}
        ${A.label(560, 1215, 'LIVER', { size: 22 })}${A.label(870, 1225, 'KIDNEY', { size: 22 })}
        ${Array.from({ length: 4 }, () => `<g class="vd"><circle r="24" fill="#F2C230" stroke="#B8901A" stroke-width="4"/><text y="9" text-anchor="middle" font-size="26" fill="#0F1B2D">D</text></g>`).join('')}
        ${A.chip(470, 520, 'UVB light', { fill: '#E07A1F', id: 'c1', size: 28 })}
        ${A.chip(740, 700, 'vitamin D made in skin', { fill: '#B8901A', id: 'c2', size: 28 })}
        ${A.chip(300, 1300, 'activated', { fill: '#0F1B2D', id: 'c3', size: 28 })}
        ${A.chip(740, 1300, 'calcium absorbed', { fill: '#2E8B57', id: 'c4', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        q('#sun3').setAttribute('transform', `rotate(${lt * 12} 190 520)`);
        qa('.ray3').forEach((r) => { r.setAttribute('stroke-dashoffset', -lt * 60); A.op(r, A.seg(u, 0.05, 0.15)); });
        const on = A.seg(u, 0.25, 0.32);
        qa('.vd').forEach((g, i) => { const k = (lt * 0.3 + i / 4) % 1, P = along(q, '#vd3', k); g.setAttribute('transform', `translate(${P.x} ${P.y})`); A.op(g, on * (k > 0.93 ? 0 : 1)); });
        A.op(q('#c1'), A.seg(u, 0.08, 0.18)); A.op(q('#c2'), A.seg(u, 0.25, 0.35)); A.op(q('#c3'), A.seg(u, 0.5, 0.6)); A.op(q('#c4'), A.seg(u, 0.68, 0.78));
      } },
    { kicker: 'Job 4 · Sense', badge: 'Nerve endings', d: 7,
      caption: 'Nerve endings in your skin sense <r>touch</r>, <r>pain</r>, and <r>temperature</r>, and send signals to your brain.',
      art: (A) => `${A.brain(540, 560, 0.75, 'br4')}<circle id="gl4" cx="540" cy="550" r="170" fill="#C8102E" opacity="0"/>
        <rect x="100" y="1020" width="880" height="40" fill="${EPI}"/><rect x="100" y="1060" width="880" height="150" fill="${DER}"/><rect x="100" y="1020" width="880" height="190" fill="none" stroke="#0F1B2D" stroke-width="5"/>
        ${SENS.map(([x], i) => `<path id="ns${i}" d="M${x},1090 L${x},1160 L960,1160 L960,800 C960,730 700,720 600,715" fill="none" stroke="#E0B800" stroke-width="6"/>`).join('')}
        ${SENS.map(([x]) => `<circle cx="${x}" cy="1090" r="14" fill="#F2C230" stroke="#B8901A" stroke-width="4"/>`).join('')}
        <g id="fing"><rect x="220" y="870" width="60" height="140" rx="30" fill="${EPI}" stroke="#0F1B2D" stroke-width="5"/><path d="M232,890 Q250,880 268,890" fill="none" stroke="#B5773F" stroke-width="4"/></g>
        <g id="pin"><line x1="540" y1="900" x2="540" y2="1012" stroke="#5B6676" stroke-width="6"/><circle cx="540" cy="895" r="18" fill="#C8102E" stroke="#0F1B2D" stroke-width="4"/></g>
        <g id="thermo"><rect x="818" y="880" width="24" height="90" rx="12" fill="#fff" stroke="#0F1B2D" stroke-width="4"/><rect id="th4" x="824" y="940" width="12" height="30" fill="#C8102E"/><circle cx="830" cy="985" r="20" fill="#C8102E" stroke="#0F1B2D" stroke-width="4"/></g>
        ${SENS.map(([x, t], i) => A.chip(x, 830, t, { fill: '#0F1B2D', id: `c${i}`, size: 28 })).join('')}
        ${Array.from({ length: 9 }, (_, i) => `<circle class="sg4" data-i="${Math.floor(i / 3)}" r="11" fill="#FF6B7D" stroke="#C8102E" stroke-width="3" opacity="0"/>`).join('')}`,
      anim(u, lt, q, qa, A) {
        const st = [0.08, 0.33, 0.58], act = st.map((s) => A.seg(u, s, s + 0.06));
        q('#fing').setAttribute('transform', `translate(0 ${-30 + 30 * act[0]})`); q('#pin').setAttribute('transform', `translate(0 ${-30 + 30 * act[1]})`);
        q('#th4').setAttribute('y', 940 - 40 * act[2]); q('#th4').setAttribute('height', 30 + 40 * act[2]);
        qa('.sg4').forEach((d, j) => { const i = +d.dataset.i, k = (lt * 0.6 + (j % 3) / 3) % 1, P = along(q, `#ns${i}`, k); d.setAttribute('cx', P.x); d.setAttribute('cy', P.y); A.op(d, act[i] * (k > 0.95 ? 0 : 1)); });
        A.op(q('#gl4'), 0.15 * A.seg(u, 0.2, 0.3) * (0.7 + 0.3 * Math.sin(lt * 6)));
        act.forEach((a, i) => A.op(q(`#c${i}`), a));
      } },
    { kicker: 'Nursing · Skin checks', d: 14, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Pressure injury risk', 'Braden scale', 'Lower score = higher risk. Reposition at least every 2 hours.'],
        ['Skin turgor', 'Hydration check', 'Skin that stays tented after a gentle pinch can mean dehydration. Less reliable in older adults.'],
        ['Color changes', 'Cyanosis, pallor, jaundice', 'In darker skin, check the mucous membranes, nail beds, and sclera.'],
        ['Temperature and moisture', 'Use the back of your hand', 'Cool, clammy skin can mean shock. Hot, dry skin can mean fever.']],
      trap: 'a stage 1 pressure injury is intact skin with non-blanchable redness. Once the skin is open, it is no longer stage 1.' },
    { kind: 'end', d: 4 },
  ],
};
