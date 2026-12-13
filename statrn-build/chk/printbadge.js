const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const ctx = await b.newContext();
 await ctx.addInitScript(() => { localStorage.setItem('statrn-dark', '1'); });
 const pg = await ctx.newPage(); await pg.goto((process.argv[2] || 'http://localhost:8958') + '/future-rn/', { waitUntil: 'networkidle' });
 await pg.emulateMedia({ media: 'print' });
 console.log('print filter:', await pg.evaluate(() => getComputedStyle(document.getElementById('rn-badge')).filter), '| html:', await pg.evaluate(() => getComputedStyle(document.documentElement).filter));
 await pg.emulateMedia({ media: 'screen' });
 console.log('screen filter:', await pg.evaluate(() => getComputedStyle(document.getElementById('rn-badge')).filter));
 await b.close(); })();
