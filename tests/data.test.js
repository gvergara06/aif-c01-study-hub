const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

test('all data files pass tools/check-data.js', () => {
  const out = execFileSync('node', [path.join(__dirname, '../tools/check-data.js')], { encoding: 'utf8' });
  assert.match(out, /OK/);
});
