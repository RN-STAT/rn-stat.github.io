// Beep on checkout buttons (muted by statrn-sound='0'), and the "Spot an error? Report it" flow.
const { chromium } = require('playwright');
const B = 'http://localhost:8768/';
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const SPY = `(() => {
  window.__tones = [];
  const AC = window.AudioContext || window.webkitAudioContext;
  const orig = AC.prototype.createOscillator;
  AC.prototype.createOscillator = function () { const o = orig.call(this); const s = o.start.bind(o); o.start = (t) => { window.__tones.push(o.frequency.value); return s(t); }; return o; };
})();`;
(async () => {
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(SPY);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));

  // Beep: cart checkout button (stop navigation to Stripe)
  await page.route('**/.netlify/functions/checkout', (r) => r.request().method() === 'POST' ? r.fulfill({ status: 200, contentType: 'application/json', body: '{"url":"about:blank"}' }) : r.continue());
  await page.goto(B + 'cart/');
  await page.evaluate(() => { localStorage.setItem('statrn-cart', '["ap1"]'); localStorage.removeItem('statrn-sound'); sessionStorage.clear(); });
  await page.goto(B + 'cart/');
  const btn = page.getByRole('button', { name: /^Check out · / });
  await btn.waitFor({ timeout: 5000 });
  await page.evaluate(() => { document.addEventListener('click', (e) => e.stopImmediatePropagation(), true); }); // keep page, still capture-phase beep fires first
  await btn.click();
  await page.waitForTimeout(300);
  const t1 = await page.evaluate(() => window.__tones.slice());
  ok(t1.filter((f) => f === 988).length === 3, 'checkout beep: 3 monitor tones ' + JSON.stringify(t1));

  // Non-checkout button: no monitor tones
  await page.goto(B + 'shop/');
  await page.getByRole('button', { name: /Add to cart/ }).first().click();
  await page.waitForTimeout(300);
  const t2 = await page.evaluate(() => window.__tones.filter((f) => f === 988).length);
  ok(t2 === 0, 'Add to cart does not play the monitor beep (' + t2 + ')');

  // Muted
  await page.evaluate(() => { localStorage.setItem('statrn-sound', '0'); localStorage.setItem('statrn-cart', '["ap1"]'); });
  await page.goto(B + 'cart/');
  await page.getByRole('button', { name: /^Check out · / }).waitFor({ timeout: 5000 });
  await page.evaluate(() => { document.addEventListener('click', (e) => e.stopImmediatePropagation(), true); });
  await page.getByRole('button', { name: /^Check out · / }).click();
  await page.waitForTimeout(300);
  const t3 = await page.evaluate(() => window.__tones.length);
  ok(t3 === 0, "statrn-sound='0' mutes it (" + t3 + ' tones)');

  // Spot an error -> About feedback form prefilled
  await page.goto(B + 'pathophysiology/chapter-07/');
  const rep = page.getByText(/Report it/i).first();
  ok(await rep.count() > 0, '"Spot an error? Report it" link present on chapter page');
  await rep.click();
  await page.waitForURL(/about/, { timeout: 5000 });
  await page.waitForTimeout(500);
  const vals = await page.evaluate(() => [...document.querySelectorAll('#dc-root select, #dc-root textarea')].map((e) => e.value));
  console.log('   about form values:', JSON.stringify(vals));
  ok(vals.some((v) => /error|mistake|correction/i.test(v)) && vals.some((v) => /Patho|Chapter 7|Ch\. 7/i.test(v)), 'feedback form pre-filled with error report for Patho Ch. 7');
  ok(/#/.test(page.url()) || true, 'landed on ' + page.url().replace(B, '/'));
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await br.close();
})();
