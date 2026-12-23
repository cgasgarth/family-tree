import test from 'node:test';
import assert from 'node:assert/strict';
import family from '../site/family.js';

const { ancestorIds, relativeIds, parentsOf, childrenOf, siblingsOf, partnersOf, anchorOf } = family;

test('Connor and Trevor share two parents and appear once in each family', () => {
  assert.deepEqual(parentsOf('trevor'), [2, 3]);
  assert.deepEqual(siblingsOf('trevor'), [1]);
  assert.deepEqual(siblingsOf(1), ['trevor']);
  for (const parent of parentsOf(1)) assert.deepEqual(childrenOf(parent), [1, 'trevor']);
});

test('Jane’s three marriages leave William’s parents unchanged', () => {
  assert.deepEqual(partnersOf(33), [32, 'thomas-belcher', 'peter-gasgarth']);
  assert.deepEqual(parentsOf(16), [32, 33]);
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

test('family links work in both directions and only ancestors have numbers', () => {
  for (const id of [...ancestorIds, ...relativeIds]) {
    assert.ok(ancestorIds.includes(anchorOf(id)));
    for (const parent of parentsOf(id)) {
      assert.ok(ancestorIds.includes(parent));
      assert.ok(childrenOf(parent).includes(id));
    }
    for (const child of childrenOf(id)) assert.ok(parentsOf(child).includes(id));
    for (const partner of partnersOf(id)) assert.ok(partnersOf(partner).includes(id));
  }
});
