/* MY WAY Future Simulator — deterministic, transparent what-if calculations. */
(function (root) {
'use strict';
function validate(input){
  const target=Number(input&&input.target),current=Number(input&&input.current);
  if(!Number.isFinite(target)||!Number.isFinite(current)||target<=0||current<0)throw new TypeError('Target must be positive and current savings non-negative.');
  return{target,current,remaining:Math.max(0,target-current)};
}
function compareOptions(input){
  const base=validate(input);
  if(!Array.isArray(input.options)||input.options.length<2||input.options.length>3)throw new TypeError('Provide two or three savings options.');
  const scenarios=input.options.map((option,index)=>{
    const monthly=Number(option&&option.monthly);
    if(!Number.isFinite(monthly)||monthly<0)throw new TypeError('Monthly contributions must be non-negative numbers.');
    const months=base.remaining===0?0:monthly>0?Math.ceil(base.remaining/monthly):null;
    return{id:String(option.id||('option'+(index+1))),label:String(option.label||('Option '+(index+1))),monthlyContribution:monthly,months,totalContributed:months===null?null:months*monthly,projectedTotal:months===null?null:base.current+months*monthly};
  });
  return{...base,scenarios,assumptions:{interestRate:0,inflation:0,fixedMonthlyContribution:true,unexpectedExpenses:false}};
}
function comparePurchase(input){
  const price=Number(input&&input.price),current=Number(input&&input.currentSavings),monthlySaving=Number(input&&input.monthlySaving);
  const down=Number(input&&input.downPayment),payment=Number(input&&input.monthlyPayment),term=Number(input&&input.termMonths),fees=Number(input&&input.fees||0),freeBudget=Number(input&&input.freeMonthlyBudget||0);
  if(!Number.isFinite(price)||price<=0||![current,monthlySaving,down,payment,fees,freeBudget].every(Number.isFinite)||![current,monthlySaving,down,payment,fees,freeBudget].every(v=>v>=0)||!Number.isInteger(term)||term<=0||down>price)throw new TypeError('Invalid purchase inputs.');
  const remaining=Math.max(0,price-current);
  const saveMonths=remaining===0?0:monthlySaving>0?Math.ceil(remaining/monthlySaving):null;
  const installmentTotal=down+payment*term+fees;
  const installmentExtra=installmentTotal-price;
  return{
    price,currentSavings:current,monthlySaving,remaining,saveMonths,
    cashNow:{available:current>=price,totalCost:price,shortfall:Math.max(0,price-current)},
    saveFirst:{months:saveMonths,totalCost:price,totalNewSavings:saveMonths===null?null:saveMonths*monthlySaving},
    installment:{downPayment:down,monthlyPayment:payment,termMonths:term,fees,totalCost:installmentTotal,extraCost:installmentExtra,upfrontAvailable:current>=down,monthlyBudget:freeBudget,withinEnteredBudget:freeBudget>0?payment<=freeBudget:null,budgetShare:freeBudget>0?payment/freeBudget:null},
    comparison:{installmentMoreExpensive:installmentExtra>0,installmentCheaper:installmentExtra<0,installmentSamePrice:installmentExtra===0},
    assumptions:{interestIncludedOnlyIfEnteredInMonthlyPaymentOrFees:true,inflation:0,unexpectedExpenses:false,monthlyBudgetIsUserEntered:true}
  };
}
function simulate(input){
  const monthly=Number(input&&input.monthly);
  if(!Number.isFinite(monthly)||monthly<0)throw new TypeError('Monthly contribution must be non-negative.');
  return compareOptions({...input,options:[{id:'conservative',monthly:monthly*.75},{id:'baseline',monthly},{id:'ambitious',monthly:monthly*1.25}]});
}
const api={simulate,compareOptions,comparePurchase};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(root)root.MYWAY_FUTURE_SIMULATOR_ENGINE=api;
})(typeof globalThis!=='undefined'?globalThis:this);
