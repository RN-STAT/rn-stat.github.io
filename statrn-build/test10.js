const { chromium } = require('playwright');
const B = 'http://localhost:8769/';
(async () => {
  const br = await chromium.launch(); const page = await br.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(B, { waitUntil: 'networkidle' });
  await page.getByRole('link', { name: /^donate$/i }).first().click(); await page.waitForURL(/donate\//);
  console.log('header Donate ->', page.url().slice(B.length));
  await page.getByRole('button', { name: /monthly/i }).first().click().catch(() => {});
  const cta = await page.$$eval('a[href*="squarespace"]', a => a.map(x => x.textContent.trim() + ' | ' + x.getAttribute('href')));
  console.log('cta', cta, '| stripe text:', await page.locator('text=Stripe').count(), '| errs', errs);
  await page.screenshot({ path: '/tmp/claude-0/s/414127098523/scratchpad/shots10-donate.png' });
  const ph = await br.newPage({ viewport: { width: 390, height: 844 } }); await ph.goto(B + 'donate/', { waitUntil: 'networkidle' });
  console.log('phone width', await ph.evaluate(() => document.documentElement.scrollWidth));
  await br.close();
})();
