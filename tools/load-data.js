// Loads data files into a sandbox and returns the AIF registry.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');
function loadData(files) {
  const ctx = { console };
  ctx.globalThis = ctx; ctx.window = ctx;
  vm.createContext(ctx);
  const list = files && files.length ? files : fs.readdirSync(path.join(ROOT, 'data')).filter(f => f.endsWith('.js') && f !== '_registry.js').sort().map(f => 'data/' + f);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/_registry.js'), 'utf8'), ctx, { filename: 'data/_registry.js' });
  const origins = { questions: {}, cards: {}, sections: {} };
  for (const f of list) {
    const before = { q: ctx.AIF.questions.length, c: ctx.AIF.cards.length, s: ctx.AIF.sections.length };
    vm.runInContext(fs.readFileSync(path.resolve(ROOT, f), 'utf8'), ctx, { filename: f });
    ctx.AIF.questions.slice(before.q).forEach(x => (origins.questions[x.id] = f));
    ctx.AIF.cards.slice(before.c).forEach(x => (origins.cards[x.id] = f));
    ctx.AIF.sections.slice(before.s).forEach(x => (origins.sections[x.id] = f));
  }
  return { AIF: ctx.AIF, files: list, origins };
}
const SECTION_IDS = ['d1-ai-ml-basics', 'd1-ml-lifecycle', 'd1-metrics', 'd1-model-fit', 'd1-aws-ai-services', 'd1-sagemaker',
  'd2-genai-concepts', 'd2-fm-lifecycle', 'd2-genai-limits', 'd2-aws-genai-infra',
  'd3-model-selection', 'd3-rag', 'd3-prompting', 'd3-customization', 'd3-agents', 'd3-evaluation',
  'd4-responsible-ai', 'd4-tools', 'd4-transparency', 'd5-security', 'd5-governance', 'd5-genai-security',
  'x-services', 'x-confusables', 'x-traps', 'x-glossary'];
module.exports = { loadData, SECTION_IDS, ROOT };
