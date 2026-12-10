const test = require('node:test');
const assert = require('node:assert/strict');
const { analyze } = require('../engine/financial-dna-engine');
const now = Date.UTC(2026,11,10);
test('computes income, expenses, net and savings share', () => {
  const r=analyze([{type:'income',amount:100000,date:now},{type:'expense',amount:25000,category:'Food',date:now}],{now});
  assert.equal(r.income,100000); assert.equal(r.expenses,25000); assert.equal(r.net,75000); assert.equal(r.savingsRate,.75);
});
test('does not calculate savings share without income', () => {
  const r=analyze([{type:'expense',amount:1000,date:now}],{now});
  assert.equal(r.savingsRate,null);
});
test('ignores invalid and out-of-period transactions', () => {
  const r=analyze([{type:'expense',amount:-1,date:now},{type:'expense',amount:5,date:now-100*86400000},{type:'expense',amount:10,date:now}],{now});
  assert.equal(r.expenses,10);
});
