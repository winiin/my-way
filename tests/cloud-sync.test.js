const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../cloud-sync.js'), 'utf8');

function loadAdapter(client) {
  const sandbox = { window: { MYWAY_SUPABASE: client }, Date };
  vm.runInNewContext(source, sandbox, { filename: 'cloud-sync.js' });
  return sandbox.window.MYWAY_CLOUD;
}

test('reports cloud as unconfigured without a Supabase client', async () => {
  const cloud = loadAdapter(null);
  assert.equal(cloud.isConfigured, false);
  await assert.rejects(() => cloud.getUser(), /not configured/i);
});

test('loads only the authenticated user data row', async () => {
  const calls = [];
  const client = {
    from(table) {
      calls.push(['from', table]);
      return {
        select(columns) {
          calls.push(['select', columns]);
          return this;
        },
        eq(column, value) {
          calls.push(['eq', column, value]);
          return this;
        },
        async maybeSingle() {
          return { data: { data: { transactions: [{ id: 1 }] } }, error: null };
        }
      };
    }
  };
  const cloud = loadAdapter(client);
  const result = await cloud.loadData('user-123');
  assert.deepEqual(JSON.parse(JSON.stringify(result)), { transactions: [{ id: 1 }] });
  assert.deepEqual(calls, [
    ['from', 'user_data'],
    ['select', 'data, updated_at'],
    ['eq', 'user_id', 'user-123']
  ]);
});

test('upserts cloud data for the supplied user id', async () => {
  let received = null;
  const client = {
    from(table) {
      assert.equal(table, 'user_data');
      return {
        async upsert(row, options) {
          received = { row, options };
          return { error: null };
        }
      };
    }
  };
  const cloud = loadAdapter(client);
  const payload = { goals: [{ id: 1, target: 5000 }] };
  await cloud.saveData('user-456', payload);
  assert.equal(received.row.user_id, 'user-456');
  assert.deepEqual(JSON.parse(JSON.stringify(received.row.data)), payload);
  assert.deepEqual(JSON.parse(JSON.stringify(received.options)), { onConflict: 'user_id' });
});

test('requests a Supabase password recovery email with the requested redirect', async () => {
  let received = null;
  const cloud = loadAdapter({ auth: {
    async resetPasswordForEmail(email, options) {
      received = { email, options };
      return { error: null };
    }
  }});
  await cloud.requestPasswordReset('person@example.com', 'https://example.com/');
  assert.deepEqual(JSON.parse(JSON.stringify(received)), {
    email: 'person@example.com',
    options: { redirectTo: 'https://example.com/' }
  });
});

test('updates the password through the authenticated Supabase session', async () => {
  let received = null;
  const user = { id: 'user-1' };
  const cloud = loadAdapter({ auth: {
    async updateUser(payload) {
      received = payload;
      return { data: { user }, error: null };
    }
  }});
  const result = await cloud.updatePassword('StrongPass1!');
  assert.deepEqual(JSON.parse(JSON.stringify(received)), { password: 'StrongPass1!' });
  assert.equal(result.id, 'user-1');
});

test('exposes Supabase auth-state subscription for recovery-link events', () => {
  let handler = null;
  const subscription = { unsubscribe() {} };
  const cloud = loadAdapter({ auth: {
    onAuthStateChange(callback) {
      handler = callback;
      return { data: { subscription }, error: null };
    }
  }});
  assert.equal(cloud.onAuthStateChange(() => {}), subscription);
  assert.equal(typeof handler, 'function');
});
