// MY WAY hybrid assistant: deterministic finance calculations before language generation.
'use strict';

const MONEY = '(\\d[\\d\\s.,]*\\s*(?:тыс(?:яч)?|мың|k|к)?|\\d[\\d.,]*\\s*(?:₸|тг))';

function parseLocalizedAmount(value) {
  const raw = String(value || '').toLowerCase().replace(/\s/g, '');
  const multiplier = /(?:тыс(?:яч)?|мың|к|k)/.test(raw) ? 1000 : 1;
  const numeric = raw.replace(/[^0-9.,]/g, '');
  if (!numeric || !/\d/.test(numeric)) return null;

  const commaCount = (numeric.match(/,/g) || []).length;
  const dotCount = (numeric.match(/\./g) || []).length;
  let normalized;

  if (commaCount && dotCount) {
    // When both separators appear, the last one is treated as the decimal mark.
    const decimalIndex = Math.max(numeric.lastIndexOf(','), numeric.lastIndexOf('.'));
    const integerPart = numeric.slice(0, decimalIndex).replace(/[.,]/g, '');
    const fractionPart = numeric.slice(decimalIndex + 1).replace(/[.,]/g, '');
    normalized = fractionPart ? integerPart + '.' + fractionPart : integerPart;
  } else {
    const separator = commaCount ? ',' : dotCount ? '.' : null;
    if (!separator) {
      normalized = numeric;
    } else {
      const parts = numeric.split(separator);
      const trailing = parts[parts.length - 1];
      const isGroupedThousands = parts.length > 1 &&
        parts.slice(1).every(part => part.length === 3) &&
        parts[0].length >= 1 && !(parts[0] === '0' && parts.length === 2);
      if (isGroupedThousands) normalized = parts.join('');
      else if (parts.length > 2) normalized = parts.slice(0, -1).join('') + '.' + trailing;
      else normalized = parts[0] + '.' + trailing;
    }
  }

  const number = Number(normalized);
  if (!Number.isFinite(number) || number <= 0) return null;
  return Math.round(number * multiplier);
}

function amountFrom(text, patterns) {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      const amount = parseLocalizedAmount(match[1]);
      if (amount !== null) return amount;
    }
  }
  return null;
}
function parsePeriodMonths(text) {
  const year = text.match(/(\d+(?:[.,]\d+)?)\s*(?:лет|года|год|жыл(?:ға|да)?|years?|yrs?)/i);
  if (year) return Math.round(Number(year[1].replace(',', '.')) * 12);
  const month = text.match(/(\d+)\s*(?:месяц(?:а|ев)?|мес(?:яц)?|ай|months?|mos?)/i);
  return month ? Number(month[1]) : null;
}

function calculateSavingsQuestion(question) {
  const text = String(question || '').toLowerCase();
  const income = amountFrom(text, [
    new RegExp('(?:доход|зарабатываю|заработок|зарплата|табыс|кіріс|income|earn(?:ing)?s?)\\s*(?:[:=—-]\\s*)?' + MONEY, 'i')
  ]);
  const expenses = amountFrom(text, [
    new RegExp('(?:расход(?:ы)?|трачу|траты|шығын(?:дар)?|шығыстар|expenses?|spend(?:ing)?)\\s*(?:[:=—-]\\s*)?' + MONEY, 'i')
  ]);
  const monthlyContribution = amountFrom(text, [
    new RegExp('(?:откладываю|откладывать|отда[её]м|кладу|клад[её]м|пополняю|вношу|в депозит|на депозит|депозитке|вклад|ежемесячно|ай сайын|жинаймын|жинақтаймын|monthly|deposit|save|saving)\\s*(?:[:=—-]\\s*)?' + MONEY, 'i'),
    new RegExp(MONEY + '\\s*(?:в депозит|на депозит|на вклад|депозит|вклад)', 'i')
  ]);
  const months = parsePeriodMonths(text);
  if (income === null && expenses === null && monthlyContribution === null && months === null) return null;

  const surplus = income !== null && expenses !== null ? income - expenses : null;
  const contribution = monthlyContribution !== null ? monthlyContribution : surplus !== null ? Math.max(0, surplus) : null;
  const annualRateMatch = text.match(/(\d+(?:[.,]\d+)?)\s*%/);
  const annualRate = annualRateMatch ? Number(annualRateMatch[1].replace(',', '.')) : 0;
  if (contribution === null || months === null) {
    return { type: 'needs-details', income, expenses, surplus, monthlyContribution: contribution, months, annualRate };
  }
  if (contribution < 0 || months <= 0 || months > 1200 || annualRate < 0 || annualRate > 100) {
    return { type: 'invalid', reason: 'Проверьте сумму, срок и процентную ставку.' };
  }

  let total = 0;
  const monthlyRate = annualRate / 100 / 12;
  for (let i = 0; i < months; i++) total = (total + contribution) * (1 + monthlyRate);
  const principal = contribution * months;
  return {
    type: 'savings-projection',
    currency: 'KZT',
    income, expenses, surplus,
    monthlyContribution: contribution,
    months,
    annualRate,
    principal,
    estimatedInterest: Math.round(total - principal),
    projectedTotal: Math.round(total),
    assumptions: annualRate > 0
      ? 'Ежемесячное пополнение в конце месяца, номинальная годовая ставка разделена на 12; налоги, комиссии и изменение ставки не учитываются.'
      : 'Без процентов, инфляции, налогов и комиссий; ежемесячный взнос постоянный.'
  };
}

function formatMoney(value) {
  return new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(value) + ' ₸';
}

function localCalculationReply(result, language) {
  if (result.type === 'invalid') return result.reason;
  if (result.type === 'needs-details') {
    if (language === 'en') return 'I can calculate this. Please specify the monthly amount to save and the time period (for example, 80,000 KZT per month for 24 months).';
    if (language === 'kz') return 'Есептеп беремін. Ай сайынғы жинақ сомасын және мерзімін көрсетіңіз (мысалы, айына 80 000 ₸, 24 ай).';
    return 'Рассчитаю. Уточните ежемесячный взнос и срок (например, 80 000 ₸ в месяц на 24 месяца).';
  }
  const total = formatMoney(result.projectedTotal);
  const principal = formatMoney(result.principal);
  const assumptions = language === 'en'
    ? (result.annualRate ? 'Assumes monthly deposits at month-end and a nominal annual rate divided by 12; taxes, fees and rate changes are excluded.' : 'Excludes interest, inflation, taxes and fees; the monthly contribution stays constant.')
    : language === 'kz'
      ? (result.annualRate ? 'Ай сайынғы салым ай соңында енгізіледі; жылдық мөлшерлеме 12-ге бөлінеді. Салықтар, комиссиялар және мөлшерлеме өзгерісі есептелмейді.' : 'Пайыз, инфляция, салық және комиссия есептелмейді; ай сайынғы салым өзгермейді.')
      : result.assumptions;
  if (language === 'en') return `At ${formatMoney(result.monthlyContribution)} per month for ${result.months} months, you will contribute ${principal}. Estimated total: ${total}. ${result.annualRate ? 'Estimated interest: ' + formatMoney(result.estimatedInterest) + '. ' : ''}${assumptions}`;
  if (language === 'kz') return `Ай сайын ${formatMoney(result.monthlyContribution)} жинап, ${result.months} айда өз салымыңыз ${principal} болады. Болжамды жалпы сома: ${total}. ${result.annualRate ? 'Болжамды пайыздық табыс: ' + formatMoney(result.estimatedInterest) + '. ' : ''}${assumptions}`;
  return `Если откладывать ${formatMoney(result.monthlyContribution)} каждый месяц в течение ${result.months} месяцев, собственные взносы составят ${principal}. Итог: ${total}. ${result.annualRate ? 'Расчётные проценты: ' + formatMoney(result.estimatedInterest) + '. ' : ''}${assumptions}`;
}

module.exports = { calculateSavingsQuestion, localCalculationReply, formatMoney };
