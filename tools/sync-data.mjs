#!/usr/bin/env node
// site/people.js is the one place to edit people. This checks it, then rewrites
// data/tree.json, data/ancestors.csv and records.json from it.
// Usage: node tools/sync-data.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(root, ...p);
const PEOPLE = new Function(fs.readFileSync(at('site/people.js'), 'utf8') + ';return PEOPLE')();
const ids = Object.keys(PEOPLE).map(Number).sort((a, b) => a - b);
const LIVING = new Set([1, 2, 3, 4, 5]);

const problems = [];
for (const n of ids) {
  const p = PEOPLE[n];
  if (n > 1 && !PEOPLE[n >> 1]) problems.push(`${n}: child is missing`);
  for (const [file] of p.photos ?? []) if (!fs.existsSync(at('site/records', file + '.jpg'))) problems.push(`${n}: no picture ${file}`);
  if (!LIVING.has(n) && !(p.story?.length && p.events?.length)) problems.push(`${n}: no story or events`);
  const years = (p.events ?? []).map(([y]) => parseInt(y) + (/s$/.test(y) ? 9 : 0));
  if (years.some((y, i) => i && y < years[i - 1])) problems.push(`${n}: events out of order`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

const depth = n => 31 - Math.clz32(n);
const name = n => PEOPLE[n].full ?? `${PEOPLE[n].given} ${PEOPLE[n].last}`;
function relation(n) {
  const g = depth(n), word = n % 2 ? 'mother' : 'father';
  if (!g) return 'Subject';
  if (g === 1) return word[0].toUpperCase() + word.slice(1);
  return ((n >> (g - 1)) & 1 ? 'Maternal ' : 'Paternal ') + (g > 3 ? `${g - 2}x ` : '') + (g > 2 ? 'great-' : '') + 'grand' + word;
}
const now = new Date().toISOString();
const ancestors = ids.map(n => {
  const p = PEOPLE[n];
  return {
    id: `A-${n}`, ahnentafel: n, generation: depth(n) + 1, relation: relation(n), title: name(n),
    status: LIVING.has(n) ? 'living' : p.open ? 'open' : p.conf === 'low' ? 'low_confidence' : 'partial',
    confidence: p.conf ?? 'high', childId: n > 1 ? `A-${n >> 1}` : null,
    parentIds: [2 * n, 2 * n + 1].filter(k => PEOPLE[k]).map(k => `A-${k}`),
    summary: [p.years, ...(p.story ?? []), p.src?.length ? 'Sources: ' + p.src.map(s => s[1]).join(' ') : ''].filter(Boolean).join(' '),
    warmingEvidenceNeeded: p.next ?? '',
  };
});

// Keep the old timestamps where nothing else changed, so a rebuild with no edits
// leaves the files byte for byte the same and the check in CI can compare them.
const old = JSON.parse(fs.readFileSync(at('data/tree.json'), 'utf8'));
const was = new Map((old.ancestors ?? []).map(a => [a.id, a]));
let changed = ancestors.length !== (old.ancestors ?? []).length;
for (const a of ancestors) {
  const b = was.get(a.id);
  const same = b && JSON.stringify({ ...b, updatedAt: 0 }) === JSON.stringify({ ...a, updatedAt: 0 });
  a.updatedAt = same ? b.updatedAt : now;
  if (!same) changed = true;
}
const count = f => ancestors.reduce((m, a) => ({ ...m, [f(a)]: (m[f(a)] ?? 0) + 1 }), {});
const leaves = ancestors.filter(a => !a.parentIds.length);
const stats = {
  generatedAt: changed ? now : old.stats?.generatedAt ?? now, totalNodes: ancestors.length, maxGeneration: Math.max(...ancestors.map(a => a.generation)),
  byStatus: count(a => a.status), byConfidence: count(a => a.confidence), byGeneration: count(a => a.generation),
  terminalLeafCount: leaves.length, nonColdLeaves: leaves.filter(a => ['open', 'partial'].includes(a.status)).map(a => `${a.id} (${a.status})`), brokenDeps: [],
};
fs.writeFileSync(at('data/tree.json'), JSON.stringify({ stats, ancestors }, null, 2) + '\n');

const cell = v => { v = String(v ?? ''); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
const rows = [['ID', 'Ahnentafel', 'Generation', 'Relation', 'Name / Title', 'Status', 'Confidence', 'Child ID', 'Parent IDs', 'Summary', 'Warming Evidence Needed'],
  ...ancestors.map(a => [a.id, a.ahnentafel, a.generation, a.relation, a.title, a.status, a.confidence, a.childId, a.parentIds.join(', '), a.summary, a.warmingEvidenceNeeded])];
fs.writeFileSync(at('data/ancestors.csv'), rows.map(r => r.map(cell).join(',')).join('\n') + '\n');

const records = Object.fromEntries(ids.filter(n => PEOPLE[n].photos).map(n => [`A-${n}`, PEOPLE[n].photos.map(([f, caption]) => ({ src: `records/${f}.jpg`, caption }))]));
fs.writeFileSync(at('records.json'), JSON.stringify(records, null, 1) + '\n');
console.log(`${ids.length} records checked and saved. Confidence:`, stats.byConfidence);
