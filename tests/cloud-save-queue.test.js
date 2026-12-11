const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../app.js'), 'utf8');
const start = source.indexOf('function createCloudSaveQueue(saveFn) {');
const end = source.indexOf('\nconst _cloudSaveQueue', start);
if (start < 0 || end < 0) throw new Error('Could not locate createCloudSaveQueue in app.js');
const sandbox = {};
vm.runInNewContext(source.slice(start, end) + '\nthis.createCloudSaveQueue = createCloudSaveQueue;', sandbox);
const createCloudSaveQueue = sandbox.createCloudSaveQueue;

test('serializes saves and keeps each snapshot bound to its originating account', async () => {
  const writes = [];
  const queue = createCloudSaveQueue(async (userId, snapshot) => {
    writes.push({ userId, snapshot });
  });
  await Promise.all([
    queue.enqueue('account-A', { balance: 100 }),
    queue.enqueue('account-B', { balance: 200 })
  ]);
  assert.deepEqual(writes, [
    { userId: 'account-A', snapshot: { balance: 100 } },
    { userId: 'account-B', snapshot: { balance: 200 } }
  ]);
});

test('a failed save does not block the next account snapshot', async () => {
  const writes = [];
  const queue = createCloudSaveQueue(async (userId, snapshot) => {
    writes.push(userId);
    if (snapshot.fail) throw new Error('offline');
  });
  await assert.rejects(queue.enqueue('account-A', { fail: true }), /offline/);
  await queue.enqueue('account-B', { balance: 50 });
  await queue.flush();
  assert.deepEqual(writes, ['account-A', 'account-B']);
});
