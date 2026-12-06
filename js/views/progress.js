/* Progress: mock history, per-domain table, export / import / reset. */
(function () {
  'use strict';
  const { esc } = App;

  App.views.progress = main => {
    const st = App.state;
    const qs = App.data.questions;
    const ds = Engine.domainStats(st.answers, qs);
    const mocks = st.mocks.slice().reverse();
    main.innerHTML = `
      <h1>📈 Avance</h1>
      ${App.store.persistent ? '<p class="muted">Tu avance se guarda automáticamente en este navegador. Para usarlo en otro dispositivo, exporta el archivo y luego impórtalo allá.</p>' : '<p class="banner">El navegador no permite guardar: exporta antes de cerrar.</p>'}
      <section class="card">
        <h2>💾 Respaldo</h2>
        <div class="row gap wrap">
          <button class="btn primary" id="exp">⬇ Exportar avance</button>
          <label class="btn">⬆ Importar avance<input type="file" id="imp" accept="application/json,.json" hidden></label>
          <button class="btn danger" id="rst">Reiniciar todo</button>
        </div>
        <div id="impmsg"></div>
      </section>
      <section class="card">
        <h2>Por dominio</h2>
        <div class="table-wrap"><table class="tbl"><thead><tr><th>Dominio</th><th>Peso</th><th>Banco</th><th>Vistas</th><th>Acierto</th></tr></thead><tbody>
        ${[1, 2, 3, 4, 5].map(d => `<tr><td>${esc(App.domainName(d))}</td><td>${Math.round(Engine.WEIGHTS[d] * 100)}%</td><td>${qs.filter(q => q.d === d).length}</td><td>${ds[d].answered}</td><td>${ds[d].pct == null ? '–' : ds[d].pct + '%'}</td></tr>`).join('')}
        </tbody></table></div>
      </section>
      <section class="card">
        <h2>Historial de simulacros</h2>
        ${mocks.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Tipo</th><th>Modo</th><th>Puntaje</th>${[1, 2, 3, 4, 5].map(d => `<th>D${d}</th>`).join('')}<th></th></tr></thead><tbody>
          ${mocks.map(m => `<tr><td>${App.fmtDate(m.date)}</td><td>${m.fixed ? 'Fijo ' + m.fixed : 'Aleatorio'}</td><td>${m.mode === 'exam' ? 'Examen' : 'Estudio'}</td>
            <td class="${m.pct >= 70 ? 'okc' : 'badc'}"><b>${m.pct}%</b></td>
            ${[1, 2, 3, 4, 5].map(d => `<td>${m.byDomain[d] && m.byDomain[d].total ? App.pct(m.byDomain[d].ok, m.byDomain[d].total) + '%' : '–'}</td>`).join('')}
            <td>${m.review ? `<a href="#/mock/review/${m.id}">Revisar</a>` : ''}</td></tr>`).join('')}
          </tbody></table></div>` : '<p class="muted">Aún no hay simulacros.</p>'}
      </section>`;

    App.$('#exp').onclick = () => {
      const blob = new Blob([App.store.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `aif-c01-progreso-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    App.$('#imp').onchange = e => {
      const file = e.target.files[0]; if (!file) return;
      const r = new FileReader();
      r.onload = () => {
        if (!confirm('Importar reemplazará el avance actual de este navegador. ¿Continuar?')) return;
        const res = App.store.importJSON(String(r.result));
        const msg = App.$('#impmsg');
        if (res.ok) { App.toast('✅ Avance importado'); App.render(); }
        else msg.innerHTML = `<p class="banner">❌ ${esc(res.error)} Tu avance actual no se modificó.</p>`;
      };
      r.readAsText(file);
      e.target.value = '';
    };
    App.$('#rst').onclick = () => {
      if (confirm('¿Borrar TODO el avance (respuestas, flashcards, simulacros)? Considera exportar antes.')) { App.store.reset(); App.toast('Avance reiniciado'); App.render(); }
    };
  };
})();
