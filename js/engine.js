/* Pure logic for the AIF-C01 study hub. Works in browser (window.Engine) and Node (module.exports). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Engine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DOMAINS = [1, 2, 3, 4, 5];
  const WEIGHTS = { 1: 0.20, 2: 0.24, 3: 0.28, 4: 0.14, 5: 0.14 };
  const DOMAIN_NAMES = {
    1: 'Fundamentals of AI and ML',
    2: 'Fundamentals of Generative AI',
    3: 'Applications of Foundation Models',
    4: 'Guidelines for Responsible AI',
    5: 'Security, Compliance & Governance',
  };
  const MIN = 60 * 1000, HOUR = 60 * MIN, DAY = 24 * HOUR;
  const SRS_INTERVALS = [0, 10 * MIN, HOUR, 8 * HOUR, DAY, 3 * DAY];
  const TYPES = ['single', 'multi', 'order', 'match'];
  // Exam guide v1.2 (2026-10-29): the real exam only has multiple choice and multiple response.
  const EXAM_TYPES = ['single', 'multi'];
  const isExamType = q => EXAM_TYPES.includes(q.type);

  function shuffle(arr, rng = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function sameArray(x, y) {
    return Array.isArray(x) && Array.isArray(y) && x.length === y.length && x.every((v, i) => v === y[i]);
  }

  function grade(q, response) {
    if (response === undefined || response === null) return false;
    switch (q.type) {
      case 'single': return response === q.a;
      case 'multi': {
        if (!Array.isArray(response)) return false;
        const r = [...new Set(response)].sort((m, n) => m - n);
        const a = [...q.a].sort((m, n) => m - n);
        return sameArray(r, a);
      }
      case 'order':
      case 'match': return sameArray(response, q.a);
      default: return false;
    }
  }

  function mockQuotas(size = 65) {
    const raw = DOMAINS.map(d => ({ d, v: WEIGHTS[d] * size }));
    const out = {};
    let used = 0;
    raw.forEach(r => { out[r.d] = Math.floor(r.v); used += out[r.d]; });
    raw.sort((x, y) => (y.v - Math.floor(y.v)) - (x.v - Math.floor(x.v)) || x.d - y.d);
    for (let i = 0; used < size; i++, used++) out[raw[i % raw.length].d]++;
    return out;
  }

  function buildMock(questions, opts = {}) {
    const { size = 65, rng = Math.random, fixed = null } = opts;
    questions = questions.filter(isExamType);
    if (fixed) return shuffle(questions.filter(q => q.mock === fixed), rng);
    const quotas = mockQuotas(size);
    const picked = [];
    const leftovers = [];
    DOMAINS.forEach(d => {
      const pool = shuffle(questions.filter(q => q.d === d), rng);
      picked.push(...pool.slice(0, quotas[d]));
      leftovers.push(...pool.slice(quotas[d]));
    });
    const missing = size - picked.length;
    if (missing > 0) picked.push(...shuffle(leftovers, rng).slice(0, missing));
    return shuffle(picked, rng);
  }

  function domainStats(answers, questions) {
    const byId = new Map(questions.map(q => [q.id, q]));
    const out = {};
    DOMAINS.forEach(d => (out[d] = { answered: 0, correct: 0, pct: null }));
    Object.entries(answers || {}).forEach(([id, rec]) => {
      const q = byId.get(id);
      if (!q || !out[q.d]) return;
      out[q.d].answered++;
      if (rec && rec.last) out[q.d].correct++;
    });
    DOMAINS.forEach(d => {
      const s = out[d];
      s.pct = s.answered ? Math.round((100 * s.correct) / s.answered) : null;
    });
    return out;
  }

  function weakTags(answers, questions, n = 5) {
    const byId = new Map(questions.map(q => [q.id, q]));
    const agg = {};
    Object.entries(answers || {}).forEach(([id, rec]) => {
      const q = byId.get(id);
      if (!q) return;
      (q.tags || []).forEach(t => {
        agg[t] = agg[t] || { tag: t, n: 0, ok: 0 };
        agg[t].n++;
        if (rec && rec.last) agg[t].ok++;
      });
    });
    return Object.values(agg)
      .filter(t => t.n >= 2)
      .map(t => ({ tag: t.tag, n: t.n, pct: Math.round((100 * t.ok) / t.n) }))
      .filter(t => t.pct < 100)
      .sort((x, y) => x.pct - y.pct || y.n - x.n)
      .slice(0, n);
  }

  function srsNext(state, rating, now) {
    const box = state ? state.box : 0;
    let next;
    if (rating === 'again') next = 0;
    else if (rating === 'hard') next = Math.max(1, box);
    else next = Math.min(SRS_INTERVALS.length - 1, (state ? box : 0) + 1);
    return { box: next, due: now + SRS_INTERVALS[next], last: rating };
  }

  function isIndexList(a, len) {
    return Array.isArray(a) && a.every(i => Number.isInteger(i) && i >= 0 && i < len);
  }

  function validateQuestion(q) {
    const err = [];
    const id = q && q.id ? q.id : '(no id)';
    const e = m => err.push(`${id}: ${m}`);
    if (!q || typeof q !== 'object') return ['not an object'];
    if (typeof q.id !== 'string' || !q.id) e('missing id');
    if (!DOMAINS.includes(q.d)) e('d must be 1..5');
    if (!TYPES.includes(q.type)) e('invalid type ' + q.type);
    if (typeof q.q !== 'string' || !q.q.trim()) e('missing stem q');
    if (!Array.isArray(q.o) || q.o.length < 2) e('o must have >=2 entries');
    if (typeof q.e !== 'string' || !q.e.trim()) e('missing explanation e');
    if (q.task && !/^[1-5]\.[1-4]$/.test(q.task)) e('invalid task ' + q.task);
    if (q.mock != null && ![1, 2, 3].includes(q.mock)) e('mock must be null|1|2|3');
    const len = Array.isArray(q.o) ? q.o.length : 0;
    switch (q.type) {
      case 'single':
        if (!Number.isInteger(q.a) || q.a < 0 || q.a >= len) e('single: a out of range');
        break;
      case 'multi':
        if (!isIndexList(q.a, len) || q.a.length < 2 || new Set(q.a).size !== q.a.length) e('multi: a must be >=2 distinct valid indices');
        break;
      case 'order':
        if (!isIndexList(q.a, len) || q.a.length !== len || new Set(q.a).size !== len) e('order: a must be a permutation of o indices');
        break;
      case 'match':
        if (!Array.isArray(q.m) || q.m.length < 2) e('match: m missing');
        else if (!isIndexList(q.a, q.m.length) || q.a.length !== len) e('match: a must map each o to an index of m');
        break;
    }
    return err;
  }

  return { DOMAINS, WEIGHTS, EXAM_TYPES, isExamType, DOMAIN_NAMES, SRS_INTERVALS, shuffle, grade, mockQuotas, buildMock, domainStats, weakTags, srsNext, validateQuestion };
});
