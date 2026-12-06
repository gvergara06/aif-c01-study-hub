/* Progress persistence in localStorage with export/import. Browser: window.Store; Node: module.exports. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Store = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const KEY = 'aif-c01-hub-v1';
  const defaults = () => ({ version: 1, examDate: null, answers: {}, flagged: {}, cards: {}, mocks: [], activeMock: null, prefs: {} });

  // Imported/stored state is untrusted: every field is type-checked and coerced so views can render it safely.
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const num = (v, dflt = 0) => (typeof v === 'number' && isFinite(v) ? v : dflt);
  const ID = /^[a-z0-9-]{1,40}$/i;
  const objOf = (v, fn) => {
    const out = {};
    if (isObj(v)) for (const [k, x] of Object.entries(v)) { if (!ID.test(k)) continue; const y = fn(x); if (y !== undefined) out[k] = y; }
    return out;
  };
  const answer = a => {
    if (!isObj(a)) return undefined;
    const o = { last: a.last === true, n: num(a.n, 1), ok: num(a.ok) };
    if (typeof a.t === 'number') o.t = a.t;
    return o;
  };
  const card = c => {
    if (!isObj(c) || !Number.isInteger(c.box) || c.box < 0 || c.box > 5) return undefined;
    const o = { box: c.box, due: num(c.due) };
    if (['again', 'hard', 'good'].includes(c.last)) o.last = c.last;
    return o;
  };
  const fixed = v => ([1, 2, 3].includes(v) ? v : null);
  const mode = v => (v === 'study' ? 'study' : 'exam');
  const responses = v => objOf(v, x => (Number.isInteger(x) || (Array.isArray(x) && x.every(i => i === null || Number.isInteger(i))) ? x : undefined));
  const flags = v => objOf(v, x => (x ? 1 : undefined));
  const strIds = v => (Array.isArray(v) ? v.filter(x => typeof x === 'string' && ID.test(x)) : null);

  function mockEntry(m) {
    if (!isObj(m) || typeof m.id !== 'string' || !/^m\d+$/.test(m.id)) return null;
    const byDomain = {};
    if (isObj(m.byDomain)) for (const d of ['1', '2', '3', '4', '5']) if (isObj(m.byDomain[d])) byDomain[d] = { ok: num(m.byDomain[d].ok), total: num(m.byDomain[d].total) };
    const e = { id: m.id, date: num(m.date), mode: mode(m.mode), fixed: fixed(m.fixed), score: num(m.score), total: num(m.total), pct: num(m.pct), byDomain, durationUsed: num(m.durationUsed), timeUp: m.timeUp === true };
    const qids = isObj(m.review) && strIds(m.review.qids);
    if (qids) e.review = { qids, responses: responses(m.review.responses), flagged: flags(m.review.flagged) };
    return e;
  }

  function activeMock(a) {
    const qids = isObj(a) && strIds(a.qids);
    if (!qids || !qids.length) return null;
    return { qids, responses: responses(a.responses), flagged: flags(a.flagged), checked: objOf(a.checked, x => (typeof x === 'boolean' ? x : undefined)),
      idx: Number.isInteger(a.idx) && a.idx >= 0 ? a.idx : 0, startedAt: num(a.startedAt, Date.now()),
      durationMs: typeof a.durationMs === 'number' && a.durationMs > 0 ? a.durationMs : null, fixed: fixed(a.fixed), mode: mode(a.mode) };
  }

  function prefsOf(p) {
    const out = {};
    if (!isObj(p)) return out;
    if (Number.isInteger(p.planDay) && p.planDay >= 1 && p.planDay <= 5) out.planDay = p.planDay;
    out.planDone = objOf(p.planDone, x => (x ? 1 : undefined));
    if (['', '1', '2', '3', '4', '5'].includes(p.cardsD)) out.cardsD = p.cardsD;
    if (['pending', 'all', 'hard'].includes(p.cardsOnly)) out.cardsOnly = p.cardsOnly;
    if (typeof p.mockGridOpen === 'boolean') out.mockGridOpen = p.mockGridOpen;
    return out;
  }

  function merge(obj) {
    const d = defaults();
    if (!isObj(obj)) return d;
    d.examDate = typeof obj.examDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.examDate) ? obj.examDate : null;
    d.answers = objOf(obj.answers, answer);
    d.flagged = objOf(obj.flagged, x => (x ? num(x, 1) || 1 : undefined));
    d.cards = objOf(obj.cards, card);
    d.mocks = Array.isArray(obj.mocks) ? obj.mocks.map(mockEntry).filter(Boolean) : [];
    d.activeMock = activeMock(obj.activeMock);
    d.prefs = prefsOf(obj.prefs);
    return d;
  }

  function create(storage) {
    if (storage === undefined) { try { storage = globalThis.localStorage; } catch (e) { storage = null; } }
    let persistent = !!storage;
    let state = defaults();
    if (storage) {
      try {
        const raw = storage.getItem(KEY);
        if (raw) { try { state = merge(JSON.parse(raw)); } catch (e) { state = defaults(); } }
        storage.setItem(KEY + '-probe', '1');
        storage.removeItem(KEY + '-probe');
      } catch (e) { persistent = false; }
    }
    const api = {
      get state() { return state; },
      get persistent() { return persistent; },
      save() {
        if (!persistent) return;
        try { storage.setItem(KEY, JSON.stringify(state)); } catch (e) { persistent = false; }
      },
      exportJSON() { return JSON.stringify({ app: 'aif-c01-hub', exportedAt: new Date().toISOString(), ...state }, null, 2); },
      importJSON(str) {
        let obj;
        try { obj = JSON.parse(str); } catch (e) { return { ok: false, error: 'El archivo no es un JSON válido.' }; }
        if (!obj || obj.version !== 1 || typeof obj.answers !== 'object') return { ok: false, error: 'El archivo no corresponde a un avance de este hub.' };
        delete obj.app; delete obj.exportedAt;
        state = merge(obj);
        api.save();
        return { ok: true };
      },
      reset() { state = defaults(); api.save(); },
    };
    return api;
  }
  return { create, KEY };
});
