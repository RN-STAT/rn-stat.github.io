const { chromium } = require('playwright');
(async () => {
  const br = await chromium.launch();
  for (const n of process.argv.slice(2)) {
    const p = await br.newPage();
    await p.goto('file://' + '/tmp/claude-0/s/414127098523/scratchpad/bk' + '/' + n + '.html', { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: '/tmp/claude-0/s/414127098523/scratchpad/bk/' + n + '.pdf', preferCSSPageSize: true, printBackground: true });
    const over = await p.evaluate(() => [...document.querySelectorAll('.pg')].map((pg, i) => { const f = pg.querySelector('.foot').getBoundingClientRect().top; const els=[...pg.querySelectorAll('.score,.key,.stations,.trap,table,.row')]; const m = Math.max(...els.map(e => e.getBoundingClientRect().bottom)); return m > f - 4 ? i + ':' + Math.round(m - f) : null; }).filter(Boolean));
    console.log(n, 'overflow:', over);
  }
  await br.close();
})();
