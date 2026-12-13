/* Builds the social posting plan (Markdown + phone-friendly HTML) from the site's video cards.
   Usage: node make-plan.js <built site folder> <first day YYYY-MM-DD> */
const fs = require('fs'), path = require('path');
const OUT = process.argv[2], START = process.argv[3];
const SITE = 'https://www.statrneducation.com';
const h = fs.readFileSync(path.join(OUT, 'videos/index.html'), 'utf8');
const strip = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const unesc = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const COURSES = { ap1: ['A&P I', '#anatomyandphysiology #anatomy'], ap2: ['A&P II', '#anatomyandphysiology #physiology'], patho: ['Pathophysiology', '#pathophysiology #nursingnotes'],
  pharm: ['Pharmacology', '#pharmacology #nursingpharmacology'], ob: ['OB', '#obnursing #maternitynursing'], ms1: ['Med-Surg', '#medsurg #medsurgnursing'], ms2: ['Med-Surg', '#medsurg #medsurgnursing'],
  cc: ['Critical Care', '#criticalcare #icunursing'], peds: ['Peds', '#pedsnursing #pediatricnursing'] };
// course sections, in page order (the page holds everything twice; keep the first copy)
const marks = [...h.matchAll(/<div id="c-([a-z0-9]+)"/g)].map(m => ({ id: m[1], at: m.index }));
const vids = [], seen = new Set();
const re = /<article class="pp-card" id="v-([a-z0-9-]+)"(?: data-rel="([^"]+)")?>([\s\S]*?)<\/article>/g; let m;
while ((m = re.exec(h))) {
  const [, slug, rel, body] = m; if (seen.has(slug)) continue; seen.add(slug);
  const sec = marks.filter(s => s.at < m.index).pop(); if (!sec || !COURSES[sec.id]) throw new Error('no course for ' + slug);
  const title = unesc(strip((body.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || ''));
  const tagline = unesc(strip((body.match(/<\/h2>\s*<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || ''));
  let trap = unesc(strip((body.match(/Test trap:<\/b>([\s\S]*?)<\/div>/) || [])[1] || ''));
  if (!title || !tagline || !trap) throw new Error('missing text for ' + slug);
  if (!fs.existsSync(path.join(OUT, 'pathopharm/media', slug + '.mp4')) || !fs.existsSync(path.join(OUT, 'v', slug, 'index.html'))) throw new Error('missing file for ' + slug);
  trap = trap[0].toUpperCase() + trap.slice(1);
  vids.push({ slug, rel: rel || null, course: sec.id, title, tagline, trap });
}
if (vids.length !== 70) throw new Error('expected 70 videos, got ' + vids.length);
// order: locked videos go on their release Friday; the rest rotate through the courses, one a day
const locked = vids.filter(v => v.rel), open = vids.filter(v => !v.rel);
const byCourse = {}; for (const v of open) (byCourse[v.course] = byCourse[v.course] || []).push(v);
const rot = []; for (let more = true; more;) { more = false; for (const c of Object.keys(COURSES)) { const v = (byCourse[c] || []).shift(); if (v) { rot.push(v); more = true; } } }
const days = []; const d = new Date(START + 'T12:00:00Z'); const iso = x => x.toISOString().slice(0, 10);
const lockedBy = Object.fromEntries(locked.map(v => [v.rel.slice(0, 10), v]));
while (rot.length || Object.keys(lockedBy).length) {
  const k = iso(d);
  if (lockedBy[k]) { days.push({ date: k, v: lockedBy[k], isNew: true }); delete lockedBy[k]; }
  else if (d.getUTCDay() !== 5 && rot.length) days.push({ date: k, v: rot.shift(), isNew: false });
  else if (d.getUTCDay() === 5 && !Object.keys(lockedBy).some(x => x >= k) && rot.length) days.push({ date: k, v: rot.shift(), isNew: false });
  d.setUTCDate(d.getUTCDate() + 1);
  if (days.length > 200) throw new Error('schedule ran away');
}
if (days.length !== 70) throw new Error('expected 70 days, got ' + days.length);
const fmt = k => new Date(k + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
for (const x of days) {
  const v = x.v, [cname, ctags] = COURSES[v.course];
  x.cname = cname; x.file = `${SITE}/pathopharm/media/${v.slug}.mp4`; x.page = `${SITE}/v/${v.slug}/`;
  x.caption = `${x.isNew ? 'NEW VIDEO 🚨 ' : ''}${v.title}: ${v.tagline}\n\nTest trap: ${v.trap}\n\nFree notes and quizzes, no account needed: statrneducation.com (link in bio)\n\n#nursingstudent #nursingschool #nclex #futurenurse ${ctags}`;
  x.ytTitle = `${v.title} in 60 seconds | ${cname} for nursing students`;
  if (x.ytTitle.length > 100) x.ytTitle = `${v.title} in 60 seconds | ${cname}`;
  if (x.ytTitle.length > 100) throw new Error('YouTube title too long: ' + x.ytTitle);
  x.ytDesc = `${v.tagline}\n\nTest trap: ${v.trap}\n\nRead the steps for this video, free with no account:\n${x.page}\n\nSTAT-RN is a study aid made by a nursing student. It doesn't replace your textbook or your instructor.\n\n#Shorts #nursingstudent #nclex ${ctags.split(' ')[0]}`;
}
fs.writeFileSync(path.join(__dirname, 'plan.json'), JSON.stringify(days, null, 1));
// Markdown
let md = `# STAT-RN™ posting plan\n\nOne video a day, ${fmt(days[0].date)} to ${fmt(days[days.length - 1].date)}. Post the same video to TikTok, Instagram Reels and YouTube Shorts.\n\n**NEW** days are the Friday releases. Don't post those early: they unlock on the site at noon ET that day.\n\n`;
for (const x of days) md += `## ${fmt(x.date)}${x.isNew ? ' · NEW' : ''}: ${x.v.title} (${x.cname})\n\n- Video file: ${x.file}\n\n**TikTok and Instagram caption**\n\n\`\`\`\n${x.caption}\n\`\`\`\n\n**YouTube title**\n\n\`\`\`\n${x.ytTitle}\n\`\`\`\n\n**YouTube description**\n\n\`\`\`\n${x.ytDesc}\n\`\`\`\n\n`;
fs.writeFileSync(path.join(__dirname, '3 - Posting plan (all 70 videos).md'), md);
// HTML with copy buttons
const card = (x, i) => `<section class="d${x.isNew ? ' new' : ''}" id="d${i}"><header><label><input type="checkbox" data-k="${x.v.slug}"> <b>${fmt(x.date)}</b></label>${x.isNew ? '<span class="tag">NEW · post after noon ET</span>' : ''}</header>
<h2>${esc(x.v.title)} <small>${esc(x.cname)}</small></h2>
<p><a class="btn" href="${x.file}" download>Download video</a> <a class="lnk" href="${x.page}">See it on the site</a></p>
<h3>TikTok and Instagram caption</h3><pre>${esc(x.caption)}</pre><button data-c>Copy caption</button>
<h3>YouTube title</h3><pre>${esc(x.ytTitle)}</pre><button data-c>Copy title</button>
<h3>YouTube description</h3><pre>${esc(x.ytDesc)}</pre><button data-c>Copy description</button></section>`;
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>STAT-RN posting plan</title>
<style>body{margin:0;background:#F4F6F9;color:#0F1B2D;font:16px/1.5 -apple-system,'Segoe UI',Helvetica,Arial,sans-serif}main{max-width:680px;margin:0 auto;padding:20px 16px 60px}h1{font-size:28px;margin:8px 0}
.d{background:#fff;border:1px solid #E1E5EB;border-radius:14px;padding:16px;margin:16px 0}.d.new{border-color:#C8102E;border-width:2px}.d.done{opacity:.55}header{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}
header label{display:flex;gap:10px;align-items:center;min-height:44px}input[type=checkbox]{width:22px;height:22px}.tag{background:#FDE3E6;color:#8A1023;font-weight:700;font-size:13px;border-radius:999px;padding:4px 10px}
h2{font-size:21px;margin:6px 0 10px}h2 small{font-size:14px;color:#5B6676;font-weight:600}h3{font-size:14px;margin:16px 0 6px;color:#3A4657}
pre{white-space:pre-wrap;word-break:break-word;background:#F7F9FC;border:1px solid #E1E5EB;border-radius:8px;padding:12px;margin:0 0 8px;font-family:inherit;font-size:15px;line-height:1.45}
button,.btn{display:inline-block;min-height:44px;padding:10px 16px;border-radius:8px;border:1px solid #0F1B2D;background:#fff;color:#0F1B2D;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;box-sizing:border-box}
.btn{background:#C8102E;border-color:#C8102E;color:#fff}.lnk{margin-left:12px;color:#B3192E;font-weight:600}button.ok{background:#EAF6EF;border-color:#1F7A4D;color:#1F7A4D}.note{background:#FDF9E8;border:1px solid #E0B90B;border-radius:12px;padding:14px}</style></head>
<body><main><h1>STAT-RN™ posting plan</h1><p>One video a day, ${fmt(days[0].date)} to ${fmt(days[days.length - 1].date)}. Post the same video to TikTok, Instagram Reels and YouTube Shorts. Tick the box when a day is done.</p>
<p class="note"><b>NEW</b> days are the Friday releases. Don't post those early: they unlock on the site at noon ET that day.</p>
${days.map(card).join('\n')}</main>
<script>document.addEventListener('click',function(e){var b=e.target.closest('button[data-c]');if(!b)return;var t=b.previousElementSibling.textContent;function ok(){var o=b.textContent;b.textContent='Copied';b.classList.add('ok');setTimeout(function(){b.textContent=o;b.classList.remove('ok')},1500)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else fb();function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(x){}a.remove()}});
var S;try{S=JSON.parse(localStorage.getItem('statrn-posted')||'{}')}catch(e){S={}}document.querySelectorAll('input[data-k]').forEach(function(c){c.checked=!!S[c.dataset.k];c.closest('.d').classList.toggle('done',c.checked);c.addEventListener('change',function(){S[c.dataset.k]=c.checked;c.closest('.d').classList.toggle('done',c.checked);try{localStorage.setItem('statrn-posted',JSON.stringify(S))}catch(e){}})});</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'STAT-RN posting plan (tap to copy).html'), html);
console.log('days', days.length, '| first', days[0].date, days[0].v.slug, '| last', days[days.length - 1].date, '| new days', days.filter(x => x.isNew).length);
console.log('longest YouTube title', Math.max(...days.map(x => x.ytTitle.length)), '| longest caption', Math.max(...days.map(x => x.caption.length)));
for (const x of days.slice(0, 8)) console.log(x.date, x.isNew ? 'NEW' : '   ', x.cname, '|', x.v.title);
