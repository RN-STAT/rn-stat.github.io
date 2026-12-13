// TikTok launch video: frame-by-frame capture of the live site on a phone-size screen (1080x1920).
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const B = 'https://www.statrneducation.com', OUT = path.join(__dirname, 'frames'), FPS = 30;
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
let n = 0; const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
  const p = await c.newPage();
  const cap = async (html, pos) => p.evaluate(([html, pos]) => {
    let s = document.getElementById('tt-style'); if (!s) { s = document.createElement('style'); s.id = 'tt-style'; s.textContent = '#tt-cap{position:fixed;left:18px;right:44px;z-index:2147483647;pointer-events:none;display:flex;flex-direction:column;align-items:flex-start;gap:6px;font-family:inherit}#tt-cap span{background:#0B1220;color:#fff;font-weight:800;font-size:23px;line-height:1.22;padding:7px 12px 8px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.28);letter-spacing:-.01em}#tt-cap span.y{background:#FFD84D;color:#0B1220}#tt-cap span.r{background:#C8102E}html{scroll-behavior:auto!important}'; document.head.appendChild(s); }
    let d = document.getElementById('tt-cap'); if (!d) { d = document.createElement('div'); d.id = 'tt-cap'; document.body.appendChild(d); }
    d.style.fontFamily = window.__ttf || (window.__ttf = getComputedStyle(document.querySelector('h1')).fontFamily); d.style.top = pos === 'low' ? '' : '92px'; d.style.bottom = pos === 'low' ? '190px' : ''; d.innerHTML = html; }, [html, pos || 'top']);
  const pop = (i) => p.evaluate((i) => { const d = document.getElementById('tt-cap'); if (!d) return; const k = Math.min(1, i / 5); d.style.opacity = k; d.style.transform = `translateY(${(1 - k) * 10}px) scale(${0.94 + 0.06 * k})`; d.style.transformOrigin = 'left top'; }, i);
  const shot = async () => { await p.screenshot({ path: path.join(OUT, 'f' + String(n++).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 93 }); };
  // run a scene: frames, optional scroll (element selector or window) from y0 to y1, caption changes at given frames
  const scene = async (frames, { y0 = 0, y1 = 0, sel = null, caps = {}, pos } = {}) => { let last = 0;
    for (let i = 0; i < frames; i++) { if (caps[i]) { await cap(caps[i], pos); last = i; }
      const y = y0 + (y1 - y0) * ease(i / Math.max(1, frames - 1));
      await p.evaluate(([sel, y]) => { const e = sel ? document.querySelector(sel) : null; if (e) e.scrollTop = y; else window.scrollTo(0, y); }, [sel, y]);
      await pop(i - last); await shot(); } };
  const L = (...a) => a.map((x) => (Array.isArray(x) ? `<span class="${x[1]}">${x[0]}</span>` : `<span>${x}</span>`)).join('');

  // 1. hook on the home page
  await p.goto(B + '/', { waitUntil: 'load' }); await p.waitForTimeout(2500);
  await scene(96, { y0: 0, y1: 70, caps: { 0: L('POV: you found', ['FREE notes 🩺', 'y'], 'for every nursing course') } });

  // 2. chapter notes
  await p.goto(B + '/pediatrics/chapter-05/', { waitUntil: 'load' }); await p.waitForTimeout(3000);
  const top = await p.evaluate(() => { const nb = document.querySelector('.nb'); return nb.getBoundingClientRect().top + scrollY - 70; });
  await scene(150, { y0: top, y1: top + 1150, caps: { 0: L('11 courses', ['185 chapters', 'y']), 75: L('Notes that read like', ['your own notebook ✍️', 'y']) } });

  // 3. practice question on the home page
  await p.goto(B + '/', { waitUntil: 'load' }); await p.waitForTimeout(2500);
  const qy = await p.evaluate(() => { const e = [...document.querySelectorAll('h2,h3,p,div')].filter((x) => x.children.length === 0 && /Which client should the nurse see first/.test(x.textContent))[0]; return e ? e.getBoundingClientRect().top + scrollY - 250 : 700; });
  await scene(114, { y0: qy - 40, y1: qy + 60, caps: { 0: L('1,900+ NCLEX-style questions', ['with the “why”', 'y']) }, pos: 'top' });

  // 4. quiz game
  await p.locator('button[aria-label="Quiz each other"]:visible').first().click(); await p.waitForTimeout(1500);
  const gsel = await p.evaluate(() => { const d = document.querySelector('[role=dialog]'); let best = null; for (const e of [d, ...d.querySelectorAll('*')]) { if (e.scrollHeight > e.clientHeight + 200 && /auto|scroll/.test(getComputedStyle(e).overflowY)) { best = e; break; } } if (best) { best.id = best.id || 'tt-scroll'; return '#' + best.id; } return null; });
  await scene(105, { y0: 0, y1: 520, sel: gsel, caps: { 0: L('A quiz game', ['solo or vs. a friend 🎮', 'y']) }, pos: 'low' });

  // 5. Next Gen cases
  await p.goto(B + '/study-tools/next-gen/', { waitUntil: 'load' }); await p.waitForTimeout(2500);
  await scene(84, { y0: 0, y1: 420, caps: { 0: L('Next Gen NCLEX', ['case studies too', 'y']) }, pos: 'low' });

  // 6. end card
  await p.goto(B + '/', { waitUntil: 'load' }); await p.waitForTimeout(1500);
  await p.evaluate(() => { const logo = document.querySelector('header a'); const d = document.createElement('div'); d.id = 'tt-end';
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:#0B1220;color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 30px 90px;gap:14px;font-family:inherit';
    d.style.fontFamily = getComputedStyle(document.querySelector('h1')).fontFamily; d.innerHTML = '<div style="font-weight:800;font-size:15px;letter-spacing:.14em;color:#FF8FA0">BUILT BY A NURSING STUDENT</div><div style="font-weight:800;font-size:54px;line-height:1;letter-spacing:-.02em">STAT<span style="color:#FF4D6A">-</span>RN<sup style="font-size:16px;vertical-align:top;position:relative;top:8px">™</sup></div><div id="e1" style="font-weight:800;font-size:27px;line-height:1.2">Free notes + NCLEX-style practice</div><div id="e2" style="font-size:20px;line-height:1.35;color:#D6DEEA">No account needed.<br>Open it and start studying.</div><div id="e3" style="align-self:flex-start;margin-top:10px;background:#FFD84D;color:#0B1220;font-weight:800;font-size:23px;padding:10px 16px;border-radius:12px">statrneducation.com</div><div id="e4" style="font-weight:800;font-size:22px">👆 Link in bio</div>';
    document.body.appendChild(d); const c = document.getElementById('tt-cap'); if (c) c.remove(); });
  for (let i = 0; i < 111; i++) { await p.evaluate((i) => { ['e1', 'e2', 'e3', 'e4'].forEach((id, j) => { const e = document.getElementById(id); const k = Math.max(0, Math.min(1, (i - 6 - j * 9) / 7)); e.style.opacity = k; e.style.transform = `translateY(${(1 - k) * 14}px)`; }); }, i); await shot(); }
  await b.close(); console.log('frames', n, 'seconds', (n / FPS).toFixed(1));
})();
