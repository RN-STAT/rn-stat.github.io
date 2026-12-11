// On-site checkout: Buy -> /checkout/ (Stripe form inside the site) -> order page with the thank-you note.
const { chromium } = require('playwright');
const B = 'http://localhost:8768/';
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const STUB = `window.Stripe = function (pk) { return { initEmbeddedCheckout: function (o) { return o.fetchClientSecret().then(function (cs) {
  return { mount: function (sel) { var el = document.querySelector(sel); el.setAttribute('data-pk', pk); el.setAttribute('data-cs', cs);
    var b = document.createElement('button'); b.textContent = 'Fake Stripe: Pay'; b.onclick = function () { location.href = '/order-complete/?session_id=' + cs.split('_secret')[0]; }; el.appendChild(b); } }; }); } }; };`;
(async () => {
  const br = await chromium.launch(); const ctx = await br.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('https://js.stripe.com/**', (r) => r.fulfill({ contentType: 'application/javascript', body: STUB }));
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(B + 'shop/ap1/');
  const btn = page.getByRole('button', { name: /Check out now · \$12/ }); await btn.waitFor({ timeout: 5000 }); await btn.click();
  await page.waitForURL(/\/checkout\/$/, { timeout: 8000 }); ok(true, 'stays on the site: ' + page.url().slice(B.length));
  await page.locator('#pay button').waitFor({ timeout: 5000 });
  ok(await page.locator('#pay').getAttribute('data-pk') === 'pk_test_fake', 'form mounted with the publishable key');
  ok(/You’ll get your downloads/.test(await page.locator('#c-msg').textContent()), 'status: ' + await page.locator('#c-msg').textContent());
  await page.screenshot({ path: '/tmp/claude-0/s/414127098523/scratchpad/shot-checkout.png', fullPage: true });
  // reload makes a fresh session instead of reusing the old one
  await page.reload(); await page.locator('#pay button').waitFor({ timeout: 5000 }); ok(true, 'reload re-creates the payment form');
  await page.locator('#pay button').click();
  await page.waitForURL(/order-complete/); await page.locator('#o-list a').first().waitFor({ timeout: 8000 });
  ok(await page.locator('#o-title').textContent() === 'You did it! Your downloads are ready.', 'order title');
  ok(await page.locator('#o-heart').isVisible() && await page.locator('#o-pun').isVisible(), 'heartfelt note and pun shown');
  ok(/until \w+ \d+, \d{4}/.test(await page.locator('#o-note').textContent()), 'note: ' + (await page.locator('#o-note').textContent()).slice(0, 120));
  await page.screenshot({ path: '/tmp/claude-0/s/414127098523/scratchpad/shot-order.png', fullPage: true });
  const w = await page.evaluate(() => document.documentElement.scrollWidth); ok(w <= 390, 'phone width ' + w);
  ok(!errs.length, 'no page errors ' + errs.join(' | '));
  await br.close();
})();
