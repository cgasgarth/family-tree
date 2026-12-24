import test from 'node:test';
import assert from 'node:assert/strict';
import family from '../site/family.js';

const { people, ancestorIds, relativeIds, parentsOf, childrenOf, siblingsOf, partnersOf, anchorOf, buildFamily } = family;

test('Connor and Trevor share two parents and appear once in each family', () => {
  assert.deepEqual(parentsOf('trevor'), [2, 3]);
  assert.deepEqual(siblingsOf('trevor'), [1]);
  assert.deepEqual(siblingsOf(1), ['trevor']);
  for (const parent of parentsOf(1)) assert.deepEqual(childrenOf(parent), [1, 'trevor']);
});

test('Jane’s three marriages leave William’s parents unchanged', () => {
  assert.deepEqual(partnersOf(33), [32, 'thomas-belcher', 'peter-gasgarth']);
  assert.deepEqual(parentsOf(16), [32, 33]);
  assert.deepEqual(parentsOf('thomas-belcher'), ['charles-belcher']);
  assert.deepEqual(childrenOf('charles-belcher'), ['thomas-belcher']);
  assert.equal(anchorOf('charles-belcher'), 33);
  assert.deepEqual(childrenOf('thomas-belcher'), []);
  assert.deepEqual(childrenOf('peter-gasgarth'), []);
  assert.deepEqual(anchorOf('peter-gasgarth'), 33);
});

test('Richard’s parents stay Vladimir and Mary after both later relationships', () => {
  assert.deepEqual(partnersOf(12), [13, 'sophie-basalyga']);
  assert.deepEqual(partnersOf(13), [12, 'vincent-giglio']);
  assert.deepEqual(parentsOf(6), [12, 13]);
  assert.deepEqual(childrenOf('sophie-basalyga'), []);
  assert.deepEqual(childrenOf('vincent-giglio'), []);
});

test('Kay and Clement have independent branches without changing Don’s ancestry', () => {
  assert.deepEqual(family.pathTo('august-kachelriess'), [1, 2, 4, 'kathleen-cronin', 'vivian-cronin', 'august-kachelriess']);
  assert.deepEqual(parentsOf('clement-douglas'), ['albert-douglas', 'anna-rourke']);
  assert.deepEqual(parentsOf(4), [8, 9]);
  assert.deepEqual(parentsOf(8), [16, 17]);
});

test('family links work in both directions and only ancestors have numbers', () => {
  for (const id of [...ancestorIds, ...relativeIds]) {
    assert.ok(ancestorIds.includes(anchorOf(id)));
    for (const parent of parentsOf(id)) {
      const spouse = people[id].branch ?? (people[id].partner && id);
      if (spouse) assert.equal(people[parent].branch, spouse);
      else assert.ok(ancestorIds.includes(parent));
      assert.ok(childrenOf(parent).includes(id));
    }
    for (const child of childrenOf(id)) assert.ok(parentsOf(child).includes(id));
    for (const partner of partnersOf(id)) assert.ok(partnersOf(partner).includes(id));
  }
});

const person = (given, extra) => ({ given, last: 'Example', ...extra });
const example = changes => ({
  ancestors: { 1: person('Child', { line: 'gasgarth' }), 2: person('Dad'), 3: person('Mom') },
  relatives: {
    wife: person('Wife', { full: 'Wife Married Name', role: 'Later wife', partner: 2, parents: ['wife-father', 'wife-mother'] }),
    'wife-father': person('Fred', { role: 'Father', branch: 'wife' }),
    'wife-mother': person('Mary', { role: 'Mother', branch: 'wife', parents: ['wife-grandmother'] }),
    'wife-grandmother': person('Gran', { role: 'Mother', branch: 'wife' }),
    husband: person('Husband', { role: 'Later husband', partner: 3 }),
    ...changes,
  },
});

test('a spouse’s parents and grandparents form their own branch', () => {
  const tree = buildFamily(example());
  assert.deepEqual(tree.parentsOf(1), [2, 3]);
  assert.deepEqual(tree.childrenOf('wife'), []);
  assert.deepEqual(tree.childrenOf('wife-grandmother'), ['wife-mother']);
  assert.deepEqual(tree.pathTo('wife-grandmother'), [1, 2, 'wife', 'wife-mother', 'wife-grandmother']);
  assert.equal(tree.anchorOf('wife-grandmother'), 2);
  assert.equal(tree.generationOf('wife-grandmother'), 2);
  assert.equal(tree.people['wife-father'].role, 'Father of Wife Example');
  assert.equal(tree.people['wife-grandmother'].role, 'Mother of Mary Example');
  assert.deepEqual(tree.spouseAncestorIds, ['wife-father', 'wife-mother', 'wife-grandmother']);
});

test('a spouse without known parents still links to their partner', () => {
  const tree = buildFamily(example());
  assert.deepEqual(tree.parentsOf('husband'), []);
  assert.deepEqual(tree.partnersOf('husband'), [3]);
  assert.deepEqual(tree.partnersOf(3), [2, 'husband']);
});

test('a spouse’s branch rejects parents from outside it', () => {
  const husband = parents => ({ husband: person('Husband', { role: 'Later husband', partner: 3, parents }) });
  assert.throws(() => buildFamily(example(husband([2]))), /Invalid parent of husband/);
  assert.throws(() => buildFamily(example(husband(['wife-father']))), /Invalid parent of husband/);
  assert.throws(() => buildFamily(example({ stray: person('Stray', { role: 'Father', branch: 'wife' }) })), /Not linked to a child/);
  assert.throws(() => buildFamily(example({ 'wife-grandmother': person('Gran', { role: 'Mother', branch: 'wife', parents: ['wife-mother'] }) })), /Invalid parent of wife-grandmother/);
});
