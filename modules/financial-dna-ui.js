(function (root) {
  'use strict';
  const COPY = {
    ru:{title:'Financial DNA',sub:'Объяснимый профиль финансовых привычек за последние 90 дней.',income:'Доходы',expenses:'Расходы',net:'Разница доходов и расходов',rate:'Доля остатка от дохода',quality:'Качество данных',count:'Операций учтено',days:'Активных дней',categories:'Структура расходов',empty:'Недостаточно данных для анализа. Добавь несколько операций и вернись сюда.',warning:'Это аналитика введённых данных, а не финансовая рекомендация. Проверь категории и полноту операций.',top:'Наибольшая категория расходов',overspend:'За выбранный период расходы превышают доходы.',low:'Остаток меньше 10% от дохода. Это наблюдение, а не оценка пользователя.',noIncome:'Доходы за период не указаны — долю накоплений рассчитать нельзя.',limited:'Ограниченная выборка',moderate:'Есть базовая выборка',insufficient:'Недостаточно данных'},
    kz:{title:'Financial DNA',sub:'Соңғы 90 күндегі қаржылық әдеттердің түсіндірілетін профилі.',income:'Кірістер',expenses:'Шығыстар',net:'Кірістер мен шығыстар айырмасы',rate:'Кірістен қалған үлес',quality:'Деректер сапасы',count:'Ескерілген операциялар',days:'Белсенді күндер',categories:'Шығыстар құрылымы',empty:'Талдау үшін деректер жеткіліксіз. Бірнеше операция қосып, кейін қайта орал.',warning:'Бұл енгізілген деректердің талдауы, қаржылық кеңес емес. Санаттар мен операциялардың толықтығын тексер.',top:'Ең көп шығын санаты',overspend:'Таңдалған кезеңде шығыстар кірістерден асып кетті.',low:'Кірістің 10%-ынан аз бөлігі қалды. Бұл бақылау, пайдаланушыға баға емес.',noIncome:'Кезеңде кіріс көрсетілмеген — жинақ үлесін есептеу мүмкін емес.',limited:'Шектеулі деректер',moderate:'Бастапқы деректер бар',insufficient:'Деректер жеткіліксіз'},
    en:{title:'Financial DNA',sub:'An explainable profile of financial patterns over the last 90 days.',income:'Income',expenses:'Expenses',net:'Income minus expenses',rate:'Share remaining from income',quality:'Data quality',count:'Transactions included',days:'Active days',categories:'Spending structure',empty:'There is not enough data to analyze yet. Add a few transactions and return here.',warning:'This analyzes entered data; it is not financial advice. Check category labels and transaction completeness.',top:'Largest spending category',overspend:'Expenses exceeded income in the selected period.',low:'Less than 10% of income remained. This is an observation, not a judgment.',noIncome:'No income was recorded in this period, so a savings share cannot be calculated.',limited:'Limited sample',moderate:'Basic sample available',insufficient:'Insufficient data'}
  };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function render(data, fmt, lang) {
    const copy = COPY[lang] || COPY.ru;
    const result = root.MYWAY_FINANCIAL_DNA_ENGINE.analyze(data.transactions || [], { days:90 });
    const money = value => typeof fmt === 'function' ? fmt(value) : new Intl.NumberFormat('ru-RU').format(value) + ' ₸';
    const quality = copy[result.dataQuality] || copy.insufficient;
    const cards = [
      [copy.income, money(result.income)], [copy.expenses, money(result.expenses)],
      [copy.net, money(result.net)], [copy.rate, result.savingsRate === null ? '—' : (result.savingsRate*100).toFixed(1)+'%']
    ];
    const metrics = cards.map(([label,value]) => '<div class="card"><div class="clbl">'+esc(label)+'</div><div class="bal-amount" style="font-size:20px;margin-top:10px;">'+esc(value)+'</div></div>').join('');
    const bars = result.categories.length ? result.categories.slice(0,6).map(item => {
      const width = Math.max(2, Math.round(item.share*100));
      return '<div style="margin:10px 0;"><div style="display:flex;justify-content:space-between;gap:10px;font-size:12px;"><strong>'+esc(item.name)+'</strong><span>'+esc(money(item.amount))+' · '+Math.round(item.share*100)+'%</span></div><div style="height:7px;background:var(--bg4);border-radius:9px;margin-top:5px;overflow:hidden;"><div style="height:100%;width:'+width+'%;background:var(--acc2);border-radius:9px;"></div></div></div>';
    }).join('') : '<p style="color:var(--tx2);font-size:12px;">'+esc(copy.empty)+'</p>';
    const observations = result.observations.map(item => {
      if(item.code==='spending-exceeds-income') return copy.overspend;
      if(item.code==='low-surplus') return copy.low;
      if(item.code==='no-data') return copy.empty;
      if(item.code==='small-sample') return copy.limited;
      if(item.code==='top-category') return copy.top+': '+item.category+' ('+Math.round(item.share*100)+'%).';
      return '';
    }).filter(Boolean);
    document.getElementById('content').innerHTML =
      '<section style="display:grid;gap:14px;">'+
      '<div class="card"><div class="clbl"><i class="fas fa-fingerprint"></i> '+esc(copy.title)+'</div><h2 style="margin:8px 0;font-size:22px;">'+esc(copy.sub)+'</h2><div style="font-size:12px;color:var(--tx2);">'+esc(copy.quality)+': <strong>'+esc(quality)+'</strong> · '+esc(copy.count)+': '+result.transactionCount+' · '+esc(copy.days)+': '+result.activeDays+'</div></div>'+
      '<div class="grid2">'+metrics+'</div>'+
      '<div class="grid2"><div class="card"><div class="clbl">'+esc(copy.categories)+'</div>'+bars+'</div><div class="card"><div class="clbl">'+esc(copy.top)+'</div>'+(observations.length?'<ul style="padding-left:18px;line-height:1.8;font-size:13px;">'+observations.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'<p style="font-size:12px;color:var(--tx2);">'+esc(copy.empty)+'</p>')+'<p style="margin-top:14px;font-size:11px;color:var(--tx2);">'+esc(copy.warning)+'</p></div></div></section>';
  }
  const api = { render };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.MYWAY_FINANCIAL_DNA = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
