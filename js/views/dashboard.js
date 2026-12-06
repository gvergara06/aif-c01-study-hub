/* Dashboard: countdown, 5-day plan ("Hoy toca"), domain accuracy, weak topics, quick stats. */
(function () {
  'use strict';
  const { esc } = App;

  const PLAN = [
    { day: 1, title: 'Diagnóstico + D3 Aplicaciones de FM (28%)', items: [
      ['Simulacro diagnóstico (modo estudio, 65 preguntas)', '#/mock'],
      ['Leer D3: selección de modelos, RAG, prompting, personalización, agentes, evaluación', '#/study'],
      ['Practicar D3 (40 preguntas, corrección inmediata)', '#/practice?d=3&n=40'],
      ['Flashcards D3', '#/cards?d=3&only=pending'] ] },
    { day: 2, title: 'D2 IA Generativa (24%) + D1 Fundamentos ML (20%)', items: [
      ['Leer D2 y D1 (conceptos, ciclo de vida, métricas, servicios)', '#/study'],
      ['Practicar D2 (35 preguntas)', '#/practice?d=2&n=40'],
      ['Practicar D1 (35 preguntas, en bloque)', '#/practice?d=1&n=40&feedback=block'],
      ['Flashcards pendientes', '#/cards?only=pending'] ] },
    { day: 3, title: 'D4 IA Responsable + D5 Seguridad y Gobernanza (14% + 14%)', items: [
      ['Leer D4 y D5 (Guardrails, Clarify, A2I, IAM, Macie, PrivateLink, gobernanza)', '#/study'],
      ['Practicar D4 y D5 (50 preguntas)', '#/practice?d=4&n=all'],
      ['Simulacro fijo 2 (modo examen, 90 min)', '#/mock'],
      ['Repasar falladas del simulacro', '#/practice?mode=wrong'] ] },
    { day: 4, title: 'Puntos débiles', items: [
      ['Revisar "Temas débiles" en esta página y practicar cada uno', '#/'],
      ['Practicar solo falladas (en bloque)', '#/practice?mode=wrong&feedback=block&n=40'],
      ['Simulacro fijo 3 (modo examen, 90 min)', '#/mock'],
      ['Flashcards difíciles', '#/cards?only=hard'] ] },
    { day: 5, title: 'Víspera: repaso ligero y descanso', items: [
      ['Trampas y tips de examen', '#/study/x-traps'],
      ['Pares que se confunden', '#/study/x-confusables'],
      ['Simulacro aleatorio (mañana) — meta ≥ 80%', '#/mock'],
      ['Flashcards pendientes y a descansar 😴', '#/cards?only=pending'] ] },
  ];

  App.views.dashboard = main => {
    const st = App.state;
    const qs = App.data.questions;
    const ds = Engine.domainStats(st.answers, qs);
    const weak = Engine.weakTags(st.answers, qs, 6);
    const left = App.daysLeft();
    const answered = Object.keys(st.answers).filter(id => App.qById.has(id)).length;
    const correct = Object.entries(st.answers).filter(([id, a]) => App.qById.has(id) && a.last).length;
    const mastered = Object.entries(st.cards).filter(([, c]) => c.box >= 4).length;
    const exams = st.mocks.filter(m => m.mode === 'exam');
    const lastExam = exams[exams.length - 1];
    const wrongN = App.filterQuestions({ mode: 'wrong' }).length;
    let today = left == null ? (st.prefs.planDay || 1) : Math.min(5, Math.max(1, 5 - left + 1));
    if (left != null && left < 0) today = 5;
    const planDone = st.prefs.planDone || {};

    main.innerHTML = `
      <section class="hero">
        <div>
          <h1>Hub de Estudio <span>AWS Certified AI Practitioner (AIF-C01)</span></h1>
          <p>65 preguntas (50 puntúan + 15 no puntúan) · 90 min · aprobación 700/1000 · sin penalización por adivinar · tipos (guía v1.2): opción múltiple y respuesta múltiple.</p>
        </div>
        <div class="countdown">
          ${left == null ? '<div class="cd-n">¿Fecha?</div>' : left > 0 ? `<div class="cd-n">${left}</div><div>día${left === 1 ? '' : 's'} para el examen</div>` : left === 0 ? '<div class="cd-n">HOY</div><div>¡Éxito! 💪</div>' : '<div class="cd-n">✓</div><div>examen pasado</div>'}
          <input type="date" id="examDate" value="${esc(st.examDate || '')}" title="Fecha del examen">
        </div>
      </section>

      <div class="stats4">
        <div><b>${answered}<small>/${qs.length}</small></b><span>preguntas vistas</span></div>
        <div><b>${App.pct(correct, answered)}%</b><span>acierto (último intento)</span></div>
        <div><b>${lastExam ? lastExam.pct + '%' : '–'}</b><span>último simulacro (examen)</span></div>
        <div><b>${mastered}<small>/${App.data.cards.length}</small></b><span>flashcards dominadas</span></div>
      </div>

      <section class="card">
        <div class="row between"><h2>📅 Plan de 5 días · Hoy toca: Día ${today}</h2>
          ${left == null ? `<select id="planDay">${[1, 2, 3, 4, 5].map(d => `<option ${d === today ? 'selected' : ''} value="${d}">Día ${d}</option>`).join('')}</select>` : ''}</div>
        <div class="plan">${PLAN.map(p => `
          <details class="pday ${p.day === today ? 'today' : ''}" ${p.day === today ? 'open' : ''}>
            <summary><b>Día ${p.day}</b> · ${esc(p.title)} <span class="muted small">${p.items.filter((_, k) => planDone[p.day + '-' + k]).length}/${p.items.length}</span></summary>
            <ul>${p.items.map(([t, href], k) => `<li><label><input type="checkbox" data-plan="${p.day}-${k}" ${planDone[p.day + '-' + k] ? 'checked' : ''}> ${esc(t)}</label> <a href="${href}" class="go">Ir →</a></li>`).join('')}</ul>
          </details>`).join('')}</div>
        <p class="muted small">Meta: 3 simulacros en modo examen ≥ 80% antes del día del examen.</p>
      </section>

      <section class="card">
        <h2>📊 Acierto por dominio</h2>
        <div class="bars">${[1, 2, 3, 4, 5].map(d => {
          const s = ds[d]; const p = s.pct == null ? 0 : s.pct;
          const tot = qs.filter(q => q.d === d).length;
          return `<a class="bar" href="#/practice?d=${d}"><div class="bl">${esc(App.domainName(d))} <small class="muted">${Math.round(Engine.WEIGHTS[d] * 100)}%</small></div>
            <div class="bt"><div class="bf ${s.pct == null ? '' : p >= 80 ? 'ok' : p >= 70 ? 'mid' : 'bad'}" style="width:${p}%"></div></div>
            <div class="bv">${s.pct == null ? '–' : p + '%'} <small>(${s.answered}/${tot})</small></div></a>`;
        }).join('')}</div>
      </section>

      <section class="card">
        <h2>🎯 Temas débiles</h2>
        ${weak.length ? `<div class="chips">${weak.map(w => `<a class="pill bad" href="#/practice?tag=${encodeURIComponent(w.tag)}&n=all">${esc(w.tag)} · ${w.pct}% <small>(${w.n})</small></a>`).join('')}</div>`
          : '<p class="muted">Responde algunas preguntas y aquí aparecerán los temas con menor acierto.</p>'}
        <div class="row gap">
          <a class="btn ${wrongN ? 'primary' : ''}" href="#/practice?mode=wrong">Repasar falladas (${wrongN})</a>
          <a class="btn" href="#/practice?mode=flagged">Marcadas ★ (${Object.keys(st.flagged).length})</a>
          <a class="btn" href="#/practice?mode=new">Nuevas</a>
        </div>
      </section>`;

    App.$('#examDate').onchange = e => { st.examDate = e.target.value || null; App.save(); App.render(); };
    const pd = App.$('#planDay');
    if (pd) pd.onchange = e => { st.prefs.planDay = Number(e.target.value); App.save(); App.render(); };
    App.$$('[data-plan]').forEach(cb => cb.onchange = () => {
      st.prefs.planDone = st.prefs.planDone || {};
      if (cb.checked) st.prefs.planDone[cb.dataset.plan] = 1; else delete st.prefs.planDone[cb.dataset.plan];
      App.save();
    });
  };
})();
