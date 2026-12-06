# Hub de Estudio · AWS Certified AI Practitioner (AIF-C01)

Sitio estático de estudio personal: banco de preguntas (en inglés, explicaciones en español), simulacros de 65 preguntas
con los pesos oficiales, flashcards con repetición espaciada, material por dominio y plan de 5 días.

- Sitio: https://gvergara06.github.io/aif-c01-study-hub/
- El avance se guarda en `localStorage` del navegador (Avance → Exportar / Importar para moverlo entre dispositivos).
- También funciona abriendo `index.html` directamente.

## Estructura
- `data/*.js` — contenido (`AIF.addQuestions`, `AIF.addCards`, `AIF.addSections`). Esquema en `docs/content-brief.md`.
- `js/engine.js` — lógica pura (calificación, simulacros, estadísticas, repetición espaciada).
- `js/store.js` — persistencia y export/import.
- `js/app.js`, `js/views/*` — interfaz.

## Comandos
- `npm test` — pruebas unitarias + validación de todo el contenido.
- `node tools/check-data.js [archivo…]` — valida archivos de datos.
