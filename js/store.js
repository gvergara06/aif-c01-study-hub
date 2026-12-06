/* Progress persistence in localStorage with export/import. Browser: window.Store; Node: module.exports. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Store = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const KEY = 'aif-c01-hub-v1';
  const defaults = () => ({ version: 1, examDate: null, answers: {}, flagged: {}, cards: {}, mocks: [], activeMock: null, prefs: {} });

  function merge(obj) {
    const d = defaults();
    if (!obj || typeof obj !== 'object') return d;
    for (const k of Object.keys(d)) if (obj[k] !== undefined && obj[k] !== null) d[k] = obj[k];
    if (obj.activeMock) d.activeMock = obj.activeMock;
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
