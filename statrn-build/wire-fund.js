// Registers the Fundamentals course in build.js, shared designs, runtime and partner.js (idempotent-ish: aborts if already wired)
const fs = require('fs');
const S = '/tmp/claude-0/s/414127098523/scratchpad';
const DZ = S + '/src4/STAT-RN-site/design/';
const D = require('./fund-data.js');
const J = JSON.stringify;
function patch(file, pairs) {
  let t = fs.readFileSync(file, 'utf8');
  if (t.includes('Fundamentals') && !file.endsWith('Main.dc.html')) throw new Error('already wired: ' + file);
  for (const [a, b] of pairs) {
    const n = t.split(a).length - 1;
    if (n !== 1) throw new Error(file + ': expected 1 match, got ' + n + ' for ' + a.slice(0, 80));
    t = t.replace(a, () => b);
  }
  fs.writeFileSync(file, t);
  console.log('patched', file.replace(S + '/', ''));
}
const plainTxt = (s) => String(s).replace(/\*\*/g, '');

// build.js
patch(S + '/b4/build.js', [
  ["'Pharmacology', 'OB / Maternal-Newborn', 'Med-Surg I', 'Med-Surg II', 'Critical Care', 'Pediatrics'];", "'Pharmacology', 'Fundamentals', 'OB / Maternal-Newborn', 'Med-Surg I', 'Med-Surg II', 'Critical Care', 'Pediatrics'];"],
  ["'Critical Care': 'critical-care', 'Pediatrics': 'pediatrics'", "'Critical Care': 'critical-care', 'Pediatrics': 'pediatrics', 'Fundamentals': 'fundamentals'"],
  ["'Critical Care': 'CCChapter' };", "'Critical Care': 'CCChapter', 'Fundamentals': 'FundChapter' };"],
  ["'Compare', 'OBCha", "'Compare', 'FundChapter', 'OBCha"],
  ["'critical-care': 'Critical Care' };", "'critical-care': 'Critical Care', fundamentals: 'Fundamentals' };"]
]);
patch(S + '/b4/partner.js', [["'Critical Care': 'Critical Care', 'Pediatrics': 'Peds' };", "'Critical Care': 'Critical Care', 'Pediatrics': 'Peds', 'Fundamentals': 'Fundamentals' };"]]);
patch(S + '/b4/static/js/dc-runtime.js', [
  ["    'Critical Care': 'critical-care',\n", "    'Critical Care': 'critical-care',\n    'Fundamentals': 'fundamentals',\n"],
  ["CCChapter: 'Critical Care' };", "CCChapter: 'Critical Care', FundChapter: 'Fundamentals' };"]
]);

const NAMES_OLD = "const names = ['Anatomy & Physiology I', 'Anatomy & Physiology II', 'Pathophysiology', 'Pharmacology', 'OB / Maternal-Newborn',";
const NAMES_NEW = "const names = ['Anatomy & Physiology I', 'Anatomy & Physiology II', 'Pathophysiology', 'Pharmacology', 'Fundamentals', 'OB / Maternal-Newborn',";
const hdr = fs.readFileSync(DZ + 'Header.dc.html', 'utf8');
const nShort = hdr.split("'Critical Care': 'Crit Care' }").length - 1;
let h = hdr.replace(NAMES_OLD, NAMES_NEW).split("'Critical Care': 'Crit Care' }").join("'Critical Care': 'Crit Care', 'Fundamentals': 'Fund' }");
if (nShort !== 2 || h === hdr) throw new Error('header');
fs.writeFileSync(DZ + 'Header.dc.html', h); console.log('patched Header', nShort);

// Course
const chLines = D.PARTS.map((p) => `        { title: ${J(p.title)}, chapters: [` + p.chapters.map(([n, t]) => `ch(${J(n)}, ${J(t)})`).join(', ') + '] }').join(',\n');
const bank = [D.CH[1].qs[1], D.CH[3].qs[0]].map((q) => '        ' + J(q)).join(',\n');
patch(DZ + 'Course.dc.html', [
  [NAMES_OLD, NAMES_NEW],
  ["      'Critical Care': [\n        { title: \"Monitoring and breathing\"", "      'Fundamentals': [\n" + chLines + "\n      ],\n      'Critical Care': [\n        { title: \"Monitoring and breathing\""],
  ["      'Critical Care': [\n        [\"Which ECMO type", "      'Fundamentals': [\n" + bank + "\n      ],\n      'Critical Care': [\n        [\"Which ECMO type"],
  ["course === 'Critical Care' ? 'CCChapter.dc.html' : 'Chapter.dc.html'", "course === 'Critical Care' ? 'CCChapter.dc.html' : course === 'Fundamentals' ? 'FundChapter.dc.html' : 'Chapter.dc.html'"]
]);
patch(DZ + 'Main.dc.html', [
  ['A&amp;P, Pathophysiology, Pharmacology, Med-Surg, OB, Peds, and Critical Care.', 'Fundamentals, A&amp;P, Pathophysiology, Pharmacology, Med-Surg, OB, Peds, and Critical Care.'],
  ["dCourse === 'Critical Care' ? 'CCChapter.dc.html' :", "dCourse === 'Critical Care' ? 'CCChapter.dc.html' : dCourse === 'Fundamentals' ? 'FundChapter.dc.html' :"]
]);

// StudyTools CH entries
const entries = Object.keys(D.CH).map((n) => {
  const c = D.CH[n];
  const pick = (kind) => [].concat(...c.secs.map((s, k) => (s.notes || []).filter(([t]) => t === kind).map(([, x]) => [plainTxt(x), k])));
  return { num: D.PREFIX + n, title: D.PARTS.flatMap((p) => p.chapters).find(([x]) => x === 'Chapter ' + n)[1],
    secs: c.secs.map((s) => s.name).concat('★ Top 5 review'), cards: c.cards, hooks: pick('hook'), traps: pick('trap'), ties: pick('tie'),
    qs: c.qs, course: D.COURSE, top: c.top };
});
const stOld = fs.readFileSync(DZ + 'StudyTools.dc.html', 'utf8');
const L = stOld.split('\n');
const ci = L.findIndex((l) => l.startsWith('    const CH = ['));
if (!L[ci].endsWith('}];')) throw new Error('CH end');
L[ci] = L[ci].slice(0, -2) + ', ' + entries.map((e) => J(e)).join(', ') + '];';
let st = L.join('\n');
const stPairs = [
  ["String(num).startsWith('CC Ch. ') ? 'CCChapter.dc.html' :", "String(num).startsWith('CC Ch. ') ? 'CCChapter.dc.html' : String(num).startsWith('FUN Ch. ') ? 'FundChapter.dc.html' :"],
  ["num.startsWith('CC Ch. ') ? 'Chapter ' + num.slice(7) :", "num.startsWith('CC Ch. ') ? 'Chapter ' + num.slice(7) : num.startsWith('FUN Ch. ') ? 'Chapter ' + num.slice(8) :"],
  ["['All of Pharm', 'Pharmacology'], ", "['All of Pharm', 'Pharmacology'], ['All of Fundamentals', 'Fundamentals'], "]
];
for (const [a, b] of stPairs) { const n = st.split(a).length - 1; if (n !== 1) throw new Error('StudyTools ' + n + ' ' + a); st = st.replace(a, () => b); }
fs.writeFileSync(DZ + 'StudyTools.dc.html', st); console.log('patched StudyTools +', entries.length);
