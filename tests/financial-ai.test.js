'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateSavingsQuestion, localCalculationReply } = require('../financial-ai');

test('calculates regular monthly deposits without interest', () => {
  const result = calculateSavingsQuestion('Доход 300к, расходы 170к, откладываю 80к в депозит 2 года');
  assert.equal(result.type, 'savings-projection');
  assert.equal(result.monthlyContribution, 80000);
  assert.equal(result.months, 24);
  assert.equal(result.projectedTotal, 1920000);
  assert.equal(result.surplus, 130000);
});

test('asks for missing period instead of guessing', () => {
  const result = calculateSavingsQuestion('Откладываю 80 000 тенге в месяц');
  assert.equal(result.type, 'needs-details');
  assert.match(localCalculationReply(result, 'ru'), /срок/);
});

test('calculates compound interest estimate when rate is supplied', () => {
  const result = calculateSavingsQuestion('Откладываю 80к в депозит на 2 года под 12%');
  assert.equal(result.type, 'savings-projection');
  assert.ok(result.projectedTotal > result.principal);
});

test('understands a Kazakh savings question', () => {
  const result = calculateSavingsQuestion('Айлық табыс 300 мың, шығын 170 мың, депозитке ай сайын 80 мың, 2 жыл');
  assert.equal(result.type, 'savings-projection');
  assert.equal(result.monthlyContribution, 80000);
  assert.equal(result.months, 24);
  assert.equal(result.projectedTotal, 1920000);
});

test('parses comma-separated thousands as full amounts', () => {
  const result = calculateSavingsQuestion('Income 150,000, expenses 50,000, save 40,000 per month for 2 years');
  assert.equal(result.type, 'savings-projection');
  assert.equal(result.income, 150000);
  assert.equal(result.expenses, 50000);
  assert.equal(result.monthlyContribution, 40000);
  assert.equal(result.projectedTotal, 960000);
});

test('parses decimal comma with a thousands suffix', () => {
  const result = calculateSavingsQuestion('Откладываю 1,5 тыс в месяц на 2 года');
  assert.equal(result.type, 'savings-projection');
  assert.equal(result.monthlyContribution, 1500);
  assert.equal(result.projectedTotal, 36000);
});

test('parses dot-separated thousands and multi-group amounts', () => {
  const result = calculateSavingsQuestion('Доход 1.500.000, расходы 250.000, откладываю 100.000 на 1 год');
  assert.equal(result.type, 'savings-projection');
  assert.equal(result.income, 1500000);
  assert.equal(result.expenses, 250000);
  assert.equal(result.monthlyContribution, 100000);
  assert.equal(result.projectedTotal, 1200000);
});

test('parses decimal interest rates with a comma', () => {
  const result = calculateSavingsQuestion('Откладываю 10 000 в месяц на 1 год под 12,5%');
  assert.equal(result.type, 'savings-projection');
  assert.equal(result.annualRate, 12.5);
  assert.ok(result.projectedTotal > result.principal);
});

test('keeps a decimal comma distinct from a thousands separator', () => {
  const result = calculateSavingsQuestion('Откладываю 0,5 тыс в месяц на 1 год');
  assert.equal(result.type, 'savings-projection');
  assert.equal(result.monthlyContribution, 500);
});
