const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../app.js'), 'utf8');
function extract(startMarker, endMarker, exportName, sandbox = {}) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  if (start < 0 || end < 0) throw new Error('Could not locate ' + exportName + ' in app.js');
  vm.runInNewContext(source.slice(start, end) + '\nthis.' + exportName + ' = ' + exportName + ';', sandbox);
  return sandbox[exportName];
}

const validateBackupPayload = extract('function validateBackupPayload(payload) {', '\nasync function restoreDataBackup', 'validateBackupPayload');
const parseBankStatement = extract('function transactionFingerprint(tx) {', '\n// ══════════════════════════════════════════════════════\n// QUICK PRICE BUTTONS', 'parseBankStatement', { Date });
const transactionFingerprint = extract('function transactionFingerprint(tx) {', '\nfunction parseBankStatement(text)', 'transactionFingerprint', { Date });

test('accepts a valid MY WAY v1 backup', () => {
  assert.equal(validateBackupPayload({
    app: 'MY WAY', version: 1,
    data: { transactions: [{ id: 1, text: 'Кофе', amount: 350, type: 'expense', date: 1760000000000 }], goals: [] }
  }), true);
});

test('rejects wrong app, unsupported version, and malformed transaction data', () => {
  const valid = { app: 'MY WAY', version: 1, data: { transactions: [] } };
  assert.equal(validateBackupPayload({ ...valid, app: 'OTHER' }), false);
  assert.equal(validateBackupPayload({ ...valid, version: 99 }), false);
  assert.equal(validateBackupPayload({ ...valid, data: { transactions: 'not-an-array' } }), false);
  assert.equal(validateBackupPayload({
    app: 'MY WAY', version: 1,
    data: { transactions: [{ text: 'Broken', amount: -10, type: 'expense' }] }
  }), false);
});

test('parses multiple statement rows when each transaction is on its own line', () => {
  const result = parseBankStatement([
    '28.06.26 - 3 470,00 ₸ Покупка ИП АЙДОС',
    '29.06.26 + 25 000,00 ₸ Пополнение Зарплата'
  ].join('\n'));
  assert.equal(result.length, 2);
  assert.equal(result[0].amount, 3470);
  assert.equal(result[0].type, 'expense');
  assert.equal(result[1].amount, 25000);
  assert.equal(result[1].type, 'income');
});

test('rejects impossible calendar dates in bank statement rows', () => {
  const result = parseBankStatement('31.02.26 - 3 470,00 ₸ Покупка Магазин');
  assert.equal(result.length, 0);
});

test('transaction fingerprint is stable for matching transaction data', () => {
  const a = { text: ' Кофе  ', amount: 350, type: 'expense', date: new Date(2026, 5, 28).getTime() };
  const b = { text: 'кофе', amount: 350, type: 'expense', date: new Date(2026, 5, 28, 18).getTime() };
  assert.equal(transactionFingerprint(a), transactionFingerprint(b));
});
