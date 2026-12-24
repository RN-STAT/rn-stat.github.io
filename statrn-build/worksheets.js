// Builds every chapter's Worksheet PDF (Parts A–E plus answer key) from the built site's own data:
// flashcards and quiz questions (js/quizbank.json) and each chapter's notes (section names, clinical tie-ins).
// usage: node b4/worksheets.js <baseUrl of a served build> <built site dir> <src site dir> [filter]
// Each chapter page links its worksheet PDF; the new PDF is written to that same path under <src site dir>.
// Writes b4/worksheets-manifest.json (every item and its key) for the audit.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [BASE, DIR, SRC, FILT] = process.argv.slice(2);
const QB = JSON.parse(fs.readFileSync(path.join(DIR, 'js', 'quizbank.json'), 'utf8'));
const EXTRA_FILE = path.join(__dirname, 'ws-extra.json');
const EXTRA = fs.existsSync(EXTRA_FILE) ? JSON.parse(fs.readFileSync(EXTRA_FILE, 'utf8')) : {};
const FONTS_CSS = fs.readFileSync(path.join(__dirname, 'static', 'fonts.css'), 'utf8').replace(/url\(\.\.\/fonts\//g, 'url(' + BASE + '/fonts/');
const L = 'ABCDEFGHIJ';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const noEmoji = (s) => String(s).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, '').replace(/\s{2,}/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim();
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function rng(seed) { let x = (seed * 9301 + 49297) % 233280; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); }
function shuffle(a, seed) { const r = rng(seed); const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
const spread = (arr, n) => { if (arr.length <= n) return arr.slice(); const out = []; for (let i = 0; i < n; i++) out.push(arr[Math.floor((i * arr.length) / n)]); return out; };

// Turn a flashcard into a worksheet clue. Returns null when the card can't make a fair question.
function clue(term, def) {
  let d = noEmoji(def).replace(/\s*·\s*$/g, '').trim();
  if (/\s·\s/.test(d) || /^[A-Z][A-Za-z ?\/'-]{1,28}:\s/.test(d)) { // built from a table row: "Label: value · Label: value"
    d = d.replace(/^[A-Z][A-Za-z ]{0,20}:\s+(?=[A-Z][A-Za-z ]{0,20}:\s)/, '');
    d = d.split(/\s+·\s+/).map((seg) => seg.trim().replace(/[.;,]+$/, '')).filter(Boolean).map((seg, i) => (i === 0 ? seg.replace(/^(Job|What it is|What it does|Definition|Meaning|Description|Function|Role|Key (facts|points)|Notes?|Details?|Features?|What happens|Main idea)\??:\s*/i, '') : seg).replace(/\?:\s*/, '? ')).map((seg) => seg[0].toUpperCase() + seg.slice(1)).join('. ') + '.';
  }
  d = d.replace(/;\s*;/g, ';').replace(/\s+([;.,])/g, '$1').replace(/\.\./g, '.').trim();
  const t = noEmoji(term).replace(/\s*[★☆]\s*/g, '').trim();
  if (!t || !d || t.length > 60) return null;
  if (d.length > 190) { const cut = d.slice(0, 190); const i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; ')); d = (i > 70 ? cut.slice(0, i) : cut.slice(0, cut.lastIndexOf(' '))).replace(/[;,:]$/, '') + (i > 70 && cut[i] === '.' ? '.' : ' …'); }
  if (d.length < 12) return null;
  // The clue must not give the term away: no shared distinctive word.
  const stop = new Set(['with', 'from', 'that', 'this', 'into', 'than', 'then', 'they', 'their', 'have', 'most', 'more', 'less', 'over', 'under', 'after', 'before', 'when', 'what', 'each', 'only', 'also', 'care', 'type', 'types', 'cell', 'cells', 'high', 'blood', 'nursing', 'signs', 'phase', 'stage', 'level', 'levels', 'disease', 'disorder', 'syndrome', 'system', 'therapy', 'acute', 'chronic', 'pain', 'child', 'children', 'client', 'patient']);
  const tw = norm(t).split(' ').filter((w) => w.length >= 4 && !stop.has(w));
  // Blank out any word of the term that appears in the clue, so the clue stays fair.
  let blanks = 0;
  if (norm(t).length >= 3) { const whole = new RegExp('(^|[^A-Za-z0-9])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9])', 'gi'); d = d.replace(whole, (m0, pre) => { blanks++; return pre + '_____'; }); }
  for (const w of tw) { const re = new RegExp('(^|[^A-Za-z0-9])' + w + '(s|es)?(?![A-Za-z0-9])', 'gi'); d = d.replace(re, (m0, pre) => { blanks++; return pre + '_____'; }); }
  d = d.replace(/_____(\s+_____)+/g, '_____');
  const real = norm(d.replace(/_____/g, ' ')).split(' ').filter((w) => w.length >= 3).length;
  if (blanks > 2 || real < 3) return null;
  d = d[0].toUpperCase() + d.slice(1); if (!/[.!?…)]$/.test(d)) d += '.';
  return [t, d];
}

// Mix answer options so the key is not mostly one letter. Keep the order when it carries meaning:
// numbers or ranges, or options such as "all of the above" or "both".
function mixOpts(q, seed) {
  const n = q.opts.length;
  if (n < 3 || q.opts.some((o) => /\b(all|none) of the above\b|^(both|neither)\b|\b[a-d] and [a-d]\b/i.test(o)) || q.opts.every((o) => /^[\s<>≥≤~+\-−–]*\d/.test(o))) return q;
  const r = rng(seed); let order;
  for (let t = 0; t < 6; t++) { order = shuffle([...Array(n).keys()], Math.floor(r() * 99991) + t); if (order.some((v, i) => v !== i)) break; }
  const map = order.map((old) => old); // new position i holds old option order[i]
  const pos = (old) => map.indexOf(old);
  return { ...q, opts: map.map((old) => q.opts[old]), idx: Array.isArray(q.idx) ? q.idx.map(pos).sort((a, b) => a - b) : pos(q.idx) };
}
function pickCards(cards, extra, seed) {
  const seen = new Set(); const ok = [];
  for (const [t, d] of cards.concat(extra || [])) { const c = clue(t, d); if (!c) continue; const k = norm(c[0]); const kd = norm(c[1]).slice(0, 40); if (seen.has(k) || seen.has('d:' + kd)) continue; seen.add(k); seen.add('d:' + kd); ok.push(c); }
  // extras (hand-written from the notes) always stay in; spread the rest across the chapter
  const nExtra = (extra || []).map((e) => clue(e[0], e[1])).filter(Boolean).length;
  const base = ok.slice(0, ok.length - nExtra), ex = ok.slice(ok.length - nExtra);
  const want = 12; const chosen = spread(base, Math.max(0, want - ex.length)).concat(ex).slice(0, want);
  const nA = chosen.length >= 12 ? 6 : chosen.length >= 10 ? 5 : Math.ceil(chosen.length / 2);
  // One-word describing terms ("Wet", "Chemical") are fair to match from a bank but vague to recall, so they go to Part A first.
  const vague = (t) => !/\s/.test(t) && !/^[A-Z0-9-]{2,}$/.test(t) && (t.length <= 4 || /(al|ive|ic|ous|ary|ed)$/i.test(t));
  const mix = shuffle(chosen, seed + 11);
  const A = mix.filter((c) => vague(c[0])).slice(0, nA); for (const c of mix) { if (A.length >= nA) break; if (!A.includes(c)) A.push(c); }
  return { A: shuffle(A, seed + 5), B: mix.filter((c) => !A.includes(c)) };
}

function pickQs(qs) {
  const seen = []; const out = [];
  for (const q of qs) { const k = norm(q[0]); if (seen.some((s) => s === k || (s.length > 30 && k.length > 30 && (s.includes(k.slice(0, 45)) || k.includes(s.slice(0, 45)))))) continue; seen.push(k); out.push(q); }
  return spread(out, 10);
}

const CSS = FONTS_CSS + `
@page{size:816px 1056px;margin:58px 58px 56px}
*{box-sizing:border-box} html,body{margin:0;padding:0;background:#fff}
body{font-family:Inter,Arial,sans-serif;color:#0F1B2D;font-size:14.5px;line-height:1.45;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1{font-family:'Space Grotesk',Inter,sans-serif;font-size:26px;line-height:1.2;margin:0 0 3px}
.sub{color:#5B6676;font-size:12.5px;margin:0 0 12px}
.nd{display:flex;gap:28px;margin:8px 0 18px}.nd div{flex:1;border-bottom:1px solid #0F1B2D;padding-bottom:3px;font-size:12.5px}
h2{font-family:'Space Grotesk',Inter,sans-serif;font-size:16.5px;line-height:1.25;margin:22px 0 5px;background:#FFF6D6;padding:7px 11px;border-radius:4px;break-after:avoid}
h2.b{background:#E6F2EC}h2.c{background:#EAF0FA}h2.d{background:#FDE7EA}h2.e{background:#EFEAFB}
.ins{font-size:12.5px;color:#3A4657;margin:3px 0 10px;break-after:avoid}
.match{display:flex;gap:22px;align-items:flex-start}
.match ol{flex:1.7;margin:0;padding:0;list-style:none}
.match li{margin:0 0 10px;display:flex;gap:10px;align-items:flex-start;break-inside:avoid}
.blank{flex:none;width:38px;height:19px;border-bottom:1.3px solid #0F1B2D}
.num{flex:none;width:20px;font-weight:600}
.bank{flex:1;border:1.3px solid #C9D3E0;border-radius:8px;padding:10px 13px;font-size:13.5px;break-inside:avoid}
.bank .bt{font-family:'Space Grotesk',Inter,sans-serif;font-weight:700;font-size:11.5px;letter-spacing:.6px;text-transform:uppercase;color:#5B6676;margin:0 0 5px}
.bank p{margin:0 0 5px;display:flex;gap:7px}.bank p b{flex:none;width:17px}
.q{break-inside:avoid;margin:0 0 12px}.q p{margin:0}
.q .st{display:flex;gap:7px}.q .st b{flex:none;min-width:20px}
.line{border-bottom:1px solid #B8C2D0;height:27px}
.opts{margin:4px 0 0 27px}.opts p{display:flex;gap:7px;margin:0 0 2px}.opts p span:first-child{flex:none;width:17px}
.key{break-before:page}
.key h2{background:#0F1B2D;color:#fff}
.key h3{font-family:'Space Grotesk',Inter,sans-serif;font-size:14px;margin:14px 0 4px}
.k{margin:0 0 4px;font-size:13.5px;display:flex;gap:7px;break-inside:avoid}.k b{flex:none}
.kl{margin:0 0 4px;font-size:13.5px}
.end{margin-top:22px;padding-top:9px;border-top:1px solid #C9D3E0;font-size:11px;color:#5B6676;text-align:center;break-inside:avoid}
`;

function wsHtml(m) {
  const lines = (n) => '<div class="line"></div>'.repeat(n);
  const ap = /Anatomy/.test(m.course);
  let h = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<h1>${esc(m.heading)}</h1>
<p class="sub">${esc(m.course)} worksheet. Work through it after reading the notes. The answer key is on the last page.</p>
<div class="nd"><div>Name:</div><div>Date:</div></div>
<h2>Part A · Match the term</h2><p class="ins">Write the letter of the matching term on the line next to each description. Use each letter once.</p>
<div class="match"><ol>${m.A.map((x, i) => `<li><span class="blank"></span><span class="num">${i + 1}.</span><span>${esc(x[1])}</span></li>`).join('')}</ol>
<div class="bank"><p class="bt">Term bank</p>${m.bank.map((t, i) => `<p><b>${L[i]}.</b><span>${esc(t)}</span></p>`).join('')}</div></div>
<h2 class="b">Part B · Name it</h2><p class="ins">Write the term that matches each description.</p>
${m.B.map((x, i) => `<div class="q"><p class="st"><b>${i + 1}.</b><span>${esc(x[1])}</span></p>${lines(1)}</div>`).join('')}
<h2 class="c">Part C · Explain it in your own words</h2><p class="ins">Explain each topic as if you were teaching a classmate. Use 2–4 sentences.</p>
${m.C.map((s, i) => `<div class="q"><p class="st"><b>${i + 1}.</b><span><b>${esc(s)}:</b> what are the main ideas?</span></p>${lines(3)}</div>`).join('')}
<h2 class="d">Part D · Think like a nurse</h2><p class="ins">${ap ? 'For each point, explain the anatomy or physiology behind it, and what you would watch for or teach.' : 'For each point, explain why it matters and what you would watch for or do.'}</p>
${m.D.map((t, i) => `<div class="q"><p class="st"><b>${i + 1}.</b><span>${t[0] ? `<b>${esc(t[0])}:</b> ` : ''}${esc(t[1])}</span></p>${lines(2)}</div>`).join('')}
<h2 class="e">Part E · NCLEX-style practice</h2><p class="ins">Circle the best answer. For "select all that apply," circle every correct option.</p>
${m.E.map((q, i) => `<div class="q"><p class="st"><b>${i + 1}.</b><span>${esc(q.stem)}</span></p><div class="opts">${q.opts.map((o, j) => `<p><span>${L[j]}.</span><span>${esc(o)}</span></p>`).join('')}</div></div>`).join('')}
<div class="key"><h2>Answer key · ${esc(m.heading)}</h2>
<h3>Part A</h3><p class="kl">${m.A.map((x, i) => `<b>${i + 1}.</b> ${m.keyA[i]} (${esc(x[0])})`).join(' &nbsp;·&nbsp; ')}</p>
<h3>Part B</h3>${m.B.map((x, i) => `<p class="k"><b>${i + 1}.</b><span>${esc(x[0])}</span></p>`).join('')}
<h3>Parts C and D</h3><p class="kl">Answers will vary. Check Part C against the matching section of the chapter notes. For Part D, check that you named the risk or the reason, and a nursing action.</p>
<h3>Part E</h3>${m.E.map((q, i) => `<p class="k"><b>${i + 1}.</b><span><b>${q.key}.</b> ${esc(q.why)}</span></p>`).join('')}
<p class="end">STAT-RN™ · Built by a nursing student, for nursing students · Free for every nursing student<br>Study aid only, not medical advice. Not affiliated with NCSBN.</p>
</div></body></html>`;
  return h;
}

const bar = (l, r) => `<div style="width:100%;font-family:Arial,Helvetica,sans-serif;font-size:8px;color:#5B6676;padding:0 58px;display:flex;justify-content:space-between;align-items:center"><span>${l}</span><span>${r}</span></div>`;

(async () => {
  const pages = [];
  for (const c of fs.readdirSync(DIR)) { const d = path.join(DIR, c); if (!fs.statSync(d).isDirectory()) continue; for (const s of fs.readdirSync(d)) if (/^(chapter|atlas)-/.test(s) && fs.existsSync(path.join(d, s, 'index.html'))) pages.push('/' + c + '/' + s + '/'); }
  const list = pages.filter((p) => !FILT || p.includes(FILT)).sort();
  const b = await chromium.launch(); const manifest = []; const problems = []; let done = 0;
  const work = async (mine) => {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    const p = await ctx.newPage(); const pp = await ctx.newPage();
    for (const u of mine) {
      try {
        await p.goto(BASE + u, { waitUntil: 'load' }); await p.waitForTimeout(200);
        const meta = await p.evaluate(() => { const a = [...document.querySelectorAll('.ch-files a[href$=".pdf"]')].find((x) => /worksheet/i.test(x.textContent)); const id = (window.DC_PAGE && window.DC_PAGE.identity) || {}; return { href: a ? new URL(a.href).pathname : '', course: id['statrn-course'] || '', chapter: id['statrn-chapter'] || '', tabs: [...document.querySelectorAll('.sec-tabs button')].map((x) => x.textContent.trim()) }; });
        if (!meta.href) throw new Error('no worksheet link');
        const rel = decodeURIComponent(meta.href).replace(/^\//, '');
        const ent = (QB[meta.course] || []).find((x) => x.num === meta.chapter);
        if (!ent) throw new Error('no quiz bank entry for ' + meta.course + ' / ' + meta.chapter);
        // notes: clinical tie-ins and test traps, in order
        const ties = []; const secNames = meta.tabs.map((t) => t.replace(/^\d+\.\s*/, '').replace(/\s*[★☆]\s*/g, ' ').trim());
        for (let i = 0; i < Math.max(meta.tabs.length, 1); i++) {
          if (meta.tabs.length) await p.locator('.sec-tabs button').nth(i).click();
          await p.waitForTimeout(100);
          const got = await p.evaluate(() => { const nb = [...document.querySelectorAll('.nb')].find((x) => x.offsetHeight); const out = []; nb.querySelectorAll('p').forEach((e) => { const s = e.querySelector('span[style*="Caveat"]'); if (!s) return; const lab = s.textContent.trim(); if (!/^(Clinical tie-in|Test trap)/i.test(lab)) return; const k = e.cloneNode(true); k.querySelector('span[style*="Caveat"]').remove(); out.push([lab.replace(/:$/, ''), k.textContent.replace(/^[^A-Za-z0-9("“]+/, '').replace(/\s+/g, ' ').trim()]); });
            const top = []; nb.querySelectorAll('div[style*="FFF2A8"] p').forEach((e, j) => { if (j) top.push(e.textContent.replace(/^\d+\.\s*/, '').replace(/\s+/g, ' ').trim()); }); const why = []; document.querySelectorAll('span').forEach((e) => { if (/^why it matters for nursing$/i.test(e.textContent.trim()) && e.offsetHeight) { const k = e.parentElement.cloneNode(true); k.querySelectorAll('span').forEach((x) => { if (/^why it matters for nursing$/i.test(x.textContent.trim())) x.remove(); }); const t = k.textContent.replace(/\s+/g, ' ').trim(); if (t) why.push(t); } });
            return out.map((x) => ['tie', x[0], x[1]]).concat(top.map((t) => ['top', '', t])).concat(why.map((t) => ['why', '', t])); });
          got.forEach((x) => ties.push(x.concat([secNames[i] || ''])));
        }
        const seed = [...(meta.course + meta.chapter)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 9973, 7);
        const { A, B } = pickCards(ent.cards || [], (EXTRA[meta.course] || {})[meta.chapter], seed);
        let bank = shuffle(A.map((x) => x[0]), seed + 3); if (A.length > 2 && bank.every((t, i) => t === A[i][0])) bank = bank.slice(1).concat(bank[0]);
        const keyA = A.map((x) => L[bank.indexOf(x[0])]);
        const C = meta.tabs.map((t) => t.replace(/^\d+\.\s*/, '').replace(/\s*[★☆]\s*/g, ' ').trim()).filter((t) => t && !/^top 5/i.test(t));
        const seenD = new Set(); const dItems = (kind, min) => ties.filter((x) => x[0] === kind).map((x) => [/^top 5/i.test(x[3]) || kind === 'top' ? '' : x[3], noEmoji(x[2])]).filter((x) => x[1].length > min && !seenD.has(norm(x[1])) && seenD.add(norm(x[1])));
        const tieTexts = dItems('tie', 25), whyTexts = dItems('why', 25), topTexts = dItems('top', 15);
        let D = spread(tieTexts, 5); if (D.length < 3) D = D.concat(spread(whyTexts, 4 - D.length)); if (D.length < 3) D = D.concat(topTexts.slice(0, 4 - D.length));
        const E = pickQs(ent.qs).map((q, qi) => mixOpts({ stem: noEmoji(q[0]), opts: q[1].map(noEmoji), idx: q[2], why: noEmoji(q[3]) }, seed * 17 + qi * 7 + 1)).map((q) => ({ ...q, key: Array.isArray(q.idx) ? q.idx.map((j) => L[j]).join(', ') : L[q.idx] }));
        const m = { u, rel, course: meta.course, chapter: meta.chapter, heading: `${meta.chapter}: ${ent.title}`, A, B, bank, keyA, C, D, E };
        const iss = [];
        if (A.length < 4) iss.push('Part A has ' + A.length + ' items'); if (B.length < 4) iss.push('Part B has ' + B.length + ' items');
        if (C.length < 2) iss.push('Part C has ' + C.length); if (D.length < 2) iss.push('Part D has ' + D.length); if (E.length < 6) iss.push('Part E has ' + E.length);
        if (new Set(keyA).size !== keyA.length || keyA.some((k) => !k)) iss.push('Part A key not one-to-one');
        E.forEach((q, i) => { const ids = [].concat(q.idx); if (ids.some((j) => !(j >= 0 && j < q.opts.length))) iss.push('Part E q' + (i + 1) + ' key out of range'); if (new Set(q.opts.map((o) => o.trim().toLowerCase())).size !== q.opts.length) iss.push('Part E q' + (i + 1) + ' duplicate options'); });
        if (iss.length) { problems.push(u + ': ' + iss.join('; ')); }
        const dest = path.join(SRC, rel); fs.mkdirSync(path.dirname(dest), { recursive: true });
        await pp.setContent(wsHtml(m), { waitUntil: 'load' }); await pp.evaluate(() => document.fonts.ready);
        await pp.pdf({ path: dest, width: '816px', height: '1056px', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
          headerTemplate: bar(`<b style="color:#0F1B2D;font-size:9px">STAT-RN™</b>&nbsp; ${esc(meta.course)} · ${esc(meta.chapter)} worksheet`, 'statrneducation.com'),
          footerTemplate: bar('Study aid only, not medical advice. Use your facility’s lab ranges. NCLEX® is a registered trademark of NCSBN.', 'Page <span class="pageNumber"></span> of <span class="totalPages"></span>') });
        m.issues = iss; manifest.push(m);
      } catch (e) { problems.push(u + ': ERROR ' + String(e).slice(0, 200)); }
      if (++done % 25 === 0) console.log('done', done, '/', list.length);
    }
    await ctx.close();
  };
  const K = 4; await Promise.all([...Array(K)].map((_, k) => work(list.filter((_, i) => i % K === k))));
  await b.close();
  manifest.sort((a, b2) => a.u.localeCompare(b2.u));
  fs.writeFileSync(path.join(__dirname, FILT ? 'worksheets-manifest.part.json' : 'worksheets-manifest.json'), JSON.stringify(manifest, null, 1));
  problems.sort().forEach((x) => console.log('PROBLEM', x));
  console.log(`worksheets written ${manifest.length} of ${list.length}; with problems ${problems.length}`);
})();
