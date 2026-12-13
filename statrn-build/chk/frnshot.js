const { chromium } = require('playwright');
const out = process.argv[2];
(async () => {
  const b = await chromium.launch();
  for (const dark of [0, 1]) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    if (dark) await ctx.addInitScript(() => { try { localStorage.setItem('statrn-dark', '1'); } catch (e) {} });
    const pg = await ctx.newPage();
    await pg.goto((process.argv[3] || 'https://www.statrneducation.com') + '/future-rn/', { waitUntil: 'networkidle' }); await pg.waitForTimeout(1500);
    const el = pg.getByText('Put your name on the badge').first(); await el.scrollIntoViewIfNeeded();
    const box = await el.boundingBox();
    await pg.screenshot({ path: `${out}/frn-${dark ? 'dark' : 'light'}.png`, fullPage: true, clip: { x: 0, y: Math.max(0, box.y + (await pg.evaluate(() => scrollY)) - 1300), width: 390, height: 1500 } });
    await ctx.close();
  }
  await b.close();
})();
