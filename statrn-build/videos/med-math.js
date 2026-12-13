// Med math: dimensional analysis for tablets, liquids, IV pump rates, and gravity drips
import * as K from './_kit.js';

const N = '#0F1B2D', R = '#C8102E', G = '#2E7D4F';
// fraction: top over bottom, centered at x
const frac = (x, y, top, bot, id, w = 230) => `<g id="${id}"><text x="${x}" y="${y - 22}" text-anchor="middle" font-size="58" font-weight="700" fill="${N}">${top}</text>
  <line x1="${x - w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y}" stroke="${N}" stroke-width="6" stroke-linecap="round"/>
  <text x="${x}" y="${y + 66}" text-anchor="middle" font-size="58" font-weight="700" fill="${N}">${bot}</text></g>`;
// red strike over a unit (cancel)
const cut = (x1, y1, x2, y2, id) => `<line id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${R}" stroke-width="9" stroke-linecap="round" opacity="0"/>`;
const times = (x, y, id) => `<text id="${id}" x="${x}" y="${y + 20}" text-anchor="middle" font-size="62" font-weight="700" fill="#5B6676">×</text>`;
const card = (y, h) => `<rect x="80" y="${y}" width="920" height="${h}" rx="34" fill="#FFFFFF" stroke="${N}" stroke-width="6"/>`;
const order = (y, a, b) => `<text x="540" y="${y}" text-anchor="middle" font-size="44" font-weight="700" fill="${N}">${a}</text>
  <text x="540" y="${y + 58}" text-anchor="middle" font-size="40" fill="#5B6676">${b}</text>`;
const answer = (y, txt, id) => `<g id="${id}" opacity="0"><rect x="250" y="${y - 70}" width="580" height="110" rx="55" fill="${G}"/>
  <text x="540" y="${y + 6}" text-anchor="middle" font-size="58" font-weight="700" fill="#FFFFFF">${txt}</text></g>`;

export default {
  title: 'Med<br>math', titleLines: 2, titleKicker: 'pharm in motion', sub: 'One method for every dose', sub2: 'Set it up so the units cancel',
  endTitle: 'Full pharm notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Tablets', badge: 'Order 500 mg', d: 9,
      caption: 'Start with the order. Flip what you have so <r>mg cancels</r>. You are left with tablets.',
      art: (A) => `${card(430, 920)}${order(520, 'Order: 500 mg by mouth', 'On hand: 250 mg per tablet')}
        ${frac(250, 820, '500 mg', '1', 'f1', 220)}${times(395, 800, 'x1')}${frac(560, 820, '1 tab', '250 mg', 'f2', 260)}
        <text id="eq1" x="745" y="842" text-anchor="middle" font-size="62" font-weight="700" fill="#5B6676">=</text>
        <text id="r1" x="880" y="842" text-anchor="middle" font-size="64" font-weight="700" fill="${G}">2 tab</text>
        ${cut(165, 800, 335, 776, 'k1')}${cut(465, 900, 655, 872, 'k2')}${answer(1180, 'Give 2 tablets', 'a1')}`,
      anim(u, lt, q, qa, A) {
        A.op(q('#f1'), A.seg(u, 0.05, 0.15)); A.op(q('#x1'), A.seg(u, 0.15, 0.22)); A.op(q('#f2'), A.seg(u, 0.2, 0.32));
        A.op(q('#k1'), A.seg(u, 0.4, 0.46)); A.op(q('#k2'), A.seg(u, 0.46, 0.52));
        A.op(q('#eq1'), A.seg(u, 0.55, 0.6)); A.op(q('#r1'), A.seg(u, 0.6, 0.68)); A.op(q('#a1'), A.seg(u, 0.72, 0.82));
      } },
    { kicker: 'Step 2 · Liquids', badge: 'Order 250 mg', d: 9,
      caption: 'Same setup for liquids. Put <r>mL on top</r> because mL is what you draw up.',
      art: (A) => `${card(430, 920)}${order(520, 'Order: 250 mg by mouth', 'On hand: 125 mg per 5 mL')}
        ${frac(250, 820, '250 mg', '1', 'f1', 220)}${times(395, 800, 'x1')}${frac(560, 820, '5 mL', '125 mg', 'f2', 260)}
        <text id="eq1" x="745" y="842" text-anchor="middle" font-size="62" font-weight="700" fill="#5B6676">=</text>
        <text id="r1" x="880" y="842" text-anchor="middle" font-size="64" font-weight="700" fill="${G}">10 mL</text>
        ${cut(165, 800, 335, 776, 'k1')}${cut(465, 900, 655, 872, 'k2')}
        <g id="cup"><rect x="430" y="1000" width="220" height="250" rx="24" fill="#FFFFFF" stroke="${N}" stroke-width="7"/>
        <rect id="liq" x="437" y="1243" width="206" height="0" fill="#F2C230"/>
        ${[0, 1, 2, 3].map((i) => `<line x1="430" y1="${1060 + i * 50}" x2="470" y2="${1060 + i * 50}" stroke="${N}" stroke-width="5"/>`).join('')}</g>
        <text id="ml" x="700" y="1150" font-size="50" font-weight="700" fill="${N}" opacity="0">10 mL</text>`,
      anim(u, lt, q, qa, A) {
        A.op(q('#f1'), A.seg(u, 0.05, 0.15)); A.op(q('#x1'), A.seg(u, 0.15, 0.22)); A.op(q('#f2'), A.seg(u, 0.2, 0.32));
        A.op(q('#k1'), A.seg(u, 0.4, 0.46)); A.op(q('#k2'), A.seg(u, 0.46, 0.52));
        A.op(q('#eq1'), A.seg(u, 0.55, 0.6)); A.op(q('#r1'), A.seg(u, 0.6, 0.68));
        const f = A.ease(A.seg(u, 0.68, 0.88)), h = 160 * f; const l = q('#liq'); l.setAttribute('y', 1243 - h); l.setAttribute('height', h); A.op(q('#ml'), A.seg(u, 0.85, 0.92));
      } },
    { kicker: 'Step 3 · IV pump', badge: '1,000 mL over 8 hr', d: 8,
      caption: 'Pumps run in <r>mL per hour</r>. Divide the volume by the hours.',
      art: (A) => `${K.ivbag(250, 520, 1.0, 'NS')}
        <rect x="500" y="440" width="460" height="460" rx="34" fill="#E8F0FA" stroke="${N}" stroke-width="7"/>
        <rect x="545" y="490" width="370" height="200" rx="18" fill="${N}"/>
        <text id="rate" x="730" y="615" text-anchor="middle" font-size="96" font-weight="700" fill="#6BBF59">0</text>
        ${A.label(730, 668, 'mL/hr', { size: 30, fill: '#6BBF59' })}
        ${[0, 1, 2].map((i) => `<circle cx="${620 + i * 110}" cy="790" r="38" fill="#fff" stroke="${N}" stroke-width="5"/>`).join('')}
        ${frac(330, 1150, '1,000 mL', '8 hr', 'f1', 280)}
        <text id="eq1" x="560" y="1172" text-anchor="middle" font-size="62" font-weight="700" fill="#5B6676">=</text>
        <text id="r1" x="780" y="1172" text-anchor="middle" font-size="64" font-weight="700" fill="${G}">125 mL/hr</text>`,
      anim(u, lt, q, qa, A) {
        K.drips(qa, lt * 0.6); A.op(q('#f1'), A.seg(u, 0.05, 0.2)); A.op(q('#eq1'), A.seg(u, 0.3, 0.36)); A.op(q('#r1'), A.seg(u, 0.36, 0.46));
        q('#rate').textContent = Math.round(125 * A.ease(A.seg(u, 0.45, 0.75)));
      } },
    { kicker: 'Step 4 · Gravity drip', badge: '15 gtt/mL tubing', d: 10,
      caption: 'No pump? Use the tubing’s <r>drop factor</r> and change hours to minutes. Round to a whole drop.',
      art: (A) => `${card(430, 920)}${order(520, '125 mL/hr with 15 gtt/mL tubing', 'Find drops per minute')}
        ${frac(205, 820, '125 mL', '1 hr', 'f1', 200)}${times(330, 800, 'x1')}${frac(455, 820, '15 gtt', '1 mL', 'f2', 190)}${times(580, 800, 'x2')}${frac(710, 820, '1 hr', '60 min', 'f3', 210)}
        ${cut(240, 800, 300, 776, 'k1')}${cut(420, 900, 510, 872, 'k2')}${cut(150, 900, 260, 872, 'k3')}${cut(650, 800, 770, 776, 'k4')}
        <text id="eq1" x="540" y="1035" text-anchor="middle" font-size="56" font-weight="700" fill="#5B6676">= 31.25</text>
        ${answer(1180, '31 gtt/min', 'a1')}
        <g id="drop" opacity="0"><path d="M900 960 C 870 1010 870 1040 900 1050 C 930 1040 930 1010 900 960 Z" fill="#7FB3E0" stroke="${N}" stroke-width="5"/></g>`,
      anim(u, lt, q, qa, A) {
        A.op(q('#f1'), A.seg(u, 0.04, 0.12)); A.op(q('#x1'), A.seg(u, 0.12, 0.16)); A.op(q('#f2'), A.seg(u, 0.16, 0.24));
        A.op(q('#x2'), A.seg(u, 0.24, 0.28)); A.op(q('#f3'), A.seg(u, 0.28, 0.36));
        A.op(q('#k1'), A.seg(u, 0.4, 0.44)); A.op(q('#k2'), A.seg(u, 0.44, 0.48)); A.op(q('#k3'), A.seg(u, 0.48, 0.52)); A.op(q('#k4'), A.seg(u, 0.52, 0.56));
        A.op(q('#eq1'), A.seg(u, 0.6, 0.66)); A.op(q('#a1'), A.seg(u, 0.72, 0.8));
        const d = q('#drop'); const k = (lt * 0.9) % 1; A.op(d, u > 0.75 ? 1 - k * 0.6 : 0); d.setAttribute('transform', `translate(0 ${90 * k})`);
      } },
    { kicker: 'Med math · Every time', d: 15, itemStart: 0.6, itemGap: 1.4, cardsTop: 330, trapAt: 7.4,
      cards: [['Weight', '1 kg = 2.2 lb', 'Change pounds to kg first for weight-based doses.'],
        ['Units', 'Cancel them', 'If the units do not cancel, the setup is wrong.'],
        ['Rounding', 'Drops: whole', 'Round gtt/min to a whole drop. Follow policy for mL.'],
        ['Check', 'Does it fit?', 'A huge number of tablets means recheck before you give it.']],
      trap: 'write 0.5 mg, never .5 mg, and 5 mg, never 5.0 mg. A lost decimal is a tenfold error.' },
    { kind: 'end', d: 4 },
  ],
};
