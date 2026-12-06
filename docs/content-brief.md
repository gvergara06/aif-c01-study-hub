# Content brief (shared by all content authors)

Study site for AWS Certified AI Practitioner (AIF-C01). The learner takes the exam **in English in ~5 days**,
studies practice-first and reads explanations in **Spanish (neutral, NO voseo, use "tú" or impersonal forms)**.
Personal-use material.

## Sources (read these)
- Maarek course slides v20 (text): `/tmp/aif_extract/slides.txt` (368 slides; up to date: Amazon Quick, Nova 2, AgentCore, S3 Vectors...). Use as source, paraphrase; never copy the slides verbatim in bulk.
- Original hub content (decoded HTML): `/tmp/aif_extract/m0.html` cheat sheet, `m1.html` GenAI guide, `m2.html` FM customization guide, `m3.html` common-errors sheet, `m4.html`/`m5.html` flashcards, `m6.html`/`m7.html` question banks, `m8.html` 65-q mock.
- Official exam guide (Spanish): https://docs.aws.amazon.com/es_es/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html
  - Domain pages: `.../ai-practitioner-01-domain1.html` ... `domain5.html`; services: `.../aif-01-in-scope-services.html`, `.../aif-01-out-of-scope-services.html`
  - English versions: replace `/es_es/` with `/en_us/`.
- Web: public exam tips / commonly reported topics (blogs, Reddit, AWS Skill Builder official sample questions). Write questions in your own words.

## Output format
Plain JS files that call the registry (loaded in the browser as `<script>`; no `export`, no `import`):

```js
AIF.addQuestions([ {...}, ... ]);
AIF.addCards([ {...}, ... ]);
AIF.addSections([ {...}, ... ]);
```

### Question
```js
{ id:"d3-042",            // prefix per file owner: d1-..d5- (new), mg- (migrated); unique, zero-padded 3 digits
  d:3,                    // domain 1..5
  task:"3.1",             // official task statement (1.1-1.3, 2.1-2.3, 3.1-3.4, 4.1-4.2, 5.1-5.2)
  type:"single",          // "single" | "multi" | "order" | "match"
  q:"English stem, realistic business scenario when possible. For multi say '(Select TWO.)' / '(Select THREE.)'",
  o:["...","...","...","..."],   // single: 4 options; multi: 5-6 options; order: 3-5 items (any order); match: 3-5 left prompts
  m:["...","..."],               // ONLY for match: right-side options (can have extras)
  a:1,                           // single: index; multi: array of indices; order: array of indices of `o` in correct order; match: a[i] = index into m for o[i]
  e:"Explicación en español: por qué la correcta es correcta y por qué CADA distractor es incorrecto. HTML simple permitido (<b>, <br>, <ul><li>).",
  tags:["rag","bedrock-kb"],     // lowercase kebab-case, 1-4 tags, reuse common tags across files
  ref:"d3-rag",                  // one section id from the list below
  mock:null,                     // null | 2 | 3  (fixed mock membership; see quotas)
  src:"new" }                    // "new" | "migrated"
```
Style rules for questions:
- Exam style: scenario → "Which solution meets these requirements with the LEAST operational overhead / MOST cost-effectively?" etc.
- Distractors must be plausible AWS services/techniques, but clearly wrong for a reason the explanation states.
- Correct answer position must vary (do not always use index 1).
- Use current names: Amazon SageMaker AI, Amazon Q Developer, Amazon Q Business / Amazon Quick (Quick Suite), Amazon Bedrock AgentCore, Amazon Nova, Amazon Titan.
- Stay inside the exam scope (foundational: no coding, no hyperparameter math).
- Technically accurate. If unsure about a fact, verify in AWS docs or skip the question.

### Flashcard
```js
{ id:"fc-d2-010", d:2, front:"English term or short question (as it appears on the exam)", back:"Respuesta en español, concisa (1-3 frases). Puede incluir <b>.", tags:["embeddings"] }
```
High-yield only: services ↔ use cases, definitions, metrics, confusable pairs, traps.

### Study section
```js
{ id:"d3-rag", d:3, title:"RAG y Knowledge Bases", html:"<p>...</p><table>...</table>" }
```
Dense cheat-sheet style in Spanish, English key terms in parentheses/bold. Use `<h3>`, `<table>`, `<ul>`, and
`<div class="tip">` (exam tip) / `<div class="trap">` (common trap) boxes. No inline styles, no scripts.

## Section ids (fixed — use exactly these for `ref` and create the ones you own)
- D1: `d1-ai-ml-basics`, `d1-ml-lifecycle`, `d1-metrics`, `d1-model-fit`, `d1-aws-ai-services`, `d1-sagemaker`
- D2: `d2-genai-concepts`, `d2-fm-lifecycle`, `d2-genai-limits`, `d2-aws-genai-infra`
- D3: `d3-model-selection`, `d3-rag`, `d3-prompting`, `d3-customization`, `d3-agents`, `d3-evaluation`
- D4: `d4-responsible-ai`, `d4-tools`, `d4-transparency`
- D5: `d5-security`, `d5-governance`, `d5-genai-security`
- Extras (owned by extras author): `x-services`, `x-confusables`, `x-traps`, `x-glossary`

## Quotas for new content
| Domain | New questions | of which mock:2 | of which mock:3 | Flashcards |
|---|---|---|---|---|
| D1 | 45 | 13 | 13 | 30 |
| D2 | 50 | 16 | 16 | 30 |
| D3 | 60 | 18 | 18 | 35 |
| D4 | 30 | 9 | 9 | 20 |
| D5 | 30 | 9 | 9 | 20 |
Per file: at least 15% `multi`, 5% `order`, 5% `match`; the rest `single`. Spread across all task statements of the domain.
