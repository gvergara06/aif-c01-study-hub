/* App core: helpers, state, router. Views register in App.views and are loaded after this file. */
(function () {
  'use strict';
  const E = window.Engine;
  const AIF = window.AIF;

  const App = {
    views: {},
    store: window.Store.create(),
    get state() { return App.store.state; },
    data: AIF,
    qById: new Map(AIF.questions.map(q => [q.id, q])),
    sectionById: new Map(AIF.sections.map(s => [s.id, s])),
    session: null, // in-memory practice session
  };
  window.App = App;

  // ---------- helpers ----------
  App.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  App.$ = (sel, root = document) => root.querySelector(sel);
  App.$$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  App.domainName = d => (d ? `D${d} · ${E.DOMAIN_NAMES[d]}` : 'Transversal');
  App.domainShort = d => (d ? `D${d}` : 'X');
  App.pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  App.fmtDate = ts => new Date(ts).toLocaleString('es', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  App.save = () => {
    const was = App.store.persistent;
    App.store.save();
    if (was && !App.store.persistent) {
      const b = App.$('#banner');
      b.textContent = 'No se pudo guardar el avance en este navegador (almacenamiento lleno o bloqueado). Exporta tu avance desde "Avance".';
      b.hidden = false;
    }
  };

  App.recordAnswer = (q, correct) => {
    const a = App.state.answers[q.id] || { n: 0, ok: 0 };
    a.n++; if (correct) a.ok++;
    a.last = !!correct; a.t = Date.now();
    App.state.answers[q.id] = a;
  };
  App.isFlagged = id => !!App.state.flagged[id];
  App.toggleFlag = id => {
    if (App.state.flagged[id]) delete App.state.flagged[id]; else App.state.flagged[id] = Date.now();
    App.save();
    return App.isFlagged(id);
  };

  App.filterQuestions = ({ d = null, mode = 'all', tag = null, ref = null } = {}) => {
    let qs = AIF.questions;
    if (d) qs = qs.filter(q => q.d === Number(d));
    if (tag) qs = qs.filter(q => (q.tags || []).includes(tag));
    if (ref) qs = qs.filter(q => q.ref === ref);
    const ans = App.state.answers;
    if (mode === 'new') qs = qs.filter(q => !ans[q.id]);
    if (mode === 'wrong') qs = qs.filter(q => ans[q.id] && !ans[q.id].last);
    if (mode === 'flagged') qs = qs.filter(q => App.isFlagged(q.id));
    return qs;
  };

  App.daysLeft = () => {
    if (!App.state.examDate) return null;
    const exam = new Date(App.state.examDate + 'T00:00:00');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return Math.round((exam - today) / 86400000);
  };

  App.toast = msg => {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2600);
  };

  // ---------- router ----------
  App.parseHash = () => {
    const h = location.hash.replace(/^#\/?/, '');
    const [path, qs] = h.split('?');
    const parts = (path || '').split('/').filter(Boolean);
    const params = Object.fromEntries(new URLSearchParams(qs || ''));
    return { parts, params };
  };
  App.go = hash => { if (location.hash === hash) App.render(); else location.hash = hash; };

  App.cleanup = [];
  App.onLeave = fn => App.cleanup.push(fn);

  App.render = () => {
    App.cleanup.splice(0).forEach(fn => { try { fn(); } catch (e) { /* ignore */ } });
    const { parts, params } = App.parseHash();
    const route = parts[0] || 'dashboard';
    const view = App.views[route] || App.views.dashboard;
    const main = App.$('#main');
    main.innerHTML = '';
    App.$$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.route === route));
    view(main, parts.slice(1), params);
    window.scrollTo(0, 0);
  };

  document.addEventListener('DOMContentLoaded', () => {
    if (!App.store.persistent) {
      const b = App.$('#banner');
      b.textContent = 'Tu navegador no permite guardar datos (¿modo privado?). El avance se perderá al cerrar la pestaña; usa "Exportar" en Avance.';
      b.hidden = false;
    }
    window.addEventListener('hashchange', App.render);
    App.render();
  });
})();
