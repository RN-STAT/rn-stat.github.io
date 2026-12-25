const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); const out = [];
  for (const [h, want] of [[7, ['shoreline bench','flower hills','sea cliff']], [13, ['jungle beach','red wall and cat','sea cliff']], [18, ['golden water','sunset shore','white house']], [23, ['moonrise meadow','stone house by the sea','northern lights','fireplace']], [3, ['moonrise meadow','stone house by the sea','northern lights','fireplace']]]) {
    const seen = new Set();
    for (let i = 0; i < 6; i++) {
      const c = await b.newContext({ ...devices['iPhone 13'], serviceWorkers:'block' }); await c.route(/analytics/,r=>r.fulfill({contentType:'text/javascript',body:''})); const p = await c.newPage(); const errs = [];
      p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
      await p.clock.install({ time: new Date(2026, 11, 25, h, 10) }); await p.clock.resume();
      await p.goto('http://localhost:8123/zen/'); await p.waitForTimeout(1500);
      await p.locator('#begin, button:has-text("Begin")').first().click(); await p.waitForTimeout(1200); await p.evaluate(() => document.getElementById('next').click()); await p.waitForTimeout(3500); await p.evaluate(() => document.getElementById('prev').click()); await p.waitForTimeout(600);
      const lab = await p.evaluate(() => document.getElementById('live').textContent.replace('Scene: ','')); const v = {'Clear breath sounds':'sea cliff','Bench break, finally':'shoreline bench','Moonrise after the NCLEX':'moonrise meadow','Full bloom, full pass':'flower hills','Charted and off to the beach':'jungle beach','Golden hour, vitals stable':'golden water','Clocked out at the shore':'sunset shore','The unit cat on break':'red wall and cat','Home after a 12':'white house','Quiet as a 3 a.m. unit':'stone house by the sea','Northern lights, no alarms':'northern lights','Warm blankets, no call lights':'fireplace'}[lab] || lab;
      seen.add(v); if (errs.length) out.push('ERR ' + h + ' ' + errs.join('|'));
      if (!want.includes(v)) out.push(`FAIL ${h}:00 got ${v}`);
      await c.close();
    }
    out.push(`${h}:00 -> ${[...seen].join(', ')}`);
  }
  // returning student keeps last scene
  const c = await b.newContext({ ...devices['iPhone 13'], serviceWorkers:'block' }); await c.route(/analytics/,r=>r.fulfill({contentType:'text/javascript',body:''})); const p = await c.newPage();
  await p.clock.install({ time: new Date(2026, 11, 25, 7, 10) }); await p.clock.resume();
  await p.goto('http://localhost:8123/zen/'); await p.evaluate(() => localStorage.setItem('statrn-zen-view', 'fireplace'));
  await p.reload(); await p.waitForTimeout(1500); await p.locator('#begin, button:has-text("Begin")').first().click(); await p.waitForTimeout(1200); await p.evaluate(() => document.getElementById('next').click()); await p.waitForTimeout(3500); await p.evaluate(() => document.getElementById('prev').click()); await p.waitForTimeout(600);
  out.push('returning at 7:00 with fireplace saved -> ' + await p.evaluate(() => document.getElementById('live').textContent));
  console.log(out.join('\n')); await b.close();
})();
