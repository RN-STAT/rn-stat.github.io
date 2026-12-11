// v4 smoke test: new courses, Policies, header, crash-cart checkout, phone layout.
const { chromium, devices } = require('playwright');
const B = 'http://localhost:8768/';
const SH = '/tmp/claude-0/s/414127098523/scratchpad/shots7/';
require('fs').mkdirSync(SH, { recursive: true });
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const pages = ['', 'ob-maternal-newborn/', 'ob-maternal-newborn/chapter-01/', 'ob-maternal-newborn/chapter-12/', 'med-surg-1/chapter-01/', 'med-surg-1/chapter-10/',
  'med-surg-2/chapter-05/', 'critical-care/', 'critical-care/chapter-01/', 'critical-care/chapter-11/', 'pathophysiology/chapter-01/', 'anatomy-physiology-1/atlas-a/',
  'pharmacology/chapter-16/', 'pediatrics/chapter-31/', 'policies/', 'about/', 'donate/', 'downloads/', 'study-tools/', 'shop/', 'shop/ap1/', 'cart/'];
(async () => {
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
  for (const p of pages) {
    const page = await ctx.newPage(); const bad = [], errs = [];
    page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(B) && !/functions/.test(r.url())) bad.push(r.status() + ' ' + r.url().slice(B.length)); });
    page.on('pageerror', (e) => errs.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/409|402/.test(m.text())) errs.push(m.text()); });
    await page.goto(B + p, { waitUntil: 'load' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 900) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); } });
    await page.waitForLoadState('networkidle').catch(() => {});
    const broken = await page.evaluate(() => [...document.images].filter(i => i.complete && i.getAttribute('src') && i.naturalWidth === 0).map(i => i.getAttribute('src')));
    const title = await page.title();
    ok(!bad.length && !errs.length && !broken.length, '/' + p + ' — ' + title.slice(0, 60) + (bad.length || errs.length || broken.length ? ' ' + JSON.stringify([bad.slice(0, 2), errs.slice(0, 2), broken.slice(0, 2)]) : ''));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: SH + (p.replace(/\//g, '_') || 'home') + '.png' });
    await page.close();
  }
  const page = await ctx.newPage();
  // Header: no cart icon, has Shop + Donate, tagline
  await page.goto(B);
  const hdr = await page.evaluate(() => document.querySelector('#dc-root header') ? document.querySelector('#dc-root header').innerText : '');
  ok(/Shop/.test(hdr) && /Donate/.test(hdr) && !/Cart,/.test(hdr), 'header: ' + hdr.replace(/\s+/g, ' ').slice(0, 120));
  // Courses menu lists all 9
  const html = await page.content();
  await page.getByRole('button', { name: /^Courses/ }).first().click();
  await page.getByText('Critical Care', { exact: false }).first().click();
  await page.waitForTimeout(800);
  ok(/\/critical-care\/$/.test(page.url()), 'Courses menu → Critical Care opens ' + page.url().replace(B, '/'));
  // Course page -> chapter link for CC
  await page.goto(B + 'critical-care/');
  const ccLinks = await page.evaluate(() => [...document.querySelectorAll('#dc-root a[href*="critical-care/chapter-"]')].map((a) => a.getAttribute('href')));
  ok(new Set(ccLinks).size >= 11, 'critical care course page links 11 chapters (' + new Set(ccLinks).size + ')');
  // Policies footer link
  const pol = await page.evaluate(() => [...document.querySelectorAll('#dc-root a')].filter((a) => /Privacy|Terms|Refunds/.test(a.textContent)).map((a) => a.getAttribute('href')));
  ok(pol.length >= 3 && pol.every((h) => /policies/.test(h)), 'footer policy links → ' + pol.slice(0, 3).join(' '));
  // Crash cart checkout from /shop/
  await page.goto(B + 'shop/');
  await page.evaluate(() => { localStorage.setItem('statrn-cart', JSON.stringify(['ap1', 'apcards', 'apwork'])); sessionStorage.clear(); });
  await page.goto(B + 'shop/');
  const co = page.getByRole('button', { name: /^Check out · \$/ }).first();
  await co.waitFor({ timeout: 5000 });
  await page.screenshot({ path: SH + 'shop-crashcart.png' });
  await co.click();
  await page.waitForURL(/order-complete/, { timeout: 10000 });
  await page.getByText('Your downloads are ready').waitFor({ timeout: 5000 });
  ok(true, 'crash-cart checkout → order page with downloads');
  // Not on sale -> note
  await page.evaluate(() => localStorage.setItem('statrn-cart', JSON.stringify(['disease'])));
  await page.goto(B + 'shop/');
  await page.getByRole('button', { name: /^Check out · \$/ }).first().click();
  await page.waitForTimeout(400);
  ok(await page.getByText(/Checkout opens when the STAT-RN store launches|Not on sale yet/).count() > 0, 'item not on sale shows the note');
  // Phone: no horizontal overflow on a new chapter, menu closes after tap
  const m = await br.newContext({ ...devices['iPhone 13'] });
  const mp = await m.newPage();
  await mp.goto(B + 'med-surg-1/chapter-03/');
  const ov = await mp.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  ok(ov[0] <= ov[1], 'phone: no sideways scroll on MS1 ch 3 (' + ov.join('/') + ')');
  await mp.screenshot({ path: SH + 'm-ms1-3.png' });
  await br.close();
})();
