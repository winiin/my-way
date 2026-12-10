/* MY WAY Financial DNA — deterministic, explainable financial analytics.
 * No external AI, no network calls. All amounts are treated in the app's base currency (KZT).
 */
(function (root) {
  'use strict';
  const DAY = 86400000;
  const ESSENTIAL = new Set(['Food','Groceries','Еда','Продукты','Азық-түлік','Housing','Жильё','Тұрғын үй','Transport','Транспорт','Көлік','Health','Здоровье','Денсаулық','Utilities','Коммунальные услуги']);

  function analyze(transactions, options = {}) {
    const now = Number.isFinite(options.now) ? options.now : Date.now();
    const days = Number.isFinite(options.days) ? Math.max(1, options.days) : 90;
    const start = now - days * DAY;
    const source = Array.isArray(transactions) ? transactions : [];
    const valid = source.filter(tx => tx && (tx.type === 'income' || tx.type === 'expense') &&
      Number.isFinite(Number(tx.amount)) && Number(tx.amount) > 0 &&
      Number.isFinite(Number(tx.date)) && Number(tx.date) <= now && Number(tx.date) >= start);
    const income = valid.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + Number(tx.amount), 0);
    const expenses = valid.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + Number(tx.amount), 0);
    const byCategory = new Map();
    let essential = 0;
    for (const tx of valid) {
      if (tx.type !== 'expense') continue;
      const category = String(tx.category || 'Other').trim() || 'Other';
      const amount = Number(tx.amount);
      byCategory.set(category, (byCategory.get(category) || 0) + amount);
      if (ESSENTIAL.has(category)) essential += amount;
    }
    const categories = [...byCategory.entries()]
      .map(([name, amount]) => ({ name, amount, share: expenses > 0 ? amount / expenses : 0 }))
      .sort((a, b) => b.amount - a.amount);
    const activeDays = new Set(valid.map(tx => new Date(Number(tx.date)).toISOString().slice(0, 10))).size;
    const savings = income - expenses;
    const savingsRate = income > 0 ? savings / income : null;
    const quality = valid.length >= 20 ? 'moderate' : valid.length >= 8 ? 'limited' : 'insufficient';
    const observations = [];
    if (!valid.length) observations.push({ code:'no-data', severity:'info' });
    else {
      if (income > 0 && expenses > income) observations.push({ code:'spending-exceeds-income', severity:'warning' });
      if (savingsRate !== null && savingsRate >= 0 && savingsRate < 0.1) observations.push({ code:'low-surplus', severity:'info' });
      if (categories[0]) observations.push({ code:'top-category', severity:'info', category:categories[0].name, share:categories[0].share });
      if (valid.length < 8) observations.push({ code:'small-sample', severity:'warning' });
    }
    return {
      periodDays: days, transactionCount: valid.length, activeDays,
      income, expenses, net: savings, savingsRate,
      essentialExpenses: essential,
      otherExpenses: Math.max(0, expenses - essential),
      categories, observations, dataQuality: quality,
      limitations: ['Analysis uses only valid transactions inside the selected period.',
        'Category labels are taken from the user data; unrecognized categories are not automatically classified as essential.',
        'A positive net amount is not proof of available cash or financial safety.']
    };
  }
  const api = { analyze };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.MYWAY_FINANCIAL_DNA_ENGINE = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
