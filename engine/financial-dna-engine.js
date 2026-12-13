/* MY WAY Financial DNA 2.0 — explainable behavior patterns from recorded data. */
(function(root){
'use strict';
const DAY=86400000;
const ESSENTIAL=new Set(['food','groceries','еда','продукты','азық-түлік','housing','жильё','жилье','тұрғын үй','transport','транспорт','көлік','health','здоровье','денсаулық','utilities','коммунальные услуги']);
function toTime(value){
 if(value instanceof Date)return value.getTime();
 if(typeof value==='number'&&Number.isFinite(value))return value>0&&value<1e12?value*1000:value;
 if(typeof value==='string'&&value.trim()){const n=Number(value);if(Number.isFinite(n)&&n>0)return n<1e12?n*1000:n;return Date.parse(value);}
 return NaN;
}
function analyze(transactions,options={}){
 const now=Number.isFinite(options.now)?options.now:Date.now();
 const days=Number.isFinite(options.days)?Math.max(1,options.days):90;
 const start=now-days*DAY;
 const source=Array.isArray(transactions)?transactions:[];
 const valid=source.map(tx=>({...tx,_time:toTime(tx?.date)})).filter(tx=>tx&&(tx.type==='income'||tx.type==='expense')&&Number.isFinite(Number(tx.amount))&&Number(tx.amount)>0&&Number.isFinite(tx._time)&&tx._time<=now&&tx._time>=start);
 const income=valid.filter(tx=>tx.type==='income').reduce((sum,tx)=>sum+Number(tx.amount),0);
 const expenses=valid.filter(tx=>tx.type==='expense').reduce((sum,tx)=>sum+Number(tx.amount),0);
 const byCategory=new Map();let essential=0;
 for(const tx of valid){if(tx.type!=='expense')continue;const category=String(tx.category||'Other').trim()||'Other';const amount=Number(tx.amount);const item=byCategory.get(category)||{amount:0,count:0};item.amount+=amount;item.count++;byCategory.set(category,item);if(ESSENTIAL.has(category.toLowerCase()))essential+=amount;}
 const categories=[...byCategory.entries()].map(([name,item])=>({name,amount:item.amount,count:item.count,share:expenses>0?item.amount/expenses:0})).sort((a,b)=>b.amount-a.amount);
 const activeDays=new Set(valid.map(tx=>new Date(tx._time).toISOString().slice(0,10))).size;
 const net=income-expenses,savingsRate=income>0?net/income:null;
 const quality=valid.length>=20?'moderate':valid.length>=8?'limited':'insufficient';
 const top=categories[0]||null;
 const repeatCategories=categories.filter(item=>item.count>=3).length;
 const coverage= Math.min(1,activeDays/days);
 const patterns={
  activity:activeDays>=20?'frequent':activeDays>=8?'occasional':'sparse',
  savings:savingsRate===null?'unknown':savingsRate>=.2?'strong-surplus':savingsRate>=.1?'positive-surplus':savingsRate>=0?'thin-surplus':'negative-balance',
  concentration:top&&top.share>=.5?'high':top&&top.share>=.3?'moderate':'distributed',
  repeatCategories
 };
 const observations=[];
 if(!valid.length)observations.push({code:'no-data',severity:'info'});
 else{
  if(income>0&&expenses>income)observations.push({code:'spending-exceeds-income',severity:'warning'});
  if(savingsRate!==null&&savingsRate>=0&&savingsRate<.1)observations.push({code:'low-surplus',severity:'info'});
  if(top)observations.push({code:'top-category',severity:'info',category:top.name,share:top.share});
  if(top&&top.share>=.5)observations.push({code:'high-concentration',severity:'info',category:top.name,share:top.share});
  if(valid.length<8)observations.push({code:'small-sample',severity:'warning'});
 }
 return {periodDays:days,transactionCount:valid.length,activeDays,coverage,income,expenses,net,savingsRate,essentialExpenses:essential,otherExpenses:Math.max(0,expenses-essential),categories,observations,dataQuality:quality,patterns,limitations:['Analysis uses only valid transactions inside the selected period.','Category labels are taken from user data; unrecognized categories are not automatically classified as essential.','A positive net amount is not proof of available cash or financial safety.']};
}
const api={analyze};if(typeof module!=='undefined'&&module.exports)module.exports=api;if(root)root.MYWAY_FINANCIAL_DNA_ENGINE=api;
})(typeof globalThis!=='undefined'?globalThis:this);
