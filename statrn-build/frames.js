// Buyer's path, one screenshot per step (local copy, fake Stripe).
const { chromium } = require('playwright');
const B = 'http://localhost:8768/';
const OUT = '/home/user/rn-stat.github.io/checkout-frames/';
require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const shot = (n) => page.screenshot({ path: OUT + n + '.png' });
  const mark = (loc) => loc.evaluate((el) => { el.style.outline = '4px solid #F5B700'; el.style.outlineOffset = '4px'; });

  await page.goto(B + 'shop/');
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await page.goto(B + 'shop/');
  const card = page.getByRole('button', { name: /Add to cart/ }).nth(2); // A&P I Lab Booklet card
  await card.scrollIntoViewIfNeeded(); await page.evaluate(() => window.scrollBy(0, 250));
  await mark(card); await page.waitForTimeout(400); await shot('1-shop-add-to-cart');
  await card.click();

  await page.goto(B + 'shop/apcards/');
  const buy = page.getByRole('button', { name: /Check out now/ });
  await buy.waitFor(); await mark(page.getByRole('button', { name: /Add to cart/ }).first());
  await page.waitForTimeout(400); await shot('2-product-page');
  await page.getByRole('button', { name: /Add to cart/ }).first().click();

  await page.goto(B + 'cart/');
  const co = page.getByRole('button', { name: /^Check out · / });
  await co.waitFor(); await mark(co); await page.waitForTimeout(400); await shot('3-cart-one-payment');

  // Stripe's own page can't be shown here: draw a labeled stand-in frame.
  await page.setContent(`<body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#F6F9FC;font-family:Inter,system-ui,sans-serif">
  <div style="max-width:640px;padding:40px;border:2px dashed #9AA7B8;border-radius:16px;background:#fff;text-align:center;color:#0F1B2D">
  <p style="margin:0 0 8px;font-size:14px;font-weight:700;letter-spacing:1.5px;color:#635BFF">STRIPE CHECKOUT (STRIPE'S OWN PAGE)</p>
  <h1 style="margin:0 0 16px;font-size:34px">Buyer pays $26 once</h1>
  <p style="margin:0;font-size:18px;line-height:1.6;color:#3A4657">Stripe shows both items, the total, and the card form.<br>Your site never sees the card number.<br><br>This frame is a stand-in: the real page needs your Stripe account.</p></div></body>`);
  await shot('4-stripe-pays');

  await page.goto(B + 'cart/');
  await page.getByRole('button', { name: /^Check out · / }).click();
  await page.waitForURL(/order-complete/); await page.getByText('Your downloads are ready').waitFor();
  await mark(page.locator('#o-list')); await page.waitForTimeout(400); await shot('5-order-downloads');

  await page.goto(B + 'shop/disease/');
  await page.getByRole('button', { name: 'Checkout coming soon' }).waitFor();
  await mark(page.getByRole('button', { name: 'Checkout coming soon' }).locator('xpath=..'));
  await page.waitForTimeout(400); await shot('6-not-on-sale-yet');
  await br.close();
})();
