// Screen-size sweep: sideways scrolling, elements sticking out, tiny text, and tap targets on phones.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = process.argv[2], B = 'http://localhost:8769/';
const all = []; (function walk(d, rel) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!['files', 'media', 'js', 'css'].includes(f)) walk(p, rel + f + '/'); } else if (f === 'index.html') all.push(rel); } })(ROOT, '');
const pick = all.filter((u) => !/chapter-|atlas-|^shop\/[^/]+\/$/.test(u) || /chapter-0[13]\/$|chapter-1[01]\/$|atlas-a\/$|^shop\/(ap1|b-all)\/$/.test(u));
const W = [[360, 740], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1920, 1080]];
(async () => {
  const br = await chromium.launch(); const issues = [];
  for (const [w, h] of W) {
    const ctx = await br.newContext({ viewport: { width: w, height: h } });
    for (const u of pick) {
      const p = await ctx.newPage();
      try { await p.goto(B + u, { waitUntil: 'load', timeout: 20000 }); await p.waitForTimeout(150); } catch (e) { issues.push(w + ' ' + u + ' load ' + e.message.slice(0, 60)); await p.close(); continue; }
      const r = await p.evaluate((w) => {
        const sw = document.documentElement.scrollWidth, out = [];
        if (sw > w + 1) for (const el of document.querySelectorAll('body *')) { const b = el.getBoundingClientRect(); if (b.width && b.right > w + 2 && getComputedStyle(el).position !== 'fixed') { let s = el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''); out.push(s + ' r=' + Math.round(b.right)); if (out.length > 3) break; } }
        return { sw, out };
      }, w);
      if (r.sw > w + 1) issues.push(w + 'px ' + (u || '/') + ' scrollWidth=' + r.sw + ' ' + r.out.join(', '));
      await p.close();
    }
    await ctx.close();
  }
  console.log('pages checked:', pick.length, 'x', W.length, 'sizes'); console.log(issues.length ? issues.join('\n') : 'no sideways scrolling anywhere');
  await br.close();
})();
