/* Builds js/topic-index.json, the small index behind "Find a chapter" on the course pages.
 * It reads only the free chapter pages that are already public in statrn-site: section names, headings,
 * flashcard terms, first table cells and highlighted words. It never reads PDFs, private/ or paid files.
 *
 *   node statrn-build/tools/topic-index.js [site folder]     (default: ../../statrn-site)
 *
 * It also writes the index's version (first 10 characters of its md5) into js/topic-search.js.
 * After that, pages need the new ?v= for topic-search.js: build.js does it (versionAssets).
 *
 * Shape: { c: [[slug, name], ...], h: [[course, address, label, title, [[section, [headings], [terms]], ...]], ...] }
 * A section's place in the list is its number on the page (0 = first), so /course/chapter-01/#section-4 opens the fourth. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), zlib = require('zlib');

const COURSES = [
  ['fundamentals', 'Fundamentals'], ['anatomy-physiology-1', 'A&P I'], ['anatomy-physiology-2', 'A&P II'],
  ['pathophysiology', 'Pathophysiology'], ['pharmacology', 'Pharmacology'], ['med-surg-1', 'Med-Surg I'], ['med-surg-2', 'Med-Surg II'],
  ['mental-health', 'Mental Health'], ['ob-maternal-newborn', 'OB / Maternal-Newborn'], ['pediatrics', 'Pediatrics'], ['critical-care', 'Critical Care']
];
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const text = (h) => h.replace(/<[^>]+>/g, '').replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e] || m)).replace(/\s+/g, ' ').trim();
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9+]+/g, ' ').trim();

/* the inside of <template ...> that starts at `at`, with nested templates balanced */
function inner(h, at) {
  const re = /<(\/?)template\b[^>]*>/g; re.lastIndex = at; let d = 0, from = 0, m;
  while ((m = re.exec(h))) { if (m[1]) { if (!--d) return h.slice(from, m.index); } else if (!d++) from = re.lastIndex; }
  throw new Error('topic index: a template is not closed');
}
/* section names, flashcards and chapter ids live in the page script */
const scripts = {};
function data(site, page) {
  if (scripts[page]) return scripts[page];
  const src = fs.readFileSync(path.join(site, 'js', 'pages', page + '-2.js'), 'utf8');
  const get = (n) => { const m = new RegExp('^ *const ' + n + ' = (\\{.*\\});', 'm').exec(src); if (!m) throw new Error('topic index: no ' + n + ' in ' + page); return vm.runInNewContext('(' + m[1] + ')'); };
  const m = /const CHAPTERS = (\{[\s\S]*?\n {4}\});/.exec(src), ids = {};
  const all = vm.runInNewContext('(' + m[1] + ')', { ch: (num, title, id) => ({ num, title, id: id || num }) });
  for (const c in all) all[c].forEach((p) => p.chapters.forEach((x) => { ids[x.num] = [x.id, x.title]; }));
  return (scripts[page] = { SECS: get('SECS'), FLASH: get('FLASH'), ids });
}
/* words that are highlighted often but say nothing about the topic */
const DULL = /^(\d|not?\b|never|always|first|only|before|after|the |a |an |all |yes|high|low|fast|slow|early|late|normal|daily|do |don|call |give |stop |check |hold |report |watch |avoid |use |keep |teach |assess|monitor|signs?$|causes?$|treatment$|nursing care$|key point|exception|both|same|more|less|most|least|every|each|within|at |in |on |to |of |if |when |with |without |one|two|three|four|five|six|must|top 5|step|and |or |than |away|right$|left$|part$|find it|quick|what|why|how)/i;
/* highlighted words are kept only when they look like a condition, a test, a drug or a short form, once per chapter */
const MEDICAL = /^(?:[A-Z][A-Z0-9]{1,5}|(?:[\w-]+ )?[\w-]*(?:itis|[aeu]mia|uria|osis|[^c]oma|pathy|pril|olol|sartan|statin|m[yi]cin|cillin|azole|[aeo]pam|zolam|cycline|xacin|ectomy|otomy|ostomy|oscopy|plegia|penia|algia|phagia|dipsia|pnea|megaly|rrhea|rrhage|edema|parin|xaban|gliptin|phylline|terol|s?olone|asone|dipine|semide|thiazide|lactone|caine|idine|amine|epine|vir|mab|ectasis|centesis|spasm|sclerosis|cyanosis|surfactant|insulin|potassium|sodium|calcium|magnesium|digoxin|lithium|aspirin|morphine|tetany|jaundice|cataract|glaucoma|emphysema|triptan))$/;
/* column titles in "this vs that" tables that name a topic, not "Use" or "Signs" */
const COLUMN = /\([A-Z]{2,5}\)|^[A-Z]{3,5}$|(emia|itis|osis|oma|dism|ectomy)\b|disease|syndrome|previa|abruption|insipidus|delirium|dementia|ulcer|jaundice|anorexia|bulimia|cataract|contact$|airborne|droplet|volume (deficit|excess)|-sided|inhibitors/i;
const PROPER = /^[A-Z][a-z]+ (?:of )?[A-Z][a-z]+(?: \([A-Z]+\))?$|^[A-Z][a-z]+ (?:disease|syndrome|sign|palsy|virus)$/;
function term(t) {
  t = t.replace(/^[★✚⚠🧠•\s]+|[\s:;,.]+$/gu, '');
  return t.length > 1 && t.length <= 34 && t.split(' ').length <= 4 && !DULL.test(t) && /[a-z]/i.test(t) && !/[“”"?!=→≥≤<>]/.test(t) ? t : '';
}

function build(site) {
  const out = { c: COURSES, h: [] }; let secs = 0, heads = 0, terms = 0;
  COURSES.forEach(([slug], ci) => {
    fs.readdirSync(path.join(site, slug)).filter((d) => /^(chapter-\d+|atlas-\w+)$/.test(d)).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a < b ? -1 : 1)).forEach((dir) => {
      const h = fs.readFileSync(path.join(site, slug, dir, 'index.html'), 'utf8');
      const page = /DC_PAGE=\{"page":"(\w+)"/.exec(h)[1], num = /"statrn-chapter":"([^"]+)"/.exec(h)[1];
      const D = data(site, page), [id, title] = D.ids[num], names = D.SECS[id];
      if (!names || !names.length) throw new Error('topic index: no sections for ' + slug + '/' + dir);
      const body = inner(h, h.indexOf('<template data-dc-template="' + page + '"'));
      const cards = D.FLASH[id] || [], chap = new Set();
      const list = names.map((name, k) => {
        const at = body.indexOf('<template data-sc="if" value="{{sec' + k + '}}"');
        const s = at < 0 ? '' : inner(body, at), H = [], T = [], seen = [norm(name)];
        const add = (to, t) => { const n = norm(t); if (!n || seen.some((x) => (' ' + x + ' ').includes(' ' + n + ' '))) return; seen.push(n); to.push(t); };
        for (const m of s.matchAll(/<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>/g)) { const t = text(m[1]).replace(/^[★\s]+|\s*(★|🧠).*$/gu, ''); if (t.length <= 70) add(H, t); }
        cards.filter((c) => c[2] === k).forEach((c) => { const t = c[0].trim(); if (t.length <= 48 && !/\?$/.test(t)) add(T, t); });
        for (const m of s.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)) { const t = text(m[1]).replace(/\s*★.*$/u, ''); if (t.length <= 48 && COLUMN.test(t)) add(H, t); }
        for (const m of s.matchAll(/<tr\b[^>]*>\s*<td\b[^>]*>([\s\S]*?)<\/td>/g)) { const t = term(text(m[1])); if (t && !chap.has(norm(t))) add(T, t); }
        for (const m of s.matchAll(/<strong\b[^>]*>([\s\S]*?)<\/strong>/g)) { const t = term(text(m[1])); if ((MEDICAL.test(t) || PROPER.test(t)) && !chap.has(norm(t))) add(T, t); }
        T.concat(H, name).forEach((t) => chap.add(norm(t)));
        secs++; heads += H.length; terms += T.length;
        return [name.replace(/^[★\s]+|\s*★.*$/gu, ''), H, T];
      });
      out.h.push([ci, dir, num, title, list]);
    });
  });
  if (out.h.length < 180) throw new Error('topic index: only ' + out.h.length + ' chapters found');
  const json = JSON.stringify(out), v = crypto.createHash('md5').update(json).digest('hex').slice(0, 10);
  fs.writeFileSync(path.join(site, 'js', 'topic-index.json'), json);
  const f = path.join(site, 'js', 'topic-search.js'), js = fs.readFileSync(f, 'utf8'), now = js.replace(/(topic-index\.json\?v=)(__TOPIC_V__|[0-9a-f]{10})/, '$1' + v);
  if (!now.includes('topic-index.json?v=' + v)) throw new Error('topic index: topic-search.js has no place for the version');
  if (now !== js) fs.writeFileSync(f, now);
  const kb = (n) => (n / 1024).toFixed(1) + ' KB';
  console.log('topic index:', out.h.length, 'chapters,', secs, 'sections,', heads, 'headings,', terms, 'terms,', kb(Buffer.byteLength(json)), 'raw,', kb(zlib.gzipSync(json, { level: 9 }).length), 'gzip,', kb(zlib.brotliCompressSync(json).length), 'brotli, v=' + v);
  return v;
}
module.exports = { build };
if (require.main === module) build(path.resolve(process.argv[2] || path.join(__dirname, '../../statrn-site')));
