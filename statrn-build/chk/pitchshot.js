// Screenshots + overflow check of product pages (desktop, phone, dark).
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8958';
const out = process.argv[3] || '/tmp/claude-0/s/414127098523/scratchpad/pitch';
const ids = (process.argv[4] || 'disease,pharmguide').split(',');
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const id of ids) {
    for (const [tag, vp, dark] of [['desk', { width: 1280, height: 900 }, 0], ['phone', { width: 390, height: 844 }, 0], ['dark', { width: 1280, height: 900 }, 1], ['phonedark', { width: 390, height: 844 }, 1]]) {
      const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 2 });
      if (dark) await ctx.addInitScript(() => { try { localStorage.setItem('statrn-dark', '1'); } catch (e) {} });
      const pg = await ctx.newPage();
      const errs = [];
      pg.on('pageerror', (e) => errs.push(String(e).slice(0, 150)));
      await pg.goto(base + '/shop/' + id + '/', { waitUntil: 'networkidle' });
      await pg.waitForTimeout(1200);
      const info = await pg.evaluate(() => {
        const de = document.documentElement;
        const h1 = document.querySelector('h1');
        const col = h1 ? h1.parentElement : null;
        const txt = col ? col.innerText.split('\n').filter(Boolean).slice(0, 14) : [];
        const wide = [...document.querySelectorAll('main *, body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > de.clientWidth + 1; }).length;
        return { sw: de.scrollWidth, cw: de.clientWidth, wide, txt };
      });
      const over = info.sw > info.cw + 1;
      if (over || errs.length) bad++;
      console.log(id, tag, 'overflow', over, 'wideEls', info.wide, 'errors', errs.length, errs[0] || '');
      if (tag === 'desk') console.log('   ', info.txt.join(' | '));
      await pg.screenshot({ path: `${out}/${id}-${tag}.png`, clip: { x: 0, y: 0, width: vp.width, height: tag.startsWith('phone') ? 1900 : 900 }, fullPage: true });
      await ctx.close();
    }
  }
  await b.close();
  console.log(bad ? 'FAIL ' + bad : 'ALL PASS');
})();
