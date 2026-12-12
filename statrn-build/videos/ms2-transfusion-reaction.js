// Blood transfusion: check, saline only, stay 15 minutes, reaction = stop, new tubing + NS, notify, return the bag
import * as K from './_kit.js';
const N = '#0F1B2D';
const bbag = (x, y, s, id, t1 = 'A+', t2 = 'UNIT 0417') => `<g id="${id}" transform="translate(${x} ${y}) scale(${s})">
  <rect x="-110" y="-170" width="220" height="300" rx="40" fill="#C8102E" stroke="${N}" stroke-width="6"/>
  <rect x="-20" y="-200" width="40" height="34" fill="#E3E7EC" stroke="${N}" stroke-width="5"/>
  <rect x="-80" y="-110" width="160" height="110" rx="10" fill="#fff" stroke="${N}" stroke-width="4"/>
  <text x="0" y="-62" text-anchor="middle" font-size="40" fill="${N}">${t1}</text><text x="0" y="-22" text-anchor="middle" font-size="22" fill="${N}">${t2}</text>
  <path d="M-20,130 L20,130 L10,175 L-10,175Z" fill="#E3E7EC" stroke="${N}" stroke-width="5"/></g>`;
const check = (x, y, id) => `<g id="${id}"><circle cx="${x}" cy="${y}" r="28" fill="#2E8B57"/><path d="M${x - 13},${y} L${x - 3},${y + 11} L${x + 14},${y - 10}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
// dots moving along a polyline
const along = (pts, k) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = k * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i]) { const f = r / L[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } r -= L[i]; } return pts[pts.length - 1]; };
const dots = (cls, n, fill, r = 12) => Array.from({ length: n }, () => `<circle class="${cls}" r="${r}" fill="${fill}" stroke="${N}" stroke-width="3" opacity="0"/>`).join('');
const pl = (pts) => pts.map((p) => p.join(',')).join(' ');
export default {
  title: '<span style="font-size:140px;letter-spacing:-4px">Transfusion<br>reactions</span>', titleLines: 2, titleKicker: 'med-surg in motion',
  sub: 'Safe blood starts at the bedside', sub2: 'Check, hang, watch, and act fast',
  endTitle: 'Full Med-Surg notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Check it', badge: '2 nurses', d: 7,
      caption: '<r>Two nurses</r> check the patient and the blood product together at the bedside. Every detail must match.',
      art: (A) => `${bbag(290, 640, 0.85, 'bb')}
        <g id="wb"><rect x="620" y="590" width="360" height="100" rx="30" fill="#fff" stroke="${N}" stroke-width="6"/><rect x="640" y="612" width="70" height="56" rx="8" fill="#E3E7EC"/>
        <text x="830" y="636" text-anchor="middle" font-size="24" fill="${N}">PATIENT BAND</text><text x="830" y="670" text-anchor="middle" font-size="24" fill="#5B6676">ID 52817 · DOB</text></g>
        ${A.chip(540, 880, '2 nurses at the bedside', { fill: N, id: 'c0', size: 30 })}
        ${['name + ID number', 'ABO and Rh type', 'unit number', 'expiration'].map((t, i) => `<g id="row${i}">${A.label(230, 1010 + i * 85, t, { size: 32, anchor: 'start', ls: 0 })}<line x1="230" y1="${1030 + i * 85}" x2="850" y2="${1030 + i * 85}" stroke="#E3E7EC" stroke-width="3"/></g>${check(820, 998 + i * 85, 'ck' + i)}`).join('')}`,
      anim(u, lt, q, qa, A) {
        A.op(q('#c0'), A.seg(u, 0.05, 0.15));
        for (let i = 0; i < 4; i++) { A.op(q('#row' + i), 0.3 + 0.7 * A.seg(u, 0.2 + i * 0.15, 0.26 + i * 0.15)); const k = A.seg(u, 0.26 + i * 0.15, 0.32 + i * 0.15); A.op(q('#ck' + i), k); q('#ck' + i).setAttribute('transform', `translate(${820 * (1 - k)} ${(998 + i * 85) * (1 - k)}) scale(${Math.max(k, 0.01)})`); }
        const g = 0.5 + 0.5 * Math.sin(lt * 4); q('#wb rect').setAttribute('stroke', u > 0.2 && u < 0.85 ? (g > 0.5 ? '#2E8B57' : N) : N);
      } },
    { kicker: 'Step 2 · Hang it', badge: 'Saline only', d: 7,
      caption: 'Prime the Y-tubing with <r>0.9% sodium chloride</r> only. No other IV fluids or meds in the blood line.',
      art: (A) => `${bbag(300, 640, 0.75, 'bb2')}${K.ivbag(780, 640, 0.75, '0.9% NaCl', 'ns')}
        <polyline points="300,771 300,880 540,1040" fill="none" stroke="#C8102E" stroke-width="8"/><polyline points="780,771 780,880 540,1040" fill="none" stroke="${N}" stroke-width="8"/>
        <line x1="540" y1="1040" x2="540" y2="1170" stroke="${N}" stroke-width="8"/>
        <rect x="360" y="1170" width="360" height="80" rx="40" fill="#FBDDE2" stroke="${N}" stroke-width="6"/>${A.label(540, 1220, 'IV SITE', { size: 22 })}
        ${dots('sd', 6, '#BFE3F7')}${dots('rd', 6, '#C8102E')}
        ${A.chip(540, 1310, 'no D5W, no LR, no meds', { fill: '#C8102E', id: 'c1', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        K.drips(qa, lt);
        const sp = [[780, 771], [780, 880], [540, 1040], [540, 1170]], bp = [[300, 771], [300, 880], [540, 1040], [540, 1170]];
        const on1 = A.seg(u, 0.05, 0.1) * (1 - A.seg(u, 0.45, 0.5)), on2 = A.seg(u, 0.45, 0.5);
        qa('.sd').forEach((d, i) => { const [x, y] = along(sp, ((lt * 0.35) + i / 6) % 1); d.setAttribute('cx', x); d.setAttribute('cy', y); A.op(d, on1); });
        qa('.rd').forEach((d, i) => { const [x, y] = along(bp, ((lt * 0.35) + i / 6) % 1); d.setAttribute('cx', x); d.setAttribute('cy', y); A.op(d, on2); });
        A.op(q('#c1'), A.seg(u, 0.6, 0.7));
      } },
    { kicker: 'Step 3 · Stay and watch', badge: 'First 15 minutes', d: 8,
      caption: '<r>Stay with the patient</r> for the first 15 minutes. Watch for fever, chills, back pain, hives, dyspnea, or low BP.',
      art: (A) => `<circle cx="540" cy="630" r="150" fill="#fff" stroke="#E3E7EC" stroke-width="26"/>
        <circle id="arc" cx="540" cy="630" r="150" fill="none" stroke="#C8102E" stroke-width="26" stroke-dasharray="0 943" transform="rotate(-90 540 630)"/>
        <text id="mn" x="540" y="650" text-anchor="middle" font-size="64" fill="${N}">0 min</text>
        ${[['fever', 300, 900, '#C8102E'], ['chills', 780, 900, '#2B6CB0'], ['back pain', 300, 1010, '#7A4FB5'], ['hives', 780, 1010, '#C8102E'], ['dyspnea', 300, 1120, N], ['low BP', 780, 1120, '#C8102E']]
          .map(([t, x, y, f], i) => A.chip(x, y, t, { fill: f, id: 's' + i, size: 32 })).join('')}
        ${A.chip(540, 1250, 'any sign = stop the blood', { fill: '#5B6676', id: 'c1', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.02, 0.45); q('#arc').setAttribute('stroke-dasharray', `${943 * k} 943`); q('#mn').textContent = `${Math.round(15 * k)} min`;
        for (let i = 0; i < 6; i++) A.op(q('#s' + i), A.seg(u, 0.35 + i * 0.07, 0.41 + i * 0.07)); A.op(q('#c1'), A.seg(u, 0.82, 0.9));
      } },
    { kicker: 'Step 4 · Act first', badge: 'Stop the blood', d: 8.5,
      caption: '<r>Stop the transfusion</r>. Keep the IV open with new tubing and normal saline. Notify the provider and blood bank.',
      art: (A) => `<g id="old">${bbag(300, 610, 0.62, 'bb3')}<polyline id="otube" points="300,718 300,800 540,900" fill="none" stroke="#C8102E" stroke-width="8"/></g>
        ${K.ivbag(780, 610, 0.62, '0.9% NaCl', 'ns2')}
        <polyline id="ntube" points="780,718 780,800 540,900" fill="none" stroke="#2E8B57" stroke-width="10" opacity="0"/>
        <line x1="540" y1="900" x2="540" y2="960" stroke="${N}" stroke-width="8"/><rect x="420" y="960" width="240" height="56" rx="28" fill="#FBDDE2" stroke="${N}" stroke-width="5"/>
        ${K.noSign(300, 600, 80, 'st')}${A.chip(780, 900, 'new tubing', { fill: '#2E8B57', id: 'nt', size: 26 })}
        ${dots('nd', 5, '#BFE3F7', 10)}
        ${A.chip(540, 1090, '1 · stop the transfusion', { fill: '#C8102E', id: 'a1', size: 28 })}
        ${A.chip(540, 1160, '2 · new tubing + normal saline', { fill: '#2E8B57', id: 'a2', size: 28 })}
        ${A.chip(540, 1230, '3 · notify provider + blood bank', { fill: N, id: 'a3', size: 28 })}
        ${A.chip(540, 1300, '4 · return the bag + tubing', { fill: '#5B6676', id: 'a4', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        K.drips(qa, lt);
        const s = A.seg(u, 0.05, 0.15), off = A.seg(u, 0.25, 0.4); A.op(q('#st'), s); q('#st').setAttribute('transform', `translate(${300 - 40 * off} ${600 - 30 * off}) scale(${0.6 + 0.4 * s}) translate(-300 -600)`);
        q('#otube').setAttribute('stroke', s > 0.5 ? '#8A93A3' : '#C8102E');
        q('#old').setAttribute('transform', `translate(${-40 * off} ${-30 * off})`); A.op(q('#old'), 1 - 0.55 * off);
        const n = A.seg(u, 0.3, 0.42); A.op(q('#ntube'), n); A.op(q('#nt'), n);
        const p = [[780, 718], [780, 800], [540, 900], [540, 960]];
        qa('.nd').forEach((d, i) => { const [x, y] = along(p, ((lt * 0.4) + i / 5) % 1); d.setAttribute('cx', x); d.setAttribute('cy', y); A.op(d, A.seg(u, 0.4, 0.45)); });
        ['#a1', '#a2', '#a3', '#a4'].forEach((id, i) => A.op(q(id), A.seg(u, 0.1 + i * 0.17, 0.17 + i * 0.17)));
      } },
    { kicker: 'Nursing · Priority actions', d: 13.5, itemStart: 0.7, itemGap: 1.5, trapAt: 7.6,
      cards: [['Stop', 'First action', 'Stop the transfusion the moment you suspect a reaction.'],
        ['New tubing + NS', 'Keep the vein open', 'Disconnect the blood tubing. Run 0.9% saline through new tubing.'],
        ['Notify', 'Provider + blood bank', 'Stay with the patient. Check vital signs often.'],
        ['Return', 'Bag + tubing', 'Send them to the blood bank for testing, per policy.']],
      trap: 'don’t flush the old blood tubing to keep the vein open. That pushes more blood in. Use new tubing.' },
    { kind: 'end', d: 4 },
  ],
};
