/* Watch pages for the free STAT-RN in motion videos: /v/<id>/ shows one video on its own page,
 * so Google can index it (a video has to be the main content of its page), and the QR codes in the
 * PDF guides open the video directly. Each page carries VideoObject structured data.
 *
 * Source: the built /videos/ gallery (one <article class="pp-card" id="v-<id>"> per video).
 * Upload dates are kept in video-dates.json so they stay the same from build to build;
 * a new video gets today's date the first time it is built.
 *
 * Usage: node watch-pages.js <site dir>   (build.js calls run(OUT, SITE) after the sitemap is written)
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const HERE = __dirname;
const DATES = path.join(HERE, 'video-dates.json');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();

const skipped = new Set();
function cards(gallery) {
  const out = new Map();
  const re = /<article class="pp-card" id="v-([a-z0-9-]+)"(?: data-rel="([^"]+)")?>([\s\S]*?)<\/article>/g;
  let m;
  while ((m = re.exec(gallery))) {
    const [, id, rel, body] = m;
    if (out.has(id) || skipped.has(id)) continue; // the gallery holds a prerendered copy and a template copy
    // A scheduled drop stays a redirect stub (the gallery hides it) until its release time has passed at build time.
    if (rel && !(Date.now() >= Date.parse(rel))) { skipped.add(id); continue; }
    const pick = (r) => { const x = r.exec(body); return x ? x[1] : ''; };
    const c = {
      id,
      poster: pick(/poster="([^"]+)"/),
      src: pick(/<source src="([^"]+)"/),
      label: pick(/aria-label="([^"]+)"/),
      tag: pick(/<span[^>]*>([^<]+)<\/span>/),
      name: pick(/<h2[^>]*>([\s\S]*?)<\/h2>/),
      sub: pick(/<h2[^>]*>[\s\S]*?<\/h2>\s*<p[^>]*>([\s\S]*?)<\/p>/),
      steps: pick(/(<details>[\s\S]*?<\/details>)/),
      rel: rel || '',
      trap: pick(/(<div style="margin-top: auto;[\s\S]*?<\/div>)\s*<\/div>\s*$/)
    };
    if (!c.src || !c.name) throw new Error('watch pages: card v-' + id + ' is missing its video or title');
    out.set(id, c);
  }
  return out;
}

function seconds(file) {
  try {
    const s = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file], { encoding: 'utf8' });
    const n = Math.round(parseFloat(s));
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch (e) { return 0; }
}
const iso = (n) => 'PT' + (n >= 60 ? Math.floor(n / 60) + 'M' : '') + (n % 60 ? (n % 60) + 'S' : (n >= 60 ? '' : '0S'));

function page(c, site, dates, dur) {
  const url = site + '/v/' + c.id + '/';
  const abs = (u) => site + u.replace(/\?.*$/, '');
  const name = text(c.name), sub = text(c.sub), tag = text(c.tag);
  const title = name + ' in 1 minute | Free nursing animation | STAT-RN™';
  const desc = (sub ? sub + ' ' : '') + 'A free 1-minute STAT-RN™ animation on ' + name + ' for nursing students, with the key steps and the test trap.';
  const ld = {
    '@context': 'https://schema.org', '@type': 'VideoObject',
    name: name + ': ' + (sub || 'a 1-minute nursing animation').replace(/\.$/, ''),
    description: desc,
    thumbnailUrl: [abs(c.poster)],
    uploadDate: dates[c.id],
    contentUrl: abs(c.src),
    ...(dur ? { duration: iso(dur) } : {}),
    isFamilyFriendly: true,
    inLanguage: 'en',
    publisher: { '@type': 'Organization', name: 'STAT-RN', url: site + '/', logo: { '@type': 'ImageObject', url: site + '/icon-512.png' } }
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="only light">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="video.other">
<meta property="og:site_name" content="STAT-RN">
<meta property="og:title" content="${esc(name + ' in 1 minute | STAT-RN™')}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs(c.poster)}">
<meta property="og:video" content="${abs(c.src)}">
<meta property="og:video:type" content="video/mp4">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#C8102E">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>
@font-face{font-family:'Space Grotesk';src:url(/fonts/${fontFile('spacegrotesk')}) format('woff2');font-weight:300 700;font-display:swap}
@font-face{font-family:Inter;src:url(/fonts/${fontFile('inter')}) format('woff2');font-weight:100 900;font-display:swap}
*{box-sizing:border-box}
body{margin:0;font-family:Inter,system-ui,sans-serif;color:#0F1B2D;background:#F7F8FA;-webkit-font-smoothing:antialiased}
a{color:#B3192E}
a:focus-visible,summary:focus-visible,video:focus-visible{outline:3px solid #C8102E;outline-offset:2px}
.top{background:#fff;border-bottom:1px solid #E1E5EB}
.top div,.wrap,.foot div{max-width:880px;margin:0 auto;padding:0 24px}
.top div{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px}
.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:22px;color:#0F1B2D;text-decoration:none;letter-spacing:-.3px}
.brand span{color:#C8102E}
.top a.all{font-weight:600;font-size:15px;display:inline-flex;align-items:center;min-height:44px}
.wrap{padding-top:28px;padding-bottom:56px;display:flex;flex-direction:column;gap:16px}
.tag{align-self:flex-start;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#B3192E;background:#FDE3E6;border-radius:999px;padding:4px 10px}
h1{margin:0;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(30px,5vw,42px);line-height:1.1;letter-spacing:-.5px}
.sub{margin:0;font-size:18px;line-height:1.5;color:#3A4657}
video{display:block;aspect-ratio:9/16;height:min(78vh,720px);max-width:100%;margin:0 auto;background:#0F1B2D;border-radius:14px}
.card{background:#fff;border:1px solid #E1E5EB;border-radius:14px;padding:18px 20px;display:flex;flex-direction:column;gap:12px;font-size:16px;line-height:1.55}
details summary{cursor:pointer;font-weight:600;min-height:44px;display:flex;align-items:center}
details ol{margin:4px 0 0;padding-left:22px}
.next{display:flex;flex-wrap:wrap;gap:12px}
.next a{display:inline-flex;align-items:center;min-height:48px;padding:0 20px;border-radius:10px;font-weight:600;text-decoration:none}
.next a.go{background:#C8102E;color:#fff}
.next a.alt{border:1.5px solid #0F1B2D;color:#0F1B2D;background:#fff}
.foot{background:#0F1B2D;color:#C9D2DE;font-size:14px;line-height:1.6}
.foot div{padding-top:22px;padding-bottom:26px}
.foot a{color:#fff}
@media (max-width:600px){.top div,.wrap,.foot div{padding-left:16px;padding-right:16px}}
</style>
</head>
<body>
<header class="top"><div><a class="brand" href="/">STAT<span>-</span>RN™</a><a class="all" href="/videos/">All free videos →</a></div></header>
<main class="wrap">
<span class="tag">${esc(tag || 'STAT-RN in motion')}</span>
<h1>${esc(name)}</h1>
${sub ? `<p class="sub">${esc(sub)}</p>\n` : ''}<video controls playsinline preload="metadata" poster="${esc(c.poster)}" aria-label="${esc(c.label || name + ' animation')}"><source src="${esc(c.src)}" type="video/mp4"></video>
<div class="card">
${c.steps.replace('<details>', '<details open>')}
${c.trap}
</div>
<nav class="next" aria-label="Keep studying"><a class="go" href="/videos/#v-${c.id}">More free videos</a><a class="alt" href="/">Free study notes</a></nav>
</main>
<footer class="foot"><div>STAT-RN™ is a study aid, not medical advice. Always follow your instructors, your clinical site's policies, and current guidelines. <a href="/policies/">Privacy and terms</a></div></footer>
</body>
</html>
`;
}

let FONTS = null;
function fontFile(prefix) { const f = FONTS.find((x) => x.startsWith(prefix) && x.endsWith('.woff2')); if (!f) throw new Error('watch pages: font ' + prefix + ' not found'); return f; }

function run(OUT, SITE) {
  FONTS = fs.readdirSync(path.join(OUT, 'fonts'));
  const gallery = fs.readFileSync(path.join(OUT, 'videos', 'index.html'), 'utf8');
  const all = cards(gallery);
  const dates = fs.existsSync(DATES) ? JSON.parse(fs.readFileSync(DATES, 'utf8')) : {};
  const today = new Date().toISOString().slice(0, 10);
  let added = 0;
  for (const [id, c] of all) if (!dates[id]) { dates[id] = c.rel ? c.rel.slice(0, 10) : today; added++; }
  if (added) fs.writeFileSync(DATES, JSON.stringify(Object.fromEntries(Object.keys(dates).sort().map((k) => [k, dates[k]])), null, 1) + '\n');
  for (const c of all.values()) {
    const file = path.join(OUT, c.src.replace(/^\//, '').replace(/\?.*$/, ''));
    if (!fs.existsSync(file)) throw new Error('watch pages: video file missing for ' + c.id);
    const dir = path.join(OUT, 'v', c.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), page(c, SITE, dates, seconds(file)));
  }
  // add the watch pages to the sitemap
  const sm = path.join(OUT, 'sitemap.xml');
  let x = fs.readFileSync(sm, 'utf8');
  const add = [...all.keys()].map((id) => SITE + '/v/' + id + '/').filter((u) => !x.includes('<loc>' + u + '</loc>'));
  if (add.length) { x = x.replace('</urlset>', add.map((u) => '  <url><loc>' + u + '</loc></url>').join('\n') + '\n</urlset>'); fs.writeFileSync(sm, x); }
  console.log('watch pages', all.size, 'scheduled (left as redirects)', skipped.size, 'new dates', added, 'sitemap added', add.length);
  return [...all.keys()];
}

module.exports = { run };
if (require.main === module) run(path.resolve(process.argv[2] || path.join(HERE, '..', 'statrn-site')), 'https://www.statrneducation.com');
