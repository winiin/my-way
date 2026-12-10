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
