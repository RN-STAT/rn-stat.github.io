// Generates per-chapter Notes PDF, Worksheet PDF and PowerPoint for a notebook course.
// usage: node chapfiles.js <data-module> <src-site-dir>
// Writes files/<slug>/{notes,worksheets,slides}/..., registers blobs in assets-map.json,
// and writes b4/<slug>-files.json ({ "1": {pdf, ws, pptx}, ... }) for the chapter generator.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const D = require(path.resolve(process.argv[2]));
const SRC = path.resolve(process.argv[3]);
const S = '/tmp/claude-0/s/414127098523/scratchpad';
const TMP = S + '/chapfiles-tmp/' + D.SLUG;
fs.mkdirSync(TMP, { recursive: true });
fs.cpSync(S + '/yt/fonts', TMP + '/fonts', { recursive: true });
fs.copyFileSync(S + '/yt/fonts.css', TMP + '/fonts.css');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
const plain = (s) => String(s).replace(/\*\*/g, '');
const titles = Object.fromEntries(D.PARTS.flatMap((p) => p.chapters));
const partOf = (n) => D.PARTS.find((p) => p.chapters.some(([x]) => x === 'Chapter ' + n)).title;
const NOTE = { tie: ['#1F7A4D', '✚', 'Clinical tie-in:'], hook: ['#6D28D9', '✎', 'Memory hook:'], trap: ['#C8102E', '⚠', 'Test trap:'] };

function rng(seed) { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); }
function shuffle(a, seed) { const r = rng(seed); const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

const BASE_CSS = `@import url(fonts.css);
*{box-sizing:border-box} body{margin:0;font-family:Inter,Arial,sans-serif;color:#0F1B2D}
mark{background:linear-gradient(transparent 45%,#FFE58A 45%);color:inherit}
table{border-collapse:collapse;width:100%} tr{break-inside:avoid} thead{display:table-header-group}`;

function notesHtml(n, c) {
  let h = `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
@page{size:letter;margin:0.55in 0.5in 0.6in}
body{font-size:12.5pt;line-height:1.55}
.paper{background:#FFFEF7 repeating-linear-gradient(transparent 0 23px,#D6E2F3 23px 24px);border-left:2px solid #F2A7A7;padding:6px 10px 6px 26px}
h1{font-family:Caveat,cursive;font-size:36pt;line-height:1.05;margin:4px 0 2px}
.course{font-family:Caveat,cursive;font-size:17pt;color:#5B6676;margin:0 0 8px}
h2{font-family:Caveat,cursive;font-size:24pt;margin:16px 0 4px;border-bottom:2.5px solid #C8102E;display:inline-block;padding-right:10px;break-after:avoid}
p{margin:2px 0} .lab{font-family:Caveat,cursive;font-size:15pt;font-weight:700}
th{text-align:left;padding:5px 7px;border-bottom:2px solid #1E3A8A;font-family:Caveat,cursive;font-size:15pt;color:#C8102E}
td{padding:5px 7px;border-bottom:1px dashed #9DB3D6;vertical-align:top;font-size:11pt;line-height:1.4}
table{border:2px solid #1E3A8A;margin:6px 0;background:#FFFEF7}
.top{background:#FFF2A8;padding:12px 16px;margin-top:16px;break-inside:avoid;box-shadow:0 3px 8px rgba(0,0,0,.12)}
.top b{font-family:Caveat,cursive;font-size:22pt;color:#C8102E;font-weight:700}
sec{display:block}
</style></head><body><div class="paper">
<h1>Ch. ${n}: ${esc(titles['Chapter ' + n])}</h1><p class="course">${esc(D.COURSE)} · ${esc(partOf(n))}</p>
<p><em>Big picture:</em> ${md(c.big)}</p>`;
  c.secs.forEach((s) => {
    h += `<h2>${esc(s.name)}</h2>`;
    if (s.table) {
      h += `<table><thead><tr>${s.table.head.map((x) => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>` +
        s.table.rows.map((r) => `<tr>${r.map((v) => `<td>${md(v)}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
    }
    s.bullets.forEach((b) => { h += `<p>• ${md(b)}</p>`; });
    (s.notes || []).forEach(([k, t]) => { const [col, ic, lab] = NOTE[k]; h += `<p style="color:${col}">${ic} <span class="lab">${lab}</span> ${md(t)}</p>`; });
  });
  h += `<div class="top"><b>★ Top 5 to know cold</b>${c.top.map((t, i) => `<p>${i + 1}. ${esc(t)}</p>`).join('')}</div>`;
  h += '</div></body></html>';
  return h;
}

function wsHtml(n, c) {
  const cards = c.cards;
  const A = cards.filter((_, i) => i % 2 === 0).slice(0, 6);
  const B = cards.filter((_, i) => i % 2 === 1).slice(0, 6);
  const letters = 'ABCDEFGH';
  const aTerms = shuffle(A.map((x) => x[0]), n * 7 + 3);
  const ties = [].concat(...c.secs.map((s) => (s.notes || []).filter(([k]) => k === 'tie' || k === 'trap').map(([k, t]) => [k, plain(t), s.name])));
  let h = `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
@page{size:letter;margin:0.55in 0.6in 0.6in}
body{font-size:11pt;line-height:1.45}
h1{font-family:'Space Grotesk',Inter,sans-serif;font-size:20pt;margin:0 0 2px}
.sub{color:#5B6676;font-size:9.5pt;margin:0 0 10px}
.nd{display:flex;gap:24px;margin:6px 0 14px}.nd div{flex:1;border-bottom:1px solid #0F1B2D;padding-bottom:2px;font-size:9.5pt}
h2{font-family:'Space Grotesk',Inter,sans-serif;font-size:12.5pt;margin:18px 0 4px;background:#FFF6D6;padding:5px 9px;break-after:avoid}
h2.b{background:#E6F2EC}h2.c{background:#EAF0FA}h2.d{background:#FDE7EA}
.ins{font-size:9.5pt;color:#3A4657;margin:2px 0 8px;break-after:avoid}
.match{display:flex;gap:18px}.match ol{flex:1.6;margin:0;padding-left:0;list-style:none}.match li{margin:0 0 7px;display:flex;gap:8px}
.blank{display:inline-block;min-width:34px;border-bottom:1px solid #0F1B2D;height:14px;flex:none}
.bank{flex:1;border:1px solid #C9D3E0;border-radius:6px;padding:8px 10px;font-size:10pt;align-self:flex-start}
.line{border-bottom:1px solid #B8C2D0;height:22px}
.q{break-inside:avoid;margin:0 0 10px}.q p{margin:0}.q .o{margin-left:14px}
.key{break-before:page}.key h2{background:#0F1B2D;color:#fff}
.k{margin:2px 0;font-size:10pt}
</style></head><body>
<h1>Chapter ${n}: ${esc(titles['Chapter ' + n])}</h1>
<p class="sub">${esc(D.COURSE)} worksheet. Work through it after reading the notes. The answer key is on the last page.</p>
<div class="nd"><div>Name:</div><div>Date:</div></div>
<h2>Part A · Match the term</h2><p class="ins">Write the letter of the matching term next to each description.</p>
<div class="match"><ol>${A.map((x, i) => `<li><span class="blank"></span><span>${i + 1}. ${esc(x[1])}</span></li>`).join('')}</ol>
<div class="bank">${aTerms.map((t, i) => `<p><b>${letters[i]}.</b> ${esc(t)}</p>`).join('')}</div></div>
<h2 class="b">Part B · Name it</h2><p class="ins">Write the term that matches each description.</p>
${B.map((x, i) => `<div class="q"><p>${i + 1}. ${esc(x[1])}</p><div class="line"></div></div>`).join('')}
<h2 class="c">Part C · Explain it in your own words</h2><p class="ins">Explain each topic as if you were teaching a classmate. Use 2–4 sentences.</p>
${c.secs.map((s, i) => `<div class="q"><p><b>${i + 1}. ${esc(s.name)}:</b> what are the main ideas?</p><div class="line"></div><div class="line"></div><div class="line"></div></div>`).join('')}
<h2 class="d">Part D · Think like a nurse</h2><p class="ins">For each point, explain why it matters and what you would watch for or do.</p>
${ties.map(([k, t], i) => `<div class="q"><p>${i + 1}. ${esc(t)}</p><div class="line"></div><div class="line"></div></div>`).join('')}
<h2 class="c">Part E · NCLEX-style practice</h2><p class="ins">Choose the best answer. For "select all that apply," choose every correct option.</p>
${c.qs.map((q, i) => `<div class="q"><p><b>${i + 1}.</b> ${esc(q[0])}</p>${q[1].map((o, j) => `<p class="o">${letters[j]}. ${esc(o)}</p>`).join('')}</div>`).join('')}
<div class="key"><h2>Answer key</h2>
<p class="k"><b>Part A:</b> ${A.map((x, i) => `${i + 1}–${letters[aTerms.indexOf(x[0])]}`).join(', ')}</p>
<p class="k"><b>Part B:</b> ${B.map((x, i) => `${i + 1}. ${esc(x[0])}`).join('; ')}</p>
<p class="k"><b>Part C:</b> Compare your answers with the notes for each section.</p>
<p class="k"><b>Part D:</b> Answers vary. Check that you named the risk and a nursing action.</p>
<p class="k" style="margin-top:8px"><b>Part E:</b></p>
${c.qs.map((q, i) => { const a = Array.isArray(q[2]) ? q[2].map((j) => letters[j]).join(', ') : letters[q[2]]; return `<p class="k">${i + 1}. <b>${a}</b>. ${esc(q[3])}</p>`; }).join('')}
</div></body></html>`;
  return h;
}

const foot = (label) => `<div style="width:100%;font-family:Arial,sans-serif;font-size:7.5px;color:#5B6676;padding:0 0.5in;display:flex;justify-content:space-between"><span><b style="color:#0F1B2D">STAT-RN™</b> · ${esc(label)}</span><span>statrneducation.com · <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`;

(async () => {
  const short = D.FILE_SHORT || D.COURSE;
  const dir = (k) => path.join('files', D.SLUG, k);
  for (const k of ['notes', 'worksheets', 'slides']) fs.mkdirSync(path.join(SRC, dir(k)), { recursive: true });
  const map = JSON.parse(fs.readFileSync(path.join(SRC, 'assets-map.json'), 'utf8'));
  const inv = Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]));
  const blob = (rel) => { if (inv[rel]) return inv[rel]; const id = '/_blob/' + crypto.createHash('md5').update('statrn:' + rel).digest('hex'); map[id] = rel; inv[rel] = id; return id; };
  const out = {};
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const n of Object.keys(D.CH)) {
    const c = D.CH[n];
    const rel = {
      pdf: path.join(dir('notes'), `STAT-RN ${short} Chapter ${n} Notes.pdf`),
      ws: path.join(dir('worksheets'), `STAT-RN ${short} Chapter ${n} Worksheet.pdf`),
      pptx: path.join(dir('slides'), `STAT-RN ${short} Chapter ${n} Slides.pptx`)
    };
    for (const [k, html, label] of [['pdf', notesHtml(n, c), `${D.COURSE} · Chapter ${n} notes`], ['ws', wsHtml(n, c), `${D.COURSE} · Chapter ${n} worksheet`]]) {
      fs.writeFileSync(TMP + '/page.html', html);
      await p.goto('file://' + TMP + '/page.html');
      await p.evaluate(() => document.fonts.ready);
      await p.pdf({ path: path.join(SRC, rel[k]), format: 'Letter', printBackground: true, preferCSSPageSize: true,
        displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot(label) });
    }
    out[n] = { pdf: blob(rel.pdf), ws: blob(rel.ws), pptx: blob(rel.pptx), rel };
    console.log('pdfs', n);
  }
  await b.close();
  // PowerPoint via python-pptx
  const job = { course: D.COURSE, chapters: Object.keys(D.CH).map((n) => ({ n, title: titles['Chapter ' + n], part: partOf(n), out: path.join(SRC, out[n].rel.pptx),
    big: plain(D.CH[n].big), secs: D.CH[n].secs.map((s) => ({ name: s.name, bullets: s.bullets.map(plain), notes: (s.notes || []).map(([k, t]) => [k, plain(t)]),
      table: s.table ? { head: s.table.head, rows: s.table.rows.map((r) => r.map(plain)) } : null })), top: D.CH[n].top })) };
  fs.writeFileSync(TMP + '/job.json', JSON.stringify(job));
  execFileSync('python3', [path.join(__dirname, 'chapppt.py'), TMP + '/job.json'], { stdio: 'inherit' });
  fs.writeFileSync(path.join(SRC, 'assets-map.json'), JSON.stringify(Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]])), null, 1));
  for (const n of Object.keys(out)) delete out[n].rel;
  fs.writeFileSync(path.join(__dirname, D.SLUG + '-files.json'), JSON.stringify(out, null, 1));
  console.log('done', Object.keys(out).length);
})();
