// One-page printable cheat sheet PDF per compare table, with QR codes.
// usage: node cheatsheets.js   -> writes b4/static/cheat-sheets/<slug>.pdf
const fs = require('fs');
const path = require('path');
const S = process.env.STATRN_WORK || '/tmp/claude-0/s/414127098523/scratchpad'; /* work folder with qrlib/ and yt/fonts */
const QR = require(S + '/qrlib/node_modules/qrcode');
const { chromium } = require('playwright');
const CMP = require('./compare-data.js');
const SITE = 'https://www.statrneducation.com';
const OUT = path.join(__dirname, 'static', 'cheat-sheets');
const TMP = S + '/chapfiles-tmp/cheat';
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(TMP, { recursive: true });
fs.cpSync(S + '/yt/fonts', TMP + '/fonts', { recursive: true });
fs.copyFileSync(S + '/yt/fonts.css', TMP + '/fonts.css');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const SHORTC = { 'med-surg-1': 'Med-Surg I', 'med-surg-2': 'Med-Surg II', 'ob-maternal-newborn': 'OB', pediatrics: 'Peds', 'critical-care': 'Critical Care', fundamentals: 'Fundamentals', 'mental-health': 'Mental Health' };

(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const ONLY = (process.env.ONLY || '').split(',').filter(Boolean); /* ONLY=slug,slug writes just those sheets */
  for (const c of CMP.filter((x) => !ONLY.length || ONLY.includes(x.slug))) {
    const url1 = `${SITE}/study-tools/compare/${c.slug}/`;
    const second = c.ngn ? [`${SITE}/study-tools/next-gen/#case-${c.ngn}`, 'Try the case study']
      : c.video ? [`${SITE}/v/${c.video}/`, 'Watch the 1-minute video']
        : [`${SITE}/${c.ch[0]}/chapter-${String(c.ch[1]).padStart(2, '0')}/`, `Study ${SHORTC[c.ch[0]]} Ch. ${c.ch[1]}`];
    const qr = async (u) => QR.toString(u, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#0F1B2D', light: '#FFFFFF' } });
    const L = 'ABCD';
    const n = c.rows.reduce((a, r) => a + r.join(' ').length, 0);
    const fs1 = n > 900 ? 10 : n > 700 ? 10.5 : 11.5;
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>@import url(fonts.css);
@page{size:letter;margin:0.45in 0.5in}
*{box-sizing:border-box}body{margin:0;font-family:Inter,Arial,sans-serif;color:#0F1B2D;font-size:${fs1}pt;line-height:1.4}
.top{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #C8102E;padding-bottom:6px}
.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:15pt}.brand i{font-style:normal;color:#C8102E}
.tag{font-size:8pt;letter-spacing:1.2px;text-transform:uppercase;color:#B3192E;font-weight:600}
h1{font-family:'Space Grotesk',sans-serif;font-size:24pt;margin:12px 0 2px;line-height:1.1}
.full{margin:0;color:#5B6676;font-size:9.5pt}.intro{margin:8px 0 10px;font-size:${fs1 + 0.5}pt}
table{width:100%;border-collapse:collapse;border:2px solid #1E3A8A}
th,td{padding:6px 8px;vertical-align:top;border-bottom:1px solid #D6DEEA;text-align:left}
thead th{background:#0F1B2D;color:#fff;font-family:'Space Grotesk',sans-serif;font-size:${fs1 + 1.5}pt}
tbody th{width:20%;background:#F3F6FA;font-weight:700}
tbody tr:nth-child(even) td{background:#FBFCFE}
.trap{margin:12px 0 0;background:#FDECEE;border-left:5px solid #C8102E;padding:8px 12px}
.trap b{color:#C8102E}
.bot{display:flex;gap:16px;margin-top:12px;align-items:stretch}
.q{flex:1;border:1.5px solid #C9D3E0;border-radius:8px;padding:8px 12px}.q h2{margin:0 0 4px;font-size:11pt}
.q p{margin:2px 0}.ans{margin-top:6px!important;color:#1F7A4D;font-size:9pt}
.codes{display:flex;gap:12px}.code{width:112px;text-align:center;font-size:8pt;line-height:1.25}.code svg{width:104px;height:104px;display:block;margin:0 auto 3px}
.foot{margin-top:10px;font-size:7.5pt;color:#5B6676;display:flex;justify-content:space-between}
</style></head><body>
<div class="top"><div><div class="brand">STAT<i>-</i>RN™</div><div class="tag">Study Till Absolutely Tired™</div></div><div style="text-align:right;font-size:9pt;color:#5B6676">${esc(c.course)} cheat sheet<br>statrneducation.com</div></div>
<h1>${esc(c.a)} vs ${esc(c.b)}</h1>
<p class="full"><b>${esc(c.a)}:</b> ${esc(c.aFull)} · <b>${esc(c.b)}:</b> ${esc(c.bFull)}</p>
<p class="intro">${esc(c.intro)}</p>
<table><thead><tr><th></th><th>${esc(c.a)}</th><th>${esc(c.b)}</th></tr></thead><tbody>
${c.rows.map((r) => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}
</tbody></table>
<p class="trap"><b>⚠ Test trap:</b> ${esc(c.trap)}</p>
<div class="bot"><div class="q"><h2>Quick check</h2><p><b>${esc(c.quiz.q)}</b></p>${c.quiz.opts.map((o, i) => `<p>${L[i]}. ${esc(o)}</p>`).join('')}
<p class="ans">Answer: <b>${L[c.quiz.ans]}</b>. ${esc(c.quiz.why)}</p></div>
<div class="codes"><div class="code">${await qr(url1)}This table online</div><div class="code">${await qr(second[0])}${esc(second[1])}</div></div></div>
<div class="foot"><span>Scan a code with your phone camera. Free at statrneducation.com</span><span>STAT-RN is a study aid, not medical advice. Follow your instructors and current guidelines.</span></div>
</body></html>`;
    fs.writeFileSync(TMP + '/page.html', html);
    await p.goto('file://' + TMP + '/page.html'); await p.evaluate(() => document.fonts.ready);
    await p.setViewportSize({ width: 720, height: 1000 }); // 7.5in printable width at 96 dpi
    const fit = await p.evaluate(() => { let s = parseFloat(getComputedStyle(document.body).fontSize); let k = 0;
      while (document.body.scrollHeight > 960 && k < 12) { s -= 0.5; document.body.style.fontSize = s + 'px'; document.querySelectorAll('td,tbody th,.intro').forEach((e) => { e.style.fontSize = s + 'px'; }); k++; } return [k, document.body.scrollHeight]; });
    if (fit[0]) console.log('  shrunk', fit);
    const out = path.join(OUT, c.slug + '.pdf');
    await p.pdf({ path: out, format: 'Letter', printBackground: true, preferCSSPageSize: true });
    console.log(c.slug, second[1]);
  }
  await b.close();
})();
