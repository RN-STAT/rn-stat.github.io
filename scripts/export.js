// Writes static copies of the database pages and API for GitHub Pages:
//   drugs/, care-plans/, and api/*.json
// Run after editing content: npm run export, then commit and push.
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { all } from '../server/db.js';
import { drugsIndex, drugPage, plansIndex, planPage } from '../server/render.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const write = (rel, content) => { const f = path.join(ROOT, rel); mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, content); };

for (const [type, index, detail] of [['drugs', drugsIndex, drugPage], ['care-plans', plansIndex, planPage]]) {
  const items = all(type);
  rmSync(path.join(ROOT, type), { recursive: true, force: true });
  rmSync(path.join(ROOT, 'api', type), { recursive: true, force: true });
  write(`${type}/index.html`, index(items));
  write(`api/${type}.json`, JSON.stringify(items));
  for (const it of items) {
    write(`${type}/${it.slug}/index.html`, detail(it));
    write(`api/${type}/${it.slug}.json`, JSON.stringify(it));
  }
  console.log(`Exported ${items.length} ${type}`);
}
