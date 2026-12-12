// Rebuild the Videos page body grouped by course. Usage: node gen-videos.js <base.dc.html> <out.dc.html>
const fs = require('fs'), path = require('path');
const [, , BASE, OUT] = process.argv;
const html = fs.readFileSync(BASE, 'utf8');
const existing = {}; for (const m of html.matchAll(/<article class="pp-card" id="v-([a-z0-9-]+)">[\s\S]*?<\/article>/g)) existing[m[1]] = m[0];
const COURSES = [
  ['ap1', 'Anatomy &amp; Physiology I', '../anatomy-physiology-1/', 'A&amp;P I', [['organ-skin', 'Integumentary'], ['negative-feedback', 'Homeostasis']]],
  ['ap2', 'Anatomy &amp; Physiology II', '../anatomy-physiology-2/', 'A&amp;P II', [['organ-brain', 'Nervous'], ['action-potentials', 'Nervous'], ['sympathetic-vs-parasympathetic', 'Nervous'], ['organ-thyroid', 'Endocrine'], ['organ-heart', 'Cardiac'], ['heart-blood-flow', 'Cardiac'], ['hemostasis', 'Blood'], ['organ-lungs', 'Respiratory'], ['oxygen-transport', 'Respiratory'], ['organ-stomach', 'Digestive'], ['organ-small-intestine', 'Digestive'], ['organ-large-intestine', 'Digestive'], ['organ-pancreas', 'Digestive'], ['organ-liver', 'Digestive'], ['organ-kidneys', 'Urinary'], ['nephron', 'Urinary'], ['raas', 'Urinary'], ['organ-bladder', 'Urinary']]],
  ['patho', 'Pathophysiology', '../pathophysiology/', 'Patho', [['dka'], ['dka-vs-hhs'], ['siadh-vs-di'], ['heart-failure'], ['shock'], ['increased-icp'], ['stroke'], ['sepsis'], ['copd-vs-asthma'], ['aki'], ['cirrhosis'], ['acid-base', 'Acid-base'], ['edema', 'Fluids'], ['hypersensitivity', 'Immune']]],
  ['pharm', 'Pharmacology', '../pharmacology/', 'Pharm', [['insulin'], ['anticoagulants'], ['digoxin'], ['beta-blockers'], ['ace-inhibitors'], ['loop-diuretics'], ['opioids'], ['vancomycin'], ['magnesium-sulfate'], ['iv-potassium']]],
  ['ob', 'OB / Maternal-Newborn', '../ob-maternal-newborn/', 'OB', [['ob-fetal-heart-monitoring', 'Labor'], ['ob-preeclampsia', 'Pregnancy'], ['ob-postpartum-hemorrhage', 'Postpartum'], ['ob-newborn-first-hour', 'Newborn']]],
  ['ms1', 'Med-Surg I', '../med-surg-1/', 'Med-Surg I', [['potassium-calcium', 'Electrolytes'], ['abg-steps', 'Acid-base'], ['ms1-myocardial-infarction', 'Cardiac'], ['ecg-basics', 'Cardiac'], ['ms1-pulmonary-embolism', 'Respiratory'], ['ms1-chest-tubes', 'Respiratory'], ['ms1-postop-complications', 'Perioperative']]],
  ['ms2', 'Med-Surg II', '../med-surg-2/', 'Med-Surg II', [['ms2-seizure-safety', 'Neuro'], ['ms2-autonomic-dysreflexia', 'Neuro'], ['ms2-transfusion-reaction', 'Hematology'], ['ms2-burns', 'Skin']]],
  ['cc', 'Critical Care', '../critical-care/', 'Critical Care', [['cc-hemodynamic-monitoring', 'Hemodynamics'], ['cc-ventilator-alarms', 'Ventilation'], ['cc-ards', 'Respiratory'], ['cc-dic', 'Hematology']]],
  ['peds', 'Pediatrics', '../pediatrics/', 'Peds', [['peds-respiratory-distress', 'Respiratory'], ['peds-heart-defects', 'Cardiac'], ['peds-dehydration', 'Fluids'], ['peds-dka', 'Endocrine'], ['peds-seizures', 'Neuro'], ['peds-burns', 'Skin'], ['peds-abuse-red-flags', 'Safety']]],
];
const HREL = JSON.parse((fs.readFileSync(path.join(path.dirname(BASE).replace(/bk\/pre-videos$/, 'src4/STAT-RN-site/design'), 'StudyTools.dc.html'), 'utf8').match(/HREL = (\{[^}]*\})/) || [0, '{}'])[1]);
const V2D = __dirname, MEDIA = process.env.MEDIA || path.join(V2D, '..', 'b4', 'static', 'pathopharm', 'media');
const strip = (s) => String(s || '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/&(?!amp;|lt;|gt;|nbsp;)/g, '&amp;').replace(/</g, '&lt;');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function auto(id, tag) {
  const m0 = require(path.join(V2D, 'videos', id + '.js')).default, m = Object.assign({}, m0, { title: String(m0.title).replace(/-\s*<br\s*\/?>/g, '') });
  const title = strip(m.title).replace(/^The /, '').replace(/^./, (c) => c.toUpperCase());
  const on = strip(m.title).replace(/^The /, ''), T = id.startsWith('organ-') ? 'How the ' + on + (/(lungs|kidneys)$/.test(on) ? ' work' : ' works') : strip(m.title);
  const steps = m.scenes.filter((s) => s.caption).map((s) => esc(strip(s.caption)));
  const tr = m.scenes.find((s) => s.trap); const trap = tr ? esc(strip(tr.trap)) : '';
  return `<article class="pp-card" id="v-${id}">
<video controls playsinline preload="none" poster="media/${id}.jpg" aria-label="${esc(T)} animation"><source src="media/${id}.mp4" type="video/mp4"></video>
<div style="padding: 18px 20px 22px; display: flex; flex-direction: column; gap: 10px; flex: 1">
<span style="align-self: flex-start; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #B3192E; background: #FDE3E6; border-radius: 999px; padding: 4px 10px">${tag}</span>
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 26px; letter-spacing: -0.5px">${esc(T)}</h2>
<p style="margin: 0; font-size: 16px; line-height: 1.5; color: #3A4657">${esc(cap(strip(m.sub)).replace(/[.!?]+$/, ""))}.</p>
<details><summary>Read the steps</summary><ol>
${steps.map((s) => `<li>${s}</li>`).join('\n')}
</ol></details>
${trap ? `<div style="margin-top: auto; background: #0F1B2D; color: #FFFFFF; border-radius: 12px; padding: 12px 14px; font-size: 15px; line-height: 1.5"><b style="color: #FF8A9A">Test trap:</b> ${trap}</div>` : ''}
</div>
</article>`;
}
const H2 = "margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 32px; letter-spacing: -0.5px";
let total = 0, missing = [], seen = new Set();
const sections = COURSES.map(([key, name, href, short, list]) => {
  const cards = list.filter(([id]) => { const ok = process.env.ALL || fs.existsSync(path.join(MEDIA, id + '.mp4')); if (!ok) missing.push(id); return ok; })
    .map(([id, tag]) => { if (seen.has(id)) throw new Error('dup ' + id); seen.add(id); total++; let h = existing[id] || auto(id, tag); if (HREL[id]) h = h.replace(`id="v-${id}">`, `id="v-${id}" data-rel="${HREL[id]}">`); return h; });
  if (!cards.length) return { key, name, short, n: 0, html: '' };
  return { key, name, short, n: cards.length, html: `<div id="c-${key}" style="display: flex; flex-direction: column; gap: 18px; scroll-margin-top: 90px">
<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 16px; border-bottom: 3px solid #C8102E; padding-bottom: 10px">
<h2 style="${H2}">${name} <span style="font-size: 18px; color: #6B7686; font-weight: 600; letter-spacing: 0">${cards.length} video${cards.length > 1 ? 's' : ''}</span></h2>
<a href="${href}" style="color: #B3192E; font-weight: 600; font-size: 16px">Open the ${short} notes →</a>
</div>
<div class="pp-grid">
${cards.join('\n')}
</div>
</div>` };
}).filter((s) => s.n);
for (const id of Object.keys(existing)) if (!seen.has(id)) throw new Error('existing card not placed: ' + id);
const chips = `<nav aria-label="Jump to a course" style="display: flex; flex-wrap: wrap; gap: 10px">
${sections.map((s) => `<a href="#c-${s.key}" style="background: #FFFFFF; border: 2px solid #E3C9CE; color: #0F1B2D; border-radius: 999px; padding: 8px 16px; font-weight: 700; font-size: 15px; text-decoration: none">${s.short} <span style="color: #B3192E">${s.n}</span></a>`).join('\n')}
</nav>`;
const more = `<div style="background: #FFFFFF; border: 2px dashed #E3C9CE; border-radius: 20px; padding: 24px; display: flex; flex-direction: column; gap: 8px">
<h2 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 24px">More coming every week.</h2>
<p style="margin: 0; font-size: 16px; line-height: 1.55; color: #3A4657">Follow <a href="https://www.tiktok.com/@studywithstatrn" target="_blank" rel="noopener noreferrer" style="color: #B3192E; font-weight: 600">@studywithstatrn</a> to catch them first. Each notes and worksheet PDF now has QR codes that open the videos for that chapter.</p>
</div>`;
const a = html.indexOf('<section class="pp-wrap"'), b = html.indexOf('</section>', a) + '</section>'.length;
let out = html.slice(0, a) + `<section class="pp-wrap" style="padding-top: 40px; padding-bottom: 72px; display: flex; flex-direction: column; gap: 48px; color: #0F1B2D">
${chips}
${sections.map((s) => s.html).join('\n')}
${more}
</section>` + html.slice(b);
out = out.replace(/>\d+ videos<\/li>/, `>${total} videos</li>`).replace('>A&amp;P + patho + pharm</li>', '>9 courses</li>');
out = out.replace(/(poster|src)="media\//g, '$1="/pathopharm/media/');
fs.writeFileSync(OUT, out);
console.log('gated', Object.keys(HREL).filter((k) => seen.has(k)).length, 'videos', total, 'sections', sections.map((s) => s.key + ':' + s.n).join(' '), 'missing', missing.join(' ') || 'none');
