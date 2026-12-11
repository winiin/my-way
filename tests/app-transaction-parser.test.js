const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const appSource = fs.readFileSync(require.resolve('../app.js'), 'utf8');
const start = appSource.indexOf('function parseTx(text) {');
const end = appSource.indexOf('\nfunction addTx(', start);
if (start < 0 || end < 0) throw new Error('Could not locate parseTx in app.js');

const sandbox = { Date };
vm.runInNewContext(appSource.slice(start, end) + '\nthis.parseTx = parseTx;', sandbox);
const parseTx = sandbox.parseTx;

test('parses comma-separated thousands in a manual transaction', () => {
  const result = parseTx('Кофе 1,500');
  assert.equal(result.amount, 1500);
  assert.equal(result.text, 'Кофе');
  assert.equal(result.type, 'expense');
});

test('parses dot-separated thousands and spaced thousands', () => {
  assert.equal(parseTx('Продукты 1.500').amount, 1500);
  assert.equal(parseTx('Продукты 1 500').amount, 1500);
});

test('preserves decimal comma amounts', () => {
  assert.equal(parseTx('Кофе 350,50').amount, 350.5);
});

test('supports thousand suffixes and currency labels', () => {
  assert.equal(parseTx('Зарплата 1,5 тыс').amount, 1500);
  assert.equal(parseTx('Кофе 1 500 ₸').amount, 1500);
});

test('parses multi-group amounts without leaving digits in the description', () => {
  const result = parseTx('Salary 1,500,000 KZT');
  assert.equal(result.amount, 1500000);
  assert.equal(result.type, 'income');
  assert.equal(result.text, 'Salary');
});

test('rejects missing or non-positive amounts', () => {
  assert.equal(parseTx('Кофе'), null);
  assert.equal(parseTx('Кофе 0'), null);
});
