const test = require('node:test');
const assert = require('node:assert/strict');
const { simulate } = require('../engine/future-simulator-engine');
test('calculates three savings scenarios', () => {
  const r=simulate({target:100000,current:0,monthly:10000});
  assert.deepEqual(r.scenarios.map(x=>x.months),[14,10,8]);
});
test('handles a goal already reached', () => {
  const r=simulate({target:50000,current:60000,monthly:10000});
  assert.ok(r.scenarios.every(x=>x.months===0));
});
test('zero contribution is unreachable for a positive remaining target', () => {
  const r=simulate({target:50000,current:0,monthly:0});
  assert.ok(r.scenarios.every(x=>x.months===null));
});
test('rejects invalid input', () => {
  assert.throws(()=>simulate({target:-1,current:0,monthly:100}),TypeError);
});
