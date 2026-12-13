// Builds a notebook chapter design from CCChapter.dc.html + a course data module.
// usage: node gen-course.js <designDir> <data-module> <DesignName> <nbKeyPrefix>
const fs = require('fs');
const path = require('path');
const dir = process.argv[2];
const D = require(path.resolve(process.argv[3]));
const DESIGN = process.argv[4];
const NBK = process.argv[5];
const FILES = JSON.parse(fs.readFileSync(path.join(__dirname, D.SLUG + '-files.json'), 'utf8'));
const src = fs.readFileSync(path.join(dir, 'CCChapter.dc.html'), 'utf8');
const lines = src.split('\n');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const HL = '<strong style="font-weight: 400; background: linear-gradient(transparent 45%, #FFE58A 45%)">';
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, (_, x) => HL + x + '</strong>');
const plain = (s) => String(s).replace(/\*\*/g, '');
const H2 = 'margin: 12px 0 0; font-family: \'Caveat\', cursive; font-size: 42px; line-height: 1.1; font-weight: 700; color: #0F1B2D; border-bottom: 3px solid #C8102E; align-self: flex-start; padding-right: 12px';
const NOTE = {
  tie: ['#1F7A4D', '✚', 'Clinical tie-in:'],
  hook: ['#6D28D9', '✎', 'Memory hook:'],
  trap: ['#C8102E', '⚠', 'Test trap:']
};
const TH = 'text-align: left; padding: 8px 10px; border-bottom: 2px solid #1E3A8A; font-family: \'Caveat\', cursive; font-size: 24px; color: #C8102E';
const TD = 'padding: 8px 10px; border-bottom: 1.5px dashed #9DB3D6; vertical-align: top';

// notebook wrapper lines copied from CC (opening div + tape)
const i0 = lines.findIndex((l) => l.startsWith('<sc-if value="{{nbK1}}"'));
const nbOpen = lines[i0 + 1];
const tape = lines[i0 + 2];
// end of nbK11 block: track nesting
const i11 = lines.findIndex((l) => l.startsWith('<sc-if value="{{nbK11}}"'));
let depth = 0, iEnd = -1;
for (let i = i11; i < lines.length; i++) {
  depth += (lines[i].match(/<sc-if\b/g) || []).length;
  depth -= (lines[i].match(/<\/sc-if>/g) || []).length;
  if (depth === 0) { iEnd = i; break; }
}
if (iEnd < 0) throw new Error('no end');

const titles = {};
D.PARTS.forEach((p) => p.chapters.forEach(([num, t]) => { titles[num] = t; }));

let nb = [];
for (const n of Object.keys(D.CH)) {
  const c = D.CH[n];
  nb.push(`<sc-if value="{{${NBK}${n}}}" hint-placeholder-val="{{ ${n === '1'} }}">`, nbOpen, tape,
    '<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px">',
    `<h2 style="margin: 0; font-family: 'Caveat', cursive; font-size: 50px; line-height: 1.1; font-weight: 700; color: #0F1B2D">Ch. ${n}: ${esc(titles['Chapter ' + n])}</h2>`,
    `<span style="font-family: 'Caveat', cursive; font-size: 24px; color: #5B6676">${D.COURSE}</span>`, '</div>', '',
    `<p style="margin: 0;"><em>Big picture:</em> ${md(c.big)}</p>`, '');
  c.secs.forEach((s, k) => {
    nb.push(`<sc-if value="{{sec${k}}}" hint-placeholder-val="{{ ${k === 0} }}">`, `<h2 style="${H2}">${esc(s.name)}</h2>`, '',
      '<section style="display: flex; flex-direction: column; gap: 4px">');
    if (s.table) {
      const t = s.table;
      nb.push('<div style="overflow-x: auto; margin: 6px 0">',
        `<table aria-label="${esc(t.label)}" style="width: 100%; border-collapse: collapse; font-size: 19px; line-height: 1.4; border: 2px solid #1E3A8A; border-radius: 6px; background: rgba(255,254,247,0.92)">`,
        '<thead><tr>' + t.head.map((h) => `<th scope="col" style="${TH}">${esc(h)}</th>`).join('') + '</tr></thead>', '<tbody>');
      t.rows.forEach((r) => nb.push('<tr>' + r.map((v, j) => `<td data-label="${esc(t.head[j] || t.label)}" style="${TD}">${md(v)}</td>`).join('') + '</tr>'));
      nb.push('</tbody>', '</table>', '</div>');
    }
    s.bullets.forEach((b) => nb.push(`<p style="margin: 0;">• ${md(b)}</p>`));
    (s.notes || []).forEach(([kind, txt]) => {
      const [col, ic, lab] = NOTE[kind];
      nb.push(`<p style="margin: 0; color: ${col}">${ic} <span style="font-family: 'Caveat', cursive; font-size: 26px; font-weight: 700">${lab}</span> ${md(txt)}</p>`);
    });
    nb.push('</section>', '</sc-if>', '');
  });
  const k = c.secs.length;
  nb.push(`<sc-if value="{{sec${k}}}" hint-placeholder-val="{{ false }}">`,
    '<div style="display: flex; flex-wrap: wrap; gap: 24px; margin-top: 12px">',
    '<div style="flex: 1 1 320px; padding: 22px 24px; background: #FFF2A8; transform: rotate(-1deg); box-shadow: 0 6px 14px rgba(15,27,45,0.15); font-size: 21px; line-height: 31px; color: #0F1B2D">',
    '<p style="margin: 0 0 8px; font-family: \'Caveat\', cursive; font-size: 32px; font-weight: 700; color: #C8102E">★ Top 5 to know cold</p>');
  c.top.forEach((t, j) => nb.push(`<p style="margin: 0">${j + 1}. ${esc(t)}</p>`));
  nb.push('</div>', '</div>', '</sc-if>', '</div>', '</sc-if>', '');
}

let out = lines.slice(0, i0).concat(nb, lines.slice(iEnd + 1)).join('\n');

// --- script data ---
const J = JSON.stringify;
const id = (n) => D.PREFIX + n;
const chapters = `"${D.COURSE}": [\n` + D.PARTS.map((p) => `        { title: ${J(p.title)}, chapters: [` +
  p.chapters.map(([num, t]) => `ch(${J(num)}, ${J(t)}, ${J(id(num.slice(8)))})`).join(', ') + '] }').join(',\n') + '\n      ]';
out = out.replace(/const CHAPTERS = \{\n[\s\S]*?\n    \};\n    const NOTES = \{\n[\s\S]*?\n    \};\n    const courses/, () => {
  const notes = Object.keys(D.CH).map((n) => {
    const c = D.CH[n];
    return `      "${D.COURSE}|Chapter ${n}": {\n        notebook: true,\n        pdf: '${FILES[n].pdf}',\n        sprite: '',\n        pptx: '${FILES[n].pptx}',\n        slides: [],\n        sections: [],\n        trap: '',\n        tieIn: '',\n        questions: ${J(c.qs)}\n      }`;
  }).join(',\n');
  return `const CHAPTERS = {\n      ${chapters}\n    };\n    const NOTES = {\n${notes}\n    };\n    const courses`;
});
const map = (f) => '{' + Object.keys(D.CH).map((n) => J(id(n)) + ': ' + J(f(D.CH[n], n))).join(', ') + '}';
const rep = (re, s) => { if (!re.test(out)) throw new Error('miss ' + re); out = out.replace(re, () => s); };
rep(/const course = "Critical Care";/, `const course = ${J(D.COURSE)};`);
rep(/const FNAME = 'Critical Care ' \+ cur\.num;/, `const FNAME = ${J(D.COURSE + ' ')} + cur.num;`);
rep(/const WS = \{.*\};/, 'const WS = ' + map((c, n) => FILES[n].ws) + ';');
rep(/const SECS = \{.*\};/, 'const SECS = ' + map((c) => c.secs.map((s) => s.name).concat('★ Top 5 review')) + ';');
rep(/const FLASH = \{.*\};/, 'const FLASH = ' + map((c) => c.cards) + ';');
rep(/const PLAIN = \{.*\};/, 'const PLAIN = ' + map((c) => c.secs.map((s) => [s.plain, s.why]).concat([['The five facts from this chapter you should know cold.', 'These show up again and again on exams.']])) + ';');
rep(/      nbK1: key === "Critical Care\|Chapter 1",\n[\s\S]*?      nbK11: key === "Critical Care\|Chapter 11",\n/,
  Object.keys(D.CH).map((n) => `      ${NBK}${n}: key === "${D.COURSE}|Chapter ${n}",\n`).join(''));
rep(/<title>STAT-RN Critical Care chapter<\/title>/, `<title>STAT-RN ${D.COURSE} chapter</title>`);
if (/Critical Care|CC Ch\./.test(out)) {
  const bad = out.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => /Critical Care|CC Ch\./.test(l));
  console.error('leftover CC refs:', bad.map(([i, l]) => i + ': ' + l.slice(0, 120)).join('\n'));
}
fs.writeFileSync(path.join(dir, DESIGN + '.dc.html'), out);
console.log('ok', out.split('\n').length, 'lines');
