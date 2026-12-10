/* MY WAY Future Simulator — deterministic savings scenarios.
 * This is a what-if calculator, not a guarantee or investment forecast.
 */
(function (root) {
  'use strict';
  function simulate(input) {
    const target = Number(input && input.target);
    const current = Number(input && input.current);
    const monthly = Number(input && input.monthly);
    if (![target,current,monthly].every(Number.isFinite) || target <= 0 || current < 0 || monthly < 0) {
      throw new TypeError('Target must be positive; current savings and monthly contribution must be non-negative numbers.');
    }
    const remaining = Math.max(0, target-current);
    const factors = [
      { id:'conservative', factor:0.75 },
      { id:'baseline', factor:1 },
      { id:'ambitious', factor:1.25 }
    ];
    const scenarios = factors.map(item => {
      const contribution = monthly * item.factor;
      const months = remaining === 0 ? 0 : contribution > 0 ? Math.ceil(remaining/contribution) : null;
      return { id:item.id, monthlyContribution:contribution, months, totalContributed:months === null ? null : months*contribution };
    });
    return { target, current, remaining, assumptions:{interestRate:0, fixedMonthlyContribution:true, unexpectedExpenses:false}, scenarios };
  }
  const api = { simulate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.MYWAY_FUTURE_SIMULATOR_ENGINE = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
