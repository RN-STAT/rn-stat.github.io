#!/usr/bin/env node
/* Build the STAT-RN static site from the design-canvas export.
 * Usage: node build.js <STAT-RN-site dir> <output dir>
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const SRC = path.resolve(process.argv[2]);
const OUT = path.resolve(process.argv[3]);
const HERE = __dirname;
const DESIGN = path.join(SRC, 'design');
const SITE = 'https://www.statrneducation.com';
const FN = process.argv[4] ? path.resolve(process.argv[4]) : null;
const PAID = new Set();
const HIDDEN_PAID = new Set(); /* paid files of hidden products: kept off the public site and out of the functions */
/* The shop is hidden unless the build runs with SHOP=1. Its pages, links and checkout functions stay in this build, ready to turn on. */
const SHOP = process.env.SHOP === '1';
/* The Donate button and page are hidden unless the build runs with DONATE=1. */
const DONATE = process.env.DONATE === '1';
/* Video codes are off unless the build runs with VIDEO_CODES=<product ids, comma-separated>. Orders that include one of
   those products get a one-time code for 6 months of the video library (/redeem/ and /library/, both noindex). */
const VIDEO_CODES = (process.env.VIDEO_CODES || '').split(',').map((x) => x.trim()).filter(Boolean);
/* Library videos: with LIBRARY_DIR (made by make-library.py, kept out of git) the build copies only its v/*.mp4 and
   v/*.jpg into an unlisted folder, /lv/<LIBRARY_VIDEO_PATH>/ (a random 16-64 character token, also kept out of git).
   Nothing on the site links there; the vcode function hands the URLs to signed-in students only. index.json and the
   practice sets are never copied into the site: vcode-admin.js uploads them to private storage. */
const LIBRARY_DIR = process.env.LIBRARY_DIR || '', LIBRARY_VIDEO_PATH = process.env.LIBRARY_VIDEO_PATH || '';
const LIBRARY_TEST_INBOX = process.env.LIBRARY_TEST_INBOX === '1';
let LV_FILES = [];
let FN_DATA = null;
/* Which order function holds each paid PDF (Netlify allows 50 MB per function zip; deploy refuses zips over 45 MB).
   Not listed: "order". The others run the same order.js; "order" redirects to them. */
const FN_SPLIT = { apcards: 'order2', ap2: 'order2', priority: 'order2', apwork: 'order3', ap1: 'order3', mh: 'order3', dose: 'order3' };
const ASSETS = JSON.parse(fs.readFileSync(path.join(SRC, 'assets-map.json'), 'utf8'));

const COURSES = ['Anatomy & Physiology I', 'Anatomy & Physiology II', 'Pathophysiology', 'Pharmacology', 'Fundamentals', 'OB / Maternal-Newborn', 'Med-Surg I', 'Med-Surg II', 'Critical Care', 'Pediatrics', 'Mental Health'];
const COURSE_SLUG = {
  'Anatomy & Physiology I': 'anatomy-physiology-1', 'Anatomy & Physiology II': 'anatomy-physiology-2',
  'Pathophysiology': 'pathophysiology', 'Pharmacology': 'pharmacology', 'OB / Maternal-Newborn': 'ob-maternal-newborn',
  'Med-Surg I': 'med-surg-1', 'Med-Surg II': 'med-surg-2', 'Critical Care': 'critical-care', 'Pediatrics': 'pediatrics', 'Fundamentals': 'fundamentals', 'Mental Health': 'mental-health'
};
const CHAPTER_DESIGN = { 'Anatomy & Physiology I': 'Chapter', 'Anatomy & Physiology II': 'Chapter', 'Pathophysiology': 'PathoChapter', 'Pharmacology': 'PharmChapter', 'Pediatrics': 'PedsChapter',
  'OB / Maternal-Newborn': 'OBChapter', 'Med-Surg I': 'MS1Chapter', 'Med-Surg II': 'MS2Chapter', 'Critical Care': 'CCChapter', 'Fundamentals': 'FundChapter', 'Mental Health': 'MHChapter' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const encPath = (p) => p.split('/').map(encodeURIComponent).join('/');
const chapterSlug = (num) => {
  const a = /^Atlas\s+(\w+)/i.exec(num); if (a) return 'atlas-' + a[1].toLowerCase();
  const m = /(\d+)\s*$/.exec(num); return 'chapter-' + String(m[1]).padStart(2, '0');
};
const blobRe = /\/_blob\/[0-9a-f]{32}/g;
const fixBlobs = (s, root) => s.replace(blobRe, (b) => {
  if (!ASSETS[b]) throw new Error('unmapped ' + b);
  return root + encPath(ASSETS[b]);
});

/* ------------------------------------------------------------ read designs */
/* Wording fixes applied to every design file wherever the text appears (course page, chapter quiz, study tools, quiz bank). */
const CLINICAL_FIXES = [
  ['A client in cardiac arrest is found unresponsive with no pulse. What does the nurse do first?', 'A client is found unresponsive with no pulse. After calling for help, what does the nurse do first?'],
  ["Restating keeps the focus on the client's feelings and invites more talk.", "Restating keeps the focus on the client's feelings and invites more talk. Next, ask directly about thoughts of suicide."],
  ['"It traps air in the right side of the heart."', '"The classic test answer: it is meant to trap air in the right side of the heart. Also clamp the line and give 100% oxygen. Newer guidance questions the head-down tilt, so follow your facility protocol."'],
  ['<p style="margin: 0; font-size: 15px; line-height: 1.55; color: #3A4657"><strong style="{{q.verdictStyle}}">', '<p role="status" style="margin: 0; font-size: 15px; line-height: 1.55; color: #3A4657"><strong style="{{q.verdictStyle}}">'],
  ["t: 'Safe to give', b: 'The order is inside the safe range", "t: 'Within the safe range you entered', b: 'The order is inside the safe range"],
  ['A patient on vancomycin has a trough above the target range. What does the nurse do?', 'A patient on IV vancomycin has a drug level (trough or AUC) above the target range. What does the nurse do?'],
  ['A high trough means the drug is building up and toxicity is likely.', 'A high level means the drug is building up, and kidney injury is more likely. Many hospitals now dose vancomycin by AUC (target 400 to 600) instead of the trough alone. Either way: hold the dose and notify the prescriber.']
];
function clinicalFixes(s) { for (const [a, b] of CLINICAL_FIXES) s = s.split(a).join(b); return s; }
function readDesign(name) {
  let s = fs.readFileSync(path.join(DESIGN, name + '.dc.html'), 'utf8');
  if (name === 'Course') {
    { /* videos banner on every course that has videos (all but Fundamentals and Mental Health); no longer "New" */
      const A1 = "      isPatho: course === 'Pathophysiology',", A2 = '>New: STAT-RN in motion</strong>';
      if (s.split(A1).length !== 2 || s.split(A2).length !== 2) throw new Error('Course: videos banner not found once');
      s = s.replace(A1, "      isPatho: course !== 'Fundamentals' && course !== 'Mental Health',").replace(A2, '>STAT-RN in motion</strong>');
    }
    const mark = "    };\n    const ch = (num, title)";
    if (s.split(mark).length !== 2) throw new Error('Course: BANK end not found once');
    const extra = fs.readFileSync(path.join(__dirname, 'course-extra-q.json'), 'utf8');
    s = s.replace(mark, () => "    };\n    { const EXTRA = " + extra + "; Object.keys(EXTRA).forEach((k) => { if (BANK[k]) BANK[k] = BANK[k].concat(EXTRA[k]); }); }\n    const ch = (num, title)");
    const u1 = '<div style="display: flex; flex-direction: column; gap: 8px">\n<h3 style="margin: 8px 0 0; font-size: 14px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: #B3192E">{{p.title}}</h3>';
    if (s.split(u1).length !== 2) throw new Error('Course: unit heading not found once');
    s = s.replace(u1, '<details class="crs-unit" open style="display: flex; flex-direction: column; gap: 8px">\n<summary class="crs-unit-s"><h3 style="margin: 0; display: inline; font-size: 14px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: #B3192E">{{p.title}}</h3></summary>');
    const u2 = '</sc-for>\n</ol>\n</div>\n</sc-for>';
    if (s.split(u2).length !== 2) throw new Error('Course: unit end not found once');
    s = s.replace(u2, '</sc-for>\n</ol>\n</details>\n</sc-for>');
  }
  s = clinicalFixes(s);
  const x0 = s.indexOf('<x-dc>') + 6, x1 = s.indexOf('</x-dc>');
  let body = s.slice(x0, x1);
  const h0 = body.indexOf('<helmet>'), h1 = body.indexOf('</helmet>');
  const helmet = h0 >= 0 ? body.slice(h0 + 8, h1) : '';
  if (h0 >= 0) body = body.slice(0, h0) + body.slice(h1 + 9);
  const sc = s.indexOf('<script type="text/x-dc"');
  const code = s.slice(s.indexOf('>', sc) + 1, s.indexOf('</script>', sc)).trim();
  if (!code.startsWith('class Component extends DCLogic')) throw new Error(name + ': unexpected script start');
  return { name, helmet, body, code };
}
const NAMES = ['Header', 'Main', 'About', 'Donate', 'Downloads', 'StudyTools', 'Shop', 'Product', 'Cart', 'Course', 'Chapter', 'PathoChapter', 'PharmChapter', 'PedsChapter', 'Legal', 'FutureRN', 'Pathopharm', 'PedsDose', 'NGN', 'Compare', 'FundChapter', 'MHChapter', 'OBChapter', 'MS1Chapter', 'MS2Chapter', 'CCChapter'];
const D = {};
for (const n of NAMES) D[n] = readDesign(n);

/* ------------------------------------------------------------ A&P-only shop (for now)
 * Only the A&P lab products and the A&P Lab Bundle are listed. The other
 * products stay in the design so they can come back by setting ALL_PRODUCTS=1. */
const AP_ONLY = process.env.ALL_PRODUCTS !== '1';
/* Cleanup (Dec 2026): the NCLEX textbook is hidden until it is close to launch (after May 2028). */
const AP_IDS = ['disease', 'pharmguide', 'ob', 'peds', 'priority', 'ap1', 'ap2', 'apcards', 'apwork', 'dose', 'templates'], AP_BUNDLES = ['b-aplab', 'bundle-clinical-survival', 'bundle-complete'];
const NEW_BUNDLES = [{ id: 'bundle-clinical-survival', name: 'Clinical Survival Bundle', price: 54.99, was: 86.96, items: ['disease', 'pharmguide', 'ob', 'peds'] },
  { id: 'bundle-complete', name: 'Complete STAT-RN Bundle', price: 79.99, was: 157.9, items: ['disease', 'pharmguide', 'ob', 'peds', 'ap1', 'ap2', 'apcards', 'apwork', 'dose', 'priority', 'mh', 'templates'] }];
const HIDDEN_PRODUCTS = [];
/* Files of products hidden from the shop: still paid, so they must never be copied to the public site. */
const HIDDEN_FILES = [];
function must(name, t, a, b) {
  const n = t.split(a).length - 1;
  if (n !== 1) throw new Error(name + ': expected once, found ' + n + ': ' + a.slice(0, 60));
  return t.replace(a, () => b);
}

/* 3-tier bundle row (Dec 2026): anchor right, "Most popular" center, entry left. Mobile shows the center card first. */
function tierBundles(sec) {
  const h = sec.indexOf('<div style="display: grid;');
  if (h < 0 || !/bundle_aplab/.test(sec)) throw new Error('Shop: bundle grid not found');
  const SR = 'position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap';
  const card = (o) => `<article class="tier${o.pop ? ' tier-pop' : ''}" aria-labelledby="${o.key}-h" style="position: relative; border: ${o.pop ? '2px solid #1F5FA8' : '1.5px solid #E1E5EB'}; border-radius: 18px; padding: ${o.pop ? '30px' : '24px'} 24px 24px; display: flex; flex-direction: column; gap: 12px; background: ${o.pop ? '#F4F8FD' : '#FFFFFF'}${o.pop ? '; box-shadow: 0 18px 40px rgba(31,95,168,0.18)' : ''}">
${o.pop ? '<span style="position: absolute; top: -14px; left: 50%; transform: translateX(-50%); white-space: nowrap; padding: 5px 14px; border-radius: 999px; background: #1F5FA8; color: #FFFFFF; font-size: 13px; font-weight: 700; letter-spacing: .5px">Our pick</span>\n' : ''}<div style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 12.5px; letter-spacing: 1.5px; color: ${o.pop ? '#1F5FA8' : '#C8102E'}">${o.tag}</div>
<h3 id="${o.key}-h" style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 23px; line-height: 1.2">${o.name}</h3>
<ul style="margin: 0; padding-left: 18px; font-size: 15px; line-height: 1.7; color: #3D4757">${o.items.map((x) => '<li>' + x + '</li>').join('')}</ul>
<div style="margin-top: auto; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px"><span style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 36px">${o.price}</span><span style="font-size: 15px; color: #5B6676; text-decoration: line-through"><span style="${SR}">Regular price </span>${o.was}</span><span style="font-size: 13px; font-weight: 700; color: #1E6B3A; background: #E8F4EC; border-radius: 999px; padding: 2px 9px">Save ${o.save}</span></div>
${o.note ? '<p style="margin: -4px 0 0; font-size: 14px; line-height: 1.5; color: #3D4757">' + o.note + '</p>\n' : ''}<button type="button" onClick="{{${o.bind}.add}}" disabled="{{${o.bind}.added}}" style="min-height: 48px; border-radius: 10px; border: 0; background: ${o.pop ? '#C8102E' : '#0F1B2D'}; color: #FFFFFF; font: inherit; font-weight: 600; cursor: pointer">{{${o.bind}.label}}</button>
</article>`;
  const grid = `<style>.tiers{container-type:inline-size;padding-top:14px}.tiers>div{display:grid;grid-template-columns:1fr;gap:26px}.tiers .tier-pop{order:-1}@container (min-width: 720px){.tiers>div{grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch}.tiers .tier-pop{order:0;transform:scale(1.035);z-index:1}}</style>
<div class="tiers"><div>
${card({ key: 'b-aplab', bind: 'bundle_aplab', tag: 'PRE-NURSING · 4 PDFs', name: 'A&amp;P Lab Bundle', items: ['A&amp;P I Lab Booklet', 'A&amp;P II Lab Booklet', 'A&amp;P Lab Practical Cards', 'A&amp;P Lab Workbook'], price: '$17.99', was: '$23.96', save: '$5.97' })}
${card({ key: 'b-clinical', bind: 'bundle_cs', pop: true, tag: 'OUR PICK · 4 PDFs', name: 'Clinical Survival Bundle', items: ['Disease Survival Guide', 'Pharm Survival Guide', 'OB Survival Guide', 'Peds Survival Guide'], price: '$39.99', was: '$55.96', save: '$15.97', note: 'Just $10.01 more than buying Disease + Pharm alone.' })}
${card({ key: 'b-complete', bind: 'bundle_cmp', tag: 'BEST VALUE · ALL 12 PDFs', name: 'Complete STAT-RN Bundle', items: ['All 5 Clinical Survival Guides', 'All 4 A&amp;P Lab Guides', 'Dosage Calculations Workbook', 'Priority Guide for the NCLEX-RN®', 'Clinical Templates'], price: '$59.99', was: '$122.89', save: '$62.90' })}
</div></div>
`;
  /* the grid div runs to the end of the section body: replace it and its articles */
  const end = sec.lastIndexOf('</div>\n</div>');
  if (end < h) throw new Error('Shop: bundle grid end not found');
  return sec.slice(0, h) + grid + sec.slice(end + '</div>\n'.length);
}
if (AP_ONLY) {
  for (const n of ['Shop', 'Product', 'Cart']) {
    let c = D[n].code;
    c = c.replace(/^    const CATALOG = (\[.*\]);$/m, (m, j) => {
      const all = JSON.parse(j); if (n === 'Shop') all.forEach((x) => { if (!AP_IDS.includes(x.id)) { HIDDEN_PRODUCTS.push(x.id); if (x.file) HIDDEN_FILES.push(x.file); } });
      return '    const CATALOG = ' + JSON.stringify(all.filter((x) => AP_IDS.includes(x.id))) + ';';
    });
    c = c.replace(/^    const BUNDLES = (\[.*\]);$/m, (m, j) => '    const BUNDLES = ' + JSON.stringify(JSON.parse(j).filter((x) => AP_BUNDLES.includes(x.id)).concat(NEW_BUNDLES)) + ';');
    /* A bigger bundle replaces any bundle it fully contains (was: only the old library did). */
    c = must(n, c, "!(id === 'b-all' && bundleOf(c))) : cart.slice();", "!(bundleOf(c) && bundleOf(c).items.every((i) => b.items.includes(i)))) : cart.slice();");
    if (n === 'Shop') {
      c = must(n, c, "(id === 'b-all' ? 'Add the library' : 'Add the bundle')", "'Add bundle to cart'");
      c = must(n, c, "bundle_all: bun('b-all'),", "bundle_all: bun('b-all'),\n      bundle_cs: bun('bundle-clinical-survival'),\n      bundle_cmp: bun('bundle-complete'),");
    }
    if (n === 'Product') {
      c = must(n, c, "x.items.includes(p.id) && x.id !== 'b-all')[0] || BUNDLES.find((x) => x.id === 'b-all');", "x.items.includes(p.id) && x.id !== 'bundle-complete')[0] || BUNDLES.find((x) => x.id === 'bundle-complete' && x.items.includes(p.id));");
      c = must(n, c, "b.id === 'b-all' ? 'All 17 STAT-RN products'", "b.id === 'bundle-complete' ? 'All 10 STAT-RN PDFs'");
      c = must(n, c, "wasText: '$' + b.was,", "wasText: '$' + Number(b.was).toFixed(2),");
    }
    if (n === 'Shop') c = c.replace(/const STAGES = \[[^\n]*\];/, 'const STAGES = [];');
    D[n].code = c;
  }
  if (HIDDEN_PRODUCTS.length !== 6) throw new Error('A&P-only shop: expected 6 hidden products, got ' + HIDDEN_PRODUCTS.length);
  const SOON = `<section id="coming-soon" aria-labelledby="soon-h" style="max-width: 1200px; margin: 0 auto; padding: 8px 32px 40px; box-sizing: border-box">
<div style="display: flex; flex-direction: column; gap: 12px; padding: 28px; border: 1px solid #F1D77A; border-left: 6px solid #E0B800; border-radius: 16px; background: #FFF8D6">
<span style="align-self: flex-start; padding: 4px 10px; border-radius: 999px; background: #0F1B2D; color: #FFE58A; font-size: 12px; font-weight: 700; letter-spacing: 1px">INCOMING SHIFT</span>
<h2 id="soon-h" style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: clamp(26px, 3vw, 36px); line-height: 1.15">More guides are on the way. Please hold for report.</h2>
<p style="margin: 0; font-size: 17px; line-height: 1.6; color: #3A4657">More guides are still being written between clinicals, care plans, and a medically concerning number of energy drinks. Like your patient’s 0400 labs, they’re pending.</p>
<p style="margin: 0; font-size: 17px; line-height: 1.6; color: #3A4657">Want first dibs? Join the waitlist and we’ll tell you the second they drop. No call light needed.</p>
<a href="Main.dc.html#waitlist" style="align-self: flex-start; display: inline-flex; align-items: center; min-height: 48px; padding: 0 20px; border-radius: 10px; background: #0F1B2D; color: #FFFFFF; font-weight: 600; text-decoration: none">Join the waitlist</a>
</div>
</section>
`;
  let s = D.Shop.body;
  s = must('Shop', s, '>The big idea, the numbers, what the nurse does first, and red flags.</p>', '>Every disease, drug class, topic, and lab station gets one page, laid out the same way.</p>');
  s = must('Shop', s, 'Letter size, double-sided, with flashcards that cut cleanly to 3 × 5.', 'Booklets and the workbook print on letter paper. Flashcards fit 3 × 5 index cards.');
  s = must('Shop', s, 'Save up to $184 with a bundle', 'Save up to $62.90 with a bundle');
  s = must('Shop', s, 'Printable study guides, flashcards, and NCLEX® practice made by a nursing student who works nights in a PICU. One topic per page, with the traps and memory hooks that stick.',
    'The Disease, Pharm, OB, and Peds Survival Guides, the Priority Guide for the NCLEX-RN®, plus printable A&amp;P lab booklets, practical cards, and a workbook, made by a nursing student who works nights in a PICU. One topic per page, with the traps and memory hooks that stick.');
  s = must('Shop', s, '>17</span><span style="font-size: 13px; color: #D5DBE3">printable products', '>12</span><span style="font-size: 13px; color: #D5DBE3">printable guides');
  s = must('Shop', s, '>261</span><span style="font-size: 13px; color: #D5DBE3">practice questions', '>406</span><span style="font-size: 13px; color: #D5DBE3">lab structures');
  s = must('Shop', s, '>664</span><span style="font-size: 13px; color: #D5DBE3">flashcards', '>74</span><span style="font-size: 13px; color: #D5DBE3">diseases covered');
  s = must('Shop', s, 'Pick where you are in nursing school.', 'The Disease, Pharm, OB, and Peds Survival Guides, the Priority Guide for the NCLEX-RN®, and everything for the A&amp;P lab practical, ready to print.');
  const b0 = s.indexOf('<section id="bundles"'), b1 = s.indexOf('</section>', b0);
  let sec = s.slice(b0, b1);
  sec = sec.replace(/<img src="[^"]*" alt="An open STAT-RN book[^>]*>\n?/, '');
  sec = tierBundles(sec);
  if (/An open STAT-RN book|bundle_(clin|nclex|all)\./.test(sec)) throw new Error('Shop: old bundle art or cards left');
  s = s.slice(0, b0) + SOON + sec + s.slice(b1);
  s = must('Shop', s, '>Next Gen ready</h3>', '>Exam &amp; practical ready</h3>');
  s = must('Shop', s, 'Matrix, drop-down, highlight, and bowtie items, plus 6 unfolding case studies.', 'Next Gen NCLEX case studies with rationales in every survival guide, and look-and-name practice for the A&amp;P lab practical.');
  s = must('Shop', s, 'are the cheapest way in.</p></details>', 'are the cheapest way in.</p></details>\n<details style="background: #FFFFFF; border: 1px solid #E1E5EB; border-radius: 12px; padding: 16px 18px"><summary style="cursor: pointer; font-weight: 600; font-size: 17px">What is your refund policy?</summary><p style="margin: 10px 0 0; font-size: 15.5px; line-height: 1.6; color: #3D4757">Get a full refund within 14 days, no questions asked (one per student). If a file won’t open, you bought a duplicate or you picked the wrong guide (these fixes don’t use up your one refund), email <a href="mailto:help@statrneducation.com" style="color: #B3192E; font-weight: 600">help@statrneducation.com</a> and I’ll make it right. See our full <a href="../policies/#refunds" style="color: #B3192E; font-weight: 600">Refunds page</a> for details.</p></details>');
  s = must('Shop', s, 'without leaving the STAT-RN site.', 'through Stripe checkout.');
  s = must('Shop', s, 'Message us through the shop and we’ll send it again.', 'Email <a href="mailto:help@statrneducation.com" style="color: #B3192E; font-weight: 600">help@statrneducation.com</a> and we’ll send it again.');
  s = s.replace(/<details\b(?:(?!<\/details>)[\s\S])*?Are the NCLEX® questions real exam questions\?[\s\S]*?<\/details>\n?/, '');
  if (s.includes('Are the NCLEX® questions')) throw new Error('Shop: NCLEX question not removed');
  D.Shop.body = s;
  D.Product.body = must('Product', D.Product.body, 'Browse all 17 products', 'Browse the shop');
  let m = D.Main.body;
  m = must('Main', m, '17 study products made by a nursing student for nursing students. Instant PDF, print at home.', 'The Disease, Pharm, OB, and Peds Survival Guides, the Priority Guide for the NCLEX-RN®, and A&amp;P lab study tools, made by a nursing student for nursing students. Instant PDF, print at home. More guides are coming soon (we’re still in clinicals too).');
  m = must('Main', m, 'src="/_blob/527d94142bbe8776634eaf945a2e87d7" alt="An open STAT-RN book with the rest of the STAT-RN products fanned out around it"', 'src="/_blob/c95d83c328de31a5388868fec96cf813" alt="The STAT-RN A&amp;P I Lab Booklet on a laptop, tablet and phone"');
  m = must('Main', m, 'Disease, Pharm, OB, and Peds guides, plus A&amp;P lab booklets.', 'Disease (74 diseases), Pharm (45 drug classes), OB (73 topics), and Peds (86 topics), one page each. Plus the NCLEX® Priority Guide (31 strategy topics) and A&amp;P I and II lab booklets.');
  m = must('Main', m, '>Flashcards</h3>', '>Practical cards</h3>');
  m = must('Main', m, '664 printable 3 × 5 cards: pharm, labs, med math, OB, peds, and A&amp;P lab.', '300 picture flashcards, one 3 × 5 card per page. Quiz yourself before the practical.');
  m = must('Main', m, '>NCLEX® prep</h3>', '>Lab workbook</h3>');
  m = must('Main', m, '261 practice questions, 6 case studies, and a priority guide.', 'Practice for all 24 A&amp;P labs, with every answer on the back.');
  m = must('Main', m, 'From $17 →', '$6.99 →');
  m = must('Main', m, '>Clinical tools</h3>', '>A&amp;P Lab Bundle</h3>');
  m = must('Main', m, 'Pocket guide and fill-in templates for clinical days.', 'All four A&amp;P lab guides in one download. Save $5.97.');
  m = must('Main', m, 'From $10 →', '$17.99 →');
  m = must('Main', m, 'Want it all? The <a href="Shop.dc.html#bundles"', 'Want the whole set? The <a href="Shop.dc.html#bundles"');
  m = must('Main', m, '>Complete STAT-RN Library</a> is $99 for all 17.', '>Complete STAT-RN Bundle</a> is $59.99 for all 12 PDFs (you save $62.90).');
  /* textbook promo (INCOMING SHIFT 2028) removed in the Dec 2026 cleanup; restore from bk/build.pre-cleanup.js line 135 near launch */
  m = m.replace(/<a href="Shop\.dc\.html"(\s[^>]*><h3[^>]*>A&amp;P Lab Bundle<\/h3>)/, (x, r) => '<a href="Shop.dc.html#bundles"' + r);
  if (!/<a href="Shop\.dc\.html#bundles"[^>]*><h3[^>]*>A&amp;P Lab Bundle<\/h3>/.test(m)) throw new Error('Main: bundle card link not set');
  D.Main.body = m;
}

/* Cleanup (Dec 2026): bundles lead the shop, single guides follow, and the merch teaser is gone. */
{
  let s = D.Shop.body;
  const mi = s.indexOf('<section id="merch"'), me = s.indexOf('</section>', mi) + '</section>'.length;
  if (mi < 0 || s.slice(mi + 8, me).includes('<section')) throw new Error('Shop: merch section not found cleanly');
  s = s.slice(0, mi) + s.slice(me).replace(/^\n+/, '\n');
  const bi = s.indexOf('<section id="bundles"'), be = s.indexOf('</section>', bi) + '</section>'.length;
  if (bi < 0 || s.slice(bi + 8, be).includes('<section')) throw new Error('Shop: bundles section not found cleanly');
  const bun = s.slice(bi, be);
  s = s.slice(0, bi) + s.slice(be);
  const pi = s.indexOf('<section id="products"');
  if (pi < 0) throw new Error('Shop: products section not found');
  s = s.slice(0, pi) + bun.replace('border-top: 1px solid #E1E5EB; ', '') + '\n' + s.slice(pi);
  s = s.replace('>Find what you need right now</h2>', '>Or pick a single guide</h2>');
  if (/id="merch"|COMING SOON/.test(s)) throw new Error('Shop: merch left');
  D.Shop.body = s;
}

/* Launch promo (Dec 2026): one line under the shop intro. The code itself lives in Stripe (promotion code LAUNCH).
   Set LAUNCH_PROMO to false to take the line down when the promo ends. */
const LAUNCH_PROMO = true;
if (LAUNCH_PROMO) {
  const end = 'One topic per page, with the traps and memory hooks that stick.</p>';
  if (D.Shop.body.split(end).length !== 2) throw new Error('Shop: intro paragraph not found once');
  // Launch banner removed Dec 24, 2026 (student prices are the regular prices now).
}

/* ------------------------------------------------------------ template transforms */
function toTemplate(body) {
  return body
    .replace(/<sc-if\b/g, '<template data-sc="if"').replace(/<\/sc-if>/g, '</template>')
    .replace(/<sc-for\b/g, '<template data-sc="for"').replace(/<\/sc-for>/g, '</template>')
    .replace(/<dc-import\b/g, '<template data-sc="import"').replace(/<\/dc-import>/g, '</template>')
    .replace(/ hint-placeholder-(val|count)="[^"]*"/g, '').replace(/ hint-size="[^"]*"/g, '');
}
/* File links. PDFs open in a new tab to read or print (no download attribute); PowerPoint files download. */
function plainDownloads(t) {
  return t.replace(/<a ([^>]*?)onClick="\{\{[\w.]*[sS]ave\w*\}\}"([^>]*)>/g, (m, a, b) => {
    if (!/onClick="\{\{[\w.]*savePptx\}\}"/.test(m)) {
      if (!/ target="_blank" rel="noopener"/.test(m) || !/ aria-label="/.test(m)) throw new Error('PDF link needs target, rel and an aria-label: ' + m.slice(0, 120));
      return '<a ' + (a + b).trim() + '>';
    }
    const attrs = (a + b).replace(/ ?target="_blank"/, '').replace(/ ?rel="noopener"/, '');
    return '<a ' + attrs.trim() + ' download>';
  });
}

const WAITLIST_FIELDS = '<input type="hidden" name="form-name" value="waitlist"><p hidden><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>';
function mainForms(t) {
  let i = 0;
  t = t.replace(/<form style="([^"]*)">/g, (m, style) => {
    const which = ['hero', 'cta'][i++];
    return `<form name="waitlist" method="POST" action="welcome/" data-netlify="true" netlify-honeypot="bot-field" data-nf-form style="${style}">${WAITLIST_FIELDS}<input type="hidden" name="source" value="${which}">`;
  });
  if (i !== 2) throw new Error('expected 2 waitlist forms, got ' + i);
  t = t.replace(/<input id="(hero|cta)-email" type="email"/g, '<input id="$1-email" name="email" type="email" required autocomplete="email"');
  t = t.replace(/<button type="button" onClick="\{\{(heroSubmit|ctaSubmit)\}\}"/g, '<button type="button" data-nf-submit onClick="{{$1}}"');
  return t;
}
function aboutForm(t) {
  t = t.replace('<form name="feedback" method="POST" data-netlify="true"', '<form name="feedback" method="POST" action="../thanks/" data-netlify="true" netlify-honeypot="bot-field" data-nf-form');
  t = t.replace('<input type="hidden" name="form-name" value="feedback">', '<input type="hidden" name="form-name" value="feedback"><p hidden><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>');
  t = t.replace('<button type="button" onClick="{{sendFb}}"', '<button type="button" data-nf-submit onClick="{{sendFb}}"');
  return t;
}
/* Shop waitlist form, shown while a checkout link is empty */
function shopWaitlist(id, dark) {
  const label = dark ? '#FFFFFF' : '#0F1B2D';
  return `<template data-sc="if" value="{{wlOpen}}"><form name="shop-waitlist" method="POST" action="../thanks/" data-netlify="true" netlify-honeypot="bot-field" data-nf-form style="display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end">
<input type="hidden" name="form-name" value="shop-waitlist"><input type="hidden" name="product" value="{{wlProduct}}"><p hidden><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
<div style="flex: 1 1 200px; display: flex; flex-direction: column; gap: 6px"><label for="${id}" style="font-size: 14px; font-weight: 600; color: ${label}">Email me when checkout opens</label>
<input id="${id}" name="email" type="email" required autocomplete="email" placeholder="you@school.edu" style="min-height: 48px; padding: 0 14px; border: 1px solid #C5CCD6; border-radius: 8px; font: inherit; font-size: 16px; background: #FFFFFF; color: #0F1B2D; box-sizing: border-box; width: 100%"></div>
<button type="button" data-nf-submit onClick="{{joinWaitlist}}" style="min-height: 48px; padding: 0 20px; border: 0; border-radius: 8px; background: #C8102E; color: #FFFFFF; font: inherit; font-size: 16px; font-weight: 600; cursor: pointer">Join the waitlist</button>
</form></template><template data-sc="if" value="{{wlDone}}"><p role="status" style="margin: 0; padding: 14px 16px; border-radius: 10px; background: #EAF6EF; border: 1px solid #B7DCC7; font-weight: 600; color: #1F7A4D">You're on the list! We'll email you when checkout opens.</p></template>`;
}
function productCheckout(t) {
  const btn = '<button type="button" onClick="{{add}}" disabled="{{added}}" style="{{addStyle}}">{{addLabel}}</button>';
  if (!t.includes(btn)) throw new Error('product add button not found');
  return t.replace(btn, `<template data-sc="if" value="{{canAdd}}">${btn}</template><template data-sc="if" value="{{isSoon}}"><span style="display: inline-flex; align-items: center; min-height: 52px; padding: 0 24px; border-radius: 12px; background: #FFF3C4; border: 1.5px solid #E0B800; color: #0F1B2D; font-size: 17px; font-weight: 700">{{soonLabel}}</span></template>` + `
<template data-sc="if" value="{{hasCheckout}}"><button type="button" onClick="{{buyNow}}" disabled="{{paying}}" data-checkout style="display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 28px; border: 0; border-radius: 12px; background: #0F1B2D; color: #FFFFFF; font: inherit; font-size: 17px; font-weight: 600; cursor: pointer">{{buyLabel}}</button></template>
<template data-sc="if" value="{{payErr}}"><p role="alert" style="flex: 1 1 100%; margin: 0; padding: 12px 14px; border-radius: 10px; background: #FDECEE; border: 1px solid #F3B8C0; color: #8A1023; font-size: 15px">{{payErrText}}</p></template>
<template data-sc="if" value="{{noCheckout}}"><div style="flex: 1 1 100%; display: flex; flex-direction: column; gap: 10px; padding: 16px; border: 1.5px dashed #C5CCD6; border-radius: 12px; background: #F7F8FA"><button type="button" disabled style="align-self: flex-start; min-height: 48px; padding: 0 22px; border-radius: 10px; border: 0; background: #C5CCD6; color: #FFFFFF; font: inherit; font-size: 16px; font-weight: 600">Checkout not open yet</button>${shopWaitlist('wl-product', false)}</div></template>`);
}
function cartCheckout(t) {
  const btn = '<button type="button" disabled style="min-height: 52px; border-radius: 12px; border: 0; background: #C5CCD6; color: #FFFFFF; font: inherit; font-size: 17px; font-weight: 600">Checkout coming soon</button>';
  if (!t.includes(btn)) throw new Error('cart checkout button not found');
  t = t.replace('<span style="font-size: 14px; line-height: 1.5; color: #3D4757">Checkout opens when the STAT-RN store launches. You’ll pay right on this page and download your PDFs right away.</span>',
    '<span style="font-size: 14px; line-height: 1.5; color: #3D4757">{{checkoutNote}}</span>');
  return t.replace(btn, `<template data-sc="if" value="{{oneCheckout}}"><button type="button" onClick="{{checkoutAll}}" disabled="{{paying}}" data-checkout style="display: flex; align-items: center; justify-content: center; width: 100%; min-height: 52px; border: 0; border-radius: 12px; background: #C8102E; color: #FFFFFF; font: inherit; font-size: 17px; font-weight: 600; cursor: pointer">{{payLabel}}</button></template>
<template data-sc="if" value="{{payErr}}"><p role="alert" style="margin: 0; padding: 12px 14px; border-radius: 10px; background: #FDECEE; border: 1px solid #F3B8C0; color: #8A1023; font-size: 15px">{{payErrText}}</p></template>
<template data-sc="if" value="{{noCheckout}}">${btn}${shopWaitlist('wl-cart', false)}</template>`);
}
function shopCheckout(t) {
  const b = /<button type="button" onClick="\{\{checkout\}\}"([^>]*)>Check out · \{\{totalText\}\}<\/button>/.exec(t);
  if (!b) throw new Error('shop checkout button not found');
  t = t.replace(b[0], `<button type="button" onClick="{{checkout}}" disabled="{{paying}}" data-checkout${b[1]}>{{coLabel}}</button>
<template data-sc="if" value="{{payErr}}"><p role="alert" style="margin: 0; padding: 10px 12px; border-radius: 10px; background: #FDECEE; border: 1px solid #F3B8C0; color: #8A1023; font-size: 14px">{{payErrText}}</p></template>`);
  const note = 'Checkout opens when the STAT-RN store launches. Your crash cart is saved on this device.';
  if (!t.includes(note)) throw new Error('shop checkout note not found');
  return t.replace(note, '{{coNoteText}}');
}
function shopMerch(t) {
  // merch "Get early access" link -> on-page waitlist form
  const m = /<a href="\[YOUR SHOP WAITLIST FORM LINK\]"[^>]*>[^<]*<\/a>/.exec(t);
  if (!m) throw new Error('merch link not found');
  return t.replace(m[0], shopWaitlist('wl-merch', false).replace('Email me when checkout opens', 'Email me when merch drops'));
}

/* ------------------------------------------------------------ script transforms */
function scriptFor(name, root) {
  let c = D[name].code;
  c = c.replace(/try \{ dl = window\.claude && window\.claude\.use \? await window\.claude\.use\('downloads'\) : null; \} catch \(err\) \{ dl = null; \}/g, 'dl = null;');
  if (/window\.claude/.test(c)) throw new Error(name + ': window.claude left');
  c = c.replace(/^    const CATALOG = \[.*$/m, '    const CATALOG = window.STATRN_CATALOG;').replace(/^    const BUNDLES = \[.*$/m, '    const BUNDLES = window.STATRN_BUNDLES;');
  c = c.replace(/showUpsell: total > 99 && !cart\.includes\('b-all'\)/g, "showUpsell: BUNDLES.some((x) => x.id === 'b-all') && total > 99 && !cart.includes('b-all')");
  c = fixBlobs(c, root);
  let out = `/* ${name} page logic, from design/${name}.dc.html */\nDC.define('${name}', ${c});\n`;
  if (EXTRA[name]) out += EXTRA[name] + '\n';
  if (CHAPTER_NAMES.has(name)) {
    const q = 'const qs = note ? note.questions : [];';
    if (out.split(q).length !== 2) throw new Error(name + ': quiz data line not found once');
    out = out.replace(q, q + " try { window.__statrnPartner = { course: course, curNum: cur.num }; } catch (e) {}");
  }
  return out;
}
/* Additions to the design logic, kept outside the design code. */
const WL = `
  v.wlOpen = !st.wlDone; v.wlDone = !!st.wlDone;
  v.joinWaitlist = () => this.setState({ wlDone: true });`;
const SHOP_LIVE = `
  const S = window.STATRN_SHOP;
  v.paying = !!st.paying; v.payErr = !!st.payErr; v.payErrText = st.payErr || '';
  const pay = (ids) => { if (!S || st.paying) return; this.setState({ paying: true, payErr: '' }); S.start(ids).then((msg) => this.setState({ paying: false, payErr: msg })); };`;
const LISTEN = (name) => `(function (C) { const dm = C.prototype.componentDidMount; C.prototype.componentDidMount = function () {
  if (dm) dm.call(this); this._shop = () => this.forceUpdate(); window.addEventListener('statrn-shop', this._shop); }; })(DC.registry('${name}'));`;
/* Wide screens: tapping a lesson video opens it in a pop-up over the page; only one video plays at a time. */
const VIDEO_POPUP = `(function () {
  var mq = window.matchMedia('(min-width: 900px)'), dlg = null, opener = null;
  function build() {
    var st = document.createElement('style');
    st.textContent = '.ppm{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(15,27,45,.8);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:ppmIn .18s ease-out}.ppm[hidden]{display:none}'
      + '.ppm-box{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px}'
      + '.ppm-v video{display:block;height:min(80vh,880px);width:auto;max-width:86vw;aspect-ratio:9/16;object-fit:contain;background:#000;border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.45)}'
      + '.ppm-t{margin:0;color:#fff;font:600 17px Inter,system-ui,sans-serif;text-align:center}'
      + '.ppm-x{position:absolute;top:0;right:-60px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#0F1B2D;font:700 22px/44px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}'
      + '.ppm-x:hover{background:#FDECEE;color:#B3192E}.ppm-x:focus-visible{outline:3px solid #FF5A6E;outline-offset:3px}'
      + 'html.statrn-dark .ppm{filter:invert(1) hue-rotate(180deg)}html.statrn-dark .ppm video{filter:none}'
      + '@keyframes ppmIn{from{opacity:0}to{opacity:1}}@media (prefers-reduced-motion:reduce){.ppm{animation:none}}';
    document.head.appendChild(st);
    dlg = document.createElement('div');
    dlg.className = 'ppm'; dlg.hidden = true;
    dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
    dlg.innerHTML = '<div class="ppm-box"><button type="button" class="ppm-x" aria-label="Close video" title="Close (Esc)">\\u2715</button><div class="ppm-v"></div><p class="ppm-t"></p></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    dlg.querySelector('.ppm-x').addEventListener('click', close);
  }
  function open(v) {
    if (!dlg) build();
    opener = v;
    var c = v.cloneNode(true);
    c.removeAttribute('preload'); c.setAttribute('autoplay', ''); c.autoplay = true; c.setAttribute('playsinline', '');
    var box = dlg.querySelector('.ppm-v'); box.innerHTML = ''; box.appendChild(c);
    var card = v.closest('.pp-card'), h = card && card.querySelector('h2, h3');
    dlg.querySelector('.ppm-t').textContent = h ? h.textContent : (v.getAttribute('data-title') || '');
    dlg.setAttribute('aria-label', v.getAttribute('aria-label') || 'Video');
    dlg.hidden = false; document.documentElement.style.overflow = 'hidden';
    dlg.querySelector('.ppm-x').focus();
    var pr = c.play(); if (pr && pr.catch) pr.catch(function () {});
  }
  function close() {
    if (!dlg || dlg.hidden) return;
    var c = dlg.querySelector('video'); if (c) c.pause();
    dlg.querySelector('.ppm-v').innerHTML = '';
    dlg.hidden = true; document.documentElement.style.overflow = '';
    if (opener && opener.focus) opener.focus();
  }
  document.addEventListener('click', function (e) {
    var v = e.target;
    if (!mq.matches || !v || v.tagName !== 'VIDEO' || !v.closest || !v.closest('.pp-card, .pp-vid')) return;
    e.preventDefault(); e.stopPropagation(); v.pause(); open(v);
  }, true);
  document.addEventListener('play', function (e) {
    var v = e.target;
    if (v && v.tagName === 'VIDEO') {
      var all = document.querySelectorAll('video');
      for (var i = 0; i < all.length; i++) if (all[i] !== v && !all[i].paused && !all[i].loop) all[i].pause();
    }
    if (!mq.matches || !v || v.tagName !== 'VIDEO' || !v.closest || !v.closest('.pp-card, .pp-vid')) return;
    v.pause(); open(v);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (!dlg || dlg.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      var x = dlg.querySelector('.ppm-x'), v = dlg.querySelector('video');
      if (e.shiftKey && document.activeElement === x) { e.preventDefault(); v.focus(); }
      else if (!e.shiftKey && document.activeElement === v) { e.preventDefault(); x.focus(); }
    }
  });
})();
/* Pause a playing video once it scrolls mostly off the screen (inline videos only, not the pop-up or looping ones). */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      var v = en.target;
      if (en.intersectionRatio < 0.25 && !v.paused) v.pause();
      if (v.paused) io.unobserve(v);
    });
  }, { threshold: [0, 0.25] });
  document.addEventListener('play', function (e) {
    var v = e.target;
    if (!v || v.tagName !== 'VIDEO' || v.loop || (v.closest && v.closest('.ppm'))) return;
    io.observe(v);
  }, true);
})();`;
const PARTNER = fs.readFileSync(path.join(__dirname, 'partner.js'), 'utf8');
const EXTRA = {
  Pathopharm: `(function () {
  function go() {
    var h = location.hash; if (!/^#v-[a-z0-9-]+$/.test(h)) return;
    var n = 0, t = setInterval(function () {
      var el = document.getElementById(h.slice(1));
      if (el || ++n > 40) { clearInterval(t); if (!el) return;
        el.style.scrollMarginTop = '110px';
        el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        el.style.transition = 'box-shadow .4s'; el.style.boxShadow = '0 0 0 4px #FF5A6E';
        setTimeout(function () { el.style.boxShadow = ''; }, 2600); }
    }, 100);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('hashchange', go);
  // Weekly Friday releases: a card with data-rel shows its drop date until then (same schedule as Study tools).
  function gate() {
    var cs = document.querySelectorAll('.pp-card[data-rel]'); if (!cs.length) return false;
    cs.forEach(function (c) {
      var t = Date.parse(c.getAttribute('data-rel')); if (!(t > Date.now()) || c.getAttribute('data-gated')) return;
      c.setAttribute('data-gated', '1');
      var v = c.querySelector('video'), d = new Date(t).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'America/New_York' });
      if (v) { var b = document.createElement('div'); var p = v.getAttribute('poster');
        b.className = 'pp-soon';
        b.style.cssText = 'aspect-ratio:9/16;max-height:420px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#fff;text-align:center;background:#0F1B2D' + (p ? ' url(' + p + ') center/cover' : '') + ';background-blend-mode:multiply;font-family:Space Grotesk,sans-serif';
        b.innerHTML = '<span style="background:#C8102E;border-radius:999px;padding:6px 14px;font-weight:700;letter-spacing:1px;font-size:13px;text-transform:uppercase">New video drops</span><span style="font-size:24px;font-weight:700;background:rgba(15,27,45,.8);padding:2px 10px;border-radius:8px">' + d + ' · 12 pm ET</span>';
        v.replaceWith(b); }
      c.querySelectorAll('details').forEach(function (x) { x.style.display = 'none'; });
    });
    return true;
  }
  var gn = 0, gt = setInterval(function () { if (gate() || ++gn > 60) clearInterval(gt); }, 100);
})();

` + VIDEO_POPUP,
  StudyTools: VIDEO_POPUP,
  Header: `/* Courses menu: close on a click or tap outside it, and on Escape */
(function () { function openBtn() { return document.querySelector('.hdr-courses > button[aria-expanded="true"]'); }
  document.addEventListener('pointerdown', function (e) { var b = openBtn(); if (!b) return; var t = e.target; if (t && t.closest && t.closest('.hdr-courses')) return; b.click(); }, true);
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var b = openBtn(); if (b) { b.click(); b.focus(); } }); })();
document.addEventListener('pointerdown', function (e) { var a = e.target && e.target.closest && e.target.closest('.ppw'); if (!a) return; a.classList.remove('ppw-go'); void a.offsetWidth; a.classList.add('ppw-go'); setTimeout(function () { a.classList.remove('ppw-go'); }, 2200); });
(function (C) { const base = C.prototype.renderVals; C.prototype.renderVals = function () {
  const v = base.call(this); const n = Date.now();
  /* No sale bars. Holiday logos still show. */
  v.launchOn = false; v.launchNY = false; v.launchXmas = false;
  const ny = n >= Date.parse('2027-01-01T00:00:00-05:00') && n < Date.parse('2027-01-02T00:00:00-05:00');
  v.logoXmas = n >= Date.parse('2026-12-25T00:00:00-05:00') && n < Date.parse('2026-12-26T00:00:00-05:00'); v.logoNY = ny; v.logoHoliday = v.logoXmas || v.logoNY; v.logoNormal = !v.logoHoliday;
  return v; }; })(DC.registry('Header'));`,
  Product: `(function (C) { const base = C.prototype.renderVals; C.prototype.renderVals = function () {
  { const pid = !(this.state && this.state.id) && window.DC_PAGE && window.DC_PAGE.identity && window.DC_PAGE.identity['statrn-product']; if (pid) this.props = Object.assign({}, this.props, { product: pid }); }
  const v = base.call(this); const st = this.state || {}; const p = v.p;${SHOP_LIVE}

  const soonOf = (o) => (o && o.available && Date.now() < Date.parse(o.available)) ? 'Incoming shift' : '';
  v.soonLabel = soonOf(p); v.canAdd = !v.soonLabel; v.isSoon = !!v.soonLabel;
  const ok = !!(S && S.isReady(p.id));
  v.hasCheckout = ok; v.noCheckout = !ok;
  v.buyLabel = st.paying ? 'Opening secure checkout…' : 'Check out now · $' + p.price;
  v.buyNow = () => pay([p.id]); v.wlProduct = p.name;${WL}
  return v; }; })(DC.registry('Product'));
` + LISTEN('Product'),
  Cart: `(function (C) { const base = C.prototype.renderVals; C.prototype.renderVals = function () {
  const v = base.call(this); const st = this.state || {};${SHOP_LIVE}
  const all = window.STATRN_CATALOG.concat(window.STATRN_BUNDLES);
  const lines = (st.cart || []).map((id) => all.find((x) => x.id === id)).filter(Boolean);
  const notReady = lines.filter((x) => !(S && S.isReady(x.id)));
  const ready = lines.length > 0 && notReady.length === 0;
  v.oneCheckout = ready; v.noCheckout = !ready;
  v.payLabel = st.paying ? 'Opening secure checkout…' : 'Check out · ' + v.totalText;
  v.checkoutAll = () => pay(lines.map((x) => x.id));
  const someReady = S && S.ready && S.ready.length && notReady.length < lines.length;
  v.checkoutNote = ready ? 'You pay once for everything on Stripe’s secure checkout page. Your download links appear as soon as you pay.'
    : (S && S.ready && S.ready.length) ? 'Not on sale yet: ' + notReady.map((x) => x.name).join(', ') + '. ' + (someReady ? 'Remove ' + (notReady.length > 1 ? 'them' : 'it') + ' to check out the rest, or join the waitlist below.' : 'Join the waitlist below and we will email you when it opens.')
    : 'Checkout opens when the STAT-RN store launches. Join the waitlist and we will email you.';
  v.wlProduct = (notReady.length ? notReady : lines).map((x) => x.name).join(', ');${WL}
  return v; }; })(DC.registry('Cart'));
` + LISTEN('Cart'),
  Shop: `(function (C) { const base = C.prototype.renderVals; C.prototype.renderVals = function () {
  const v = base.call(this); const st = this.state || {}; v.wlProduct = 'Merch';${WL}${SHOP_LIVE}
  const soonOf = (o) => (o && o.available && Date.now() < Date.parse(o.available)) ? 'Incoming shift' : '';
  v.products = (v.products || []).map((p) => { const sl = soonOf(p); return sl ? Object.assign({}, p, { added: true, addLabel: sl, add: () => {},
    addStyle: 'min-height: 44px; padding: 0 16px; border-radius: 10px; border: 1.5px solid #E0B800; font: inherit; font-weight: 700; background: #FFF3C4; color: #0F1B2D; cursor: default' }) : p; });
  let ids = []; try { ids = JSON.parse(localStorage.getItem('statrn-cart') || '[]'); } catch (e) {}
  const all = window.STATRN_CATALOG.concat(window.STATRN_BUNDLES);
  const notReady = ids.filter((id) => !(S && S.isReady(id))).map((id) => (all.find((x) => x.id === id) || {}).name).filter(Boolean);
  const ready = ids.length > 0 && notReady.length === 0;
  v.coLabel = st.paying ? 'Opening secure checkout…' : 'Check out · ' + v.totalText;
  v.checkout = ready ? () => pay(ids) : () => this.setState({ coNote: true });
  v.coNoteText = (S && S.ready && S.ready.length)
    ? 'Not on sale yet: ' + notReady.join(', ') + '. ' + (notReady.length < ids.length ? 'Remove ' + (notReady.length > 1 ? 'them' : 'it') + ' to check out the rest.' : 'Remove it to check out.')
    : 'Checkout opens when the STAT-RN store launches. Your crash cart is saved on this device.';
  return v; }; })(DC.registry('Shop'));
` + LISTEN('Shop')
};

/* ------------------------------------------------------------ catalog.js */
function writeCatalog() {
  const code = D.Shop.code;
  const cat = eval('(' + /^    const CATALOG = (\[.*\]);$/m.exec(code)[1] + ')');
  const bun = eval('(' + /^    const BUNDLES = (\[.*\]);$/m.exec(code)[1] + ')');
  const strip = (o) => JSON.parse(fixBlobs(JSON.stringify(o), '@ROOT@'));
  // The product PDF (field "file") is what buyers pay for: it goes to the private
  // function bundle, never to the public site.
  const fnProducts = {}, fnBundles = {};
  const C = cat.map((o) => {
    const rel = o.file ? decodeURIComponent(fixBlobs(o.file, '')) : '';
    const has = !!rel && fs.existsSync(path.join(SRC, rel));
    if (rel) PAID.add(rel);
    fnProducts[o.id] = Object.assign({ name: o.name, price: o.price, file: has ? path.basename(rel) : null }, FN_SPLIT[o.id] ? { fn: FN_SPLIT[o.id] } : {}, o.sale ? { sale: o.sale } : {}, o.available ? { available: o.available } : {});
    const r = strip(o); delete r.file; r.deliverable = has; return r;
  });
  for (const f of HIDDEN_FILES) { const rel = decodeURIComponent(fixBlobs(f, '')); if (rel) HIDDEN_PAID.add(rel); }
  const B = bun.map((o) => {
    fnBundles[o.id] = { name: o.name, price: o.price, items: o.items };
    const r = strip(o); r.deliverable = o.items.every((id) => fnProducts[id] && fnProducts[id].file); return r;
  });
  FN_DATA = { products: fnProducts, bundles: fnBundles };
  if (VIDEO_CODES.length) {
    const bad = VIDEO_CODES.filter((id) => !fnProducts[id]);
    if (bad.length) throw new Error('VIDEO_CODES: no product ' + bad.join(', '));
    FN_DATA.videoCodeIds = VIDEO_CODES;
    if (LIBRARY_TEST_INBOX) FN_DATA.libraryTestInbox = true;   // test builds only: @example.test addresses get the 6-digit code back
  }
  const line = (o) => '  ' + JSON.stringify(o) + ',';
  const key = (o) => ` *   ${o.id.padEnd(12)} ${o.name} ($${o.price})${o.deliverable ? '' : '  [no PDF yet: stays "coming soon"]'}`;
  const js = `/*
 * STAT-RN shop catalog: the single source for the Shop, product pages and Cart.
 *
 * ========================= HOW CHECKOUT TURNS ON =========================
 * Payments run through Stripe Checkout, one payment for the whole cart.
 * You don't paste anything here. In Stripe, give each product's price a
 * "Lookup key" equal to its id below. A product goes on sale as soon as it has
 * a price with that lookup key AND its PDF is in the site's private files.
 * Until then the site shows "Checkout coming soon" and the waitlist form.
 *
 * Lookup keys (product and bundle ids):
${C.map(key).join('\n')}
${B.map(key).join('\n')}
 * =========================================================================
 */

/* Product data (from design/Shop.dc.html). */
(function () {
  var ROOT = (window.DC_PAGE && window.DC_PAGE.root) || '';
  var fix = function (o) { return JSON.parse(JSON.stringify(o).replace(/@ROOT@/g, ROOT)); };
  var CATALOG = [
${C.map(line).join('\n')}
  ];
  var BUNDLES = [
${B.map(line).join('\n')}
  ];
  /* Scheduled launch and sale: before "available" the product shows as coming soon; during "sale" it shows the
     sale price next to the regular price. Checkout charges whatever the server's clock says. */
  var now = Date.now();
  CATALOG.forEach(function (o) {
    if (o.available && now < Date.parse(o.available)) { o.deliverable = false; if (o.soonBadge) o.badge = o.soonBadge; if (o.soonFormat) o.format = o.soonFormat; }
    else if (o.sale && now >= Date.parse(o.sale.start) && now < Date.parse(o.sale.end)) { if (o.sale.price) { o.regular = o.price; o.price = o.sale.price; } o.onSale = true; if (o.sale.badge) o.badge = o.sale.badge; if (o.sale.format) o.format = o.sale.format; }
  });
  window.STATRN_CATALOG = CATALOG.map(fix);
  window.STATRN_BUNDLES = BUNDLES.map(fix);
})();
`;
  fs.mkdirSync(path.join(OUT, 'js'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'js', 'catalog.js'), js);
  return { cat, bun };
}

/* ------------------------------------------------------------ head */
function collectHead() {
  let css = new Set(), fonts = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=Caveat:wght@500;700&family=Patrick+Hand&display=swap';
  for (const n of NAMES) {
    const re = /<style>([\s\S]*?)<\/style>/g; let m;
    while ((m = re.exec(D[n].helmet))) m[1].split('\n').map((l) => l.trim()).filter(Boolean).forEach((l) => css.add(l));
  }
  return { css: [...css].join('\n'), fonts };
}
const HEAD = collectHead();
fs.mkdirSync(path.join(OUT, 'css'), { recursive: true });
copyDir(path.join(HERE, 'static', 'fonts'), path.join(OUT, 'fonts'));
fs.writeFileSync(path.join(OUT, 'css', 'site.css'), '/* STAT-RN styles, collected from the design pages. Fonts are self-hosted (SIL Open Font License). */\n' + fs.readFileSync(path.join(HERE, 'static', 'fonts.css'), 'utf8') + '\n' + HEAD.css + '\n' + fs.readFileSync(path.join(HERE, 'static', 'extra.css'), 'utf8'));

/* Social profiles. The footer of every design already links TikTok and Instagram; YouTube is added at build time. */
const YOUTUBE_URL = 'https://www.youtube.com/@StudywithSTATRN';
const ORG_LD = '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'STAT-RN', url: SITE + '/', logo: SITE + '/icon-512.png', sameAs: ['https://www.tiktok.com/@studywithstatrn', 'https://www.instagram.com/studywithstatrn/', YOUTUBE_URL] }) + '</script>\n';
const SITE_LD = '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'STAT-RN', alternateName: ['STAT-RN Education', 'statrneducation.com'], url: SITE + '/' }) + '</script>\n';
function headHtml(p) {
  const url = SITE + '/' + p.path;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="only light">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
${p.noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="STAT-RN">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${p.ogImage || SITE + '/media/hero-poster2.jpg'}">
<meta name="twitter:card" content="summary_large_image">
${p.path === '' ? SITE_LD + ORG_LD : ''}${p.extraHead || ''}<meta name="theme-color" content="#C8102E">
<link rel="icon" href="${p.root}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${p.root}favicon-48.png" sizes="48x48" type="image/png">
<link rel="icon" href="${p.root}favicon-96.png" sizes="96x96" type="image/png">
<link rel="icon" href="${p.root}favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${p.root}apple-touch-icon.png">
<link rel="manifest" href="${p.root}site.webmanifest">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="STAT-RN">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<script>if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})</script>
${p.design === 'Main' ? `<link rel="preload" href="${p.root}media/hero-poster2.jpg" as="image" fetchpriority="high">\n` : ''}<link rel="preload" href="${p.root}fonts/inter-85f3b60b.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${p.root}fonts/spacegrotesk-a57c9413.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${p.root}css/site.css">
<script>window.DC_PAGE=${JSON.stringify({ page: p.design, root: p.root, identity: p.identity || null })};try{if(localStorage.getItem('statrn-dark')==='1')document.documentElement.classList.add('statrn-dark')}catch(e){}${FN_DATA ? `try{var k=JSON.parse(localStorage.getItem('statrn-cart')||'[]'),ok=${JSON.stringify(Object.keys(FN_DATA.products).concat(Object.keys(FN_DATA.bundles)))};k=Array.isArray(k)?k:[];var n=k.filter(function(x,i){return ok.indexOf(x)>-1&&k.indexOf(x)===i});if(n.length!==k.length)localStorage.setItem('statrn-cart',JSON.stringify(n))}catch(e){}` : ''}</script>
<script defer src="${p.root}js/analytics.js"></script>
</head>
<body>
`;
}

/* ------------------------------------------------------------ pages */
const pages = [];
const depthRoot = (p) => '../'.repeat((p.match(/\//g) || []).length);
/* Launch week (Dec 25 to Jan 1): the textbook promo jumps to the top of the home page, and a
   bar under the header on every page points to the sale. Outside that week both stay hidden. */
function launchTop(t) {
  const i = t.indexOf('<section id="textbook-promo"'), j = t.indexOf('</section>\n', i) + 11;
  if (i < 0 || t.indexOf('<section id="textbook-promo"', i + 1) >= 0) throw new Error('Main: textbook promo not found once');
  const sec = t.slice(i, j);
  const top = sec.replace('id="textbook-promo"', 'id="textbook-launch"').replace(/id="tbp-([a-z]+)"/g, 'id="tbl-$1"').replace('aria-labelledby="tbp-h"', 'aria-labelledby="tbl-h"').replace('padding: 24px 32px 8px', 'padding: 32px 32px 8px');
  t = t.slice(0, i) + '<template data-sc="if" value="{{tbpNotSale}}">' + sec + '</template>\n' + t.slice(j);
  const k = t.indexOf('<section id="top"');
  if (k < 0) throw new Error('Main: hero not found');
  return t.slice(0, k) + '<template data-sc="if" value="{{tbpSale}}">' + top + '</template>\n' + t.slice(k);
}
function launchBar(t) {
  const k = t.indexOf('<header style=');
  if (k < 0 || t.indexOf('<header style=', k + 1) >= 0) throw new Error('Header: header not found once');
  const fw = (cls, c1, c2) => '<svg class="fw ' + cls + '" width="40" height="40" viewBox="-20 -20 40 40" aria-hidden="true"><g class="r1">' + [0,30,60,90,120,150,180,210,240,270,300,330].map((a) => '<line x1="0" y1="-5" x2="0" y2="-13" stroke="' + c1 + '" stroke-width="2.4" stroke-linecap="round" transform="rotate(' + a + ')"></line>').join('') + '</g><g class="r2">' + [15,75,135,195,255,315].map((a) => '<circle cx="0" cy="-16" r="1.8" fill="' + c2 + '" transform="rotate(' + a + ')"></circle>').join('') + '</g></svg>';
  const ny = '<template data-sc="if" value="{{launchNY}}"><style>#ny-bar .fw{flex:0 0 auto;overflow:visible}#ny-bar .fw g{transform-origin:0 0;animation:fwBurst 1.9s ease-out infinite}#ny-bar .fw .r2{animation-delay:.12s}#ny-bar .fw.b{animation-delay:.9s}#ny-bar .fw.b g{animation-delay:.95s}#ny-bar .fw.b .r2{animation-delay:1.07s}@keyframes fwBurst{0%{transform:scale(.15);opacity:0}12%{opacity:1}65%{transform:scale(1);opacity:1}100%{transform:scale(1.15);opacity:0}}@media (prefers-reduced-motion: reduce){#ny-bar .fw g{animation:none}}</style><a id="launch-bar" class="ny" href="/shop/textbook/" style="display: flex; align-items: center; justify-content: center; gap: 10px; background: #0F1B2D; color: #FFFFFF; text-decoration: none; font-family: Inter, system-ui, sans-serif; font-size: 15px; line-height: 1.4; text-align: center; padding: 8px 12px"><span id="ny-bar" style="display: contents">' + fw('a', '#FFE58A', '#E0233F') + '<span><strong style="font-weight: 700; color: #FFE58A">Happy New Year!</strong> Last day of the sale: 25% off the NCLEX-RN\u00ae Prep Textbook with code <span style="padding: 1px 8px; border-radius: 6px; background: #C8102E; color: #FFFFFF; font-weight: 700; letter-spacing: .5px">DEC25</span>, ends tonight. <span style="text-decoration: underline; font-weight: 600; white-space: nowrap">Shop now \u2192</span></span>' + fw('b', '#FF6B81', '#FFE58A') + '</span></a></template>\n';
  const bar = ny + '<template data-sc="if" value="{{launchXmas}}"><a id="launch-bar" href="/shop/textbook/" style="display: block; background: #C8102E; color: #FFFFFF; text-decoration: none; font-family: Inter, system-ui, sans-serif; font-size: 15px; line-height: 1.4; text-align: center; padding: 11px 16px"><strong style="font-weight: 700">\u{1F384} The NCLEX-RN® Prep Textbook is here.</strong> 25% off with code <span style="padding: 1px 8px; border-radius: 6px; background: #FFE58A; color: #0F1B2D; font-weight: 700; letter-spacing: .5px">DEC25</span> through Jan 1. <span style="text-decoration: underline; font-weight: 600; white-space: nowrap">Shop now →</span></a></template>\n';
  return t.slice(0, k) + bar + t.slice(k);
}
/* Holiday logo: on Dec 25 the heart rhythm becomes a string of Christmas lights, and on Jan 1 it
   fires off fireworks. Every other day it is the normal logo. Same size and line, so the header never shifts. */
function holidayLogo(t) {
  const re = /<svg class="statrn-pulse"[\s\S]*?<\/svg>/g, m = t.match(re);
  if (!m || m.length !== 1) throw new Error('Header: logo heart rhythm not found once');
  const f = (n) => +n.toFixed(2);
  const polar = (r, a) => [f(r * Math.sin(a * Math.PI / 180)), f(-r * Math.cos(a * Math.PI / 180))];
  /* Dec 25: a lit Christmas tree in place of the heart rhythm. */
  const star = (cx, cy, R, r) => 'M' + Array.from({ length: 10 }, (_, i) => { const [x, y] = polar(i % 2 ? r : R, i * 36); return f(cx + x) + ' ' + f(cy + y); }).join(' L') + ' Z';
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tiers = [[3.8, 12.5, 5.2], [8, 18, 8.2], [12.5, 23.5, 11.2], [17, 29, 14], [21.5, 34, 16.8]];
  const tierPath = ([ty, by, w]) => { const n = Math.max(3, Math.round(w / 2.3)); let d = 'M20 ' + ty + ' L' + f(20 + w) + ' ' + by; for (let i = n; i > 0; i--) { const x1 = 20 - w + (2 * w) * (i - 1) / n, xm = 20 - w + (2 * w) * (i - 0.5) / n; d += ' Q' + f(xm) + ' ' + f(by - 1.7) + ' ' + f(x1) + ' ' + f(by + (i % 2 ? 0.4 : 0)); } return d + ' Z'; };
  const needleCols = ['#2E8B47', '#3FA45A', '#1B6B34', '#4DB86A', '#256F3B'];
  const needles = ([ty, by, w]) => Array.from({ length: Math.round(w * 4.5) }, () => { const t = 0.3 + rnd() * 0.7, y = ty + (by - ty) * t, hw = w * t, x = 20 + (rnd() * 2 - 1) * hw * 0.82, dir = x >= 20 ? 1 : -1; return '<line x1="' + f(x) + '" y1="' + f(y) + '" x2="' + f(x + dir * (0.4 + rnd() * 0.6)) + '" y2="' + f(y + 0.4 + rnd() * 0.5) + '" stroke="' + needleCols[Math.floor(rnd() * 5)] + '" stroke-width=".32" stroke-linecap="round"></line>'; }).join('');
  const tierSvg = tiers.slice().reverse().map((tr) => { const d = tierPath(tr); return '<path d="' + d + '" fill="url(#holiT)"></path>' + needles(tr) + '<path d="' + d + '" fill="url(#holiSh)"></path>'; }).join('');
  const glass = (id, c1, c2, c3) => '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset=".18" stop-color="' + c1 + '"></stop><stop offset=".7" stop-color="' + c2 + '"></stop><stop offset="1" stop-color="' + c3 + '"></stop></radialGradient>';
  const balls = [[16.2, 15.6, 'R'], [23.6, 19.6, 'G'], [13, 24.4, 'B'], [26.6, 25.8, 'R'], [18.6, 29.6, 'S'], [10.4, 31.4, 'G'], [29.6, 32.2, 'B'], [21.8, 10.6, 'S'], [17.5, 21.5, 'G']];
  const lightCols = ['#FFE9A8', '#FFB347', '#FF5A5A', '#7FC4FF', '#FFE9A8', '#9CFF9C'];
  const lights = [];
  for (let k = 0; lights.length < 22 && k < 400; k++) { const y = 7 + rnd() * 26, tr = tiers.find(([ty, by]) => y >= ty + 1 && y <= by - 0.6); if (!tr) continue; const hw = tr[2] * (y - tr[0]) / (tr[1] - tr[0]) * 0.88, x = 20 + (rnd() * 2 - 1) * hw; if (balls.some(([bx, by]) => Math.hypot(bx - x, by - y) < 2.2) || lights.some(([lx, ly]) => Math.hypot(lx - x, ly - y) < 2.4)) continue; lights.push([f(x), f(y)]); }
  const swag = 'M13.4 13.6 Q20 17.8 26.4 12.8 M9.9 22 Q20 27.8 30.2 21.2 M6.6 30.6 Q20 36.4 33.6 29.8';
  const tree = '<svg class="statrn-pulse holi" width="1.25em" height="1.25em" viewBox="0 0 40 40" aria-hidden="true" style="display: inline-block; vertical-align: -0.2em; margin: 0 0.12em; overflow: visible">'
    + '<defs><linearGradient id="holiT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F8F4A"></stop><stop offset="1" stop-color="#0D4A22"></stop></linearGradient>'
    + '<linearGradient id="holiSh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".12"></stop><stop offset=".45" stop-color="#FFFFFF" stop-opacity="0"></stop><stop offset="1" stop-color="#000000" stop-opacity=".42"></stop></linearGradient>'
    + '<linearGradient id="holiBark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6B4428"></stop><stop offset="1" stop-color="#2E1B0E"></stop></linearGradient>'
    + '<linearGradient id="holiGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6C2"></stop><stop offset=".45" stop-color="#F2C230"></stop><stop offset="1" stop-color="#9C6B05"></stop></linearGradient>'
    + '<linearGradient id="holiBoxR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8344F"></stop><stop offset="1" stop-color="#8A0C1F"></stop></linearGradient>'
    + '<linearGradient id="holiBoxG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3FA0FF"></stop><stop offset="1" stop-color="#14408F"></stop></linearGradient>'
    + glass('holiR', '#FF5A6E', '#C8102E', '#5E0612') + glass('holiG', '#FFE07A', '#D9A420', '#6E4E08') + glass('holiB', '#7FB2FF', '#2D62D6', '#0D2563') + glass('holiS', '#F4F7FB', '#B9C3D0', '#5D6878')
    + '<filter id="holiBlur" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation=".8"></feGaussianBlur></filter>'
    + '<radialGradient id="holiStarGlow"><stop offset="0" stop-color="#FFF7C8" stop-opacity=".95"></stop><stop offset="1" stop-color="#FFD84D" stop-opacity="0"></stop></radialGradient></defs>'
    + '<ellipse cx="20" cy="37.4" rx="15" ry="1.7" fill="#E6EDF5"></ellipse><ellipse cx="20" cy="37" rx="10" ry="1" fill="#FFFFFF"></ellipse>'
    + '<rect x="18.6" y="32.5" width="2.8" height="4.2" fill="url(#holiBark)"></rect>'
    + tierSvg
    + '<path d="' + swag + '" fill="none" stroke="#9C7410" stroke-width=".55" opacity=".9"></path><path d="' + swag + '" fill="none" stroke="#F6D36B" stroke-width=".9" stroke-linecap="round" stroke-dasharray=".05 1.1" class="tinsel"></path>'
    + balls.map(([x, y, c]) => '<rect x="' + f(x - 0.4) + '" y="' + f(y - 1.75) + '" width=".8" height=".6" fill="#C9A23A"></rect><circle cx="' + x + '" cy="' + y + '" r="1.25" fill="url(#holi' + c + ')"></circle>').join('')
    + lights.map(([x, y], i) => '<circle class="halo g' + (i % 3) + '" cx="' + x + '" cy="' + y + '" r="1.7" fill="' + lightCols[i % 6] + '" filter="url(#holiBlur)"></circle>').join('')
    + lights.map(([x, y], i) => '<circle class="orn g' + (i % 3) + '" cx="' + x + '" cy="' + y + '" r=".48" fill="' + lightCols[i % 6] + '"></circle>').join('')
    + '<rect x="7.5" y="33.4" width="7" height="4.6" rx=".4" fill="url(#holiBoxR)"></rect><rect x="10.5" y="33.4" width="1" height="4.6" fill="url(#holiGold)"></rect><rect x="7.5" y="35.2" width="7" height=".9" fill="url(#holiGold)"></rect><path d="M11 33.4 q-2.3 -2 -3 -.2 q1.3 .8 3 .2 q2.3 -2 3 -.2 q-1.3 .8 -3 .2" fill="none" stroke="#E2B53A" stroke-width=".75"></path>'
    + '<rect x="25.6" y="32.8" width="7.2" height="5.3" rx=".4" fill="url(#holiBoxG)"></rect><rect x="28.7" y="32.8" width="1" height="5.3" fill="#E9EEF5"></rect><rect x="25.6" y="35" width="7.2" height=".9" fill="#E9EEF5"></rect>'
    + '<rect x="15" y="35.2" width="4.2" height="3.1" rx=".35" fill="url(#holiBoxR)"></rect><rect x="16.6" y="35.2" width=".9" height="3.1" fill="#F4F7FB"></rect>'
    + '<circle class="glow" cx="20" cy="3.6" r="6.5" fill="url(#holiStarGlow)"></circle>'
    + '<path d="' + star(20, 3.8, 3.8, 1.6) + '" fill="url(#holiGold)" stroke="#8A6005" stroke-width=".35" stroke-linejoin="round"></path>'
    + '<path d="' + star(19.6, 3.4, 1.4, 0.6) + '" fill="#FFFBE0" opacity=".8"></path></svg>';
  /* Jan 1: fireworks go off in place of the heart rhythm: a rocket climbs, then a red, white and blue burst with long trailing sparks. */
  const burst = (cx, cy, s, cls, inner, outer, tips) => {
    const o = Array.from({ length: 28 }, (_, i) => { const a = i * 360 / 28 + (i % 2) * 4; const [x1, y1] = polar(4 * s, a), [x2, y2] = polar((i % 2 ? 12 : 14) * s, a); return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + outer[i % outer.length] + '" stroke-width="' + f(0.9 * s + 0.2) + '" stroke-linecap="round"></line>'; }).join('');
    const tp = Array.from({ length: 14 }, (_, i) => { const [x, y] = polar(15.3 * s, i * 360 / 14 + 6); return '<circle cx="' + x + '" cy="' + y + '" r="' + f(0.7 * s + 0.15) + '" fill="' + tips + '"></circle>'; }).join('');
    const n = Array.from({ length: 18 }, (_, i) => { const [x1, y1] = polar(1.4 * s, i * 20), [x2, y2] = polar(7.5 * s, i * 20); return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + inner + '" stroke-width="' + f(0.8 * s + 0.15) + '" stroke-linecap="round"></line>'; }).join('');
    const willow = [-3, 0, 3].map((dx) => '<path d="M' + f(dx * s * 0.5) + ' 0 Q' + f(dx * s) + ' ' + f(6 * s) + ' ' + f(dx * s * 1.3) + ' ' + f(13 * s) + '" fill="none" stroke="#FFF3D6" stroke-width="' + f(0.6 * s + 0.1) + '" stroke-linecap="round" opacity=".8"></path>').join('');
    return '<g transform="translate(' + cx + ' ' + cy + ')"><g class="fwb ' + cls + '">' + o + tp + n + willow + '<circle r="' + f(1.6 * s) + '" fill="#FF2D44"></circle></g></g>';
  };
  const rocket = (x, y1, y2, cls) => '<line class="fwr ' + cls + '" pathLength="100" x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="#FFE7B0" stroke-width="1" stroke-linecap="round"></line>';
  const fw = '<svg class="statrn-pulse holi" width="1.5em" height="1em" viewBox="0 0 48 32" aria-hidden="true" style="display: inline-block; vertical-align: -0.12em; margin: 0 0.06em; overflow: visible">'
    + rocket(24, 34, 12, 'k1') + rocket(9, 34, 14, 'k2') + rocket(39, 34, 10, 'k3')
    + burst(9, 13, 0.55, 'k2', '#FFFFFF', ['#3A6BFF', '#FF4D5E'], '#9DB4FF')
    + burst(39, 9, 0.6, 'k3', '#FFE58A', ['#FF4D5E', '#FFB13B'], '#FFE58A')
    + burst(24, 11, 1, 'k1', '#FFFFFF', ['#FF3B4F', '#FF3B4F', '#5B7CFF'], '#7F9BFF') + '</svg>';
  const css = '<style>.holi .orn{animation:holiBlink 1.5s steps(1,end) infinite}.holi .halo{opacity:0;animation:holiHalo 1.5s steps(1,end) infinite}.holi .g1{animation-delay:.5s}.holi .g2{animation-delay:1s}'
    + '.holi .glow{animation:holiGlow 1.5s ease-in-out infinite}.holi .tinsel{animation:holiTinsel 1.2s linear infinite}'
    + '@keyframes holiBlink{0%{opacity:1}66%{opacity:.3}}@keyframes holiHalo{0%{opacity:1}66%{opacity:.08}}@keyframes holiGlow{0%,100%{opacity:.45}50%{opacity:1}}@keyframes holiTinsel{to{stroke-dashoffset:-3.6}}'
    + '.holi .fwr{stroke-dasharray:22 200;stroke-dashoffset:22;opacity:0;animation:holiRocket 3s ease-out infinite}.holi .fwb{filter:drop-shadow(0 0 .8px rgba(255,235,235,.9));transform-origin:0 0;opacity:0;animation:holiBurst 3s ease-out infinite}'
    + '.holi .k2{animation-delay:1s}.holi .k3{animation-delay:2s}'
    + '@keyframes holiRocket{0%{stroke-dashoffset:22;opacity:1}24%{stroke-dashoffset:-78;opacity:1}27%,100%{stroke-dashoffset:-78;opacity:0}}'
    + '@keyframes holiBurst{0%,24%{transform:scale(.08);opacity:0}28%{opacity:1}55%{transform:scale(1);opacity:1}100%{transform:scale(1.12) translateY(2px);opacity:0}}'
    + '@media (prefers-reduced-motion: reduce){.holi .orn,.holi .glow,.holi .tinsel{animation:none}.holi .halo{animation:none;opacity:.6}.holi .fwr{display:none}.holi .fwb{animation:none;opacity:1}}</style>';
  const rep = '<template data-sc="if" value="{{logoNormal}}">' + m[0] + '</template><template data-sc="if" value="{{logoXmas}}">' + tree + '</template><template data-sc="if" value="{{logoNY}}">' + fw + '</template>';
  t = t.replace(m[0], rep);
  const h = t.indexOf('<header style=');
  return t.slice(0, h) + '<template data-sc="if" value="{{logoHoliday}}">' + css + '</template>\n' + t.slice(h);
}
/* Header "Videos" tab: the letters roll like an ocean wave on hover, focus or tap (STAT-RN in motion). */
function ppWave(t) {
  const old = 'style="{{ppStyle}}">Videos</a>';
  if (t.split(old).length !== 2) throw new Error('ppWave: Videos link not found');
  const letters = [...'Videos'].map((c, i) => `<span class="ppw-l" style="--i:${i}">${c}</span>`).join('');
  const wave = '<svg class="ppw-u" viewBox="0 0 120 8" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 4 Q7.5 0 15 4 T30 4 T45 4 T60 4 T75 4 T90 4 T105 4 T120 4 T135 4 T150 4 T165 4 T180 4 T195 4 T210 4 T225 4 T240 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  t = t.replace(old, `style="{{ppStyle}}" class="ppw" aria-label="Videos: STAT-RN in motion" title="STAT-RN in motion videos"><span class="ppw-w" aria-hidden="true">${letters}${wave}</span></a>`);
  const css = `<style>
@media (max-width: 760px){.hdr-nav.open{flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;gap:8px 10px!important}.hdr-nav.open>*:not(.hdr-pill){flex:1 1 100%}.hdr-nav.open>.hdr-pill{flex:0 0 auto!important;width:auto!important;margin:8px 0 0!important}}@media (min-width: 761px) and (max-width: 1100px){.hdr-menu{display:inline-flex!important}.hdr-nav{display:none!important;width:100%;flex-direction:column;align-items:stretch!important;gap:2px!important;padding-top:8px}.hdr-nav.open{display:flex!important}.hdr-nav ul{position:static!important;width:auto!important;max-width:none!important;box-shadow:none!important}.hdr-nav.open{flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;gap:8px 10px!important}.hdr-nav.open>*:not(.hdr-pill){flex:1 1 100%}.hdr-nav.open>.hdr-pill{flex:0 0 auto!important;width:auto!important;margin:8px 0 0!important}}
.ppw{position:relative}
.ppw-w{position:relative;display:inline-flex;white-space:nowrap}
.ppw-l{display:inline-block;transform-origin:50% 100%;will-change:transform}
.ppw-u{position:absolute;left:0;right:0;bottom:-7px;width:100%;height:6px;overflow:hidden;opacity:0;color:#C8102E;transition:opacity .2s}
.ppw-u path{transform:translateX(0)}
.ppw:hover .ppw-l,.ppw:focus-visible .ppw-l,.ppw.ppw-go .ppw-l{animation:ppwRoll 1.2s cubic-bezier(.45,.05,.35,1) infinite;animation-delay:calc(var(--i) * 70ms)}
.ppw.ppw-go:not(:hover) .ppw-l{animation-iteration-count:1}
.ppw:hover .ppw-u,.ppw:focus-visible .ppw-u,.ppw.ppw-go .ppw-u{opacity:1}
.ppw:hover .ppw-u path,.ppw:focus-visible .ppw-u path,.ppw.ppw-go .ppw-u path{animation:ppwSea 1.2s linear infinite}
@keyframes ppwRoll{0%,100%{transform:translateY(0) rotate(0);color:inherit}20%{transform:translateY(-5px) rotate(-6deg);color:#1C7FB8}40%{transform:translateY(1.5px) rotate(4deg);color:#C8102E}60%{transform:translateY(0) rotate(0);color:inherit}}
@keyframes ppwSea{to{transform:translateX(-30px)}}
@media (prefers-reduced-motion: reduce){.ppw .ppw-l,.ppw .ppw-u path{animation:none!important}}
</style>`;
  const i = t.indexOf('<header');
  if (i < 0) throw new Error('ppWave: <header> not found');
  return t.slice(0, i) + css + t.slice(i);
}
/* Quiz game: on phones and tablets an icon button sits in the header next to the menu button;
   on a computer a labeled pill sits in the nav. partner.js is loaded on every page. */
function headerGame(t) {
  const m = '<button type="button" class="hdr-menu"';
  if (t.split(m).length !== 2) throw new Error('Header: menu button not found once');
  const svg = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 11h4M8 9v4"></path><path d="M15 12h.01M18 10h.01"></path><path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.9 7.88A2.5 2.5 0 0 0 4.28 19c.84 0 1.6-.45 2.03-1.17L7.5 16h9l1.19 1.83c.43.72 1.19 1.17 2.03 1.17a2.5 2.5 0 0 0 2.48-2.53l-.9-7.88A4 4 0 0 0 17.32 5z"></path></svg>';
  const b = '<button type="button" class="hdr-game" data-partner="1" aria-haspopup="dialog" aria-label="Quiz each other" title="Quiz each other" style="align-items: center; justify-content: center; width: 48px; height: 48px; margin-left: auto; margin-right: 10px; border: 1.5px solid #C8102E; border-radius: 10px; background: #FDECEE; color: #8A1023; cursor: pointer">' + svg + '</button>';
  /* On a computer the menu button is hidden, so the game gets a labeled pill in the nav, before Future RN. */
  const f = '<a class="hdr-pill" href="FutureRN.dc.html"';
  if (t.split(f).length !== 2) throw new Error('Header: Future RN link not found once');
  const svgS = svg.replace('width="24" height="24"', 'width="20" height="20"');
  const d = '<button type="button" class="hdr-game-d hdr-pill" data-partner="1" aria-haspopup="dialog" style="align-items: center; gap: 8px; min-height: 44px; padding: 0 14px; border: 1.5px solid #C8102E; border-radius: 8px; background: #FDECEE; color: #8A1023; font: inherit; font-size: 15px; font-weight: 700; cursor: pointer; box-sizing: border-box">' + svgS + 'Quiz game</button>';
  const css = '<style>.hdr-game{display:inline-flex!important;flex:0 0 auto}.hdr-game-d{display:none!important}@media (min-width: 1101px){.hdr-game{display:none!important}.hdr-game-d{display:inline-flex!important}}@media (max-width: 1100px){.pq-btn{display:none!important}}</style>';
  /* Phones and tablets: a compact Future RN button sits between the light switch and the game. */
  const fm = '<a class="hdr-future-m" href="FutureRN.dc.html" title="Future RN" style="flex-direction: column; align-items: center; justify-content: center; gap: 2px; width: 52px; height: 48px; margin-left: auto; margin-right: 8px; border: 1.5px solid #C5CCD6; border-radius: 10px; background: #FFFFFF; color: #0F1B2D; text-decoration: none; box-sizing: border-box"><span style="font-size: 10px; font-weight: 700; line-height: 1">Future</span><span style="background: #C8102E; color: #FFFFFF; padding: 1px 5px; border-radius: 3px; font-family: Georgia, \'Times New Roman\', serif; font-size: 12px; font-weight: 700; letter-spacing: 0.5px; line-height: 1.3">RN</span></a>';
  const bm = b.replace('margin-left: auto; margin-right: 10px;', 'margin-left: 0; margin-right: 10px;');
  const css2 = '<style>/* Courses menu: hover highlight */nav.hdr-nav ul li>a{transition:background .12s,color .12s}nav.hdr-nav ul li>a:not([aria-current="true"]):hover,nav.hdr-nav ul li>a:not([aria-current="true"]):focus-visible{background:#F2F4F7!important;color:#B3192E!important}/* Future RN: ID-badge punch hole */a.hdr-future-m,nav a.hdr-pill[href*="future-rn"],nav a.hdr-pill[href*="FutureRN"]{position:relative!important}a.hdr-future-m{padding-top:6px!important}a.hdr-future-m::before,nav a.hdr-pill[href*="future-rn"]::before,nav a.hdr-pill[href*="FutureRN"]::before{content:"";position:absolute;top:4px;left:50%;width:16px;height:5px;margin-left:-8px;border-radius:3px;background:#DDE2E8;box-shadow:inset 0 1px 2px rgba(15,27,45,.45);pointer-events:none}.hdr-future-m{display:inline-flex!important;flex:0 0 auto}@media (min-width: 1101px){.hdr-future-m{display:none!important}}@media (max-width: 1100px){nav a.hdr-pill[href*="future-rn"],nav a.hdr-pill[href*="FutureRN"]{display:none!important}}'
    + '@media (max-width: 760px){header>div{column-gap:8px!important}.hdr-dark-m{margin-left:4px!important}.hdr-future-m{width:48px!important;height:44px!important;margin-right:0!important}.hdr-game,.hdr-menu{width:44px!important;height:44px!important}.hdr-game{margin-right:0!important}}'
    + '@media (max-width: 380px){header [style*="font-size: 24px; letter-spacing: -0.5px"]{font-size:20px!important}.hdr-future-m{width:44px!important}.hdr-game,.hdr-menu{width:42px!important}}'
    + '@media (max-width: 340px){header>div{column-gap:4px!important}.hdr-dark-m{margin-left:0!important}header [style*="font-size: 24px; letter-spacing: -0.5px"]{font-size:18px!important}}</style>';
  return css + css2 + t.replace(m, fm + bm + m).replace(f, d + f);
}

/* Polish pass (Dec 2026): a course picker and a "from TikTok" strip on the home page.
   The stale "New this week: OB" card is retired; the videos card stays. */
/* Zen Room card (home, after "Pick your course"): the whole card is one link to /zen/ with a silent, seamless 16 s loop
   that drifts through four scenes (northern lights, 3 a.m. window, golden water, fireplace), filmed from the real Zen Room with
   statrn-build/zen-src/tools/clips.js. The picture is a lazy image; the video has preload="none"
   and no autoplay: js/zen-screen.js plays it only while it is on screen (never under reduced motion or Data Saver).
   Styles for it and for the hero Postcard button go in the home page head (ZEN_CSS), not in the shared site.css. */
const ZEN_CARD = '<section aria-labelledby="zs-h" class="hp-wrap"><a class="zs-card" href="/zen/" aria-labelledby="zs-h zs-d"><div class="zs-m">'
  + '<img src="/files/zen/zen-scenes-poster.jpg" srcset="/files/zen/zen-scenes-poster-768.jpg 768w, /files/zen/zen-scenes-poster.jpg 1280w" sizes="(min-width: 901px) 660px, calc(100vw - 56px)" alt="" width="1280" height="720" loading="lazy" decoding="async">'
  + '<video class="zs-v" width="1280" height="720" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback aria-hidden="true" tabindex="-1"><source src="/files/zen/zen-scenes-loop.webm" type="video/webm"><source src="/files/zen/zen-scenes-loop.mp4" type="video/mp4"></video></div>'
  + '<div class="zs-tx"><h2 id="zs-h" class="zs-h">Zen Room<svg width="20" height="15" viewBox="0 0 16 12" aria-hidden="true" focusable="false" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M2 5v2M5.5 3v6M12.5 4v4" stroke="#F6EEDC"/><path d="M9 1v10" stroke="#FF5A6E"/></svg></h2>'
  + '<p id="zs-d" class="zs-d">Slow painted scenes and soft sounds for studying. <span>Free, no sign-up.</span><span class="zn-t"> (opens in a new tab)</span></p><span class="zs-go" aria-hidden="true">Open the Zen Room <span>→</span></span></div></a></section>\n';
const ZEN_CSS = '<style>'
  /* hero Postcard button */
  + '.zb-pc{position:relative;display:flex;align-items:center;flex:1 1 100%;box-sizing:border-box;min-height:74px;padding:12px 16px;border:3px solid #F7F1E4;border-radius:12px;overflow:hidden;isolation:isolate;background:#1C2B45;color:#F6EEDC;text-decoration:none;text-shadow:0 1px 2px #0F1B2D73;box-shadow:0 0 0 1px #0F1B2D33,0 6px 16px #0F1B2D2E;transition:transform .4s,box-shadow .4s}'
  + '.zb-pc::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#0F1B2D8C,#0F1B2D52 60%,transparent 86%)}.zb-a{position:absolute;inset:0;width:100%;height:100%;z-index:-2}'
  + '.zb-tx{display:flex;flex-direction:column;gap:2px;max-width:68%;line-height:1.25}.zb-t{display:flex;align-items:center;gap:8px;font:600 17px "Space Grotesk",sans-serif}.zb-s{font-size:13px;color:#E6DECF;text-wrap:balance}'
  + '.zb-pc:hover{transform:translateY(-2px);box-shadow:0 0 0 1px #0F1B2D47,0 10px 22px #0F1B2D3D}.zb-pc:focus-visible{outline:3px solid #FFD84D;outline-offset:3px}'
  + '.zb-sh{animation:zb-d 14s ease-in-out infinite alternate}@keyframes zb-d{to{transform:translateX(-7px)}}'
  + '@media (min-width:700px){div:has(>.zb-pc){display:grid!important;grid-template-columns:auto auto;width:fit-content}.zb-pc{grid-column:1/-1}}'
  /* Zen Room card */
  + '.zs-card{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:center;gap:24px 44px;padding:14px 40px 14px 14px;border-radius:18px;background:#0F1B2D;color:#FFFFFF;text-decoration:none;box-shadow:0 1px 2px rgba(15,27,45,.06),0 10px 28px rgba(15,27,45,.14)}'
  + '.zs-card:hover{color:#FFFFFF}.zs-card:focus-visible{outline:3px solid #FFD84D;outline-offset:0;box-shadow:0 0 0 6px #0F1B2D}'
  + '.zs-m{position:relative;aspect-ratio:16/9;border-radius:11px;overflow:hidden;background:#33425A}.zs-m::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);pointer-events:none}'
  + '.zs-m img,.zs-m video{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}.zs-m video{inset:-1px;width:calc(100% + 2px);height:calc(100% + 2px);visibility:hidden}html.zs-play .zs-m video{visibility:visible}'
  + '.zs-tx{display:flex;flex-direction:column;align-items:flex-start;gap:12px;min-width:0}'
  + '.zs-h{display:flex;align-items:center;gap:12px;margin:0;font-family:\'Space Grotesk\',sans-serif;font-size:32px;line-height:1.15;letter-spacing:-.5px;color:#FFFFFF}'
  + '.zs-d{margin:0;max-width:32ch;font-size:17px;line-height:1.55;color:#D5DCE6}.zs-d span{color:#FFE58A;white-space:nowrap}'
  + '.zs-go{display:inline-flex;align-items:center;gap:8px;min-height:48px;margin-top:6px;padding:0 20px;border-radius:8px;background:#FFFFFF;color:#0F1B2D;font-size:16px;font-weight:700;transition:background-color .2s}@media (hover:hover){.zs-card:hover .zs-go{background:#FFE58A}}'
  + '@media (max-width:900px){.zs-card{grid-template-columns:minmax(0,1fr);padding:12px 12px 22px}.zs-tx{padding:0 8px}.zs-d{max-width:46ch}}'
  + '@media (max-width:760px){.zs-h{font-size:26px}.zs-d{font-size:16px}.zs-go{align-self:stretch;justify-content:center}}'
  + '@media (prefers-reduced-motion:reduce){.zb-sh{animation:none}.zb-pc,.zs-go{transition:none}.zb-pc:hover{transform:none}}'
  /* hero Zen window, phones only: a small square live scene beside the two buttons */
  + '.zw{display:none}@media (max-width:699px){div:has(>.zw){display:grid!important;grid-template-columns:minmax(0,1fr) 116px;align-items:center}div:has(>.zw)>a:nth-child(-n+2){grid-column:1;justify-content:center;padding:0 12px!important;text-align:center}.zw{display:block;position:relative;grid-column:2;grid-row:1/span 2;width:116px;height:116px;box-sizing:border-box;border:3px solid #F7F1E4;border-radius:12px;overflow:hidden;isolation:isolate;background:#33425A;box-shadow:0 0 0 1px #0F1B2D33,0 6px 16px #0F1B2D2E;text-decoration:none}.zw img,.zw video{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;object-position:50% 50%}.zw video{visibility:hidden}html.zw-play .zw video{visibility:visible}.zw-l{position:absolute;left:0;right:0;bottom:0;padding:16px 6px 6px;background:linear-gradient(#0F1B2D00,#0F1B2DC7);color:#F6EEDC;font:600 13px/1.2 "Space Grotesk",sans-serif;text-align:center;text-shadow:0 1px 2px #0F1B2D73}.zw:focus-visible{outline:3px solid #FFD84D;outline-offset:3px}.zb-pc{display:none}}.zb-pc{display:none!important}'
  /* computers open the Zen Room in a new tab; screen readers hear that there */
  + '@media (max-width:699px){section[aria-labelledby="zs-h"]{display:none}}.hdr-find{display:none!important}.zn-t{display:none}@media (min-width:700px){.zn-t{display:inline;position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}}'
  /* dark mode inverts the page: turn both back so the painted scenes keep their colours */
    + 'html.statrn-dark .zb-pc,html.statrn-dark .zs-card{filter:invert(1) hue-rotate(180deg)}html.statrn-dark .zs-card img,html.statrn-dark .zs-card video{filter:none}html.statrn-dark .zw{filter:invert(1) hue-rotate(180deg)}html.statrn-dark .zw img,html.statrn-dark .zw video{filter:none}'
  + '</style>\n';
function mainPolish(t) {
  const a = t.indexOf('<section aria-label="New this week"'), b = t.indexOf('</section>', a) + 10;
  if (a < 0 || t.indexOf('<section aria-label="New this week"', a + 1) >= 0) throw new Error('Main: new-this-week section not found once');
  const courses = [['anatomy-physiology-1', 'A&amp;P I', 12], ['anatomy-physiology-2', 'A&amp;P II', 14], ['fundamentals', 'Fundamentals', 12], ['pathophysiology', 'Pathophysiology', 44],
    ['pharmacology', 'Pharmacology', 16], ['med-surg-1', 'Med-Surg I', 10], ['med-surg-2', 'Med-Surg II', 10], ['ob-maternal-newborn', 'OB / Maternal-Newborn', 12],
    ['pediatrics', 'Pediatrics', 31], ['mental-health', 'Mental Health', 12], ['critical-care', 'Critical Care', 11]];
  const tik = [['Compare tables', '/study-tools/compare/', 'Look-alikes side by side'], ['Pharm', '/pharmacology/', 'Drug notes and quizzes'], ['Med Math', '/study-tools/peds-dose/', 'Dose calculator and practice'], ['NCLEX Prep', '/study-tools/next-gen/', 'Next Gen practice cases'], ['Pathophysiology', '/pathophysiology/', 'Disease notes by body system'], ['All 11 courses', '/#courses', 'Notes, flashcards and quizzes']];
  const css = '<style>.hp-wrap{max-width:1200px;margin:0 auto;padding:0 32px 40px;box-sizing:border-box}.hp-h{margin:0 0 6px;font-family:\'Space Grotesk\',sans-serif;font-size:30px;line-height:1.2;letter-spacing:-.5px;color:#0F1B2D}.hp-sub{margin:0 0 20px;font-size:17px;line-height:1.5;color:#3A4657}'
    + '.hp-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.hp-c{display:flex;flex-direction:column;gap:4px;min-height:76px;justify-content:center;padding:14px 18px;border:1px solid #E1E5EB;border-radius:12px;background:#FFFFFF;color:#0F1B2D;text-decoration:none;transition:border-color .15s,box-shadow .15s,transform .15s}'
    + '.hp-c:hover,.hp-c:focus-visible{border-color:#C8102E;box-shadow:0 6px 18px rgba(15,27,45,.10);transform:translateY(-1px)}.hp-c:focus-visible{outline:3px solid #1F5FA8;outline-offset:2px}.hp-c b{font-family:\'Space Grotesk\',sans-serif;font-size:18px;line-height:1.25}.hp-c span{font-size:14px;color:#5B6676}.hp-c b::after{content:" \\2192";color:#C8102E}'
    + '.hp-tt{display:flex;flex-direction:column;gap:14px;padding:22px 26px;border-radius:14px;background:#0F1B2D;color:#FFFFFF}.hp-tt .hp-e{font-size:13px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#FFD84D}.hp-tt strong{font-family:\'Space Grotesk\',sans-serif;font-size:22px;line-height:1.3}'
    + '.hp-chips{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.hp-chip{display:flex;flex-direction:column;gap:2px;min-height:56px;justify-content:center;padding:10px 16px;border-radius:10px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.22);color:#FFFFFF;text-decoration:none}.hp-chip:hover,.hp-chip:focus-visible{background:rgba(255,255,255,.18);border-color:#FFD84D}.hp-chip:focus-visible{outline:3px solid #FFD84D;outline-offset:2px}.hp-chip b{font-size:16px}.hp-chip span{font-size:13.5px;color:#D5DCE6}'
    + '.hp-tt-m{display:none}@media (max-width:760px){.hp-tt-d{display:none}.hp-tt-m{display:block;width:100%;text-shadow:none}.hp-wrap{padding:0 16px 32px}.hp-h{font-size:26px}.hp-grid{grid-template-columns:1fr 1fr;gap:10px}.hp-c{padding:12px 14px}.hp-c b{font-size:16px}.hp-chips{grid-template-columns:1fr 1fr}.hp-tt{padding:20px 16px}}@media (prefers-reduced-motion:reduce){.hp-c{transition:none}.hp-c:hover{transform:none}}</style>';
  const grid = '<section id="courses" aria-labelledby="courses-h" class="hp-wrap" style="scroll-margin-top: 90px"><h2 id="courses-h" class="hp-h">Pick your course</h2><p class="hp-sub">11 free courses. Every chapter has notes, flashcards and a quiz with rationales.</p><div class="hp-grid">'
    + courses.map(([slug, name, n]) => '<a class="hp-c" href="/' + slug + '/"><b>' + name + '</b><span>' + n + ' chapters</span></a>').join('') + '</div></section>\n';
  const tt = '<section aria-labelledby="tt-h" class="hp-wrap"><div class="hp-tt"><span class="hp-e">Here from TikTok, Instagram or YouTube?</span><strong id="tt-h">Find the lesson behind today’s video</strong><div class="hp-chips">'
    + tik.map(([name, href, sub]) => '<a class="hp-chip" href="' + href + '"><b>' + name + '</b><span>' + sub + '</span></a>').join('') + '</div></div></section>\n';
  let sec = t.slice(a, b);
  const k = sec.indexOf('<div style="display: flex; flex-wrap: wrap; gap: 16px 24px; align-items: center; justify-content: space-between; padding: 22px 26px; border: 1px solid #F2D46B');
  if (k < 0) throw new Error('Main: OB card not found');
  sec = sec.slice(0, k) + '</section>';
  sec = must('Main', sec, '>New: free videos</span>', '>Free videos</span>');
  sec = must('Main', sec, '>New: STAT-RN in motion</strong>', '>STAT-RN in motion</strong>');
  sec = must('Main', sec, 'aria-label="New this week"', 'aria-label="Free videos"');
  t = t.slice(0, a) + css + grid + ZEN_CARD + sec + t.slice(b);
  const ms = t.indexOf('<section id="my-study"');
  if (ms < 0 || t.indexOf('<section id="my-study"', ms + 1) >= 0) throw new Error('Main: my-study section not found once');
  const tp = t.lastIndexOf('<template', ms);
  if (tp < 0 || !/^<template[^>]*>\s*$/.test(t.slice(tp, ms))) throw new Error('Main: my-study wrapper not as expected');
  t = t.slice(0, tp) + tt.replace('class="hp-wrap"', 'class="hp-wrap hp-tt-d"') + t.slice(tp);
  /* phones: a second copy sits inside the hero, above the email signup; each copy is display:none at the other width */
  const he = t.indexOf('id="hero-email"');
  if (he < 0 || t.indexOf('id="hero-email"', he + 1) >= 0) throw new Error('Main: hero-email not found once');
  const hf = t.lastIndexOf('<form', he);
  if (hf < 0 || he - hf > 1500) throw new Error('Main: hero form not found');
  const ttm = tt.replace('<section aria-labelledby="tt-h" class="hp-wrap">', '<section aria-labelledby="tt-hm" class="hp-tt-m">').replace('id="tt-h"', 'id="tt-hm"').replace('</section>\n', '</section>');
  if (ttm.indexOf('hp-tt-m') < 0 || ttm.indexOf('tt-hm"') < 0) throw new Error('Main: phone TikTok strip not built');
  t = t.slice(0, hf) + ttm + t.slice(hf);
  const cta = '<a href="Course.dc.html" style="display: inline-flex; align-items: center; min-height: 52px; padding: 0 24px; border-radius: 8px; background: #C8102E;';
  return must('Main', t, cta, cta.replace('Course.dc.html', '#courses'));
}
const TOPIC_FIND = require('./topic-find.js'); /* "Find a topic" in the menu and on the home page */
const TEMPLATE_FIX = {
  Main: (t) => must('Main', TOPIC_FIND.home(mainPolish(mainForms(t))), '>STAT.</span></h1>', '>STAT.</span><sup class="srn-tm" style="font-size:.3em;letter-spacing:0">™</sup></h1>'), /* launchTop off: textbook hidden */
  Header: (t) => must('Header', ((x, k) => { const n = x.split(k).length - 1; if (n < 1) throw new Error('Header: courses wrapper not found'); return x.split(k).join('<a href="Main.dc.html" style="{{homeStyle}}">Home</a>\n<div class="hdr-courses" style="position: relative">'); })(TOPIC_FIND.header(headerGame(ppWave(holidayLogo(t)))),
    '<a href="Main.dc.html" style="{{homeStyle}}">Home</a>\n<div style="position: relative">'), 'max-width: 90vw; max-height: 440px; overflow-y: auto;', 'max-width: 90vw; max-height: min(520px, calc(100vh - 96px)); overflow-y: auto;'), /* Courses menu: 11 links fit without a scrollbar */ /* launchBar(t) off: textbook launch postponed */
  About: (t) => must('About', aboutForm(t), 'Free for every nursing student, always. Nursing school costs enough already.', 'Every course, note and quiz is free for every nursing student, always. Nursing school costs enough already. The optional printable PDFs in the shop help keep the site running.'),
  StudyTools: (t) => must('StudyTools', must('StudyTools', t, '>All 9 courses, one place</p>', '>Free practice tools, one place</p>'), 'You get about 1 minute per question, like the real thing.', 'You get about 1 minute per question to practice your pacing.'),
  Product: (t) => productCheckout(t),
  Cart: (t) => cartCheckout(t),
  Shop: (t) => shopCheckout(t) /* shopMerch off: merch teaser removed */
};
function hideShop(name, t) {
  if (name === 'Header') {
    const m = /<a href="Shop\.dc\.html" aria-current="\{\{shopCurrent\}\}"[\s\S]*?<\/a>/.exec(t);
    if (!m) throw new Error('header shop link not found'); t = t.replace(m[0], '');
  }
  if (name === 'Main') {
    const m = /<section id="shop"[\s\S]*?<\/section>\n/.exec(t);
    if (!m || /<section/.test(m[0].slice(8))) throw new Error('home shop section not found cleanly'); t = t.replace(m[0], '');
  }
  if (/Shop\.dc\.html|Product\.dc\.html|Cart\.dc\.html/.test(t) && !['Shop', 'Product', 'Cart'].includes(name)) throw new Error(name + ': shop link left while the shop is hidden');
  return t;
}
/* Chapter pages: the chapter list is a drop-down on every screen size, and the chapter's
   downloadable files sit right under it (moved out of the article, same template scope). */
const CHAPTER_NAMES = new Set(Object.values(CHAPTER_DESIGN));
function chapterFilesUnderMenu(name, t) {
  const open = '<template data-sc="if" value="{{hasPdf}}"';
  const i = t.indexOf(open);
  if (i < 0 || t.indexOf(open, i + 1) >= 0) throw new Error(name + ': chapter files block not found once');
  const re = /<template\b|<\/template>/g; re.lastIndex = i; let depth = 0, m, end = -1;
  while ((m = re.exec(t))) { depth += m[0] === '</template>' ? -1 : 1; if (!depth) { end = m.index + m[0].length; break; } }
  if (end < 0) throw new Error(name + ': chapter files block not closed');
  const block = t.slice(i, end); t = t.slice(0, i) + t.slice(end);
  const k = t.indexOf('</aside>');
  if (k < 0 || t.indexOf('</aside>', k + 1) >= 0) throw new Error(name + ': chapter list not found once');
  t = t.slice(0, k + 8) + '\n<div class="ch-files">' + block + '</div></div>' + t.slice(k + 8);
  const b = t.lastIndexOf('<button', t.indexOf('class="ch-toggle"'));
  if (b < 0 || b > k || t.indexOf('class="ch-toggle"', t.indexOf('class="ch-toggle"') + 1) >= 0) throw new Error(name + ': chapter toggle not found once before the list');
  return t.slice(0, b) + '<div class="ch-left">' + t.slice(b);
}
function designTemplate(name, root) {
  let t = toTemplate(plainDownloads(D[name].body));
  {
    /* Add the YouTube channel right after the Instagram link in the footer. */
    const ig = /(<a href="https:\/\/www\.instagram\.com\/studywithstatrn\/"[^>]*style="display: inline-flex;[^"]*"[^>]*>[\s\S]*?<\/a>)/;
    if (ig.test(t)) t = t.replace(ig, (m) => m + '\n<a href="' + YOUTUBE_URL + '" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: #FFFFFF; font-weight: 600; text-decoration: none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF5A6E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"></rect><path d="M10 9.5v5l4.5-2.5z" fill="#FF5A6E"></path></svg>YouTube @StudywithSTATRN</a>');
  }
  if (TEMPLATE_FIX[name]) t = TEMPLATE_FIX[name](t);
  if (CHAPTER_NAMES.has(name)) t = chapterFilesUnderMenu(name, t);
  if (CHAPTER_NAMES.has(name)) {
    /* A white "About" link sat on the light page background at the end of each chapter (invisible). About is in the footer. */
    const ab = /<a href="About\.dc\.html" style="display: inline-flex; align-items: center; min-height: 44px; color: #FFFFFF; font-weight: 600; text-decoration: none">About<\/a>/g;
    const k = (t.match(ab) || []).length; if (k > 1) throw new Error(name + ': more than one hidden About link'); t = t.replace(ab, '');
  }
  if (CHAPTER_NAMES.has(name)) {
    /* Quiz each other: a partner-mode button next to the quiz's Try again button. */
    const tg = 'font-weight: 600; color: #0F1B2D; cursor: pointer">Try again</button>';
    if (t.split(tg).length !== 2) throw new Error(name + ': quiz Try again button not found once');
    t = t.replace(tg, tg + '<button type="button" data-partner="1" class="pq-btn" aria-haspopup="dialog" style="min-height: 44px; padding: 0 18px; border: 1.5px solid #C8102E; border-radius: 8px; background: #FDECEE; color: #8A1023; font: inherit; font-size: 15px; font-weight: 700; cursor: pointer">Quiz each other</button>');
  }
  if (!SHOP) t = hideShop(name, t);
  if (!DONATE && name === 'Header') {
    const m = /<a href="Donate\.dc\.html"[\s\S]*?<\/a>/.exec(t);
    if (!m) throw new Error('header donate link not found'); t = t.replace(m[0], '');
  }
  if (!DONATE && name !== 'Donate' && /Donate\.dc\.html/.test(t)) throw new Error(name + ': donate link left while donations are hidden');
  t = t.replace(/action="(\.\.\/)?thanks\/"/g, `action="${root}thanks/"`);
  return fixBlobs(t, root);
}

/* jsdom page environment for prerendering */
const RUNTIME = fs.readFileSync(path.join(HERE, 'static', 'js', 'dc-runtime.js'), 'utf8')
  .replace("global.DC = {", "global.DC = {\n    registry: function (n) { return registry[n]; },");
fs.mkdirSync(path.join(OUT, 'js', 'pages'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'js', 'dc-runtime.js'), RUNTIME);
/* The shared answer order (STATRN_ORDER in dc-runtime.js), for quizzes written straight into a page. */
const answerOrder = (() => { const w = { document: {} }; require('vm').runInNewContext(RUNTIME, { window: w }); return w.STATRN_ORDER; })();
fs.copyFileSync(path.join(HERE, 'static', 'js', 'forms.js'), path.join(OUT, 'js', 'forms.js'));
fs.copyFileSync(path.join(HERE, 'static', 'js', 'ngn.js'), path.join(OUT, 'js', 'ngn.js'));
fs.copyFileSync(path.join(HERE, 'static', 'js', 'backup.js'), path.join(OUT, 'js', 'backup.js'));
fs.copyFileSync(path.join(HERE, 'static', 'js', 'qr.js'), path.join(OUT, 'js', 'qr.js'));
fs.copyFileSync(path.join(HERE, 'static', 'js', 'zen-screen.js'), path.join(OUT, 'js', 'zen-screen.js'));
{ /* case list for course, chapter and video links, read from the NGN engine */
  const vm = require('vm'); const win = { addEventListener() {} };
  const sb = { window: win, document: { readyState: 'complete', getElementById() { return null; }, documentElement: {} }, MutationObserver: function () { this.observe = () => {}; }, setTimeout() {}, localStorage: null };
  vm.runInNewContext(fs.readFileSync(path.join(HERE, 'static', 'js', 'ngn.js'), 'utf8'), sb);
  const list = win.STATRN_NGN.cases.map((c) => ({ id: c.id, title: c.title, course: c.course, video: c.video || '', links: c.links || [] }));
  if (list.length < 10) throw new Error('NGN case list looks wrong');
  fs.writeFileSync(path.join(OUT, 'js', 'ngn-links.js'), fs.readFileSync(path.join(HERE, 'static', 'js', 'ngn-links.js'), 'utf8').replace('__NGN_LINKS__', JSON.stringify(list)));
}
fs.copyFileSync(path.join(HERE, 'static', 'js', 'topic-search.js'), path.join(OUT, 'js', 'topic-search.js')); /* the search; topic-index.js writes the index's version into it */
const NGN_LINKS = '<script defer src="/js/ngn-links.js"></script>\n', FIND_JS = '<script defer src="/js/topic-search.js"></script>\n';
/* Chapter pages: "Last updated" line and a "Report an error" form (Netlify Forms, form "error-report").
   The hidden static form lets Netlify detect the form at deploy time. */
const UPDATED = { '*': 'December 2026' };
fs.writeFileSync(path.join(OUT, 'js', 'chapter-extras.js'), fs.readFileSync(path.join(HERE, 'static', 'js', 'chapter-extras.js'), 'utf8').replace('__UPDATED__', JSON.stringify(UPDATED)));
const CHAPTER_EXTRAS = '<form name="error-report" data-netlify="true" netlify-honeypot="bot-field" hidden><input name="page"><input name="chapter"><input name="section"><textarea name="what"></textarea><input name="bot-field"></form>\n<script defer src="/js/chapter-extras.js"></script>\n';
fs.copyFileSync(path.join(HERE, 'static', 'js', 'checkout.js'), path.join(OUT, 'js', 'checkout.js'));
fs.copyFileSync(path.join(HERE, 'static', 'js', 'analytics.js'), path.join(OUT, 'js', 'analytics.js'));

function makeEnv(p, templatesHtml) {
  const dom = new JSDOM(`<!doctype html><html><head></head><body><div id="dc-root"></div>${templatesHtml}</body></html>`, {
    url: SITE + '/' + p.path, runScripts: 'outside-only', pretendToBeVisual: true
  });
  const w = dom.window;
  w.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
  w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function () {};
  w.DC_PAGE = { page: p.design, root: p.root, identity: p.identity || null };
  if (p.identity) for (const k in p.identity) w.localStorage.setItem(k, p.identity[k]);
  w.eval(RUNTIME);
  if (p.catalog) w.eval(fs.readFileSync(path.join(OUT, 'js', 'catalog.js'), 'utf8'));
  w.eval(scriptFor('Header', p.root));
  w.eval(scriptFor(p.design, p.root));
  return dom;
}

const written = {};
function writePage(p) {
  const tplHeader = `<template data-dc-template="Header">${designTemplate('Header', p.root)}</template>`;
  let tplPage = p.template || designTemplate(p.design, p.root);
  const templatesHtml = tplHeader + `\n<template data-dc-template="${p.design}">${tplPage}</template>`;
  const dom = makeEnv(p, templatesHtml);
  const w = dom.window;
  const root = w.DC.prerender(p.design, w.document.getElementById('dc-root'));
  const vals = root.comp.renderVals();
  if (p.after) p.after(vals);
  // links the page code built on the live origin -> relative, so previews and local copies stay self-contained
  const rendered = w.document.getElementById('dc-root').innerHTML.split(SITE + '/').join(p.root || './')
    .replace(/<img (src="[^"]*ap-lab\/ap1-devices\.jpg")/g, '<img $1 width="960" height="720" loading="lazy" decoding="async"');
  // page script, once per design and depth
  const jsName = `${p.design}${p.root ? '-' + (p.root.length / 3) : ''}.js`;
  if (!written[jsName]) { fs.writeFileSync(path.join(OUT, 'js', 'pages', jsName), scriptFor(p.design, p.root)); written[jsName] = 1; }
  const hdrName = `Header${p.root ? '-' + (p.root.length / 3) : ''}.js`;
  if (!written[hdrName]) { fs.writeFileSync(path.join(OUT, 'js', 'pages', hdrName), scriptFor('Header', p.root)); written[hdrName] = 1; }
  const html = headHtml(p) + `<div id="dc-root">${rendered}</div>
${templatesHtml}
${p.extraBody || ''}<script defer src="${p.root}js/dc-runtime.js"></script>
${p.catalog ? `<script defer src="${p.root}js/catalog.js"></script>\n<script defer src="${p.root}js/checkout.js"></script>\n` : ''}<script defer src="${p.root}js/pages/${hdrName}"></script>
${jsName === 'Main.js' ? `<script defer src="${p.root}js/dq-bank.js"></script>\n` : ''}<script defer src="${p.root}js/pages/${jsName}"></script>
${jsName === 'Main.js' ? `<script defer src="${p.root}js/zen-screen.js"></script>\n` : ''}<script defer src="${p.root}js/forms.js"></script>
<script defer src="${p.root}js/partner.js"></script>
<script>document.addEventListener('DOMContentLoaded',function(){DC.start()});</script>
</body>
</html>
`;
  if (/\{\{|<sc-|_blob|window\.claude/.test(rendered)) throw new Error('leftover markup in ' + p.path);
  const file = p.file || path.join(OUT, p.path, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (!p.noindex) pages.push(p.path);
  w.close();
  return vals;
}

/* Search title and description for chapters that already rank for a question students type (the page itself is unchanged). */
const CHAPTER_SEO = {
  'med-surg-1/chapter-05/': {
    title: "Chest tube nursing care, plus pneumonia, PE and pneumothorax | STAT-RN",
    desc: "Chest tube care: drainage system, tidaling vs. air leak, and what to do if it disconnects. Free notes, flashcards and an NCLEX-style quiz with rationales."
  },
  'anatomy-physiology-1/chapter-07/': {
    title: "How many bones in the axial skeleton? Atlas, axis (C2) notes | STAT-RN",
    desc: "The axial skeleton has 80 bones: skull, ossicles, hyoid, spine and thoracic cage. Free notes on atlas vs. axis (C2), flashcards and an NCLEX-style quiz."
  },
  'anatomy-physiology-2/chapter-22/': {
    title: "Lymphatic system and immunity: lymph flow, spleen, appendix | STAT-RN",
    desc: "How lymph flows, what spleen white pulp holds, why the appendix is lymphatic tissue, and where dendritic cells act. Free notes, flashcards, NCLEX-style quiz."
  },
  'med-surg-2/chapter-10/': {
    title: "Different types of shock, sepsis and emergencies | STAT-RN",
    desc: "The 6 types of shock, from hypovolemic and cardiogenic to septic and obstructive, plus sepsis and poisoning. Free notes, flashcards and an NCLEX-style quiz."
  },
  'ob-maternal-newborn/chapter-07/': {
    title: "Late and variable decelerations: fetal heart monitoring | STAT-RN",
    desc: "See what late, variable and early decelerations mean for the baby, what to do first, and strip categories I-III. Free notes, flashcards and NCLEX-style quiz."
  },
  'pediatrics/chapter-05/': {
    title: "Pain assessment tools for children: FLACC, FACES and more | STAT-RN",
    desc: "Choose the right pain assessment tool for each child's age. Free notes on FLACC, FACES, CRIES and pain management, plus flashcards and an NCLEX-style quiz."
  },
  'pharmacology/chapter-02/': {
    title: "Autonomic nervous system pharmacology: nursing notes | STAT-RN",
    desc: "Free autonomic nervous system pharmacology notes: adrenergic agonists and blockers, cholinergic and anticholinergic drugs, flashcards and an NCLEX-style quiz."
  },
  'mental-health/chapter-02/': {
    title: 'Mental health safety measures: suicide, restraints, rights | STAT-RN',
    desc: 'What are the safety measures in mental health nursing? Free notes on suicide risk and precautions, keeping a suicidal client safe, aggression, restraints and seclusion, and client legal rights, with flashcards and an NCLEX-style quiz.'
  },
  'pediatrics/chapter-27/': {
    title: 'Pediatric cerebral dysfunction: ICP, meningitis and seizures | STAT-RN',
    desc: 'Free pediatric cerebral dysfunction notes for nursing students: increased ICP, neuro checks, head injury, drowning, bacterial meningitis, Reye syndrome, seizures and hydrocephalus, with flashcards and an NCLEX-style quiz.'
  }
};
function page(design, pth, title, desc, extra) {
  return Object.assign({ design, path: pth, root: depthRoot(pth), title, desc }, extra || {});
}

/* Hidden copies of the forms so Netlify detects them at deploy time. */
const NETLIFY_FORMS = `<div hidden aria-hidden="true">
<form name="waitlist" data-netlify="true" netlify-honeypot="bot-field"><input name="email"><input name="source"><input name="bot-field"></form>
<form name="feedback" data-netlify="true" netlify-honeypot="bot-field"><input name="name"><input name="email"><select name="type"><option>x</option></select><textarea name="message"></textarea><input name="bot-field"></form>
<form name="shop-waitlist" data-netlify="true" netlify-honeypot="bot-field"><input name="email"><input name="product"><input name="bot-field"></form>
</div>
`;

function copyDir(a, b) {
  fs.mkdirSync(b, { recursive: true });
  for (const f of fs.readdirSync(a)) fs.copyFileSync(path.join(a, f), path.join(b, f));
}

function main() {
  const { cat } = writeCatalog();

  writePage(page('Main', '', 'STAT-RN | Slides to answers, STAT. Free nursing study notes',
    'Free nursing study notes for 11 courses, from A&P and pharmacology to med-surg, peds and mental health, with NCLEX-style quizzes, flashcards and Next Gen case studies. No account needed.', { extraBody: NETLIFY_FORMS, extraHead: ZEN_CSS + TOPIC_FIND.HOME_CSS + '\n' }));
  writePage(page('About', 'about/', 'About STAT-RN | Built by a nursing student, for nursing students',
    'Who makes STAT-RN, why it is free, and how to send feedback or report a mistake in the notes.'));
  if (DONATE) writePage(page('Donate', 'donate/', 'Donate | Keep STAT-RN free',
    'STAT-RN is always free for nursing students. A small one-time or monthly donation covers hosting and the statrneducation.com domain.'));
  writePage(page('Legal', 'policies/', 'Policies | Privacy, terms and refunds | STAT-RN',
    'How STAT-RN handles your data, the terms for using the site and shop, and the refund policy for digital study guides.'));
  writePage(page('FutureRN', 'future-rn/', 'Future RN | From nursing student to new grad nurse | STAT-RN',
    'Future RN: the road from nursing student to new grad nurse, from the maker of STAT-RN.'));
  writePage(page('Pathopharm', 'videos/', 'Videos | STAT-RN in motion: free 1-minute nursing animations | STAT-RN',
    'Free 1-minute nursing animations for every course: how each body organ works, NCLEX favorite diseases like DKA, shock, stroke and sepsis, and key drug classes, each with a test trap.', { extraBody: NGN_LINKS }));
  copyDir(path.join(HERE, 'static', 'pathopharm', 'media'), path.join(OUT, 'pathopharm', 'media'));
  writePage(page('Downloads', 'downloads/', 'Downloads | Free nursing notes PDFs, slides and worksheets | STAT-RN',
    'Free STAT-RN student notes and worksheets (PDF) to read or print, plus instructor slides (PowerPoint) to download, for every chapter.', { extraBody: NGN_LINKS }));
  writePage(page('StudyTools', 'study-tools/', 'Study tools | Search, exam prep, practice exams and flashcards | STAT-RN',
    'Free nursing study tools: search and glossary, exam prep planner, timed practice exams, weak spots with spaced flashcards, labeling drills, peds reference and med math.', { extraBody: '<script defer src="/js/backup.js"></script>\n' }));
  writePage(page('PedsDose', 'study-tools/peds-dose/', 'Pediatric mg/kg safe-dose calculator | Peds med math | STAT-RN',
    'Free pediatric safe-dose calculator for nursing students: convert lb to kg, find the mg/kg safe range, compare the order, check the max dose and volume, with read-along steps and safety checks.'));
  writePage(page('NGN', 'study-tools/next-gen/', 'Next Gen NCLEX case studies | Bowtie, matrix and highlight practice | STAT-RN',
    'Free Next Gen NCLEX unfolding case studies for nursing students: read the patient chart, then answer highlight, matrix, drop-down, bowtie and select-all items with real NGN partial-credit scoring.',
    { extraBody: '<script defer src="../../js/ngn.js"></script>\n' }));
  /* Compare tables: a hub plus one static page per pair, so each table can be found by search. */
  {
    const CMP = require('./compare-data.js');
    copyDir(path.join(HERE, 'static', 'cheat-sheets'), path.join(OUT, 'files', 'cheat-sheets'));
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const SHORTC = { 'med-surg-1': 'Med-Surg I', 'med-surg-2': 'Med-Surg II', 'ob-maternal-newborn': 'OB', pediatrics: 'Peds', 'critical-care': 'Critical Care', fundamentals: 'Fundamentals', 'mental-health': 'Mental Health' };
    const CSS = '<style>#cmp-app{display:flex;flex-direction:column;gap:22px}.cmp-t{width:100%;border-collapse:collapse;background:#fff;border:1px solid #E1E5EB;border-radius:14px;overflow:hidden;font-size:16px;line-height:1.5}.cmp-t th,.cmp-t td{padding:12px 14px;border-bottom:1px solid #EEF1F5;text-align:left;vertical-align:top}.cmp-t thead th{background:#0F1B2D;color:#fff;font-family:"Space Grotesk",sans-serif;font-size:18px}.cmp-t tbody th{width:22%;font-size:14px;letter-spacing:.5px;text-transform:uppercase;color:#5B6676}.cmp-t tbody tr:nth-child(even) td{background:#F7F8FA}.cmp-c{display:none}.cmp-row{border:1px solid #E1E5EB;border-radius:12px;background:#fff;overflow:hidden}.cmp-row h3{margin:0;padding:10px 14px;background:#EEF1F5;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#3D4757}.cmp-row div{padding:10px 14px;font-size:16px;line-height:1.5}.cmp-row div+div{border-top:1px solid #EEF1F5}.cmp-row b{display:block;font-size:13px;color:#B3192E}@media (max-width:700px){.cmp-t{display:none}.cmp-c{display:flex;flex-direction:column;gap:12px}}.cmp-trap{padding:16px 18px;border-radius:12px;border-left:5px solid #C8102E;background:#FDECEE;font-size:16px;line-height:1.55}.cmp-q{padding:20px;border:1px solid #B9CBE6;border-radius:14px;background:#EAF0F8;display:flex;flex-direction:column;gap:10px}.cmp-q h2,.cmp-more h2{margin:0;font-family:"Space Grotesk",sans-serif;font-size:22px}.cmp-q ol{margin:0;padding-left:24px;list-style:upper-alpha;font-size:16px;line-height:1.7}.cmp-q summary{min-height:44px;display:flex;align-items:center;font-weight:600;cursor:pointer;color:#0F1B2D}.cmp-q details p{margin:6px 0 0}.cmp-links{display:flex;flex-wrap:wrap;gap:10px}.cmp-links a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:10px;border:1.5px solid #C5CCD6;background:#fff;color:#0F1B2D;font-size:15px;font-weight:600;text-decoration:none}.cmp-links a.go{background:#C8102E;border-color:#C8102E;color:#fff}.cmp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}.cmp-card{display:flex;flex-direction:column;gap:6px;padding:16px 18px;border:1px solid #E1E5EB;border-top:4px solid #C8102E;border-radius:12px;background:#fff;color:#0F1B2D;text-decoration:none}.cmp-card strong{font-family:"Space Grotesk",sans-serif;font-size:19px}.cmp-card span{font-size:14.5px;color:#3D4757;line-height:1.45}.cmp-card em{font-style:normal;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#B3192E}.cmp-links a:focus-visible,.cmp-card:focus-visible,.cmp-q summary:focus-visible{outline:3px solid #C8102E;outline-offset:2px}</style>';
    const card = (c) => `<a class="cmp-card" href="/study-tools/compare/${c.slug}/"><em>${esc(c.course)}</em><strong>${esc(c.a)} vs ${esc(c.b)}</strong><span>${esc(c.intro)}</span></a>`;
    const fill = (root, h1, intro, body) => designTemplate('Compare', root).replace('CMP_H1', h1).replace('CMP_INTRO', intro).replace('CMP_BODY', CSS + body);
    const hubRoot = depthRoot('study-tools/compare/');
    writePage(page('Compare', 'study-tools/compare/', 'Nursing compare tables | DKA vs HHS, SIADH vs DI and more | STAT-RN',
      'Free side-by-side nursing comparison tables for look-alike conditions: DKA vs HHS, SIADH vs DI, left vs right heart failure, previa vs abruption, croup vs epiglottitis and more.',
      { template: fill(hubRoot, 'Compare tables', 'Side-by-side charts for conditions that look alike on the NCLEX. Each one has the key differences, a test trap and a quick check.', `<div class="cmp-grid">${CMP.map(card).join('')}</div><section style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0;font-family:'Space Grotesk',sans-serif;font-size:24px">Printable cheat sheets (PDF)</h2><p style="margin:0;font-size:15.5px;color:#3A4657">Each table on one page, with a test trap and a quick check. Free to print and share.</p><div class="cmp-links">${CMP.map((c) => `<a href="/files/cheat-sheets/${c.slug}.pdf" target="_blank" rel="noopener" aria-label="${esc(c.a)} vs ${esc(c.b)} (PDF), opens in a new tab">${esc(c.a)} vs ${esc(c.b)}</a>`).join('')}</div></section>`) }));
    for (const c of CMP) {
      const pth = 'study-tools/compare/' + c.slug + '/';
      const thead = `<thead><tr><th scope="col"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Feature</span></th><th scope="col">${esc(c.a)}</th><th scope="col">${esc(c.b)}</th></tr></thead>`;
      const tbody = '<tbody>' + c.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('') + '</tbody>';
      const cards = '<div class="cmp-c">' + c.rows.map((r) => `<section class="cmp-row"><h3>${esc(r[0])}</h3><div><b>${esc(c.a)}</b>${esc(r[1])}</div><div><b>${esc(c.b)}</b>${esc(r[2])}</div></section>`).join('') + '</div>';
      const L = 'ABCD';
      const checks = [c.quiz, c.quiz2].concat(c.more || []).filter(Boolean), orders = answerOrder.set(checks.map((z) => [z.q, z.opts, z.ans])); /* right answers spread evenly over the letters */
      const quizBox = (z, id, h) => `<section class="cmp-q" aria-labelledby="${id}"><h2 id="${id}">${h}</h2><p style="margin:0;font-size:16.5px;font-weight:600">${esc(z.q)}</p><ol>${orders[checks.indexOf(z)].map((i) => `<li>${esc(z.opts[i])}</li>`).join('')}</ol><details><summary>Show the answer</summary><p><strong>${L[orders[checks.indexOf(z)].indexOf(z.ans)]}. ${esc(z.opts[z.ans])}</strong> ${esc(z.why)}</p></details></section>`;
      const quiz = quizBox(c.quiz, 'cmp-qh', 'Quick check') + (c.quiz2 ? quizBox(c.quiz2, 'cmp-qh2', 'Quick check 2') : '') + (c.more || []).map((z, k) => quizBox(z, 'cmp-qh' + (k + 3), 'Quick check ' + (k + 3))).join('');
      /* FAQ (optional): visible questions plus FAQPage structured data. */
      const faqHtml = c.faq && c.faq.length ? `<section class="cmp-faq" aria-labelledby="cmp-faqh" style="display:flex;flex-direction:column;gap:10px"><h2 id="cmp-faqh">Common questions</h2>${c.faq.map((x) => `<details style="border:1px solid #E1E5EB;border-radius:12px;background:#fff;padding:12px 16px"><summary style="font-weight:600;cursor:pointer;font-size:16.5px">${esc(x.q)}</summary><p style="margin:8px 0 0;font-size:16px;line-height:1.6;color:#3A4657">${esc(x.a)}</p></details>`).join('')}</section>` : '';
      /* Search extras (optional per pair): a direct answer above the table, and the same answer as FAQ structured data. */
      const quick = c.quick ? `<style>.cmp-quick{padding:16px 18px;border-radius:12px;border:1px solid #B9CBE6;border-left:5px solid #0F1B2D;background:#fff;display:flex;flex-direction:column;gap:6px}.cmp-quick h2{margin:0;font-family:"Space Grotesk",sans-serif;font-size:20px}.cmp-quick p{margin:0;font-size:16.5px;line-height:1.6}</style><section class="cmp-quick" aria-labelledby="cmp-quick-h"><h2 id="cmp-quick-h">Quick answer: ${esc(c.a)} vs ${esc(c.b)}</h2><p>${esc(c.quick)}</p></section>` : '';
      const reviewed = c.reviewed ? `<p style="margin:0;font-size:14.5px;line-height:1.5;color:#5B6676"><strong style="color:#0F1B2D">Last reviewed:</strong> ${esc(c.reviewed)}.${c.sources && c.sources.length ? ` Checked against: ${esc(c.sources.join(', '))}.` : ''}</p>` : '';
      const faqName = (n) => (/^(Cushing|Addison)|^[A-Z]{2}/.test(n) ? n : n[0].toLowerCase() + n.slice(1)).replace(/\bHF\b/, 'heart failure');
      const faqLd = c.quick ? '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: `What is the difference between ${faqName(c.a)} and ${faqName(c.b)}?`, acceptedAnswer: { '@type': 'Answer', text: c.quick } }].concat((c.faq || []).map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } }))) }).replace(/</g, '\\u003c') + '</script>\n' : '';
      const links = [`<a class="go" href="/${c.ch[0]}/chapter-${String(c.ch[1]).padStart(2, '0')}/">Study it: ${esc(SHORTC[c.ch[0]] || c.course)} Ch. ${c.ch[1]} →</a>`];
      links.push(`<a href="/files/cheat-sheets/${c.slug}.pdf" target="_blank" rel="noopener" aria-label="Printable cheat sheet (PDF), opens in a new tab">Printable cheat sheet (PDF)</a>`);
      if (c.video) links.push(`<a href="/v/${c.video}/">Watch the 1-minute video</a>`);
      if (c.ngn) links.push(`<a href="/study-tools/next-gen/#case-${c.ngn}">Try the case study</a>`);
      const more = `<section class="cmp-more" style="display:flex;flex-direction:column;gap:12px"><h2>More compare tables</h2><div class="cmp-grid">${CMP.filter((x) => x !== c).map(card).join('')}</div></section>`;
      const body = `<p style="margin:0;font-size:15px;color:#5B6676"><strong style="color:#0F1B2D">${esc(c.a)}:</strong> ${esc(c.aFull)} · <strong style="color:#0F1B2D">${esc(c.b)}:</strong> ${esc(c.bFull)}</p>${quick}<table class="cmp-t"><caption style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${esc(c.a)} compared with ${esc(c.b)}</caption>${thead}${tbody}</table>${cards}<p class="cmp-trap"><strong>Test trap:</strong> ${esc(c.trap)}</p>${quiz}${faqHtml}${reviewed}<div class="cmp-links">${links.join('')}</div>${more}`;
      writePage(page('Compare', pth, c.title || `${c.a} vs ${c.b}: nursing comparison table | STAT-RN`,
        c.desc || `${c.a} vs ${c.b} side by side for nursing students: ${c.rows.slice(0, 4).map((r) => r[0].toLowerCase()).join(', ')}, treatment and nursing priorities, plus an NCLEX test trap.`,
        { template: fill(depthRoot(pth), `${esc(c.a)} vs ${esc(c.b)}`, esc(c.intro), body), extraHead: faqLd }));
    }
    console.log('compare pages', CMP.length + 1);
  }
  if (SHOP) writePage(page('Shop', 'shop/', 'Shop | STAT-RN Nursing & NCLEX Study Guides, Flashcards & Bundles',
    'STAT-RN study guides, flashcards and A&P lab packs for nursing students, with bundles that save you money and free sample pages.', { catalog: true }));
  if (SHOP) writePage(page('Cart', 'cart/', 'Your cart | STAT-RN Shop', 'Your STAT-RN shop cart.', { catalog: true, noindex: true }));
  for (const p of SHOP ? cat : []) {
    writePage(page('Product', `shop/${p.id}/`, `${p.name} | STAT-RN Shop`,
      `${p.name}: ${p.what} ${p.format}, $${p.price}. From the STAT-RN shop for nursing students.`.slice(0, 300),
      { catalog: true, identity: { 'statrn-product': p.id }, ogImage: p.cover && ASSETS[p.cover] && !PAID.has(ASSETS[p.cover]) ? SITE + '/' + ASSETS[p.cover].split('/').map(encodeURIComponent).join('/') : null }));
  }

  // courses and chapters
  for (const course of COURSES) {
    const slug = COURSE_SLUG[course];
    const vals = writePage(page('Course', slug + '/', `${course} | Free nursing study notes | STAT-RN`,
      `Free ${course} study notes for nursing students: notebook-style chapter notes, slides, downloads, flashcards and NCLEX-style quizzes with rationales.`,
      { identity: { 'statrn-course': course }, extraBody: NGN_LINKS + FIND_JS }));
    const design = CHAPTER_DESIGN[course];
    if (!design) continue;
    // chapter list from the chapter design itself
    const probe = makeEnv(page(design, slug + '/chapter-01/', '', '', { identity: { 'statrn-course': course, 'statrn-chapter': 'Chapter 1' } }), '');
    const comp = new (probe.window.DC.registry(design))({});
    const cv = comp.renderVals();
    probe.window.close();
    const flat = [];
    cv.chapterParts.forEach((pt) => pt.chapters.forEach((c) => flat.push({ num: c.num, title: c.title, part: pt.title })));
    // parse the full template once, then strip other chapters' notebooks per page
    const full = designTemplate(design, '../../');
    const tdom = new JSDOM(`<template id="t">${full}</template>`);
    const tpl = tdom.window.document.getElementById('t');
    for (const ch of flat) {
      const pth = `${slug}/${chapterSlug(ch.num)}/`;
      const identity = { 'statrn-course': course, 'statrn-chapter': ch.num };
      const env = makeEnv(page(design, pth, '', '', { identity }), '');
      const v = new (env.window.DC.registry(design))({}).renderVals();
      env.window.close();
      const frag = tpl.content.cloneNode(true);
      frag.querySelectorAll('template[data-sc="if"]').forEach((t) => {
        const m = /^\{\{(nb[A-Za-z]*\d*)\}\}$/.exec(t.getAttribute('value') || '');
        if (m && !v[m[1]]) t.remove();
      });
      const box = tdom.window.document.createElement('div'); box.appendChild(frag);
      const short = { 'Anatomy & Physiology I': 'A&P I', 'Anatomy & Physiology II': 'A&P II' }[course] || course;
      const ready = !v.noNotes;
      const seo = (ready && CHAPTER_SEO[pth]) || {};
      writePage(page(design, pth, seo.title || `${ch.num}: ${ch.title} | ${course} | STAT-RN`,
        seo.desc ? seo.desc : ready ? `Free ${short} ${ch.num} notes on ${ch.title}: notebook-style notes by section, slides, downloads, flashcards and an NCLEX-style quiz with rationales.`
          : `${short} ${ch.num}, ${ch.title}: free STAT-RN study notes and an NCLEX-style quiz are coming soon.`,
        { identity, template: cmpBox(slug, ch.num, box.innerHTML), extraBody: NGN_LINKS + (ready ? CHAPTER_EXTRAS : '') }));
    }
    console.log(course, flat.length, 'chapters');
  }

  // thank-you page (no-JS form fallback)
  writeThanks();
  writeWelcome();
  if (SHOP) { writeOrderPage(); writeCheckoutPage(); if (VIDEO_CODES.length) writeVideoPages(); }
  writeMeta();
  if (SHOP && VIDEO_CODES.length) securePages();
  writeFunctions();
  console.log('pages', pages.length, SHOP ? '(shop on)' : '(shop hidden)', DONATE ? '(donate on)' : '(donate hidden)');
}

function writeWelcome() {
  const p = { path: 'welcome/', root: '../', title: 'Welcome to the team | STAT-RN', desc: 'Your free STAT-RN sticker pack.', noindex: true, design: '' };
  const src = path.join(HERE, 'static', 'stickers');
  fs.mkdirSync(path.join(OUT, 'stickers'), { recursive: true });
  for (const f of fs.readdirSync(src)) fs.copyFileSync(path.join(src, f), path.join(OUT, 'stickers', f));
  const btn = 'display: inline-flex; align-items: center; min-height: 48px; padding: 0 20px; border-radius: 8px; font-weight: 600; text-decoration: none';
  const html = headHtml(p).replace(/<script>window.DC_PAGE[^\n]*\n/, '') + `<main style="font-family: Inter, system-ui, sans-serif; color: #0F1B2D; background: #F4F6F9; min-height: 100vh; padding: 64px 20px; box-sizing: border-box">
<article style="max-width: 760px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E1E5EB; border-top: 6px solid #C8102E; border-radius: 16px; padding: clamp(24px, 5vw, 48px); box-sizing: border-box; display: flex; flex-direction: column; gap: 18px">
<p style="margin: 0; font-size: 14px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #B3192E">STAT-RN · Offer of placement</p>
<h1 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(32px, 5vw, 46px); line-height: 1.1">Welcome to the team!</h1>
<p style="margin: 0; font-size: 18px; line-height: 1.6; color: #3A4657">Congratulations. Your application has been accepted, and we're thrilled to offer you a spot on the STAT-RN team.</p>
<dl style="margin: 0; display: grid; grid-template-columns: max-content 1fr; gap: 8px 18px; padding: 18px 20px; background: #F7F9FC; border: 1px solid #E1E5EB; border-radius: 12px; font-size: 16px">
<dt style="font-weight: 700">Position</dt><dd style="margin: 0">Future RN</dd>
<dt style="font-weight: 700">Unit</dt><dd style="margin: 0">STAT-RN study floor</dd>
<dt style="font-weight: 700">Shift</dt><dd style="margin: 0">Whenever you study (yes, even 0300)</dd>
<dt style="font-weight: 700">Start date</dt><dd style="margin: 0">Today</dd>
<dt style="font-weight: 700">Orientation</dt><dd style="margin: 0">New study videos on TikTok, Instagram and YouTube</dd>
</dl>
<p style="margin: 0; font-size: 18px; line-height: 1.6; color: #3A4657">Every new hire gets a welcome kit. Yours is 12 free stickers for your laptop, water bottle, or digital planner.</p>
<img src="../stickers/preview.jpg" alt="The 12 STAT-RN stickers, including the STAT-RN logo, a sleepy lab tube that says 0400 labs pending, ABCs first, a Future RN badge, and a smiling heart that says You've got this" width="1400" height="1610" style="width: 100%; height: auto; border-radius: 12px; border: 1px solid #E1E5EB">
<div style="display: flex; flex-wrap: wrap; gap: 12px">
<a href="../stickers/STAT-RN-sticker-pack.zip" download style="${btn}; background: #C8102E; color: #FFFFFF">Download all stickers (ZIP)</a>
<a href="../stickers/STAT-RN-sticker-pack-print.pdf" target="_blank" rel="noopener" aria-label="Open printable sheet (PDF), opens in a new tab" style="${btn}; background: #0F1B2D; color: #FFFFFF">Open printable sheet (PDF)</a>
</div>
<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #5B6676">The ZIP has a clear-background PNG of each sticker for GoodNotes or Notability. Print the PDF at 100% on letter-size sticker paper. Free for personal use.</p>
<p style="margin: 0; font-size: 17px; line-height: 1.6; color: #3A4657">We can't wait to see you grow. Hydrate, chart everything, and remember: ABCs first.</p>
<p style="margin: 0; font-family: 'Caveat', cursive; font-size: 30px; color: #0F1B2D">The STAT-RN team</p>
<a href="../" style="${btn}; align-self: flex-start; border: 1px solid #C5CCD6; color: #0F1B2D">Back to STAT-RN</a>
</article>
</main>
</body>
</html>
`;
  fs.mkdirSync(path.join(OUT, 'welcome'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'welcome', 'index.html'), html);
}

function writeThanks() {
  const p = { path: 'thanks/', root: '../', title: 'Thank you | STAT-RN', desc: 'Your message was sent.', noindex: true, design: '' };
  const html = headHtml(p).replace(/<script>window.DC_PAGE[^\n]*\n/, '') + `<main style="font-family: Inter, system-ui, sans-serif; color: #0F1B2D; max-width: 720px; margin: 0 auto; padding: 96px 24px; display: flex; flex-direction: column; gap: 20px; align-items: flex-start">
<p style="margin: 0; font-size: 14px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #B3192E">STAT-RN</p>
<h1 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 44px; line-height: 1.1">Thanks! It went through.</h1>
<p style="margin: 0; font-size: 18px; line-height: 1.6; color: #3A4657">We got your message. If you joined a waitlist, we'll email you when it opens.</p>
<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #3A4657">Charted and timed. Because if it isn’t documented, it didn’t happen.</p>
<a href="../" style="display: inline-flex; align-items: center; min-height: 48px; padding: 0 20px; border-radius: 8px; background: #C8102E; color: #FFFFFF; font-weight: 600; text-decoration: none">Back to STAT-RN</a>
</main>
</body>
</html>
`;
  fs.mkdirSync(path.join(OUT, 'thanks'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'thanks', 'index.html'), html);
  const nf = html.replace(/\.\.\//g, '/').replace('Thanks! It went through.', 'This page called in sick.')
    .replace("We got your message. If you joined a waitlist, we'll email you when it opens.", 'The link may be old, or the page moved. Try the home page or pick a course from the menu.')
    .replace('Charted and timed. Because if it isn’t documented, it didn’t happen.', 'Don’t worry, it’s not a code. Just a lost link that needs a little reorientation to time and place.').replace('Back to STAT-RN', 'Go to the home page').replace(/<title>[^<]*/, '<title>Page not found | STAT-RN').replace(/<link rel="canonical"[^\n]*\n/, '')
    .replace(/content="Your message was sent."/g, 'content="That page moved or doesn’t exist. Find your course, videos and free downloads from here."').replace('content="Thank you | STAT-RN™"', 'content="Page not found | STAT-RN™"').replace(/<meta property="og:url"[^\n]*\n/, '')
    .replace('Try the home page or pick a course from the menu.', 'Try the home page or one of these:').replace('font-weight: 600; text-decoration: none">Go to the home page</a>\n', 'font-weight: 600; text-decoration: none">Go to the home page</a>\n<nav aria-label="Popular pages" style="display: flex; flex-wrap: wrap; gap: 10px 18px; font-size: 16px; font-weight: 600"><a href="/#courses" style="color: #B3192E">Courses</a><a href="/videos/" style="color: #B3192E">Videos</a><a href="/study-tools/" style="color: #B3192E">Study tools</a><a href="/downloads/" style="color: #B3192E">Free downloads</a><a href="/shop/" style="color: #B3192E">Shop</a></nav>\n');
  fs.writeFileSync(path.join(OUT, '404.html'), nf);
}

/* After Stripe: shows the buyer's download links (checked by the order function). */
function writeOrderPage() {
  const p = { path: 'order-complete/', root: '../', title: 'Your order | STAT-RN', desc: 'Download your STAT-RN study guides.', noindex: true, design: '' };
  const btn = 'display: inline-flex; align-items: center; min-height: 48px; padding: 0 20px; border-radius: 8px; font-weight: 600; text-decoration: none';
  const html = headHtml(p).replace(/<script>window.DC_PAGE[^\n]*\n/, '') + `<main style="font-family: Inter, system-ui, sans-serif; color: #0F1B2D; max-width: 720px; margin: 0 auto; padding: 96px 24px; display: flex; flex-direction: column; gap: 20px; align-items: flex-start">
<p style="margin: 0; font-size: 14px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #B3192E">STAT-RN order</p>
<h1 id="o-title" style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 44px; line-height: 1.1">Getting your downloads…</h1>
<p id="o-msg" role="status" style="margin: 0; font-size: 18px; line-height: 1.6; color: #3A4657">One moment while we confirm your payment.</p>
<p id="o-heart" hidden style="margin: 0; font-size: 18px; line-height: 1.6; color: #0F1B2D">From one tired nursing student to another: thank you. Every guide you buy helps keep STAT-RN free for the next student studying at 2 a.m. You’re going to be an amazing nurse.</p>
<p id="o-pun" hidden style="margin: 0; padding: 14px 16px; border-left: 4px solid #E0B800; background: #FFF8D6; border-radius: 8px; font-size: 16px; line-height: 1.6; color: #3A4657"><b>Directions:</b> Take one PDF PRN for exam anxiety. Side effects may include confidence, highlighted notes, and saying “I know this one!” out loud. No prior authorization needed.</p>
<ul id="o-list" style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; width: 100%"></ul>
${VIDEO_CODES.length ? `<section id="o-vcode" hidden aria-labelledby="o-vh" style="width: 100%; box-sizing: border-box; padding: 20px; border: 2px solid #0F1B2D; border-radius: 12px; background: #F5F7FA; display: flex; flex-direction: column; gap: 12px">
<h2 id="o-vh" style="margin: 0; font-size: 14px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #B3192E">Your study library code</h2>
<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center"><code id="o-vc" style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 30px; font-weight: 700; letter-spacing: 3px; color: #0F1B2D"></code><button id="o-vcopy" type="button" style="${btn}; border: 1px solid #0F1B2D; background: #FFFFFF; color: #0F1B2D; font-size: 16px; cursor: pointer">Copy code</button></div>
<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #3A4657">This code works one time. Redeem it at <a id="o-vlink" href="../redeem/" style="color: #B3192E; font-weight: 600">statrneducation.com/redeem</a> to open the topic videos and practice questions for 6 months, starting the day you redeem it. We also emailed it to the address on your receipt.</p>
<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #0F1B2D"><b>Save this code now.</b> This page stops working 14 days after your purchase.</p>
<a id="o-vgo" href="../redeem/" style="${btn}; align-self: flex-start; gap: 8px; background: #C8102E; color: #FFFFFF">Redeem my code <span aria-hidden="true">→</span></a>
</section>
` : ''}<p id="o-note" hidden style="margin: 0; font-size: 15px; line-height: 1.6; color: #3A4657">Save your files to your device now. Your download links work for 14 days after purchase<span id="o-until"></span>, the same as the refund window. Stripe emails your receipt. Lost this page or trouble downloading? Email <a href="mailto:help@statrneducation.com" style="color: #B3192E">help@statrneducation.com</a> with your receipt.</p>
<div style="padding: 16px 18px; border-radius: 12px; background: #EAF0F8; border: 1px solid #B9CBE6; font-size: 16px; line-height: 1.55"><strong>Help the next student.</strong> After you've studied with it, tell us what helped and what we should add. Your note shapes the next edition. <a href="../about/#feedback" style="color: #B3192E; font-weight: 600">Tell us what helped →</a></div>
<a id="o-shop" href="../shop/" style="${btn}; background: #C8102E; color: #FFFFFF">Back to the shop</a>
</main>
<script>
(function () {
  var q = new URLSearchParams(location.search), sid = q.get('session_id') || '';
  var T = document.getElementById('o-title'), M = document.getElementById('o-msg'), L = document.getElementById('o-list'), N = document.getElementById('o-note');
  function fail(t, m) { T.textContent = t; M.textContent = m; }
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid)) return fail('No order found', 'This page needs the link from your checkout. If you just paid, check your email for the Stripe receipt.');
  var fn = '/.netlify/functions/order?session_id=' + encodeURIComponent(sid);
  fetch(fn, { headers: { Accept: 'application/json' } }).then(function (r) { return r.json().then(function (d) { return { s: r.status, d: d }; }); }).then(function (x) {
    if (x.s === 402) return fail('Payment still processing', 'Stripe hasn’t confirmed your payment yet. Refresh this page in a minute.');
    if (x.s !== 200) return fail('We couldn’t load your order', (x.d && x.d.error) || 'Please try again, or contact us from the About page.');
    T.textContent = 'You did it! Your downloads are ready.';
    document.getElementById('o-heart').hidden = false; document.getElementById('o-pun').hidden = false;
    M.textContent = x.d.email ? 'A receipt is on its way to ' + x.d.email + '.' : 'Your receipt is on its way.';
    if (x.d.expiresAt) { var u = new Date(x.d.expiresAt); if (!isNaN(u)) document.getElementById('o-until').textContent = ' (until ' + u.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) + ')'; }
    x.d.items.forEach(function (it) {
      var li = document.createElement('li');
      li.style.cssText = 'display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; padding: 16px; border: 1px solid #DDE2E8; border-radius: 12px; background: #FFFFFF';
      var n = document.createElement('span'); n.textContent = it.name; n.style.cssText = 'font-size: 17px; font-weight: 600';
      var a = document.createElement('a'); a.href = fn + '&id=' + encodeURIComponent(it.id); a.setAttribute('download', '');
      a.textContent = 'Download PDF'; a.setAttribute('aria-label', 'Download ' + it.name + ' (PDF)'); a.style.cssText = '${btn}; background: #0F1B2D; color: #FFFFFF';
      li.appendChild(n); li.appendChild(a); L.appendChild(li);
    });
    N.hidden = false;${VIDEO_CODES.length ? `
    var VC = ${JSON.stringify(VIDEO_CODES)};
    if (x.d.items.some(function (it) { return VC.indexOf(it.id) > -1; })) {
      fetch('/.netlify/functions/vcode?session_id=' + encodeURIComponent(sid), { headers: { Accept: 'application/json' } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
        if (!v || !v.code) return;
        var box = document.getElementById('o-vcode'), b = document.getElementById('o-vcopy');
        document.getElementById('o-vc').textContent = v.code;
        document.getElementById('o-vlink').href = document.getElementById('o-vgo').href = '../redeem/?code=' + encodeURIComponent(v.code);
        /* One main action: Redeem my code. Back to the shop becomes an outline button. */
        var shop = document.getElementById('o-shop'); shop.style.background = '#FFFFFF'; shop.style.border = '1px solid #0F1B2D'; shop.style.color = '#0F1B2D';
        b.onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText(v.code) : Promise.reject()).then(function () { b.textContent = 'Copied'; }, function () { b.textContent = 'Select the code to copy it'; }); };
        box.hidden = false;
      }).catch(function () {});
    }` : ''}
    try {
      var bought = x.d.paidIds || [], c = JSON.parse(localStorage.getItem('statrn-cart') || '[]');
      localStorage.setItem('statrn-cart', JSON.stringify(c.filter(function (id) { return bought.indexOf(id) === -1; })));
    } catch (e) {}
  }).catch(function () { fail('We couldn’t load your order', 'Check your connection and refresh this page.'); });
})();
</script>
</body>
</html>
`;
  fs.mkdirSync(path.join(OUT, 'order-complete'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'order-complete', 'index.html'), html);
}

/* /checkout/: Stripe's secure payment form (Embedded Checkout) shown inside this site.
   Card details go only to Stripe's frame; this page never sees them. */
function writeCheckoutPage() {
  const p = { path: 'checkout/', root: '../', title: 'Checkout | STAT-RN', desc: 'Pay securely for your STAT-RN study guides.', noindex: true, design: '' };
  const html = headHtml(p).replace(/<script>window.DC_PAGE[^\n]*\n/, '') + `<main style="font-family: Inter, system-ui, sans-serif; color: #0F1B2D; max-width: 1080px; margin: 0 auto; padding: 48px 16px 96px; display: flex; flex-direction: column; gap: 16px">
<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between">
<a href="../" style="font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 700; color: #0F1B2D; text-decoration: none">STAT-RN</a>
<a href="../cart/" style="font-size: 16px; font-weight: 600; color: #B3192E">← Back to cart</a>
</div>
<p style="margin: 8px 0 0; font-size: 14px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #B3192E">Secure checkout</p>
<h1 style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 36px; line-height: 1.15">Almost there. Your future self says thanks.</h1>
<p id="c-msg" role="status" style="margin: 0; font-size: 17px; line-height: 1.6; color: #3A4657">Loading the secure payment form…</p>
<div id="pay" style="width: 100%; min-height: 420px; background: #FFFFFF; border: 1px solid #E1E5EB; border-radius: 14px; padding: 8px 0"></div>
<p style="margin: 0; font-size: 14px; line-height: 1.6; color: #5A6577">Payments are processed by Stripe. Your card details go straight to Stripe and are never stored on STAT-RN. Digital downloads, delivered right after payment.</p>
</main>
<script src="https://js.stripe.com/v3/"></script>
<script>
(function () {
  var FN = '/.netlify/functions/checkout', M = document.getElementById('c-msg');
  function fail(m) { M.textContent = m; M.style.color = '#B3192E'; }
  var saved = null;
  try { saved = JSON.parse(sessionStorage.getItem('statrn-pay') || 'null'); } catch (e) {}
  var ids = (saved && saved.ids) || [];
  if (!ids.length) { try { ids = JSON.parse(localStorage.getItem('statrn-cart') || '[]'); } catch (e) {} }
  if (!ids.length) return fail('Your cart is empty. Head back to the shop to pick a study guide.');
  function fresh() {
    return fetch(FN, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: ids, embedded: true }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (d) {
        if (d && d.clientSecret) return d;
        if (d && d.url) { window.location.href = d.url; return new Promise(function () {}); }
        throw new Error((d && d.error) || 'Checkout could not start. Please try again in a minute.');
      });
  }
  // Use the session the cart just made (if it is a few minutes old at most); otherwise start a new one.
  var first = saved && saved.cs && Date.now() - saved.t < 5 * 60 * 1000 ? Promise.resolve({ clientSecret: saved.cs, pk: saved.pk }) : fresh();
  // Keep the item list (so a refresh can start a new form) but never reuse a session that was already shown.
  try { if (saved) sessionStorage.setItem('statrn-pay', JSON.stringify({ t: 0, ids: ids })); } catch (e) {}
  first.then(function (d) {
    if (!window.Stripe) throw new Error('The payment form could not load. Check your connection, then refresh.');
    return Stripe(d.pk).initEmbeddedCheckout({ fetchClientSecret: function () { return Promise.resolve(d.clientSecret); } });
  }).then(function (c) { c.mount('#pay'); M.textContent = 'Pay below. You’ll get your downloads on the next page.'; })
    .catch(function (e) { fail(e.message || 'Checkout could not start. Please try again in a minute.'); });
})();
</script>
</body>
</html>
`;
  fs.mkdirSync(path.join(OUT, 'checkout'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'checkout', 'index.html'), html);
}

/* Study library codes (built only with VIDEO_CODES): /redeem/ takes the one-time code from the order page and the
   student's email, confirmed with a 6-digit email code (or Face ID or fingerprint after that); /library/ (source in
   library/) opens the videos and practice questions for 6 months. The session token stays in this browser and ends
   after 30 minutes without activity. */
function writeVideoPages() {
  /* Both pages get their own minimal head: no analytics or other scripts, so the strict CSP (securePages) can list
     every script and style by hash. */
  const page = (dir, title, desc, body) => {
    fs.mkdirSync(path.join(OUT, dir), { recursive: true });
    fs.writeFileSync(path.join(OUT, dir, 'index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="only light">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0F1B2D">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="preload" href="../fonts/inter-85f3b60b.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="../fonts/spacegrotesk-a57c9413.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../css/site.css">
</head>
<body class="lbx">
` + body + '\n</body>\n</html>\n');
  };
  const LIB = (f) => fs.readFileSync(path.join(HERE, 'library', f), 'utf8');
  const ICON_KEY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 11c0 3-1 6-3 8"/><path d="M8.5 8.6A4 4 0 0 1 16 11c0 1.4-.1 2.8-.4 4.1"/><path d="M5.2 6.3A8 8 0 0 1 20 11c0 .9 0 1.8-.1 2.7"/><path d="M4 11c0 1.4-.3 2.7-.8 3.9"/><path d="M12 11c0 2.1-.4 4.1-1.2 6M15.4 17.9c-.4 1-.9 2-1.4 2.8"/></svg>';
  const ICON_SAFE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>';
  const TOP = `<header class="rd-top"><div class="rd-topin"><span class="rd-brand"><img src="../favicon.svg" alt="" width="30" height="30">STAT-RN</span><span class="rd-tag">Study library</span><a class="rd-help" href="mailto:help@statrneducation.com">Help</a></div></header>`;

  page('redeem', 'Redeem your library code | STAT-RN', 'Redeem your STAT-RN study library code, or sign in again.', `<style>${LIB('redeem.css')}</style>
${TOP}
<main class="rd-main">
<div class="rd-card">
<ol class="rd-steps" id="r-steps" aria-label="Progress"><li id="r-s1">Your code</li><li id="r-s2">Check email</li><li id="r-s3">Study</li></ol>
<p class="rd-eyebrow">STAT-RN study library</p>
<h1 class="rd-h" id="r-h" tabindex="-1">Redeem your library code</h1>
<p class="rd-intro" id="r-intro"></p>
<p class="rd-have" id="r-have" hidden></p>
<form class="rd-form" id="r-form" novalidate>
<div id="r-pkwrap" hidden>
<button type="button" class="rd-btn rd-navy" id="r-pk">${ICON_KEY}<span id="r-pkt">Sign in with Face ID or fingerprint</span></button>
<p class="rd-or">or use your email</p>
</div>
<div class="rd-field" id="r-codebox">
<label for="r-code">Library code</label>
<input class="rd-in rd-code" id="r-code" name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE-FGHJK" maxlength="24" aria-describedby="r-chelp r-msg">
<p class="rd-hint" id="r-chelp">It’s on your order page and in your receipt email.</p>
</div>
<div class="rd-field" id="r-emailbox">
<label for="r-email">Your email</label>
<input class="rd-in" id="r-email" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" aria-describedby="r-ehelp r-msg">
<p class="rd-hint" id="r-ehelp">Your library is tied to this email. You’ll use it to sign in on other devices.</p>
</div>
<div class="rd-field" id="r-otpbox" hidden>
<p class="rd-sent" id="r-sent" role="status"></p>
<label for="r-otp">6-digit code from the email</label>
<input class="rd-in rd-otp" id="r-otp" name="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="6" aria-describedby="r-msg">
</div>
<p class="rd-msg" id="r-msg" role="alert"></p>
<button type="submit" class="rd-btn rd-red" id="r-btn">Email me a code</button>
<div class="rd-links" id="r-otplinks" hidden>
<button type="button" class="rd-link" id="r-resend">Send a new code</button>
<button type="button" class="rd-link" id="r-back">Use a different email</button>
</div>
</form>
<div class="rd-mode"><button type="button" class="rd-link" id="r-mode">Returning student? Sign in</button></div>
</div>
<p class="rd-safe">${ICON_SAFE}<span>Secure sign-in. We confirm your email with a one-time code. Face ID and fingerprints stay on your device. For your safety, you’re signed out after 30 minutes without activity.</span></p>
<p class="rd-foot">Need help? Email <a href="mailto:help@statrneducation.com">help@statrneducation.com</a> with your receipt.</p>
</main>
<script>
${LIB('passkey.js')}
${LIB('redeem.js')}
</script>`);

  page('library', 'Your study library | STAT-RN', 'Your STAT-RN study library: topic videos and practice questions by chapter.', `<style>${LIB('library.css')}</style>
<a class="lb-skip" href="#lib-main">Skip to content</a>
<header class="lb-top"><div class="lb-topin">
<a class="lb-brand" href="#start" aria-label="STAT-RN study library home"><img src="../favicon.svg" alt="" width="30" height="30">STAT-RN</a><span class="lb-sub">Study library</span>
<span class="lb-access" id="lb-access"></span>
<button type="button" class="lb-btn lb-ghost lb-help" id="lb-help">How to use</button>
</div></header>
<div class="lb-wrap">
<nav class="lb-menu" id="lb-menu" aria-label="Study library">
<button type="button" class="lb-mtoggle" id="lb-menu-toggle" aria-expanded="false" aria-controls="lb-menu-list"><span>Menu:</span> <b id="lb-menu-now">Start here</b><span aria-hidden="true">▾</span></button>
<div id="lb-menu-list" class="lb-mlist"></div>
</nav>
<main id="lib-main" class="lb-main" tabindex="-1"><div id="lb-view"><p role="status">Loading your study library…</p></div></main>
</div>
<p id="lb-say" class="lb-sr" aria-live="polite"></p>
<dialog id="lb-welcome" aria-labelledby="lb-wh">
<h2 id="lb-wh">Welcome to your study library</h2>
<div id="lb-wbody"></div>
<div class="lb-wbtns"><button type="button" class="lb-btn lb-red" id="lb-wtour">Show me around</button><button type="button" class="lb-btn lb-ghost" id="lb-wskip">Skip</button></div>
</dialog>
<script>
${LIB('passkey.js')}
${LIB('library.js')}
</script>`);
  /* The owner's desk for library codes. Nothing on the site links to it; it does nothing without the admin key. */
  page('admin', 'Library desk | STAT-RN', 'Owner tools for STAT-RN study library codes.', `<style>${LIB('admin.css')}</style>
<div class="ad-body">
<header class="ad-top"><div class="ad-topin"><span class="ad-brand"><img src="../favicon.svg" alt="" width="30" height="30">STAT-RN</span><span class="ad-tag">Library desk</span><button type="button" class="ad-btn ad-top-b" id="a-out" hidden>Lock</button></div></header>
<main class="ad-main">
<section class="ad-card" id="a-lock" hidden>
<h1 class="ad-h">Owner sign-in</h1>
<p class="ad-p">Enter your admin key. It stays in this tab only and is cleared when you lock or close it.</p>
<form id="a-kform" class="ad-row" novalidate>
<div class="ad-f"><label for="a-key">Admin key</label><input class="ad-in" id="a-key" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="a-kmsg"></div>
<button type="submit" class="ad-btn">Unlock</button>
</form>
<p class="ad-msg" id="a-kmsg" role="alert"></p>
</section>
<div id="a-app" hidden>
<div class="ad-tabs" role="tablist" aria-label="Desk tools">
<button type="button" class="ad-tab" role="tab" id="a-t-find" aria-controls="a-p-find" aria-selected="true">Find a code</button>
<button type="button" class="ad-tab" role="tab" id="a-t-issue" aria-controls="a-p-issue" aria-selected="false">Make codes</button>
<button type="button" class="ad-tab" role="tab" id="a-t-log" aria-controls="a-p-log" aria-selected="false">Activity</button>
</div>
<div id="a-p-find" role="tabpanel" aria-labelledby="a-t-find">
<section class="ad-card">
<h1 class="ad-h2">Find a code</h1>
<p class="ad-p">Search by library code, or by the student’s email once they’ve redeemed.</p>
<form id="a-fform" class="ad-row" novalidate>
<div class="ad-f"><label for="a-q">Code or email</label><input class="ad-in" id="a-q" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ABCDE-FGHJK or name@email.com" aria-describedby="a-fmsg"></div>
<button type="submit" class="ad-btn">Find</button>
</form>
<p class="ad-msg" id="a-fmsg" role="status"></p>
</section>
<section class="ad-card" id="a-card" hidden aria-live="polite"></section>
</div>
<div id="a-p-issue" role="tabpanel" aria-labelledby="a-t-issue" hidden>
<section class="ad-card">
<h1 class="ad-h2">Make codes</h1>
<p class="ad-p">Each code works one time and opens the library for 6 months from the day it’s redeemed.</p>
<form id="a-iform" novalidate>
<div class="ad-row">
<div class="ad-f ad-s"><label for="a-n">How many</label><input class="ad-in" id="a-n" type="number" min="1" max="50" value="1" inputmode="numeric"></div>
<div class="ad-f"><label for="a-lockto">Lock to one email (optional, 1 code)</label><input class="ad-in" id="a-lockto" type="email" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
<div class="ad-f"><label for="a-note">Note for you (optional)</label><input class="ad-in" id="a-note" maxlength="120" autocomplete="off" placeholder="Giveaway, replacement, print batch"></div>
</div>
<label class="ad-chk" id="a-sendbox" hidden><input type="checkbox" id="a-send"> Email the code to that address</label>
<p class="ad-row"><button type="submit" class="ad-btn ad-red" id="a-make">Make codes</button></p>
</form>
<p class="ad-msg" id="a-imsg" role="status"></p>
<div id="a-made" hidden>
<div class="ad-list" id="a-list" tabindex="0" aria-label="New codes"></div>
<div class="ad-row"><button type="button" class="ad-btn ad-ghost" id="a-copy">Copy all</button><button type="button" class="ad-btn ad-ghost" id="a-csv">Download CSV</button><button type="button" class="ad-btn ad-ghost" id="a-clear">Clear list</button></div>
<p class="ad-note">Save these now. Treat them like gift cards: anyone who has an unlocked code can redeem it.</p>
</div>
</section>
</div>
<div id="a-p-log" role="tabpanel" aria-labelledby="a-t-log" hidden>
<section class="ad-card">
<h1 class="ad-h2">Activity</h1>
<p class="ad-p">The last 40 changes made from this desk.</p>
<table class="ad-log"><thead><tr><th scope="col">When</th><th scope="col">What</th><th scope="col">Code</th></tr></thead><tbody id="a-logbody"></tbody></table>
<p class="ad-msg" id="a-lmsg" role="status"></p>
</section>
</div>
</div>
</main>
</div>
<script>
${LIB('admin.js')}
</script>`);
  if (LIBRARY_DIR) {
    if (!/^[A-Za-z0-9_-]{16,64}$/.test(LIBRARY_VIDEO_PATH)) throw new Error('LIBRARY_VIDEO_PATH must be a random token of 16-64 letters, digits, - or _');
    const dst = path.join(OUT, 'lv', LIBRARY_VIDEO_PATH);
    fs.mkdirSync(dst, { recursive: true });
    /* LIBRARY_STREAM=1: videos come from Bunny Stream, so only the poster pictures are published here, no video files. */
    const ONLY_POSTERS = process.env.LIBRARY_STREAM === '1';
    LV_FILES = fs.readdirSync(path.join(LIBRARY_DIR, 'v')).filter((f) => (ONLY_POSTERS ? /^[a-z0-9-]+\.jpg$/ : /^[a-z0-9-]+\.(mp4|jpg)$/).test(f));
    for (const f of LV_FILES) fs.copyFileSync(path.join(LIBRARY_DIR, 'v', f), path.join(dst, f));
    console.log('library videos copied:', LV_FILES.filter((f) => f.endsWith('.mp4')).length, 'videos,', LV_FILES.filter((f) => f.endsWith('.jpg')).length, 'posters');
  }
  console.log('video code pages written for', VIDEO_CODES.join(', '));
}

/* Strict browser rules for /redeem/ and /library/: the browser runs only the exact inline scripts and styles these
   pages ship (listed by SHA-256), loads nothing from other sites, can't be framed, and may use Face ID or
   fingerprints only for this site. Hashes are taken from the final files, after every other build step. */
function securePages() {
  const crypto = require('crypto');
  const csp = (dir) => {
    const h = fs.readFileSync(path.join(OUT, dir, 'index.html'), 'utf8');
    const hash = (re) => [...h.matchAll(re)].map((m) => "'sha256-" + crypto.createHash('sha256').update(m[1], 'utf8').digest('base64') + "'");
    const js = hash(/<script>([\s\S]*?)<\/script>/g), css = hash(/<style>([\s\S]*?)<\/style>/g);
    if (/<script\s+src=|\sstyle="|\son[a-z]+="/i.test(h)) throw new Error(dir + ': external script, style attribute or inline handler would break the CSP');
    return ["default-src 'none'", 'script-src ' + js.join(' '), "style-src 'self' " + css.join(' '), "img-src 'self' data:", "media-src 'self'", "frame-src https://player.mediadelivery.net", "font-src 'self'",
      "connect-src 'self'", "manifest-src 'self'", "form-action 'self'", "frame-ancestors 'none'", "base-uri 'none'", "object-src 'none'", "require-trusted-types-for 'script'"].join('; ');
  };
  const common = ['  X-Frame-Options: DENY', '  Referrer-Policy: no-referrer', '  Cross-Origin-Opener-Policy: same-origin', '  Cross-Origin-Resource-Policy: same-origin',
    '  Strict-Transport-Security: max-age=31536000', '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), publickey-credentials-create=(self), publickey-credentials-get=(self)',
    '  X-Robots-Tag: noindex, nofollow', '  Cache-Control: no-cache'];
  const rules = ['redeem', 'library', 'admin'].flatMap((d) => ['/' + d + '/*', '  Content-Security-Policy: ' + csp(d), ...common, '']);
  if (LV_FILES.length) rules.push('/lv/*', '  X-Robots-Tag: noindex, nofollow', '  Cross-Origin-Resource-Policy: same-origin', '  Cache-Control: public, max-age=604800', '');
  /* On the About page only, the words "NCLEX prep" at the end of the footer open the owner's desk. They look like plain text.
     Only in builds that have the desk. */
  {
    const hp = path.join(OUT, 'about', 'index.html'), h = fs.readFileSync(hp, 'utf8'), ft = h.lastIndexOf('<footer');
    const re = /Not affiliated with NCSBN\.<\/p>/;
    if (ft < 0 || !re.test(h.slice(ft))) throw new Error('About page footer line not found for the desk link');
    fs.writeFileSync(hp, h.slice(0, ft) + h.slice(ft).replace(re, 'Not affiliated with NCSBN. <a href="../admin/" rel="nofollow" style="color: inherit; text-decoration: none; cursor: text; padding: 12px 4px; margin: -12px -4px">NCLEX prep</a></p>'));
  }
  const f = path.join(OUT, '_headers');
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/\n\/\*\n/, '\n' + rules.join('\n') + '\n/*\n'));
  console.log('strict headers for /redeem/ and /library/' + (LV_FILES.length ? ' and /lv/' : ''));
}

/* Netlify Functions (deployed separately from the drag-and-drop folder). */
function writeFunctions() {
  if (!FN) return;
  fs.rmSync(FN, { recursive: true, force: true });
  fs.mkdirSync(path.join(FN, 'private'), { recursive: true });
  for (const f of fs.readdirSync(path.join(HERE, 'functions'))) if (f !== 'vcode.js' || VIDEO_CODES.length) fs.copyFileSync(path.join(HERE, 'functions', f), path.join(FN, f));
  fs.writeFileSync(path.join(FN, 'products.json'), JSON.stringify(FN_DATA, null, 2) + '\n');
  let n = 0;
  for (const rel of PAID) if (fs.existsSync(path.join(SRC, rel))) { fs.copyFileSync(path.join(SRC, rel), path.join(FN, 'private', path.basename(rel))); n++; }
  console.log('functions written; private PDFs', n, 'of', PAID.size);
}

function writeMeta() {
  const lines = ['# Slides (PowerPoint) save to the device. Notes and worksheets (PDF) open in the browser, so their folders get no attachment header.'];
  for (const dir of new Set(Object.values(ASSETS).map((v) => path.dirname(v)))) {
    if (/\/slides$/.test(dir)) lines.push('/' + encPath(dir) + '/*', '  Content-Disposition: attachment', '');
  }
  lines.push('/files/*', '  Cache-Control: public, max-age=604800', '', '/media/*', '  Cache-Control: public, max-age=604800', '',
    ...fs.readdirSync(path.join(HERE, 'static', 'pathopharm', 'media')).filter((f) => f.endsWith('.mp4')).flatMap((f) => ['/pathopharm/media/' + f, '  Content-Type: video/mp4', '  Cache-Control: public, max-age=2592000', '']),
    '/pathopharm/media/*', '  Cache-Control: public, max-age=2592000', '',
    '/js/*', '  Cache-Control: public, max-age=31536000, immutable', '', '/css/*', '  Cache-Control: public, max-age=31536000, immutable', '',
    '/fonts/*', '  Cache-Control: public, max-age=31536000, immutable', '  Access-Control-Allow-Origin: *', '',
    '/sw.js', '  Cache-Control: no-cache', '  Service-Worker-Allowed: /', '', '/site.webmanifest', '  Content-Type: application/manifest+json', '  Cache-Control: public, max-age=3600', '',
    '/*', '  X-Content-Type-Options: nosniff', '  Referrer-Policy: strict-origin-when-cross-origin', '');
  fs.writeFileSync(path.join(OUT, '_headers'), lines.join('\n'));
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE}/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
  // Brand mark: every "STAT-RN" in page text gets the red dash (logo color) and a ™.
  {
    const MARK = 'STAT<span class="srn-d">-</span>RN<sup class="srn-tm">™</sup>';
    const CSS = '<style>.srn-d{color:#C8102E}.srn-tm{font-size:.55em;vertical-align:super;line-height:0;margin-left:1px;font-weight:inherit}@media (max-width:640px){footer>div{padding-left:20px!important;padding-right:20px!important}footer>div>div>div{display:grid!important;grid-template-columns:1fr 1fr;gap:0 16px!important;width:100%}footer>div>div>div>a[target=_blank]{grid-column:1/-1}}</style>';
    const JS = '<script>(function(){function red(c){var m=(c||"").match(/[\\d.]+/g);return !!m&&!(m.length>3&&+m[3]===0)&&+m[0]>140&&+m[1]<100&&+m[2]<110}function f(){document.querySelectorAll(".srn-d").forEach(function(e){var p=e.parentElement,clash=red(getComputedStyle(p).color),n=p;while(!clash&&n){var c=getComputedStyle(n).backgroundColor,m=c.match(/[\\d.]+/g);if(m&&!(m.length>3&&+m[3]===0)){clash=red(c);break}n=n.parentElement}if(clash)e.style.color="inherit"})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()})();</script>';
    const TXT = /STAT-RN(?:™|&trade;|<sup[^>]*>(?:™|&trade;)<\/sup>)?/g;
    const ATTR = /(\s(?:title|alt|aria-label|content|placeholder)=")([^"]*)"/g;
    const brand = (h) => {
      const parts = h.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<title>[\s\S]*?<\/title>|<textarea\b[\s\S]*?<\/textarea>|<svg\b[\s\S]*?<\/svg>)/i);
      return parts.map((seg, i) => {
        if (i % 2) return /^<(title|svg)\b/i.test(seg) ? seg.replace(/STAT-RN(?!™)/g, 'STAT-RN™') : seg; // SVG text cannot hold HTML tags: plain mark only
        return seg.split(/(<[^>]*>)/).map((t, j) => j % 2
          ? t.replace(ATTR, (m, a, v) => a + v.replace(/STAT-RN(?!™)/g, 'STAT-RN™') + '"')
          : t.replace(TXT, MARK)).join('');
      }).join('');
    };
    let nb = 0;
    const walkB = (d) => { for (const f of fs.readdirSync(d)) { const q = path.join(d, f); const st = fs.statSync(q); if (st.isDirectory()) walkB(q); else if (f.endsWith('.html')) {
      let h = fs.readFileSync(q, 'utf8'); if (!h.includes('STAT-RN')) continue;
      h = h.split('© 2026 STAT-RN. ').join('© 2026 STAT-RN. All rights reserved. STAT-RN, the heartbeat logo, Study Till Absolutely Tired™, STAT-RN in motion™, and Slides to answers, STAT.™ are trademarks of STAT-RN. ');
      h = brand(h); for (const end of ['</strong>', '</p>']) h = h.split(MARK + ' in motion' + end).join(MARK + ' in motion<sup class="srn-tm">™</sup>' + end);
      if (h.includes('srn-d') && !h.includes('.srn-d{')) { h = h.replace('</head>', CSS + '</head>'); h = h.replace(/<\/body>(?![\s\S]*<\/body>)/, JS + '</body>'); }
      fs.writeFileSync(q, h); nb++; } } };
    walkB(OUT); console.log('brand mark pages', nb);
  }
  // Short video links for the QR codes in the PDF guides: /v/<id>/ -> the video card on Pathopharm in Motion
  [...new Set([...clinicalFixes(fs.readFileSync(path.join(SRC, 'design', 'Pathopharm.dc.html'), 'utf8')).matchAll(/id="v-([a-z0-9-]+)"/g)].map((m) => m[1]))].forEach((id) => {
    const to = '/videos/#v-' + id, dir = path.join(OUT, 'v', id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Opening the video…</title><link rel="canonical" href="https://www.statrneducation.com/pathopharm/"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head><body><p><a href="${to}">Open the video</a></p></body></html>`);
  });
  // Real watch pages (indexable, VideoObject data) replace the redirect stubs for every video in the gallery.
  if (LAUNCH_PROMO) { const f = path.join(OUT, 'shop', 'index.html'); let h = fs.readFileSync(f, 'utf8'); if (h.split('</head>').length !== 2) throw new Error('Shop: </head> not found once'); fs.writeFileSync(f, h.replace('</head>', '<script>/* launch promo ends Dec 25, 2026 12:00 AM ET (Stripe redeem_by) */if(Date.now()>=1798174800000){var s=document.createElement("style");s.textContent=".launch{display:none!important}";document.head.appendChild(s)}</script>' + '</head>')); }
  require('./watch-pages.js').run(OUT, SITE);
  fs.writeFileSync(path.join(OUT, '_redirects'), '# Pathopharm in motion is now Videos (all courses). Media files stay under /pathopharm/media/.\n/pathopharm /videos/  301\n/pathopharm/ /videos/  301\n/pathopharm/index.html /videos/  301\n' + (SHOP ? '' : '# Shop hidden for now: its old addresses go to the home page.\n/shop /  302\n/shop/* /  302\n/cart /  302\n/cart/* /  302\n/order-complete /  302\n/order-complete/* /  302\n/checkout /  302\n/checkout/* /  302\n') + (DONATE ? '' : '# Donations hidden for now.\n/donate /  302\n/donate/* /  302\n') + (SHOP && AP_ONLY ? '# Only the A&P products are listed for now.\n' + HIDDEN_PRODUCTS.map((id) => `/shop/${id} /shop/  302\n/shop/${id}/* /shop/  302\n`).join('') : ''));
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  for (const f of fs.readdirSync(path.join(HERE, 'static', 'root'))) fs.copyFileSync(path.join(HERE, 'static', 'root', f), path.join(OUT, f));
  // media and files that are present
  let copied = 0, missing = [];
  for (const rel of new Set(Object.values(ASSETS))) {
    const src = path.join(SRC, rel);
    if (PAID.has(rel) || HIDDEN_PAID.has(rel)) continue;
    if (fs.existsSync(src)) { fs.mkdirSync(path.dirname(path.join(OUT, rel)), { recursive: true }); fs.copyFileSync(src, path.join(OUT, rel)); copied++; }
    else missing.push(rel);
  }
  fs.writeFileSync(path.join(HERE, 'missing-files.txt'), missing.join('\n') + '\n');
  console.log('assets copied', copied, 'missing', missing.length);
  /* Guard: no product PDF from any shop catalog (listed or hidden) may land on the public site. */
  for (const n of ['Shop', 'Product', 'Cart']) {
    const raw = clinicalFixes(fs.readFileSync(path.join(SRC, 'design', n + '.dc.html'), 'utf8'));
    for (const m of raw.matchAll(/"id": "([a-z0-9-]+)"[^{}]*?"file": "([^"]+)"/g)) {
      const rel = decodeURIComponent(fixBlobs(m[2], ''));
      if (rel && fs.existsSync(path.join(OUT, rel))) throw new Error('paid PDF on the public site: ' + m[1] + ' ' + rel);
    }
  }
  buildQuizBank();
  require('./tools/topic-index.js').build(OUT); /* "Find a chapter" topics, from the finished free chapter pages */
  versionAssets();
}
/* Quiz each other: one question bank for every course, read from the built chapter scripts,
   so the game works on any page. partner.js loads it only when someone opens the game. */
function buildQuizBank() {
  const vm = require('vm'), crypto = require('crypto'), pj = path.join(OUT, 'js', 'pages'), bank = {};
  for (const f of fs.readdirSync(pj)) {
    if (!/Chapter(-\d+)?\.js$/.test(f)) continue;
    const L = fs.readFileSync(path.join(pj, f), 'utf8').split('\n');
    const s = L.findIndex((l) => /^    const ch = /.test(l)), e = L.findIndex((l) => /^    const courses = /.test(l)), fl = L.findIndex((l) => /^    const FLASH = /.test(l));
    if (s < 0 || e < 0 || fl < 0) throw new Error('quiz bank: data not found in ' + f);
    const r = vm.runInNewContext('(function(){' + L.slice(s, e).join('\n') + '\n' + L[fl] + '\nreturn {CHAPTERS,NOTES,FLASH};})()', { window: {} });
    for (const c of Object.keys(r.CHAPTERS)) {
      if (bank[c]) continue;
      const chs = [];
      r.CHAPTERS[c].forEach((p) => p.chapters.forEach((x) => { const n = r.NOTES[c + '|' + x.num];
        chs.push({ num: x.num, title: x.title, qs: (n && n.questions) || [], cards: n && n.notebook ? (r.FLASH[x.id || x.num] || []).map((k) => [k[0], k[1]]) : [] }); }));
      bank[c] = chs;
    }
  }
  const ordered = {}; for (const c of COURSES) { if (!bank[c]) throw new Error('quiz bank: missing ' + c); ordered[c] = bank[c]; }
  /* Choices are shown in a shuffled order (STATRN_ORDER), so no question may point at a choice by letter or place. */
  const PLACE = /\b(options?|choices?|answers?) (is |are )?[("']?([A-F]|[1-6]|one|two|three|four)\b|\b(all|none|both|any|neither) of the above\b|\b[A-F] (is|are) (correct|incorrect|right|wrong)\b|\b(first|second|third|fourth|last|previous) (option|answer)\b/;
  for (const c in ordered) ordered[c].forEach((x) => x.qs.forEach((q) => { const t = [q[0], ...q[1], q[3] || ''].find((v) => PLACE.test(v)); if (t) throw new Error('quiz bank: names a choice by letter or place: ' + t); }));
  const json = JSON.stringify(ordered); fs.writeFileSync(path.join(OUT, 'js', 'quizbank.json'), json);
  const h = crypto.createHash('md5').update(json).digest('hex').slice(0, 10);
  const js = PARTNER.split('__BANK_URL__').join('/js/quizbank.json?v=' + h).split('__COURSE_SLUG__').join(JSON.stringify(COURSE_SLUG));
  fs.writeFileSync(path.join(OUT, 'js', 'partner.js'), js);
  let q = 0, k = 0; for (const c in ordered) ordered[c].forEach((x) => { q += x.qs.length; k += x.cards.length; });
  console.log('quiz bank', Object.keys(ordered).length, 'courses', q, 'questions', k, 'cards', Math.round(json.length / 1024) + ' KB');
}

/* Cache-busting: every page asks for its scripts and styles with a content hash (?v=), so a
   browser or the offline helper never mixes a new page with an old saved script. */
function versionAssets() {
  const crypto = require('crypto'); const hashes = {}; let pages = 0, refs = 0;
  const hashOf = (abs) => hashes[abs] || (hashes[abs] = crypto.createHash('md5').update(fs.readFileSync(abs)).digest('hex').slice(0, 10));
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.html')) fix(f); } };
  const fix = (f) => {
    const h = fs.readFileSync(f, 'utf8');
    const out = h.replace(/(<script\b[^>]*\bsrc="|<link\b[^>]*\bhref=")([^"?#]+\.(?:js|css))"/g, (m, pre, url) => {
      if (/^(https?:)?\/\//.test(url)) return m;
      const abs = url.startsWith('/') ? path.join(OUT, url) : path.resolve(path.dirname(f), url);
      if (!fs.existsSync(abs)) throw new Error('versionAssets: missing ' + url + ' in ' + f);
      refs++; return pre + url + '?v=' + hashOf(abs) + '"';
    });
    /* Pathopharm videos and posters keep their names, so a hash makes browsers fetch new renders (media is cached 30 days). */
    const out2 = out.replace(/(\b(?:src|poster)=")([^"?#:]*pathopharm\/media\/[^"?#]+\.(?:mp4|jpg)|media\/[^"?#\/]+\.(?:mp4|jpg))"/g, (m, pre, url) => {
      const abs = url.startsWith('/') ? path.join(OUT, url) : path.resolve(path.dirname(f), url);
      if (!abs.includes(path.sep + 'pathopharm' + path.sep + 'media' + path.sep) || !fs.existsSync(abs)) return m;
      media++; return pre + url + '?v=' + hashOf(abs) + '"';
    });
    const out3 = out2.replace(/(["'])(\/pathopharm\/media\/[^"'?#]+\.(?:mp4|jpg))\1/g, (m, q, url) => { const abs = path.join(OUT, url); if (!fs.existsSync(abs)) return m; media++; return q + url + '?v=' + hashOf(abs) + q; });
    const out4 = verDl(verImg(out3));
    if (out4 !== h) { fs.writeFileSync(f, out4); pages++; }
  };
  let media = 0, imgs = 0;
  /* Shop preview images (covers, sample pages, device mockups) keep their names when a product is redesigned
     and files are cached 7 days, so a content hash makes browsers fetch the new picture at once. */
  const IMG = /(["'])((?:(?:\.\.\/)+|https:\/\/www\.statrneducation\.com\/|@ROOT@|\/)?)(files\/(?:shop|ap-lab)\/[A-Za-z0-9_\-]+\.jpg)\1/g;
  const verImg = (h) => h.replace(IMG, (m, q, pre, rel) => { const abs = path.join(OUT, rel); if (!fs.existsSync(abs)) return m; imgs++; return q + pre + rel + '?v=' + hashOf(abs) + q; });
  /* Free downloads that were corrected after release (choking steps, impetigo school return) keep their names and
     are cached 7 days, so their links carry a content hash too. Add a file here when it is corrected. */
  const DL = /(["'])((?:\.\.\/)+|\/)(files\/(?:fundamentals\/(?:notes|slides|worksheets)\/STAT-RN%20Fundamentals%20Chapter%208%20(?:Notes|Slides|Worksheet)|pediatrics\/(?:(?:notes|slides|slide-images|worksheets)\/STAT-RN%20Peds%20Chapter%20(?:21|31)%20(?:Notes|Slides|Sprite|Worksheet)|worksheets\/STAT-RN%20Peds%20Chapter%209%20Worksheet))\.(?:pdf|pptx|jpg))\1/g;
  const verDl = (h) => h.replace(DL, (m, q, pre, rel) => { const abs = path.join(OUT, decodeURIComponent(rel)); if (!fs.existsSync(abs)) return m; return q + pre + rel + '?v=' + hashOf(abs) + q; });
  /* The catalog script holds the image paths: version them first, before script hashes are taken. */
  const cj = path.join(OUT, 'js', 'catalog.js');
  if (fs.existsSync(cj)) { const h = fs.readFileSync(cj, 'utf8'), o = verImg(h); if (o !== h) fs.writeFileSync(cj, o); }
  /* Page scripts can hold media URLs too (Study tools hard-topic videos): version those first, before script hashes are taken. */
  const pj = path.join(OUT, 'js', 'pages');
  if (fs.existsSync(pj)) for (const n of fs.readdirSync(pj)) { if (!n.endsWith('.js')) continue; const f = path.join(pj, n), h = fs.readFileSync(f, 'utf8');
    const o = verDl(h).replace(/(["'])(\/pathopharm\/media\/[^"'?#]+\.(?:mp4|jpg))\1/g, (m, q, url) => { const abs = path.join(OUT, url); if (!fs.existsSync(abs)) return m; media++; return q + url + '?v=' + hashOf(abs) + q; });
    if (o !== h) fs.writeFileSync(f, o); }
  /* The menu's script names the search file, which already names its index: version it before the pages. */
  for (const n of fs.readdirSync(pj)) { if (!/^Header(-\d)?\.js$/.test(n)) continue; const f = path.join(pj, n); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace("'/js/topic-search.js'", "'/js/topic-search.js?v=" + hashOf(path.join(OUT, 'js', 'topic-search.js')) + "'")); }
  walk(OUT); console.log('versioned', refs, 'script/style refs,', media, 'video/poster refs and', imgs, 'shop image refs in', pages, 'pages');
}

main();

/* Chapter pages link to their compare tables, in a box just above the chapter quiz (static HTML, so search engines see the link). */
function cmpBox(courseSlug, chNum, html) {
  const n = parseInt(String(chNum).replace(/\D/g, ''), 10);
  const list = require('./compare-data.js').filter((c) => c.ch && c.ch[0] === courseSlug && c.ch[1] === n);
  if (!list.length || html.indexOf('<section id="quiz"') < 0) return html;
  const e = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const links = list.map((c) => `<a href="/study-tools/compare/${c.slug}/" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1.5px solid #C5CCD6;border-radius:10px;background:#FFFFFF;color:#0F1B2D;font-size:15px;font-weight:600;text-decoration:none">${e(c.a)} vs ${e(c.b)} →</a>`).join('');
  const sec = `<section class="ch-cmp" aria-labelledby="ch-cmp-h" style="max-width:880px;margin:0 auto 32px;padding:0 32px;box-sizing:border-box"><div style="padding:20px 22px;border:1px solid #E1E5EB;border-left:5px solid #0F1B2D;border-radius:14px;background:#FFFFFF;display:flex;flex-direction:column;gap:10px"><h2 id="ch-cmp-h" style="margin:0;font-family:'Space Grotesk',sans-serif;font-size:21px;line-height:1.25;color:#0F1B2D">Compare look-alikes from this chapter</h2><p style="margin:0;font-size:15px;line-height:1.55;color:#3D4757">See the differences side by side, then try 5 NCLEX-style questions.</p><div style="display:flex;flex-wrap:wrap;gap:10px">${links}</div></div></section>\n`;
  return html.replace('<section id="quiz"', sec + '<section id="quiz"');
}
