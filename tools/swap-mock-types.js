#!/usr/bin/env node
// One-off maintenance: fixed mocks must only contain exam-format questions (single/multi, guide v1.2).
// Moves mock membership from each order/match question to a free single/multi question of the same domain
// (same task statement when possible), editing the data files in place.
const fs = require('fs');
const path = require('path');
const { loadData, ROOT } = require('./load-data');
const { AIF, origins } = loadData();

const EXAM = t => t === 'single' || t === 'multi';
const free = AIF.questions.filter(q => EXAM(q.type) && !q.mock);
const moves = [];
for (const q of AIF.questions.filter(x => !EXAM(x.type) && x.mock)) {
  const cands = free.filter(f => f.d === q.d);
  const pick = cands.find(f => f.task === q.task) || cands[0];
  if (!pick) { console.error('no candidate for', q.id); process.exitCode = 1; continue; }
  free.splice(free.indexOf(pick), 1);
  moves.push({ from: q, to: pick, mock: q.mock });
}

const texts = {};
const setMock = (id, value) => {
  const file = origins.questions[id];
  texts[file] = texts[file] ?? fs.readFileSync(path.join(ROOT, file), 'utf8');
  const t = texts[file];
  const m = new RegExp(`["']?id["']?\\s*:\\s*["']${id}["']`).exec(t);
  if (!m) throw new Error('id not found in ' + file + ': ' + id);
  const re = /(["']?mock["']?\s*:\s*)(null|\d)/g;
  re.lastIndex = m.index;
  const mm = re.exec(t);
  if (!mm) throw new Error('mock field not found after ' + id);
  texts[file] = t.slice(0, mm.index) + mm[1] + value + t.slice(mm.index + mm[0].length);
};
for (const mv of moves) {
  setMock(mv.from.id, 'null');
  setMock(mv.to.id, String(mv.mock));
  console.log(`mock${mv.mock}: ${mv.from.id} (${mv.from.type}) -> ${mv.to.id} (${mv.to.type}, ${mv.to.task})`);
}
for (const [f, t] of Object.entries(texts)) fs.writeFileSync(path.join(ROOT, f), t);
console.log(moves.length, 'moves applied');
