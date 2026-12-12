// Adult seizure safety: what it is, during, status epilepticus, after
import * as K from './_kit.js';
const N = '#0F1B2D';
const watch = (x, y, r, id) => `<g id="${id}"><rect x="${x - 22}" y="${y - r - 42}" width="44" height="30" rx="6" fill="${N}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${N}" stroke-width="8"/>
  <line id="${id}-h" x1="${x}" y1="${y}" x2="${x}" y2="${y - r * 0.78}" stroke="#C8102E" stroke-width="8" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="9" fill="${N}"/></g>`;
const sidePerson = (A, x, y, s, id) => `<g id="${id}"><g transform="rotate(-90 ${x} ${y})">${A.person(x, y, s, id + '-p')}</g></g>`;
const bolt = (x, y, i) => `<path class="zap" data-d="${i}" d="M${x - 10},${y - 34} L${x + 14},${y - 4} L${x - 4},${y + 2} L${x + 12},${y + 34} L${x - 16},${y + 2} L${x + 2},${y - 4}Z" fill="#F2C230" stroke="${N}" stroke-width="4" opacity="0"/>`;
const o2 = (x, y, id) => `<g id="${id}"><rect x="${x - 45}" y="${y - 120}" width="90" height="240" rx="40" fill="#2E8B57" stroke="${N}" stroke-width="6"/><rect x="${x - 20}" y="${y - 150}" width="40" height="34" fill="#5B6676"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-size="36" fill="#fff">O₂</text></g>`;
const suction = (x, y, id) => `<g id="${id}"><rect x="${x - 70}" y="${y - 110}" width="140" height="220" rx="20" fill="#E8F0FA" stroke="${N}" stroke-width="6"/><rect x="${x - 70}" y="${y + 20}" width="140" height="90" rx="20" fill="#F4B6C1"/><rect x="${x - 70}" y="${y - 110}" width="140" height="220" rx="20" fill="none" stroke="${N}" stroke-width="6"/>
  <path d="M${x + 40},${y - 110} C${x + 60},${y - 170} ${x + 130},${y - 160} ${x + 140},${y - 100}" stroke="${N}" stroke-width="8" fill="none"/></g>`;
const BOLTS = [[540, 640, 0], [460, 600, 1], [630, 590, 1], [400, 690, 2], [690, 680, 2], [520, 540, 2], [340, 610, 3], [760, 610, 3], [600, 760, 3], [430, 780, 3]];
export default {
  title: 'Seizure<br>safety', titleLines: 2, titleKicker: 'med-surg in motion',
  sub: 'Stay, time it, keep them safe', sub2: 'Status epilepticus and care after',
  endTitle: 'Full Med-Surg notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'Step 1 · What it is', badge: 'Electrical burst', d: 6.5,
      caption: 'A seizure is an <r>abnormal burst of electrical activity</r> in the brain. In a tonic-clonic seizure, the body stiffens, then jerks.',
      art: (A) => `${A.brain(540, 680, 1.4, 'br')}${BOLTS.map(([x, y, i]) => bolt(x, y, i)).join('')}
        ${A.label(120, 1020, 'BRAIN WAVES', { size: 22, anchor: 'start' })}
        <polyline id="eeg" fill="none" stroke="#C8102E" stroke-width="6" stroke-linejoin="round"/>
        ${A.chip(300, 1280, 'tonic: stiffens', { fill: '#2B6CB0', id: 'c1', size: 30 })}${A.chip(780, 1280, 'clonic: jerks', { fill: '#C8102E', id: 'c2', size: 30 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.2, 0.45);
        qa('.zap').forEach((z) => { const d = +z.dataset.d, v = A.seg(u, 0.15 + d * 0.08, 0.22 + d * 0.08); A.op(z, v * (0.55 + 0.45 * Math.abs(Math.sin(lt * 9 + d * 2)))); });
        const pts = []; for (let i = 0; i <= 140; i++) { const x = 120 + i * 6, t = i * 0.18 + lt * 6; const calm = 14 * Math.sin(t * 0.6), spike = 70 * Math.sin(t * 2.3) * (Math.sin(t * 0.7) > 0 ? 1 : 0.35);
          pts.push(`${x},${(1120 + calm * (1 - k) + spike * k).toFixed(1)}`); } q('#eeg').setAttribute('points', pts.join(' '));
        const shake = A.seg(u, 0.4, 0.5) * 4 * Math.sin(lt * 40); q('#br').setAttribute('transform', `translate(${540 + shake} 680) scale(1.4)`);
        A.op(q('#c1'), A.seg(u, 0.55, 0.63)); A.op(q('#c2'), A.seg(u, 0.7, 0.78));
      } },
    { kicker: 'Step 2 · During', badge: 'Stay and time it', d: 7,
      caption: '<r>Stay with the patient and time it</r>. Turn them on their side and protect the head.',
      art: (A) => `${watch(250, 600, 130, 'sw')}<text id="swt" x="250" y="810" text-anchor="middle" font-size="52" fill="${N}">0:00</text>
        ${A.chip(760, 560, 'stay with the patient', { fill: N, id: 'c0', size: 30 })}
        <g id="pw">${sidePerson(A, 560, 1170, 0.78, 'pt')}</g>
        <rect x="150" y="1295" width="780" height="16" rx="8" fill="#8A93A3"/>
        <ellipse id="pil" cx="378" cy="1262" rx="80" ry="24" fill="#F4B6C1" stroke="${N}" stroke-width="5"/>
        ${A.chip(800, 1000, 'side-lying', { fill: '#2B6CB0', id: 'c1' })}${A.chip(330, 1000, 'protect the head', { fill: '#C8102E', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        q('#sw-h').setAttribute('transform', `rotate(${lt * 60} 250 600)`); const s = Math.floor(lt * 7); q('#swt').textContent = `0:${String(s).padStart(2, '0')}`;
        const j = 6 * Math.sin(lt * 40) * (1 - A.seg(u, 0.85, 1)); q('#pw').setAttribute('transform', `translate(${j} ${-Math.abs(j) * 0.5})`);
        A.op(q('#c0'), A.seg(u, 0.05, 0.15)); A.op(q('#c1'), A.seg(u, 0.3, 0.4)); A.op(q('#c2'), A.seg(u, 0.5, 0.6)); A.op(q('#pil'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'Step 3 · Keep it safe', badge: 'Hands off', d: 6.5,
      caption: '<r>Nothing in the mouth</r>, and do not restrain. Move objects away and keep suction and oxygen ready.',
      art: (A) => `<rect x="160" y="595" width="280" height="50" rx="25" fill="#E9C99A" stroke="${N}" stroke-width="6" transform="rotate(-20 300 620)"/>
        ${K.noSign(300, 620, 160, 'n1')}${A.label(300, 840, 'NOTHING IN THE MOUTH', { size: 24, fill: '#C8102E' })}
        <g stroke="#5B6676" stroke-width="30" stroke-linecap="round"><line x1="680" y1="530" x2="880" y2="710"/><line x1="880" y1="530" x2="680" y2="710"/></g>
        ${K.noSign(780, 620, 160, 'n2')}${A.label(780, 840, 'NO RESTRAINT', { size: 24, fill: '#C8102E' })}
        ${o2(380, 1110, 'ox')}${suction(680, 1110, 'su')}${A.label(540, 1310, 'AT THE BEDSIDE, READY', { size: 26, fill: '#2E8B57' })}`,
      anim(u, lt, q, qa, A) {
        [['#n1', 300, 0.1], ['#n2', 780, 0.3]].forEach(([id, x, a]) => { const k = A.seg(u, a, a + 0.12); q(id).setAttribute('transform', `translate(${x} 620) scale(${0.6 + 0.4 * k}) translate(${-x} -620)`); A.op(q(id), k); });
        [['#ox', 380, 0.5], ['#su', 680, 0.6]].forEach(([id, x, a]) => { const k = A.seg(u, a, a + 0.1); q(id).setAttribute('transform', `translate(0 ${40 * (1 - k)})`); A.op(q(id), k); });
      } },
    { kicker: 'Step 4 · Status epilepticus', badge: '5 minutes or more', d: 7,
      caption: 'A seizure lasting <r>5 minutes or more</r> is status epilepticus. Give a benzodiazepine, like <r>IV lorazepam</r>, as ordered.',
      art: (A) => `<text id="tm" x="540" y="560" text-anchor="middle" font-size="120" fill="${N}">0:00</text>
        <rect x="140" y="640" width="800" height="70" rx="35" fill="#E3E7EC"/><rect id="bar" x="140" y="640" width="0" height="70" rx="35" fill="${N}"/>
        <line x1="807" y1="610" x2="807" y2="740" stroke="#C8102E" stroke-width="8"/>${A.label(807, 785, '5 MIN', { size: 28, fill: '#C8102E' })}${A.label(140, 785, '0', { size: 28, anchor: 'start' })}
        ${A.chip(540, 900, 'status epilepticus: emergency', { fill: '#C8102E', id: 'c0', size: 34 })}
        <g id="sy">${K.syringe(540, 1070, 0, 0.9, 'syr', '#7A4FB5')}</g>
        ${A.chip(540, 1210, 'IV lorazepam as ordered', { fill: '#7A4FB5', id: 'c1', size: 32 })}
        ${A.chip(540, 1300, 'then watch breathing', { fill: '#5B6676', id: 'c2', size: 28 })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.02, 0.48), sec = Math.round(k * 300); q('#tm').textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
        q('#bar').setAttribute('width', 667 * k); q('#bar').setAttribute('fill', k > 0.99 ? '#C8102E' : N); q('#tm').setAttribute('fill', k > 0.99 ? '#C8102E' : N);
        A.op(q('#c0'), A.seg(u, 0.48, 0.55)); A.op(q('#sy'), A.seg(u, 0.55, 0.62)); A.op(q('#c1'), A.seg(u, 0.6, 0.68)); A.op(q('#c2'), A.seg(u, 0.75, 0.82));
        const p = A.seg(u, 0.65, 0.9); const r = q('#syr rect:nth-of-type(2)'); if (r) r.setAttribute('width', 170 * (1 - 0.8 * p));
      } },
    { kicker: 'After · Post-ictal care', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['Check airway and breathing; give O₂ as needed', 'Suction secretions; keep them on their side', 'Reorient: sleepy and confused is expected', 'Document: start time, length, what you saw', 'Keep seizure precautions in place'],
      art: (A) => `<g id="clip"><rect x="420" y="1090" width="240" height="250" rx="18" fill="#fff" stroke="${N}" stroke-width="7"/><rect x="490" y="1070" width="100" height="40" rx="10" fill="#5B6676"/>
        ${[0, 1, 2, 3].map((i) => `<rect class="ln" x="455" y="${1150 + i * 45}" width="0" height="14" rx="7" fill="#8A93A3"/>`).join('')}</g>`,
      anim(u, lt, q, qa, A) { qa('.ln').forEach((l, i) => l.setAttribute('width', 170 * A.seg(u, 0.45 + i * 0.1, 0.55 + i * 0.1))); } },
    { kicker: 'Nursing · Key points', d: 13, itemStart: 0.7, itemGap: 1.5, trapAt: 7.5,
      cards: [['Time it', 'Start to finish', 'Note when it starts and how long it lasts.'],
        ['Side-lying', 'Protect the airway', 'Turn to the side so saliva drains out. Cushion the head.'],
        ['5 minutes', 'Status epilepticus', 'Emergency. IV lorazepam as ordered; watch breathing after.'],
        ['Hands off', 'No restraint', 'Don’t hold them down. Move objects away instead.']],
      trap: 'never put anything in the mouth, not even a tongue blade. It can break teeth or block the airway.' },
    { kind: 'end', d: 4 },
  ],
};
