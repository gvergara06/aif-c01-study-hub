/* Mock exams: random (official weights) or fixed 1-3; mode exam (no feedback, 90 min) or study (instant feedback).
   Active mock persists in state.activeMock so reloads resume with the correct remaining time. */
(function () {
  'use strict';
  const { esc } = App;
  const DURATION = 90 * 60 * 1000;
  const PASS = 70;
  let timer = null;

  function setup(main) {
    const am = App.state.activeMock;
    const fixedCount = f => App.data.questions.filter(q => q.mock === f && Engine.isExamType(q)).length;
    const history = App.state.mocks.slice(-5).reverse();
    main.innerHTML = `
      <h1>🎓 Simulacros</h1>
      <p class="muted">65 preguntas · 90 minutos · aprobación referencial 70% (≈700/1000). Sin penalización por adivinar: responde todo. Solo opción múltiple y respuesta múltiple, como el examen real (guía v1.2).</p>
      ${am ? `<div class="card warn"><b>Tienes un simulacro en curso</b> (${am.mode === 'exam' ? 'modo examen' : 'modo estudio'}, ${Object.keys(am.responses).length}/${am.qids.length} respondidas).
        <div class="row gap"><a class="btn primary" href="#/mock/run">Reanudar</a><button class="btn danger" id="abandon">Abandonar</button></div></div>` : ''}
      <div class="card form">
        <label>Simulacro
          <select id="m-kind">
            <option value="random">Aleatorio con pesos oficiales (13/16/18/9/9)</option>
            ${[1, 2, 3].map(f => `<option value="${f}" ${fixedCount(f) ? '' : 'disabled'}>Simulacro fijo ${f} (${fixedCount(f)} preguntas)</option>`).join('')}
          </select></label>
        <label>Modo
          <select id="m-mode">
            <option value="exam">Examen: sin corrección hasta el final, 90 min</option>
            <option value="study">Estudio: corrección inmediata, sin límite de tiempo</option>
          </select></label>
        <div class="row"><span class="muted">El modo estudio sirve para el diagnóstico; el modo examen, para medirte.</span>
          <button class="btn primary" id="m-start" ${am ? 'disabled' : ''}>Comenzar</button></div>
      </div>
      ${history.length ? `<h2>Últimos intentos</h2>${historyTable(history)}` : ''}`;
    const ab = App.$('#abandon');
    if (ab) ab.onclick = () => { if (confirm('¿Abandonar el simulacro en curso? No se guardará el resultado.')) { App.state.activeMock = null; App.save(); setup(main); } };
    App.$('#m-start').onclick = () => {
      const kind = App.$('#m-kind').value;
      const mode = App.$('#m-mode').value;
      const fixed = kind === 'random' ? null : Number(kind);
      const qs = Engine.buildMock(App.data.questions, { fixed });
      if (!qs.length) return App.toast('No hay preguntas disponibles para este simulacro.');
      App.state.activeMock = { qids: qs.map(q => q.id), responses: {}, flagged: {}, checked: {}, idx: 0, startedAt: Date.now(), durationMs: mode === 'exam' ? DURATION : null, fixed, mode };
      App.save();
      App.go('#/mock/run');
    };
  }

  function historyTable(list) {
    return `<div class="table-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Tipo</th><th>Modo</th><th>Puntaje</th>${[1, 2, 3, 4, 5].map(d => `<th>D${d}</th>`).join('')}<th></th></tr></thead><tbody>` +
      list.map(m => `<tr><td>${App.fmtDate(m.date)}</td><td>${m.fixed ? 'Fijo ' + m.fixed : 'Aleatorio'}</td><td>${m.mode === 'exam' ? 'Examen' : 'Estudio'}</td>
        <td class="${m.pct >= PASS ? 'okc' : 'badc'}"><b>${m.pct}%</b> (${m.score}/${m.total})</td>
        ${[1, 2, 3, 4, 5].map(d => `<td>${m.byDomain[d] && m.byDomain[d].total ? App.pct(m.byDomain[d].ok, m.byDomain[d].total) + '%' : '–'}</td>`).join('')}
        <td>${m.review ? `<a href="#/mock/review/${m.id}">Revisar</a>` : ''}</td></tr>`).join('') + '</tbody></table></div>';
  }

  function remaining(am) { return am.durationMs ? am.startedAt + am.durationMs - Date.now() : null; }
  function fmt(ms) { const s = Math.max(0, Math.floor(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }

  function run(main) {
    const am = App.state.activeMock;
    if (!am) return App.go('#/mock');
    const qs = am.qids.map(id => App.qById.get(id)).filter(Boolean);
    if (!qs.length) { App.state.activeMock = null; App.save(); return App.go('#/mock'); }
    if (am.idx >= qs.length) am.idx = 0;
    if (am.durationMs && remaining(am) <= 0) return finish(main, true);
    const q = qs[am.idx];
    const answeredN = qs.filter(x => am.responses[x.id] !== undefined).length;
    main.innerHTML = `
      <div class="runbar sticky">
        <a href="#/mock" class="btn ghost">${am.durationMs ? '← Salir (el tiempo sigue)' : '← Salir'}</a>
        <span class="timer ${am.durationMs ? '' : 'muted'}" id="timer">${am.durationMs ? '⏱ ' + fmt(remaining(am)) : 'Modo estudio · ' + fmt(Date.now() - am.startedAt)}</span>
        <span class="muted">${answeredN}/${qs.length}</span>
        <button class="btn primary" id="finish">Finalizar</button>
      </div>
      <div id="qbox"></div>
      <div class="navrow">
        <button class="btn" id="prev" ${am.idx === 0 ? 'disabled' : ''}>← Anterior</button>
        <button class="btn" id="flag">${am.flagged[q.id] ? '🚩 Quitar marca' : '🏳 Marcar para revisión'}</button>
        <button class="btn primary" id="next" ${am.idx === qs.length - 1 ? 'disabled' : ''}>Siguiente →</button>
      </div>
      <details class="card grid-wrap" ${App.state.prefs.mockGridOpen ? 'open' : ''}><summary>Mapa de preguntas</summary>
        <div class="qgrid">${qs.map((x, i) => {
          let cls = am.responses[x.id] !== undefined ? 'ans' : '';
          if (am.flagged[x.id]) cls += ' flg';
          if (am.mode === 'study' && am.checked[x.id] !== undefined) cls += am.checked[x.id] ? ' okq' : ' badq';
          if (i === am.idx) cls += ' cur';
          return `<button class="${cls}" data-go="${i}">${i + 1}</button>`;
        }).join('')}</div>
        <div class="legend"><span class="ans">respondida</span><span class="flg">marcada</span></div></details>`;

    const box = App.$('#qbox');
    const checked = am.checked[q.id] !== undefined;
    QuizRenderer.render(box, q, {
      number: am.idx + 1, total: qs.length,
      response: am.responses[q.id],
      locked: am.mode === 'study' && checked,
      showResult: am.mode === 'study' && checked,
      onChange: r => { if (r === undefined) delete am.responses[q.id]; else am.responses[q.id] = r; App.save(); const c = App.$('.runbar .muted:not(.timer)'); if (c) c.textContent = `${qs.filter(x => am.responses[x.id] !== undefined).length}/${qs.length}`; },
      onSubmit: am.mode === 'study' ? r => {
        am.responses[q.id] = r;
        const ok = Engine.grade(q, r);
        am.checked[q.id] = ok;
        App.recordAnswer(q, ok); App.save();
        run(main);
      } : null,
    });

    App.$('#prev').onclick = () => { am.idx--; App.save(); run(main); };
    App.$('#next').onclick = () => { am.idx++; App.save(); run(main); };
    App.$('#flag').onclick = () => { if (am.flagged[q.id]) delete am.flagged[q.id]; else am.flagged[q.id] = 1; App.save(); run(main); };
    App.$$('[data-go]').forEach(b => b.onclick = () => { am.idx = Number(b.dataset.go); App.save(); run(main); });
    App.$('.grid-wrap').ontoggle = e => { App.state.prefs.mockGridOpen = e.target.open; App.save(); };
    App.$('#finish').onclick = () => {
      const un = qs.length - qs.filter(x => am.responses[x.id] !== undefined).length;
      const fl = Object.keys(am.flagged).length;
      if (confirm(`¿Finalizar y calificar?\n\nSin responder: ${un}\nMarcadas para revisión: ${fl}`)) finish(main, !!am.durationMs && remaining(am) <= 0);
    };

    clearInterval(timer);
    timer = setInterval(() => {
      const t = App.$('#timer');
      if (!t || !App.state.activeMock) return clearInterval(timer);
      if (am.durationMs) {
        const r = remaining(am);
        t.textContent = '⏱ ' + fmt(r);
        t.classList.toggle('low', r < 10 * 60 * 1000);
        if (r <= 0) { clearInterval(timer); finish(main, true); }
      } else t.textContent = 'Modo estudio · ' + fmt(Date.now() - am.startedAt);
    }, 1000);
    App.onLeave(() => clearInterval(timer));
  }

  function finish(main, timeUp) {
    clearInterval(timer);
    const am = App.state.activeMock;
    if (!am) return App.go('#/mock');
    const qs = am.qids.map(id => App.qById.get(id)).filter(Boolean);
    const byDomain = {};
    let score = 0;
    qs.forEach(q => {
      const ok = Engine.grade(q, am.responses[q.id]);
      if (ok) score++;
      byDomain[q.d] = byDomain[q.d] || { ok: 0, total: 0 };
      byDomain[q.d].total++; if (ok) byDomain[q.d].ok++;
      if (am.mode === 'exam' || am.checked[q.id] === undefined) App.recordAnswer(q, ok);
    });
    const entry = { id: 'm' + Date.now(), date: Date.now(), mode: am.mode, fixed: am.fixed, score, total: qs.length, pct: App.pct(score, qs.length), byDomain,
      durationUsed: Date.now() - am.startedAt, timeUp, review: { qids: am.qids, responses: am.responses, flagged: am.flagged } };
    App.state.mocks.push(entry);
    // keep detailed review only for the last 10 attempts to bound storage
    App.state.mocks.slice(0, -10).forEach(m => delete m.review);
    App.state.activeMock = null;
    App.save();
    if (timeUp) App.toast('⏱ Se acabó el tiempo: simulacro enviado automáticamente.');
    App.go('#/mock/review/' + entry.id);
  }

  function review(main, id) {
    const m = App.state.mocks.find(x => x.id === id);
    if (!m || !m.review) return App.go('#/mock');
    const qs = m.review.qids.map(x => App.qById.get(x)).filter(Boolean);
    const pass = m.pct >= PASS;
    main.innerHTML = `
      <h1>Resultado del simulacro</h1>
      <div class="card score ${pass ? 'pass' : 'fail'}">
        <div class="big">${m.pct}%</div>
        <div>${m.score}/${m.total} correctas · ${pass ? '✅ Sobre el corte referencial (70%)' : '❌ Bajo el corte referencial (70%)'}</div>
        <div class="muted">${m.mode === 'exam' ? 'Modo examen' : 'Modo estudio'} · ${m.fixed ? 'Simulacro fijo ' + m.fixed : 'Aleatorio'} · tiempo usado ${fmt(m.durationUsed)}${m.timeUp ? ' (tiempo agotado)' : ''}</div>
      </div>
      <h2>Por dominio</h2>
      <div class="bars">${[1, 2, 3, 4, 5].map(d => {
        const b = m.byDomain[d] || { ok: 0, total: 0 }; const p = App.pct(b.ok, b.total);
        return `<div class="bar"><div class="bl">${esc(App.domainName(d))}</div><div class="bt"><div class="bf ${p >= PASS ? 'ok' : 'bad'}" style="width:${p}%"></div></div><div class="bv">${b.total ? p + '%' : '–'} <small>(${b.ok}/${b.total})</small></div></div>`;
      }).join('')}</div>
      <div class="row gap">
        <label class="inline">Mostrar <select id="flt"><option value="all">todas</option><option value="bad" selected>incorrectas / sin responder</option><option value="flag">marcadas</option></select></label>
        <a class="btn" href="#/practice?mode=wrong">Practicar falladas</a><a class="btn primary" href="#/mock">Volver</a>
      </div>
      <div id="rev"></div>`;
    const draw = f => {
      const rev = App.$('#rev'); rev.innerHTML = '';
      qs.forEach((q, i) => {
        const ok = Engine.grade(q, m.review.responses[q.id]);
        if (f === 'bad' && ok) return;
        if (f === 'flag' && !m.review.flagged[q.id]) return;
        const d = document.createElement('div'); d.className = 'review-item'; rev.appendChild(d);
        QuizRenderer.render(d, q, { number: i + 1, total: qs.length, response: m.review.responses[q.id], locked: true, showResult: true });
      });
      if (!rev.children.length) rev.innerHTML = '<p class="muted">Nada que mostrar con este filtro. 🎉</p>';
    };
    draw('bad');
    App.$('#flt').onchange = e => draw(e.target.value);
  }

  App.views.mock = (main, parts) => {
    if (parts[0] === 'run') return run(main);
    if (parts[0] === 'review') return review(main, parts[1]);
    setup(main);
  };
})();
