/* Renders one question of any type. Shared by practice and mock views.
   QuizRenderer.render(el, q, { response, locked, showResult, onChange(resp), onSubmit(resp), submitLabel, number, total })
   - single: response = index; onChange fires on click.
   - multi/order/match: response built locally, onChange fires on every change; onSubmit (if given) shows a "Comprobar" button. */
(function () {
  'use strict';
  const { esc } = App;
  const TYPE_LABEL = { single: 'Opción múltiple', multi: 'Respuesta múltiple', order: 'Ordenar · formato de estudio', match: 'Emparejar · formato de estudio' };

  function hashSeed(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 13), 1103515245) + 12345) >>> 0) / 4294967296; }

  function render(el, q, opts = {}) {
    let resp = opts.response !== undefined ? clone(opts.response) : undefined;
    const locked = !!opts.locked;
    const show = !!opts.showResult;
    const correct = show ? Engine.grade(q, resp) : null;
    const flagged = App.isFlagged(q.id);

    const head = `<div class="q-meta">
        <span class="chip d${q.d}">${App.domainShort(q.d)} · ${esc(q.task || '')}</span>
        <span class="chip ghost" ${Engine.isExamType(q) ? '' : 'title="Este formato ya no aparece en el examen (guía v1.2). Sirve para afianzar conceptos."'}>${TYPE_LABEL[q.type]}</span>
        ${opts.number ? `<span class="q-num">${opts.number}${opts.total ? ' / ' + opts.total : ''}</span>` : ''}
        <button class="flag ${flagged ? 'on' : ''}" title="Marcar para repasar" data-flag>${flagged ? '★' : '☆'}</button>
      </div>
      <div class="q-stem">${esc(q.q)}</div>`;

    let body = '';
    if (q.type === 'single' || q.type === 'multi') {
      const sel = q.type === 'single' ? (resp === undefined ? [] : [resp]) : (resp || []);
      const ans = Array.isArray(q.a) ? q.a : [q.a];
      body = `<div class="opts ${q.type}">` + q.o.map((o, i) => {
        let cls = sel.includes(i) ? 'sel' : '';
        if (show) { if (ans.includes(i)) cls += ' ok'; else if (sel.includes(i)) cls += ' bad'; }
        const mark = q.type === 'multi' ? `<span class="box">${sel.includes(i) ? '☑' : '☐'}</span>` : `<span class="letter">${'ABCDEF'[i]}</span>`;
        return `<button class="opt ${cls}" data-i="${i}" ${locked ? 'disabled' : ''}>${mark}<span>${esc(o)}</span></button>`;
      }).join('') + '</div>';
      if (q.type === 'multi') body += `<div class="hint">Selecciona ${ans.length}.</div>`;
    } else if (q.type === 'order') {
      const arrangement = resp || Engine.shuffle(q.o.map((_, i) => i), hashSeed(q.id));
      body = `<ol class="order-list">` + arrangement.map((idx, pos) => {
        let cls = '';
        if (show) cls = q.a[pos] === idx ? 'ok' : 'bad';
        return `<li class="${cls}"><span class="txt">${esc(q.o[idx])}</span>${locked ? '' : `<span class="mv"><button data-up="${pos}" ${pos === 0 ? 'disabled' : ''}>▲</button><button data-down="${pos}" ${pos === arrangement.length - 1 ? 'disabled' : ''}>▼</button></span>`}</li>`;
      }).join('') + '</ol>';
      if (show && !correct) body += `<div class="correct-seq"><b>Orden correcto:</b><ol>${q.a.map(i => `<li>${esc(q.o[i])}</li>`).join('')}</ol></div>`;
      if (!locked && resp === undefined) body += `<div class="hint">Ordena con ▲▼ y luego confirma (si no tocas nada, la pregunta queda sin responder).</div>`;
      el._arr = arrangement;
    } else if (q.type === 'match') {
      const r = resp || q.o.map(() => null);
      body = `<div class="match">` + q.o.map((o, i) => {
        let cls = '';
        if (show) cls = r[i] === q.a[i] ? 'ok' : 'bad';
        return `<div class="mrow ${cls}"><div class="ml">${esc(o)}</div><select data-m="${i}" ${locked ? 'disabled' : ''}>
          <option value="">— elegir —</option>${q.m.map((m, j) => `<option value="${j}" ${r[i] === j ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select>
          ${show && r[i] !== q.a[i] ? `<div class="mfix">✔ ${esc(q.m[q.a[i]])}</div>` : ''}</div>`;
      }).join('') + '</div>';
    }

    let foot = '';
    if (!locked && opts.onSubmit && q.type !== 'single') {
      foot = `<div class="q-actions"><button class="btn primary" data-submit>${opts.submitLabel || 'Comprobar'}</button></div>`;
    }
    let result = '';
    if (show) {
      const sec = App.sectionById.get(q.ref);
      result = `<div class="result ${correct ? 'ok' : 'bad'}">
        <div class="verdict">${correct ? '✅ Correcto' : resp === undefined ? '⚪ Sin responder' : '❌ Incorrecto'}</div>
        <div class="expl">${q.e}</div>
        ${sec ? `<a class="ref" href="#/study/${esc(sec.id)}">📚 Repasar: ${esc(sec.title)}</a>` : ''}
      </div>`;
    }

    el.innerHTML = `<div class="question">${head}${body}${foot}${result}</div>`;

    el.querySelector('[data-flag]').onclick = () => {
      const on = App.toggleFlag(q.id);
      const b = el.querySelector('[data-flag]');
      b.classList.toggle('on', on); b.textContent = on ? '★' : '☆';
      if (opts.onFlag) opts.onFlag(on);
    };
    if (locked) return;

    const rerender = () => render(el, q, { ...opts, response: resp });
    // an emptied multi or an all-blank match counts as unanswered
    const changed = () => { if (Array.isArray(resp) && (resp.length === 0 || resp.every(x => x === null))) resp = undefined; if (opts.onChange) opts.onChange(clone(resp)); rerender(); };

    App.$$('.opt', el).forEach(b => b.onclick = () => {
      const i = Number(b.dataset.i);
      if (q.type === 'single') {
        resp = i;
        if (opts.onChange) opts.onChange(resp);
        if (opts.onSubmit) opts.onSubmit(resp); else rerender();
        return;
      }
      resp = resp ? resp.slice() : [];
      resp = resp.includes(i) ? resp.filter(x => x !== i) : resp.concat(i);
      changed();
    });
    App.$$('[data-up],[data-down]', el).forEach(b => b.onclick = () => {
      const arr = el._arr.slice();
      const pos = Number(b.dataset.up ?? b.dataset.down);
      const to = b.dataset.up !== undefined ? pos - 1 : pos + 1;
      [arr[pos], arr[to]] = [arr[to], arr[pos]];
      resp = arr; changed();
    });
    App.$$('select[data-m]', el).forEach(s => s.onchange = () => {
      resp = resp ? resp.slice() : q.o.map(() => null);
      resp[Number(s.dataset.m)] = s.value === '' ? null : Number(s.value);
      changed();
    });
    const sub = el.querySelector('[data-submit]');
    if (sub) sub.onclick = () => {
      if (q.type === 'order' && resp === undefined) { resp = el._arr.slice(); if (opts.onChange) opts.onChange(clone(resp)); }
      opts.onSubmit(clone(resp));
    };
    // In mock mode (no onSubmit) an untouched order question can be confirmed explicitly
    if (!opts.onSubmit && q.type === 'order' && resp === undefined) {
      const c = document.createElement('div');
      c.className = 'q-actions';
      c.innerHTML = '<button class="btn" data-confirm>Confirmar este orden</button>';
      el.querySelector('.question').appendChild(c);
      c.querySelector('button').onclick = () => { resp = el._arr.slice(); changed(); };
    }
  }

  function clone(v) { return Array.isArray(v) ? v.slice() : v; }
  window.QuizRenderer = { render };
})();
