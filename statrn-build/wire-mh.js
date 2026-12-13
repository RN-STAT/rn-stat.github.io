// Registers the Mental Health course (one-time; aborts if already wired)
const fs = require('fs');
const S = '/tmp/claude-0/s/414127098523/scratchpad';
const DZ = S + '/src4/STAT-RN-site/design/';
const D = require('./mh-data.js');
const J = JSON.stringify;
function patch(file, pairs, all) {
  let t = fs.readFileSync(file, 'utf8');
  if (t.includes('Mental Health')) throw new Error('already wired: ' + file);
  for (const [a, b, cnt] of pairs) {
    const n = t.split(a).length - 1;
    if (n !== (cnt || 1)) throw new Error(file + ': expected ' + (cnt || 1) + ', got ' + n + ' for ' + a.slice(0, 80));
    t = t.split(a).join(b);
  }
  fs.writeFileSync(file, t);
  console.log('patched', file.replace(S + '/', ''));
}
const plainTxt = (s) => String(s).replace(/\*\*/g, '');

patch(S + '/b4/build.js', [
  ["'Critical Care', 'Pediatrics'];", "'Critical Care', 'Pediatrics', 'Mental Health'];"],
  ["'Pediatrics': 'pediatrics', 'Fundamentals': 'fundamentals'\n", "'Pediatrics': 'pediatrics', 'Fundamentals': 'fundamentals', 'Mental Health': 'mental-health'\n"],
  ["'Fundamentals': 'FundChapter' };", "'Fundamentals': 'FundChapter', 'Mental Health': 'MHChapter' };"],
  ["'Compare', 'FundChapter', ", "'Compare', 'FundChapter', 'MHChapter', "],
  ["fundamentals: 'Fundamentals' };", "fundamentals: 'Fundamentals', 'mental-health': 'Mental Health' };"]
]);
patch(S + '/b4/partner.js', [["'Fundamentals': 'Fundamentals' };", "'Fundamentals': 'Fundamentals', 'Mental Health': 'Mental Health' };"]]);
patch(S + '/b4/static/js/dc-runtime.js', [
  ["    'Pediatrics': 'pediatrics'\n", "    'Pediatrics': 'pediatrics',\n    'Mental Health': 'mental-health'\n"],
  ["FundChapter: 'Fundamentals' };", "FundChapter: 'Fundamentals', MHChapter: 'Mental Health' };"]
]);

const NAMES_OLD = "'Critical Care', 'Pediatrics'];";
const NAMES_NEW = "'Critical Care', 'Pediatrics', 'Mental Health'];";
patch(DZ + 'Header.dc.html', [
  [NAMES_OLD, NAMES_NEW],
  ["'Fundamentals': 'Fundamentals' }", "'Fundamentals': 'Fundamentals', 'Mental Health': 'Mental Health' }", 2]
]);

const chLines = D.PARTS.map((p) => `        { title: ${J(p.title)}, chapters: [` + p.chapters.map(([n, t]) => `ch(${J(n)}, ${J(t)})`).join(', ') + '] }').join(',\n');
const bank = [D.CH[1].qs[0], D.CH[3].qs[3]].map((q) => '        ' + J(q)).join(',\n');
patch(DZ + 'Course.dc.html', [
  [NAMES_OLD, NAMES_NEW],
  ["      'Pediatrics': [\n        { title: \"Foundations of pediatric nursing\"", "      'Mental Health': [\n" + chLines + "\n      ],\n      'Pediatrics': [\n        { title: \"Foundations of pediatric nursing\""],
  ["      'Pediatrics': [\n        ['Which finding is an early sign", "      'Mental Health': [\n" + bank + "\n      ],\n      'Pediatrics': [\n        ['Which finding is an early sign"],
  ["course === 'Pediatrics' ? 'PedsChapter.dc.html' : ", "course === 'Pediatrics' ? 'PedsChapter.dc.html' : course === 'Mental Health' ? 'MHChapter.dc.html' : "]
]);
patch(DZ + 'Main.dc.html', [
  ['Peds, and Critical Care.', 'Peds, Critical Care, and Mental Health.'],
  ["/Pediatric/.test(dCourse) ? 'PedsChapter.dc.html' : 'Chapter.dc.html'", "/Pediatric/.test(dCourse) ? 'PedsChapter.dc.html' : dCourse === 'Mental Health' ? 'MHChapter.dc.html' : 'Chapter.dc.html'"]
]);

const titles = Object.fromEntries(D.PARTS.flatMap((p) => p.chapters));
const entries = Object.keys(D.CH).map((n) => {
  const c = D.CH[n];
  const pick = (kind) => [].concat(...c.secs.map((s, k) => (s.notes || []).filter(([t]) => t === kind).map(([, x]) => [plainTxt(x), k])));
  return { num: D.PREFIX + n, title: titles['Chapter ' + n], secs: c.secs.map((s) => s.name).concat('★ Top 5 review'), cards: c.cards,
    hooks: pick('hook'), traps: pick('trap'), ties: pick('tie'), qs: c.qs, course: D.COURSE, top: c.top };
});
const stOld = fs.readFileSync(DZ + 'StudyTools.dc.html', 'utf8');
if (stOld.includes('Mental Health')) throw new Error('StudyTools already wired');
const L = stOld.split('\n');
const ci = L.findIndex((l) => l.startsWith('    const CH = ['));
if (!L[ci].endsWith('}];')) throw new Error('CH end');
L[ci] = L[ci].slice(0, -2) + ', ' + entries.map((e) => J(e)).join(', ') + '];';
let st = L.join('\n');
for (const [a, b] of [
  ["String(num).startsWith('FUN Ch. ') ? 'FundChapter.dc.html' :", "String(num).startsWith('FUN Ch. ') ? 'FundChapter.dc.html' : String(num).startsWith('MH Ch. ') ? 'MHChapter.dc.html' :"],
  ["num.startsWith('FUN Ch. ') ? 'Chapter ' + num.slice(8) :", "num.startsWith('FUN Ch. ') ? 'Chapter ' + num.slice(8) : num.startsWith('MH Ch. ') ? 'Chapter ' + num.slice(7) :"],
  ["['All of Peds', 'Pediatrics']", "['All of Peds', 'Pediatrics'], ['All of Mental Health', 'Mental Health']"]
]) { const n = st.split(a).length - 1; if (n !== 1) throw new Error('StudyTools ' + n + ' ' + a); st = st.replace(a, () => b); }
fs.writeFileSync(DZ + 'StudyTools.dc.html', st); console.log('patched StudyTools +', entries.length);
