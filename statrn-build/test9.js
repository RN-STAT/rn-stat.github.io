// Shop hidden: pages load clean, no Shop in header or home, Courses menu works.
const { chromium } = require('playwright');
const B = 'http://localhost:8769/';
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const pages = ['', 'critical-care/', 'critical-care/chapter-11/', 'med-surg-1/chapter-03/', 'ob-maternal-newborn/chapter-01/', 'policies/', 'about/', 'downloads/', 'study-tools/', 'pharmacology/chapter-16/'];
(async () => {
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
  for (const p of pages) {
    const page = await ctx.newPage(); const bad = [], errs = [];
    page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(B)) bad.push(r.status() + ' ' + r.url().slice(B.length)); });
    page.on('pageerror', (e) => errs.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(B + p, { waitUntil: 'networkidle' });
    const shopText = await page.evaluate(() => [...document.querySelectorAll('header a, main a')].filter(a => /shop|cart|donate/i.test(a.getAttribute('href') || '') || /^\s*(shop|donate)\b/i.test(a.textContent)).map(a => a.textContent.trim() + ' ' + a.getAttribute('href')));
    ok(!bad.length && !errs.length && !shopText.length, '/' + p + (bad.length ? ' bad:' + bad : '') + (errs.length ? ' errs:' + errs.slice(0, 2) : '') + (shopText.length ? ' shop links:' + shopText : ''));
    if (p === '') {
      ok(!(await page.$('#shop')), 'home has no shop section');
      await page.screenshot({ path: '/tmp/claude-0/s/414127098523/scratchpad/shots9-home.png' });
      const cm = page.getByRole('button', { name: /courses/i }).first();
      await cm.click(); await page.getByRole('link', { name: /critical care/i }).first().click();
      await page.waitForURL(/critical-care\//); ok(true, 'Courses menu -> Critical Care');
    }
    await page.close();
  }
  const ph = await br.newPage({ viewport: { width: 390, height: 844 } });
  await ph.goto(B, { waitUntil: 'networkidle' });
  const w = await ph.evaluate(() => document.documentElement.scrollWidth); ok(w <= 390, 'phone home width ' + w);
  await br.close();
})();
