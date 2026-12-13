// Notebook grid check: every line of notes text starts on the 34px ruled grid, in every section of every chapter.
// usage: node chk/nbgrid.js <baseUrl> <siteDir> [filter]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const [B, DIR, FILT] = process.argv.slice(2);
const pages = []; for (const c of fs.readdirSync(DIR)) { const d = path.join(DIR, c); if (!fs.statSync(d).isDirectory()) continue; for (const s of fs.readdirSync(d)) if (/^(chapter|atlas)-/.test(s) && fs.existsSync(path.join(d, s, 'index.html'))) pages.push('/' + c + '/' + s + '/'); }
const list = pages.filter((p) => !FILT || p.includes(FILT)).sort(); const b = await chromium.launch(); let fails = 0, secs = 0, lines = 0; const errs = [];
const check = () => { const out = { n: 0, bad: [] }; document.querySelectorAll('.nb').forEach((nb) => { if (!nb.offsetHeight) return; const top = nb.getBoundingClientRect().top + parseFloat(getComputedStyle(nb).paddingTop); const seen = new Set();
  const tw = document.createTreeWalker(nb, NodeFilter.SHOW_TEXT); let t;
  while ((t = tw.nextNode())) { if (!t.nodeValue.trim()) continue; const pe = t.parentElement; if (pe.closest('.svf, table, svg, div[style*="dashed"], div[style*="FFF2A8"]')) continue; const blk = pe.closest('p,h2,h3,span[style*="font-size: 24px"]'); if (!blk) { out.bad.push('loose text "' + t.nodeValue.trim().slice(0, 30) + '"'); continue; } if (seen.has(blk)) continue; seen.add(blk);
    const r = blk.getBoundingClientRect(); const relTop = (r.top - (parseFloat(getComputedStyle(blk).top) || 0)) - top; out.n += Math.round(r.height / 34);
    const a = ((relTop % 34) + 34) % 34, h = r.height % 34; if (Math.min(a, 34 - a) > 0.75 || Math.min(h, 34 - h) > 0.75) out.bad.push(blk.tagName + ' off=' + a.toFixed(1) + ' h=' + r.height.toFixed(1) + ' "' + blk.textContent.slice(0, 28) + '"'); }
  if (nb.scrollWidth > nb.clientWidth + 1) out.bad.push('notebook wider than its box'); }); return out; };
const work = async (w) => { const ctx = await b.newContext({ viewport: { width: w, height: 900 } }); const p = await ctx.newPage();
  for (const u of list) { try { await p.goto(B + u, { waitUntil: 'load' }); await p.waitForTimeout(350); const n = await p.locator('.sec-tabs button').count();
      for (let i = 0; i < Math.max(n, 1); i++) { if (n) { await p.locator('.sec-tabs button').nth(i).click(); } await p.waitForTimeout(140); await p.evaluate(() => Promise.race([new Promise((r) => setTimeout(r, 6000)), Promise.all([...document.querySelectorAll('.nb img')].filter((i) => !i.complete).map((i) => new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); })))])); await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const r = await p.evaluate(check); secs++; lines += r.n; if (r.bad.length) { fails++; errs.push(`${u} w${w} sec${i + 1}: ${r.bad.slice(0, 3).join(' | ')}`); } } } catch (e) { fails++; errs.push(u + ' w' + w + ' ERROR ' + String(e).slice(0, 120)); } }
  await ctx.close(); };
await Promise.all([390, 1280, 820].map(work)); await b.close();
errs.slice(0, 40).forEach((e) => console.log('FAIL', e)); console.log(`pages ${list.length} x 3 widths, sections checked ${secs}, text lines ${lines}, FAIL ${fails}`); console.log(fails ? 'NOT PASS' : 'ALL PASS'); })();
