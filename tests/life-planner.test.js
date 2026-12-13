const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function loadPlanner() {
  const content = { innerHTML: '' };
  const form = { addEventListener() {} };
  const error = { textContent: '' };
  const context = {
    document: {
      getElementById(id) { return id === 'content' ? content : null; }
    },
    Date,
    Intl,
    Math,
    Number,
    String,
    Array,
    Object,
    JSON,
    FormData: class {},
    globalThis: null
  };
  context.globalThis = context;
  vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, '..', 'modules', 'life-planner.js'), 'utf8'),
    context,
    { filename: 'life-planner.js' }
  );
  content.querySelector = selector => selector === '#lifePlanForm' ? form : error;
  content.querySelectorAll = () => [];
  return { planner: context.MYWAY_LIFE_PLANNER, content };
}

test('Life Planner renders an empty state without changing user data', () => {
  const { planner, content } = loadPlanner();
  const data = { transactions: [], lifePlans: [] };
  planner.render(data, n => String(n), 'ru', () => {});
  assert.match(content.innerHTML, /Пока нет планов/);
  assert.equal(data.lifePlans.length, 0);
});

test('Life Planner calculates remaining amount and months from a plan', () => {
  const { planner, content } = loadPlanner();
  const data = {
    transactions: [],
    lifePlans: [{
      id: 'plan-1',
      type: 'Обучение',
      name: 'Курс',
      target: 100000,
      saved: 20000,
      monthly: 10000,
      date: ''
    }]
  };
  planner.render(data, n => String(n) + ' ₸', 'ru', () => {});
  assert.match(content.innerHTML, /80 000 ₸|80000 ₸/);
  assert.match(content.innerHTML, /8 Месяцев/);
  assert.match(content.innerHTML, /Курс/);
});

test('Life Planner supports English and safely escapes user-provided goal names', () => {
  const { planner, content } = loadPlanner();
  const data = {
    transactions: [],
    lifePlans: [{
      id: 'plan-2',
      type: 'Education',
      name: '<script>alert(1)</script>',
      target: 50000,
      saved: 0,
      monthly: 5000,
      date: ''
    }]
  };
  planner.render(data, n => String(n), 'en', () => {});
  assert.match(content.innerHTML, /Life and financial goals planner/);
  assert.doesNotMatch(content.innerHTML, /<script>alert\(1\)<\/script>/);
  assert.match(content.innerHTML, /&lt;script&gt;/);
});
