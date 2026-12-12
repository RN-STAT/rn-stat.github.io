// Peds seizures: time it, side-lying, nothing in the mouth; status at 5 minutes; febrile seizures; after
import * as K from './_kit.js';
const val = (x, y, w, id, text, fill = '#0F1B2D', fs = 40) => `<g id="${id}"><rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="88" rx="44" fill="${fill}"/><text id="${id}-t" x="${x}" y="${y + 14}" text-anchor="middle" font-size="${fs}" fill="#fff">${text}</text></g>`;
const watch = (x, y, r, id) => `<g id="${id}"><rect x="${x - 22}" y="${y - r - 42}" width="44" height="30" rx="6" fill="#0F1B2D"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#0F1B2D" stroke-width="8"/>
  <line id="${id}-h" x1="${x}" y1="${y}" x2="${x}" y2="${y - r * 0.78}" stroke="#C8102E" stroke-width="8" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="9" fill="#0F1B2D"/></g>`;
// child lying on the side (head to the left)
const sideKid = (A, x, y, s, id) => `<g id="${id}"><g transform="rotate(-90 ${x} ${y})">${A.person(x, y, s, id + '-p')}</g></g>`;
const o2 = (x, y, id) => `<g id="${id}"><rect x="${x - 45}" y="${y - 120}" width="90" height="240" rx="40" fill="#2E8B57" stroke="#0F1B2D" stroke-width="6"/><rect x="${x - 20}" y="${y - 150}" width="40" height="34" fill="#5B6676"/><text x="${x}" y="${y + 14}" text-anchor="middle" font-size="36" fill="#fff">O₂</text></g>`;
const suction = (x, y, id) => `<g id="${id}"><rect x="${x - 70}" y="${y - 110}" width="140" height="220" rx="20" fill="#E8F0FA" stroke="#0F1B2D" stroke-width="6"/><rect x="${x - 70}" y="${y + 20}" width="140" height="90" rx="20" fill="#F4B6C1"/><rect x="${x - 70}" y="${y - 110}" width="140" height="220" rx="20" fill="none" stroke="#0F1B2D" stroke-width="6"/>
  <path d="M${x + 40},${y - 110} C${x + 60},${y - 170} ${x + 130},${y - 160} ${x + 140},${y - 100}" stroke="#0F1B2D" stroke-width="8" fill="none"/></g>`;
export default {
  title: 'Peds<br>seizures', titleLines: 2, titleKicker: 'peds in motion', sub: 'Side, safe, time it', sub2: 'Status, febrile seizures, and after',
  endTitle: 'Full peds notes + quiz, free',
  scenes: [
    { kind: 'title', d: 4 },
    { kicker: 'During · Time it', badge: 'Start the clock', d: 7,
      caption: 'Stay with the child and <r>note the start time</r>. Turn the child on their side and protect the head.',
      art: (A) => `${watch(250, 600, 130, 'sw')}<text id="swt" x="250" y="810" text-anchor="middle" font-size="52" fill="#0F1B2D">0:00</text>
        ${A.chip(760, 560, 'stay with the child', { fill: '#0F1B2D', id: 'c0', size: 30 })}
        <g id="kidw">${sideKid(A, 580, 1180, 0.7, 'kid')}</g>
        <rect x="200" y="1290" width="680" height="16" rx="8" fill="#8A93A3"/>
        <ellipse id="pil" cx="419" cy="1255" rx="75" ry="24" fill="#F4B6C1" stroke="#0F1B2D" stroke-width="5"/>
        ${A.chip(830, 1010, 'side-lying', { fill: '#2B6CB0', id: 'c1' })}${A.chip(330, 1010, 'protect the head', { fill: '#C8102E', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        q('#sw-h').setAttribute('transform', `rotate(${lt * 60} 250 600)`); const s = Math.floor(lt * 7); q('#swt').textContent = `0:${String(s).padStart(2, '0')}`;
        const j = 6 * Math.sin(lt * 40) * (1 - A.seg(u, 0.85, 1)); q('#kidw').setAttribute('transform', `translate(${j} ${-Math.abs(j) * 0.5})`);
        A.op(q('#c0'), A.seg(u, 0.05, 0.15)); A.op(q('#c1'), A.seg(u, 0.3, 0.4)); A.op(q('#c2'), A.seg(u, 0.5, 0.6)); A.op(q('#pil'), A.seg(u, 0.5, 0.6));
      } },
    { kicker: 'During · Keep it safe', badge: 'Nothing in the mouth', d: 7,
      caption: '<r>Nothing in the mouth</r>, and don’t hold the child down. Keep oxygen and suction ready.',
      art: (A) => `<rect x="160" y="595" width="280" height="50" rx="25" fill="#E9C99A" stroke="#0F1B2D" stroke-width="6" transform="rotate(-20 300 620)"/>
        ${K.noSign(300, 620, 160, 'n1')}${A.label(300, 840, 'NOTHING IN THE MOUTH', { size: 24, fill: '#C8102E' })}
        <g stroke="#5B6676" stroke-width="30" stroke-linecap="round"><line x1="680" y1="530" x2="880" y2="710"/><line x1="880" y1="530" x2="680" y2="710"/></g>
        ${K.noSign(780, 620, 160, 'n2')}${A.label(780, 840, 'NO RESTRAINT', { size: 24, fill: '#C8102E' })}
        ${o2(380, 1130, 'ox')}${suction(680, 1130, 'su')}${A.label(540, 1330, 'AT THE BEDSIDE, READY', { size: 26, fill: '#2E8B57' })}`,
      anim(u, lt, q, qa, A) {
        [['#n1', 300, 0.1], ['#n2', 780, 0.3]].forEach(([id, x, a]) => { const k = A.seg(u, a, a + 0.12); q(id).setAttribute('transform', `translate(${x} 620) scale(${0.6 + 0.4 * k}) translate(${-x} -620)`); A.op(q(id), k); });
        [['#ox', 380, 0.5], ['#su', 680, 0.6]].forEach(([id, x, a]) => { const k = A.seg(u, a, a + 0.1); q(id).setAttribute('transform', `translate(0 ${40 * (1 - k)})`); A.op(q(id), k); });
      } },
    { kicker: 'Status epilepticus', badge: '5 minutes or more', d: 7.5,
      caption: 'A seizure lasting <r>5 minutes or more</r> is status epilepticus. Give a benzodiazepine as ordered.',
      art: (A) => `<text id="tm" x="540" y="560" text-anchor="middle" font-size="120" fill="#0F1B2D">0:00</text>
        <rect x="140" y="640" width="800" height="70" rx="35" fill="#E3E7EC"/><rect id="bar" x="140" y="640" width="0" height="70" rx="35" fill="#0F1B2D"/>
        <line x1="807" y1="610" x2="807" y2="740" stroke="#C8102E" stroke-width="8"/>${A.label(807, 785, '5 MIN', { size: 28, fill: '#C8102E' })}${A.label(140, 785, '0', { size: 28, anchor: 'start' })}
        ${A.chip(540, 900, 'status epilepticus', { fill: '#C8102E', id: 'c0', size: 36 })}
        <g id="c1">${A.label(540, 1040, 'AT HOME', { size: 26 })}${A.chip(540, 1095, 'rectal diazepam or intranasal midazolam', { fill: '#2B6CB0', size: 28 })}</g>
        <g id="c2">${A.label(540, 1210, 'IN THE HOSPITAL', { size: 26 })}${A.chip(540, 1265, 'IV lorazepam', { fill: '#7A4FB5', size: 32 })}</g>`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.02, 0.48), sec = Math.round(k * 300); q('#tm').textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
        q('#bar').setAttribute('width', 667 * k); q('#bar').setAttribute('fill', k > 0.99 ? '#C8102E' : '#0F1B2D'); q('#tm').setAttribute('fill', k > 0.99 ? '#C8102E' : '#0F1B2D');
        A.op(q('#c0'), A.seg(u, 0.48, 0.54)); A.op(q('#c1'), A.seg(u, 0.56, 0.62)); A.op(q('#c2'), A.seg(u, 0.63, 0.69));
      } },
    { kicker: 'Febrile seizures', badge: '6 months to 5 years', d: 6.5,
      caption: 'Febrile seizures happen with a fever in kids <r>6 months to 5 years</r>. Most are brief and benign.',
      art: (A) => `<rect x="220" y="440" width="70" height="560" rx="35" fill="#fff" stroke="#0F1B2D" stroke-width="7"/><circle cx="255" cy="1060" r="80" fill="#C8102E" stroke="#0F1B2D" stroke-width="7"/>
        <rect id="merc" x="238" width="34" rx="17" fill="#C8102E"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="290" y1="${560 + i * 80}" x2="320" y2="${560 + i * 80}" stroke="#0F1B2D" stroke-width="5"/>`).join('')}
        ${val(255, 1240, 300, 'tv', '98.6 °F')}
        ${A.person(720, 830, 1.0, 'kid')}<g id="hot" opacity="0">${A.person(720, 830, 1.0, 'kid2', '#F4B6C1')}</g>
        ${A.chip(720, 1180, '6 months to 5 years', { fill: '#2B6CB0', id: 'c1' })}${A.chip(720, 1290, 'usually brief', { fill: '#2E8B57', id: 'c2' })}`,
      anim(u, lt, q, qa, A) {
        const k = A.seg(u, 0.08, 0.6), h = 180 + 360 * k; q('#merc').setAttribute('y', 1000 - h); q('#merc').setAttribute('height', h + 20);
        const f = 98.6 + 4.2 * k; q('#tv-t').textContent = `${f.toFixed(1)} °F`; q('#tv rect').setAttribute('fill', f >= 100.4 ? '#C8102E' : '#0F1B2D');
        A.op(q('#hot'), A.seg(u, 0.25, 0.6)); A.op(q('#c1'), A.seg(u, 0.55, 0.65)); A.op(q('#c2'), A.seg(u, 0.7, 0.8));
      } },
    { kicker: 'After · Post-ictal care', d: 9, itemStart: 0.6, itemGap: 1.2,
      list: ['Check airway, breathing, and SpO₂', 'Keep the child on their side', 'Let them rest: sleepy and confused is expected', 'Document: start time, length, what you saw', 'Seizure precautions: padded rails, suction, O₂'],
      art: (A) => `<g id="clip"><rect x="420" y="1090" width="240" height="250" rx="18" fill="#fff" stroke="#0F1B2D" stroke-width="7"/><rect x="490" y="1070" width="100" height="40" rx="10" fill="#5B6676"/>
        ${[0, 1, 2, 3].map((i) => `<rect class="ln" x="455" y="${1150 + i * 45}" width="0" height="14" rx="7" fill="#8A93A3"/>`).join('')}</g>`,
      anim(u, lt, q, qa, A) { qa('.ln').forEach((l, i) => l.setAttribute('width', 170 * A.seg(u, 0.45 + i * 0.1, 0.55 + i * 0.1))); } },
    { kicker: 'Pharm · Rescue drugs', d: 13, itemStart: 0.7, itemGap: 1.5, trapAt: 7.5,
      cards: [['Diazepam rectal gel', 'Home rescue', 'Given per the child’s seizure action plan.'],
        ['Midazolam intranasal', 'Home rescue', 'A nasal spray. Fast and easy for caregivers.'],
        ['Lorazepam IV', 'In the hospital', 'First-line IV benzodiazepine. Watch breathing after.'],
        ['Acetaminophen or ibuprofen', 'Fever comfort', 'Treats the fever, not the seizure.']],
      trap: 'fever medicine makes the child comfortable, but it does not prevent febrile seizures.' },
    { kind: 'end', d: 4 },
  ],
};
