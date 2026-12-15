const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const mode = process.argv[2] || 'preview';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1760, height: 1400 }, deviceScaleFactor: mode === 'preview' ? 1 : 3 });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file://' + path.join(__dirname, 'stickers.html'));
  await p.evaluate(async () => { await Promise.all(['700 20px SG', '700 20px Caveat', '700 20px Inter'].map(f => document.fonts.load(f))); await document.fonts.ready; });
  if (mode === 'preview') {
    await p.evaluate(() => { document.body.style.background = '#DCE2EA'; });
    await p.screenshot({ path: 'all.png', fullPage: true });
  } else {
    const dir = mode === 'print' ? 'png-print' : 'png';
    fs.mkdirSync(dir, { recursive: true });
    if (mode === 'print') await p.evaluate(() => document.body.classList.add('print'));
    for (let i = 1; i <= 12; i++) {
      const id = 's' + String(i).padStart(2, '0');
      await p.locator('#' + id).screenshot({ path: `${dir}/${id}.png`, omitBackground: true });
    }
  }
  console.log('errors', JSON.stringify(errs));
  await b.close();
})();
