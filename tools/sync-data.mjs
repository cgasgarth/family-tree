#!/usr/bin/env node
// site/people.js is the one place to edit people. This checks it, then rewrites
// data/tree.json, data/ancestors.csv and records.json from it.
// Usage: node tools/sync-data.mjs
import fs from 'node:fs';
import path from 'node:path';
import family from '../site/family.js';

const at = (...p) => path.join(import.meta.dirname, '..', ...p);
const { people, ancestorIds, relativeIds, spouseAncestorIds, depth, parentsOf, partnersOf } = family;
const ids = [...ancestorIds, ...relativeIds];
const recordId = id => typeof id === 'number' ? `A-${id}` : `R-${id}`;

const problems = [];
for (const id of ids) {
  const p = people[id];
  const leadPhotos = (p.leads ?? []).flatMap(lead => lead.photos ?? []);
  const images = new Set([...(p.photos ?? []), ...leadPhotos].map(([file]) => file));
  if (p.face) images.add(p.face);
  for (const file of images) {
    if (!fs.existsSync(at('site/records', file + '.jpg'))) problems.push(`${id}: no picture ${file}`);
  }
  if (!p.living && !p.story?.length) problems.push(`${id}: missing story`);
  if (!p.living && typeof id === 'number' && !p.events?.length) problems.push(`${id}: missing events`);
  if (p.partner && !p.src?.length) problems.push(`${id}: missing source for marriage`);
  if (p.branch && !p.src?.length) problems.push(`${id}: missing source for parent link`);
  const years = (p.events ?? []).map(([y]) => parseInt(y) + (/s$/.test(y) ? 9 : 0));
  if (years.some((y, i) => i && y < years[i - 1])) problems.push(`${id}: events out of order`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

function relation(n) {
  const g = depth(n), word = n % 2 ? 'mother' : 'father';
  if (!g) return 'Subject';
  if (g === 1) return word[0].toUpperCase() + word.slice(1);
  return ((n >> (g - 1)) & 1 ? 'Maternal ' : 'Paternal ') + (g > 3 ? `${g - 2}x ` : '') + (g > 2 ? 'great-' : '') + 'grand' + word;
}
const now = new Date().toISOString();
const ancestors = ancestorIds.map(n => {
  const p = people[n];
  return {
    id: recordId(n), ahnentafel: n, generation: depth(n) + 1, relation: relation(n), title: p.name,
    status: p.living ? 'living' : p.open ? 'open' : p.conf === 'low' ? 'low_confidence' : 'partial',
    confidence: p.conf ?? 'high', childId: n > 1 ? `A-${n >> 1}` : null,
    parentIds: parentsOf(n).map(recordId),
    summary: [p.years, ...(p.story ?? []), p.familyConfirmation, p.src?.length ? 'Sources: ' + p.src.map(s => s[1]).join(' ') : ''].filter(Boolean).join(' '),
    warmingEvidenceNeeded: p.next ?? '',
  };
});

const relatives = relativeIds.map(id => {
  const p = people[id];
  return {
    id: recordId(id), title: p.name, relation: p.role,
    parentIds: parentsOf(id).map(recordId), partnerIds: partnersOf(id).map(recordId),
    ...(p.branch && { spouseBranchId: recordId(p.branch) }),
    confidence: p.conf, years: p.years, summary: (p.story ?? []).join(' '),
    sources: (p.src ?? []).map(([, url]) => url),
  };
});

// Keep the old timestamps where nothing else changed, so a rebuild with no edits
// leaves the files byte for byte the same and the check in CI can compare them.
const treeFile = at('data/tree.json');
const old = fs.existsSync(treeFile) ? JSON.parse(fs.readFileSync(treeFile, 'utf8')) : { ancestors: [] };
const was = new Map(old.ancestors.map(a => [a.id, a]));
let changed = ancestors.length !== old.ancestors.length || JSON.stringify(old.relatives) !== JSON.stringify(relatives);
for (const a of ancestors) {
  const b = was.get(a.id);
  const same = b && JSON.stringify({ ...b, updatedAt: 0 }) === JSON.stringify({ ...a, updatedAt: 0 });
  a.updatedAt = same ? b.updatedAt : now;
  if (!same) changed = true;
}
function countBy(field) {
  const counts = {};
  for (const person of ancestors) {
    const key = person[field];
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}
const leaves = ancestors.filter(a => !a.parentIds.length);
const stats = {
  generatedAt: changed ? now : old.stats?.generatedAt ?? now,
  totalNodes: ancestors.length,
  relativeCount: relatives.length - spouseAncestorIds.length,
  spouseAncestorCount: spouseAncestorIds.length,
  maxGeneration: Math.max(...ancestors.map(a => a.generation)),
  byStatus: countBy('status'),
  byConfidence: countBy('confidence'),
  byGeneration: countBy('generation'),
  terminalLeafCount: leaves.length,
  nonColdLeaves: leaves.filter(a => ['open', 'partial'].includes(a.status)).map(a => `${a.id} (${a.status})`),
  brokenDeps: [],
};
fs.writeFileSync(treeFile, JSON.stringify({ stats, ancestors, relatives }, null, 2) + '\n');

const cell = v => { v = String(v ?? ''); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
const rows = [['ID', 'Ahnentafel', 'Generation', 'Relation', 'Name / Title', 'Status', 'Confidence', 'Child ID', 'Parent IDs', 'Summary', 'Warming Evidence Needed'],
  ...ancestors.map(a => [a.id, a.ahnentafel, a.generation, a.relation, a.title, a.status, a.confidence, a.childId, a.parentIds.join(', '), a.summary, a.warmingEvidenceNeeded])];
fs.writeFileSync(at('data/ancestors.csv'), rows.map(r => r.map(cell).join(',')).join('\n') + '\n');

const records = Object.fromEntries(ids.filter(n => people[n].photos).map(n => [recordId(n), people[n].photos.map(([f, caption]) => ({ src: `records/${f}.jpg`, caption }))]));
fs.writeFileSync(at('records.json'), JSON.stringify(records, null, 1) + '\n');
console.log(`${ids.length} records checked and saved. Ancestor confidence:`, stats.byConfidence);
