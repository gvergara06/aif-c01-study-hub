// Browser smoke test for the study hub. Usage: node smoke.js <base-url ending with index.html>
const { chromium } = require('playwright-core');
const BASE = process.argv[2];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FILE_NOT_FOUND|404|Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
  const ok = (c, msg) => { console.log((c ? 'PASS ' : 'FAIL ') + msg); if (!c) process.exitCode = 1; };
  const nav = async h => { await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(150); };

  await page.goto(BASE + '#/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForSelector('.hero');
  console.log('loaded q/c/s:', await page.evaluate(() => [AIF.questions.length, AIF.cards.length, AIF.sections.length].join('/')));

  await page.fill('#examDate', '2026-12-11'); await page.dispatchEvent('#examDate', 'change');
  ok((await page.textContent('.cd-n')) !== '¿Fecha?', 'countdown set');

  await nav('#/practice'); await page.click('#p-start'); await page.waitForSelector('.question');
  const type = await page.evaluate(() => App.qById.get(App.session.qids[0]).type);
  if (type === 'single') await page.click('.opt[data-i="0"]');
  else if (type === 'multi') { await page.click('.opt[data-i="0"]'); await page.click('.opt[data-i="1"]'); await page.click('[data-submit]'); }
  else await page.click('[data-submit]');
  await page.waitForSelector('.result');
  ok(true, 'practice instant shows result (type ' + type + ')');
  await page.reload(); await page.waitForSelector('#main');
  ok((await page.evaluate(() => Object.keys(App.state.answers).length)) === 1, 'answer persisted after reload');

  await nav('#/practice?feedback=block&n=10'); await page.click('#p-start');
  for (let i = 0; i < 10; i++) await page.click('#next');
  await page.waitForSelector('.score');
  ok((await page.locator('.review-item').count()) === 10, 'block review lists 10');

  await nav('#/mock'); await page.selectOption('#m-mode', 'exam'); await page.click('#m-start');
  await page.waitForSelector('#timer');
  const t1 = await page.textContent('#timer');
  const am = await page.evaluate(() => ({ n: App.state.activeMock.qids.length, doms: App.state.activeMock.qids.reduce((c, id) => { const d = App.qById.get(id).d; c[d] = (c[d] || 0) + 1; return c; }, {}) }));
  console.log('random mock size', am.n, JSON.stringify(am.doms));
  await page.evaluate(() => { App.state.activeMock.startedAt -= 5 * 60 * 1000; App.save(); });
  await page.reload(); await page.waitForSelector('#timer');
  const t2 = await page.textContent('#timer');
  ok(/8[45]:/.test(t2), `timer resumed after reload ${t1} -> ${t2}`);
  await page.evaluate(() => { App.state.activeMock.startedAt -= 2 * 60 * 60 * 1000; App.save(); });
  await page.reload();
  await page.waitForSelector('.score', { timeout: 5000 });
  ok(await page.evaluate(() => App.state.activeMock === null && App.state.mocks.length === 1), 'time-up auto-submit stored result');

  await nav('#/mock'); await page.selectOption('#m-mode', 'study'); await page.click('#m-start');
  await page.waitForSelector('.question');
  const st = await page.evaluate(() => App.qById.get(App.state.activeMock.qids[0]).type);
  if (st === 'single') { await page.click('.opt[data-i="0"]'); await page.waitForSelector('.result'); ok(true, 'study-mode mock gives instant feedback'); }
  await page.evaluate(() => { App.state.activeMock = null; App.save(); });

  const before = await page.evaluate(() => Object.keys(App.state.answers).length);
  const r = await page.evaluate(() => App.store.importJSON('{bad'));
  ok(!r.ok && before === (await page.evaluate(() => Object.keys(App.state.answers).length)), 'bad import keeps state');

  const evil = '<img src=x onerror="window.__xss=1">';
  const r2 = await page.evaluate(e => App.store.importJSON(JSON.stringify({ version: 1, answers: {}, prefs: { planDay: e }, mocks: [{ id: 'a"><img>', pct: e, fixed: e, byDomain: {}, review: { qids: [], responses: {}, flagged: {} } }], activeMock: { qids: ['x'] } })), evil);
  for (const h of ['#/', '#/mock', '#/progress']) { await page.evaluate(() => App.render()); await nav(h); }
  ok(r2.ok && !(await page.evaluate(() => window.__xss)), 'hostile import is sanitized (no script execution)');
  await page.evaluate(() => { App.store.reset(); });
  await nav('#/cards');
  if (await page.locator('#fc').count()) { await page.click('#fc'); await page.click('[data-r="good"]'); ok(await page.evaluate(() => Object.keys(App.state.cards).length === 1), 'flashcard rated & stored'); }

  await nav('#/study'); await page.waitForSelector('#s-q');
  const tiles = await page.locator('.tile').count(); console.log('study tiles', tiles);
  if (tiles) { await page.locator('.tile').first().click(); await page.waitForSelector('article.study'); ok(true, 'study reader opens'); }

  await nav('#/progress'); await page.waitForSelector('#exp'); ok(true, 'progress view');
  await nav('#/');
  await page.screenshot({ path: '/tmp/pwtest/dash.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: '/tmp/pwtest/dash-mobile.png', fullPage: false });
  ok(errors.length === 0, 'no JS errors ' + errors.join(' | '));
  await browser.close();
})().catch(e => { console.error('CRASH', e.message); process.exit(1); });
