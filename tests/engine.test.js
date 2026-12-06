const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../js/engine.js');

const mk = (id, d, extra = {}) => ({ id, d, task: d + '.1', type: 'single', q: 'Q', o: ['a', 'b', 'c', 'd'], a: 0, e: 'x', tags: ['t' + d], ref: 'r', mock: null, ...extra });

test('grade single', () => {
  assert.equal(E.grade(mk('a', 1, { a: 2 }), 2), true);
  assert.equal(E.grade(mk('a', 1, { a: 2 }), 1), false);
  assert.equal(E.grade(mk('a', 1), undefined), false);
});
test('grade multi is set comparison, all-or-nothing', () => {
  const q = mk('m', 1, { type: 'multi', o: ['a', 'b', 'c', 'd', 'e'], a: [0, 3] });
  assert.equal(E.grade(q, [3, 0]), true);
  assert.equal(E.grade(q, [0]), false);
  assert.equal(E.grade(q, [0, 3, 4]), false);
});
test('grade order and match exact', () => {
  const o = mk('o', 1, { type: 'order', o: ['x', 'y', 'z'], a: [2, 0, 1] });
  assert.equal(E.grade(o, [2, 0, 1]), true);
  assert.equal(E.grade(o, [0, 2, 1]), false);
  const m = mk('mt', 1, { type: 'match', o: ['p', 'q', 'r'], m: ['1', '2', '3'], a: [1, 0, 2] });
  assert.equal(E.grade(m, [1, 0, 2]), true);
  assert.equal(E.grade(m, [1, 0, null]), false);
});
test('mockQuotas 65', () => {
  assert.deepEqual(E.mockQuotas(65), { 1: 13, 2: 16, 3: 18, 4: 9, 5: 9 });
});
function bank(perDomain) {
  const out = [];
  for (const d of [1, 2, 3, 4, 5]) for (let i = 0; i < perDomain[d]; i++) out.push(mk(`d${d}-${i}`, d));
  return out;
}
test('buildMock random respects quotas without duplicates', () => {
  const qs = E.buildMock(bank({ 1: 30, 2: 30, 3: 30, 4: 30, 5: 30 }));
  assert.equal(qs.length, 65);
  assert.equal(new Set(qs.map(q => q.id)).size, 65);
  const c = {}; qs.forEach(q => (c[q.d] = (c[q.d] || 0) + 1));
  assert.deepEqual(c, { 1: 13, 2: 16, 3: 18, 4: 9, 5: 9 });
});
test('buildMock fills shortages from other domains', () => {
  const qs = E.buildMock(bank({ 1: 30, 2: 30, 3: 30, 4: 3, 5: 30 }));
  assert.equal(qs.length, 65);
  assert.equal(new Set(qs.map(q => q.id)).size, 65);
});
test('buildMock fixed returns members of that mock', () => {
  const b = bank({ 1: 5, 2: 5, 3: 5, 4: 5, 5: 5 });
  b[0].mock = 2; b[7].mock = 2; b[9].mock = 3;
  const qs = E.buildMock(b, { fixed: 2 });
  assert.deepEqual(qs.map(q => q.id).sort(), [b[0].id, b[7].id].sort());
});
test('domainStats ignores unknown ids', () => {
  const b = bank({ 1: 2, 2: 1, 3: 0, 4: 0, 5: 0 });
  const s = E.domainStats({ 'd1-0': { last: true, n: 1, ok: 1 }, 'd1-1': { last: false, n: 1, ok: 0 }, 'zz-999': { last: true, n: 1, ok: 1 } }, b);
  assert.deepEqual(s[1], { answered: 2, correct: 1, pct: 50 });
  assert.deepEqual(s[2], { answered: 0, correct: 0, pct: null });
});
test('weakTags orders by lowest pct with min 2 answers', () => {
  const b = [mk('a', 1, { tags: ['x'] }), mk('b', 1, { tags: ['x'] }), mk('c', 1, { tags: ['y'] }), mk('d', 1, { tags: ['y'] }), mk('e', 1, { tags: ['z'] })];
  const ans = { a: { last: false }, b: { last: false }, c: { last: true }, d: { last: false }, e: { last: false } };
  const w = E.weakTags(ans, b, 5);
  assert.deepEqual(w.map(t => t.tag), ['x', 'y']);
  assert.equal(w[0].pct, 0);
});
test('srsNext intervals', () => {
  assert.deepEqual(E.srsNext(undefined, 'good', 0), { box: 1, due: 600000, last: 'good' });
  assert.equal(E.srsNext({ box: 5, due: 0 }, 'good', 0).box, 5);
  assert.deepEqual(E.srsNext({ box: 4, due: 0 }, 'again', 0), { box: 0, due: 0, last: 'again' });
  assert.equal(E.srsNext({ box: 3, due: 0 }, 'hard', 0).box, 3);
});
test('validateQuestion', () => {
  assert.deepEqual(E.validateQuestion(mk('ok', 1)), []);
  assert.ok(E.validateQuestion(mk('x', 1, { a: 7 })).length);
  assert.ok(E.validateQuestion(mk('x', 1, { type: 'multi', a: [1] })).length);
  assert.ok(E.validateQuestion(mk('x', 1, { type: 'match', a: [0, 1, 2, 3] })).length);
  assert.ok(E.validateQuestion(mk('x', 9)).length);
  assert.ok(E.validateQuestion(mk('x', 1, { type: 'order', a: [0, 0, 1, 2] })).length);
});
test('shuffle returns permutation copy', () => {
  const a = [1, 2, 3, 4];
  const s = E.shuffle(a);
  assert.deepEqual([...s].sort(), a);
  assert.notEqual(s, a);
});
test('buildMock random excludes order/match (exam guide v1.2 has only single/multi)', () => {
  const b = bank({ 1: 30, 2: 30, 3: 30, 4: 30, 5: 30 });
  b.slice(0, 40).forEach(q => { q.type = 'order'; });
  const qs = E.buildMock(b);
  assert.equal(qs.length, 65);
  assert.ok(qs.every(q => q.type === 'single' || q.type === 'multi'));
});
test('buildMock fixed also excludes order/match', () => {
  const b = bank({ 1: 5, 2: 5, 3: 5, 4: 5, 5: 5 });
  b[0].mock = 2; b[1].mock = 2; b[1].type = 'match';
  assert.deepEqual(E.buildMock(b, { fixed: 2 }).map(q => q.id), [b[0].id]);
});
