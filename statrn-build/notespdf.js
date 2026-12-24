// Builds every chapter's Notes PDF from the built site's notebook, on ruled paper where each line of writing sits on a rule.
// usage: node b4/notespdf.js <baseUrl of a served build> <built site dir> <src site dir> [filter] [--html=dir]
// Each chapter page links its notes PDF; the new PDF is written to that same path under <src site dir>.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const [BASE, DIR, SRC, FILT] = args;
const HTML_OUT = (process.argv.find((a) => a.startsWith('--html=')) || '').slice(7);
const G = 30; // ruled line spacing, px. Page content height (960px) is 32 lines.

const FONTS_CSS = fs.readFileSync(path.join(__dirname, 'static', 'fonts.css'), 'utf8').replace(/url\(\.\.\/fonts\//g, 'url(' + BASE + '/fonts/');
const PRINT_CSS = FONTS_CSS + `
.svf{margin:0;padding:12px;background:#FFFFFF;border:1px solid #E1E5EB;border-radius:12px;box-sizing:border-box}
.svf>div{margin-top:6px;font-family:Inter,Arial,sans-serif;font-size:11px;line-height:1.45;color:#3A4657}
.svf span{color:#5B6676}
@page{size:816px 1056px;margin:48px 0}
html,body{margin:0!important;padding:0!important;background:#FFFEF7!important;min-height:0!important;height:auto!important;width:816px!important;overflow:visible!important}
body>*:not(.paper):not(.pnb){display:none!important}
.paper{position:fixed;left:0;top:0;width:816px;height:960px;z-index:0;background-color:#FFFEF7;
 background-image:linear-gradient(to right,transparent 62px,#F2A7B0 62px,#F2A7B0 64px,transparent 64px),linear-gradient(to bottom,transparent 24px,#BFD3EC 24px,#BFD3EC 25px,transparent 25px);
 background-size:100% 100%,100% ${G}px;background-repeat:no-repeat,repeat;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pnb{position:relative;z-index:1;display:block;margin:0;padding:0 44px 0 84px;width:816px;box-sizing:border-box;font-family:'Patrick Hand','Comic Sans MS',cursive;font-size:18px;line-height:${G}px;color:#1E3A8A;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pnb *{box-sizing:border-box}
.pnb .flow{display:block!important;gap:0!important;margin:0!important;padding:0!important}
.pnb section.flow{padding-top:${G}px!important}
.pnb>p{padding-top:${G}px!important}
.pnb p{margin:0!important;line-height:${G}px!important;orphans:2;widows:2}
.pnb section.flow>p:not([style*="padding-left"]),.pnb .flow>section>p:not([style*="padding-left"]){padding-left:.9em;text-indent:-.9em}
.pnb h1,.pnb h2,.pnb h3,.pnb .course{display:block!important;margin:0!important;border-bottom:0!important;padding:0;position:relative;break-after:avoid;break-inside:avoid}
.pnb h2{font-size:34px!important;line-height:${2 * G}px!important;top:calc(${G / 2}px + 6.48px - .33em);padding-top:${G}px!important}
.pnb h2.title{font-size:42px!important;padding-top:0!important}
.pnb h2[style*="border-bottom"]{text-decoration:underline;text-decoration-color:#C8102E;text-decoration-thickness:2.5px;text-underline-offset:6px;text-decoration-skip-ink:none}
.pnb h3{font-size:27px!important;line-height:${G}px!important;top:calc(6.48px - .33em)}
.pnb .course{font-size:21px!important;line-height:${G}px!important;top:calc(6.48px - .33em)}
.pnb p>span[style*="Caveat"]{line-height:0!important;font-size:22px!important}
.pnb strong[style*="FFE58A"]{background:linear-gradient(transparent 38%,rgba(255,224,110,.55) 38%)!important}
.pnb .cw{display:block;break-inside:avoid;padding-top:8px;overflow:visible}
.pnb .cw.row{padding-top:${G}px}
.pnb .cw.row [style*="flex-direction: column"]{gap:0!important}
.pnb .cw>*{margin-top:0!important;margin-bottom:0!important}
.pnb .svf{max-width:520px!important}
.pnb .svf img{display:block;width:auto!important;max-width:100%!important;max-height:400px!important;height:auto!important;margin:0 auto}
.pnb svg{max-width:100%;height:auto}
.pnb div[style*="FFF2A8"] p,.pnb div[style*="dashed"] p{line-height:1.35!important;text-indent:0!important;padding-left:0!important}
.pnb div[style*="FFF2A8"] p:first-child{margin-bottom:8px!important}
.pnb .tw{display:block!important;overflow:visible!important;margin:0!important;padding:0!important}
.pnb table{width:100%!important;border-collapse:separate!important;border-spacing:0!important;border:0!important;border-radius:0!important;background:transparent!important;font-size:16px!important;line-height:${G}px!important;margin:0!important}
.pnb thead{display:table-header-group}
.pnb tr{break-inside:avoid}
.pnb th,.pnb td{--hl:#7F9CCB;--hh:1px;--lc:#7F9CCB;--lw:1px;--rc:transparent;--tc:transparent;--vt:0px;--vb:0px;
 border:0!important;padding:0 9px!important;vertical-align:top!important;font-size:16px!important;line-height:${G}px!important;overflow-wrap:break-word;word-break:normal;background-color:transparent!important;
 background-image:linear-gradient(var(--hl),var(--hl)),linear-gradient(var(--lc),var(--lc)),linear-gradient(var(--rc),var(--rc)),linear-gradient(var(--tc),var(--tc))!important;
 background-size:100% var(--hh),var(--lw) calc(100% - var(--vt) - var(--vb)),2px calc(100% - var(--vt) - var(--vb)),100% 2px!important;
 background-position:left bottom 5px,left top var(--vt),right top var(--vt),left top 23px!important;background-repeat:no-repeat!important}
.pnb td:first-child,.pnb th:first-child{--lc:#1E3A8A;--lw:2px}
.pnb td:last-child,.pnb th:last-child{--rc:#1E3A8A}
.pnb th{--hl:#1E3A8A;--hh:2px;--tc:#1E3A8A;--vt:23px;padding-top:${G}px!important;font-size:20px!important;text-align:left}
.pnb tbody tr:last-child td{--hl:#1E3A8A;--hh:2px;--vb:5px}
`;

// Runs in the page: collect the notebook for every section tab.
async function collect(page) {
  const n = await page.locator('.sec-tabs button').count();
  const parts = [];
  for (let i = 0; i < Math.max(n, 1); i++) {
    if (n) await page.locator('.sec-tabs button').nth(i).click();
    await page.waitForTimeout(120);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    parts.push(await page.evaluate(() => {
      const nb = [...document.querySelectorAll('.nb')].find((x) => x.offsetHeight);
      return [...nb.children].filter((c) => !/position:\s*absolute/.test(c.getAttribute('style') || '')).map((c) => { const k = c.cloneNode(true); k.querySelectorAll('[style]').forEach((e) => { e.style.marginBottom = e.style.marginBottom && /px$/.test(e.style.marginBottom) && e.matches('.svf, div[style*="overflow-x"], svg, div[style*="dashed"], div[style*="flex-wrap"], section[style*="flex-wrap"]') ? '' : e.style.marginBottom; }); if (k.style && k.matches('.svf, div[style*="overflow-x"], svg, div[style*="dashed"], div[style*="flex-wrap"], section[style*="flex-wrap"]')) k.style.marginBottom = ''; return k.outerHTML; });
    }));
  }
  const head = new Set(parts[0].slice(0, 2));
  const out = parts[0].slice();
  for (let i = 1; i < parts.length; i++) for (const h of parts[i]) if (!head.has(h)) out.push(h);
  return out;
}

// Runs in the page: swap the page for the print layout and put every block on the grid.
function layout({ html, css, G }) {
  document.querySelectorAll('script, link[rel="stylesheet"], style').forEach((s) => s.remove());
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  document.body.innerHTML = '<div class="paper"></div><main class="pnb">' + html.join('\n') + '</main>';
  document.body.removeAttribute('style'); document.body.className = ''; document.documentElement.className = '';
  const nb = document.querySelector('.pnb');
  const isCard = (e) => e.matches('.svf, svg, div[style*="dashed"], div[style*="flex-wrap: wrap; gap: 24px"], section[style*="flex-wrap"], div[style*="FFF2A8"]');
  const isTable = (e) => e.matches('div[style*="overflow-x"]') || e.tagName === 'TABLE';
  // header block
  const hd = nb.firstElementChild;
  if (hd && hd.matches('div[style*="justify-content: space-between"]')) { hd.classList.add('flow'); const t = hd.querySelector('h2'); if (t) t.classList.add('title'); const s = hd.querySelector('span'); if (s) s.classList.add('course'); }
  const walk = (el) => { [...el.children].forEach((c) => {
    if (isTable(c)) { c.classList.add('tw'); return; }
    if (isCard(c)) { const w = document.createElement('div'); w.className = 'cw' + (c.matches('section[style*="flex-wrap"]') ? ' row' : ''); c.replaceWith(w); w.appendChild(c); return; }
    if (c.tagName === 'DIV' || c.tagName === 'SECTION') { c.classList.add('flow'); walk(c); }
  }); };
  walk(nb);
  nb.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; i.removeAttribute('loading'); });
}
function snap(G) {
  const up = (h) => Math.ceil((h - 0.3) / G) * G;
  document.querySelectorAll('.pnb .tw tr').forEach((r) => { r.style.height = ''; });
  document.querySelectorAll('.pnb .tw tr').forEach((r) => { r.style.height = up(r.getBoundingClientRect().height) + 'px'; });
  document.querySelectorAll('.pnb .cw').forEach((w) => { w.style.height = ''; const c = w.firstElementChild; const row = w.classList.contains('row'); const h = (c.offsetHeight || c.getBoundingClientRect().height) + (row ? G : 8); w.style.height = up(h + (row ? 0 : 6)) + 'px'; });
  // report anything in the flow that is off the grid
  const nb = document.querySelector('.pnb'); const top = nb.getBoundingClientRect().top; const bad = [];
  nb.querySelectorAll('p,h2,h3,.course,.cw,.tw').forEach((e) => { if (e.closest('.cw') && !e.classList.contains('cw') && !e.closest('.cw.row')) return; if (e.closest('table')) return; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); const a = (((r.top - (parseFloat(cs.top) || 0) - top) % G) + G) % G; const h = r.height % G;
    if (Math.min(a, G - a) > 0.6 || (!e.classList.contains('tw') && Math.min(h, G - h) > 0.6)) bad.push(e.tagName + '.' + e.className + ' off=' + a.toFixed(1) + ' h=' + r.height.toFixed(1) + ' ' + e.textContent.slice(0, 24)); });
  return { bad, lines: Math.round(nb.getBoundingClientRect().height / G) };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const bar = (l, r) => `<div style="width:100%;font-family:Arial,Helvetica,sans-serif;font-size:8px;color:#5B6676;padding:0 44px;display:flex;justify-content:space-between;align-items:center"><span>${l}</span><span>${r}</span></div>`;

(async () => {
  const pages = [];
  for (const c of fs.readdirSync(DIR)) { const d = path.join(DIR, c); if (!fs.statSync(d).isDirectory()) continue; for (const s of fs.readdirSync(d)) if (/^(chapter|atlas)-/.test(s) && fs.existsSync(path.join(d, s, 'index.html'))) pages.push('/' + c + '/' + s + '/'); }
  const list = pages.filter((p) => !FILT || p.includes(FILT)).sort();
  if (HTML_OUT) fs.mkdirSync(HTML_OUT, { recursive: true });
  const b = await chromium.launch();
  const report = []; let done = 0;
  const work = async (mine) => {
    const ctx = await b.newContext({ viewport: { width: 816, height: 1056 }, serviceWorkers: 'block' });
    const p = await ctx.newPage();
    for (const u of mine) {
      try {
        await p.emulateMedia({ media: 'screen' });
        await p.goto(BASE + u, { waitUntil: 'load' }); await p.waitForTimeout(250);
        const meta = await p.evaluate(() => { const a = [...document.querySelectorAll('.ch-files a[href$=".pdf"]')].find((x) => /notes/i.test(x.textContent)); const id = (window.DC_PAGE && window.DC_PAGE.identity) || {}; return { href: a ? new URL(a.href).pathname : '', course: id['statrn-course'] || '', chapter: id['statrn-chapter'] || '' }; });
        if (!meta.href) throw new Error('no notes link');
        const rel = decodeURIComponent(meta.href).replace(/^\//, '');
        const html = await collect(p);
        await p.evaluate(layout, { html, css: PRINT_CSS, G });
        await p.emulateMedia({ media: 'print' });
        await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))); });
        const r1 = await p.evaluate(snap, G); const r2 = await p.evaluate(snap, G);
        const dest = path.join(SRC, rel); fs.mkdirSync(path.dirname(dest), { recursive: true });
        await p.pdf({ path: dest, width: '816px', height: '1056px', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
          headerTemplate: bar(`<b style="color:#0F1B2D;font-size:9px">STAT-RN™</b>&nbsp; ${esc(meta.course)} · ${esc(meta.chapter)} notes`, 'statrneducation.com'),
          footerTemplate: bar('Study aid only, not medical advice. Use your facility’s lab ranges. NCLEX® is a registered trademark of NCSBN.', 'Page <span class="pageNumber"></span> of <span class="totalPages"></span>') });
        if (HTML_OUT) fs.writeFileSync(path.join(HTML_OUT, u.replace(/\//g, '_') + '.html'), await p.content());
        report.push({ u, rel, lines: r2.lines, bad: r2.bad });
        if (r2.bad.length) console.log('OFFGRID', u, r2.bad.slice(0, 4).join(' | '));
      } catch (e) { report.push({ u, error: String(e).slice(0, 200) }); console.log('ERROR', u, String(e).slice(0, 200)); }
      if (++done % 20 === 0) console.log('done', done, '/', list.length);
    }
    await ctx.close();
  };
  const K = 4; await Promise.all([...Array(K)].map((_, k) => work(list.filter((_, i) => i % K === k))));
  await b.close();
  // AP I has three duplicate "Notes-2" files linked from the course page: keep them identical to the chapter notes.
  for (const r of report) if (r.rel) { const two = path.join(SRC, r.rel.replace(/Notes\.pdf$/, 'Notes-2.pdf')); if (fs.existsSync(two)) fs.copyFileSync(path.join(SRC, r.rel), two); }
  fs.writeFileSync(path.join(__dirname, 'notespdf-report.json'), JSON.stringify(report, null, 1));
  const bad = report.filter((r) => r.error || (r.bad && r.bad.length));
  console.log(`notes PDFs written ${report.filter((r) => r.rel).length} of ${list.length}; with problems ${bad.length}`);
})();
