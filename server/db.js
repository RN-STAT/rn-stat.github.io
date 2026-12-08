// SQLite storage using Node's built-in node:sqlite (Node 22.13+).
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { drugs as seedDrugs, carePlans as seedPlans } from './seed.js';

// Field rules for each content type: 'text' or 'list' (array of strings).
export const TYPES = {
  drugs: {
    table: 'drugs',
    fields: { name: 'text', brand: 'text', drug_class: 'text', action: 'text', uses: 'list', side_effects: 'list', serious: 'list', nursing: 'list', teaching: 'list', antidote: 'text', black_box: 'text' },
    required: ['name', 'drug_class'],
    sort: d => d.name.toLowerCase(),
  },
  'care-plans': {
    table: 'care_plans',
    fields: { title: 'text', category: 'text', summary: 'text', related_to: 'list', aeb: 'list', goals: 'list', interventions: 'pairs', evaluation: 'text' },
    required: ['title'],
    sort: c => c.title.toLowerCase(),
  },
};

const dataDir = process.env.DATA_DIR || path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'data');
mkdirSync(dataDir, { recursive: true });
export const db = new DatabaseSync(path.join(dataDir, 'rnstat.db'));
for (const t of Object.values(TYPES)) {
  db.exec(`CREATE TABLE IF NOT EXISTS ${t.table} (slug TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at TEXT NOT NULL)`);
}

export const slugify = s => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);

// Clean an incoming item: keep only known fields, coerce types, trim lengths.
export function clean(type, input) {
  const t = TYPES[type], out = {};
  const str = v => String(v ?? '').trim().slice(0, 4000);
  for (const [k, kind] of Object.entries(t.fields)) {
    const v = input[k];
    if (kind === 'text') out[k] = str(v);
    else if (kind === 'list') out[k] = (Array.isArray(v) ? v : String(v ?? '').split('\n')).map(str).filter(Boolean).slice(0, 50);
    else if (kind === 'pairs') out[k] = (Array.isArray(v) ? v : []).map(x => ({ i: str(x?.i), r: str(x?.r) })).filter(x => x.i).slice(0, 30);
  }
  for (const r of t.required) if (!out[r]) throw Object.assign(new Error(`Missing required field: ${r}`), { status: 400 });
  out.slug = slugify(input.slug || out[t.required[0]]);
  if (!out.slug) throw Object.assign(new Error('Invalid slug'), { status: 400 });
  return out;
}

export function all(type) {
  const t = TYPES[type];
  return db.prepare(`SELECT data FROM ${t.table}`).all().map(r => JSON.parse(r.data)).sort((a, b) => t.sort(a).localeCompare(t.sort(b)));
}
export function one(type, slug) {
  const r = db.prepare(`SELECT data FROM ${TYPES[type].table} WHERE slug = ?`).get(slug);
  return r ? JSON.parse(r.data) : null;
}
export function save(type, item) {
  db.prepare(`INSERT INTO ${TYPES[type].table} (slug, data, updated_at) VALUES (?, ?, ?)
    ON CONFLICT(slug) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`)
    .run(item.slug, JSON.stringify(item), new Date().toISOString());
  return item;
}
export function remove(type, slug) {
  return db.prepare(`DELETE FROM ${TYPES[type].table} WHERE slug = ?`).run(slug).changes > 0;
}

// Load starter content into empty tables.
for (const [type, seed] of [['drugs', seedDrugs], ['care-plans', seedPlans]]) {
  const n = db.prepare(`SELECT COUNT(*) AS n FROM ${TYPES[type].table}`).get().n;
  if (n === 0) for (const item of seed) save(type, clean(type, item));
}
