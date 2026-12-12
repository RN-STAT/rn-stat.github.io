// Potassium and calcium: low vs high, what each does to nerves, muscles, and the heart
import * as K from './_kit.js';
const val = (x, y, w, id, text, fill = '#0F1B2D', fs = 42) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="88" rx="44" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 15}" text-anchor="middle" font-size="${fs}" fill="#fff">${text}</text></g>`;
// ECG with adjustable T height (flat to peaked) and a U wave after the T
const ecgx = (lt, x0, y0, w, { t = 30, uw = 0, peak = 0 } = {}) => {
  const pts = []; const n = 160;
  for (let i = 0; i <= n; i++) {
    const x = x0 + (i / n) * w, p = ((i / n) * 3 + lt) % 1; let y = 0;
    if (p > 0.1 && p < 0.16) y = -18 * Math.sin((p - 0.1) / 0.06 * Math.PI);
    else if (p > 0.22 && p < 0.24) y = 14; else if (p >= 0.24 && p < 0.27) y = -120; else if (p >= 0.27 && p < 0.3) y = 30;
    else if (p > 0.42 && p < 0.58) { const s = Math.sin((p - 0.42) / 0.16 * Math.PI); y = -(t + peak) * (peak ? s * s * s : s); }
    else if (p > 0.62 && p < 0.72) y = -uw * Math.sin((p - 0.62) / 0.1 * Math.PI);
    pts.push(`${x.toFixed(1)},${(y0 + y).toFixed(1)}`);
  }
  return pts.join(' ');
};
const arm = (x, y, id) => `<g id="${id}"><rect x="${x - 60}" y="${y - 260}" width="120" height="330" rx="55" fill="#F4D7C4" stroke="#0F1B2D" stroke-width="6"/>
  <rect id="${id}-cuff" x="${x - 78}" y="${y - 230}" width="156" height="110" rx="16" fill="#2B6CB0" stroke="#0F1B2D" stroke-width="6"/>
  <g id="${id}-hand">${[-36, -12, 12, 36].map((dx) => `<rect x="${x + dx - 11}" y="${y + 170}" width="22" height="80" rx="11" fill="#F4D7C4" stroke="#0F1B2D" stroke-width="5"/>`).join('')}<path d="M${x - 60},${y + 50} C${x - 70},${y + 140} ${x - 40},${y + 200} ${x},${y + 200} C${x + 40},${y + 200} ${x + 70},${y + 140} ${x + 60},${y + 50}Z" fill="#F4D7C4" stroke="#0F1B2D" stroke-width="6"/></g></g>`;
const face = (x, y, id) => `<g id="${id}"><circle cx="${x}" cy="${y}" r="150" fill="#F4D7C4" stroke="#0F1B2D" stroke-width="6"/><circle cx="${x - 50}" cy="${y - 30}" r="14" fill="#0F1B2D"/><circle cx="${x + 50}" cy="${y - 30}" r="14" fill="#0F1B2D"/>
  <path id="${id}-m" d="M${x - 50},${y + 60} Q${x},${y + 85} ${x + 50},${y + 60}" stroke="#0F1B2D" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
export default {
  title: 'Potassium<br>+ calcium', titleLines: 2, titleKicker: 'patho in motion', sub: 'Low K⁺ = flat. High K⁺ = peaked.', sub2: 'Low Ca²⁺ = twitchy. High Ca²⁺ = slow.',
  endTitle: 'Full patho notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · Low K⁺', badge: 'Under 3.5 mEq/L', d: 7,
      caption: 'Low K⁺ makes muscles <r>weak</r>. Look for flat T waves and U waves. It raises the risk of digoxin toxicity.',
      art: (A) => `${K.monitor(110, 420, 860, 460)}<polyline id="ecg" fill="none" stroke="#6BBF59" stroke-width="7" stroke-linejoin="round"/>
        ${A.chip(330, 960, 'flat T', { fill: '#C8102E', id: 'c1' })}${A.chip(750, 960, 'U wave', { fill: '#C8102E', id: 'c2' })}
        ${val(540, 1110, 380, 'kv', 'K⁺ 4.0')}${A.chip(540, 1260, 'weak muscles', { fill: '#0F1B2D', id: 'c3' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.1, 0.55); q('#ecg').setAttribute('points', ecgx(lt * 0.8, 150, 700, 780, { t: 34 - 26 * k, uw: 22 * k }));
        const v = A.lerp(4.0, 2.8, k); q('#kv-t').textContent = 'K⁺ ' + v.toFixed(1); q('#kv rect').setAttribute('fill', v < 3.5 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c1'), A.seg(u, 0.5, 0.58)); A.op(q('#c2'), A.seg(u, 0.56, 0.64)); A.op(q('#c3'), A.seg(u, 0.62, 0.7));
      } },
    { kicker: 'Step 2 · High K⁺', badge: 'Over 5.0 mEq/L', d: 8,
      caption: 'High K⁺ gives <r>peaked T waves</r> and deadly dysrhythmias. Calcium gluconate protects the heart. Insulin + dextrose shifts K⁺ into cells.',
      art: (A) => `${K.monitor(110, 420, 860, 400)}<polyline id="ecg" fill="none" stroke="#6BBF59" stroke-width="7" stroke-linejoin="round"/>
        ${val(250, 900, 300, 'kv', 'K⁺ 4.6')}
        <g id="shield"><path d="M250,1010 l110,40 v90 c0,80 -60,130 -110,150 c-50,-20 -110,-70 -110,-150 v-90z" fill="#2B6CB0" stroke="#0F1B2D" stroke-width="6"/>
        <path d="M250,1110 C230,1090 200,1095 200,1125 C200,1155 250,1185 250,1185 C250,1185 300,1155 300,1125 C300,1095 270,1090 250,1110Z" fill="#fff"/></g>
        ${A.label(250, 1340, 'CALCIUM GLUCONATE', { size: 24, fill: '#2B6CB0' })}
        <circle cx="740" cy="1100" r="150" fill="#FFF1C9" stroke="#0F1B2D" stroke-width="7"/>${A.label(740, 1110, 'CELL', { size: 26 })}
        ${Array.from({ length: 8 }, () => `<g class="kk"><circle r="24" fill="#7A4FB5"/><text y="8" text-anchor="middle" font-size="22" fill="#fff">K⁺</text></g>`).join('')}
        ${A.label(740, 1340, 'INSULIN + DEXTROSE', { size: 24, fill: '#2E8B57' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.35); q('#ecg').setAttribute('points', K.ecg(lt * 0.8, 150, 690, 780, { peaked: 130 * k }));
        const v = A.lerp(4.6, 6.8, k); q('#kv-t').textContent = 'K⁺ ' + v.toFixed(1); q('#kv rect').setAttribute('fill', v > 5 ? '#C8102E' : '#0F1B2D');
        const sh = A.seg(u, 0.38, 0.48); A.op(q('#shield'), sh); q('#shield').setAttribute('transform', `translate(250 1130) scale(${0.7 + 0.3 * sh}) translate(-250 -1130)`);
        const m = A.seg(u, 0.5, 0.75);
        qa('.kk').forEach((g, i) => { const a = i / 8 * Math.PI * 2 + lt * 0.3, r = A.lerp(200, 70 + (i % 2) * 30, m); g.setAttribute('transform', `translate(${740 + Math.cos(a) * r} ${1100 + Math.sin(a) * r * 0.9})`); });
      } },
    { kicker: 'Step 3 · Low calcium', badge: 'Under 9.0 mg/dL', d: 7,
      caption: 'Low calcium makes nerves <r>twitchy</r>: Trousseau and Chvostek signs, tetany, seizures. Watch closely after a thyroidectomy.',
      art: (A) => `${face(300, 660, 'fc')}<g id="tap"><path d="M470,640 l-40,10 l20,-30z" fill="#F2C230"/><line x1="470" y1="640" x2="560" y2="600" stroke="#5B6676" stroke-width="12" stroke-linecap="round"/></g>
        ${A.label(300, 880, 'CHVOSTEK', { size: 28, fill: '#C8102E' })}${A.label(300, 920, 'tap the cheek, face twitches', { size: 22, ls: 1 })}
        ${arm(780, 700, 'am')}${A.label(780, 990, 'TROUSSEAU', { size: 28, fill: '#C8102E' })}${A.label(780, 1030, 'BP cuff, hand spasms', { size: 22, ls: 1 })}
        ${val(300, 1180, 340, 'ca', 'Ca²⁺ 9.4')}${A.chip(770, 1180, 'after thyroidectomy', { fill: '#7A4FB5', id: 'c1', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const tap = A.seg(u, 0.15, 0.25); A.op(q('#tap'), tap); const tw = tap * Math.sin(lt * 30) * 8; q('#fc-m').setAttribute('transform', `rotate(${tw} 300 730)`);
        const cuff = A.seg(u, 0.3, 0.45); q('#am-cuff').setAttribute('transform', `translate(780 585) scale(${1 + 0.12 * cuff}) translate(-780 -585)`);
        const sp = A.seg(u, 0.45, 0.6); q('#am-hand').setAttribute('transform', `rotate(${-35 * sp} 780 750)`);
        const v = A.lerp(9.4, 7.6, A.seg(u, 0.05, 0.4)); q('#ca-t').textContent = 'Ca²⁺ ' + v.toFixed(1); q('#ca rect').setAttribute('fill', v < 9 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c1'), A.seg(u, 0.6, 0.68));
      } },
    { kicker: 'Step 4 · High calcium', badge: 'Over 10.5 mg/dL', d: 6,
      caption: 'High calcium <r>slows everything down</r>: weakness, constipation, kidney stones, confusion.',
      art: (A) => `${A.kidney(300, 720, 0.95, 'kd')}<g id="st">${[[300, 690, 26], [270, 760, 18], [325, 780, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E3E7EC" stroke="#0F1B2D" stroke-width="5"/>`).join('')}</g>
        ${A.label(300, 920, 'KIDNEY STONES', { size: 26 })}
        ${A.chip(760, 520, 'weakness', { fill: '#0F1B2D', id: 'c1' })}${A.chip(760, 640, 'constipation', { fill: '#0F1B2D', id: 'c2' })}${A.chip(760, 760, 'confusion', { fill: '#0F1B2D', id: 'c3' })}${A.chip(760, 880, 'weak reflexes', { fill: '#0F1B2D', id: 'c4' })}
        ${val(540, 1120, 400, 'ca', 'Ca²⁺ 9.8')}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.05, 0.5); const v = A.lerp(9.8, 12.4, k); q('#ca-t').textContent = 'Ca²⁺ ' + v.toFixed(1); q('#ca rect').setAttribute('fill', v > 10.5 ? '#C8102E' : '#0F1B2D');
        const s = A.seg(u, 0.2, 0.45); q('#st').setAttribute('transform', `translate(300 730) scale(${s}) translate(-300 -730)`);
        ['#c1', '#c2', '#c3', '#c4'].forEach((id, i) => A.op(q(id), A.seg(u, 0.25 + i * 0.08, 0.32 + i * 0.08)));
      } },
    { kicker: 'Nursing · Give it safely', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['IV K⁺: never IV push', 'Max 10 mEq/h on a regular floor without a monitor', 'Check urine output before giving K⁺', 'Cardiac monitor for big shifts', 'After thyroidectomy: watch for tingling and tetany'],
      art: (A) => `${K.ivbag(540, 1130, 0.7, 'KCl', 'bag')}`,
      anim(u, lt, q, qa) { K.drips(qa, lt * 0.6); } },
    { kicker: 'Key numbers + drugs', d: 13, itemStart: 0.7, itemGap: 1.5, trapAt: 7.5,
      cards: [['K⁺ 3.5–5.0 mEq/L', 'Potassium normal', 'Low: flat T and U waves. High: peaked T.'],
        ['Ca²⁺ 9.0–10.5 mg/dL', 'Calcium normal', 'Low: twitchy. High: slow and weak.'],
        ['Calcium gluconate', 'High K⁺: protect the heart', 'Works fast. Also treats low calcium.'],
        ['Insulin + dextrose', 'High K⁺: shift it in', 'Moves K⁺ into cells. Check glucose after.']],
      trap: 'low K⁺ raises the risk of digoxin toxicity. Check K⁺ before you give digoxin.' },
    { kind: 'end', d: 4 },
  ],
};
