/* Study material: index grouped by domain + search; section reader with prev/next and "practice this topic". */
(function () {
  'use strict';
  const { esc } = App;
  const GROUPS = [0, 1, 2, 3, 4, 5];
  const ordered = () => {
    const s = App.data.sections.slice();
    const rank = x => (x.d === 0 ? 0 : x.d);
    return s.sort((a, b) => rank(a) - rank(b));
  };
  const parser = new DOMParser();
  const stripCache = new Map();
  const strip = html => {
    if (!stripCache.has(html)) stripCache.set(html, (parser.parseFromString(html.replace(/</g, ' <'), 'text/html').body.textContent || '').replace(/\s+/g, ' '));
    return stripCache.get(html);
  };

  function index(main, params) {
    const secs = ordered();
    main.innerHTML = `
      <h1>📚 Material de estudio</h1>
      <p class="muted">Cheat sheet denso por dominio. Desde cada pregunta fallada llegas directo a su sección.</p>
      <input id="s-q" class="search" placeholder="Buscar (p. ej. Clarify, RAG, temperature, Macie…)" value="${esc(params.q || '')}">
      <div id="s-res"></div>`;
    const draw = term => {
      const t = (term || '').trim().toLowerCase();
      const res = App.$('#s-res');
      if (t) {
        const hits = secs.filter(s => (s.title + ' ' + strip(s.html)).toLowerCase().includes(t));
        res.innerHTML = hits.length ? `<div class="list">${hits.map(s => {
          const txt = strip(s.html); const k = txt.toLowerCase().indexOf(t);
          const snip = k >= 0 ? '…' + esc(txt.slice(Math.max(0, k - 60), k + 100)) + '…' : '';
          return `<a class="li" href="#/study/${s.id}"><span class="chip d${s.d}">${App.domainShort(s.d)}</span><b>${esc(s.title)}</b><div class="muted small">${snip}</div></a>`;
        }).join('')}</div>` : '<p class="muted">Sin resultados.</p>';
        return;
      }
      res.innerHTML = GROUPS.map(d => {
        const g = secs.filter(s => s.d === d);
        if (!g.length) return '';
        const w = d ? ` · ${Math.round(Engine.WEIGHTS[d] * 100)}%` : '';
        return `<h2>${d ? esc(App.domainName(d)) + w : '⭐ Repaso transversal (alto rendimiento)'}</h2>
          <div class="grid">${g.map(s => {
            const n = App.data.questions.filter(q => q.ref === s.id).length;
            return `<a class="tile d${s.d}" href="#/study/${s.id}"><b>${esc(s.title)}</b><span class="muted small">${n ? n + ' preguntas asociadas' : ''}</span></a>`;
          }).join('')}</div>`;
      }).join('') || '<p class="muted">Aún no hay material cargado.</p>';
    };
    draw(params.q);
    App.$('#s-q').oninput = e => draw(e.target.value);
  }

  function reader(main, id) {
    const secs = ordered();
    const k = secs.findIndex(s => s.id === id);
    if (k < 0) return App.go('#/study');
    const s = secs[k], prev = secs[k - 1], next = secs[k + 1];
    const n = App.data.questions.filter(q => q.ref === s.id).length;
    main.innerHTML = `
      <div class="crumbs"><a href="#/study">← Material</a> · <span class="chip d${s.d}">${esc(App.domainName(s.d))}</span></div>
      <article class="study"><h1>${esc(s.title)}</h1>${s.html}</article>
      <div class="row gap">${n ? `<a class="btn primary" href="#/practice?ref=${s.id}">📝 Practicar este tema (${n})</a>` : ''}</div>
      <div class="navrow">${prev ? `<a class="btn ghost" href="#/study/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn ghost" href="#/study/${next.id}">${esc(next.title)} →</a>` : ''}</div>`;
  }

  App.views.study = (main, parts, params) => (parts[0] ? reader(main, parts[0]) : index(main, params));
})();
