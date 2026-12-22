// The chart and the data export use the same relationships. Classic scripts
// keep the site usable from disk, and Node loads the same files for the export.
const family = (() => {
  const { ancestors, relatives } = typeof module === 'undefined'
    ? { ancestors: PEOPLE, relatives: RELATIVES }
    : require('./people.js');

  const ancestorIds = Object.keys(ancestors).map(Number);
  const relativeIds = Object.keys(relatives);
  const people = {};
  const depth = n => Math.floor(Math.log2(n));
  const anchorOf = id => typeof id === 'number' ? id : relatives[id].partner ?? 1;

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
    const p = relatives[id];
    if ((p.partner != null) === (p.parents != null)) throw Error(`Invalid relationship: ${id}`);
    if (p.partner != null) {
      if (!ancestorIds.includes(p.partner)) throw Error(`Unknown partner: ${id}`);
      partners[p.partner].push(id);
      partners[id] = [p.partner];
      parents[id] = [];
    } else {
      if (!Array.isArray(p.parents) || !p.parents.length || new Set(p.parents).size !== p.parents.length ||
          !p.parents.every(n => parents[1].includes(n))) throw Error(`Invalid sibling parents: ${id}`);
      parents[id] = p.parents;
      partners[id] = [];
      for (const n of p.parents) children[n].push(id);
    }
    children[id] = [];
    const anchor = people[anchorOf(id)];
    const role = p.partner ? `${p.role} of ${anchor.name}` : p.role;
    add(id, p, id, anchor.line, role);
    if (p.partner) people[id].partnerRole = p.role;
  }

  const siblingsOf = id => [...new Set(parents[id].flatMap(n => children[n]))].filter(k => k !== id);
  return {
    people, ancestorIds, relativeIds, depth, anchorOf, siblingsOf,
    parentsOf: id => parents[id],
    partnersOf: id => partners[id],
    childrenOf: id => children[id],
  };
})();

if (typeof module !== 'undefined') module.exports = family;
