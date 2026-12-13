const { chromium } = require('playwright');
const base = process.argv[2], out = process.argv[3];
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const [tag, vp, dark] of [['desk', { width: 1280, height: 900 }, 0], ['phone', { width: 390, height: 844 }, 0], ['dark', { width: 1280, height: 900 }, 1]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 2 });
    if (dark) await ctx.addInitScript(() => { try { localStorage.setItem('statrn-dark', '1'); } catch (e) {} });
    const pg = await ctx.newPage(); const errs = [];
    pg.on('pageerror', (e) => errs.push(String(e).slice(0, 150)));
    await pg.goto(base + '/about/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(1000);
    const h = pg.locator('h2', { hasText: "I'm Kris" }).first();
    const txt = await h.innerText(); await h.scrollIntoViewIfNeeded();
    const over = await pg.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    if (over || errs.length || !/with a K\./.test(txt)) bad++;
    console.log(tag, JSON.stringify(txt), 'overflow', over, 'errors', errs.length);
    const box = await h.boundingBox();
    await pg.screenshot({ path: `${out}/about-${tag}.png`, clip: { x: 0, y: Math.max(0, box.y - 260), width: vp.width, height: Math.min(700, vp.height) } });
    await ctx.close();
  }
  await b.close(); console.log(bad ? 'FAIL ' + bad : 'ALL PASS');
})();
