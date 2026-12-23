// The chart and the data export use the same relationships. Classic scripts
// keep the site usable from disk, and Node loads the same files for the export.
function buildFamily({ ancestors, relatives }) {
  const ancestorIds = Object.keys(ancestors).map(Number);
  const relativeIds = Object.keys(relatives);
  const spouseAncestorIds = relativeIds.filter(id => relatives[id].branch);
  const people = {};
  const depth = n => Math.floor(Math.log2(n));

  function lineage(n) {
    if (n === 1) return 'You';
    const g = depth(n);
    const word = n % 2 ? 'mother' : 'father';
    if (g > 3) {
      const side = (n >> (g - 1)) === 3 ? 'mother' : 'father';
      return `${g - 2}× great-grand${word}, ${side}’s side`;
    }
    const steps = [word];
    for (let k = n >> 1; k > 1; k >>= 1) steps.unshift(k % 2 ? 'mother’s' : 'father’s');
    const role = steps.join(' ');
    return role[0].toUpperCase() + role.slice(1);
  }

  const keys = new Set();
  function add(id, data, key, line, role) {
    if (!line || !role || !data.given || !data.last) throw Error(`Incomplete person: ${id}`);
    if (keys.has(key) || !/^[a-z][a-z0-9-]*$/.test(key)) throw Error(`Invalid or duplicate key: ${key}`);
    keys.add(key);
    const name = data.full ?? `${data.given} ${data.last}`;
    people[id] = { ...data, key, line, name, role };
  }

  for (const n of ancestorIds) {
    if (!Number.isSafeInteger(n) || n < 1 || (n > 1 && !people[n >> 1])) {
      throw Error(`Missing child or invalid ancestor number: ${n}`);
    }
    const p = ancestors[n];
    add(n, p, p.key ?? 'p' + n, p.line ?? people[n >> 1]?.line, lineage(n));
  }

  // Only the numbered pair share a child by default. A later marriage
  // never adds a parent to that child.
  const parents = {}, partners = {}, children = {};
  for (const n of ancestorIds) {
    parents[n] = [2 * n, 2 * n + 1].filter(k => people[k]);
    partners[n] = n > 1 && people[n ^ 1] ? [n ^ 1] : [];
    children[n] = n > 1 ? [n >> 1] : [];
  }
  for (const id of relativeIds) {
    parents[id] = relatives[id].parents ?? [];
    partners[id] = [];
    children[id] = [];
  }
  for (const id of relativeIds) {
    const p = relatives[id];
    if (p.branch) {
      if (p.partner != null || relatives[p.branch]?.partner == null) throw Error(`Invalid branch: ${id}`);
      if (!['Father', 'Mother'].includes(p.role)) throw Error(`Invalid parent role: ${id}`);
    } else if (p.partner != null) {
      if (!ancestorIds.includes(p.partner)) throw Error(`Unknown partner: ${id}`);
      partners[p.partner].push(id);
      partners[id] = [p.partner];
    } else {
      if (!parents[id].length || new Set(parents[id]).size !== parents[id].length ||
          !parents[id].every(n => parents[1].includes(n))) throw Error(`Invalid sibling parents: ${id}`);
      for (const n of parents[id]) children[n].push(id);
    }
  }

  // Each spouse starts a separate tree, and everyone in it has one child there.
  function linkBranch(child, spouse) {
    const roles = new Set();
    for (const id of parents[child]) {
      if (relatives[id]?.branch !== spouse || children[id].length) throw Error(`Invalid parent of ${child}: ${id}`);
      if (roles.has(relatives[id].role)) throw Error(`Two parents with one role: ${child}`);
      roles.add(relatives[id].role);
      children[id].push(child);
      linkBranch(id, spouse);
    }
  }
  for (const id of relativeIds) if (relatives[id].partner != null) linkBranch(id, id);
  for (const id of spouseAncestorIds) if (!children[id].length) throw Error(`Not linked to a child: ${id}`);

  function relativeRole(id) {
    const p = relatives[id];
    if (p.partner) return `${p.role} of ${people[p.partner].name}`;
    if (!p.branch) return p.role;
    const child = relatives[children[id][0]];
    return `${p.role} of ${child.given} ${child.last}`;
  }
  for (const id of relativeIds) {
    const p = relatives[id];
    add(id, p, id, p.partner || p.branch ? 'spouse' : people[1].line, relativeRole(id));
    if (p.partner) people[id].partnerRole = p.role;
  }

  const siblingsOf = id => [...new Set(parents[id].flatMap(n => children[n]))].filter(k => k !== id);
  const closer = id => typeof id === 'number' ? id >> 1 : relatives[id].partner ?? children[id][0] ?? 1;
  function pathTo(id) {
    const path = [];
    for (let step = id; step; step = closer(step)) path.unshift(step);
    return path;
  }
  const anchorOf = id => pathTo(id).findLast(step => typeof step === 'number');
  function generationOf(id) {
    if (typeof id === 'number') return depth(id);
    return relatives[id].branch ? generationOf(children[id][0]) + 1 : 0;
  }
  return {
    people, ancestorIds, relativeIds, spouseAncestorIds, depth, generationOf, anchorOf, pathTo, siblingsOf,
    parentsOf: id => parents[id],
    partnersOf: id => partners[id],
    childrenOf: id => children[id],
  };
}

const family = buildFamily(typeof module === 'undefined'
  ? { ancestors: PEOPLE, relatives: RELATIVES }
  : require('./people.js'));

if (typeof module !== 'undefined') module.exports = { ...family, buildFamily };
