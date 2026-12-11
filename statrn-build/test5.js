const { chromium } = require('playwright');
const B = 'http://localhost:8768/';
const SH = '/tmp/claude-0/s/414127098523/scratchpad/shots5/';
require('fs').mkdirSync(SH, { recursive: true });
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
(async () => {
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));

  // public PDFs gone
  const pub = await page.request.get(B + 'files/ap-lab/STAT-RN%20A%26P%20I%20Lab%20Booklet.pdf');
  ok(pub.status() === 404, 'paid PDF not public (' + pub.status() + ')');

  // ready list
  const ready = await (await page.request.get(B + '.netlify/functions/checkout')).json();
  ok(JSON.stringify(ready.ready.sort()) === JSON.stringify(['ap1', 'ap2', 'apcards', 'apwork', 'b-aplab']), 'ready = ' + ready.ready.join(','));

  // product on sale vs not
  await page.goto(B + 'shop/ap1/');
  await page.getByRole('button', { name: /Check out now · \$12/ }).waitFor({ timeout: 5000 });
  ok(true, 'ap1 shows "Check out now · $12"');
  await page.goto(B + 'shop/disease/');
  await page.waitForTimeout(800);
  ok(await page.getByRole('button', { name: 'Checkout coming soon' }).count() > 0 && await page.getByRole('button', { name: /Check out now/ }).count() === 0, 'disease stays "coming soon" (price exists, no PDF)');

  // cart with two items -> one payment
  await page.evaluate(() => { localStorage.setItem('statrn-cart', JSON.stringify(['ap1', 'apcards'])); sessionStorage.clear(); });
  await page.goto(B + 'cart/');
  const btn = page.getByRole('button', { name: /^Check out · / });
  await btn.waitFor({ timeout: 5000 });
  ok(true, 'cart button: ' + (await btn.textContent()));
  await page.screenshot({ path: SH + 'cart.png' });
  await btn.click();
  await page.waitForURL(/order-complete/, { timeout: 10000 });
  await page.getByText('Your downloads are ready').waitFor({ timeout: 5000 });
  const names = await page.locator('#o-list li span').allTextContents();
  ok(names.join('|') === 'A&P I Lab Booklet|A&P Lab Practical Cards', 'order lists ' + names.join(', '));
  const left = await page.evaluate(() => localStorage.getItem('statrn-cart'));
  ok(left === '[]', 'cart cleared after purchase (' + left + ')');
  await page.screenshot({ path: SH + 'order.png' });
  const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('#o-list a').first().click()]);
  const p = await dl.path(); const head = require('fs').readFileSync(p).slice(0, 5).toString();
  ok(head === '%PDF-', 'download is a PDF: ' + dl.suggestedFilename());

  // can't download something not bought
  const sid = new URL(page.url()).searchParams.get('session_id');
  const steal = await page.request.get(B + '.netlify/functions/order?session_id=' + sid + '&id=apwork');
  ok(steal.status() === 403, 'unpaid file refused (' + steal.status() + ')');
  const fake = await page.request.get(B + '.netlify/functions/order?session_id=cs_test_nope&id=ap1');
  ok(fake.status() === 404, 'unknown order refused (' + fake.status() + ')');

  // bundle + item already in it -> clear error, no charge
  await page.evaluate(() => localStorage.setItem('statrn-cart', JSON.stringify(['b-aplab', 'ap1'])));
  await page.goto(B + 'cart/');
  await page.getByRole('button', { name: /^Check out · / }).click();
  const alert = page.getByRole('alert');
  await alert.waitFor({ timeout: 5000 });
  ok(/already includes/.test(await alert.textContent()), 'bundle overlap: ' + (await alert.textContent()));

  // mixed cart -> note names the item not on sale
  await page.evaluate(() => localStorage.setItem('statrn-cart', JSON.stringify(['ap2', 'disease'])));
  await page.goto(B + 'cart/');
  await page.waitForTimeout(800);
  ok(await page.getByText(/Not on sale yet: Disease Survival Guide/).count() > 0, 'mixed cart explains what is not on sale');
  await page.screenshot({ path: SH + 'cart-mixed.png' });

  ok(errs.length === 0, 'no console errors ' + errs.slice(0, 3).join(' | '));
  await br.close();
})();
