const { chromium } = require('playwright');
const B = 'http://localhost:8768/';
(async () => {
  const br = await chromium.launch(); const page = await br.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(B);
  await page.getByRole('button', { name: /^Courses/ }).first().click();
  await page.waitForTimeout(300);
  const items = await page.evaluate(() => [...document.querySelectorAll('#dc-root header [role="menuitem"], #dc-root header [role="menu"] button, #dc-root header [role="menu"] a, #dc-root header ul button')].map((e) => e.textContent.trim().replace(/\s+/g, ' ')));
  console.log('menu items:', items.length, items.join(' | ').slice(0, 400));
  await page.getByText('Critical Care', { exact: false }).first().click();
  await page.waitForTimeout(800);
  console.log('after click:', page.url().replace(B, '/'));
  await br.close();
})();
