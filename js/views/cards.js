/* Flashcards with simple spaced repetition (Engine.srsNext). State in state.cards[id] = {box, due}. */
(function () {
  'use strict';
  const { esc } = App;
  let keyHandler = null;

  function stats(cards) {
    const st = App.state.cards; const now = Date.now();
    let fresh = 0, due = 0, learning = 0, mastered = 0;
    cards.forEach(c => {
      const s = st[c.id];
      if (!s) { fresh++; return; }
      if (s.due <= now) due++;
      if (s.box >= 4) mastered++; else learning++;
    });
    return { fresh, due, learning, mastered };
  }

  App.views.cards = (main, parts, params) => {
    const prefs = App.state.prefs;
    const f = { d: params.d ?? prefs.cardsD ?? '', only: params.only ?? prefs.cardsOnly ?? 'pending' };
    const all = App.data.cards;
    const pool = () => {
      const now = Date.now(); const st = App.state.cards;
      let c = all.filter(x => !f.d || x.d === Number(f.d));
      if (f.only === 'pending') c = c.filter(x => !st[x.id] || st[x.id].due <= now);
      if (f.only === 'hard') c = c.filter(x => st[x.id] && (st[x.id].last === 'again' || st[x.id].last === 'hard' || (!st[x.id].last && st[x.id].box === 0)));
      // due ones first, then new
      return c.sort((a, b) => ((st[a.id] ? st[a.id].due : Infinity) - (st[b.id] ? st[b.id].due : Infinity))) ;
    };
    let deck = [];
    let i = 0, flipped = false;

    function rebuild() {
      const p = pool();
      const dueOnes = p.filter(x => App.state.cards[x.id]);
      const newOnes = Engine.shuffle(p.filter(x => !App.state.cards[x.id]));
      deck = dueOnes.concat(newOnes);
      i = 0; flipped = false;
    }

    function draw() {
      const s = stats(all.filter(x => !f.d || x.d === Number(f.d)));
      const c = deck[i];
      main.innerHTML = `
        <h1>🎴 Flashcards</h1>
        <div class="row gap wrap">
          <select id="c-d"><option value="">Todos los dominios</option>${[1, 2, 3, 4, 5].map(d => `<option value="${d}" ${f.d == d ? 'selected' : ''}>${esc(App.domainName(d))}</option>`).join('')}</select>
          <select id="c-only">
            <option value="pending" ${f.only === 'pending' ? 'selected' : ''}>Pendientes (nuevas + vencidas)</option>
            <option value="all" ${f.only === 'all' ? 'selected' : ''}>Todas</option>
            <option value="hard" ${f.only === 'hard' ? 'selected' : ''}>Difíciles (Otra vez / Dudoso)</option>
          </select>
        </div>
        <div class="stats4">
          <div><b>${s.fresh}</b><span>nuevas</span></div><div><b>${s.due}</b><span>vencidas</span></div>
          <div><b>${s.learning}</b><span>aprendiendo</span></div><div><b>${s.mastered}</b><span>dominadas</span></div>
        </div>
        ${c ? `
        <div class="fc ${flipped ? 'flipped' : ''}" id="fc" tabindex="0">
          <div class="fc-in">
            <div class="fc-face front"><span class="chip d${c.d}">${App.domainShort(c.d)}</span><div class="fc-text">${esc(c.front)}</div><div class="muted small">Toca o pulsa espacio para voltear</div></div>
            <div class="fc-face back"><span class="chip d${c.d}">${App.domainShort(c.d)}</span><div class="fc-text">${c.back}</div></div>
          </div>
        </div>
        <div class="muted center">${i + 1} / ${deck.length}</div>
        <div class="rate ${flipped ? '' : 'hidden'}">
          <button class="btn danger" data-r="again">1 · Otra vez</button>
          <button class="btn warnb" data-r="hard">2 · Dudoso</button>
          <button class="btn okb" data-r="good">3 · Lo sé</button>
        </div>
        <div class="navrow"><button class="btn ghost" id="c-prev" ${i === 0 ? 'disabled' : ''}>← Anterior</button><button class="btn ghost" id="c-skip">Saltar →</button></div>`
        : `<div class="card center"><p>🎉 No hay tarjetas pendientes con este filtro.</p><button class="btn" id="c-allbtn">Ver todas</button></div>`}`;

      App.$('#c-d').onchange = e => { f.d = e.target.value; prefs.cardsD = f.d; App.save(); rebuild(); draw(); };
      App.$('#c-only').onchange = e => { f.only = e.target.value; prefs.cardsOnly = f.only; App.save(); rebuild(); draw(); };
      const allb = App.$('#c-allbtn'); if (allb) allb.onclick = () => { f.only = 'all'; prefs.cardsOnly = 'all'; App.save(); rebuild(); draw(); };
      if (!c) return;
      App.$('#fc').onclick = () => { flipped = !flipped; draw(); };
      App.$$('[data-r]').forEach(b => b.onclick = e => { e.stopPropagation(); rate(b.dataset.r); });
      App.$('#c-prev').onclick = () => { i--; flipped = false; draw(); };
      App.$('#c-skip').onclick = () => { next(); };
    }
    function next() { i++; flipped = false; if (i >= deck.length) { rebuild(); } draw(); }
    function rate(r) {
      const c = deck[i]; if (!c) return;
      App.state.cards[c.id] = Engine.srsNext(App.state.cards[c.id], r, Date.now());
      App.save();
      if (r === 'again') deck.push(c); // see it again in this session
      next();
    }

    rebuild(); draw();
    if (keyHandler) document.removeEventListener('keydown', keyHandler);
    keyHandler = e => {
      if (['SELECT', 'INPUT', 'BUTTON', 'A'].includes(e.target.tagName) && e.key === ' ') return;
      if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
      if (e.key === ' ') { e.preventDefault(); flipped = !flipped; draw(); }
      else if (flipped && e.key === '1') rate('again');
      else if (flipped && e.key === '2') rate('hard');
      else if (flipped && e.key === '3') rate('good');
      else if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', keyHandler);
    App.onLeave(() => { document.removeEventListener('keydown', keyHandler); keyHandler = null; });
  };
})();
