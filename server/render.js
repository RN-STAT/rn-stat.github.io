// HTML templates shared by the live server and the static export.
// `p` is the relative path back to the site root ('' at root, '../' one level down).

export const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const NAV = [
  ['practice/', 'Practice questions'],
  ['drugs/', 'Drug guide'],
  ['care-plans/', 'Care plans'],
  ['labs/', 'Lab values'],
  ['med-math/', 'Med math'],
];

export function layout({ p, title, desc, body, cur = '', script = '' }) {
  const nav = NAV.map(([h, t]) => `<a href="${p}${h}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#1f2a37">
<link rel="icon" href="${p}tutor/icon-192.png">
<link rel="apple-touch-icon" href="${p}tutor/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${p}assets/site.css">
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="${p || './'}"><img src="${p}tutor/icon-192.png" alt=""><span class="wm">RN-STAT</span></a>
    <nav>${nav}<a class="btn sm" href="${p}tutor/">Open Tutor</a></nav>
  </div>
</header>
<main>
${body}
</main>
<footer>
  <div class="wrap">
    <span>© <span class="yr">2026</span> RN-STAT. Free for nursing students. For educational use only; not medical advice.</span>
    <span>NCLEX® is a registered trademark of NCSBN. RN-STAT is not affiliated with NCSBN.</span>
  </div>
</footer>
<script>document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear())</script>
${script}
</body>
</html>
`;
}

const hero = (p, crumbs, h1, lead) => `
<div class="hero small">
  <div class="wrap">
    <div class="crumb"><a href="${p}">Home</a>${crumbs.map(([h, t]) => ' › ' + (h ? `<a href="${h}">${esc(t)}</a>` : esc(t))).join('')}</div>
    <h1 class="cond">${esc(h1)}</h1>
    ${lead ? `<p class="lead" style="margin:0">${esc(lead)}</p>` : ''}
  </div>
</div>`;

const list = items => (items && items.length) ? `<ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : '';
const section = (h, inner) => inner ? `<h2 class="dh">${esc(h)}</h2>${inner}` : '';

const filterScript = `<script>
const f=document.getElementById('f');
f&&f.addEventListener('input',()=>{const v=f.value.toLowerCase().trim();
document.querySelectorAll('[data-s]').forEach(c=>c.style.display=c.dataset.s.includes(v)?'':'none')});
</script>`;

const DETAIL_CSS = `<style>.dh{font-size:26px;margin:30px 0 6px}.facts{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-bottom:10px}.facts div{background:var(--soft);border-radius:10px;padding:12px 14px}.facts b{display:block;font-size:12px;color:var(--mute);letter-spacing:.03em}</style>`;

// ---------- Drug guide ----------
export function drugsIndex(drugs, p = '../') {
  const cards = drugs.map(d => `<a class="card" href="${esc(d.slug)}/" data-s="${esc((d.name + ' ' + d.brand + ' ' + d.drug_class + ' ' + d.uses.join(' ')).toLowerCase())}">
<div class="ico">Rx</div><h3>${esc(d.name)}</h3><p>${esc(d.drug_class)}${d.brand ? ` · ${esc(d.brand)}` : ''}</p></a>`).join('');
  const body = hero(p, [[null, 'Drug guide']], 'Nursing drug guide', 'High-yield medications with what you assess, what you teach, and what can go wrong.') + `
<section><div class="wrap">
<p class="note red">Always check a current drug reference and your facility's policies before giving any medication. This guide is for studying.</p>
<input id="f" type="search" placeholder="Search drugs, classes, or uses: anticoagulant, heart failure…" style="max-width:460px;margin:20px 0" aria-label="Search drugs">
<div class="grid">${cards}</div>
</div></section>`;
  return layout({ p, title: 'Nursing drug guide — RN-STAT', desc: 'Free nursing drug guide: drug classes, nursing considerations, patient teaching, side effects, and antidotes.', body, cur: 'drugs/', script: filterScript });
}

export function drugPage(d, p = '../../') {
  const body = DETAIL_CSS + hero(p, [[p + 'drugs/', 'Drug guide'], [null, d.name]], d.name, d.drug_class) + `
<section><div class="wrap" style="max-width:820px">
<div class="facts">
  ${d.brand ? `<div><b>BRAND NAMES</b>${esc(d.brand)}</div>` : ''}
  <div><b>CLASS</b>${esc(d.drug_class)}</div>
  ${d.antidote ? `<div><b>ANTIDOTE OR REVERSAL</b>${esc(d.antidote)}</div>` : ''}
</div>
${d.black_box ? `<p class="note red"><b>Boxed warning:</b> ${esc(d.black_box)}</p>` : ''}
${section('How it works', d.action ? `<p>${esc(d.action)}</p>` : '')}
${section('Uses', list(d.uses))}
${section('Common side effects', list(d.side_effects))}
${section('Serious adverse effects', list(d.serious))}
${section('Nursing considerations', list(d.nursing))}
${section('Client teaching', list(d.teaching))}
<p class="note" style="margin-top:30px">Test yourself: ask the <a href="${p}tutor/">RN-STAT Tutor</a> to "quiz me on ${esc(d.name.toLowerCase())}."</p>
<p class="refs" style="margin-top:24px">Verify doses and details in a current reference, such as Vallerand, A. H., &amp; Sanoski, C. A. <i>Davis's drug guide for nurses</i> (F. A. Davis), or your facility's drug database.</p>
</div></section>`;
  return layout({ p, title: `${d.name} nursing considerations — RN-STAT`, desc: `${d.name} (${d.drug_class}): nursing considerations, side effects, client teaching, and antidote.`, body, cur: 'drugs/' });
}

// ---------- Care plans ----------
export function plansIndex(plans, p = '../') {
  const cards = plans.map(c => `<a class="card" href="${esc(c.slug)}/" data-s="${esc((c.title + ' ' + c.category + ' ' + c.summary + ' ' + c.related_to.join(' ')).toLowerCase())}">
<div class="ico red">CP</div><h3>${esc(c.title)}</h3><p>${esc(c.category)}</p></a>`).join('');
  const body = hero(p, [[null, 'Care plans']], 'Nursing care plans', 'Sample care plans with related factors, defining characteristics, SMART goals, and interventions with rationales.') + `
<section><div class="wrap">
<p class="note">Your care plan must fit your actual client. Use these as models, then write your own in the <a href="${p}care-plan/">care plan builder</a>.</p>
<input id="f" type="search" placeholder="Search care plans: pain, infection, airway…" style="max-width:460px;margin:20px 0" aria-label="Search care plans">
<div class="grid">${cards}</div>
</div></section>`;
  return layout({ p, title: 'Nursing care plans — RN-STAT', desc: 'Free sample nursing care plans with goals, interventions, and rationales.', body, cur: 'care-plans/', script: filterScript });
}

export function planPage(c, p = '../../') {
  const rows = (c.interventions || []).map((x, n) => `<tr><td>${n + 1}</td><td>${esc(x.i)}</td><td>${esc(x.r)}</td></tr>`).join('');
  const body = DETAIL_CSS + hero(p, [[p + 'care-plans/', 'Care plans'], [null, c.title]], `${c.title} care plan`, c.summary) + `
<section><div class="wrap" style="max-width:860px">
<div class="facts"><div><b>CATEGORY</b>${esc(c.category)}</div><div><b>FORMAT</b>Problem related to… as evidenced by…</div></div>
${section('Related to (etiology)', list(c.related_to))}
${section('As evidenced by (defining characteristics)', list(c.aeb))}
${section('Goals (SMART)', list(c.goals))}
${rows ? `<h2 class="dh">Interventions and rationales</h2><div style="overflow-x:auto"><table><thead><tr><th>#</th><th>Intervention</th><th>Rationale</th></tr></thead><tbody>${rows}</tbody></table></div>` : ''}
${section('Evaluation', c.evaluation ? `<p>${esc(c.evaluation)}</p>` : '')}
<p class="note" style="margin-top:30px">Ready to write your own? Open the <a href="${p}care-plan/">care plan builder</a>.</p>
<div class="refs" style="margin-top:24px"><p>Herdman, T. H., Kamitsuru, S., &amp; Lopes, C. T. (Eds.). (2024). <i>NANDA International nursing diagnoses: Definitions and classification, 2024–2026</i> (13th ed.). Thieme.</p></div>
</div></section>`;
  return layout({ p, title: `${c.title} nursing care plan — RN-STAT`, desc: `Sample nursing care plan for ${c.title.toLowerCase()} with goals, interventions, and rationales.`, body, cur: 'care-plans/' });
}
