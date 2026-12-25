// node tools/tod.js   A first visit opens on a scene that fits the hour on the student's own device; a returning student keeps the last scene;
// a saved scene that is no longer here falls back to the hour. Start srv.js first (PORT for another port).
const { chromium, devices } = require('playwright'), U = 'http://localhost:' + (process.env.PORT || 8123) + '/zen/';
const DAY = ['golden water', 'sunset shore'], NIGHT = ['moonrise meadow', 'northern lights', 'fireplace', '3 a.m. window'];
(async () => {
  const b = await chromium.launch(), out = []; let bad = 0;
  const visit = async (h, saved) => {
    const c = await b.newContext({ ...devices['iPhone 13'], serviceWorkers: 'block' }), errs = [];
    await c.route(/analytics/, r => r.fulfill({ contentType: 'text/javascript', body: '' }));
    if (saved) await c.addInitScript(s => localStorage.setItem('statrn-zen-view', s), saved);
    const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.clock.install({ time: new Date(2026, 11, 25, h, 10) }); await p.clock.resume(); await p.goto(U); await p.waitForTimeout(500);
    const v = await p.evaluate(() => document.documentElement.getAttribute('data-scene')); await c.close();
    if (errs.length) { bad++; out.push('ERR ' + h + ' ' + errs.join('|')); }
    return v;
  };
  for (const [h, want] of [[7, DAY], [13, DAY], [18, DAY], [21, NIGHT.slice(0, 3)], [23, NIGHT], [3, NIGHT]]) {
    const seen = new Set(); for (let i = 0; i < 6; i++) { const v = await visit(h); seen.add(v); if (!want.includes(v)) { bad++; out.push(`FAIL ${h}:00 got ${v}`); } }
    out.push(`${h}:00 -> ${[...seen].join(', ')}`);
  }
  const back = await visit(7, 'fireplace'), gone = await visit(13, 'sea cliff');
  if (back !== 'fireplace' || !DAY.includes(gone)) bad++;
  out.push('returning at 7:00 with fireplace saved -> ' + back, 'a saved scene that is gone, at 13:00 -> ' + gone, bad ? bad + ' FAILED' : 'all passed');
  console.log(out.join('\n')); await b.close(); process.exit(bad ? 1 : 0);
})();
