/* Practice: filters, instant feedback or block-review mode. Session lives in memory (App.session). */
(function () {
  'use strict';
  const { esc } = App;
  const MODES = { all: 'Todas', new: 'Nuevas (sin responder)', wrong: 'Solo falladas', flagged: 'Marcadas ★' };

  function setup(main, params) {
    const p = { d: params.d || '', mode: params.mode || 'all', feedback: params.feedback || 'instant', n: params.n || '20', tag: params.tag || '', ref: params.ref || '', fmt: params.fmt || 'all' };
    const pool = () => App.filterQuestions({ d: p.d || null, mode: p.mode, tag: p.tag || null, ref: p.ref || null }).filter(q => p.fmt === 'all' || Engine.isExamType(q));
    const count = () => pool().length;
    main.innerHTML = `
      <h1>📝 Práctica</h1>
      <p class="muted">Preguntas en inglés como en el examen; explicaciones en español. Las que falles quedan en "Solo falladas".</p>
      <div class="card form">
        <label>Dominio
          <select id="p-d"><option value="">Todos</option>${[1, 2, 3, 4, 5].map(d => `<option value="${d}" ${p.d == d ? 'selected' : ''}>${esc(App.domainName(d))}</option>`).join('')}</select></label>
        <label>Conjunto
          <select id="p-mode">${Object.entries(MODES).map(([k, v]) => `<option value="${k}" ${p.mode === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
        <label>Corrección
          <select id="p-fb">
            <option value="instant" ${p.feedback === 'instant' ? 'selected' : ''}>Inmediata (después de cada pregunta)</option>
            <option value="block" ${p.feedback === 'block' ? 'selected' : ''}>Al final del bloque</option>
          </select></label>
        <label>Formato
          <select id="p-fmt">
            <option value="all" ${p.fmt === 'all' ? 'selected' : ''}>Todos (incluye ordenar/emparejar como estudio)</option>
            <option value="exam" ${p.fmt === 'exam' ? 'selected' : ''}>Solo formato examen (opción y respuesta múltiple)</option>
          </select></label>
        <label>Cantidad
          <select id="p-n">${['10', '20', '40', 'all'].map(n => `<option value="${n}" ${p.n === n ? 'selected' : ''}>${n === 'all' ? 'Todas las disponibles' : n}</option>`).join('')}</select></label>
        ${p.tag ? `<div class="pill">Tema: <b>${esc(p.tag)}</b> <a href="#/practice">quitar</a></div>` : ''}
        ${p.ref ? `<div class="pill">Sección: <b>${esc((App.sectionById.get(p.ref) || {}).title || p.ref)}</b> <a href="#/practice">quitar</a></div>` : ''}
        <div class="row"><span id="p-count" class="muted"></span><button class="btn primary" id="p-start">Comenzar</button></div>
      </div>`;
    const upd = () => {
      p.d = App.$('#p-d').value; p.mode = App.$('#p-mode').value; p.feedback = App.$('#p-fb').value; p.n = App.$('#p-n').value; p.fmt = App.$('#p-fmt').value;
      const c = count();
      App.$('#p-count').textContent = `${c} pregunta(s) disponibles`;
      App.$('#p-start').disabled = c === 0;
    };
    App.$$('select', main).forEach(s => s.onchange = upd);
    upd();
    App.$('#p-start').onclick = () => {
      let qs = Engine.shuffle(pool());
      if (p.n !== 'all') qs = qs.slice(0, Number(p.n));
      App.session = { qids: qs.map(q => q.id), idx: 0, responses: {}, done: {}, feedback: p.feedback, finished: false };
      App.go('#/practice/run');
    };
  }

  function run(main) {
    const s = App.session;
    if (!s) return App.go('#/practice');
    if (s.finished) return review(main);
    const q = App.qById.get(s.qids[s.idx]);
    const total = s.qids.length;
    const answered = Object.keys(s.done).length;
    const correctN = Object.entries(s.done).filter(([, v]) => v).length;
    main.innerHTML = `
      <div class="runbar"><a href="#/practice" class="btn ghost">← Salir</a>
        <div class="progress"><div style="width:${App.pct(s.idx + (s.done[q.id] !== undefined ? 1 : 0), total)}%"></div></div>
        <span class="muted">${s.feedback === 'instant' ? `✔ ${correctN}/${answered}` : `${answered}/${total} respondidas`}</span></div>
      <div id="qbox"></div>
      <div class="navrow">
        <button class="btn" id="prev" ${s.idx === 0 ? 'disabled' : ''}>← Anterior</button>
        <button class="btn primary" id="next">${s.idx === total - 1 ? (s.feedback === 'block' ? 'Terminar bloque y revisar' : 'Terminar') : 'Siguiente →'}</button>
      </div>`;
    const box = App.$('#qbox');
    const isDone = s.done[q.id] !== undefined;
    const draw = () => QuizRenderer.render(box, q, {
      number: s.idx + 1, total,
      response: s.responses[q.id],
      locked: s.feedback === 'instant' && isDone,
      showResult: s.feedback === 'instant' && isDone,
      // instant mode only keeps checked answers (set in onSubmit); block mode keeps drafts
      onChange: r => { if (s.feedback !== 'block') return; if (r === undefined) { delete s.responses[q.id]; delete s.done[q.id]; } else { s.responses[q.id] = r; s.done[q.id] = false; } },
      onSubmit: s.feedback === 'instant' ? r => {
        s.responses[q.id] = r;
        const ok = Engine.grade(q, r);
        s.done[q.id] = ok;
        App.recordAnswer(q, ok); App.save();
        run(main);
      } : null,
    });
    draw();
    App.$('#prev').onclick = () => { s.idx--; run(main); };
    App.$('#next').onclick = () => {
      if (s.idx < total - 1) { s.idx++; return run(main); }
      if (s.feedback === 'block') {
        s.qids.forEach(id => { if (s.responses[id] === undefined) return; const qq = App.qById.get(id); const ok = Engine.grade(qq, s.responses[id]); s.done[id] = ok; App.recordAnswer(qq, ok); });
        App.save();
      }
      s.finished = true; run(main);
    };
  }

  function review(main) {
    const s = App.session;
    const qs = s.qids.map(id => App.qById.get(id));
    const ok = qs.filter(q => Engine.grade(q, s.responses[q.id])).length;
    main.innerHTML = `
      <h1>Resultado del bloque</h1>
      <div class="card score ${App.pct(ok, qs.length) >= 70 ? 'pass' : 'fail'}"><div class="big">${App.pct(ok, qs.length)}%</div><div>${ok} de ${qs.length} correctas</div></div>
      <div class="row gap"><a class="btn primary" href="#/practice">Nueva práctica</a><button class="btn" id="redo">Repetir las falladas</button>
        <label class="inline"><input type="checkbox" id="onlybad"> Mostrar solo incorrectas</label></div>
      <div id="rev"></div>`;
    const draw = onlyBad => {
      const rev = App.$('#rev'); rev.innerHTML = '';
      qs.forEach((q, i) => {
        if (onlyBad && Engine.grade(q, s.responses[q.id])) return;
        const d = document.createElement('div'); d.className = 'review-item'; rev.appendChild(d);
        QuizRenderer.render(d, q, { number: i + 1, total: qs.length, response: s.responses[q.id], locked: true, showResult: true });
      });
    };
    draw(false);
    App.$('#onlybad').onchange = e => draw(e.target.checked);
    App.$('#redo').onclick = () => {
      const bad = qs.filter(q => !Engine.grade(q, s.responses[q.id])).map(q => q.id);
      if (!bad.length) return App.toast('¡No hay falladas en este bloque!');
      App.session = { qids: Engine.shuffle(bad), idx: 0, responses: {}, done: {}, feedback: s.feedback, finished: false };
      run(main);
    };
  }

  App.views.practice = (main, parts, params) => (parts[0] === 'run' ? run(main) : setup(main, params));
})();
