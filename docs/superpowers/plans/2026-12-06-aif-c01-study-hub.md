# Hub de Estudio AIF-C01 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio estático en GitHub Pages para preparar AIF-C01 en 5 días: banco de preguntas, simulacros, flashcards con repetición espaciada, material de estudio y avance persistente.

**Architecture:** SPA sin build: `index.html` carga `js/engine.js` (lógica pura, testeable en Node), `js/store.js` (localStorage), `data/*.js` (contenido registrado en `window.AIF`) y `js/app.js` + `js/views/*.js` (router por hash y vistas DOM). Contenido como scripts (no JSON+fetch) para que funcione también en `file://`.

**Tech Stack:** HTML/CSS/JS vanilla (ES2020, sin dependencias), Node 26 `node:test` para tests, GitHub Pages (rama `main`, raíz).

**Spec:** `docs/superpowers/specs/2026-12-06-aif-c01-study-hub-design.md`

## Global Constraints
- Preguntas y anverso de flashcards en **inglés**; explicaciones/reverso en **español neutro** (sin voseo).
- Sin nombres propios de personas en el contenido; sin el PDF de Maarek en el repo.
- Pesos por dominio: D1 20%, D2 24%, D3 28%, D4 14%, D5 14% → simulacro de 65 = 13/16/18/9/9.
- Simulacro: 65 preguntas, 90 min, aprobación 70% (equivalente aprox. a 700/1000).
- Tipos de pregunta: `single`, `multi`, `order`, `match`; calificación todo-o-nada.
- Clave localStorage: `aif-c01-hub-v1`; el estado lleva `version: 1`.
- Volumen fase 2: ~300 preguntas totales, ~150 flashcards, 3 simulacros fijos de 65.
- URL: `https://gvergara06.github.io/aif-c01-study-hub/`.

## Review Focus
- Importar un JSON inválido o de otra app → no se borra el avance actual; se muestra error.
- Recargar la página con un simulacro en curso → se reanuda con el tiempo restante correcto.
- localStorage no disponible (Safari privado / cuota) → la app funciona en memoria y avisa.
- Contenido actualizado que elimina/renombra IDs → el avance de IDs desconocidos se ignora sin errores.
- Dominio con menos preguntas que su cuota en el simulacro → se completa con otros dominios hasta 65.

---

## Esquema de datos (compartido por todas las tareas)

```js
// Question
{ id:"d3-042", d:3, task:"3.1", type:"single"|"multi"|"order"|"match",
  q:"English stem", o:["opt A", ...],        // order: items en orden aleatorio; match: prompts izquierdos
  m:["right 1", ...],                          // solo match: opciones derechas
  a: 2 | [0,3] | [2,0,1] | [1,0,2],            // single: índice; multi: índices (orden indiferente);
                                               // order: índices de o en orden correcto; match: a[i] = índice en m para o[i]
  e:"Explicación en español (HTML simple permitido)", tags:["rag","bedrock"],
  ref:"d3-rag", mock:null|1|2|3, src:"migrated"|"new" }
// Flashcard
{ id:"fc-d2-010", d:2, front:"English term/question", back:"Respuesta en español", tags:[] }
// Study section
{ id:"d3-rag", d:3, title:"…", html:"…" }
```
Registro: `AIF.addQuestions(arr)`, `AIF.addCards(arr)`, `AIF.addSections(arr)` definidos en `data/_registry.js` (cargado primero).

---

### Task 1: Motor de lógica pura + tests

**Files:**
- Create: `js/engine.js` (UMD: `window.Engine` en browser, `module.exports` en Node), `tests/engine.test.js`, `package.json` (`"test": "node --test tests/"`)

**Interfaces:**
- Produces:
  - `grade(q, response) -> boolean` (response: number | number[]; multi compara como conjunto; order/match comparan arreglo exacto)
  - `mockQuotas(size=65) -> {1:13,2:16,3:18,4:9,5:9}` (redondeo con mayor resto)
  - `buildMock(questions, {size=65, rng=Math.random, fixed=null}) -> Question[]` (si `fixed` = 1..3 devuelve las de `mock===fixed`; si no, aleatorio por cuota, rellena faltantes desde otros dominios, sin duplicados)
  - `domainStats(answers, questions) -> {1:{answered,correct,pct},…}` (answers: `{[qid]:{last:boolean, n, ok}}`, ignora qids desconocidos)
  - `weakTags(answers, questions, n=5) -> [{tag, pct, n}]` (mínimo 2 respuestas por tag, menor pct primero)
  - `srsNext(state|undefined, rating:"again"|"hard"|"good", now:number) -> {box, due}` intervalos por box `[0, 10m, 1h, 8h, 1d, 3d]`; again→box 1, hard→max(1, box), good→min(5, box+1)
  - `validateQuestion(q) -> string[]` (errores; vacío = válida)
  - `shuffle(arr, rng) -> arr` (copia)

- [ ] **Step 1: Write failing tests** en `tests/engine.test.js`: `grade` para los 4 tipos (multi `[3,0]` vs a `[0,3]` → true; multi parcial `[0]` → false; order exacto/inexacto; match); `mockQuotas(65)` deepEqual `{1:13,2:16,3:18,4:9,5:9}`; `buildMock` con banco completo → 65 sin duplicados y cuotas exactas; con D4 de solo 3 preguntas → igual 65; `domainStats` ignora qid `"zz-999"`; `srsNext(undefined,"good",0)` → `{box:1, due:600000}`; `srsNext({box:5},"good",0).box===5`; `validateQuestion` rechaza single con `a` fuera de rango, multi con <2 correctas, match con `m` faltante, `d` fuera de 1..5.
- [ ] **Step 2:** `npm test` → FAIL (módulo inexistente).
- [ ] **Step 3:** Implementar `js/engine.js` con las firmas anteriores.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: engine logic with tests`.

### Task 2: Store (persistencia, export/import)

**Files:** Create `js/store.js`, `tests/store.test.js`

**Interfaces:**
- Consumes: nada.
- Produces: `Store.create(storage = globalThis.localStorage)` → `{ state, save(), exportJSON() -> string, importJSON(str) -> {ok, error?}, reset(), persistent:boolean }`. Estado: `{version:1, examDate:null|"YYYY-MM-DD", answers:{}, flagged:{}, cards:{}, mocks:[{id, date, mode, score, total, byDomain}], activeMock:null|{qids, responses, flagged, startedAt, durationMs, fixed, mode:"exam"|"study"}}`.

- [ ] **Step 1: Failing tests** con un storage falso: round-trip export→import conserva `answers`; `importJSON("{bad")` → `{ok:false}` y estado intacto; `importJSON('{"foo":1}')` (sin `version`) → `{ok:false}`; storage que lanza en `setItem` → `persistent===false` y `save()` no lanza.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar (merge con defaults al cargar para tolerar campos faltantes).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: progress store with export/import`.

### Task 3: Migración del contenido original

**Files:** Create `data/_registry.js`, `data/questions-migrated.js`, `data/cards-migrated.js`, `data/study-migrated.js`, `tests/data.test.js`

**Interfaces:**
- Consumes: esquema de datos; `validateQuestion`.
- Produces: datos registrados; test de datos reutilizado por la fase 2.

- [ ] **Step 1: Failing test** `tests/data.test.js`: carga todos `data/*.js` en un `vm` con `window.AIF` del registry; afirma 0 errores de `validateQuestion`, IDs únicos de preguntas y cards, todo `ref` existe en las secciones, todo `d` en 1..5.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Extraer de `/tmp/aif_extract/m0..m8.html` (decodificados del HTML original): 43 preguntas + 65 del simulacro (deduplicar), 63 flashcards, cheat sheet y guías. Traducir enunciados/opciones al inglés, dejar explicaciones en español, quitar el nombre propio y los textos "fallaste" → "error frecuente". `src:"migrated"`. Las del simulacro original quedan con `mock:1`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: migrate original hub content`.

### Task 4: Shell UI, router y vistas

**Files:** Create `index.html`, `css/styles.css`, `js/app.js`, `js/views/dashboard.js`, `js/views/study.js`, `js/views/cards.js`, `js/views/practice.js`, `js/views/mock.js`, `js/views/progress.js`, `js/views/quiz-renderer.js`

**Interfaces:**
- Consumes: `Engine.*`, `Store.create()`, `window.AIF`.
- Produces: rutas `#/`, `#/study`, `#/study/:id`, `#/cards`, `#/practice?d=&mode=all|wrong|flagged|new`, `#/mock`, `#/mock/run`, `#/mock/review/:idx`, `#/progress`. `QuizRenderer.render(el, q, {onAnswer(response), showResult:boolean})` compartido por práctica y simulacro.

- [ ] **Step 1:** `index.html` con nav (Dashboard, Estudio, Flashcards, Práctica, Simulacros, Avance), carga scripts en orden: registry → data → engine → store → views → app. Paleta navy `#232f3e` / orange `#ff9900`, modo oscuro por `prefers-color-scheme`, responsive móvil.
- [ ] **Step 2:** Dashboard: cuenta regresiva (fecha editable, guardada en `examDate`), plan 5 días (contenido del spec: D1 diagnóstico+D3, D2 D2+D1, D3 D4+D5+mock 2, D4 débiles+mock 3, D5 repaso ligero) con botón "Hoy toca", barras por dominio, `weakTags` con enlace a práctica filtrada, banner si `persistent===false`.
- [ ] **Step 3:** Práctica, con selector `feedback=instant|block`:
  - `instant` (por defecto): tras responder muestra correcto/incorrecto, la explicación, el enlace "Repasar en el cheat sheet" (`ref`) y el botón marcar.
  - `block`: bloque de 10 o 20 preguntas sin feedback y luego pantalla de revisión del bloque con explicaciones.
  - En ambos casos guarda en `answers`.
- [ ] **Step 4:** Simulacro, con `mode=exam|study`:
  - `exam`: sin feedback, como el examen real.
  - `study`: corrección inmediata como en práctica, con timer opcional, y no cuenta para el historial "oficial", sino que se registra con `mode:"study"`.
  - Elegir aleatorio o fijo 1–3.
  - Timer persistente (`activeMock.startedAt + durationMs - Date.now()`).
  - Navegación entre preguntas, marcar para revisión y envío automático al llegar a 0.
  - Resultados por dominio, revisión con explicaciones e historial en `mocks` (cada entrada con `mode`).
- [ ] **Step 5:** Flashcards: voltear (clic/espacio), botones Otra vez/Dudoso/Lo sé → `srsNext`, filtros por dominio y "pendientes" (`due <= now`).
- [ ] **Step 6:** Avance: exportar (descarga `aif-c01-progreso-YYYY-MM-DD.json`), importar (input file, muestra error de `importJSON`), reiniciar con confirmación, historial de simulacros.
- [ ] **Step 7: Verificación manual** con `python3 -m http.server` y abriendo `index.html` directo: responder 3 preguntas, recargar → persisten; iniciar simulacro, recargar → timer continúa; importar `{bad` → error y avance intacto.
- [ ] **Step 8:** Commit `feat: study hub UI`.

### Task 5: Publicación en GitHub Pages

**Files:** Create `README.md`, `.gitignore` (`*.pdf`, `node_modules/`, `.DS_Store`), `.nojekyll`

- [ ] **Step 1:** `gh repo create gvergara06/aif-c01-study-hub --public --source . --push`
- [ ] **Step 2:** `gh api -X POST repos/gvergara06/aif-c01-study-hub/pages -f "source[branch]=main" -f "source[path]=/"`
- [ ] **Step 3:** Verificar `curl -sI https://gvergara06.github.io/aif-c01-study-hub/` → `200` (puede tardar 1–2 min).

### Task 6 (fase 2): Contenido nuevo por dominio (paralelizable, D3 y D2 primero)

**Files:** Create `data/questions-d{1..5}.js`, `data/cards-d{1..5}.js`, `data/study-d{1..5}.js`, `data/study-extra.js` (servicios↔casos de uso, pares confundibles, trampas y tips, glosario EN↔ES)

- Cuotas nuevas aprox.: D1 45, D2 50, D3 60, D4 30, D5 30 preguntas (≥15% multi, ≥5% order, ≥5% match); ~20–35 flashcards por dominio.
- Fuentes: `/tmp/aif_extract/slides.txt` (slides Maarek v20), guía oficial (tareas 1.1–5.2 y servicios dentro/fuera del alcance), tips públicos.
- Asignar `mock:2` y `mock:3` a 65 preguntas cada uno respetando 13/16/18/9/9.
- [ ] **Step 1:** Por dominio, generar archivos de datos; `npm test` → PASS.
- [ ] **Step 2:** Revisión de exactitud independiente por dominio (servicio correcto, distractores plausibles pero incorrectos, nombres actuales: SageMaker AI, Amazon Q Developer, Amazon Quick); corregir.
- [ ] **Step 3:** `npm test` → PASS; commit `content: domain N questions, cards and study` y push (Pages se actualiza solo).
