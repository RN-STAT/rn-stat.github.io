// Re-syncs Fundamentals entries in StudyTools CH from fund-data.js (idempotent)
const fs = require('fs');
const F = '/tmp/claude-0/s/414127098523/scratchpad/src4/STAT-RN-site/design/StudyTools.dc.html';
const D = require('./fund-data.js');
const plainTxt = (s) => String(s).replace(/\*\*/g, '');
const L = fs.readFileSync(F, 'utf8').split('\n');
const ci = L.findIndex((l) => l.startsWith('    const CH = ['));
const m = ", {\"num\":\"FUN Ch. 1\"";
const cut = L[ci].indexOf(m); if (cut < 0) throw new Error("no FUN tail");
const keep = [];
const titles = Object.fromEntries(D.PARTS.flatMap((p) => p.chapters));
const add = Object.keys(D.CH).map((n) => { const c = D.CH[n];
  const pick = (k) => [].concat(...c.secs.map((s, i) => (s.notes || []).filter(([t]) => t === k).map(([, x]) => [plainTxt(x), i])));
  return { num: D.PREFIX + n, title: titles["Chapter " + n], secs: c.secs.map((s) => s.name).concat("★ Top 5 review"), cards: c.cards, hooks: pick("hook"), traps: pick("trap"), ties: pick("tie"), qs: c.qs, course: D.COURSE, top: c.top }; });
const mh = L[ci].indexOf(", {\"num\":\"MH Ch. 1\"");
const tail = mh > 0 ? L[ci].slice(mh) : "];";
L[ci] = L[ci].slice(0, cut) + ", " + add.map((e) => JSON.stringify(e)).join(", ") + tail;
fs.writeFileSync(F, L.join('\n'));
console.log('kept', keep.length, 'fund', add.length);
