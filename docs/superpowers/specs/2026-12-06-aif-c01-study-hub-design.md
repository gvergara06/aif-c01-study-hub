# Diseño — Hub de Estudio AIF-C01 (GitHub Pages)

Fecha: 2026-12-06 · Examen: en ~5 días · Idioma del examen: inglés

## Intención
Sitio de estudio personal para aprobar AWS Certified AI Practitioner (AIF-C01) en 5 días,
con enfoque *practice-first*: preguntar → revisar error → leer solo lo fallado.

## Objetivos
- Publicado en `https://gvergara06.github.io/aif-c01-study-hub/` (repo público).
- Avance persistente en `localStorage` + exportar/importar JSON + reiniciar.
- Dashboard: cuenta regresiva (fecha configurable), plan de 5 días con "Hoy toca…",
  % acierto por dominio (pesos oficiales D1 20 / D2 24 / D3 28 / D4 14 / D5 14), puntos débiles.
- Banco ~300 preguntas en inglés con explicación en español; tipos: single, multiple,
  más ordering/matching solo como formato de estudio en Práctica (los simulacros usan solo single/multi). Cada pregunta: dominio, tarea oficial (p. ej. 3.1), tags, referencia
  a sección del cheat sheet.
- Modos: práctica por dominio, solo falladas, marcadas; simulacro aleatorio de 65 con pesos
  oficiales; 3 simulacros fijos; timer 90 min; revisión final; historial de intentos.
- ~150 flashcards (anverso EN, reverso ES+EN) con repetición espaciada simple
  (Sé / Dudoso / No sé) y filtros por dominio/pendientes.
- Estudio: cheat sheet denso por dominio, tabla servicio↔caso de uso, pares que se confunden,
  trampas frecuentes y tips de examen, glosario EN↔ES.
- Migrar contenido del hub original (genérico, sin nombre propio).

## No-objetivos
- Sin backend, sin cuentas, sin sincronización automática.
- Sin framework ni build step.
- No subir el PDF de Stephane Maarek al repo.

## Anti-objetivos
- Preguntas con respuestas técnicamente incorrectas o servicios desactualizados.
- Guías largas que compitan con el tiempo de práctica.

## Enfoques considerados
- **A. Sitio estático modular (elegido)**: `index.html` + `css/` + `js/` + `data/*.js`
  (datos como scripts globales para que funcione también en `file://`). Router por hash.
- B. Un HTML único gigante: >1 MB, difícil de mantener, sin estado compartido.
- C. React/Vite + Actions: excesivo para 5 días.

## Entrega
- Fase 1: estructura, motor de quiz/flashcards/simulacros, avance, contenido migrado, publicado.
- Fase 2: contenido nuevo por dominio (D3 y D2 primero), revisión de exactitud, re-publicación.

## Fuentes
Slides Maarek v20 (local, no se publica), guía oficial AIF-C01 (dominios, tareas, servicios
dentro/fuera de alcance), tips públicos de examen.

## Decisiones del builder
Estructura de archivos, esquema de datos, estilo visual (se mantiene la paleta AWS navy/orange
del hub original, con modo oscuro), algoritmo de repetición espaciada.
