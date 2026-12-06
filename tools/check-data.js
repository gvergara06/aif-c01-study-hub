#!/usr/bin/env node
// Usage: node tools/check-data.js [data/file.js ...]   (no args = all data files)
const { loadData, SECTION_IDS } = require('./load-data');
const E = require('../js/engine.js');
const files = process.argv.slice(2);
let AIF;
try { ({ AIF } = loadData(files)); } catch (err) { console.error('LOAD ERROR:', err.message); process.exit(1); }
const errors = [];
const seen = new Set();
for (const q of AIF.questions) {
  errors.push(...E.validateQuestion(q));
  if (seen.has(q.id)) errors.push(`${q.id}: duplicate id`); seen.add(q.id);
  if (!/^[1-5]\.[1-4]$/.test(q.task || '')) errors.push(`${q.id}: task required (e.g. "3.1")`);
  if (!Array.isArray(q.tags) || !q.tags.length) errors.push(`${q.id}: tags required`);
  if (!SECTION_IDS.includes(q.ref)) errors.push(`${q.id}: ref "${q.ref}" is not a known section id`);
  if (!['new', 'migrated'].includes(q.src)) errors.push(`${q.id}: src must be new|migrated`);
  if (q.mock && !['single', 'multi'].includes(q.type)) errors.push(`${q.id}: fixed mocks may only contain single/multi (exam guide v1.2)`);
  if (q.type === 'multi' && !/select (two|three|four)/i.test(q.q)) errors.push(`${q.id}: multi stem should say (Select TWO.) etc.`);
}
const cseen = new Set();
for (const c of AIF.cards) {
  if (!c.id || cseen.has(c.id)) errors.push(`${c.id}: card id missing/duplicate`); cseen.add(c.id);
  if (![1, 2, 3, 4, 5].includes(c.d)) errors.push(`${c.id}: card d must be 1..5`);
  if (!c.front || !c.back) errors.push(`${c.id}: card front/back required`);
}
const sseen = new Set();
for (const s of AIF.sections) {
  if (!SECTION_IDS.includes(s.id)) errors.push(`${s.id}: unknown section id`);
  if (sseen.has(s.id)) errors.push(`${s.id}: duplicate section`); sseen.add(s.id);
  if (!s.title || !s.html) errors.push(`${s.id}: title/html required`);
  if (/<script|style=/i.test(s.html || '')) errors.push(`${s.id}: no <script> or inline style allowed`);
}
const types = {}, mocks = {}, doms = {};
AIF.questions.forEach(q => { types[q.type] = (types[q.type] || 0) + 1; doms[q.d] = (doms[q.d] || 0) + 1; if (q.mock) { const k = `mock${q.mock}-d${q.d}`; mocks[k] = (mocks[k] || 0) + 1; } });
console.log(`questions: ${AIF.questions.length}  cards: ${AIF.cards.length}  sections: ${AIF.sections.length}`);
console.log('by type:', JSON.stringify(types), ' by domain:', JSON.stringify(doms));
console.log('mock membership:', JSON.stringify(mocks));
if (errors.length) { console.error(`\n${errors.length} ERROR(S):\n` + errors.join('\n')); process.exit(1); }
console.log('OK');
