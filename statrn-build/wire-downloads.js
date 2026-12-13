// Adds Fundamentals and Mental Health to the Downloads page (one-time)
const fs = require('fs');
const F = '/tmp/claude-0/s/414127098523/scratchpad/src4/STAT-RN-site/design/Downloads.dc.html';
let s = fs.readFileSync(F, 'utf8');
if (s.includes('FILES10')) throw new Error('already');
const add = [['./fund-data.js', 'FILES10', 'WS10', 'FundChapter.dc.html', 'Fundamentals'], ['./mh-data.js', 'FILES11', 'WS11', 'MHChapter.dc.html', 'Mental Health']];
const J = JSON.stringify;
const one = (a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(n + ' ' + a.slice(0, 60)); s = s.replace(a, () => b); };
let consts = '';
for (const [mod, FV, WV, design, name] of add) {
  const D = require(mod); const FI = require('./' + D.SLUG + '-files.json');
  const files = {}, ws = {};
  for (const n of Object.keys(FI)) { files['Chapter ' + n] = [FI[n].pdf, FI[n].pptx]; ws['Chapter ' + n] = FI[n].ws; }
  consts += `    const ${FV} = ${J(files)};\n    const ${WV} = ${J(ws)};\n`;
  one("co.course === 'Critical Care' ? FILES9[x.num]", `co.course === '${name}' ? ${FV}[x.num] : co.course === 'Critical Care' ? FILES9[x.num]`);
  one("co.course === 'Critical Care' ? WS9[x.num]", `co.course === '${name}' ? ${WV}[x.num] : co.course === 'Critical Care' ? WS9[x.num]`);
  one("co.course === 'Critical Care' ? 'Critical Care ' + x.num", `co.course === '${name}' ? '${name} ' + x.num : co.course === 'Critical Care' ? 'Critical Care ' + x.num`);
  one("co.course === 'Critical Care' ? 'CCChapter.dc.html'", `co.course === '${name}' ? '${design}' : co.course === 'Critical Care' ? 'CCChapter.dc.html'`);
}
one('    const DATA = [', consts + '    const DATA = [');
const i = s.indexOf('    const DATA = ') + 17; const j = s.indexOf(';\n', i);
const data = JSON.parse(s.slice(i, j));
const entry = (mod) => { const D = require(mod); return { course: D.COURSE, parts: D.PARTS.map((p) => ({ title: p.title, chapters: p.chapters.map(([num, title]) => ({ num, title })) })) }; };
const k = data.findIndex((c) => c.course === 'Pharmacology');
data.splice(k + 1, 0, entry('./fund-data.js'));
data.push(entry('./mh-data.js'));
s = s.slice(0, i) + J(data) + s.slice(j);
fs.writeFileSync(F, s);
console.log(data.map((c) => c.course).join(' | '));
