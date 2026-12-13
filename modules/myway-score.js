(function(root){
'use strict';
const COPY={
ru:{title:'MY WAY Score',sub:'Показатель финансовой устойчивости по записанным операциям за 90 дней.',points:'баллов из 100',low:'Есть зоны для улучшения',good:'Есть возможности улучшить',strong:'Устойчивая картина по записям',cash:'Баланс доходов и расходов',save:'Доля оставшихся средств',budget:'Соблюдение бюджетов',regular:'Регулярность записей',noBudget:'Бюджеты не настроены — показатель пересчитан без этого пункта.',noIncome:'Нет записанных доходов: доля сбережений не оценивается.',noData:'Добавь не менее 8 корректных операций за последние 90 дней. Пока Score не рассчитывается.',disclaimer:'Это учебный индикатор по данным приложения, не кредитный рейтинг, не оценка личности и не гарантия финансовой безопасности. Незаписанные наличные и счета не учитываются.',basis:'Как считается показатель',method:'Баланс — до 40 баллов; доля остатка — до 30; соблюдение заданных бюджетов — до 20; регулярность записей — до 10. Если бюджетов нет, вес распределяется между доступными показателями.',sample:'Операций',days:'Активных дней',refresh:'Score обновляется автоматически после добавления операций и бюджетов.'},
kz:{title:'MY WAY Score',sub:'90 күндегі енгізілген операциялар негізіндегі қаржылық тұрақтылық көрсеткіші.',points:'100 балдан',low:'Жақсартуға болатын тұстар бар',good:'Жақсартуға мүмкіндік бар',strong:'Жазбалар бойынша тұрақты көрініс',cash:'Кіріс пен шығыс балансы',save:'Қалған қаражат үлесі',budget:'Бюджетті сақтау',regular:'Жазбалардың тұрақтылығы',noBudget:'Бюджет орнатылмаған — көрсеткіш онсыз қайта есептелді.',noIncome:'Кіріс жазылмаған: жинақ үлесі бағаланбайды.',noData:'Соңғы 90 күнде кемінде 8 дұрыс операция енгіз. Әзірге Score есептелмейді.',disclaimer:'Бұл қолданба деректеріне негізделген оқу көрсеткіші. Ол кредиттік рейтинг те, тұлға бағасы да, қаржылық қауіпсіздік кепілі де емес.',basis:'Көрсеткіш қалай есептеледі',method:'Баланс — 40 балға дейін; қалған үлес — 30; бюджеттерді сақтау — 20; жазба тұрақтылығы — 10. Бюджет болмаса, салмақ қолжетімді көрсеткіштерге бөлінеді.',sample:'Операция',days:'Белсенді күн',refresh:'Score операциялар мен бюджеттер қосылғанда автоматты жаңарады.'},
en:{title:'MY WAY Score',sub:'A financial resilience indicator based on recorded activity over 90 days.',points:'out of 100',low:'Room for improvement',good:'Improvement opportunities',strong:'Consistent recorded picture',cash:'Income and expense balance',save:'Share remaining',budget:'Budget adherence',regular:'Recording consistency',noBudget:'No budgets are set — the score is recalculated without this component.',noIncome:'No recorded income: savings share is not assessed.',noData:'Add at least 8 valid transactions from the last 90 days. The score is not calculated yet.',disclaimer:'An educational indicator based on app data, not a credit score, personality rating, or guarantee of financial safety. Unrecorded cash and accounts are not included.',basis:'How the score works',method:'Cash flow — up to 40 points; remaining share — up to 30; budget adherence — up to 20; recording consistency — up to 10. Without budgets, weights are redistributed across available components.',sample:'Transactions',days:'Active days',refresh:'The score updates automatically when transactions and budgets change.'}
};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(data,fmt,lang){
 const c=COPY[lang]||COPY.ru,content=document.getElementById('content');
 if(!content)return;
 const r=root.MYWAY_FINANCIAL_DNA_ENGINE?.analyze(data.transactions||[],{days:90});
 if(!r){content.innerHTML='<section class="card">MY WAY Score is temporarily unavailable.</section>';return;}
 if(r.transactionCount<8){
  content.innerHTML='<section class="mw-score"><header class="mw-score-hero"><div class="mw-score-kicker">✦ MY WAY · FINANCIAL WELLNESS</div><h2>'+c.title+'</h2><p>'+c.sub+'</p></header><article class="card mw-score-empty"><div class="mw-score-empty-icon">◇</div><h3>'+c.low+'</h3><p>'+c.noData+'</p><small>'+r.transactionCount+' / 8 '+c.sample.toLowerCase()+'</small></article><p class="mw-score-disclaimer">'+c.disclaimer+'</p></section>';
  return;
 }
 const budgets=Array.isArray(data.budgets)?data.budgets:[],now=new Date(),key=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
 const active=budgets.filter(b=>b&&b.month===key&&Number(b.limit)>0);
 const tx=Array.isArray(data.transactions)?data.transactions:[];
 const start=new Date(now.getFullYear(),now.getMonth(),1).getTime();
 const spent={};tx.forEach(t=>{const d=Number(t.date)||Date.parse(t.date);if(t.type==='expense'&&d>=start&&d<=Date.now()){const k=String(t.category||'Другое');spent[k]=(spent[k]||0)+(Number(t.amount)||0);}});
 const components=[];
 const cash=r.income>0?Math.max(0,Math.min(40,40*(r.net/r.income+0.25)/0.25)):null;
 components.push({label:c.cash,score:cash,max:40,detail:r.income>0?(r.net>=0?'+'+Math.round(r.net/r.income*100)+'%':Math.round(r.net/r.income*100)+'%'):c.noIncome});
 const saving=r.savingsRate===null?null:Math.max(0,Math.min(30,r.savingsRate/.2*30));
 components.push({label:c.save,score:saving,max:30,detail:r.savingsRate===null?'—':Math.round(r.savingsRate*100)+'%'});
 if(active.length){const within=active.filter(b=>(spent[b.category]||0)<=Number(b.limit)).length;components.push({label:c.budget,score:within/active.length*20,max:20,detail:within+'/'+active.length});}
 const regular=Math.min(10,r.activeDays/20*10);components.push({label:c.regular,score:regular,max:10,detail:r.activeDays+' '+c.days.toLowerCase()});
 const available=components.filter(x=>x.score!==null),max=available.reduce((s,x)=>s+x.max,0),raw=available.reduce((s,x)=>s+x.score,0),score=max?Math.round(raw/max*100):null;
 const money=v=>typeof fmt==='function'?fmt(v):new Intl.NumberFormat('ru-RU').format(v)+' ₸';
 const rows=components.map(x=>'<div class="mw-score-row"><div class="mw-score-row-head"><strong>'+esc(x.label)+'</strong><span>'+ (x.score===null?'—':Math.round(x.score)+' / '+x.max)+'</span></div><div class="mw-score-track"><i style="width:'+(x.score===null?0:Math.max(0,x.score/x.max*100))+'%"></i></div><small>'+esc(x.detail)+'</small></div>').join('');
 const status=score>=75?c.strong:score>=45?c.good:c.low;
 const circumference=2*Math.PI*66,dash=score===null?0:circumference*score/100;
 content.innerHTML='<section class="mw-score"><header class="mw-score-hero"><div class="mw-score-kicker">✦ MY WAY · FINANCIAL WELLNESS</div><h2>'+c.title+'</h2><p>'+c.sub+'</p></header><div class="card mw-score-main"><div class="mw-score-ring"><svg viewBox="0 0 160 160" role="img" aria-label="'+score+' '+c.points+'"><circle cx="80" cy="80" r="66" class="mw-score-ring-bg"/><circle cx="80" cy="80" r="66" class="mw-score-ring-value" style="stroke-dasharray:'+dash+' '+circumference+'"/></svg><div><strong>'+score+'</strong><small>/100</small></div></div><div class="mw-score-status">'+esc(status)+'</div><div class="mw-score-meta">'+r.transactionCount+' '+esc(c.sample.toLowerCase())+' · '+r.activeDays+' '+esc(c.days.toLowerCase())+'</div></div><article class="card mw-score-breakdown"><h3>'+esc(c.basis)+'</h3>'+rows+(active.length?'':'<p class="mw-score-note">'+esc(c.noBudget)+'</p>')+'</article><article class="card mw-score-breakdown"><h3>'+esc(c.refresh)+'</h3><p>'+esc(c.method)+'</p></article><p class="mw-score-disclaimer">'+esc(c.disclaimer)+'</p></section>';
}
root.MYWAY_SCORE={render};
})(typeof globalThis!=='undefined'?globalThis:this);
