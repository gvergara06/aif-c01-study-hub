const test = require('node:test');
const assert = require('node:assert/strict');
const Store = require('../js/store.js');

function memStorage() {
  const m = new Map();
  return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), _m: m };
}

test('defaults and persistence', () => {
  const st = memStorage();
  const s = Store.create(st);
  assert.equal(s.state.version, 1);
  assert.equal(s.persistent, true);
  s.state.answers.q1 = { last: true, n: 1, ok: 1 };
  s.save();
  const s2 = Store.create(st);
  assert.deepEqual(s2.state.answers.q1, { last: true, n: 1, ok: 1 });
});
test('export/import round trip', () => {
  const a = Store.create(memStorage());
  a.state.answers.q1 = { last: false, n: 2, ok: 1 };
  const json = a.exportJSON();
  const b = Store.create(memStorage());
  assert.deepEqual(b.importJSON(json), { ok: true });
  assert.deepEqual(b.state.answers.q1, { last: false, n: 2, ok: 1 });
});
test('invalid import keeps state', () => {
  const s = Store.create(memStorage());
  s.state.answers.keep = { last: true, n: 1, ok: 1 };
  assert.equal(s.importJSON('{bad').ok, false);
  assert.equal(s.importJSON('{"foo":1}').ok, false);
  assert.ok(s.state.answers.keep);
});
test('broken storage falls back to memory', () => {
  const broken = { getItem: () => { throw new Error('no'); }, setItem: () => { throw new Error('quota'); }, removeItem() {} };
  const s = Store.create(broken);
  assert.equal(s.persistent, false);
  assert.doesNotThrow(() => s.save());
});
test('corrupt stored JSON loads defaults with missing fields merged', () => {
  const st = memStorage();
  st.setItem('aif-c01-hub-v1', '{"version":1,"answers":{"x":{"last":true}}}');
  const s = Store.create(st);
  assert.ok(s.state.answers.x);
  assert.deepEqual(s.state.mocks, []);
  st.setItem('aif-c01-hub-v1', 'garbage');
  assert.deepEqual(Store.create(st).state.answers, {});
});
test('reset clears', () => {
  const s = Store.create(memStorage());
  s.state.answers.a = { last: true };
  s.reset();
  assert.deepEqual(s.state.answers, {});
});
test('import sanitizes hostile or mistyped fields', () => {
  const s = Store.create(memStorage());
  const evil = '<img src=x onerror=alert(1)>';
  const r = s.importJSON(JSON.stringify({ version: 1, answers: {}, examDate: evil, prefs: { planDay: evil, planDone: 'x' },
    mocks: [{ id: 'a"><img>', pct: evil, score: evil, total: 65, fixed: evil, mode: evil, byDomain: { 1: { ok: evil, total: 2 } }, review: { qids: [], responses: {}, flagged: {} } },
            { id: 'm123', date: 5, pct: 80, score: 52, total: 65, fixed: 2, mode: 'exam', byDomain: {} }],
    cards: { c1: { box: evil, due: 'x' } } }));
  assert.equal(r.ok, true);
  const st = s.state;
  assert.equal(st.examDate, null);
  assert.equal(st.prefs.planDay, undefined);
  assert.deepEqual(st.prefs.planDone, {});
  assert.equal(st.mocks.length, 1);
  assert.equal(st.mocks[0].id, 'm123');
  assert.equal(st.mocks[0].pct, 80);
  assert.deepEqual(st.cards, {});
});
test('import with wrong container types does not break state', () => {
  const s = Store.create(memStorage());
  assert.equal(s.importJSON('{"version":1,"answers":{},"mocks":{},"flagged":[],"activeMock":{"qids":["x"]}}').ok, true);
  assert.ok(Array.isArray(s.state.mocks));
  assert.deepEqual(s.state.flagged, {});
  assert.deepEqual(s.state.activeMock.responses, {});
  assert.equal(s.importJSON('{"version":1,"answers":{},"activeMock":{"qids":"nope"}}').ok, true);
  assert.equal(s.state.activeMock, null);
});
