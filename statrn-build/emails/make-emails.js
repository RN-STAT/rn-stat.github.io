/* Builds the 11 "new video" emails from the live video cards.
   Usage: node make-emails.js <built site folder>   -> writes emails.json and preview.html next to this file */
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const SITE = 'https://www.statrneducation.com';
const h = fs.readFileSync(path.join(OUT, 'videos/index.html'), 'utf8');
const strip = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unesc = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"');
const emails = [];
const re = /<article class="pp-card" id="v-([a-z0-9-]+)" data-rel="([^"]+)">([\s\S]*?)<\/article>/g;
let m;
while ((m = re.exec(h))) {
  const [, slug, rel, body] = m;
  if (emails.some(e => e.slug === slug)) continue; // the page holds each card twice
  const title = unesc(strip((body.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || ''));
  const topic = unesc(strip((body.match(/<span[^>]*>([\s\S]*?)<\/span>/) || [])[1] || ''));
  const tagline = unesc(strip((body.match(/<\/h2>\s*<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || ''));
  const trap = unesc(strip((body.match(/Test trap:<\/b>([\s\S]*?)<\/div>/) || [])[1] || ''));
  const poster = SITE + (body.match(/poster="([^"?]+)/) || [])[1];
  if (!title || !tagline || !trap || !fs.existsSync(path.join(OUT, 'v', slug, 'index.html'))) throw new Error('missing data for ' + slug);
  const url = `${SITE}/v/${slug}/?utm_source=email&utm_medium=email&utm_campaign=new-video`;
  const sendAt = new Date(new Date(rel).getTime() + 10 * 60 * 1000).toISOString(); // 10 minutes after the video unlocks
  const SUBJECTS = { "peds-abuse-red-flags": "Child abuse red flags (peds)", "peds-heart-defects": "Congenital heart defects (peds)", "peds-respiratory-distress": "Respiratory distress vs failure (peds)" }; // clearer in an inbox than the short card title
  const subject = `New video: ${SUBJECTS[slug] || title}`;
  const preview = tagline;
  const html = `<div style="font-family: -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 17px; line-height: 1.55; color: #0F1B2D; max-width: 560px">
<p style="margin: 0 0 6px; font-size: 13px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #B3192E">New video · ${esc(topic)}</p>
<h1 style="margin: 0 0 10px; font-size: 28px; line-height: 1.15">${esc(title)}</h1>
<p style="margin: 0 0 18px">${esc(tagline)}</p>
<p style="margin: 0 0 18px"><a href="${url}"><img src="${poster}" alt="Watch the ${esc(title)} video" width="160" style="display: block; width: 160px; max-width: 100%; height: auto; border-radius: 12px; border: 1px solid #E1E5EB"></a></p>
<p style="margin: 0 0 22px"><a href="${url}" style="display: inline-block; background: #C8102E; color: #FFFFFF; font-weight: 700; text-decoration: none; padding: 14px 22px; border-radius: 8px">Watch the video</a></p>
<p style="margin: 0 0 18px; padding: 14px 16px; background: #F4F6F9; border-left: 4px solid #C8102E; border-radius: 6px"><b>Test trap:</b> ${esc(trap)}</p>
<p style="margin: 0 0 18px">It's short, it's free and you don't need an account. The steps are written out under the video, so you can read along.</p>
<p style="margin: 0; font-size: 14px; color: #5B6676">You're getting this because you asked STAT-RN™ to email you when a new study video drops. STAT-RN is a study aid made by a nursing student. It doesn't replace your textbook or your instructor.</p>
</div>`;
  emails.push({ slug, releases: rel, send_at: sendAt, subject, preview_text: preview, html });
}
emails.sort((a, b) => a.send_at.localeCompare(b.send_at));
if (emails.length !== 11) throw new Error('expected 11 emails, got ' + emails.length);
fs.writeFileSync(path.join(__dirname, 'emails.json'), JSON.stringify(emails, null, 1));
fs.writeFileSync(path.join(__dirname, 'preview.html'), `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#EEF1F5;padding:24px"><div style="max-width:600px;margin:0 auto;background:#fff;padding:28px;border-radius:8px"><p style="font:14px Helvetica,Arial,sans-serif;color:#5B6676;margin:0 0 4px">From: STAT-RN &lt;help@statrneducation.com&gt;</p><p style="font:700 16px Helvetica,Arial,sans-serif;margin:0 0 20px">${esc(emails[0].subject)}</p>${emails[0].html}<p style="font:13px Helvetica,Arial,sans-serif;color:#8A94A3;margin:24px 0 0;border-top:1px solid #E1E5EB;padding-top:14px">Unsubscribe · [postal address added by the email service]</p></div></body>`);
for (const e of emails) console.log(e.send_at, '|', e.subject, '|', e.preview_text);
