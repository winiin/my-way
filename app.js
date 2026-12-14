// ═══════════════════════════════════════
// MY WAY — Complete App v5.0
// ═══════════════════════════════════════

// ── LANGUAGES ──────────────────────────
const L = {
  ru:{
    appSub:'Твой финансовый путь',
    aiLoading:'Анализирую…',
    demoAccess:'Попробовать демо без регистрации', demoDescription:'Демо использует вымышленные данные. Изменения сохраняются только на этом устройстве.', demoUser:'Демо-пользователь', demoData:'Демонстрационные данные', localMode:'Локальный режим', cloudMode:'Облачная синхронизация', cloudPending:'Синхронизация…', cloudError:'Нет связи с облаком', cloudSaved:'Сохранено в облаке', exportBackup:'Скачать резервную копию', aiUnavailable:'ИИ-сервис не подключён. Аналитика работает в локальном режиме.', emailConfirmation:'Проверьте почту и подтвердите адрес, чтобы завершить регистрацию.',
    login:'Войти', register:'Регистрация',
    loginBtn:'Войти', registerBtn:'Создать аккаунт',
    emailPh:'Email', passPh:'Пароль', namePh:'Ваше имя', passPh2:'Пароль',
    demo:'На GitHub Pages аккаунт хранится в этом браузере.',
    nav:{dashboard:'Дашборд',universe:'Вселенная MY WAY',transactions:'Транзакции',cards:'Карты',deposits:'Депозиты',stats:'Статистика',goals:'Цели',gamification:'Игра',ai:'ИИ-советник',tips:'Советы мудрецов',import:'Импорт PDF',credits:'Кредиты',financialDNA:'Финансовый профиль',mywayScore:'MY WAY Score',personalRoadmap:'Личный маршрут',lifePlanner:'План жизни',futureSimulator:'Симулятор будущего',habits:'Привычки',tasks:'Задачи',games:'Мини-игры',learning:'Обучение',shop:'Магазин',more:'Ещё',subscriptions:'Подписки',budgets:'Бюджет',},
    balance:'Баланс', income:'Доходы', expense:'Расходы',
    txTitle:'Добавить операцию', txPh:'"Кофе 350" или "Зарплата 200000"',
    addBtn:'Добавить', clearBtn:'Очистить',
    allOps:'Все операции', all:'Все', incomes:'Доходы', expenses:'Расходы',
    noTx:'Нет операций', deleteTx:'Удалить операцию?',
    quickT:[['☕ Кофе','Кофе 350'],['🍽 Обед','Обед 1500'],['🚗 Такси','Такси 800'],['🛒 Продукты','Продукты 5000'],['💰 ЗП','Зарплата 300000'],['📈 Инвест','Инвестиции 20000']],
    newGoal:'Новая цель', goalNamePh:'Название', goalAmtPh:'Сумма ₸', createGoal:'Создать',
    myGoals:'Мои цели', noGoals:'Нет целей', contribute:'Сколько внести? (₸)',
    deleteGoal:'Удалить цель?', renameGoal:'Новое название:',
    depTitle:'Депозиты', newDep:'Новый депозит', depName:'Название',
    depAmt:'Сумма (₸)', depRate:'Ставка % год.', depTerm:'Срок (мес.)', addDep:'Добавить',
    myDeps:'Мои депозиты', noDeps:'Нет депозитов', delDep:'Удалить депозит?',
    months:'мес', perYear:'% год',
    aiTitle:'Финансовый помощник', aiGreet:'Привет! 👋 Я помогу разобраться с бюджетом, расходами и целями. В демо доступны локальные подсказки.',
    aiPh:'Задайте вопрос...', aiAnalysis:'Анализ финансов', refreshBtn:'Обновить',
    tipsTitle:'Советы мудрецов', tipsDesc:'Принципы накопления от великих инвесторов и предпринимателей',
    importTitle:'Импорт и анализ PDF-выписки', importDesc:'Загрузите PDF-выписку. MY WAY извлечёт доступный текст и попробует распознать операции локально. Проверьте данные перед импортом.',
    importBtn:'Загрузить PDF', importProcess:'ИИ анализирует файл...',
    importSuccess:'Импортировано операций:', importError:'Не удалось распознать PDF файл',
    monthly:'По месяцам', monthComp:'Сравнение месяцев',
    profile:'Профиль', logout:'Выйти',
    online:'Онлайн', level:'Уровень',
    myCards:'Мои карты', addCard:'Добавить карту', noCards:'Нет карт',
    cardNum:'Номер карты', cardHolder:'Держатель', cardBank:'Банк', cardExpiry:'Срок',
    paySystem:'Платёжная система', cardColor:'Цвет',
    spent:'Потрачено', numOps:'Операций',
    stats:'Статистика', multiCur:'Мультивалюта', byCat:'По категориям', by7:'По дням (7 дней)',
    noExp:'Нет расходов', cardStats:'Расходы по картам',
    roadmap:'Прогресс', pickGoal:'Выберите цель', goalDone:'🎉 Цель достигнута!',
    start:'Старт', finish:'Финиш',
    quests:'Квесты', achievements:'Достижения',
    addSpend:'+ Трата по карте', spendQ:'Трата (напр. "Кофе 350"):',
    confirm_clear:'Удалить все операции?',
    export:'Экспорт', exportDone:'Отчёт сохранён',
    quickActs:'Быстрые действия', lastOps:'Последние операции',
    activeGoal:'Активная цель', noActiveGoal:'Нет активной цели',
    passRules:'Требования: мин. 8 символов, 1 заглавная, 1 строчная, 1 цифра, 1 спецсимвол',
    passWeak:'Пароль не соответствует требованиям',
    userNotFound:'Пользователь не найден', wrongPass:'Неверный пароль',
    emailExists:'Email уже зарегистрирован', badEmail:'Некорректный email',
    enterName:'Введите имя', fillAll:'Заполните все поля',
    savingsRate:'Норма сбережений', curRates:'Курсы валют',
    monthInc:'Доходы', monthExp:'Расходы', monthBal:'Баланс',
    compTitle:'Сравнение месяцев — плюс или минус?',
    addSpendCard:'Добавить трату',
  },
  kz:{
    appSub:'Сенің қаржылық жолың',
    aiLoading:'Талдап жатырмын…',
    demoAccess:'Тіркелусіз демоны көру', demoDescription:'Демода ойдан шығарылған деректер қолданылады. Өзгерістер тек осы құрылғыда сақталады.', demoUser:'Демо пайдаланушы', demoData:'Демонстрациялық деректер', localMode:'Жергілікті режим', cloudMode:'Бұлтпен синхрондау', cloudPending:'Синхрондалуда…', cloudError:'Бұлтпен байланыс жоқ', cloudSaved:'Бұлтта сақталды', exportBackup:'Сақтық көшірмені жүктеу', aiUnavailable:'ЖИ қызметі қосылмаған. Талдау жергілікті режимде орындалады.', emailConfirmation:'Тіркелуді аяқтау үшін поштаңызды тексеріп, мекенжайды растаңыз.',
    login:'Кіру', register:'Тіркелу',
    loginBtn:'Кіру', registerBtn:'Аккаунт жасау',
    emailPh:'Email', passPh:'Құпия сөз', namePh:'Атыңыз', passPh2:'Құпия сөз',
    demo:'GitHub Pages нұсқасында аккаунт осы браузерде сақталады.',
    nav:{dashboard:'Басты',universe:'MY WAY әлемі',transactions:'Операциялар',cards:'Карталар',deposits:'Депозиттер',stats:'Статистика',goals:'Мақсаттар',gamification:'Ойын',ai:'ЖИ-кеңесші',tips:'Данышпандар кеңесі',import:'Импорт PDF',credits:'Кредиттер',financialDNA:'Қаржылық профиль',mywayScore:'MY WAY Score',personalRoadmap:'Жеке маршрут',lifePlanner:'Өмір жоспары',futureSimulator:'Болашақ симуляторы',habits:'Әдеттер',tasks:'Тапсырмалар',games:'Шағын ойындар',learning:'Оқу',shop:'Дүкен',more:'Тағы',subscriptions:'Жазылымдар',budgets:'Бюджет',},
    balance:'Баланс', income:'Кірістер', expense:'Шығыстар',
    txTitle:'Операция қосу', txPh:'"Кофе 350" немесе "Жалақы 200000"',
    addBtn:'Қосу', clearBtn:'Тазалау',
    allOps:'Барлық операциялар', all:'Барлығы', incomes:'Кірістер', expenses:'Шығыстар',
    noTx:'Операциялар жоқ', deleteTx:'Операцияны жою?',
    quickT:[['☕ Кофе','Кофе 350'],['🍽 Түскі ас','Обед 1500'],['🚗 Такси','Такси 800'],['🛒 Азық-түлік','Продукты 5000'],['💰 ЖА','Зарплата 300000'],['📈 Инвест','Инвестиции 20000']],
    newGoal:'Жаңа мақсат', goalNamePh:'Атауы', goalAmtPh:'Сомасы ₸', createGoal:'Жасау',
    myGoals:'Мақсаттарым', noGoals:'Мақсат жоқ', contribute:'Қанша енгізу? (₸)',
    deleteGoal:'Мақсатты жою?', renameGoal:'Жаңа атау:',
    depTitle:'Депозиттер', newDep:'Жаңа депозит', depName:'Атауы',
    depAmt:'Сомасы (₸)', depRate:'Жылдық пайыз', depTerm:'Мерзімі (ай)', addDep:'Қосу',
    myDeps:'Менің депозиттерім', noDeps:'Депозит жоқ', delDep:'Депозитті жою?',
    months:'ай', perYear:'% жыл',
    aiTitle:'Қаржы көмекшісі', aiGreet:'Сәлем! 👋 Бюджет, шығыстар және мақсаттарды түсінуге көмектесемін. Демода жергілікті кеңестер қолжетімді.',
    aiPh:'Сұрақ қойыңыз...', aiAnalysis:'Қаржы талдауы', refreshBtn:'Жаңарту',
    tipsTitle:'Данышпандар кеңесі', tipsDesc:'Ұлы инвесторлар мен кәсіпкерлердің жинақтау принциптері',
    importTitle:'PDF үзіндісін импорттау және талдау', importDesc:'Банктің PDF үзіндісін жүктеңіз. MY WAY мәтінді құрылғыда шығарып, операцияларды жергілікті түрде тануға тырысады. Импорт алдында деректерді тексеріңіз.',
    importBtn:'PDF жүктеу', importProcess:'ЖИ файлды талдауда...',
    importSuccess:'Импортталды:', importError:'PDF файлды тану мүмкін болмады',
    monthly:'Ай бойынша', monthComp:'Айларды салыстыру',
    profile:'Профиль', logout:'Шығу',
    online:'Онлайн', level:'Деңгей',
    myCards:'Менің карталарым', addCard:'Карта қосу', noCards:'Карта жоқ',
    cardNum:'Карта нөмірі', cardHolder:'Иесі', cardBank:'Банк', cardExpiry:'Мерзімі',
    paySystem:'Төлем жүйесі', cardColor:'Түсі',
    spent:'Жұмсалды', numOps:'Операция',
    stats:'Статистика', multiCur:'Мультивалюта', byCat:'Санаттар бойынша', by7:'Күндер бойынша (7 күн)',
    noExp:'Шығыс жоқ', cardStats:'Карталар бойынша шығыстар',
    roadmap:'Барыс', pickGoal:'Мақсатты таңдаңыз', goalDone:'🎉 Мақсатқа жетті!',
    start:'Басталу', finish:'Аяқталу',
    quests:'Тапсырмалар', achievements:'Жетістіктер',
    addSpend:'+ Карта бойынша шығыс', spendQ:'Шығыс (мыс. "Кофе 350"):',
    confirm_clear:'Барлық операцияларды жою?',
    export:'Экспорт', exportDone:'Есеп сақталды',
    quickActs:'Жылдам әрекеттер', lastOps:'Соңғы операциялар',
    activeGoal:'Белсенді мақсат', noActiveGoal:'Белсенді мақсат жоқ',
    passRules:'Талаптар: мін. 8 таңба, 1 бас, 1 кіші, 1 сан, 1 арнайы таңба',
    passWeak:'Құпия сөз талаптарға сай емес',
    userNotFound:'Пайдаланушы табылмады', wrongPass:'Қате құпия сөз',
    emailExists:'Email тіркелген', badEmail:'Email дұрыс емес',
    enterName:'Атыңызды енгізіңіз', fillAll:'Барлық өрістерді толтырыңыз',
    savingsRate:'Жинақ мөлшері', curRates:'Валюта бағамдары',
    monthInc:'Кірістер', monthExp:'Шығыстар', monthBal:'Баланс',
    compTitle:'Айларды салыстыру — плюс па, минус па?',
    addSpendCard:'Шығыс қосу',
  },
  en:{
    appSub:'Your financial path',
    aiLoading:'Analyzing…',
    demoAccess:'Explore demo without signing up', demoDescription:'The demo uses fictional data. Changes are saved only on this device.', demoUser:'Demo user', demoData:'Demo data', localMode:'Local mode', cloudMode:'Cloud sync', cloudPending:'Syncing…', cloudError:'Cloud connection unavailable', cloudSaved:'Saved to cloud', exportBackup:'Download backup', aiUnavailable:'AI service is not connected. Insights are running in local mode.', emailConfirmation:'Check your email and confirm your address to finish signing up.',
    login:'Login', register:'Register',
    loginBtn:'Login', registerBtn:'Create account',
    emailPh:'Email', passPh:'Password', namePh:'Your name', passPh2:'Password',
    demo:'On GitHub Pages, your account stays in this browser.',
    nav:{dashboard:'Dashboard',universe:'MY WAY Universe',transactions:'Transactions',cards:'Cards',deposits:'Deposits',stats:'Statistics',goals:'Goals',gamification:'Game',ai:'AI Advisor',tips:'Wisdom Tips',import:'PDF Import',credits:'Credits',financialDNA:'Financial DNA',mywayScore:'MY WAY Score',personalRoadmap:'Personal Roadmap',lifePlanner:'Life Planner',futureSimulator:'Future Simulator',habits:'Habits',tasks:'Tasks',games:'Mini-games',learning:'Learning',shop:'Shop',more:'More',subscriptions:'Subscriptions',budgets:'Budgets',},
    balance:'Balance', income:'Income', expense:'Expenses',
    txTitle:'Add transaction', txPh:'"Coffee 350" or "Salary 200000"',
    addBtn:'Add', clearBtn:'Clear',
    allOps:'All transactions', all:'All', incomes:'Income', expenses:'Expenses',
    noTx:'No transactions', deleteTx:'Delete transaction?',
    quickT:[['☕ Coffee','Coffee 350'],['🍽 Lunch','Lunch 1500'],['🚗 Taxi','Taxi 800'],['🛒 Groceries','Groceries 5000'],['💰 Salary','Salary 300000'],['📈 Invest','Investment 20000']],
    newGoal:'New goal', goalNamePh:'Name', goalAmtPh:'Amount ₸', createGoal:'Create',
    myGoals:'My goals', noGoals:'No goals', contribute:'How much to add? (₸)',
    deleteGoal:'Delete goal?', renameGoal:'New name:',
    depTitle:'Deposits', newDep:'New deposit', depName:'Name',
    depAmt:'Amount (₸)', depRate:'Annual rate %', depTerm:'Term (months)', addDep:'Add',
    myDeps:'My deposits', noDeps:'No deposits', delDep:'Delete deposit?',
    months:'mo', perYear:'% p.a.',
    aiTitle:'Financial assistant', aiGreet:'Hi! 👋 I can help you explore budgets, expenses, and goals. Local guidance is available in demo mode.',
    aiPh:'Ask a question...', aiAnalysis:'Financial analysis', refreshBtn:'Refresh',
    tipsTitle:'Wisdom Tips', tipsDesc:'Wealth-building principles from great investors and entrepreneurs',
    importTitle:'Import and analyze a PDF statement', importDesc:'Upload a PDF statement. MY WAY extracts available text and attempts to recognize transactions locally. Review the results before importing.',
    importBtn:'Upload PDF', importProcess:'AI is analyzing file...',
    importSuccess:'Imported transactions:', importError:'Could not parse PDF file',
    monthly:'Monthly', monthComp:'Monthly comparison',
    profile:'Profile', logout:'Log out',
    online:'Online', level:'Level',
    myCards:'My cards', addCard:'Add card', noCards:'No cards',
    cardNum:'Card number', cardHolder:'Holder', cardBank:'Bank', cardExpiry:'Expiry',
    paySystem:'Payment system', cardColor:'Color',
    spent:'Spent', numOps:'Transactions',
    stats:'Statistics', multiCur:'Multi-currency', byCat:'By category', by7:'By day (7 days)',
    noExp:'No expenses', cardStats:'Expenses by card',
    roadmap:'Progress', pickGoal:'Pick a goal', goalDone:'🎉 Goal achieved!',
    start:'Start', finish:'Finish',
    quests:'Quests', achievements:'Achievements',
    addSpend:'+ Add card expense', spendQ:'Expense (e.g. "Coffee 350"):',
    confirm_clear:'Delete all transactions?',
    export:'Export', exportDone:'Report saved',
    quickActs:'Quick actions', lastOps:'Recent transactions',
    activeGoal:'Active goal', noActiveGoal:'No active goal',
    passRules:'Requirements: min. 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char',
    passWeak:'Password does not meet requirements',
    userNotFound:'User not found', wrongPass:'Wrong password',
    emailExists:'Email already registered', badEmail:'Invalid email',
    enterName:'Enter your name', fillAll:'Fill in all fields',
    savingsRate:'Savings rate', curRates:'Exchange rates',
    monthInc:'Income', monthExp:'Expenses', monthBal:'Balance',
    compTitle:'Monthly comparison — plus or minus?',
    addSpendCard:'Add expense',
  }
};

let LANG = 'ru';
function t(k) { return (L[LANG]||L.ru)[k] || (L.ru)[k] || k; }
function tn(k,sub) { const o=(L[LANG]||L.ru)[k]; return (o&&o[sub])||(L.ru[k]&&L.ru[k][sub])||sub; }

// ── CURRENCIES ─────────────────────────
const CUR = {
  KZT:{sym:'₸',name:'Тенге',  flag:'🇰🇿',rate:1},
  RUB:{sym:'₽',name:'Рубль',  flag:'🇷🇺',rate:0.21},
  USD:{sym:'$',name:'Dollar',  flag:'🇺🇸',rate:0.00215},
  EUR:{sym:'€',name:'Euro',    flag:'🇪🇺',rate:0.00198},
  CNY:{sym:'¥',name:'Yuan',   flag:'🇨🇳',rate:0.0155},
  AED:{sym:'د.إ',name:'Dirham',flag:'🇦🇪',rate:0.0079},
  GBP:{sym:'£',name:'Pound',  flag:'🇬🇧',rate:0.00171},
};
let CUR_KEY = 'KZT';
let DARK = true;

// Пользовательский текст (название карты, держатель, текст операции, название
// цели и т.д.) рендерится через innerHTML/template-строки. Без экранирования
// строка вида <img onerror=...> сохранённая в собственных данных пользователя
// выполнилась бы у него же при следующем открытии — экранируем перед вставкой.
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
}

function fmtAmt(kzt) {
  const c = CUR[CUR_KEY]||CUR.KZT;
  const v = kzt * c.rate;
  const locale = LANG==='en' ? 'en-US' : LANG==='kz' ? 'kk-KZ' : 'ru-RU';
  if(Math.abs(v)>=1e6) return `${(v/1e6).toFixed(2)}M ${c.sym}`;
  if(Math.abs(v)>=1e3) return `${(v/1e3).toFixed(1)}K ${c.sym}`;
  const digits = CUR_KEY==='KZT' ? 0 : 2;
  return `${v.toLocaleString(locale,{minimumFractionDigits:digits,maximumFractionDigits:digits})} ${c.sym}`;
}

function catEmoji(cat) {
  const m={'Еда':'🍽','Транспорт':'🚗','Развлечения':'🎬','Жильё':'🏠','Инвестиции':'📈',
    'Здоровье':'🏥','Одежда':'👗','Доход':'💰','Учёба':'📚','Связь':'📱','Красота':'💄',
    'Кафе/Доставка':'☕','Подарки':'🎁','Большая покупка':'🛍','Путешествие':'✈️',
    'Стипендия':'🎓','Зарплата':'💼','Перевод':'💸','Прочее':'📦','Food':'🍽','Transport':'🚗','Other':'📦'};
  return m[cat]||'📦';
}

// ── SECURITY UTILS ─────────────────────
// ── PASSWORD HASHING (Web Crypto, PBKDF2-SHA256) ───────────
// NOTE: the whole app is a static frontend using localStorage as its
// "database", so this still runs in the browser. PBKDF2+random salt is
// far stronger than a custom hash and stops a raw password ever being
// stored — but it does NOT replace real server-side auth. Before going
// live, move account creation/login to a real backend (see server.js).
function bytesToHex(bytes){ return Array.from(bytes).map(b=>b.toString(16).padStart(2,'0')).join(''); }
function hexToBytes(hex){ const arr=new Uint8Array(hex.length/2); for(let i=0;i<arr.length;i++) arr[i]=parseInt(hex.substr(i*2,2),16); return arr; }

async function hashPass(password, saltHex) {
  const enc = new TextEncoder();
  const salt = saltHex ? hexToBytes(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2', salt, iterations:100000, hash:'SHA-256'}, keyMaterial, 256);
  return bytesToHex(salt) + ':' + bytesToHex(new Uint8Array(bits));
}

async function verifyPass(password, stored) {
  if(!stored || stored.indexOf(':')===-1) return false;
  const saltHex = stored.split(':')[0];
  const recomputed = await hashPass(password, saltHex);
  return recomputed === stored;
}

// ── PASSWORD RESET (forgot password) ───────────────────────
// To make real emails arrive, create a free account at https://www.emailjs.com,
// set up an Email Service + Template (with a {{code}} variable), then fill in
// the three values below. Until they're filled in, the app runs in "demo mode":
// the code is shown directly on screen instead of being emailed, so the whole
// flow (request code → enter code → set new password) still works end-to-end.
const EMAILJS_CONFIG = {
  publicKey: 'YOUR_PUBLIC_KEY',
  serviceId: 'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID'
};

function emailjsConfigured() {
  return EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY' &&
         EMAILJS_CONFIG.serviceId !== 'YOUR_SERVICE_ID' &&
         EMAILJS_CONFIG.templateId !== 'YOUR_TEMPLATE_ID' &&
         typeof window.emailjs !== 'undefined';
}

function generateResetCode(email) {
  const code = Math.floor(100000 + Math.random()*900000).toString();
  localStorage.setItem('mw_reset_'+email, JSON.stringify({code, expires: Date.now()+10*60*1000}));
  return code;
}

// Returns a Promise<boolean> — true if a real email was sent via EmailJS, false if demo mode.
function sendResetCodeEmail(email, code) {
  return new Promise((resolve)=>{
    if(emailjsConfigured()){
      if(!window._emailjsInited){ emailjs.init(EMAILJS_CONFIG.publicKey); window._emailjsInited=true; }
      emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {to_email:email, email, code, passcode:code})
        .then(()=>resolve(true))
        .catch((err)=>{ console.error('EmailJS send failed:', err); resolve(false); });
    } else {
      resolve(false);
    }
  });
}

function showForgotPasswordModal() {
  document.querySelector('.fp-modal')?.remove();
  const modal = document.createElement('div');
  modal.className = 'modal-ov fp-modal';
  modal.innerHTML = `<div class="modal-box" style="max-width:400px;">
    <div class="modal-hdr">
      <h3><i class="fas fa-key"></i> Восстановление пароля</h3>
      <button class="modal-close" type="button" aria-label="Закрыть">✕</button>
    </div>
    <p style="font-size:12px;color:var(--tx2);line-height:1.6;margin:0 0 14px;">Укажите email аккаунта. Если он зарегистрирован через MY WAY Cloud, сервис отправит безопасную ссылку для смены пароля.</p>
    <div class="fgrp">
      <label for="fpEmail">Email аккаунта</label>
      <input class="finput wf" type="email" id="fpEmail" autocomplete="email" placeholder="you@example.com"/>
    </div>
    <div id="fpError" class="auth-error hidden" style="margin-bottom:10px;"></div>
    <div id="fpNotice" class="auth-success hidden" style="margin-bottom:10px;"></div>
    <button class="btn btn-primary wf" id="fpSendBtn"><i class="fas fa-envelope"></i> Отправить ссылку</button>
  </div>`;
  document.body.appendChild(modal);
  modal.addEventListener('click', event => { if(event.target === modal) modal.remove(); });
  modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
  const errorBox = modal.querySelector('#fpError');
  const notice = modal.querySelector('#fpNotice');
  const button = modal.querySelector('#fpSendBtn');

  button.addEventListener('click', async () => {
    const email = modal.querySelector('#fpEmail').value.trim().toLowerCase();
    errorBox.classList.add('hidden');
    notice.classList.add('hidden');
    if(!email || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      errorBox.textContent = 'Введите корректный email.';
      errorBox.classList.remove('hidden');
      return;
    }
    if(!window.MYWAY_CLOUD?.isConfigured) {
      errorBox.textContent = 'Безопасное восстановление сейчас недоступно для локальных аккаунтов. Обратитесь к поддержке проекта; тестовый код в браузере не создаётся.';
      errorBox.classList.remove('hidden');
      return;
    }
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
    try {
      const redirectTo = window.location.origin + window.location.pathname;
      await window.MYWAY_CLOUD.requestPasswordReset(email, redirectTo);
      notice.textContent = 'Если аккаунт существует, на указанный адрес придёт письмо со ссылкой для смены пароля. Проверьте также папку «Спам».';
      notice.classList.remove('hidden');
      button.textContent = 'Письмо запрошено';
    } catch(error) {
      errorBox.textContent = error?.message || 'Не удалось отправить письмо. Попробуйте позже.';
      errorBox.classList.remove('hidden');
      button.disabled = false;
      button.innerHTML = '<i class="fas fa-envelope"></i> Отправить ссылку';
    }
  });
}

function showPasswordRecoveryModal() {
  document.querySelector('.password-recovery-modal')?.remove();
  const modal = document.createElement('div');
  modal.className = 'modal-ov password-recovery-modal';
  modal.innerHTML = `<div class="modal-box" style="max-width:400px;">
    <div class="modal-hdr">
      <h3><i class="fas fa-shield-alt"></i> Новый пароль</h3>
    </div>
    <p style="font-size:12px;color:var(--tx2);line-height:1.6;">Ссылка подтверждена. Придумайте новый пароль для аккаунта MY WAY.</p>
    <div class="fgrp"><label for="recoveryPass1">Новый пароль</label><input class="finput wf" type="password" id="recoveryPass1" autocomplete="new-password" placeholder="Минимум 8 символов"/></div>
    <div class="fgrp"><label for="recoveryPass2">Повторите пароль</label><input class="finput wf" type="password" id="recoveryPass2" autocomplete="new-password" placeholder="Повторите пароль"/></div>
    <div id="recoveryError" class="auth-error hidden" style="margin-bottom:10px;"></div>
    <button class="btn btn-primary wf" id="recoverySaveBtn"><i class="fas fa-check"></i> Сохранить пароль</button>
  </div>`;
  document.body.appendChild(modal);
  const errorBox = modal.querySelector('#recoveryError');
  const saveButton = modal.querySelector('#recoverySaveBtn');
  saveButton.addEventListener('click', async () => {
    const first = modal.querySelector('#recoveryPass1').value;
    const second = modal.querySelector('#recoveryPass2').value;
    const check = validatePass(first);
    errorBox.classList.add('hidden');
    if(!check.ok) {
      errorBox.textContent = check.msg;
      errorBox.classList.remove('hidden');
      return;
    }
    if(first !== second) {
      errorBox.textContent = 'Пароли не совпадают.';
      errorBox.classList.remove('hidden');
      return;
    }
    saveButton.disabled = true;
    saveButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Сохранение...';
    try {
      await window.MYWAY_CLOUD.updatePassword(first);
      modal.remove();
      const success = document.getElementById('loginSuccess');
      if(success) {
        success.textContent = 'Пароль успешно изменён. Теперь войдите с новым паролем.';
        success.classList.remove('hidden');
      }
      await window.MYWAY_CLOUD.signOut();
      setSession(null);
      setToken(null);
      showAuth();
    } catch(error) {
      errorBox.textContent = error?.message || 'Не удалось обновить пароль. Запросите новую ссылку.';
      errorBox.classList.remove('hidden');
      saveButton.disabled = false;
      saveButton.innerHTML = '<i class="fas fa-check"></i> Сохранить пароль';
    }
  });
}
function validatePass(p) {
  if(!p||p.length<8) return {ok:false, msg:'Минимум 8 символов'};
  if(!/[A-Z]/.test(p)) return {ok:false, msg:'Нужна хотя бы 1 заглавная буква (A-Z)'};
  if(!/[a-z]/.test(p)) return {ok:false, msg:'Нужна хотя бы 1 строчная буква (a-z)'};
  if(!/[0-9]/.test(p)) return {ok:false, msg:'Нужна хотя бы 1 цифра (0-9)'};
  if(!/[!@#$%^&*()\-_+=\[\]{}|;:,.<>?]/.test(p)) return {ok:false, msg:'Нужен хотя бы 1 спецсимвол (!@#$...)'};
  return {ok:true, msg:''};
}

// ── ACCOUNTS ───────────────────────────
let CUR_USER = null;

// Аккаунты (email/имя/хэш пароля) хранятся в localStorage — это статичный
// фронтенд без своего сервера авторизации, поэтому логин/регистрация
// проверяются прямо в браузере (см. hashPass/verifyPass выше).
// ВАЖНО: это ограничение MVP, а не "фича" — данные не переживают смену
// браузера/устройства. Для реального продукта нужен настоящий бэкенд
// с базой данных и серверной проверкой пароля.
function getAccounts() {
  try{ return JSON.parse(localStorage.getItem('mw_accs')||'{}'); } catch{ return {}; }
}
function saveAccounts(a) {
  try{ localStorage.setItem('mw_accs',JSON.stringify(a)); } catch{}
}

// ── OPTIONAL BACKEND (server/server.js) ─────────────────────
// Если бэкенд запущен (см. /server) — регистрация, логин, синхронизация
// данных и оплата идут через него по-настоящему (JWT-токен, bcrypt на
// сервере, SQLite). Если бэкенда нет — приложение прозрачно откатывается
// на локальный режим (localStorage), ничего не ломая. Это НЕ то же самое,
// что "фича облегчённого режима" — это ограничение MVP.
const API_BASE = window.location.hostname.endsWith('github.io') ? null : '/api';

function getToken() {
  try{ return localStorage.getItem('mw_token')||null; } catch{ return null; }
}
function setToken(tok) {
  try{ tok?localStorage.setItem('mw_token',tok):localStorage.removeItem('mw_token'); } catch{}
}

async function apiFetch(path, opts={}) {
  if(!API_BASE) throw new Error('Сервер API не подключён к статическому GitHub Pages');
  const headers = Object.assign({'Content-Type':'application/json'}, opts.headers||{});
  const token = getToken();
  if(token) headers['Authorization'] = 'Bearer '+token;
  const res = await fetch(API_BASE+path, Object.assign({}, opts, {headers}));
  let data = {};
  try{ data = await res.json(); }catch{}
  if(!res.ok) throw new Error(data.error || ('Ошибка сервера ('+res.status+')'));
  return data;
}

// Локальный кэш данных пользователя (fallback, если сервер недоступен)
function getLocalCache(email) {
  try{ return JSON.parse(localStorage.getItem('mw_cache_'+email)||'null'); }catch{ return null; }
}
function setLocalCache(email, data) {
  try{ localStorage.setItem('mw_cache_'+email, JSON.stringify(data)); }catch{}
}

function getSession() {
  try{ return localStorage.getItem('mw_sess')||null; } catch{ return null; }
}
function setSession(e) {
  try{ e?localStorage.setItem('mw_sess',e):localStorage.removeItem('mw_sess'); } catch{}
}

function defaultData() {
  return {
    transactions:[], goals:[], deposits:[], cards:[], subscriptions:[], budgets:[], lifePlans:[],
    activeGoalId:null, level:1, xp:0, rank:'Bronze',
    nextId:1, currency:'KZT', lang:'ru', joinedAt:Date.now(),
    premium:false, premiumSince:null, premiumPlan:null,
    demoMode:false,
    trialStart:null, savedCard:null, // trialStart set ONCE at registration, never reset
    quests:[], dailyQuestDate:null,
    // Feature modules run after app.js is loaded, but loadData() replaces DATA
    // later. Keep every module's state in the canonical schema so tabs do not
    // lose their arrays/collections after login or refresh.
    habits:[], tasks:[], coins:0, guestGameResults:[], learningProgress:[],
    ownedThemes:["default"], activeTheme:"default", activeBadge:"✦",
    ownedBadges:[], rewardedGames:{},
    credits:[],
    quickPrices:{coffee:350,lunch:1500,taxi:800,groceries:5000,salary:300000,invest:20000},
    achievements:{first_tx:false,five_tx:false,ten_tx:false,first_goal:false,goal_50:false,quest_master:false,saver:false,level_5:false,first_card:false}
  };
}

let DATA = defaultData();
let _saveDebounce = null;
let _lastSyncFailed = false;
let _cloudSyncStatus = 'local';

function createCloudSaveQueue(saveFn) {
  let pending = Promise.resolve();
  return {
    enqueue(userId, snapshot) {
      const task = pending.catch(() => {}).then(() => saveFn(userId, snapshot));
      pending = task;
      return task;
    },
    flush() { return pending; }
  };
}
const _cloudSaveQueue = createCloudSaveQueue((userId, snapshot) => window.MYWAY_CLOUD.saveData(userId, snapshot));

async function flushPendingCloudSave() {
  if (_saveDebounce) {
    clearTimeout(_saveDebounce);
    _saveDebounce = null;
    if (CUR_USER && !CUR_USER.isGuest && window.MYWAY_CLOUD?.isConfigured && CUR_USER.id) {
      const userId = CUR_USER.id;
      const snapshot = JSON.parse(JSON.stringify(DATA));
      try {
        await _cloudSaveQueue.enqueue(userId, snapshot);
        if (CUR_USER?.id === userId) _cloudSyncStatus = 'saved';
      } catch (error) {
        if (CUR_USER?.id === userId) _cloudSyncStatus = 'error';
        console.warn('[MY WAY] Final cloud save failed; local backup remains on this device.', error);
        return false;
      }
    } else if (CUR_USER && !CUR_USER.isGuest && API_BASE) {
      try {
        await apiFetch('/data', {method:'PUT', body:JSON.stringify({data:DATA})});
      } catch (error) {
        console.warn('[MY WAY] Final server save failed; local backup remains on this device.', error);
        return false;
      }
    }
  }
  try { await _cloudSaveQueue.flush(); return true; }
  catch (error) {
    console.warn('[MY WAY] Pending cloud save failed; local backup remains on this device.', error);
    return false;
  }
}

// saveData() остаётся синхронной (её вызывают из десятков мест в коде
// сразу после изменения DATA), поэтому: 1) мгновенно пишем в локальный
// кэш, чтобы UI не терял данные при обрыве связи, 2) с debounce
// отправляем актуальную копию на сервер, чтобы не долбить API на
// каждый чих (например, при вводе текста).
function saveData() {
  if(!CUR_USER) return;
  setLocalCache(CUR_USER.email, DATA);

  // Guest mode stores data locally in this browser only.
  // Authenticated accounts can still use the existing server sync later.
  try{
    const accounts=getAccounts();
    if(accounts[CUR_USER.email]){
      accounts[CUR_USER.email].data=DATA;
      saveAccounts(accounts);
    }
  }catch{}

  if(CUR_USER.isGuest) return;

  if(window.MYWAY_CLOUD?.isConfigured && CUR_USER.id) {
    _cloudSyncStatus = 'pending';
    clearTimeout(_saveDebounce);
    const userId = CUR_USER.id;
    const userEmail = CUR_USER.email;
    const snapshot = JSON.parse(JSON.stringify(DATA));
    _saveDebounce = setTimeout(async()=>{
      _saveDebounce = null;
      try {
        await _cloudSaveQueue.enqueue(userId, snapshot);
        if(CUR_USER?.id === userId) {
          _cloudSyncStatus = 'saved';
          setLocalCache(userEmail, snapshot);
        }
      } catch(error) {
        if(CUR_USER?.id === userId) _cloudSyncStatus = 'error';
        console.warn('[MY WAY] Cloud sync failed; local backup remains on this device.', error);
      }
      if(CUR_USER?.id === userId && document.getElementById('app') && !document.getElementById('app').classList.contains('hidden')) renderFooter();
    }, 650);
    return;
  }

  if(!API_BASE) return;
  clearTimeout(_saveDebounce);
  _saveDebounce = setTimeout(()=>{
    apiFetch('/data', {method:'PUT', body:JSON.stringify({data:DATA})})
      .then(()=>{ _lastSyncFailed=false; })
      .catch(()=>{
        if(!_lastSyncFailed) console.warn('[My Way] Не удалось синхронизировать данные с сервером — работаем из локального кэша.');
        _lastSyncFailed = true;
      });
  }, 600);
}

async function loadData() {
  if(!CUR_USER) return;
  // AI history is scoped to the account whose data is about to load.
  _memoryLoaded=false;
  _hist=[];
  // Always start from a clean schema so a second account can never inherit
  // the previous account's in-memory data when its cache is empty.
  DATA = defaultData();

  let serverData = null;
  let cloudData = null;
  let cloudLoadSucceeded = false;
  if(window.MYWAY_CLOUD?.isConfigured && CUR_USER.id) {
    try {
      cloudData = await window.MYWAY_CLOUD.loadData(CUR_USER.id);
      cloudLoadSucceeded = true;
      _cloudSyncStatus = cloudData ? 'saved' : 'pending';
    } catch(error) {
      _cloudSyncStatus = 'error';
      console.warn('[MY WAY] Could not load cloud data; using this device backup if available.', error);
    }
  }
  if(!cloudData && !window.MYWAY_CLOUD?.isConfigured && !CUR_USER.isGuest && API_BASE){
    try{
      const res = await apiFetch('/data');
      serverData = res.data;
    }catch(e){
      // Offline/local fallback for authenticated accounts.
    }
  }

  const accounts=getAccounts();
  const account=accounts[CUR_USER.email];
  const src = cloudData || serverData || getLocalCache(CUR_USER.email) || account?.data || null;
  if(src) {
    DATA = Object.assign(defaultData(), src);
    if(src.trialStart) DATA.trialStart = src.trialStart;
    else if(account?.joinedAt) DATA.trialStart = account.joinedAt;
    else DATA.trialStart = Date.now();
  }

  if(!DATA.deposits) DATA.deposits=[];
  if(!DATA.cards) DATA.cards=[];
  CUR_KEY = localStorage.getItem('mw_cur_'+CUR_USER.email)||'KZT';
  LANG = (src && src.lang) || localStorage.getItem('mw_lang') || DATA.lang || 'ru';
  DATA.lang = LANG;
  if(serverData || cloudData) setLocalCache(CUR_USER.email, DATA);

  // A successful cloud read with no row means this account has not been
  // initialized yet. Seed the row once (including a same-email local backup,
  // when present) so the first session is immediately available on other devices.
  // Do not upload local fallback data when the cloud read itself failed.
  if(cloudLoadSucceeded && !cloudData && window.MYWAY_CLOUD?.isConfigured && CUR_USER.id) {
    try {
      await window.MYWAY_CLOUD.saveData(CUR_USER.id, DATA);
      _cloudSyncStatus = 'saved';
      setLocalCache(CUR_USER.email, DATA);
    } catch(error) {
      _cloudSyncStatus = 'error';
      console.warn('[MY WAY] Could not initialize cloud data; local backup remains on this device.', error);
    }
  }
}

function isPremium() {
  if (!DATA || !DATA.premium) return false;
  if (DATA.premiumUntil && Date.now() > DATA.premiumUntil) {
    // Подписка истекла — снимаем статус локально (сервер уже знает об этом
    // из своей БД и не продлит его при следующей синхронизации).
    DATA.premium = false;
    return false;
  }
  return true;
}

function getTrialStart() {
  // Единый источник правды — DATA.trialStart (синхронизируется с сервером/
  // аккаунтом в loadData()). Раньше здесь был отдельный несвязанный ключ
  // localStorage 'mw_trial_'+email, который не переживал экспорт/синк данных.
  if (!CUR_USER) return Date.now();
  if (DATA && DATA.trialStart) return DATA.trialStart;
  return Date.now();
}

function isTrialActive() {
  if (!DATA) return true;
  if (isPremium()) return true;
  const start = getTrialStart();
  const daysPassed = (Date.now() - start) / 86400000;
  return daysPassed < 30;
}

function trialDaysLeft() {
  const start = getTrialStart();
  const daysPassed = (Date.now() - start) / 86400000;
  return Math.max(0, Math.ceil(30 - daysPassed));
}

// ── DAILY QUESTS POOL ──────────────────
const QUEST_POOL = [
  {id:'q1', title:'Без кофе ☕',       desc:'Не трать на кофе сегодня',           reward:50},
  {id:'q2', title:'Проверь подписки 📱',desc:'Найди и запиши ненужную подписку',   reward:100},
  {id:'q3', title:'Сэкономь на обеде 🍱',desc:'Потрать на еду меньше обычного',   reward:75},
  {id:'q4', title:'Запиши 3 траты 📝',  desc:'Добавь 3 транзакции за день',        reward:60},
  {id:'q5', title:'Без такси 🚶',       desc:'Не вызывай такси сегодня',           reward:80},
  {id:'q6', title:'Дневной бюджет 💰',  desc:'Потрать менее 5000 ₸ за день',       reward:90},
  {id:'q7', title:'Пополни цель 🎯',    desc:'Внеси любую сумму в финансовую цель',reward:120},
  {id:'q8', title:'Без доставки 🏪',    desc:'Не заказывай доставку сегодня',      reward:70},
  {id:'q9', title:'Чек дня 🧾',         desc:'Запиши все траты до конца дня',      reward:50},
  {id:'q10',title:'Инвест-день 📈',     desc:'Отложи хоть 1000 ₸ на инвестиции',  reward:150},
  {id:'q11',title:'Без развлечений 🎮', desc:'Не трать на развлечения сегодня',    reward:80},
  {id:'q12',title:'Экономный день 💎',  desc:'Потрать менее 3000 ₸ за день',       reward:130},
];

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function refreshDailyQuests() {
  const today = getTodayKey();
  if(DATA.dailyQuestDate === today && DATA.quests && DATA.quests.length > 0) return;
  // Pick 3 random quests for today using date as seed
  const d = new Date(); const seed = d.getDate() + d.getMonth()*31 + d.getFullYear()*366;
  const shuffled = [...QUEST_POOL].sort((a,b)=>{
    const ha = Math.abs(seed * a.id.charCodeAt(1)) % 1000;
    const hb = Math.abs(seed * b.id.charCodeAt(1)) % 1000;
    return ha - hb;
  });
  DATA.quests = shuffled.slice(0,3).map(q=>({...q, done:false}));
  DATA.dailyQuestDate = today;
  saveData();
}

function checkAchievements_alias() { checkAch(); }

function getSubscriptionStatus() {
  if(isPremium()) {
    const plan = DATA.premiumPlan;
    const since = DATA.premiumSince;
    let expiry = null;
    if(plan==='monthly') expiry = new Date(since+31*864e5).toLocaleDateString('ru-RU',{day:'2-digit',month:'long',year:'numeric'});
    if(plan==='yearly')  expiry = new Date(since+366*864e5).toLocaleDateString('ru-RU',{day:'2-digit',month:'long',year:'numeric'});
    return {active:true, plan, expiry};
  }
  return {active:false, plan:null, expiry:null};
}

// ── AUTH ────────────────────────────────
async function initAuth() {
  initAuthUI();

  // Demo sessions are device-local and remain available even when cloud auth is configured.
  const email = getSession();
  if(email === 'guest@myway.local') {
    CUR_USER = {name:t('demoUser'),email,avatar:'✦',isGuest:true};
    await loadData();
    if(!DATA.demoMode) { DATA = makeDemoData(); saveData(); }
    CUR_USER.name = t('demoUser');
    showApp();
    return;
  }

  // Restore a real Supabase session when project credentials are configured.
  if(window.MYWAY_CLOUD?.isConfigured) {
    try {
      const user = await window.MYWAY_CLOUD.getUser();
      if(user) {
        CUR_USER = {id:user.id,name:user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',email:user.email,avatar:(user.user_metadata?.full_name || user.email || 'U').charAt(0).toUpperCase()};
        await loadData();
        showApp();
        return;
      }
    } catch(error) { console.warn('[MY WAY] Cloud session restore failed.', error); }
    setSession(null);
    document.getElementById('authScreen')?.classList.remove('hidden');
    document.getElementById('app')?.classList.add('hidden');
    document.getElementById('aiChat')?.classList.add('hidden');
    updateAuthLang();
    return;
  }

  const accounts = getAccounts();

  if(email === 'guest@myway.local') {
    CUR_USER = {name:t('demoUser'),email,avatar:'✦',isGuest:true};
    await loadData();
    if(!DATA.demoMode) { DATA = makeDemoData(); saveData(); }
    showApp();
    return;
  }

  if(email && email !== 'guest@myway.local' && accounts[email]) {
    const account = accounts[email];
    setToken(null);
    CUR_USER = {
      name: account.name || email.split('@')[0],
      email,
      avatar: (account.name || email).charAt(0).toUpperCase()
    };
    await loadData();
    showApp();
    return;
  }

  // A server session can be restored when the app is hosted with its API.
  if(email && getToken() && API_BASE) {
    try {
      const me = await apiFetch('/me');
      CUR_USER = {
        name: me.name || email.split('@')[0],
        email: me.email || email,
        avatar: (me.name || email).charAt(0).toUpperCase()
      };
      await loadData();
      showApp();
      return;
    } catch(e) {
      setToken(null);
    }
  }

  setSession(null);
  document.getElementById('authScreen')?.classList.remove('hidden');
  document.getElementById('app')?.classList.add('hidden');
  document.getElementById('aiChat')?.classList.add('hidden');
  updateAuthLang();
}

function initAuthUI() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  if(!loginForm || !registerForm || document.body.dataset.authBound === '1') return;
  document.body.dataset.authBound = '1';

  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const isRegister = tab.dataset.auth === 'register';
      document.querySelectorAll('.auth-tab').forEach(x => x.classList.toggle('active', x === tab));
      loginForm.classList.toggle('hidden', isRegister);
      registerForm.classList.toggle('hidden', !isRegister);
      document.getElementById('loginError')?.classList.add('hidden');
      document.getElementById('registerError')?.classList.add('hidden');
      document.getElementById('loginSuccess')?.classList.add('hidden');
      document.getElementById('registerSuccess')?.classList.add('hidden');
    });
  });

  document.getElementById('demoAccessBtn')?.addEventListener('click', enterDemoMode);
  loginForm.addEventListener('submit', e => { e.preventDefault(); doLogin(); });
  registerForm.addEventListener('submit', e => { e.preventDefault(); doRegister(); });

  if(window.MYWAY_CLOUD?.isConfigured && !document.body.dataset.recoveryListenerBound) {
    document.body.dataset.recoveryListenerBound = '1';
    window.MYWAY_CLOUD.onAuthStateChange((event) => {
      if(event === 'PASSWORD_RECOVERY') showPasswordRecoveryModal();
    });
  }

  document.getElementById('forgotPassLink')?.addEventListener('click', e => {
    e.preventDefault();
    showForgotPasswordModal();
  });

  document.getElementById('eyeBtn')?.addEventListener('click', () => {
    const input = document.getElementById('regPassword');
    if(!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    const icon = document.querySelector('#eyeBtn i');
    if(icon) icon.className = input.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
  });

  document.querySelectorAll('.lang-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      LANG = pill.dataset.l || 'ru';
      localStorage.setItem('mw_lang', LANG);
      document.querySelectorAll('.lang-pill').forEach(x => x.classList.toggle('active', x === pill));
      updateAuthLang();
    });
  });

  const passwordInput = document.getElementById('regPassword');
  passwordInput?.addEventListener('input', () => {
    const p = passwordInput.value;
    const checks = {
      'pr-len': p.length >= 8,
      'pr-upper': /[A-Z]/.test(p),
      'pr-lower': /[a-z]/.test(p),
      'pr-num': /[0-9]/.test(p),
      'pr-spec': /[!@#$%^&*()\-_+=\[\]{}|;:,.<>?]/.test(p)
    };
    Object.entries(checks).forEach(([id, ok]) => {
      const el = document.getElementById(id);
      if(el) el.classList.toggle('ok', ok);
    });
  });
}

function makeDemoData() {
  const data = defaultData();
  const now = Date.now();
  const day = 86400000;
  data.demoMode = true;
  data.transactions = [
    {id:1,text:'Стипендия',amount:120000,originalAmount:120000,currency:'KZT',type:'income',category:'Стипендия',date:now-28*day},
    {id:2,text:'Продукты на неделю',amount:18500,originalAmount:18500,currency:'KZT',type:'expense',category:'Еда',date:now-26*day},
    {id:3,text:'Проезд',amount:6500,originalAmount:6500,currency:'KZT',type:'expense',category:'Транспорт',date:now-23*day},
    {id:4,text:'Курс программирования',amount:12000,originalAmount:12000,currency:'KZT',type:'expense',category:'Учёба',date:now-19*day},
    {id:5,text:'Подработка',amount:85000,originalAmount:85000,currency:'KZT',type:'income',category:'Другой доход',date:now-14*day},
    {id:6,text:'Кафе с друзьями',amount:7200,originalAmount:7200,currency:'KZT',type:'expense',category:'Кафе/Доставка',date:now-11*day},
    {id:7,text:'Мобильная связь',amount:4500,originalAmount:4500,currency:'KZT',type:'expense',category:'Связь',date:now-8*day},
    {id:8,text:'Книги',amount:9800,originalAmount:9800,currency:'KZT',type:'expense',category:'Учёба',date:now-4*day},
    {id:9,text:'Транспорт',amount:3800,originalAmount:3800,currency:'KZT',type:'expense',category:'Транспорт',date:now-2*day}
  ];
  data.goals = [{id:1001,name:'Ноутбук для учёбы',target:450000,saved:145000,emoji:'💻'}];
  data.activeGoalId = 1001;
  data.cards = [{id:1002,number:'4242',holder:'DEMO USER',expiry:'12/28',bank:'Demo Bank',type:'visa',color:'purple',balance:0}];
  data.deposits = [{id:1003,name:'Учебные накопления',amount:60000,currentAmount:60000,rate:12,months:12,income:7200,createdAt:now-45*day,history:[]}];
  data.level = 3; data.xp = 45; data.rank = 'Silver'; data.nextId = 10;
  return data;
}

async function enterDemoMode() {
  const selectedLang = LANG;
  setToken(null);
  setSession('guest@myway.local');
  CUR_USER = {name:t('demoUser'),email:'guest@myway.local',avatar:'✦',isGuest:true};
  await loadData();
  if(!DATA.demoMode) DATA = makeDemoData();
  LANG = selectedLang;
  DATA.lang = selectedLang;
  localStorage.setItem('mw_lang',selectedLang);
  saveData();
  showApp();
}

function downloadDataBackup() {
  const payload = {app:'MY WAY',version:1,exportedAt:new Date().toISOString(),data:DATA};
  const blob = new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'my-way-backup-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function validateBackupPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return false;
  if (payload.app !== 'MY WAY' || payload.version !== 1) return false;
  const data = payload.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  const arrayFields = ['transactions','goals','cards','deposits','subscriptions','quests','habits','tasks','credits'];
  for (const field of arrayFields) if (data[field] !== undefined && !Array.isArray(data[field])) return false;
  if (!Array.isArray(data.transactions) || data.transactions.length > 100000) return false;
  for (const tx of data.transactions) {
    if (!tx || typeof tx !== 'object' || Array.isArray(tx)) return false;
    if (typeof tx.text !== 'string' || !tx.text.trim()) return false;
    if (!['income','expense'].includes(tx.type)) return false;
    if (!Number.isFinite(Number(tx.amount)) || Number(tx.amount) <= 0) return false;
    if (tx.date !== undefined && !Number.isFinite(Number(tx.date))) return false;
  }
  if (data.goals && data.goals.some(g => !g || typeof g !== 'object' || typeof g.name !== 'string')) return false;
  return true;
}

async function restoreDataBackup(file) {
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) { alert('Файл резервной копии больше 10 МБ.'); return; }
  try {
    const payload = JSON.parse(await file.text());
    if (!validateBackupPayload(payload)) {
      alert('Файл не похож на корректную резервную копию MY WAY или имеет неподдерживаемую версию.');
      return;
    }
    const count = payload.data.transactions.length;
    if (!confirm('Восстановить резервную копию? Текущие данные аккаунта будут заменены. Найдено операций: ' + count + '. Сначала скачайте текущую копию, если хотите её сохранить.')) return;
    const protectedFields = ['premium','premiumSince','premiumPlan','premiumUntil','trialStart','joinedAt','savedCard','demoMode'];
    const protectedValues = {};
    for (const key of protectedFields) protectedValues[key] = DATA[key];
    DATA = Object.assign(defaultData(), payload.data);
    for (const key of protectedFields) if (protectedValues[key] !== undefined) DATA[key] = protectedValues[key];
    DATA.transactions = Array.isArray(DATA.transactions) ? DATA.transactions : [];
    DATA.nextId = DATA.transactions.reduce((next, tx) => Math.max(next, (Number(tx.id)||0)+1), Number(DATA.nextId)||1);
    saveData();
    document.getElementById('profileModal')?.remove();
    renderHeader();
    renderActiveTab(TAB);
    alert('Резервная копия восстановлена. Данные сохранены в доступное хранилище аккаунта.');
  } catch (error) {
    console.error('[MY WAY] Backup restore failed.', error);
    alert('Не удалось прочитать резервную копию. Проверьте, что это корректный JSON-файл.');
  }
}

function showAuth() {
  CUR_USER = null;
  setSession(null);
  setToken(null);
  document.getElementById('authScreen')?.classList.remove('hidden');
  document.getElementById('app')?.classList.add('hidden');
  document.getElementById('aiChat')?.classList.add('hidden');
  document.querySelector('[data-auth="login"]')?.click();
  const pass = document.getElementById('loginPassword');
  if(pass) pass.value = '';
  updateAuthLang();
}

function updateAuthLang() {
  const langObj=L[LANG]||L.ru;
  document.getElementById('authSub').textContent=langObj.appSub||'';
  const demoBtn=document.getElementById('demoAccessBtn'); if(demoBtn) demoBtn.textContent=langObj.demoAccess||L.ru.demoAccess;
  const demoNote=document.getElementById('demoDescription'); if(demoNote) demoNote.textContent=langObj.demoDescription||L.ru.demoDescription;
  document.getElementById('tabLogin').textContent=langObj.login||'';
  document.getElementById('tabRegister').textContent=langObj.register||'';
  document.getElementById('loginBtnTxt').textContent=langObj.loginBtn||'';
  document.getElementById('registerBtnTxt').textContent=langObj.registerBtn||'';
  document.getElementById('authDemo').textContent=langObj.demo||'';
  const ep=document.getElementById('loginEmail'); if(ep) ep.placeholder=langObj.emailPh||'';
  const pp=document.getElementById('loginPassword'); if(pp) pp.placeholder=langObj.passPh||'';
  const rn=document.getElementById('regName'); if(rn) rn.placeholder=langObj.namePh||'';
  const re=document.getElementById('regEmail'); if(re) re.placeholder=langObj.emailPh||'';
  const rp=document.getElementById('regPassword'); if(rp) rp.placeholder=langObj.passPh2||'';
  const pr=document.getElementById('passRules'); if(pr){
    const r=langObj.passRules||'';
    // Update pass rule texts
    const rules=[['pr-len','Мин. 8 символов / Min. 8 chars / Мін. 8 таңба'],['pr-upper','1 заглавная / 1 Uppercase / 1 бас'],['pr-lower','1 строчная / 1 lowercase / 1 кіші'],['pr-num','1 цифра / 1 digit / 1 сан'],['pr-spec','1 спецсимвол / 1 special / 1 арнайы']];
    const labels={ru:['Мин. 8 символов','1 заглавная','1 строчная','1 цифра','1 спецсимвол'],kz:['Мін. 8 таңба','1 бас әріп','1 кіші әріп','1 сан','1 арнайы таңба'],en:['Min. 8 chars','1 uppercase','1 lowercase','1 digit','1 special char']};
    const lbl=labels[LANG]||labels.ru;
    ['pr-len','pr-upper','pr-lower','pr-num','pr-spec'].forEach((id,i)=>{
      const el=document.getElementById(id); if(el) el.textContent='• '+lbl[i];
    });
  }
}

function showErr(id,msg){
  const el=document.getElementById(id);
  if(!el) return;
  el.textContent=msg;
  el.classList.remove('hidden');
  clearTimeout(el._hideTimer);
  el._hideTimer=setTimeout(()=>el.classList.add('hidden'),5000);
}

async function doLogin() {
  const email=document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass=document.getElementById('loginPassword').value;
  if(!email||!pass){showErr('loginError',t('fillAll'));return;}

  if(window.MYWAY_CLOUD?.isConfigured) {
    try {
      const user = await window.MYWAY_CLOUD.signIn(email, pass);
      CUR_USER = {id:user.id,name:user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',email:user.email,avatar:(user.user_metadata?.full_name || user.email || 'U').charAt(0).toUpperCase()};
      setSession(email); await loadData(); showApp(); return;
    } catch(error) { showErr('loginError',error.message || t('wrongPass')); return; }
  }

  // Without a configured cloud provider, accounts are device-local only.
  if(API_BASE) try {
    const res = await fetch(API_BASE+'/login', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email,password:pass})});
    const data = await res.json();
    if(res.ok && data.token) {
      setToken(data.token);
      CUR_USER={name:data.name,email:data.email,avatar:data.name.charAt(0).toUpperCase()};
      setSession(email); await loadData(); showApp();
      return;
    }
    if(res.status===401){ showErr('loginError', data.error==='user not found'?t('userNotFound'):t('wrongPass')); return; }
    if(res.status===400 || res.status===429){ showErr('loginError', data.error || t('fillAll')); return; }
    // любой другой статус (сеть недоступна и т.п.) — считаем бэкенд недоступным и падаем на локальный режим
  } catch(e) { /* бэкенд не запущен — используем локальный режим */ }

  // 2) Локальный режим (без бэкенда) — как раньше
  const accs=getAccounts();
  if(!accs[email]){showErr('loginError',t('userNotFound'));return;}
  const ok=await verifyPass(pass, accs[email].password);
  if(!ok){showErr('loginError',t('wrongPass'));return;}
  setToken(null);
  CUR_USER={name:accs[email].name,email,avatar:accs[email].name.charAt(0).toUpperCase()};
  setSession(email); await loadData(); showApp();
}

async function doRegister() {
  const name=document.getElementById('regName').value.trim();
  const email=document.getElementById('regEmail').value.trim().toLowerCase();
  const pass=document.getElementById('regPassword').value;
  if(!name){showErr('registerError',t('enterName'));return;}
  if(!email.includes('@')||!email.includes('.')){showErr('registerError',t('badEmail'));return;}
  const passCheck=validatePass(pass);
  if(!passCheck.ok){showErr('registerError','❌ '+passCheck.msg);return;}

  if(window.MYWAY_CLOUD?.isConfigured) {
    try {
      const result = await window.MYWAY_CLOUD.signUp(email, pass, name);
      if(!result.session) {
        const success=document.getElementById('registerSuccess');
        if(success){success.textContent=t('emailConfirmation');success.classList.remove('hidden');}
        return;
      }
      const user=result.user;
      CUR_USER = {id:user.id,name:user.user_metadata?.full_name || name,email:user.email || email,avatar:name.charAt(0).toUpperCase()};
      setSession(email); await loadData(); showApp(); return;
    } catch(error) { showErr('registerError',error.message || t('fillAll')); return; }
  }

  // Without a configured cloud provider, accounts are device-local only.
  if(API_BASE) try {
    const res = await fetch(API_BASE+'/register', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name,email,password:pass})});
    const data = await res.json();
    if(res.ok && data.token) {
      setToken(data.token);
      CUR_USER={name:data.name,email:data.email,avatar:data.name.charAt(0).toUpperCase()};
      setSession(email); await loadData(); showApp();
      return;
    }
    if(res.status===409){ showErr('registerError',t('emailExists')); return; }
    if(res.status===400 || res.status===429){ showErr('registerError', data.error || t('fillAll')); return; }
    // другой статус (сеть недоступна и т.п.) — бэкенд недоступен, идём в локальный режим
  } catch(e) { /* бэкенд не запущен — используем локальный режим */ }

  // 2) Локальный режим (без бэкенда) — как раньше
  const accs=getAccounts();
  if(accs[email]){showErr('registerError',t('emailExists'));return;}
  const d=defaultData(); d.lang=LANG; d.trialStart=Date.now(); // Set ONCE at registration
  accs[email]={name,email,password:await hashPass(pass),data:d,joinedAt:Date.now()};
  saveAccounts(accs);
  setToken(null);
  CUR_USER={name,email,avatar:name.charAt(0).toUpperCase()};
  setSession(email); await loadData(); showApp();
}

async function doLogout() {
  const cloudSaveOk = await flushPendingCloudSave();
  if (!cloudSaveOk) alert('Не удалось подтвердить сохранение в облаке. Локальная копия осталась на этом устройстве; перед входом на другом устройстве скачайте резервную копию.');
  if(window.MYWAY_CLOUD?.isConfigured) {
    try { await window.MYWAY_CLOUD.signOut(); } catch(error) { console.warn('[MY WAY] Sign-out error.', error); }
  }
  setSession(null);
  setToken(null);
  showAuth();
}

function showApp() {
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  document.getElementById('aiChat').classList.remove('hidden');
  refreshDailyQuests();
  // sync lang pills
  document.querySelectorAll('.lang-pill').forEach(p=>{
    p.classList.toggle('active',p.dataset.l===LANG);
  });
  renderAll();
  initAIChat();
}

// ── TRANSACTION PARSER ─────────────────
function parseTx(text) {
  text = String(text || '').trim();
  const amountMatch = text.match(/(?:^|\s)(\d[\d\s]*(?:[.,]\d{1,3})*(?:\s*(?:тыс(?:яч)?|мың|k|к))?(?:\s*(?:₸|тг|KZT|USD|EUR))?)(?=$|\s)/i);
  if (!amountMatch) return null;

  function parseTransactionAmount(value) {
    let raw = String(value || '').toLowerCase().replace(/\s/g, '').replace(/(?:₸|тг|kzt|usd|eur)$/i, '');
    const multiplier = /(?:тыс(?:яч)?|мың|k|к)$/.test(raw) ? 1000 : 1;
    raw = raw.replace(/(?:тыс(?:яч)?|мың|k|к)$/, '').replace(/[^0-9.,]/g, '');
    if (!raw || !/\d/.test(raw)) return null;

    const commas = (raw.match(/,/g) || []).length;
    const dots = (raw.match(/\./g) || []).length;
    let normalized;
    if (commas && dots) {
      const decimalIndex = Math.max(raw.lastIndexOf(','), raw.lastIndexOf('.'));
      const integerPart = raw.slice(0, decimalIndex).replace(/[.,]/g, '');
      const fractionPart = raw.slice(decimalIndex + 1).replace(/[.,]/g, '');
      normalized = fractionPart ? integerPart + '.' + fractionPart : integerPart;
    } else {
      const separator = commas ? ',' : dots ? '.' : null;
      if (!separator) normalized = raw;
      else {
        const parts = raw.split(separator);
        const trailing = parts[parts.length - 1];
        const groupedThousands = parts.length > 1 &&
          parts.slice(1).every(part => part.length === 3) &&
          parts[0].length <= 3 && parts[0] !== '0';
        if (groupedThousands) normalized = parts.join('');
        else if (parts.length > 2) normalized = parts.slice(0, -1).join('') + '.' + trailing;
        else normalized = parts[0] + '.' + trailing;
      }
    }
    const amount = Number(normalized);
    return Number.isFinite(amount) && amount > 0 ? Math.round(amount * multiplier * 100) / 100 : null;
  }

  const amount = parseTransactionAmount(amountMatch[1]);
  if (amount === null) return null;
  const desc = text.replace(amountMatch[1], '').replace(/(?:₸|тг|KZT|USD|EUR)/gi, '').trim() || 'Покупка';
  const low = desc.toLowerCase();
  const incKW = ['зарплат','salary','жалақы','доход','income','табыс','премия','аванс','кешбэк','cashback','возврат','refund','пришло','стипендия','stipend','перевод от','transfer from'];
  let type = 'expense', cat = 'Прочее';
  for (const kw of incKW) { if (low.includes(kw)) { type = 'income'; cat = 'Зарплата'; break; } }
  if (low.includes('стипенд')) { type = 'income'; cat = 'Стипендия'; }
  if (type === 'expense') {
    const cats = {
      'Еда':['продукт','food','groceries','азық','азіқ'],
      'Кафе/Доставка':['кофе','coffee','обед','ужин','завтрак','ресторан','суши','пицц','бургер','доставк','delivery','wolt','glovo','bolt food'],
      'Транспорт':['такси','taxi','бензин','заправк','транспорт','метро','автобус','uber','яндекс','bolt','bus','metro'],
      'Учёба':['учёб','учеб','study','курс','course','книг','book','образован','training'],
      'Здоровье':['аптек','врач','клиник','лекарств','здоров','медиц','health','pharmacy','doctor'],
      'Связь':['интернет','телефон','подписк','netflix','spotify','phone','internet','subscription','связь','mobile'],
      'Одежда':['одежд','обувь','шопинг','магазин','clothes','shoes','shopping','zara','h&m'],
      'Красота':['красот','парикмахер','beauty','уход','salon','spa','косметик'],
      'Развлечения':['кино','игр','развлеч','бар','клуб','концерт','game','cinema','party','karaoke'],
      'Жильё':['квартир','аренд','коммун','жкх','свет','вода','rent','utility','газ','электр'],
      'Инвестиции':['инвест','акци','облигац','фонд','вклад','крипт','invest','etf'],
      'Подарки':['подарок','gift','праздник','present','birthday'],
      'Большая покупка':['телефон','ноутбук','laptop','техник','tech','электро','phone','appliance'],
      'Путешествие':['отпуск','поездк','путешеств','авиа','отель','hotel','travel','visa','тур','tour'],
    };
    for (const [category, keywords] of Object.entries(cats)) {
      for (const keyword of keywords) { if (low.includes(keyword)) { cat = category; break; } }
      if (cat !== 'Прочее') break;
    }
  }
  return {text:desc.charAt(0).toUpperCase()+desc.slice(1),amount,type,cat,date:Date.now()};
}
function addTx(raw, cardId=null) {
  const p=parseTx(raw);
  if(!p){alert(t('txTitle')+': "Кофе 350"');return false;}
  const enteredCurrency = CUR[CUR_KEY] || CUR.KZT;
  p.originalAmount = p.amount;
  p.currency = CUR_KEY;
  p.amount = Math.round(p.amount / enteredCurrency.rate);
  p.id=DATA.nextId++; p.cardId=cardId; p.category=p.cat; delete p.cat;
  DATA.transactions.push(p);
  DATA.xp+=5;
  if(DATA.xp>=100){DATA.level+=Math.floor(DATA.xp/100);DATA.xp=DATA.xp%100;updateRank();}
  checkAch(); saveData(); renderHeader(); renderActiveTab(TAB);
  return true;
}

// ── CARDS ──────────────────────────────
const CARD_BG={
  purple:'linear-gradient(135deg,#7c3aed,#9f67ff)',
  blue:'linear-gradient(135deg,#2563eb,#06b6d4)',
  green:'linear-gradient(135deg,#059669,#10b981)',
  orange:'linear-gradient(135deg,#d97706,#f97316)',
  red:'linear-gradient(135deg,#be123c,#f43f5e)',
  dark:'linear-gradient(135deg,#0f172a,#1e293b)',
  gold:'linear-gradient(135deg,#b45309,#f59e0b)',
};

function cardSpent(id){ return DATA.transactions.filter(t=>t.cardId===id&&t.type==='expense').reduce((s,t)=>s+t.amount,0); }
function cardTxCount(id){ return DATA.transactions.filter(t=>t.cardId===id).length; }
// Net balance available on a card (income - expense on that card)
function cardBalance(id){
  const inc=DATA.transactions.filter(t=>t.cardId===id&&t.type==='income').reduce((s,t)=>s+t.amount,0);
  const exp=DATA.transactions.filter(t=>t.cardId===id&&t.type==='expense').reduce((s,t)=>s+t.amount,0);
  return inc-exp;
}
// Keeps card.balance field in sync (used for quick display / future features)
function updateCardBalance(cardId, amount, type){
  const c=DATA.cards.find(x=>x.id===cardId); if(!c) return;
  if(typeof c.balance!=='number') c.balance=0;
  c.balance += (type==='income'? amount : -amount);
}

function addCard(num,holder,expiry,bank,type,color) {
  const digits=num.replace(/\D/g,'');
  if(digits.length<16){alert(t('cardNum')+': 16 '+t('numOps'));return;}
  DATA.cards.push({id:Date.now(),number:digits.slice(-4),holder:holder||'HOLDER',expiry:expiry||'00/00',bank:bank||'Bank',type:type||'visa',color:color||'purple',balance:0});
  checkAch(); saveData(); renderActiveTab(TAB);
}

function delCard(id) {
  if(!confirm(t('noCards'))) return;
  DATA.cards=DATA.cards.filter(c=>c.id!==id);
  DATA.transactions.forEach(t=>{if(t.cardId===id)t.cardId=null;});
  saveData(); renderActiveTab(TAB);
}

// ── GOALS ──────────────────────────────
function addGoal(name,target) {
  if(!name||target<=0){alert(t('newGoal'));return;}
  const emojis=['💻','🏠','🚗','✈️','🎓','💎','🏖','🎨','🚀','🌍','📱','🎮','👶','🐶','🍕'];
  DATA.goals.push({id:Date.now(),name,target,saved:0,emoji:emojis[Math.floor(Math.random()*emojis.length)]});
  checkAch(); saveData(); renderGoalsTab(); renderHeader();
}

function contributeGoal(id,amount) {
  const g=DATA.goals.find(x=>x.id===id); if(!g) return;
  const bal=DATA.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0)
           -DATA.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  if(bal<amount){alert(t('noActiveGoal'));return;}
  g.saved+=amount;
  DATA.transactions.push({id:DATA.nextId++,text:`Вклад: ${g.name}`,amount,type:'expense',category:'Инвестиции',cardId:null,date:Date.now()});
  checkAch(); saveData(); renderGoalsList(); renderHeader();
}

// ── DEPOSITS ───────────────────────────
function addDeposit(name,amount,rate,months) {
  if(!name||amount<=0||rate<=0||months<=0){alert(t('fillAll'));return;}
  const income=Math.round(amount*(rate/100)*(months/12));
  DATA.deposits.push({
    id:Date.now(), name, amount,
    currentAmount: amount, // tracks deposits/withdrawals
    rate, months, income, createdAt:Date.now(),
    history:[] // [{type:'deposit'|'withdraw', amount, date, note}]
  });
  saveData(); renderDepositsTab();
}

function depositToAccount(depId, amount, note) {
  const dep = DATA.deposits.find(d=>d.id===depId);
  if(!dep) return;
  if(!dep.history) dep.history=[];
  if(!dep.currentAmount) dep.currentAmount=dep.amount;
  dep.currentAmount += amount;
  dep.amount += amount; // update base amount
  // Recalculate expected income
  const remaining = dep.months - Math.floor((Date.now()-dep.createdAt)/(30*864e5));
  dep.income = Math.round(dep.currentAmount * (dep.rate/100) * (Math.max(1,remaining)/12));
  dep.history.push({type:'deposit', amount, date:Date.now(), note:note||'Пополнение'});
  saveData(); renderDepositsTab();
}

function withdrawFromDeposit(depId, amount, note) {
  const dep = DATA.deposits.find(d=>d.id===depId);
  if(!dep) return;
  if(!dep.currentAmount) dep.currentAmount=dep.amount;
  if(amount > dep.currentAmount){
    alert('❌ Сумма снятия больше остатка на депозите!'); return;
  }
  if(!dep.history) dep.history=[];
  dep.currentAmount -= amount;
  dep.amount = dep.currentAmount;
  const remaining = dep.months - Math.floor((Date.now()-dep.createdAt)/(30*864e5));
  dep.income = Math.round(dep.currentAmount * (dep.rate/100) * (Math.max(1,remaining)/12));
  dep.history.push({type:'withdraw', amount, date:Date.now(), note:note||'Снятие'});
  // Add to transactions as income
  DATA.transactions.push({
    id:DATA.nextId++, text:'Снятие с депозита: '+dep.name,
    amount, type:'income', category:'Другой доход', date:Date.now(), cardId:null
  });
  saveData(); renderDepositsTab(); renderHeader();
}

// ── TRANSFERS BETWEEN ACCOUNTS/CARDS ───
// fromId/toId: card id, or null/'cash' for "cash / no card"
function transferBetweenAccounts(fromId, toId, amount, note) {
  amount = Math.round(parseFloat(amount));
  if(!amount || amount<=0){ alert('Введите сумму больше 0'); return false; }
  if((fromId||'cash')===(toId||'cash')){ alert('Выберите разные счета для перевода'); return false; }

  const fromCard = fromId ? DATA.cards.find(c=>c.id===fromId) : null;
  const toCard   = toId   ? DATA.cards.find(c=>c.id===toId)   : null;

  // Check available balance on source (card balance or overall cash balance)
  let available;
  if(fromCard){ available = cardBalance(fromCard.id); }
  else {
    const inc=DATA.transactions.filter(t=>!t.cardId&&t.type==='income').reduce((s,t)=>s+t.amount,0);
    const exp=DATA.transactions.filter(t=>!t.cardId&&t.type==='expense').reduce((s,t)=>s+t.amount,0);
    available = inc-exp;
  }
  if(amount>available){
    if(!confirm(`На счёте-источнике недостаточно средств по расчётам (доступно ≈ ${fmtAmt(available)}). Всё равно перевести?`)) return false;
  }

  const fromLabel = fromCard ? `${fromCard.bank} **** ${fromCard.number}` : 'Наличные';
  const toLabel   = toCard   ? `${toCard.bank} **** ${toCard.number}`     : 'Наличные';
  const noteTxt   = note ? ` (${note})` : '';
  const ts = Date.now();

  DATA.transactions.push({
    id:DATA.nextId++, text:`Перевод на «${toLabel}»${noteTxt}`,
    amount, type:'expense', category:'Перевод', cardId: fromCard?fromCard.id:null, date:ts
  });
  DATA.transactions.push({
    id:DATA.nextId++, text:`Перевод со счёта «${fromLabel}»${noteTxt}`,
    amount, type:'income', category:'Перевод', cardId: toCard?toCard.id:null, date:ts+1
  });

  if(fromCard) updateCardBalance(fromCard.id, amount, 'expense');
  if(toCard) updateCardBalance(toCard.id, amount, 'income');

  checkAch(); saveData(); renderHeader();
  return true;
}

function showTransferModal() {
  document.querySelector('.transfer-modal')?.remove();
  const m = document.createElement('div');
  m.className = 'modal-ov transfer-modal';
  const cardOpts = (selectedId)=> `<option value="cash" ${!selectedId?'selected':''}>💵 Наличные / без карты</option>` +
    DATA.cards.map(c=>`<option value="${c.id}" ${selectedId===c.id?'selected':''}>💳 ${c.bank} **** ${c.number}</option>`).join('');

  m.innerHTML = `<div class="modal-box" style="max-width:400px;">
    <div class="modal-hdr">
      <h3><i class="fas fa-exchange-alt"></i> Перевод между счетами</h3>
      <button class="modal-close" onclick="this.closest('.transfer-modal').remove()">✕</button>
    </div>
    <div class="fgrp"><label>Откуда</label>
      <select class="fsel wf" id="trFrom">${cardOpts(null)}</select>
    </div>
    <div style="text-align:center;margin:2px 0;color:var(--acc2);"><i class="fas fa-arrow-down"></i></div>
    <div class="fgrp"><label>Куда</label>
      <select class="fsel wf" id="trTo">${cardOpts(DATA.cards[0]?DATA.cards[0].id:null)}</select>
    </div>
    <div class="fgrp"><label>Сумма (₸)</label>
      <input class="finput wf" type="number" id="trAmount" placeholder="0" min="1"/>
    </div>
    <div class="fgrp"><label>Комментарий (необязательно)</label>
      <input class="finput wf" type="text" id="trNote" placeholder="Например: на карманные расходы"/>
    </div>
    <div style="display:flex;gap:8px;margin-top:4px;">
      <button class="btn btn-primary" style="flex:1;justify-content:center;" id="trSubmit"><i class="fas fa-check"></i> Перевести</button>
      <button class="btn btn-ghost" style="flex:1;justify-content:center;" onclick="this.closest('.transfer-modal').remove()">Отмена</button>
    </div>
  </div>`;
  document.body.appendChild(m);
  m.addEventListener('click',e=>{ if(e.target===m) m.remove(); });

  document.getElementById('trSubmit').addEventListener('click', ()=>{
    const fromV = document.getElementById('trFrom').value;
    const toV   = document.getElementById('trTo').value;
    const amt   = document.getElementById('trAmount').value;
    const note  = document.getElementById('trNote').value.trim();
    const fromId = fromV==='cash' ? null : parseInt(fromV);
    const toId   = toV==='cash'   ? null : parseInt(toV);
    const ok = transferBetweenAccounts(fromId, toId, amt, note);
    if(ok){
      m.remove();
      renderActiveTab(TAB);
    }
  });
}

// ── GAMIFICATION ───────────────────────
function updateRank() {
  const r=['Bronze','Silver','Gold','Platinum','Diamond','Legend'];
  const x=[0,200,500,1000,2000,5000];
  let i=0; for(let j=r.length-1;j>=0;j--){if(DATA.xp>=x[j]){i=j;break;}} DATA.rank=r[i];
}

function checkAch() {
  const a=DATA.achievements;
  if(DATA.transactions.length>=1)a.first_tx=true;
  if(DATA.transactions.length>=5)a.five_tx=true;
  if(DATA.transactions.length>=10)a.ten_tx=true;
  if(DATA.goals.length>=1)a.first_goal=true;
  DATA.goals.forEach(g=>{if(g.saved/g.target>=0.5)a.goal_50=true;});
  if(DATA.quests.filter(q=>q.done).length>=3)a.quest_master=true;
  if(DATA.goals.reduce((s,g)=>s+g.saved,0)>=100000)a.saver=true;
  if(DATA.level>=5)a.level_5=true;
  if(DATA.cards.length>=1)a.first_card=true;
  saveData();
}

function completeQuest(id) {
  const q=DATA.quests.find(x=>x.id===id); if(!q||q.done)return;
  q.done=true; DATA.xp+=q.reward;
  if(DATA.xp>=100){DATA.level+=Math.floor(DATA.xp/100);DATA.xp=DATA.xp%100;updateRank();}
  checkAch(); saveData(); renderGamTab(); renderHeader();
}

function getRankInfo() {
  const ranks=[{name:'Bronze',icon:'🥉',xp:0},{name:'Silver',icon:'🥈',xp:200},{name:'Gold',icon:'🥇',xp:500},{name:'Platinum',icon:'💎',xp:1000},{name:'Diamond',icon:'🔷',xp:2000},{name:'Legend',icon:'🌟',xp:5000}];
  let cur=ranks[0],nxt=ranks[1];
  for(let i=ranks.length-1;i>=0;i--){if(DATA.xp>=ranks[i].xp){cur=ranks[i];nxt=ranks[i+1]||null;break;}}
  return{current:cur,next:nxt};
}

// ── EXPORT ─────────────────────────────
function exportReport() {
  const inc=DATA.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const exp=DATA.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  let txt=`📊 My Way — ${CUR_USER.name}\n${'━'.repeat(30)}\n`;
  txt+=`📅 ${new Date().toLocaleString()}\n💰 ${fmtAmt(inc-exp)} | ↑${fmtAmt(inc)} ↓${fmtAmt(exp)}\n`;
  txt+=`🏆 Lv.${DATA.level} ${DATA.rank} | XP:${DATA.xp}\n${'━'.repeat(30)}\n`;
  txt+=`🎯 ${t('myGoals')}:\n`+DATA.goals.map(g=>`  ${g.emoji} ${g.name}: ${fmtAmt(g.saved)}/${fmtAmt(g.target)} (${Math.round(g.saved/g.target*100)}%)\n`).join('');
  if(DATA.cards.length){txt+=`${'━'.repeat(30)}\n💳 ${t('myCards')}:\n`+DATA.cards.map(c=>`  **** ${c.number} ${c.bank}: ${fmtAmt(cardSpent(c.id))}\n`).join('');}
  txt+=`${'━'.repeat(30)}\n📋 ${t('allOps')}:\n`+[...DATA.transactions].reverse().map(tx=>`  ${tx.type==='income'?'+':'-'}${fmtAmt(tx.amount)} ${tx.text} [${tx.category}]\n`).join('');
  const blob=new Blob([txt],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`MyWay_${Date.now()}.txt`; a.click(); URL.revokeObjectURL(a.href);
}

// ── FINANCIAL UNIVERSE ──────────────────
function renderUniverseTab() {
  const goals=Array.isArray(DATA.goals)?DATA.goals:[];
  const habits=Array.isArray(DATA.habits)?DATA.habits:[];
  const tasks=Array.isArray(DATA.tasks)?DATA.tasks:[];
  const tx=Array.isArray(DATA.transactions)?DATA.transactions:[];
  const completedTasks=tasks.filter(x=>x.completed).length;
  const completedHabits=habits.filter(x=>(x.completedDates||[]).length>0).length;
  const achieved=Object.values(DATA.achievements||{}).filter(Boolean).length;
  const active=goals.find(g=>g.id===DATA.activeGoalId)||goals[0]||null;
  const goalPct=active?Math.max(0,Math.min(100,Math.round((Number(active.saved)||0)/Math.max(1,Number(active.target)||1)*100))):0;
  const income=tx.filter(x=>x.type==='income').reduce((s,x)=>s+(Number(x.amount)||0),0);
  const expense=tx.filter(x=>x.type==='expense').reduce((s,x)=>s+(Number(x.amount)||0),0);
  const savingsRate=income>0?Math.round((income-expense)/income*100):0;
  const now=new Date(), monthStart=new Date(now.getFullYear(),now.getMonth(),1), prevStart=new Date(now.getFullYear(),now.getMonth()-1,1);
  const datedTx=tx.map(item=>({...item,_date:new Date(item.date)})).filter(item=>item.date&&Number.isFinite(item._date.getTime()));
  const monthTx=datedTx.filter(item=>item._date>=monthStart&&item._date<new Date(now.getFullYear(),now.getMonth()+1,1));
  const prevMonthTx=datedTx.filter(item=>item._date>=prevStart&&item._date<monthStart);
  const weekStart=new Date(now);weekStart.setHours(0,0,0,0);weekStart.setDate(weekStart.getDate()-((weekStart.getDay()+6)%7));
  const previousWeekStart=new Date(weekStart);previousWeekStart.setDate(previousWeekStart.getDate()-7);
  const weekTx=datedTx.filter(item=>item._date>=weekStart&&item._date<new Date(now.getFullYear(),now.getMonth(),now.getDate()+1));
  const previousWeekTx=datedTx.filter(item=>item._date>=previousWeekStart&&item._date<weekStart);
  const sumType=(items,type)=>items.filter(item=>item.type===type).reduce((sum,item)=>sum+(Number(item.amount)||0),0);
  const weekIncome=sumType(weekTx,'income'),weekExpense=sumType(weekTx,'expense'),previousWeekExpense=sumType(previousWeekTx,'expense');
  const weekBalance=weekIncome-weekExpense;
  const weekCategories={};
  weekTx.filter(item=>item.type==='expense').forEach(item=>{const category=String(item.category||'Другое');weekCategories[category]=(weekCategories[category]||0)+(Number(item.amount)||0);});
  const weekTopCategory=Object.entries(weekCategories).sort((a,b)=>b[1]-a[1])[0]||null;
  const weekExpenseChange=previousWeekExpense>0?Math.round((weekExpense-previousWeekExpense)/previousWeekExpense*100):null;

  const monthIncome=monthTx.filter(item=>item.type==='income').reduce((s,item)=>s+(Number(item.amount)||0),0);
  const monthExpense=monthTx.filter(item=>item.type==='expense').reduce((s,item)=>s+(Number(item.amount)||0),0);
  const prevExpense=prevMonthTx.filter(item=>item.type==='expense').reduce((s,item)=>s+(Number(item.amount)||0),0);
  const monthCats={};
  monthTx.filter(item=>item.type==='expense').forEach(item=>{const cat=String(item.category||'Other');monthCats[cat]=(monthCats[cat]||0)+(Number(item.amount)||0);});
  const topMonthCat=Object.entries(monthCats).sort((l,r)=>r[1]-l[1])[0]||null;
  const insightToday=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  const elapsedDays=Math.max(1,Math.ceil((insightToday-monthStart)/86400000));
  const prevPeriodEnd=new Date(prevStart.getFullYear(),prevStart.getMonth(),Math.min(elapsedDays,new Date(prevStart.getFullYear(),prevStart.getMonth()+1,0).getDate())+1);
  const categoryPeriod={};
  const previousCategoryPeriod={};
  const dateValue=item=>{const n=Number(item.date);return Number.isFinite(n)&&n>0?n:new Date(item.date).getTime();};
  datedTx.filter(item=>item.type==='expense'&&item._date>=monthStart&&item._date<insightToday).forEach(item=>{const key=String(item.category||'Other');categoryPeriod[key]=(categoryPeriod[key]||{amount:0,count:0});categoryPeriod[key].amount+=Number(item.amount)||0;categoryPeriod[key].count++;});
  datedTx.filter(item=>item.type==='expense'&&item._date>=prevStart&&item._date<prevPeriodEnd).forEach(item=>{const key=String(item.category||'Other');previousCategoryPeriod[key]=(previousCategoryPeriod[key]||{amount:0,count:0});previousCategoryPeriod[key].amount+=Number(item.amount)||0;previousCategoryPeriod[key].count++;});
  const spendingInsights=Object.entries(categoryPeriod).map(([category,current])=>{
    const previous=previousCategoryPeriod[category];
    const share=monthExpense>0?Math.round(current.amount/monthExpense*100):0;
    const comparable=!!(previous&&previous.count>=2&&previous.amount>0);
    const change=comparable?Math.round((current.amount/previous.amount-1)*100):null;
    return {category,amount:current.amount,count:current.count,share,previous:previous?previous.amount:0,comparable,change};
  }).sort((left,right)=>right.amount-left.amount).slice(0,3);
  const monthBalance=monthIncome-monthExpense;
  const monthRate=monthIncome>0?Math.round(monthBalance/monthIncome*100):null;
  const lang=LANG||'ru';
  const monthName=now.toLocaleDateString(lang==='en'?'en-US':lang==='kz'?'kk-KZ':'ru-RU',{month:'long'});
  const expenseCount=monthTx.filter(item=>item.type==='expense').length;
  const goalMilestone=active?[25,50,75,100].find(mark=>goalPct<mark):null;
  const goalGap=goalMilestone===null?null:goalMilestone-goalPct;
  const alertCopy={
    ru:{title:'ФИНАНСОВЫЙ РАДАР',desc:'Подсказки на основе твоих операций и регулярных платежей',empty:'Пока всё спокойно. Добавляй операции и цели — здесь появятся полезные сигналы.',warning:'Внимание',insight:'Наблюдение',good:'Хороший знак',cashTitle:'Расходы выше доходов',cashText:'В этом месяце расходы превышают доходы на '+fmtAmt(Math.abs(monthBalance))+'. Проверь оставшиеся планы и обязательные платежи.',catTitle:'Большая часть расходов — одна категория',catText:'Категория «'+(topMonthCat?String(topMonthCat[0]):'')+'» составляет '+(topMonthCat&&monthExpense?Math.round(topMonthCat[1]/monthExpense*100):0)+'% расходов месяца. Это не обязательно проблема, но стоит проверить, соответствует ли это твоим приоритетам.',goalTitle:'Близко следующая веха',goalText:'До отметки '+goalMilestone+'% по цели «'+(active?String(active.name):'')+'» осталось '+fmtAmt(Math.max(0,(Number(active?.target)||0)*(goalMilestone||0)/100-(Number(active?.saved)||0)))+'.',positiveTitle:'Положительный баланс',positiveText:'Доходы этого месяца выше расходов на '+fmtAmt(monthBalance)+'. Можно решить, какую часть оставить в резерве или направить на цель.',recordsTitle:'Добавь первые записи',recordsText:'Чтобы сигналы были точнее, добавь доходы и расходы. Мы не будем придумывать данные.',dueTitle:'Скоро регулярный платёж',dueText:'В ближайшие 7 дней запланировано SUB_DUE_COUNT платеж(а/ей) на сумму SUB_DUE_TOTAL. Проверь, что эта сумма учтена в планах.',subsTitle:'Регулярные расходы в месяц',subsText:'Твои активные подписки и платежи составляют примерно SUB_MONTH_TOTAL в месяц. Учитывай эту сумму при планировании бюджета.',overdueTitle:'Есть просроченные платежи',overdueText:'У SUB_OVERDUE_COUNT регулярных платеж(а/ей) дата оплаты уже прошла. Проверь их статус и обнови даты.'},
    kz:{title:'ҚАРЖЫЛЫҚ РАДАР',desc:'Операциялар мен тұрақты төлемдерге негізделген кеңестер',empty:'Әзірге бәрі тыныш. Операциялар мен мақсаттарды қоссаң, пайдалы белгілер осында шығады.',warning:'Назар аудар',insight:'Бақылау',good:'Жақсы белгі',cashTitle:'Шығыс кірістен жоғары',cashText:'Осы айда шығыс кірістен '+fmtAmt(Math.abs(monthBalance))+' артық. Қалған жоспарлар мен міндетті төлемдерді тексер.',catTitle:'Шығынның көбі бір санатта',catText:'«'+(topMonthCat?String(topMonthCat[0]):'')+'» санаты айлық шығынның '+(topMonthCat&&monthExpense?Math.round(topMonthCat[1]/monthExpense*100):0)+'%-ын құрайды. Бұл міндетті түрде мәселе емес, басымдықтарыңа сай екенін тексер.',goalTitle:'Келесі белес жақын',goalText:'«'+(active?String(active.name):'')+'» мақсатының '+goalMilestone+'%-ына дейін '+fmtAmt(Math.max(0,(Number(active?.target)||0)*(goalMilestone||0)/100-(Number(active?.saved)||0)))+' қалды.',positiveTitle:'Оң баланс',positiveText:'Осы айда кіріс шығыстан '+fmtAmt(monthBalance)+' жоғары. Қаншасын резервте қалдыратыныңды немесе мақсатқа қосатыныңды шеше аласың.',recordsTitle:'Алғашқы жазбаларды қос',recordsText:'Белгілер дәлірек болуы үшін кірістер мен шығыстарды енгіз. Біз деректерді ойдан қоспаймыз.',dueTitle:'Тұрақты төлем жақында',dueText:'Алдағы 7 күнде SUB_DUE_COUNT төлем жоспарланған. Жалпы сомасы: SUB_DUE_TOTAL. Бұл соманы бюджет жоспарына енгіз.',subsTitle:'Ай сайынғы тұрақты шығындар',subsText:'Белсенді жазылымдар мен төлемдер айына шамамен SUB_MONTH_TOTAL құрайды. Бюджетті жоспарлағанда осы соманы ескер.',overdueTitle:'Мерзімі өткен төлемдер бар',overdueText:'SUB_OVERDUE_COUNT тұрақты төлемнің төлеу күні өтіп кетті. Олардың күйін тексеріп, күндерін жаңарт.'},
    en:{title:'FINANCIAL RADAR',desc:'Insights from your transactions and recurring payments',empty:'All quiet for now. Add transactions and goals to see useful signals here.',warning:'Attention',insight:'Insight',good:'Good sign',cashTitle:'Expenses exceed income',cashText:'This month, expenses are '+fmtAmt(Math.abs(monthBalance))+' higher than income. Review upcoming plans and essential payments.',catTitle:'One category makes up a large share',catText:'“'+(topMonthCat?String(topMonthCat[0]):'')+'” accounts for '+(topMonthCat&&monthExpense?Math.round(topMonthCat[1]/monthExpense*100):0)+'% of this month’s expenses. That is not automatically a problem, but check whether it matches your priorities.',goalTitle:'Next milestone is close',goalText:'You are '+fmtAmt(Math.max(0,(Number(active?.target)||0)*(goalMilestone||0)/100-(Number(active?.saved)||0)))+' away from '+goalMilestone+'% of “'+(active?String(active.name):'')+'”.',positiveTitle:'Positive cash flow',positiveText:'Income is '+fmtAmt(monthBalance)+' above expenses this month. You can decide what to keep as a reserve or put towards a goal.',recordsTitle:'Add your first records',recordsText:'Add income and expenses to make these signals more useful. We never invent your data.',dueTitle:'Recurring payment coming up',dueText:'You have SUB_DUE_COUNT payment(s) scheduled in the next 7 days, totaling SUB_DUE_TOTAL. Make sure this is included in your plan.',subsTitle:'Monthly recurring costs',subsText:'Your active subscriptions and recurring payments add up to about SUB_MONTH_TOTAL per month. Include this in your budget planning.',overdueTitle:'Overdue payments to review',overdueText:'SUB_OVERDUE_COUNT recurring payment(s) are past their due date. Check their status and update the dates.'}
  }[lang]||null;
  const ac=alertCopy||{title:'FINANCIAL RADAR',desc:'Insights from your records',empty:'Add transactions and goals to see useful signals here.'};
  const subscriptions=Array.isArray(DATA.subscriptions)?DATA.subscriptions:[];
  const recurringMonthly=subscriptions.reduce((sum,item)=>{const amount=Number(item.amount)||0;if(amount<=0)return sum;return sum+amount*(item.period==='weekly'?52/12:item.period==='yearly'?1/12:1);},0);
  const radarToday=new Date();radarToday.setHours(0,0,0,0);
  const radarWeek=new Date(radarToday);radarWeek.setDate(radarWeek.getDate()+7);
  const validDue=subscriptions.map(item=>({item,date:item.nextDate?new Date(String(item.nextDate)+'T12:00:00'):null})).filter(x=>x.date&&Number.isFinite(x.date.getTime()));
  const overdue=validDue.filter(x=>x.date<radarToday);
  const dueSoon=validDue.filter(x=>x.date>=radarToday&&x.date<=radarWeek).map(x=>x.item);
  const dueSoonTotal=dueSoon.reduce((sum,item)=>sum+(Number(item.amount)||0),0);
  const budgetMonthKey=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  const budgetSignals=(Array.isArray(DATA.budgets)?DATA.budgets:[])
    .filter(b=>b&&b.month===budgetMonthKey&&Number(b.limit)>0)
    .map(b=>({category:String(b.category||'Другое'),limit:Number(b.limit),spent:Number(monthCats[String(b.category||'Другое')])||0}))
    .map(b=>({...b,pct:Math.round(b.spent/b.limit*100),left:Math.max(0,b.limit-b.spent)}))
    .filter(b=>b.pct>=80)
    .sort((a,b)=>b.pct-a.pct);
  const smartAlerts=[];
  if(monthIncome>0&&monthBalance<0) smartAlerts.push({kind:'warning',label:ac.warning,title:ac.cashTitle,text:ac.cashText});
  budgetSignals.slice(0,3).forEach(b=>{
    const exceeded=b.pct>=100;
    const title=lang==='kz'?(exceeded?'Бюджет лимиті асып кетті':'Бюджет лимитіне жақын'):lang==='en'?(exceeded?'Budget limit exceeded':'Budget limit almost reached'):(exceeded?'Превышен бюджетный лимит':'Бюджет почти исчерпан');
    const text=lang==='kz'?'«'+b.category+'»: '+fmtAmt(b.spent)+' / '+fmtAmt(b.limit)+' ('+b.pct+'%). '+(exceeded?'Лимиттен '+fmtAmt(b.spent-b.limit)+' артық.':'Қалғаны '+fmtAmt(b.left)+'.'):lang==='en'?'“'+b.category+'”: '+fmtAmt(b.spent)+' / '+fmtAmt(b.limit)+' ('+b.pct+'%). '+(exceeded?'Over by '+fmtAmt(b.spent-b.limit)+'.':'Remaining: '+fmtAmt(b.left)+'.'):'«'+b.category+'»: '+fmtAmt(b.spent)+' из '+fmtAmt(b.limit)+' ('+b.pct+'%). '+(exceeded?'Превышение на '+fmtAmt(b.spent-b.limit)+'.':'Осталось '+fmtAmt(b.left)+'.');
    smartAlerts.push({kind:exceeded?'warning':'insight',label:exceeded?ac.warning:ac.insight,title,text});
  });

  if(overdue.length) smartAlerts.push({kind:'warning',label:ac.warning,title:ac.overdueTitle,text:ac.overdueText.replace('SUB_OVERDUE_COUNT',String(overdue.length))});
  if(dueSoon.length) smartAlerts.push({kind:'insight',label:ac.insight,title:ac.dueTitle,text:ac.dueText.replace('SUB_DUE_COUNT',String(dueSoon.length)).replace('SUB_DUE_TOTAL',fmtAmt(dueSoonTotal))});
  if(recurringMonthly>0) smartAlerts.push({kind:'insight',label:ac.insight,title:ac.subsTitle,text:ac.subsText.replace('SUB_MONTH_TOTAL',fmtAmt(recurringMonthly))});
  if(prevExpense>0&&monthExpense>0){
    const change=Math.round((monthExpense-prevExpense)/prevExpense*100);
    const compareText=lang==='kz'?(change>0?'Шығын өткен аймен салыстырғанда '+change+'%-ға өсті.':change<0?'Шығын өткен аймен салыстырғанда '+Math.abs(change)+'%-ға азайды.':'Шығын өткен аймен бірдей.'):(lang==='en'?(change>0?'Expenses are up '+change+'% compared with last month.':change<0?'Expenses are down '+Math.abs(change)+'% compared with last month.':'Expenses are unchanged from last month.'):(change>0?'Расходы выросли на '+change+'% по сравнению с прошлым месяцем.':change<0?'Расходы снизились на '+Math.abs(change)+'% по сравнению с прошлым месяцем.':'Расходы не изменились по сравнению с прошлым месяцем.'));
    smartAlerts.push({kind:change>20?'warning':'insight',label:change>20?ac.warning:ac.insight,title:lang==='kz'?'Өткен аймен салыстыру':lang==='en'?'Month-over-month spending':'Сравнение с прошлым месяцем',text:compareText});
  }
  if(monthIncome>0&&monthRate!==null){
    const rateText=lang==='kz'?'Осы айдағы кірістің '+monthRate+'%-ы шығыннан кейін қалды.':lang==='en'?monthRate+'% of this month’s income remains after recorded expenses.':'После учтённых расходов осталось '+monthRate+'% дохода за этот месяц.';
    smartAlerts.push({kind:monthRate<0?'warning':monthRate<10?'insight':'good',label:monthRate<0?ac.warning:monthRate<10?ac.insight:ac.good,title:lang==='kz'?'Кіріс пен шығыс арақатынасы':lang==='en'?'Income left after expenses':'Доля дохода после расходов',text:rateText});
  }
  if(monthExpense>0&&topMonthCat&&expenseCount>=2&&topMonthCat[1]/monthExpense>=0.45) smartAlerts.push({kind:'insight',label:ac.insight,title:ac.catTitle,text:ac.catText});
  if(active&&goalMilestone!==null&&goalGap>0&&goalGap<=5) smartAlerts.push({kind:'good',label:ac.good,title:ac.goalTitle,text:ac.goalText});
  if(monthIncome>0&&monthBalance>=0&&smartAlerts.length===0) smartAlerts.push({kind:'good',label:ac.good,title:ac.positiveTitle,text:ac.positiveText});
  if(!monthTx.length) smartAlerts.push({kind:'insight',label:ac.insight,title:ac.recordsTitle,text:ac.recordsText});
  const recommendation=(()=>{
    const highBudget=budgetSignals.find(b=>b.pct>=80);
    const topInsight=spendingInsights[0]||null;
    const growth=topInsight&&topInsight.comparable&&topInsight.change>=30&&topInsight.amount-topInsight.previous>=3000?topInsight:null;
    if(monthIncome>0&&monthBalance<0) return {
      type:'priority',
      title:lang==='kz'?'Алдымен айлық жоспарды тексер':lang==='en'?'Review this month’s plan first':'Сначала проверь план на месяц',
      text:lang==='kz'?'Тіркелген шығындар кірістен '+fmtAmt(Math.abs(monthBalance))+' жоғары. Жаңа міндетті емес сатып алуларды кейінге қалдырып, алдағы төлемдерді қайта қарап шық.':lang==='en'?'Recorded expenses are '+fmtAmt(Math.abs(monthBalance))+' above income. Review upcoming payments and consider postponing non-essential purchases.':'Учтённые расходы выше доходов на '+fmtAmt(Math.abs(monthBalance))+'. Проверь предстоящие платежи и подумай, какие необязательные покупки можно отложить.',
      action:lang==='kz'?'Төлемдер мен шығындарды тексер':lang==='en'?'Review payments and expenses':'Проверить платежи и расходы',tab:'transactions'
    };
    if(highBudget) return {
      type:'budget',
      title:lang==='kz'?'Бюджетке назар аудар: '+highBudget.category:lang==='en'?'Check this budget: '+highBudget.category:'Проверь бюджет: '+highBudget.category,
      text:lang==='kz'?'Санат лимитінің '+highBudget.pct+'%-ы жұмсалды. Қалған сома: '+fmtAmt(highBudget.left)+'. Алдағы қажетті шығындарды ескеріп, лимитті қайта бағала.':lang==='en'?highBudget.pct+'% of this category limit has been used. '+fmtAmt(highBudget.left)+' remains. Check upcoming essentials before making more purchases.':'Уже использовано '+highBudget.pct+'% лимита этой категории. Осталось '+fmtAmt(highBudget.left)+'. Учти предстоящие необходимые расходы перед новыми покупками.',
      action:lang==='kz'?'Бюджетті ашу':lang==='en'?'Open budget':'Открыть бюджет',tab:'budgets'
    };
    if(growth) return {
      type:'trend',
      title:lang==='kz'?'Шығынның өсуін тексер: '+growth.category:lang==='en'?'Review rising spending: '+growth.category:'Проверь рост расходов: '+growth.category,
      text:lang==='kz'?'Осы санаттағы шығын салыстырмалы кезеңмен '+growth.change+'%-ға өсті. Соңғы операцияларды қарап, қайталанатын немесе жоспарланбаған төлемдерді анықта.':lang==='en'?'Spending in this category is up '+growth.change+'% versus the comparable period. Review recent transactions to identify recurring or unplanned costs.':'Расходы в этой категории выросли на '+growth.change+'% к сопоставимому периоду. Посмотри последние операции и проверь повторяющиеся или незапланированные траты.',
      action:lang==='kz'?'Санат операцияларын қарау':lang==='en'?'Review transactions':'Посмотреть операции',tab:'transactions'
    };
    if(topInsight&&topInsight.share>=35) return {
      type:'focus',
      title:lang==='kz'?'Үлкен санатты бақыла: '+topInsight.category:lang==='en'?'Keep an eye on: '+topInsight.category:'Обрати внимание на категорию: '+topInsight.category,
      text:lang==='kz'?'Бұл санат айлық шығынның '+topInsight.share+'%-ын құрайды. Бұл өздігінен мәселе емес: оның жоспарланған және маңызды шығын екенін тексер.':lang==='en'?'This category makes up '+topInsight.share+'% of monthly spending. That is not automatically a problem; check whether these costs are planned and important.':'На эту категорию приходится '+topInsight.share+'% расходов месяца. Это не обязательно проблема — проверь, все ли траты здесь запланированы и важны.',
      action:lang==='kz'?'Операцияларды қарау':lang==='en'?'Review transactions':'Посмотреть операции',tab:'transactions'
    };
    if(!monthTx.length) return {
      type:'start',
      title:lang==='kz'?'Алғашқы операцияларды қос':lang==='en'?'Start with a few records':'Начни с нескольких операций',
      text:lang==='kz'?'Кіріс пен шығысты енгіз. Сонда MY WAY жеке деректеріңе сүйеніп пайдалы кеңес бере алады.':lang==='en'?'Add income and expenses so MY WAY can build useful suggestions from your own records.':'Добавь доходы и расходы — тогда MY WAY сможет давать рекомендации на основе твоих данных.',
      action:lang==='kz'?'Операцияларға өту':lang==='en'?'Open transactions':'Открыть операции',tab:'transactions'
    };
    return {
      type:'steady',
      title:lang==='kz'?'Жоспарды тұрақты бақыла':lang==='en'?'Keep your plan up to date':'Поддерживай план актуальным',
      text:lang==='kz'?'Операцияларды үнемі енгізіп отыр. Деректер толық болған сайын санаттар мен бюджет бойынша кеңестер дәлірек болады.':lang==='en'?'Keep recording transactions. More complete records make category and budget insights more useful.':'Регулярно добавляй операции. Чем полнее записи, тем полезнее анализ категорий и бюджета.',
      action:lang==='kz'?'Операцияларды ашу':lang==='en'?'Open transactions':'Открыть операции',tab:'transactions'
    };
  })();
  const copy={
    ru:{eyebrow:'MY WAY · YOUR FINANCIAL UNIVERSE',title:'Твоя вселенная решений',desc:'Каждая цель, привычка и полезное действие — часть твоего маршрута.',goal:'ЦЕЛЬ',habits:'ПРИВЫЧКИ',tasks:'ЗАДАЧИ',achievements:'ДОСТИЖЕНИЯ',activity:'ФИНАНСОВАЯ АКТИВНОСТЬ',habitProgress:'с прогрессом',nextMilestone:'До следующей вехи: ',empty:'Создай первую цель — и здесь загорится твоя первая звезда.',openGoal:'Открыть цели',goalProgress:'Прогресс главной цели',noGoal:'Главная звезда ещё не выбрана',explore:'Исследуй свои модули',goals:'Цели',routine:'Привычки',focus:'Задачи',dna:'Финансовый профиль',simulator:'Симулятор будущего',next:'Следующий шаг',nextText:'Выбери одну небольшую цель и двигайся к ней постепенно.',route:'ТВОЙ МАРШРУТ',planetGoal:'Главная цель',planetHabits:'Ежедневный ритм',planetTasks:'Фокус и действия',planetWisdom:'Финансовые знания',monthPulse:'ПУЛЬС МЕСЯЦА',monthDesc:'Твой финансовый итог за ',monthIncome:'Доходы',monthExpense:'Расходы',monthBalance:'Разница',monthTop:'Крупнейшая категория',noMonth:'Пока нет записей за этот месяц.',positive:'Доходы выше расходов — хороший запас.',negative:'Расходы выше доходов. Проверь план на остаток месяца.',noIncome:'Добавь доходы, чтобы увидеть норму сбережений.',topPrefix:'Больше всего расходов: '},
    kz:{eyebrow:'MY WAY · СЕНІҢ ҚАРЖЫ ӘЛЕМІҢ',title:'Сенің қаржылық әлемің',desc:'Әр мақсат, әдет және пайдалы әрекет — сенің жолыңның бір бөлігі.',goal:'МАҚСАТ',habits:'ӘДЕТТЕР',tasks:'ТАПСЫРМАЛАР',achievements:'ЖЕТІСТІКТЕР',activity:'ҚАРЖЫЛЫҚ БЕЛСЕНДІЛІК',habitProgress:'ілгерілеуде',nextMilestone:'Келесі белеске дейін: ',empty:'Алғашқы мақсатыңды құр — бірінші жұлдызың жанады.',openGoal:'Мақсаттарды ашу',goalProgress:'Басты мақсаттың барысы',noGoal:'Басты жұлдыз әлі таңдалмады',explore:'Модульдерді зертте',goals:'Мақсаттар',routine:'Әдеттер',focus:'Тапсырмалар',dna:'Қаржылық профиль',simulator:'Болашақ симуляторы',next:'Келесі қадам',nextText:'Бір шағын мақсат таңдап, оған біртіндеп жақында.',route:'СЕНІҢ ЖОЛЫҢ',planetGoal:'Басты мақсат',planetHabits:'Күнделікті ырғақ',planetTasks:'Назар мен әрекет',planetWisdom:'Қаржы білімі',monthPulse:'АЙ ҚАРҚЫНЫ',monthDesc:'Осы айдағы қаржылық қорытындың: ',monthIncome:'Кіріс',monthExpense:'Шығыс',monthBalance:'Айырма',monthTop:'Ең үлкен санат',noMonth:'Бұл айда әзірге жазбалар жоқ.',positive:'Кіріс шығыстан жоғары — жақсы нәтиже.',negative:'Шығыс кірістен жоғары. Қалған айдың жоспарын тексер.',noIncome:'Жинақ үлесін көру үшін кіріс қос.',topPrefix:'Ең көп шығын: '},
    en:{eyebrow:'MY WAY · YOUR FINANCIAL UNIVERSE',title:'Your universe of decisions',desc:'Every goal, habit and useful action becomes part of your route.',goal:'GOAL',habits:'HABITS',tasks:'TASKS',achievements:'ACHIEVEMENTS',activity:'FINANCIAL ACTIVITY',habitProgress:'with progress',nextMilestone:'Next milestone: ',empty:'Create your first goal and light up your first star.',openGoal:'Open goals',goalProgress:'Main goal progress',noGoal:'Your north star is waiting to be chosen',explore:'Explore your modules',goals:'Goals',routine:'Habits',focus:'Tasks',dna:'Financial DNA',simulator:'Future simulator',next:'Your next step',nextText:'Choose one small goal and move towards it steadily.',route:'YOUR ROUTE',planetGoal:'Main goal',planetHabits:'Daily rhythm',planetTasks:'Focus and action',planetWisdom:'Financial knowledge',monthPulse:'MONTHLY PULSE',monthDesc:'Your financial snapshot for ',monthIncome:'Income',monthExpense:'Expenses',monthBalance:'Net',monthTop:'Top category',noMonth:'No records for this month yet.',positive:'Income is above expenses — a useful cushion.',negative:'Expenses are above income. Review the rest-of-month plan.',noIncome:'Add income records to see your savings rate.',topPrefix:'Largest expense category: '}
  }[lang]||null;
  const x=copy||{
    eyebrow:'MY WAY · YOUR FINANCIAL UNIVERSE',title:'Your universe of decisions',desc:'Every goal, habit and useful action becomes part of your route.',
    goal:'GOAL',habits:'HABITS',tasks:'TASKS',achievements:'ACHIEVEMENTS',activity:'FINANCIAL ACTIVITY',empty:'Create your first goal and light up your first star.',
    openGoal:'Open goals',goalProgress:'Main goal progress',noGoal:'Your north star is waiting to be chosen',explore:'Explore your modules',goals:'Goals',routine:'Habits',focus:'Tasks',dna:'Financial DNA',simulator:'Future simulator',
    next:'Your next step',nextText:'Choose one small goal and move towards it steadily.',route:'YOUR ROUTE',planetGoal:'Main goal',planetHabits:'Daily rhythm',planetTasks:'Focus and action',planetWisdom:'Financial knowledge'
  };
  const nodes=[
    {id:'goals',icon:'✦',name:x.planetGoal,detail:active?esc(active.name):x.noGoal,stat:active?goalPct+'%':'—',className:'planet-goal'},
    {id:'habits',icon:'☼',name:x.planetHabits,detail:habits.length+' · '+x.habits.toLowerCase(),stat:completedHabits+'/'+habits.length,className:'planet-habits'},
    {id:'tasks',icon:'⌁',name:x.planetTasks,detail:tasks.length+' · '+x.tasks.toLowerCase(),stat:completedTasks+'/'+tasks.length,className:'planet-tasks'},
    {id:'financialDNA',icon:'◇',name:x.planetWisdom,detail:x.dna,stat:achieved+'/9',className:'planet-wisdom'}
  ];
  const incLabel=fmtAmt(income), expLabel=fmtAmt(expense);
  document.getElementById('content').innerHTML=`
    <section class="universe-hero">
      <div class="universe-stars" aria-hidden="true"></div>
      <div class="universe-heading">
        <div class="universe-eyebrow"><span></span>${x.eyebrow}</div>
        <h2>${x.title}</h2><p>${x.desc}</p>
      </div>
      <div class="universe-map" role="group" aria-label="Financial universe map">
        <svg class="universe-links" viewBox="0 0 600 330" preserveAspectRatio="none" aria-hidden="true">
          <path d="M300 165 L145 76 L455 76 L145 254 L455 254 L300 165" />
          <path d="M145 76 L455 254 M455 76 L145 254" class="universe-link-soft"/>
        </svg>
        <div class="universe-sun"><span>✦</span><small>MY WAY</small></div>
        ${nodes.map((n,i)=>`<button type="button" class="universe-node ${n.className}" data-universe-tab="${n.id}" aria-label="${esc(n.name)}">
          <span class="universe-node-orbit"></span><span class="universe-node-core">${n.icon}</span>
          <strong>${esc(n.name)}</strong><small>${n.stat}</small>
        </button>`).join('')}
      </div>
      <div class="universe-route-label"><span></span>${x.route}<span></span></div>
    </section>
    <div class="universe-stats">
      <article class="card universe-stat"><span>${x.goal}</span><strong>${goals.length}</strong><small>${active?goalPct+'% · '+esc(active.name):x.noGoal}</small></article>
      <article class="card universe-stat"><span>${x.habits}</span><strong>${habits.length}</strong><small>${completedHabits} with progress</small></article>
      <article class="card universe-stat"><span>${x.tasks}</span><strong>${completedTasks}/${tasks.length}</strong><small>${x.achievements}: ${achieved}/9</small></article>
    </div>
    <div class="grid2 universe-bottom">
      <section class="card universe-insight">
        <div class="clbl"><i class="fas fa-compass"></i> ${x.next}</div>
        <p>${active?x.nextMilestone+fmtAmt(Math.max(0,Number(active.target)-Number(active.saved))):(x.nextText)}</p>
        ${active?`<div class="universe-progress"><span style="width:${goalPct}%"></span></div><small>${x.goalProgress}: ${goalPct}%</small>`: `<button class="btn btn-primary" type="button" data-universe-tab="goals">${x.openGoal}</button>`}
      </section>
      <section class="card universe-insight">
        <div class="clbl"><i class="fas fa-chart-line"></i> ${x.activity}</div>
        <div class="universe-money"><span>↗ ${incLabel}</span><span>↘ ${expLabel}</span></div>
        <small>${lang==='kz'?'Жинақ үлесі':lang==='en'?'Savings rate':'Норма сбережений'}: ${income>0?savingsRate+'%':'—'}</small>
      </section>
    </div>
    <section class="card universe-month">
      <div class="universe-month-head"><div><div class="clbl"><i class="fas fa-calendar-star"></i> ${x.monthPulse}</div><p>${x.monthDesc}${monthName}</p></div><span class="universe-month-dot"></span></div>
      ${monthTx.length?`
        <div class="universe-month-grid">
          <div><small>${x.monthIncome}</small><strong class="positive">${fmtAmt(monthIncome)}</strong></div>
          <div><small>${x.monthExpense}</small><strong class="negative">${fmtAmt(monthExpense)}</strong></div>
          <div><small>${x.monthBalance}</small><strong class="${monthBalance>=0?'positive':'negative'}">${fmtAmt(monthBalance)}</strong></div>
        </div>
        <div class="universe-month-foot">
          <span>${topMonthCat?x.monthTop+': '+esc(topMonthCat[0])+' · '+fmtAmt(topMonthCat[1]):x.noMonth}</span>
          <span>${monthRate===null?x.noIncome:(lang==='kz'?'Жинақ үлесі':lang==='en'?'Savings rate':'Норма сбережений')+': '+monthRate+'%'}</span>
        </div>
        <div class="spending-insights">
          <div class="spending-insights-head"><strong>${lang==='kz'?'Шығын құрылымы':lang==='en'?'Spending insights':'Структура расходов'}</strong><span>${lang==='kz'?'Үздік санаттар':lang==='en'?'TOP CATEGORIES':'ТОП-КАТЕГОРИИ'}</span></div>
          ${spendingInsights.length?spendingInsights.map(item=>`<div class="spending-insight-row">
            <div class="spending-insight-main"><div><strong>${esc(item.category)}</strong><small>${fmtAmt(item.amount)} · ${item.share}%</small></div><div class="spending-insight-track"><span style="width:${item.share}%"></span></div></div>
            <div class="spending-insight-change ${item.comparable?(item.change>0?'up':item.change<0?'down':'same'):'neutral'}">${item.comparable?(item.change>0?'+':'')+item.change+'%':(lang==='kz'?'дерек аз':lang==='en'?'not enough data':'мало данных')}</div>
          </div>`).join(''):`<div class="spending-insights-empty">${lang==='kz'?'Санаттар бойынша талдау үшін шығындар қос.':lang==='en'?'Add expenses to see category-level insights.':'Добавь расходы, чтобы увидеть анализ по категориям.'}</div>`}
          <p>${lang==='kz'?'Салыстыру өткен айдың осы күндер аралығымен жасалады; жеткілікті дерек болмаса, өзгеріс көрсетілмейді.':lang==='en'?'Comparison uses the same elapsed days of last month; changes are hidden when there is not enough history.':'Сравнение идёт с теми же днями прошлого месяца; при недостатке истории изменение не показывается.'}</p>
        </div>
        <section class="smart-recommendation smart-recommendation-${recommendation.type}">
          <div class="smart-recommendation-label"><span>✦</span> ${lang==='kz'?'ЖЕКЕ ҰСЫНЫС':lang==='en'?'PERSONAL RECOMMENDATION':'ЛИЧНАЯ РЕКОМЕНДАЦИЯ'}</div>
          <strong>${esc(recommendation.title)}</strong>
          <p>${esc(recommendation.text)}</p>
          <button type="button" data-smart-recommendation>${esc(recommendation.action)} <span>↗</span></button>
        </section>
        <p class="universe-month-note">${monthBalance>=0?x.positive:x.negative}</p>
      `:`<div class="universe-month-empty">${x.noMonth}</div>`}
    </section>
    <section class="card decision-engine-card">
      <div class="decision-engine-head">
        <div><div class="decision-engine-kicker">✦ MY WAY · DECISION ENGINE</div><h3>${lang==='kz'?'Егер мен ай сайын жинасам…':lang==='en'?'What if I save every month…':'А что, если откладывать каждый месяц…'}</h3><p>${lang==='kz'?'Сценарийді есептеп, мақсатыңа жету уақытын көр.':lang==='en'?'Compare a simple saving scenario with your goal.':'Рассчитай сценарий накоплений и оцени путь к своей цели.'}</p></div>
        <span class="decision-engine-orbit">↗</span>
      </div>
      <div class="decision-engine-controls">
        <label>${lang==='kz'?'Ай сайынғы сома':lang==='en'?'Monthly amount':'Сумма в месяц'}<div class="decision-engine-input"><input type="number" min="0" step="500" value="10000" id="decisionMonthlyAmount" inputmode="decimal"><span>${(CUR[CUR_KEY]||CUR.KZT).sym}</span></div></label>
        <label>${lang==='kz'?'Мерзім':lang==='en'?'Timeframe':'Срок'}<select id="decisionMonths"><option value="3">3 ${lang==='en'?'months':lang==='kz'?'ай':'мес.'}</option><option value="6" selected>6 ${lang==='en'?'months':lang==='kz'?'ай':'мес.'}</option><option value="12">12 ${lang==='en'?'months':lang==='kz'?'ай':'мес.'}</option><option value="24">24 ${lang==='en'?'months':lang==='kz'?'ай':'мес.'}</option></select></label>
      </div>
      <div class="decision-engine-result" aria-live="polite">
        <div><small>${lang==='kz'?'Жиналатын сома':lang==='en'?'Projected savings':'Накопится за срок'}</small><strong id="decisionProjectedTotal">60 000 ₸</strong></div>
        <div><small>${lang==='kz'?'Мақсатқа дейін':lang==='en'?'Estimated time to goal':'Оценка до цели'}</small><strong id="decisionGoalTime">—</strong></div>
      </div>
      <p class="decision-engine-context" id="decisionContext"></p>
      <small class="decision-engine-disclaimer">${lang==='kz'?'Бұл тек арифметикалық сценарий: кіріс пен шығыс өзгеруі мүмкін.':lang==='en'?'This is a simple arithmetic scenario, not a guarantee. Income and expenses can change.':'Это арифметический сценарий, а не гарантия: доходы и расходы могут меняться.'}</small>
    </section>
    <section class="card weekly-report-card">
      <div class="weekly-report-heading"><div><div class="decision-engine-kicker">✦ MY WAY · WEEKLY REPORT</div><h3>${lang==='kz'?'Апталық қаржы есебі':lang==='en'?'Your weekly money recap':'Твой финансовый итог недели'}</h3><p>${lang==='kz'?'Соңғы 7 күндегі тіркелген операциялар.':lang==='en'?'Based on transactions recorded in the last 7 days.':'По операциям, записанным за последние 7 дней.'}</p></div><span class="weekly-report-icon">↗</span></div>
      ${weekTx.length?'<div class="weekly-report-grid"><div><small>'+ (lang==='kz'?'Кіріс':lang==='en'?'Income':'Доходы')+'</small><strong class="positive">'+fmtAmt(weekIncome)+'</strong></div><div><small>'+(lang==='kz'?'Шығыс':lang==='en'?'Expenses':'Расходы')+'</small><strong class="negative">'+fmtAmt(weekExpense)+'</strong></div><div><small>'+(lang==='kz'?'Айырма':lang==='en'?'Net':'Разница')+'</small><strong class="'+(weekBalance>=0?'positive':'negative')+'">'+fmtAmt(weekBalance)+'</strong></div></div><div class="weekly-report-foot"><span>'+(weekTopCategory?(lang==='kz'?'Ең үлкен санат: ':lang==='en'?'Top category: ':'Крупнейшая категория: ')+esc(weekTopCategory[0])+' · '+fmtAmt(weekTopCategory[1]):(lang==='kz'?'Шығын санаттары жоқ':lang==='en'?'No expense categories yet':'Нет категорий расходов'))+'</span><span>'+(weekExpenseChange===null?(lang==='kz'?'Салыстыру үшін өткен апта дерегі аз':lang==='en'?'Not enough prior-week data':'Недостаточно данных за прошлую неделю'):(lang==='kz'?'Шығын өзгерісі: ':lang==='en'?'Expense change: ':'Изменение расходов: ')+(weekExpenseChange>0?'+':'')+weekExpenseChange+'%')+'</span></div><p class="weekly-report-note">'+(weekBalance>=0?(lang==='kz'?'Осы аптада тіркелген кіріс шығыстан жоғары.':lang==='en'?'Recorded income exceeded expenses this week.':'За эту неделю учтённые доходы превысили расходы.'):(lang==='kz'?'Тіркелген шығын кірістен жоғары. Міндетті емес шығындарды қайта қарап шық.':lang==='en'?'Recorded expenses exceeded income. Review non-essential spending.':'Учтённые расходы превысили доходы. Пересмотри необязательные траты.'))+'</p>':'<div class="weekly-report-empty">'+(lang==='kz'?'Апталық есепті көру үшін операциялар қос.':lang==='en'?'Add transactions to generate your weekly report.':'Добавь операции, чтобы сформировать недельный отчёт.')+'</div>'}
    </section>
    <section class="card universe-alerts">
      <div class="universe-alerts-head"><div><div class="clbl"><i class="fas fa-bell"></i> ${ac.title}</div><p>${ac.desc}</p></div><span class="universe-alerts-count">${smartAlerts.length}</span></div>
      <div class="universe-alert-list">${smartAlerts.length?smartAlerts.map(alert=>`<article class="universe-alert universe-alert-${alert.kind}"><span class="universe-alert-mark">${alert.kind==='warning'?'!':alert.kind==='good'?'✓':'↗'}</span><div><small>${alert.label}</small><strong>${esc(alert.title)}</strong><p>${esc(alert.text)}</p></div></article>`).join(''):`<div class="universe-alert-empty">${ac.empty}</div>`}</div>
    </section>
    <div class="card universe-explore">
      <div class="card-hdr"><div class="clbl"><i class="fas fa-satellite"></i> ${x.explore}</div></div>
      <div class="universe-shortcuts">
        <button type="button" data-universe-tab="financialDNA"><i class="fas fa-fingerprint"></i><span>${x.dna}</span><i class="fas fa-arrow-up-right-from-square"></i></button>
        <button type="button" data-universe-tab="futureSimulator"><i class="fas fa-chart-line"></i><span>${x.simulator}</span><i class="fas fa-arrow-up-right-from-square"></i></button>
        <button type="button" data-universe-tab="goals"><i class="fas fa-bullseye"></i><span>${x.goals}</span><i class="fas fa-arrow-up-right-from-square"></i></button>
      </div>
    </div>`;
  const decisionAmount=document.getElementById('decisionMonthlyAmount');
  const decisionMonths=document.getElementById('decisionMonths');
  const decisionTotal=document.getElementById('decisionProjectedTotal');
  const decisionGoalTime=document.getElementById('decisionGoalTime');
  const decisionContext=document.getElementById('decisionContext');
  const updateDecisionScenario=()=>{
    if(!decisionAmount||!decisionMonths||!decisionTotal||!decisionGoalTime||!decisionContext)return;
    const amount=Math.max(0,Number(decisionAmount.value)||0);
    const months=Math.max(1,Number(decisionMonths.value)||6);
    const total=amount*months;
    decisionTotal.textContent=fmtAmt(total);
    const goalRemaining=active?Math.max(0,(Number(active.target)||0)-(Number(active.saved)||0)):0;
    const needed=amount>0&&goalRemaining>0?Math.ceil(goalRemaining/amount):null;
    decisionGoalTime.textContent=needed===null?'—':(needed+' '+(lang==='en'?'months':lang==='kz'?'ай':'мес.'));
    decisionContext.textContent=lang==='kz'
      ?(monthIncome>0?'Осы айдағы тіркелген баланс: '+fmtAmt(monthBalance)+'. ':'Әзірге кіріс дерегі жеткіліксіз. ')+(active?'Мақсатқа дейін '+fmtAmt(goalRemaining)+' қалды.':'Мақсат қоссаң, оған дейінгі уақытты да есептейміз.')
      :lang==='en'
        ?(monthIncome>0?'Recorded net balance this month: '+fmtAmt(monthBalance)+'. ':'Not enough income records for a monthly balance. ')+(active?fmtAmt(goalRemaining)+' remains to your active goal.':'Add a goal to estimate the time needed to reach it.')
        :(monthIncome>0?'Учтённый баланс за этот месяц: '+fmtAmt(monthBalance)+'. ':'Пока недостаточно данных о доходах для расчёта баланса. ')+(active?'До активной цели осталось '+fmtAmt(goalRemaining)+'.':'Добавь цель, чтобы оценить срок её достижения.');
  };
  decisionAmount?.addEventListener('input',updateDecisionScenario);
  decisionMonths?.addEventListener('change',updateDecisionScenario);
  updateDecisionScenario();
  document.querySelector('[data-smart-recommendation]')?.addEventListener('click',()=>{
    const tab=recommendation.tab;
    if(!TABS.some(item=>item.id===tab)) return;
    TAB=tab;renderNav();renderHeader();renderActiveTab(tab);
    document.getElementById('sidebar')?.classList.remove('open');
  });
  document.querySelectorAll('[data-universe-tab]').forEach(btn=>btn.addEventListener('click',()=>{
    const tab=btn.dataset.universeTab;
    if(!TABS.some(item=>item.id===tab)) return;
    TAB=tab;renderNav();renderHeader();renderActiveTab(tab);
    document.getElementById('sidebar')?.classList.remove('open');
  }));
}

function renderSubscriptionsTab(){
 if(!Array.isArray(DATA.subscriptions))DATA.subscriptions=[];
 const lang=LANG||'ru';
 const T={
 ru:{title:'Подписки и регулярные платежи',desc:'Держи повторяющиеся расходы под контролем.',spark:'Маленькие платежи складываются в большие решения.',calendar:'Календарь платежей',calendarDesc:'Что предстоит оплатить в ближайшие 30 дней',noUpcoming:'В ближайшие 30 дней платежей нет — можно выдохнуть.',add:'Добавить платёж',service:'Сервис',chooseService:'Выбери сервис',name:'Название',namePh:'Например, музыка или интернет',amount:'Сумма',period:'Периодичность',weekly:'Еженедельно',monthly:'Ежемесячно',yearly:'Ежегодно',date:'Следующая дата оплаты',category:'Категория',digital:'Цифровые сервисы',home:'Дом и связь',education:'Учёба',other:'Другое',save:'Сохранить',month:'В месяц',year:'В год',count:'Платежей',active:'Активные платежи',empty:'Пока нет регулярных платежей. Добавь первый — и MY WAY поможет следить за ними.',next:'Ближайшая оплата',due:'Скоро',today:'Сегодня',days:'дн.',paid:'Оплачено · следующий период',del:'Удалить',confirm:'Удалить этот платёж?',invalid:'Проверь название, сумму и дату.'},
 kz:{title:'Жазылымдар мен тұрақты төлемдер',desc:'Қайталанатын шығындарды бақылауда ұста.',spark:'Шағын төлемдер үлкен шешімдерге әсер етеді.',calendar:'Төлем күнтізбесі',calendarDesc:'Алдағы 30 күндегі төлемдер',noUpcoming:'Алдағы 30 күнде төлем жоқ.',add:'Төлем қосу',service:'Сервис',chooseService:'Сервисті таңда',name:'Атауы',namePh:'Мысалы, музыка немесе интернет',amount:'Сома',period:'Жиілігі',weekly:'Апта сайын',monthly:'Ай сайын',yearly:'Жыл сайын',date:'Келесі төлем күні',category:'Санат',digital:'Цифрлық сервистер',home:'Үй және байланыс',education:'Оқу',other:'Басқа',save:'Сақтау',month:'Айына',year:'Жылына',count:'Төлем саны',active:'Белсенді төлемдер',empty:'Әзірге тұрақты төлемдер жоқ. Біріншісін қос.',next:'Келесі төлем',due:'Жақында',today:'Бүгін',days:'күн',paid:'Төленді · келесі кезең',del:'Жою',confirm:'Бұл төлемді жоясың ба?',invalid:'Атауды, соманы және күнді тексер.'},
 en:{title:'Subscriptions & recurring payments',desc:'Keep recurring expenses visible and under control.',spark:'Small payments shape bigger decisions.',calendar:'Payment calendar',calendarDesc:'Payments coming up in the next 30 days',noUpcoming:'No payments due in the next 30 days.',add:'Add payment',service:'Service',chooseService:'Choose a service',name:'Name',namePh:'For example, music or internet',amount:'Amount',period:'Frequency',weekly:'Weekly',monthly:'Monthly',yearly:'Yearly',date:'Next payment date',category:'Category',digital:'Digital services',home:'Home & connectivity',education:'Education',other:'Other',save:'Save',month:'Per month',year:'Per year',count:'Payments',active:'Active payments',empty:'No recurring payments yet. Add your first one to start tracking.',next:'Next payment',due:'Soon',today:'Today',days:'days',paid:'Marked paid · next cycle',del:'Delete',confirm:'Delete this payment?',invalid:'Check the name, amount and date.'}
 }[lang]||null;
 const t=T||{title:'Subscriptions',desc:'Track recurring expenses',add:'Add',name:'Name',namePh:'Name',amount:'Amount',period:'Frequency',weekly:'Weekly',monthly:'Monthly',yearly:'Yearly',date:'Next payment',category:'Category',digital:'Digital',home:'Home',education:'Education',other:'Other',save:'Save',month:'Per month',year:'Per year',count:'Payments',active:'Active',empty:'No subscriptions yet',next:'Next',due:'Soon',today:'Today',days:'days',paid:'Paid · next cycle',del:'Delete',confirm:'Delete?',invalid:'Check fields'};
 const money=n=>fmtAmt(Number(n)||0);
 const monthCost=s=>Number(s.amount)*(s.period==='weekly'?52/12:s.period==='yearly'?1/12:1);
 const getDate=s=>{const d=new Date(String(s.nextDate||'')+'T12:00:00');return Number.isFinite(d.getTime())?d:null;};
 const today=new Date();today.setHours(0,0,0,0);
 const list=DATA.subscriptions.slice().sort((x,y)=>(getDate(x)?.getTime()||Infinity)-(getDate(y)?.getTime()||Infinity));
 const total=list.reduce((sum,s)=>sum+monthCost(s),0);
 const soon=list.filter(s=>{const d=getDate(s);const days=d?Math.round((d-today)/86400000):-1;return days>=0&&days<=7;}).length;
 const dateText=d=>d?d.toLocaleDateString(lang==='en'?'en-US':lang==='kz'?'kk-KZ':'ru-RU',{day:'numeric',month:'short',year:'numeric'}):'—';
 const addCycle=(date,period)=>{const next=new Date(date);if(period==='weekly')next.setDate(next.getDate()+7);else{const day=next.getDate();next.setDate(1);next.setMonth(next.getMonth()+(period==='yearly'?12:1));const last=new Date(next.getFullYear(),next.getMonth()+1,0).getDate();next.setDate(Math.min(day,last));}return next;};
 const horizon=new Date(today);horizon.setDate(horizon.getDate()+30);
 const upcoming=list.flatMap(s=>{let d=getDate(s);const events=[];for(let n=0;d&&d<=horizon&&n<40;n++){if(d>=today)events.push({date:new Date(d),sub:s});d=addCycle(d,s.period);}return events;}).sort((a,b)=>a.date-b.date);
 let html='<section class="subs-hero"><div class="subs-eyebrow"><span></span>MY WAY · RECURRING PAYMENTS</div><h2>'+t.title+'</h2><p>'+t.desc+'</p><div class="subs-signature"><span>✦</span> '+t.spark+'</div><div class="subs-kpis"><div><small>'+t.month+'</small><strong>'+money(total)+'</strong></div><div><small>'+t.year+'</small><strong>'+money(total*12)+'</strong></div><div><small>'+t.count+'</small><strong>'+list.length+'</strong></div></div></section>';
 html+='<section class="card subs-calendar"><div class="subs-calendar-head"><div><div class="clbl"><i class="fas fa-calendar-days"></i> '+t.calendar+'</div><p>'+t.calendarDesc+'</p></div><span class="subs-calendar-count">'+upcoming.length+'</span></div>';
 if(!upcoming.length)html+='<div class="subs-calendar-empty">✦ '+t.noUpcoming+'</div>';
 else html+='<div class="subs-calendar-list">'+upcoming.slice(0,12).map(ev=>'<div class="subs-calendar-row"><div class="subs-calendar-date"><strong>'+ev.date.getDate()+'</strong><small>'+ev.date.toLocaleDateString(lang==='en'?'en-US':lang==='kz'?'kk-KZ':'ru-RU',{month:'short'})+'</small></div><div class="subs-calendar-name"><strong>'+esc(ev.sub.name)+'</strong><small>'+dateText(ev.date)+'</small></div><strong class="subs-calendar-amount">'+money(ev.sub.amount)+'</strong></div>').join('')+'</div>';
 html+='<div class="subs-calendar-foot">'+(upcoming.length>12?(lang==='kz'?'Тағы ':'Ещё ')+(upcoming.length-12):(lang==='en'?'All upcoming payments shown':lang==='kz'?'Барлық төлем көрсетілді':'Все ближайшие платежи показаны'))+'</div></section>';
 html+='<section class="card subs-form-card"><div class="card-hdr"><div class="clbl"><i class="fas fa-circle-plus"></i> '+t.add+'</div></div><form id="subscriptionForm" class="subs-form">';
 const serviceOptions=[['spotify','Spotify Premium'],['telegram','Telegram Premium'],['youtube','YouTube Premium'],['netflix','Netflix'],['apple_music','Apple Music'],['icloud','iCloud+'],['chatgpt','ChatGPT'],['discord','Discord Nitro'],['google_one','Google One'],['playstation','PlayStation Plus'],['xbox','Xbox Game Pass'],['canva','Canva Pro'],['custom',lang==='kz'?'Өз сервисім':lang==='en'?'Custom service':'Другой сервис']];
 html+='<label>'+t.service+'<select name="service" id="subscriptionService"><option value="">'+t.chooseService+'</option>'+serviceOptions.map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')+'</select></label>';
 html+='<label>'+t.name+'<input id="subscriptionName" name="name" maxlength="60" required placeholder="'+t.namePh+'"></label><label>'+t.amount+'<input name="amount" type="number" min="1" step="0.01" required placeholder="₸"></label>';
 html+='<label>'+t.period+'<select name="period"><option value="weekly">'+t.weekly+'</option><option value="monthly" selected>'+t.monthly+'</option><option value="yearly">'+t.yearly+'</option></select></label>';
 html+='<label>'+t.date+'<input name="nextDate" type="date" required value="'+new Date().toISOString().slice(0,10)+'"></label><label>'+t.category+'<select name="category"><option value="digital">'+t.digital+'</option><option value="home">'+t.home+'</option><option value="education">'+t.education+'</option><option value="other">'+t.other+'</option></select></label><button class="btn btn-primary subs-submit" type="submit"><i class="fas fa-plus"></i> '+t.save+'</button></form></section>';
 html+='<section class="subs-list-section"><div class="subs-section-head"><div class="clbl"><i class="fas fa-repeat"></i> '+t.active+'</div><span>'+soon+' · '+t.due+'</span></div>';
 if(!list.length)html+='<div class="card subs-empty">'+t.empty+'</div>';
 else {html+='<div class="subs-list">'+list.map(s=>{const d=getDate(s),days=d?Math.round((d-today)/86400000):null;const cat=({digital:t.digital,home:t.home,education:t.education,other:t.other})[s.category]||t.other;return '<article class="card subs-item"><div class="subs-item-icon">'+(s.category==='digital'?'◈':s.category==='home'?'⌂':s.category==='education'?'✧':'↻')+'</div><div class="subs-item-main"><strong>'+esc(s.name)+'</strong><small>'+esc(cat)+' · '+(s.period==='weekly'?t.weekly:s.period==='yearly'?t.yearly:t.monthly)+'</small><span>'+t.next+': '+dateText(d)+(days!==null&&days>=0&&days<=7?' · <b>'+(days===0?t.today:days+' '+t.days)+'</b>':'')+'</span></div><div class="subs-item-price"><strong>'+money(s.amount)+'</strong><small>'+money(monthCost(s))+' / '+t.month+'</small><button type="button" class="subs-delete" data-sub-delete="'+esc(s.id)+'"><i class="fas fa-trash"></i> '+t.del+'</button><button type="button" class="subs-paid" data-sub-paid="'+esc(s.id)+'">'+t.paid+'</button></div></article>';}).join('')+'</div>';}
 html+='</section>';
 document.getElementById('content').innerHTML=html;
 document.getElementById('subscriptionService')?.addEventListener('change',e=>{const selected=e.target.value;const item=serviceOptions.find(x=>x[0]===selected);const nameInput=document.getElementById('subscriptionName');if(item&&selected!=='custom'&&nameInput){nameInput.value=item[1];nameInput.focus();}});
 document.getElementById('subscriptionForm')?.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.currentTarget);const name=String(fd.get('name')||'').trim(),amount=Number(fd.get('amount')),period=String(fd.get('period')),nextDate=String(fd.get('nextDate')||'');const check=getDate({nextDate});if(!name||!Number.isFinite(amount)||amount<=0||!check||!['weekly','monthly','yearly'].includes(period)){alert(t.invalid);return;}DATA.subscriptions.push({id:'sub_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7),name,service:String(fd.get('service')||'custom'),amount,period,nextDate,category:String(fd.get('category')||'other'),createdAt:Date.now(),history:[]});saveData();renderSubscriptionsTab();});
 document.querySelectorAll('[data-sub-delete]').forEach(btn=>btn.addEventListener('click',()=>{if(!confirm(t.confirm))return;DATA.subscriptions=DATA.subscriptions.filter(s=>s.id!==btn.dataset.subDelete);saveData();renderSubscriptionsTab();}));
 document.querySelectorAll('[data-sub-paid]').forEach(btn=>btn.addEventListener('click',()=>{const sub=DATA.subscriptions.find(s=>s.id===btn.dataset.subPaid);if(!sub)return;const d=getDate(sub);if(!d)return;if(sub.period==='weekly')d.setDate(d.getDate()+7);else if(sub.period==='yearly')d.setFullYear(d.getFullYear()+1);else d.setMonth(d.getMonth()+1);sub.nextDate=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');sub.lastPaidAt=Date.now();saveData();renderSubscriptionsTab();}));
}

// ── NAVIGATION ─────────────────────────
const TABS=[
  {id:'dashboard',    icon:'fa-chart-pie'},
  {id:'universe',     icon:'fa-star'},
  {id:'transactions', icon:'fa-list-ul'},
  {id:'cards',        icon:'fa-credit-card'},
  {id:'deposits',     icon:'fa-piggy-bank'},
  {id:'subscriptions',icon:'fa-repeat'},
  {id:'budgets',icon:'fa-wallet'},
  {id:'stats',        icon:'fa-chart-bar'},
  {id:'financialDNA',  icon:'fa-fingerprint'},
  {id:'mywayScore', icon:'fa-gauge-high'},
  {id:'personalRoadmap',icon:'fa-route'},
  {id:'lifePlanner',icon:'fa-compass'},
  {id:'futureSimulator',icon:'fa-chart-line'},
  {id:'goals',        icon:'fa-bullseye'},
  {id:'gamification', icon:'fa-gamepad'},
  {id:'ai',           icon:'fa-robot'},
  {id:'tips',         icon:'fa-lightbulb'},
  {id:'import',       icon:'fa-file-pdf'},
  {id:'credits',      icon:'fa-hand-holding-usd'},
  {id:'habits',       icon:'fa-calendar-check'},
  {id:'tasks',        icon:'fa-list-check'},
  {id:'games',        icon:'fa-puzzle-piece'},
  {id:'learning',     icon:'fa-book-open'},
  {id:'shop',         icon:'fa-store'},
];
let TAB='dashboard';

function renderAll() {
  initTabNavigation();
  renderNav();
  renderSBUser();
  renderHeader();
  renderFooter();
  renderActiveTab(TAB);
  initMobileToggle();
}

function renderNav() {
  const nav=document.getElementById('nav');
  const mobileNav=document.getElementById('mobileNav');
  const buttons=TABS.map(({id,icon})=>`
    <button class="nav-btn ${id===TAB?'active':''}" data-tab="${id}">
      <i class="fas ${icon}"></i> ${tn('nav',id)}
    </button>`).join('');
  nav.innerHTML=buttons;

  if(mobileNav){
    const primary=['dashboard','transactions','goals','stats'];
    const moreLabel=LANG==='kz'?'Тағы':LANG==='en'?'More':'Ещё';
    mobileNav.innerHTML=primary.map(id=>{
      const item=TABS.find(x=>x.id===id);
      if(!item) return '';
      return `<button class="mobile-nav-btn ${id===TAB?'active':''}" data-tab="${id}" aria-label="${tn('nav',id)}">
        <i class="fas ${item.icon}"></i><span>${tn('nav',id)}</span>
      </button>`;
    }).join('')+`<button class="mobile-nav-btn" data-tab="__more" aria-label="${moreLabel}">
      <i class="fas fa-ellipsis"></i><span>${moreLabel}</span>
    </button>`;
  }

}

// Use one capture-phase delegated handler so tab clicks keep working after
// navigation markup is rebuilt (including the mobile navigation).
let _tabNavigationInitialized = false;
function initTabNavigation() {
  if (_tabNavigationInitialized) return;
  _tabNavigationInitialized = true;
  document.addEventListener('click', function(event) {
    const moduleButton = event.target && event.target.closest ? event.target.closest('[data-mobile-module-tab]') : null;
    if (moduleButton) {
      const moduleId = moduleButton.getAttribute('data-mobile-module-tab');
      if (TABS.some(item => item.id === moduleId)) {
        TAB = moduleId;
        closeMobileModules();
        renderNav();
        renderHeader();
        renderActiveTab(TAB);
      }
      return;
    }
    if (event.target && event.target.closest && event.target.closest('[data-mobile-modules-close]')) {
      closeMobileModules();
      return;
    }
    const button = event.target && event.target.closest
      ? event.target.closest('[data-tab]')
      : null;
    if (!button) return;
    const nav = document.getElementById('nav');
    const mobileNav = document.getElementById('mobileNav');
    if (!(nav && nav.contains(button)) && !(mobileNav && mobileNav.contains(button))) return;
    const id = button.dataset.tab;
    if (!id) return;
    event.preventDefault();
    event.stopPropagation();
    if (id === '__more') {
      openMobileModules();
      return;
    }
    if (!TABS.some(item => item.id === id)) return;
    TAB = id;
    renderNav();
    renderHeader();
    renderActiveTab(TAB);
    document.getElementById('sidebar')?.classList.remove('open');
  }, true);
}


function getMobileModuleGroups() {
  const groups = [
    { id:'overview', labels:{ru:'Обзор',kz:'Шолу',en:'Overview'}, tabs:['dashboard','universe'] },
    { id:'money', labels:{ru:'Деньги',kz:'Қаржы',en:'Money'}, tabs:['transactions','cards','deposits','subscriptions','budgets','credits','import'] },
    { id:'analysis', labels:{ru:'Аналитика',kz:'Талдау',en:'Analytics'}, tabs:['stats','financialDNA','mywayScore'] },
    { id:'planning', labels:{ru:'Планы и цели',kz:'Жоспарлар мен мақсаттар',en:'Plans & goals'}, tabs:['personalRoadmap','lifePlanner','futureSimulator','goals','habits','tasks'] },
    { id:'growth', labels:{ru:'Обучение и развитие',kz:'Оқу және даму',en:'Learning & growth'}, tabs:['learning','tips','gamification','games','shop'] },
    { id:'assistant', labels:{ru:'Помощник',kz:'Көмекші',en:'Assistant'}, tabs:['ai'] }
  ];
  return groups.map(group => ({...group, items:group.tabs.map(id=>TABS.find(item=>item.id===id)).filter(Boolean)}));
}
function renderMobileModuleGroups(query='') {
  const panel=document.getElementById('mobileModulesPanel');
  if(!panel)return;
  const q=String(query).trim().toLocaleLowerCase();
  const groups=getMobileModuleGroups();
  const current=TABS.find(item=>item.id===TAB);
  const currentLabel=current?tn('nav',current.id):'';
  const currentText=LANG==='kz'?'Қазір ашық':LANG==='en'?'Currently open':'Сейчас открыт';
  const noResults=LANG==='kz'?'Бөлім табылмады':LANG==='en'?'No sections found':'Ничего не найдено';
  const html=groups.map(group=>{
    const items=group.items.filter(item=>!q||tn('nav',item.id).toLocaleLowerCase().includes(q)||group.labels[LANG].toLocaleLowerCase().includes(q));
    if(!items.length)return '';
    const isCurrent=items.some(item=>item.id===TAB);
    return '<section class="mobile-module-group"><h3>'+group.labels[LANG]+'</h3><div class="mobile-module-group-items">'+items.map(item=>{
      const active=item.id===TAB;
      return '<button type="button" class="mobile-module-item '+(active?'active':'')+'" data-mobile-module-tab="'+item.id+'" '+(active?'aria-current="page"':'')+'><i class="fas '+item.icon+'"></i><span>'+esc(tn('nav',item.id))+'</span>'+(active?'<small>'+currentText+'</small>':'')+'<i class="fas fa-chevron-right mobile-module-arrow"></i></button>';
    }).join('')+'</div></section>';
  }).join('');
  const list=panel.querySelector('.mobile-modules-list');
  if(list)list.innerHTML=html||'<div class="mobile-modules-empty">'+noResults+'</div>';
  const currentNode=panel.querySelector('.mobile-modules-current');
  if(currentNode)currentNode.textContent=currentLabel;
}
function openMobileModules() {
  let panel = document.getElementById('mobileModulesPanel');
  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'mobileModulesPanel';
    panel.className = 'mobile-modules-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    document.body.appendChild(panel);
  }
  const title = LANG === 'kz' ? 'Барлық бөлімдер' : LANG === 'en' ? 'All sections' : 'Все разделы';
  const close = LANG === 'kz' ? 'Жабу' : LANG === 'en' ? 'Close' : 'Закрыть';
  const search = LANG === 'kz' ? 'Бөлімді іздеу' : LANG === 'en' ? 'Search sections' : 'Поиск раздела';
  const now = LANG === 'kz' ? 'Қазір ашық' : LANG === 'en' ? 'Currently open' : 'Сейчас открыт';
  panel.innerHTML = '<div class="mobile-modules-head"><div><strong>' + title + '</strong><div class="mobile-modules-current-label">'+now+': <b class="mobile-modules-current"></b></div></div><button type="button" class="mobile-modules-close" data-mobile-modules-close aria-label="' + close + '">×</button></div><label class="mobile-modules-search"><i class="fas fa-search"></i><input type="search" id="mobileModulesSearch" placeholder="'+search+'" autocomplete="off"></label><div class="mobile-modules-list"></div>';
  renderMobileModuleGroups('');
  panel.querySelector('#mobileModulesSearch')?.addEventListener('input',event=>renderMobileModuleGroups(event.target.value));
  panel.classList.add('open');
  document.body.classList.add('mobile-modules-open');
}
function closeMobileModules() {
  const panel = document.getElementById('mobileModulesPanel');
  if (panel) panel.classList.remove('open');
  document.body.classList.remove('mobile-modules-open');
}

function renderSBUser() {
  const el=document.getElementById('sbUser'); if(!el) return;
  const photo=DATA.profilePhoto||'';
  const decor=DATA.activeBadge||'';
  el.innerHTML=`
    <div class="su-av-wrap"><div class="su-av">${photo?`<img src="${photo}" alt="Аватар"/>`:esc(CUR_USER.avatar||'✦')}</div>${decor?`<span class="su-av-decor">${esc(decor)}</span>`:''}</div>
    <div class="su-info">
      <div class="su-name">${esc(CUR_USER.name)}</div>
      <div class="su-rank">🏅 ${DATA.rank} · Lv.${DATA.level}</div>
    </div>
    <i class="fas fa-chevron-right" style="font-size:10px;color:var(--tx3);"></i>`;
  el.onclick=showProfile;
}


function getFinancialNotifications(){
  const lang=LANG||'ru';
  const today=new Date();today.setHours(0,0,0,0);
  const week=new Date(today);week.setDate(week.getDate()+7);
  const alerts=[];
  const tx=Array.isArray(DATA.transactions)?DATA.transactions:[];
  const budgets=Array.isArray(DATA.budgets)?DATA.budgets:[];
  const subs=Array.isArray(DATA.subscriptions)?DATA.subscriptions:[];
  const monthKey=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0');
  const monthStart=new Date(today.getFullYear(),today.getMonth(),1).getTime();
  const nextMonth=new Date(today.getFullYear(),today.getMonth()+1,1).getTime();
  const spent={};
  tx.forEach(item=>{
    const date=Number(item.date)||new Date(item.date).getTime();
    if(item.type==='expense'&&date>=monthStart&&date<nextMonth){
      const category=String(item.category||'Другое');
      spent[category]=(spent[category]||0)+(Number(item.amount)||0);
    }
  });
  budgets.filter(b=>b&&b.month===monthKey&&Number(b.limit)>0).forEach(b=>{
    const amount=spent[b.category]||0,pct=Math.round(amount/Number(b.limit)*100);
    if(pct<80)return;
    const over=pct>=100;
    alerts.push({
      id:'budget:'+monthKey+':'+String(b.category),
      tab:'budgets',kind:over?'warning':'insight',
      title:lang==='en'?(over?'Budget limit exceeded':'Budget nearly used'):lang==='kz'?(over?'Бюджет лимиті асып кетті':'Бюджет лимитіне жақын'):(over?'Превышен лимит бюджета':'Бюджет почти исчерпан'),
      text:lang==='en'?b.category+': '+fmtAmt(amount)+' of '+fmtAmt(b.limit)+' ('+pct+'%).':lang==='kz'?b.category+': '+fmtAmt(amount)+' / '+fmtAmt(b.limit)+' ('+pct+'%).':b.category+': '+fmtAmt(amount)+' из '+fmtAmt(b.limit)+' ('+pct+'%).',
      date:today.getTime()
    });
  });
  subs.forEach(sub=>{
    if(!sub||!sub.nextDate)return;
    const due=new Date(String(sub.nextDate)+'T00:00:00');
    if(!Number.isFinite(due.getTime()))return;
    const dueDay=new Date(due);dueDay.setHours(0,0,0,0);
    if(dueDay>week)return;
    const overdue=dueDay<today;
    const dayCount=Math.round((dueDay-today)/86400000);
    const dateLabel=dueDay.toLocaleDateString(lang==='en'?'en-US':lang==='kz'?'kk-KZ':'ru-RU',{day:'numeric',month:'short'});
    alerts.push({
      id:'subscription:'+String(sub.id)+':'+String(sub.nextDate),
      tab:'subscriptions',kind:overdue?'warning':'insight',
      title:lang==='en'?(overdue?'Subscription payment overdue':'Upcoming subscription payment'):lang==='kz'?(overdue?'Жазылым төлемі кешікті':'Жазылым төлемі жақында'):(overdue?'Просрочен платёж подписки':'Скоро платёж по подписке'),
      text:lang==='en'?String(sub.name||'Subscription')+' · '+fmtAmt(Number(sub.amount)||0)+' · '+(overdue?'Due '+dateLabel:'Due '+dateLabel):lang==='kz'?String(sub.name||'Жазылым')+' · '+fmtAmt(Number(sub.amount)||0)+' · '+dateLabel:String(sub.name||'Подписка')+' · '+fmtAmt(Number(sub.amount)||0)+' · '+dateLabel,
      date:dueDay.getTime()
    });
  });
  const txTimestamp=item=>{const value=Number(item.date);return Number.isFinite(value)&&value>0?value:new Date(item.date).getTime();};
  const currentEnd=new Date(today);currentEnd.setDate(currentEnd.getDate()+1);
  const currentSpent=tx.filter(x=>x.type==='expense'&&txTimestamp(x)>=monthStart&&txTimestamp(x)<currentEnd.getTime()).reduce((sum,x)=>sum+(Number(x.amount)||0),0);
  const previousStart=new Date(today.getFullYear(),today.getMonth()-1,1);
  const previousEnd=new Date(previousStart.getFullYear(),previousStart.getMonth(),Math.min(today.getDate(),new Date(previousStart.getFullYear(),previousStart.getMonth()+1,0).getDate())+1);
  const previousSpent=tx.filter(x=>x.type==='expense'&&txTimestamp(x)>=previousStart.getTime()&&txTimestamp(x)<previousEnd.getTime()).reduce((sum,x)=>sum+(Number(x.amount)||0),0);
  const growth=previousSpent>0?Math.round((currentSpent/previousSpent-1)*100):0;
  if(previousSpent>=5000&&currentSpent-previousSpent>=5000&&growth>=30){
    alerts.push({
      id:'spending-growth:'+monthKey,tab:'stats',kind:'warning',
      title:lang==='en'?'Spending is rising faster':lang==='kz'?'Шығындар әдеттегіден жылдам өсуде':'Расходы заметно выросли',
      text:lang==='en'?'You spent '+fmtAmt(currentSpent)+' so far this month, '+growth+'% more than during the same period last month.':lang==='kz'?'Осы айда әзірге '+fmtAmt(currentSpent)+' жұмсалды — өткен айдың осы кезеңінен '+growth+'% көп.':'В этом месяце уже потрачено '+fmtAmt(currentSpent)+' — на '+growth+'% больше, чем за такой же период прошлого месяца.',
      date:today.getTime()
    });
  }
  const income=tx.filter(x=>x.type==='income'&&txTimestamp(x)>=monthStart&&txTimestamp(x)<nextMonth).reduce((sum,x)=>sum+(Number(x.amount)||0),0);
  const expense=tx.filter(x=>x.type==='expense'&&txTimestamp(x)>=monthStart&&txTimestamp(x)<nextMonth).reduce((sum,x)=>sum+(Number(x.amount)||0),0);
  if(income>0&&expense>income){
    alerts.push({
      id:'cashflow:'+monthKey,tab:'stats',kind:'warning',
      title:lang==='en'?'Expenses exceed income this month':lang==='kz'?'Шығын кірістен асып кетті':'Расходы выше доходов за месяц',
      text:lang==='en'?'Recorded expenses are '+fmtAmt(expense-income)+' higher than income.':lang==='kz'?'Шығын кірістен '+fmtAmt(expense-income)+' артық.':'Расходы превышают доходы на '+fmtAmt(expense-income)+'.',
      date:today.getTime()
    });
  }
  return alerts.sort((a,b)=>(a.kind==='warning'?-1:1)-(b.kind==='warning'?-1:1)||a.date-b.date).slice(0,12);
}

function renderNotificationPanel(){
  const panel=document.getElementById('notificationPanel');
  if(!panel)return;
  const alerts=getFinancialNotifications();
  const seen=DATA.notificationSeen&&typeof DATA.notificationSeen==='object'?DATA.notificationSeen:{};
  const lang=LANG||'ru';
  const title=lang==='en'?'Notifications':lang==='kz'?'Хабарландырулар':'Уведомления';
  const clear=lang==='en'?'Mark all read':lang==='kz'?'Барлығын оқылды деп белгіле':'Отметить всё прочитанным';
  const empty=lang==='en'?'No financial alerts right now.':lang==='kz'?'Әзірге қаржылық ескерту жоқ.':'Пока финансовых предупреждений нет.';
  const clearLabel=lang==='en'?'Clear':lang==='kz'?'Тазарту':'Прочитано';
  panel.innerHTML='<div class="notification-panel-head"><strong>'+title+'</strong><button type="button" id="notificationMarkAll">'+clear+'</button></div>'+
    (alerts.length?'<div class="notification-items">'+alerts.map(item=>{
      const isRead=!!seen[item.id];
      return '<button type="button" class="notification-item '+(isRead?'is-read':'')+'" data-notification-id="'+esc(item.id)+'" data-notification-tab="'+esc(item.tab)+'">'+
        '<span class="notification-icon '+item.kind+'"><i class="fas fa-'+(item.kind==='warning'?'triangle-exclamation':'circle-info')+'"></i></span>'+
        '<span class="notification-copy"><strong>'+esc(item.title)+'</strong><span>'+esc(item.text)+'</span></span>'+
        '<span class="notification-dot"></span></button>';
    }).join('')+'</div>':'<div class="notification-empty"><i class="fas fa-check-circle"></i><span>'+empty+'</span></div>')+
    '<div class="notification-panel-foot">'+clearLabel+' · '+alerts.filter(item=>seen[item.id]).length+'/'+alerts.length+'</div>';
  const mark=document.getElementById('notificationMarkAll');
  if(mark)mark.addEventListener('click',()=>{
    DATA.notificationSeen=DATA.notificationSeen&&typeof DATA.notificationSeen==='object'?DATA.notificationSeen:{};
    alerts.forEach(item=>DATA.notificationSeen[item.id]=true);
    saveData();renderHeader();
    document.getElementById('notificationPanel')?.classList.add('open');
  });
  panel.querySelectorAll('[data-notification-id]').forEach(button=>button.addEventListener('click',()=>{
    const id=button.dataset.notificationId,tab=button.dataset.notificationTab;
    DATA.notificationSeen=DATA.notificationSeen&&typeof DATA.notificationSeen==='object'?DATA.notificationSeen:{};
    DATA.notificationSeen[id]=true;saveData();
    const nav=document.querySelector('[data-tab="'+tab+'"]');
    if(nav)nav.click();
    else {renderHeader();panel.classList.remove('open');}
  }));
}

function renderHeader() {
  const tabDef=TABS.find(x=>x.id===TAB)||TABS[0];
  const inc=DATA.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const exp=DATA.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const curOpts=Object.entries(CUR).map(([k,v])=>`<option value="${k}" ${k===CUR_KEY?'selected':''}>${v.flag} ${k}</option>`).join('');
  const langOpts=['ru','kz','en'].map(l=>`<option value="${l}" ${l===LANG?'selected':''}>${l==='ru'?'🇷🇺 RU':l==='kz'?'🇰🇿 KZ':'🇬🇧 EN'}</option>`).join('');

  document.getElementById('header').innerHTML=`
    <div class="topbar-l">
      <button class="menu-toggle" id="menuToggle"><i class="fas fa-bars"></i></button>
      <div>
        <div class="topbar-title"><i class="fas ${tabDef.icon}" style="color:var(--acc2);margin-right:7px;font-size:13px;"></i>${tn('nav',tabDef.id)}</div>
        <div class="topbar-sub">My Way · ${new Date().toLocaleDateString(LANG==='en'?'en-US':LANG==='kz'?'kk-KZ':'ru-RU',{weekday:'long',day:'numeric',month:'long'})}</div>
      </div>
    </div>
    <div class="topbar-r">
      <select class="sel" id="langSel" title="Language">${langOpts}</select>
      <select class="sel" id="curSel">${curOpts}</select>
      <span class="badge b-green"><i class="fas fa-list-check"></i> ${DATA.transactions.length} ${t('numOps')}</span>
      <span class="badge b-gold topbar-level"><i class="fas fa-star"></i> Lv.${DATA.level}</span>
      <button class="profile-shortcut" id="topProfileBtn" title="Profile">
        ${DATA.profilePhoto?'<img src="'+DATA.profilePhoto+'" alt="">':'<span class="profile-shortcut-initial">'+esc((CUR_USER?.name||'U').trim().charAt(0).toUpperCase())+'</span>'}
        <span class="profile-shortcut-name">${esc(CUR_USER?.name||'Profile')}</span>
        <i class="fas fa-chevron-down"></i>
      </button>
      <div class="notification-wrap">
        <button class="notification-btn" id="notificationBtn" title="Notifications" aria-label="Notifications">
          <i class="fas fa-bell"></i><span class="notification-count" id="notificationCount"></span>
        </button>
        <div class="notification-panel" id="notificationPanel"></div>
      </div>
      <button class="theme-btn" id="themeBtn" title="Theme"><i class="fas fa-${DARK?'sun':'moon'}"></i></button>
    </div>`;

  document.getElementById('topProfileBtn').addEventListener('click',showProfile);
  const headerAlerts=getFinancialNotifications();
  const seenAlerts=DATA.notificationSeen&&typeof DATA.notificationSeen==='object'?DATA.notificationSeen:{};
  const unreadAlerts=headerAlerts.filter(item=>!seenAlerts[item.id]).length;
  const countEl=document.getElementById('notificationCount');
  if(countEl){countEl.textContent=unreadAlerts>9?'9+':String(unreadAlerts);countEl.classList.toggle('has-count',unreadAlerts>0);}
  renderNotificationPanel();
  document.getElementById('notificationBtn').addEventListener('click',()=>{
    const panel=document.getElementById('notificationPanel');
    panel?.classList.toggle('open');
  });
  document.getElementById('themeBtn').addEventListener('click',()=>{
    DARK=!DARK;
    document.documentElement.setAttribute('data-theme',DARK?'dark':'light');
    document.getElementById('themeBtn').innerHTML=`<i class="fas fa-${DARK?'sun':'moon'}"></i>`;
  });
  document.getElementById('curSel').addEventListener('change',function(){
    CUR_KEY=this.value; localStorage.setItem('mw_cur_'+CUR_USER.email,CUR_KEY);
    renderActiveTab(TAB); renderHeader();
  });
  document.getElementById('langSel').addEventListener('change',function(){
    LANG=this.value; DATA.lang=LANG; saveData();
    localStorage.setItem('mw_lang',LANG);
    document.querySelectorAll('.lang-pill').forEach(p=>p.classList.toggle('active',p.dataset.l===LANG));
    updateAuthLang();
    renderAll(); renderActiveTab(TAB);
  });
  const mt=document.getElementById('menuToggle');
  if(mt) mt.addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
}

let _mobileToggleInitialized = false;
function initMobileToggle() {
  if (_mobileToggleInitialized) return;
  _mobileToggleInitialized = true;
  document.addEventListener('click',e=>{
    const sb=document.getElementById('sidebar');
    if(sb&&sb.classList.contains('open')&&!sb.contains(e.target)&&!e.target.closest('#menuToggle'))
      sb.classList.remove('open');
  });
}

function renderActiveTab(tab) {
  const content=document.getElementById('content');
  const fns={dashboard:renderDashboard,universe:renderUniverseTab,transactions:renderTxTab,cards:renderCardsTab,
    deposits:renderDepositsTab,stats:renderStatsTab,goals:renderGoalsTab,subscriptions:renderSubscriptionsTab,budgets:renderBudgetsTab,
    gamification:renderGamTab,ai:renderAITab,tips:renderTipsTab,import:renderImportTab,
    credits:renderCreditsTab,
    financialDNA:()=>window.MYWAY_FINANCIAL_DNA?.render(DATA,fmtAmt,LANG),
    mywayScore:()=>window.MYWAY_SCORE?.render(DATA,fmtAmt,LANG),
    personalRoadmap:()=>window.MYWAY_ROADMAP?.render(DATA,fmtAmt,LANG),
    lifePlanner:()=>window.MYWAY_LIFE_PLANNER?.render(DATA,fmtAmt,LANG,saveData),
    futureSimulator:()=>window.MYWAY_FUTURE_SIMULATOR?.render(LANG),
    habits:()=>window.MYWAY_GUEST_TABS?.habits?.(),
    tasks:()=>window.MYWAY_GUEST_TABS?.tasks?.(),
    games:()=>window.MYWAY_GUEST_TABS?.games?.(),
    learning:()=>window.MYWAY_GUEST_TABS?.learning?.(),
    shop:()=>window.MYWAY_REWARDS?.renderShop?.()};
  try {
    const moduleTabs=['habits','tasks','games','learning'];
    if(moduleTabs.includes(tab) && typeof window.MYWAY_GUEST_TABS?.[tab] !== 'function')
      throw new Error('Не загрузился модуль вкладок habits-tasks.js');
    if(tab==='shop' && typeof window.MYWAY_REWARDS?.renderShop !== 'function')
      throw new Error('Не загрузился модуль магазина rewards-shop.js');
    if(!fns[tab]) return renderDashboard();
    fns[tab]();
  } catch(error) {
    console.error('[MY WAY] Tab render failed:',tab,error);
    if(content) content.innerHTML='<section class="card" style="padding:22px;border:1px solid rgba(255,100,100,.35)"><h2 style="margin:0 0 8px">Не удалось открыть раздел</h2><p style="margin:0 0 8px">Раздел: '+String(tab).replace(/[&<>"]/g,'')+'</p><p style="margin:0;color:var(--tx2)">Ошибка: '+String(error?.message||error).replace(/[&<>"]/g,'')+'</p><p style="margin:12px 0 0;color:var(--tx3);font-size:12px">Сообщение поможет определить точную причину сбоя.</p></section>';
  }
}

function renderFooter() {
  const cloudReady = Boolean(window.MYWAY_CLOUD?.isConfigured && CUR_USER?.id);
  const modeLabel = CUR_USER?.isGuest ? t('demoData') : cloudReady ? (_cloudSyncStatus==='pending'?t('cloudPending'):_cloudSyncStatus==='error'?t('cloudError'):t('cloudSaved')) : t('localMode');
  document.getElementById('footer').innerHTML=`
    <div style="display:flex;align-items:center;gap:7px;">
      <span class="dot-live" style="background:${cloudReady?'var(--green)':'var(--gold)'}"></span>
      <span>${modeLabel} · ${esc(CUR_USER.name)}</span>
    </div>
    <div>MY WAY · ${new Date().toLocaleTimeString(LANG==='en'?'en-US':LANG==='kz'?'kk-KZ':'ru-RU',{hour:'2-digit',minute:'2-digit'})}</div>`;
}

// ── PROFILE MODAL ──────────────────────
function showProfile() {
  const inc=DATA.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const exp=DATA.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const m=document.createElement('div');m.className='modal-ov';m.id='profileModal';
  const accs=getAccounts(),u=accs[CUR_USER.email];
  const joinDays=Math.floor((Date.now()-(u?.joinedAt||Date.now()))/864e5);
  const photo=DATA.profilePhoto||'',decor=DATA.activeBadge||'';
  const avatarMarkup=photo?'<img src="'+photo+'" alt="Аватар пользователя"/>':'<span>'+esc(CUR_USER.avatar||'✦')+'</span>';
  m.innerHTML=`<div class="modal-box">
    <div class="modal-hdr"><h3><i class="fas fa-user"></i> ${t('profile')}</h3><button class="modal-close" onclick="document.getElementById('profileModal').remove()">✕</button></div>
    <div style="text-align:center;margin-bottom:16px;">
      <div class="prof-avatar-wrap"><div class="prof-av">${avatarMarkup}</div>${decor?'<span class="prof-av-decor">'+esc(decor)+'</span>':''}</div>
      <div style="font-size:17px;font-weight:700;">${esc(CUR_USER.name)}</div>
      <div style="font-size:12px;color:var(--tx3);">${esc(CUR_USER.email)}</div>
      <div style="font-size:11px;color:var(--tx3);margin-top:3px;">${CUR_USER.isGuest?t('demoData'):('Day '+joinDays)}</div>
      <div class="profile-avatar-actions">
        <label class="btn btn-primary btn-sm" for="profileAvatarFile"><i class="fas fa-camera"></i> Загрузить фото</label>
        <input id="profileAvatarFile" type="file" accept="image/*" hidden>
        <button class="btn btn-ghost btn-sm" id="profileAvatarRemove" type="button" ${photo?'':'disabled'}>Убрать фото</button>
      </div>
      <div class="profile-decor-note">Значки из магазина отображаются поверх фотографии как декор.</div>
    </div>
    <div style="margin:0 0 12px;display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn btn-outline btn-sm" id="downloadDataBackup"><i class="fas fa-download"></i> ${t('exportBackup')}</button>
      <label class="btn btn-outline btn-sm" for="restoreDataBackupFile" style="cursor:pointer;"><i class="fas fa-upload"></i> Восстановить копию</label>
      <input id="restoreDataBackupFile" type="file" accept="application/json,.json" hidden>
    </div>
    <div class="prof-stats">
      <div class="pstat"><span class="pstat-v">${DATA.transactions.length}</span><div class="pstat-l">${t('allOps')}</div></div>
      <div class="pstat"><span class="pstat-v">${DATA.cards.length}</span><div class="pstat-l">${t('myCards')}</div></div>
      <div class="pstat"><span class="pstat-v">${DATA.level}</span><div class="pstat-l">${t('level')}</div></div>
      <div class="pstat"><span class="pstat-v">${DATA.goals.length}</span><div class="pstat-l">${t('myGoals')}</div></div>
    </div>
    <div style="margin-top:14px;padding:12px;background:var(--bg3);border-radius:var(--r);font-size:12px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:5px;"><span style="color:var(--tx3);">${t('balance')}</span><strong style="color:${inc-exp>=0?'var(--green)':'var(--red)'};">${fmtAmt(inc-exp)}</strong></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:5px;"><span style="color:var(--tx3);">Ранг</span><strong style="color:var(--gold);">🏅 ${esc(DATA.rank)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--tx3);">XP</span><strong style="color:var(--acc2);">${DATA.xp} XP</strong></div>
    </div>
    <button class="btn btn-danger wf" style="margin-top:12px;" onclick="document.getElementById('profileModal').remove();doLogout()"><i class="fas fa-sign-out-alt"></i> ${t('logout')}</button>
  </div>`;
  document.body.appendChild(m);
  document.getElementById('profileAvatarFile')?.addEventListener('change',()=>{
    const file=document.getElementById('profileAvatarFile').files?.[0];if(!file)return;
    if(!file.type.startsWith('image/')){notify('Выбери файл изображения.','error');return;}
    if(file.size>8*1024*1024){notify('Фото должно быть меньше 8 МБ.','error');return;}
    const reader=new FileReader();
    reader.onload=()=>{
      const image=new Image();
      image.onload=()=>{
        const canvas=document.createElement('canvas'),size=256;canvas.width=size;canvas.height=size;
        const ctx=canvas.getContext('2d'),side=Math.min(image.width,image.height);
        ctx.drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,size,size);
        DATA.profilePhoto=canvas.toDataURL('image/jpeg',0.82);saveData();renderSBUser();m.remove();showProfile();
      };
      image.onerror=()=>notify('Не удалось открыть это изображение.','error');image.src=reader.result;
    };reader.readAsDataURL(file);
  });
  document.getElementById('profileAvatarRemove')?.addEventListener('click',()=>{DATA.profilePhoto='';saveData();renderSBUser();m.remove();showProfile();});
  document.getElementById('downloadDataBackup')?.addEventListener('click',downloadDataBackup);
  document.getElementById('restoreDataBackupFile')?.addEventListener('change', async event => {
    const file = event.target.files?.[0];
    event.target.value = '';
    await restoreDataBackup(file);
  });
  m.addEventListener('click',e=>{if(e.target===m)m.remove();});
}

function activatePremium() {
  // Open subscription paywall
  showPaywall();
}

function showPaywall(source) {
  document.querySelectorAll('.paywall-modal').forEach(function(m){ m.remove(); });
  var days = trialDaysLeft();
  var isActive = isTrialActive();
  var modal = document.createElement('div');
  modal.className = 'modal-ov paywall-modal';

  // Build HTML without nested template literals
  var trialBanner = isActive
    ? '<div style="text-align:center;padding:8px 0 14px;"><div style="font-size:44px;margin-bottom:4px;">🎁</div><div style="font-size:32px;font-weight:900;color:var(--green);">' + days + '</div><div style="font-size:12px;color:var(--tx3);">дней бесплатного доступа осталось</div></div>'
    : '<div style="text-align:center;padding:6px 0 12px;color:var(--tx2);font-size:13px;">Бесплатный период истёк. Выберите план:</div>';

  modal.innerHTML =
    '<div class="modal-box" style="max-width:460px;">' +
      '<div class="modal-hdr">' +
        '<h3 style="font-family:Space Grotesk,sans-serif;font-size:16px;">' +
          (isActive ? '🎁 Бесплатный период' : '⭐ My Way Premium') +
        '</h3>' +
        '<button class="modal-close" id="pw-close-btn">✕</button>' +
      '</div>' +
      trialBanner +

      // Plan cards
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">' +
        '<div id="plan-monthly" onclick="selectPlan(\'monthly\')" style="border:2px solid var(--brd2);border-radius:var(--r);padding:16px;cursor:pointer;transition:all .2s;text-align:center;">' +
          '<div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--tx3);margin-bottom:6px;">Месяц</div>' +
          '<div style="font-size:28px;font-weight:900;color:var(--tx);">3 500</div>' +
          '<div style="font-size:12px;color:var(--tx3);">₸ / месяц</div>' +
        '</div>' +
        '<div id="plan-yearly" onclick="selectPlan(\'yearly\')" style="border:2px solid var(--acc);border-radius:var(--r);padding:16px;cursor:pointer;transition:all .2s;text-align:center;background:rgba(124,58,237,.07);position:relative;">' +
          '<div style="position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:var(--acc);color:#fff;font-size:9px;font-weight:800;padding:2px 10px;border-radius:20px;white-space:nowrap;">ВЫГОДА 17%</div>' +
          '<div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--acc2);margin-bottom:6px;">Год</div>' +
          '<div style="font-size:28px;font-weight:900;color:var(--tx);">35 000</div>' +
          '<div style="font-size:12px;color:var(--tx3);">₸ / год</div>' +
        '</div>' +
      '</div>' +

      // Features
      '<div style="padding:12px;background:var(--bg3);border-radius:var(--r);margin-bottom:14px;font-size:12px;color:var(--tx2);">' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
          '<div>✅ Все транзакции</div><div>✅ ИИ-советник</div>' +
          '<div>✅ Карты и депозиты</div><div>✅ Импорт PDF</div>' +
          '<div>✅ Расширенная статистика</div><div>✅ Кредиты</div>' +
          '<div>✅ Советы мудрецов</div><div>✅ Игра и квесты</div>' +
        '</div>' +
      '</div>' +

      // Card form
      '<div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--tx3);margin-bottom:9px;">ОПЛАТА КАРТОЙ</div>' +
      '<div style="position:relative;margin-bottom:8px;">' +
        '<span style="position:absolute;left:10px;top:50%;transform:translateY(-50%);font-size:12px;color:var(--tx3);">💳</span>' +
        '<input type="text" id="payCardNum" placeholder="0000 0000 0000 0000" maxlength="19" style="width:100%;padding:10px 10px 10px 30px;background:var(--bg3);border:1px solid var(--brd2);border-radius:8px;font-family:Inter,sans-serif;font-size:13px;color:var(--tx);outline:none;box-sizing:border-box;"/>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
        '<input type="text" id="payExpiry" placeholder="MM / YY" maxlength="7" style="padding:10px;background:var(--bg3);border:1px solid var(--brd2);border-radius:8px;font-family:Inter,sans-serif;font-size:13px;color:var(--tx);outline:none;"/>' +
        '<input type="text" id="payCVV" placeholder="CVV" maxlength="3" style="padding:10px;background:var(--bg3);border:1px solid var(--brd2);border-radius:8px;font-family:Inter,sans-serif;font-size:13px;color:var(--tx);outline:none;"/>' +
      '</div>' +
      '<input type="text" id="payHolder" placeholder="IVAN IVANOV" style="width:100%;padding:10px;background:var(--bg3);border:1px solid var(--brd2);border-radius:8px;font-family:Inter,sans-serif;font-size:13px;color:var(--tx);outline:none;text-transform:uppercase;box-sizing:border-box;margin-bottom:12px;"/>' +
      '<button class="btn btn-primary wf" id="payBtn" style="justify-content:center;font-size:14px;padding:13px;">' +
        '<i class="fas fa-lock" style="font-size:11px;"></i> <span id="payBtnTxt">Оформить — 3 500 ₸/мес</span>' +
      '</button>' +
      (isActive ? '<div style="text-align:center;margin-top:7px;font-size:10px;color:var(--tx3);">У вас есть ' + days + ' дней бесплатно — можно оформить заранее</div>' : '') +
      '<div style="text-align:center;margin-top:6px;font-size:10px;color:var(--tx3);">🔒 Безопасно · Отмена в любое время</div>' +
    '</div>';

  document.body.appendChild(modal);
  modal.addEventListener('click', function(e){ if(e.target===modal) modal.remove(); });
  document.getElementById('pw-close-btn').addEventListener('click', function(){ modal.remove(); });

  // Default: yearly selected if trial expired
  window._pwPlan = isActive ? 'monthly' : 'yearly';
  selectPlan(window._pwPlan);

  // Card formatting
  var cn = document.getElementById('payCardNum');
  if(cn) cn.addEventListener('input', function(){ this.value=this.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19); });
  var ex = document.getElementById('payExpiry');
  if(ex) ex.addEventListener('input', function(){ var v=this.value.replace(/\D/g,''); if(v.length>=3)v=v.slice(0,2)+' / '+v.slice(2,4); this.value=v; });
  var h = document.getElementById('payHolder');
  if(h) h.addEventListener('input', function(){ this.value=this.value.toUpperCase(); });

  // Pay button
  var payBtn = document.getElementById('payBtn');
  if(payBtn) payBtn.addEventListener('click', function(){ handlePaywallPay(this); });
}

function selectPlan(plan) {
  window._pwPlan = plan;
  var monthly = document.getElementById('plan-monthly');
  var yearly  = document.getElementById('plan-yearly');
  if(!monthly || !yearly) return;

  if(plan === 'monthly') {
    monthly.style.border = '2px solid var(--acc)';
    monthly.style.background = 'rgba(124,58,237,.07)';
    yearly.style.border = '2px solid var(--brd2)';
    yearly.style.background = 'transparent';
    var txt = document.getElementById('payBtnTxt');
    if(txt) txt.textContent = 'Оформить — 3 500 ₸/мес';
  } else {
    yearly.style.border = '2px solid var(--acc)';
    yearly.style.background = 'rgba(124,58,237,.07)';
    monthly.style.border = '2px solid var(--brd2)';
    monthly.style.background = 'transparent';
    var txt = document.getElementById('payBtnTxt');
    if(txt) txt.textContent = 'Оформить — 35 000 ₸/год';
  }
}

async function handlePaywallPay(btn) {
  var plan = window._pwPlan || 'monthly';

  // Validate card
  var num    = (document.getElementById('payCardNum')?.value||'').replace(/\s/g,'');
  var expiry = (document.getElementById('payExpiry')?.value||'').replace(/\s/g,'');
  var cvv    = (document.getElementById('payCVV')?.value||'');
  var holder = (document.getElementById('payHolder')?.value||'').trim();

  if(num.length < 16){ alert('Введите 16 цифр номера карты'); return; }
  if(expiry.replace('/','').length < 4){ alert('Введите срок действия карты'); return; }
  if(cvv.length < 3){ alert('Введите CVV (3 цифры)'); return; }
  if(!holder){ alert('Введите имя держателя карты'); return; }

  DATA.savedCard = { last4: num.slice(-4), expiry: expiry, holder: holder, type: 'CARD' };

  // Animate button
  btn.disabled = true;
  btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" style="animation:spin .7s linear infinite;fill:none;stroke:#fff;stroke-width:2.5;"><circle cx="12" cy="12" r="10" stroke-opacity=".2"/><path d="M12 2a10 10 0 0 1 10 10"/></svg> Обработка...';

  // Настоящий (тестовый) платёж через свой бэкенд: create -> test-confirm.
  // Это НЕ реальный платёжный шлюз (для Kaspi/Stripe нужен мерчант-аккаунт),
  // но статус платежа реально создаётся и хранится в БД на сервере, а premium
  // выдаётся только после подтверждения — не как раньше, когда клиент сам
  // себе через 1.8 сек рисовал "успех" без единого запроса к серверу.
  try {
    const created = await apiFetch('/payment/create', {method:'POST', body: JSON.stringify({plan})});
    const confirmed = await apiFetch('/payment/test-confirm', {method:'POST', body: JSON.stringify({paymentId: created.paymentId})});
    DATA.premium = true;
    DATA.premiumSince = Date.now();
    DATA.premiumPlan = plan;
    DATA.premiumUntil = confirmed.premium_until;
    saveData();
    document.querySelectorAll('.paywall-modal').forEach(function(m){ m.remove(); });
    showPaymentTestSuccess(plan, confirmed.premium_until);
    renderHeader();
  } catch (e) {
    // Бэкенд не запущен/недоступен — не ломаем демо, откатываемся на прежний
    // экран "оплата скоро появится" + waitlist.
    setTimeout(function(){
      document.querySelectorAll('.paywall-modal').forEach(function(m){ m.remove(); });
      showPaymentComingSoon(plan);
    }, 600);
  }
}

function showPaymentTestSuccess(plan, premiumUntil) {
  var amount = plan === 'yearly' ? '35 000 ₸' : '3 500 ₸';
  var card = DATA.savedCard;
  var untilStr = new Date(premiumUntil).toLocaleDateString('ru-RU', {day:'numeric', month:'long', year:'numeric'});
  var modal = document.createElement('div');
  modal.className = 'modal-ov';
  modal.innerHTML =
    '<div class="modal-box" style="max-width:420px;padding:0;overflow:hidden;border-radius:18px;">' +
      '<div style="background:linear-gradient(135deg,#10b981,#06b6d4);padding:24px 22px 20px;text-align:center;position:relative;">' +
        '<button id="paytest-close" style="position:absolute;top:12px;right:12px;background:rgba(255,255,255,.18);border:none;width:28px;height:28px;border-radius:50%;color:#fff;cursor:pointer;font-size:13px;">✕</button>' +
        '<div style="font-size:44px;margin-bottom:8px;">✅</div>' +
        '<div style="font-family:Space Grotesk,sans-serif;font-size:18px;font-weight:800;color:#fff;margin-bottom:4px;">Тестовая оплата прошла</div>' +
        '<div style="font-size:11px;color:rgba(255,255,255,.85);background:rgba(0,0,0,.15);display:inline-block;padding:3px 10px;border-radius:20px;">🧪 TEST MODE — деньги не списаны</div>' +
      '</div>' +
      '<div style="padding:20px 22px 22px;">' +
        '<div style="background:var(--bg3);border:1px solid var(--brd2);border-radius:var(--r);padding:13px;margin-bottom:14px;">' +
          '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;">' +
            '<span style="color:var(--tx3);">Тариф</span><strong>' + (plan==='yearly'?'Годовой':'Месячный') + '</strong>' +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;">' +
            '<span style="color:var(--tx3);">Сумма</span><strong style="color:var(--acc2);">' + amount + '</strong>' +
          '</div>' +
          (card ? '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;"><span style="color:var(--tx3);">Карта</span><strong>•••• ' + card.last4 + '</strong></div>' : '') +
          '<div style="display:flex;justify-content:space-between;font-size:13px;">' +
            '<span style="color:var(--tx3);">Активен до</span><strong style="color:var(--green);">' + untilStr + '</strong>' +
          '</div>' +
        '</div>' +
        '<div style="background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.25);border-radius:var(--r);padding:13px;margin-bottom:14px;font-size:12px;color:var(--tx2);line-height:1.6;">' +
          'Статус подтверждён на сервере и сохранён в базе данных. Когда подключится реальный платёжный провайдер (Kaspi Pay/Stripe), поменяется только этот шаг — весь остальной флоу останется тем же.' +
        '</div>' +
        '<button class="btn btn-success wf" id="paytest-ok" style="justify-content:center;font-size:13px;padding:12px;">' +
          '<i class="fas fa-star"></i> Отлично, продолжить' +
        '</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);
  modal.addEventListener('click', function(e){ if(e.target===modal) modal.remove(); });
  document.getElementById('paytest-close').addEventListener('click', function(){ modal.remove(); });
  document.getElementById('paytest-ok').addEventListener('click', function(){ modal.remove(); });
}

function showPaymentComingSoon(plan) {
  var amount = plan === 'yearly' ? '35 000 ₸' : '3 500 ₸';
  var card = DATA.savedCard;
  var waitlist = JSON.parse(localStorage.getItem('mw_waitlist')||'[]');
  var alreadyIn = CUR_USER && waitlist.includes(CUR_USER.email);

  var modal = document.createElement('div');
  modal.className = 'modal-ov';
  modal.innerHTML =
    '<div class="modal-box" style="max-width:420px;padding:0;overflow:hidden;border-radius:18px;">' +
      '<div style="background:linear-gradient(135deg,#7c3aed,#06b6d4);padding:24px 22px 20px;text-align:center;position:relative;">' +
        '<button id="payclose2" style="position:absolute;top:12px;right:12px;background:rgba(255,255,255,.18);border:none;width:28px;height:28px;border-radius:50%;color:#fff;cursor:pointer;font-size:13px;">✕</button>' +
        '<div style="font-size:44px;margin-bottom:8px;animation:popIn .5s cubic-bezier(.34,1.56,.64,1);">🚀</div>' +
        '<div style="font-family:Space Grotesk,sans-serif;font-size:18px;font-weight:800;color:#fff;margin-bottom:4px;">Оплата скоро появится!</div>' +
        '<div style="font-size:12px;color:rgba(255,255,255,.75);">Подключаем Kaspi Pay и другие платёжные системы</div>' +
      '</div>' +
      '<div style="padding:20px 22px 22px;">' +
        '<div style="background:var(--bg3);border:1px solid var(--brd2);border-radius:var(--r);padding:13px;margin-bottom:14px;">' +
          '<div style="font-size:10px;color:var(--tx3);margin-bottom:8px;font-weight:700;text-transform:uppercase;">Ваш выбор</div>' +
          '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;">' +
            '<span style="color:var(--tx3);">Тариф</span>' +
            '<strong>' + (plan==='yearly'?'Годовой':'Месячный') + '</strong>' +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;">' +
            '<span style="color:var(--tx3);">Стоимость</span>' +
            '<strong style="color:var(--acc2);">' + amount + '</strong>' +
          '</div>' +
          (card ? '<div style="display:flex;justify-content:space-between;font-size:13px;">' +
            '<span style="color:var(--tx3);">Карта</span>' +
            '<strong>•••• ' + card.last4 + '</strong>' +
          '</div>' : '') +
        '</div>' +
        '<div style="background:rgba(124,58,237,.06);border:1px solid rgba(124,58,237,.2);border-radius:var(--r);padding:13px;margin-bottom:14px;font-size:12px;color:var(--tx2);line-height:1.65;">' +
          'Как только оплата подключится — вы получите уведомление на email и <strong>+1 месяц бесплатно</strong> как ранний пользователь. 🎁' +
        '</div>' +
        (alreadyIn
          ? '<div style="display:flex;align-items:center;gap:9px;padding:11px 13px;background:var(--gd);border:1px solid rgba(16,185,129,.25);border-radius:var(--r);margin-bottom:12px;"><span style="font-size:18px;">✅</span><div><div style="font-size:12px;font-weight:700;color:var(--green);">Вы уже в списке ожидания</div></div></div>'
          : '<div style="display:flex;gap:7px;margin-bottom:12px;">' +
              '<input id="wlEmail" type="email" value="' + (CUR_USER?CUR_USER.email:'') + '" style="flex:1;padding:9px 11px;background:var(--bg3);border:1px solid var(--brd2);border-radius:var(--rsm);font-family:Inter,sans-serif;font-size:12px;color:var(--tx);outline:none;"/>' +
              '<button id="wlBtn" class="btn btn-primary" style="white-space:nowrap;"><i class="fas fa-bell"></i> Уведомить</button>' +
            '</div>'
        ) +
        '<button class="btn btn-success wf" id="paysoon-close" style="justify-content:center;font-size:13px;padding:12px;">' +
          '<i class="fas fa-rocket"></i> Продолжить бесплатно!' +
        '</button>' +
        '<div style="text-align:center;margin-top:8px;font-size:10px;color:var(--tx3);">Реальное списание только после подключения платёжной системы</div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(modal);
  modal.addEventListener('click', function(e){ if(e.target===modal) modal.remove(); });
  document.getElementById('payclose2').addEventListener('click', function(){ modal.remove(); });
  document.getElementById('paysoon-close').addEventListener('click', function(){ modal.remove(); });

  var wlBtn = document.getElementById('wlBtn');
  var wlEmail = document.getElementById('wlEmail');
  if(wlBtn && wlEmail) {
    wlBtn.addEventListener('click', function(){
      var em = wlEmail.value.trim().toLowerCase();
      if(!em.includes('@')){ alert('Введите email'); return; }
      var list = JSON.parse(localStorage.getItem('mw_waitlist')||'[]');
      if(!list.includes(em)){ list.push(em); localStorage.setItem('mw_waitlist',JSON.stringify(list)); }
      wlBtn.parentElement.innerHTML = '<div style="display:flex;align-items:center;gap:9px;padding:11px 13px;background:var(--gd);border:1px solid rgba(16,185,129,.25);border-radius:var(--r);"><span style="font-size:18px;">✅</span><div><div style="font-size:12px;font-weight:700;color:var(--green);">Добавлены в список ожидания!</div></div></div>';
    });
  }
}

function cancelSubscription() {
  if(!confirm('Отменить подписку? Доступ сохранится до конца периода.')) return;
  DATA.premium=false; DATA.premiumSince=null; DATA.premiumPlan=null;
  saveData();
  apiFetch('/payment/cancel', {method:'POST'}).catch(function(){ /* нет бэкенда — локальной отмены достаточно для демо */ });
  document.querySelectorAll('.paywall-modal,.modal-ov').forEach(function(m){ m.remove(); });
  renderHeader();
  alert('Подписка отменена.');
}

// ── DASHBOARD ──────────────────────────
function renderDashboard() {
  const inc=DATA.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const exp=DATA.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const bal=inc-exp;
  const savePct=inc>0?Math.round((bal/inc)*100):null;
  const activeGoal=DATA.goals.find(g=>g.id===DATA.activeGoalId);
  const waypointPct=activeGoal?Math.min(100,Math.max(0,Math.round((activeGoal.saved/Math.max(1,activeGoal.target))*100))):0;
  const nextWaypoint=activeGoal?([25,50,75,100].find(mark=>waypointPct<mark)||100):25;
  const waypointCheckpoint=activeGoal
    ? (LANG==='kz'?('КЕЛЕСІ БЕЛЕС · '+nextWaypoint+'%'):LANG==='en'?('NEXT CHECKPOINT · '+nextWaypoint+'%'):('СЛЕДУЮЩАЯ ВЕХА · '+nextWaypoint+'%'))
    : (LANG==='kz'?'АЛҒАШҚЫ БЕЛЕС · 25%':LANG==='en'?'FIRST CHECKPOINT · 25%':'ПЕРВАЯ ВЕХА · 25%');
  const waypointTitle=activeGoal
    ? (LANG==='kz'?'Сенің басты бағытың':LANG==='en'?'Your north star':'Твоя северная звезда')
    : (LANG==='kz'?'Бағытыңды таңда':LANG==='en'?'Choose your direction':'Выбери свою северную звезду');
  const waypointDetail=activeGoal
    ? (LANG==='kz'?('Мақсатқа дейін '+fmtAmt(Math.max(0,activeGoal.target-activeGoal.saved))+' қалды'):LANG==='en'? (fmtAmt(Math.max(0,activeGoal.target-activeGoal.saved))+' left to reach your goal') : ('До цели осталось '+fmtAmt(Math.max(0,activeGoal.target-activeGoal.saved))))
    : (LANG==='kz'?'Мақсат қой — MY WAY саған жолды көрсетуге көмектеседі.':LANG==='en'?'Set a goal and let MY WAY help you map the route.':'Поставь цель — MY WAY поможет проложить к ней маршрут.');
  const waypointLabel=LANG==='kz'?'БАҒДАР · 01':LANG==='en'?'WAYPOINT · 01':'ТОЧКА МАРШРУТА · 01';

  document.getElementById('content').innerHTML=`
    <div class="grid3" style="margin-bottom:14px;">
      <div class="card dash-balance-card">
        <div class="clbl"><i class="fas fa-wallet"></i> ${t('balance')}</div>
        <div class="dash-balance-main" style="text-align:center;padding:10px 0 6px;">
          <div class="bal-amount">${fmtAmt(bal)}</div>
          <div style="display:flex;gap:16px;justify-content:center;margin-top:8px;font-size:12px;">
            <span style="color:var(--green);"><i class="fas fa-arrow-up"></i> ${fmtAmt(inc)}</span>
            <span style="color:var(--red);"><i class="fas fa-arrow-down"></i> ${fmtAmt(exp)}</span>
          </div>
          <div style="margin-top:6px;font-size:11px;color:${savePct>=20?'var(--green)':savePct>=0?'var(--tx2)':'var(--red)'};">${t('savingsRate')}: ${savePct===null?'—':savePct+'%'}</div>
        </div>
      </div>
      <div class="card dash-actions-card">
        <div class="clbl"><i class="fas fa-bolt"></i> ${t('quickActs')}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px;">
          <button class="btn btn-success" id="qInc"><i class="fas fa-plus"></i> ${t('income')}</button>
          <button class="btn btn-danger" id="qExp"><i class="fas fa-minus"></i> ${t('expense')}</button>
          <button class="btn btn-primary" id="qCard"><i class="fas fa-credit-card"></i> ${t('myCards')}</button>
          <button class="btn btn-outline" id="qTransfer"><i class="fas fa-exchange-alt"></i> Перевод</button>
          <button class="btn btn-warning" id="qExp2"><i class="fas fa-file-export"></i> ${t('export')}</button>
        </div>
      </div>
      <div class="card dash-goal-card">
        <div class="clbl"><i class="fas fa-bullseye"></i> ${t('activeGoal')}</div>
        ${activeGoal?`
          <div style="text-align:center;padding:8px 0;">
            <div style="font-size:26px;">${activeGoal.emoji}</div>
            <div style="font-size:13px;font-weight:700;margin:4px 0;">${esc(activeGoal.name)}</div>
            <div style="font-size:11px;color:var(--tx3);">${fmtAmt(activeGoal.saved)} / ${fmtAmt(activeGoal.target)}</div>
            <div style="height:5px;background:var(--bg4);border-radius:4px;margin:7px 0;overflow:hidden;">
              <div style="height:100%;width:${Math.min(100,Math.round(activeGoal.saved/activeGoal.target*100))}%;background:linear-gradient(90deg,var(--acc),var(--acc2));border-radius:4px;"></div>
            </div>
            <div style="font-size:18px;font-weight:800;color:var(--acc2);">${Math.min(100,Math.round(activeGoal.saved/activeGoal.target*100))}%</div>
          </div>`:`<div style="text-align:center;padding:20px;color:var(--tx3);">${t('noActiveGoal')}</div>`}
      </div>
    </div>
    <section class="waypoint-card" aria-label="MY WAY waypoint">
      <div class="waypoint-visual" aria-hidden="true">
        <div class="waypoint-orbit orbit-one"></div>
        <div class="waypoint-orbit orbit-two"></div>
        <div class="waypoint-crosshair"></div>
        <div class="waypoint-core">✦</div>
        <span class="waypoint-dot dot-a"></span><span class="waypoint-dot dot-b"></span><span class="waypoint-dot dot-c"></span>
      </div>
      <div class="waypoint-copy">
        <div class="waypoint-kicker"><span></span> ${waypointLabel}</div>
        <div class="waypoint-title">${waypointTitle}</div>
        <div class="waypoint-detail">${activeGoal?esc(activeGoal.name)+' · ':''}${waypointDetail}</div>
        <div class="waypoint-track"><span style="width:${waypointPct}%"></span></div>
        <div class="waypoint-checkpoint"><i class="fas fa-diamond"></i> ${waypointCheckpoint}</div>
      </div>
      <div class="waypoint-progress"><strong>${activeGoal?waypointPct+'%':'—'}</strong><span>${LANG==='kz'?'ЖОЛ':LANG==='en'?'ROUTE':'ПУТЬ'}</span></div>
    </section>
    ${DATA.cards.length?`
    <div class="card" style="margin-bottom:14px;">
      <div class="card-hdr"><div class="clbl"><i class="fas fa-credit-card"></i> ${t('myCards')}</div></div>
      <div class="mini-cards-row">${DATA.cards.slice(0,4).map(c=>`
        <div class="mini-card" style="background:${CARD_BG[c.color]||CARD_BG.purple};">
          <div class="mc-top"><span>${esc(c.bank)}</span><span>${esc(c.type).toUpperCase()}</span></div>
          <div class="mc-num">**** ${c.number}</div>
          <div class="mc-bal">${fmtAmt(cardSpent(c.id))}</div>
        </div>`).join('')}</div>
    </div>`:''}
    <div class="card dash-recent-card">
      <div class="card-hdr"><div class="clbl"><i class="fas fa-clock"></i> ${t('lastOps')}</div></div>
      <div class="tx-list" id="dashTxList"></div>
    </div>`;

  const list=document.getElementById('dashTxList');
  const recent=[...DATA.transactions].reverse().slice(0,7);
  list.innerHTML=recent.map(tx=>{
    const card=tx.cardId?DATA.cards.find(c=>c.id===tx.cardId):null;
    return `<div class="tx-item">
      <div class="tx-l">
        <div class="tx-ic ${tx.type}"><i class="fas fa-${tx.type==='income'?'arrow-down':'arrow-up'}"></i></div>
        <span class="tx-txt">${esc(tx.text)}</span>
        <span class="tx-cat">${catEmoji(tx.category)} ${esc(tx.category)}</span>
        ${tx.date?`<span class="tx-date">${new Date(Number(tx.date)).toLocaleDateString(LANG==='en'?'en-US':LANG==='kz'?'kk-KZ':'ru-RU',{day:'numeric',month:'short'})}</span>`:'' }
        ${card?`<span class="tx-card"><i class="fas fa-credit-card"></i> **** ${esc(card.number)}</span>`:''}
      </div>
      <div class="tx-amt ${tx.type}">${tx.type==='income'?'+':'-'}${fmtAmt(tx.amount)}</div>
    </div>`;
  }).join('')||`<div style="text-align:center;padding:20px;color:var(--tx3);">${t('noTx')}</div>`;

  document.getElementById('qInc').addEventListener('click',()=>{const v=prompt(t('income')+` (${(CUR[CUR_KEY]||CUR.KZT).sym}):`);if(v&&parseFloat(v)>0)addTx(`Доход ${parseFloat(v)}`);});
  document.getElementById('qExp').addEventListener('click',()=>{const v=prompt(t('expense')+` (${(CUR[CUR_KEY]||CUR.KZT).sym}):`);if(v&&parseFloat(v)>0)addTx(`Расход ${parseFloat(v)}`);});
  document.getElementById('qCard').addEventListener('click',()=>{document.querySelector('[data-tab="cards"]').click();});
  document.getElementById('qTransfer').addEventListener('click', showTransferModal);
  document.getElementById('qExp2').addEventListener('click',exportReport);
}

// ── TRANSACTIONS TAB ───────────────────
function renderTxTab() {
  const cardOpts = DATA.cards.map(c=>`<option value="${c.id}">${c.bank} **** ${c.number}</option>`).join('');

  const expCats = ['Еда','Транспорт','Кафе/Доставка','Здоровье','Одежда/обувь','Развлечения',
    'Связь/подписки','Красота/уход','Учёба','Жильё','Большая покупка','Путешествие','Подарки','Инвестиции','Другое'];
  const incCats = ['Зарплата','Стипендия','Перевод от семьи','Кешбэк','Другой доход'];

  document.getElementById('content').innerHTML=`
    <div class="card" style="margin-bottom:14px;">
      <div class="clbl"><i class="fas fa-plus-circle"></i> ${t('txTitle')}</div>

      <!-- Type toggle -->
      <div style="display:flex;background:var(--bg3);border-radius:var(--rsm);padding:3px;margin:12px 0 14px;gap:3px;">
        <button id="typeExp" style="flex:1;padding:9px;border:none;border-radius:6px;font-family:Inter,sans-serif;font-size:13px;font-weight:700;cursor:pointer;background:var(--red);color:#fff;transition:all .15s;">
          ↑ Расход
        </button>
        <button id="typeInc" style="flex:1;padding:9px;border:none;border-radius:6px;font-family:Inter,sans-serif;font-size:13px;font-weight:700;cursor:pointer;background:transparent;color:var(--tx2);transition:all .15s;">
          ↓ Доход
        </button>
      </div>

      <!-- Form grid -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
        <div class="fgrp" style="margin:0;">
          <label style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:var(--tx3);display:block;margin-bottom:5px;">Название (необязательно)</label>
          <input class="finput wf" type="text" id="txName" placeholder="Например: Обед в кафе"/>
        </div>
        <div class="fgrp" style="margin:0;">
          <label style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:var(--tx3);display:block;margin-bottom:5px;">${LANG==='kz'?'Сома':LANG==='en'?'Amount':'Сумма'} (${(CUR[CUR_KEY]||CUR.KZT).sym})</label>
          <input class="finput wf" type="number" id="txAmount" placeholder="0" min="0.01" step="0.01"/>
        </div>
        <div class="fgrp" style="margin:0;">
          <label style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:var(--tx3);display:block;margin-bottom:5px;">Категория</label>
          <select class="fsel wf" id="txCat">
            <optgroup label="— Расходы —">
              ${expCats.map(c=>`<option value="${c}">${catEmoji(c)} ${c}</option>`).join('')}
            </optgroup>
            <optgroup label="— Доходы —">
              ${incCats.map(c=>`<option value="${c}">${catEmoji(c)} ${c}</option>`).join('')}
            </optgroup>
          </select>
        </div>
        ${DATA.cards.length?`<div class="fgrp" style="margin:0;">
          <label style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:var(--tx3);display:block;margin-bottom:5px;">Карта</label>
          <select class="fsel wf" id="txCardSel">
            <option value="">Без карты</option>
            ${cardOpts}
          </select>
        </div>`:'<div></div>'}
      </div>

      <div style="display:flex;gap:8px;">
        <button class="btn btn-success" id="txAddBtn" style="flex:1;justify-content:center;padding:12px;">
          <i class="fas fa-plus"></i> Добавить
        </button>
        <button class="btn btn-danger btn-sm" id="txClrBtn" title="Очистить все">
          <i class="fas fa-trash"></i>
        </button>
      </div>

      <!-- Quick category buttons -->
      <div style="margin-top:12px;">
        <div style="font-size:10px;color:var(--tx3);margin-bottom:6px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;">Быстрый выбор</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;" id="quickCatBtns">
          ${expCats.slice(0,8).map(c=>`<button class="btn btn-outline btn-sm quick-cat" data-cat="${c}" style="font-size:11px;">${catEmoji(c)} ${c}</button>`).join('')}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-hdr">
        <div class="clbl"><i class="fas fa-list-ul"></i> ${t('allOps')} (${DATA.transactions.length})</div>
        <div style="display:flex;gap:3px;">
          <button class="btn btn-outline btn-sm filter-btn active" data-f="all">${t('all')}</button>
          <button class="btn btn-outline btn-sm filter-btn" data-f="income">${t('incomes')}</button>
          <button class="btn btn-outline btn-sm filter-btn" data-f="expense">${t('expenses')}</button>
        </div>
      </div>
      <div class="tx-list" id="fullTxList"></div>
    </div>`;

  // Type toggle logic
  let txType = 'expense';
  const expCatList = expCats;
  const incCatList = incCats;

  function setType(type) {
    txType = type;
    const btnExp = document.getElementById('typeExp');
    const btnInc = document.getElementById('typeInc');
    if(type==='expense'){
      btnExp.style.background='var(--red)'; btnExp.style.color='#fff';
      btnInc.style.background='transparent'; btnInc.style.color='var(--tx2)';
    } else {
      btnInc.style.background='var(--green)'; btnInc.style.color='#fff';
      btnExp.style.background='transparent'; btnExp.style.color='var(--tx2)';
    }
    // Update category options
    const cat = document.getElementById('txCat');
    const cats = type==='expense' ? expCatList : incCatList;
    cat.innerHTML = cats.map(c=>`<option value="${c}">${catEmoji(c)} ${c}</option>`).join('');
    // Update quick buttons
    const qb = document.getElementById('quickCatBtns');
    if(qb) qb.innerHTML = cats.slice(0,8).map(c=>`<button class="btn btn-outline btn-sm quick-cat" data-cat="${c}" style="font-size:11px;">${catEmoji(c)} ${c}</button>`).join('');
    bindQuickCats();
  }

  function bindQuickCats() {
    document.querySelectorAll('.quick-cat').forEach(b=>{
      b.addEventListener('click',()=>{
        document.getElementById('txCat').value = b.dataset.cat;
        document.querySelectorAll('.quick-cat').forEach(x=>{ x.style.borderColor=''; x.style.color=''; });
        b.style.borderColor='var(--acc)'; b.style.color='var(--acc2)';
        // Auto-fill name from category so the user only has to type the amount
        const nameEl = document.getElementById('txName');
        if(nameEl && !nameEl.value.trim()) nameEl.value = b.dataset.cat;
        // Focus amount field
        document.getElementById('txAmount').focus();
      });
    });
  }

  document.getElementById('typeExp').addEventListener('click', ()=>setType('expense'));
  document.getElementById('typeInc').addEventListener('click', ()=>setType('income'));
  bindQuickCats();

  // Add transaction
  document.getElementById('txAddBtn').addEventListener('click', ()=>{
    const cat    = document.getElementById('txCat').value || 'Другое';
    // Name is optional — if the user just picked a category and typed an amount,
    // fall back to the category as the transaction name.
    const name   = document.getElementById('txName').value.trim() || cat;
    const amount = parseFloat(document.getElementById('txAmount').value);
    const cardEl = document.getElementById('txCardSel');
    const cid    = cardEl && cardEl.value ? parseInt(cardEl.value) : null;

    if(!amount || amount <= 0){ alert(LANG==='kz'?'0-ден үлкен соманы енгізіңіз':LANG==='en'?'Enter an amount greater than 0':'Введите сумму больше 0'); return; }

    // Store all transaction amounts in KZT, converting from the selected display currency.
    const enteredCurrency = CUR[CUR_KEY] || CUR.KZT;
    const amountKzt = Math.round(amount / enteredCurrency.rate);
    const tx = {
      id: DATA.nextId++,
      text: name,
      amount: amountKzt,
      originalAmount: amount,
      currency: CUR_KEY,
      type: txType,
      category: cat,
      date: Date.now(),
      cardId: cid
    };
    DATA.transactions.push(tx);
    DATA.xp += 5;
    if(DATA.xp>=100){DATA.level+=Math.floor(DATA.xp/100);DATA.xp=DATA.xp%100;updateRank();}
    if(cid) updateCardBalance(cid, tx.amount, txType);
    checkAch(); saveData(); renderHeader();

    // Clear only name and amount, keep category
    document.getElementById('txName').value='';
    document.getElementById('txAmount').value='';
    document.getElementById('txName').focus();
    renderFullTxList(cf);
  });

  // Enter key on amount adds transaction
  document.getElementById('txAmount').addEventListener('keydown',e=>{
    if(e.key==='Enter') document.getElementById('txAddBtn').click();
  });

  document.getElementById('txClrBtn').addEventListener('click',()=>{
    if(confirm(t('confirm_clear'))){DATA.transactions=[];saveData();renderTxTab();renderHeader();}
  });

  let cf='all';
  document.querySelectorAll('.filter-btn').forEach(b=>{
    b.addEventListener('click',()=>{
      document.querySelectorAll('.filter-btn').forEach(x=>x.classList.remove('active'));
      b.classList.add('active'); cf=b.dataset.f; renderFullTxList(cf);
    });
  });
  renderFullTxList('all');
}

function renderFullTxList(f) {
  const list=document.getElementById('fullTxList'); if(!list) return;
  const arr=f==='all'?DATA.transactions:DATA.transactions.filter(t=>t.type===f);
  list.innerHTML=[...arr].reverse().slice(0,80).map(tx=>{
    const card=tx.cardId?DATA.cards.find(c=>c.id===tx.cardId):null;
    const d=tx.date?new Date(tx.date).toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'}):'';
    return `<div class="tx-item">
      <div class="tx-l">
        <div class="tx-ic ${tx.type}"><i class="fas fa-${tx.type==='income'?'arrow-down':'arrow-up'}"></i></div>
        <span class="tx-txt">${esc(tx.text)}</span>
        <span class="tx-cat">${catEmoji(tx.category)} ${esc(tx.category)}</span>
        ${card?`<span class="tx-card"><i class="fas fa-credit-card"></i> **** ${esc(card.number)}</span>`:''}
        ${d?`<span style="font-size:10px;color:var(--tx3);">${d}</span>`:''}
      </div>
      <div style="display:flex;align-items:center;gap:5px;">
        <div class="tx-amt ${tx.type}">${tx.type==='income'?'+':'-'}${fmtAmt(tx.amount)}</div>
        <button class="tx-del" data-id="${tx.id}"><i class="fas fa-times"></i></button>
      </div>
    </div>`;
  }).join('')||`<div style="text-align:center;padding:20px;color:var(--tx3);">${t('noTx')}</div>`;
  list.querySelectorAll('.tx-edit').forEach(b=>{
    b.addEventListener('click',e=>{
      e.stopPropagation();
      const tx=DATA.transactions.find(x=>x.id===parseInt(b.dataset.id)); if(!tx) return;
      showEditTxModal(tx, ()=>{ renderFullTxList(f); renderHeader(); });
    });
  });
  list.querySelectorAll('.tx-del').forEach(b=>{
    b.addEventListener('click',e=>{
      e.stopPropagation();
      DATA.transactions=DATA.transactions.filter(x=>x.id!==parseInt(b.dataset.id));
      saveData(); renderFullTxList(f); renderHeader();
    });
  });
}


function renderBudgetsTab(){
  if(!Array.isArray(DATA.budgets)) DATA.budgets=[];
  const lang=LANG||'ru';
  const copy={
    ru:{title:'Бюджетные лимиты',desc:'Установи месячный предел для категории и следи за расходами.',category:'Категория',limit:'Лимит на месяц',add:'Установить лимит',empty:'Пока нет лимитов. Начни с категории, на которую чаще всего тратишь.',spent:'Потрачено',left:'Осталось',used:'использовано',over:'Лимит превышен',near:'Почти достигнут',ok:'В пределах плана',delete:'Удалить',edit:'Изменить',editPrompt:'Новый месячный лимит (₸)',invalid:'Укажи корректный лимит больше нуля.',currency:'Все суммы хранятся в тенге (₸).',month:'Текущий месяц',history:'История расходов',historyDesc:'Динамика расходов за последние 6 месяцев.',historyCat:'Категория для анализа',noHistory:'За выбранный период расходов пока нет.',monthsShort:['Июл','Авг','Сен','Окт','Ноя','Дек']},
    kz:{title:'Бюджет лимиттері',desc:'Санатқа айлық шек қойып, шығындарыңды бақыла.',category:'Санат',limit:'Айлық лимит',add:'Лимит орнату',empty:'Әзірге лимит жоқ. Ең жиі ақша жұмсайтын санаттан баста.',spent:'Жұмсалды',left:'Қалды',used:'пайдаланылды',over:'Лимит асып кетті',near:'Лимитке жақын',ok:'Жоспар шегінде',delete:'Өзгерту',edit:'Өзгерту',editPrompt:'Жаңа айлық лимит (₸)',invalid:'Нөлден үлкен дұрыс лимит енгіз.',currency:'Барлық сома теңгемен (₸) сақталады.',month:'Ағымдағы ай',history:'Шығындар тарихы',historyDesc:'Соңғы 6 айдағы шығындар динамикасы.',historyCat:'Талдау санаты',noHistory:'Таңдалған кезеңде шығындар жоқ.',monthsShort:['Шіл','Там','Қыр','Қаз','Қар','Жел']},
    en:{title:'Monthly budgets',desc:'Set a monthly cap for a category and track spending.',category:'Category',limit:'Monthly limit',add:'Set limit',empty:'No limits yet. Start with the category you spend on most.',spent:'Spent',left:'Left',used:'used',over:'Limit exceeded',near:'Almost reached',ok:'Within plan',delete:'Delete',edit:'Edit',editPrompt:'New monthly limit (KZT)',invalid:'Enter a valid limit greater than zero.',currency:'All amounts are stored in KZT (₸).',month:'Current month',history:'Spending history',historyDesc:'Spending trends over the last 6 months.',historyCat:'Category to analyze',noHistory:'No expenses in the selected period.',monthsShort:['Jul','Aug','Sep','Oct','Nov','Dec']}
  }[lang];
  const cats=['Еда','Транспорт','Кафе/Доставка','Здоровье','Одежда/обувь','Развлечения','Связь/подписки','Красота/уход','Учёба','Жильё','Большая покупка','Путешествие','Подарки','Инвестиции','Другое'];
  const now=new Date(), monthKey=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  DATA.budgets=DATA.budgets.filter(b=>b&&b.month===monthKey&&cats.includes(b.category)&&Number(b.limit)>0);
  const monthStart=new Date(now.getFullYear(),now.getMonth(),1).getTime();
  const nextMonth=new Date(now.getFullYear(),now.getMonth()+1,1).getTime();
  const spentByCat={};
  (Array.isArray(DATA.transactions)?DATA.transactions:[]).forEach(tx=>{
    const date=Number(tx.date)||new Date(tx.date).getTime();
    if(tx.type==='expense'&&date>=monthStart&&date<nextMonth){
      const category=String(tx.category||'Другое');
      spentByCat[category]=(spentByCat[category]||0)+(Number(tx.amount)||0);
    }
  });
  const existing=new Set(DATA.budgets.map(b=>b.category));
  const options=cats.map(c=>'<option value="'+esc(c)+'" '+(existing.has(c)?'disabled':'')+'>'+catEmoji(c)+' '+esc(c)+(existing.has(c)?' · ✓':'')+'</option>').join('');
  const cards=DATA.budgets.map(b=>{
    const spent=spentByCat[b.category]||0, limit=Number(b.limit)||0, pct=limit>0?Math.round(spent/limit*100):0;
    const status=pct>=100?copy.over:pct>=80?copy.near:copy.ok;
    const color=pct>=100?'var(--red)':pct>=80?'var(--gold)':'var(--green)';
    return '<article class="card" style="padding:16px;margin-bottom:10px;">'+
      '<div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;">'+
      '<div><div style="font-weight:700;">'+catEmoji(b.category)+' '+esc(b.category)+'</div><div style="font-size:11px;color:var(--tx3);margin-top:4px;">'+status+'</div></div>'+
      '<div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="btn btn-outline btn-sm" data-budget-edit="'+esc(b.id)+'">'+copy.edit+'</button><button class="btn btn-outline btn-sm" data-budget-delete="'+esc(b.id)+'">'+copy.delete+'</button></div></div>'+
      '<div style="display:flex;justify-content:space-between;gap:8px;margin:14px 0 8px;font-size:12px;"><span>'+copy.spent+': <b>'+fmtAmt(spent)+'</b></span><span>'+copy.limit+': <b>'+fmtAmt(limit)+'</b></span></div>'+
      '<div style="height:8px;background:var(--bg3);border-radius:20px;overflow:hidden;"><div style="height:100%;width:'+Math.min(100,pct)+'%;background:'+color+';border-radius:20px;transition:width .2s;"></div></div>'+
      '<div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:11px;color:var(--tx2);"><span>'+pct+'% '+copy.used+'</span><span>'+copy.left+': '+fmtAmt(Math.max(0,limit-spent))+'</span></div></article>';
  }).join('');
  document.getElementById('content').innerHTML=
    '<section class="card" style="padding:20px;margin-bottom:14px;">'+
    '<div class="clbl"><i class="fas fa-wallet"></i> '+copy.title+'</div>'+
    '<p style="color:var(--tx2);font-size:13px;margin:8px 0 4px;">'+copy.desc+'</p>'+
    '<div style="font-size:11px;color:var(--tx3);">'+copy.month+' · '+now.toLocaleDateString(lang==='en'?'en-US':lang==='kz'?'kk-KZ':'ru-RU',{month:'long',year:'numeric'})+'</div>'+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px;">'+
    '<div class="fgrp" style="margin:0;"><label>'+copy.category+'</label><select class="fsel wf" id="budgetCategory">'+options+'</select></div>'+
    '<div class="fgrp" style="margin:0;"><label>'+copy.limit+' (₸)</label><input class="finput wf" id="budgetLimit" type="number" min="1" step="1" placeholder="Например, 30000"/></div></div>'+
    '<button class="btn btn-success" id="budgetAdd" style="width:100%;justify-content:center;margin-top:12px;"><i class="fas fa-plus"></i> '+copy.add+'</button>'+
    '<div style="font-size:10px;color:var(--tx3);margin-top:8px;">'+copy.currency+'</div></section>'+
    '<div>'+ (cards||'<div class="card" style="padding:24px;text-align:center;color:var(--tx3);">'+copy.empty+'</div>') +'</div>'+
    '<section class="card" style="padding:18px;margin-top:14px;">'+
    '<div class="clbl"><i class="fas fa-chart-column"></i> '+copy.history+'</div>'+
    '<p style="color:var(--tx2);font-size:12px;margin:7px 0 12px;">'+copy.historyDesc+'</p>'+
    '<div class="fgrp" style="margin:0 0 14px;"><label>'+copy.historyCat+'</label><select class="fsel wf" id="budgetHistoryCategory">'+cats.map(cat=>'<option value="'+esc(cat)+'">'+catEmoji(cat)+' '+esc(cat)+'</option>').join('')+'</select></div>'+
    '<div id="budgetHistoryChart"></div></section>';
  const historySelect=document.getElementById('budgetHistoryCategory');
  const historyChart=document.getElementById('budgetHistoryChart');
  const renderHistory=()=>{
    if(!historySelect||!historyChart) return;
    const category=historySelect.value;
    const months=[];
    for(let offset=5;offset>=0;offset--){
      const date=new Date(now.getFullYear(),now.getMonth()-offset,1);
      const start=date.getTime(),end=new Date(date.getFullYear(),date.getMonth()+1,1).getTime();
      const total=(Array.isArray(DATA.transactions)?DATA.transactions:[]).reduce((sum,tx)=>{
        const ts=Number(tx.date)||new Date(tx.date).getTime();
        return sum+(tx.type==='expense'&&String(tx.category||'Другое')===category&&Number.isFinite(ts)&&ts>=start&&ts<end?(Number(tx.amount)||0):0);
      },0);
      months.push({label:date.toLocaleDateString(lang==='en'?'en-US':lang==='kz'?'kk-KZ':'ru-RU',{month:'short'}),total});
    }
    const max=Math.max(1,...months.map(m=>m.total));
    const hasData=months.some(m=>m.total>0);
    historyChart.innerHTML=hasData?
      '<div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px;align-items:end;height:142px;">'+months.map(m=>'<div style="display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;min-width:0;"><div title="'+fmtAmt(m.total)+'" style="font-size:9px;color:var(--tx2);margin-bottom:5px;white-space:nowrap;">'+(m.total?fmtAmt(m.total):'—')+'</div><div style="width:100%;max-width:38px;height:'+Math.max(m.total?4:0,m.total/max*82)+'px;background:linear-gradient(180deg,var(--cyan),var(--acc));border-radius:7px 7px 3px 3px;"></div><div style="font-size:10px;color:var(--tx3);margin-top:7px;text-transform:capitalize;">'+m.label+'</div></div>').join('')+'</div>'+
      '<div style="display:flex;justify-content:space-between;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--brd);font-size:11px;color:var(--tx2);"><span>'+esc(category)+'</span><strong>'+fmtAmt(months.reduce((sum,m)=>sum+m.total,0))+'</strong></div>'
      :'<div style="padding:18px;text-align:center;color:var(--tx3);font-size:12px;">'+copy.noHistory+'</div>';
  };
  historySelect?.addEventListener('change',renderHistory);
  renderHistory();
  document.getElementById('budgetAdd')?.addEventListener('click',()=>{
    const category=document.getElementById('budgetCategory')?.value;
    const limit=Number(document.getElementById('budgetLimit')?.value);
    if(!category||!Number.isFinite(limit)||limit<=0){alert(copy.invalid);return;}
    const old=DATA.budgets.find(b=>b.category===category&&b.month===monthKey);
    if(old) old.limit=limit;
    else DATA.budgets.push({id:'budget-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),category,limit,month:monthKey,createdAt:Date.now()});
    saveData();renderBudgetsTab();
  });
  document.querySelectorAll('[data-budget-edit]').forEach(btn=>btn.addEventListener('click',()=>{
    const id=btn.getAttribute('data-budget-edit');
    const budget=DATA.budgets.find(item=>String(item.id)===id);
    if(!budget) return;
    const raw=prompt(copy.editPrompt,String(budget.limit));
    if(raw===null) return;
    const next=Number(raw);
    if(!Number.isFinite(next)||next<=0){alert(copy.invalid);return;}
    budget.limit=next;
    saveData();renderBudgetsTab();
  }));
  document.querySelectorAll('[data-budget-delete]').forEach(btn=>btn.addEventListener('click',()=>{
    const id=btn.getAttribute('data-budget-delete');
    DATA.budgets=DATA.budgets.filter(b=>String(b.id)!==id);
    saveData();renderBudgetsTab();
  }));
}

// ── CARDS TAB ──────────────────────────
function renderCardsTab() {
  document.getElementById('content').innerHTML=`
    <div class="grid2" style="margin-bottom:14px;">
      <div class="card">
        <div class="clbl"><i class="fas fa-plus-circle"></i> ${t('addCard')}</div>
        <div style="margin-top:12px;">
          <div class="fgrp"><label>${t('cardNum')}</label><input class="finput wf" type="text" id="cNum" placeholder="0000 0000 0000 0000" maxlength="19"/></div>
          <div class="fgrp"><label>${t('cardHolder')}</label><input class="finput wf" type="text" id="cHolder" placeholder="IVAN IVANOV"/></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="fgrp"><label>${t('cardExpiry')}</label><input class="finput" type="text" id="cExpiry" placeholder="MM/YY" maxlength="5"/></div>
            <div class="fgrp"><label>${t('cardBank')}</label><input class="finput" type="text" id="cBank" placeholder="Kaspi..."/></div>
          </div>
          <div class="fgrp"><label>${t('paySystem')}</label>
            <select class="fsel wf" id="cType"><option value="visa">VISA</option><option value="mastercard">Mastercard</option><option value="mir">МИР</option><option value="amex">Amex</option></select>
          </div>
          <div class="fgrp"><label>${t('cardColor')}</label>
            <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:4px;" id="colorPicker">
              ${Object.entries(CARD_BG).map(([k,g])=>`<div class="color-dot" data-c="${k}" style="background:${g};" title="${k}"></div>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary wf" id="addCardBtn" style="margin-top:6px;"><i class="fas fa-plus"></i> ${t('addCard')}</button>
        </div>
      </div>
      <div class="card">
        <div class="clbl"><i class="fas fa-eye"></i> Preview</div>
        <div style="margin-top:14px;">
          <div class="bank-card" id="cPrev" style="background:${CARD_BG.purple};">
            <div class="bc-top"><div class="bc-bank" id="pBank">Bank</div><div class="bc-type" id="pType">VISA</div></div>
            <div class="bc-chip">▣ ▣</div>
            <div class="bc-num" id="pNum">**** **** **** ****</div>
            <div class="bc-bot">
              <div><div style="font-size:8px;color:rgba(255,255,255,.5);letter-spacing:1px;">${t('cardHolder').toUpperCase()}</div><div class="bc-holder" id="pHolder">IVAN IVANOV</div></div>
              <div><div style="font-size:8px;color:rgba(255,255,255,.5);letter-spacing:1px;">${t('cardExpiry').toUpperCase()}</div><div class="bc-holder" id="pExpiry">MM/YY</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-hdr">
        <div class="clbl"><i class="fas fa-credit-card"></i> ${t('myCards')} (${DATA.cards.length})</div>
        <button class="btn btn-outline btn-sm" id="openTransferBtn"><i class="fas fa-exchange-alt"></i> Перевод между счетами</button>
      </div>
      <div class="cards-grid" id="cardsList"></div>
    </div>`;

  let selCol='purple';
  const upd=()=>{
    const p=document.getElementById('cPrev'); if(!p) return;
    const n=(document.getElementById('cNum').value.replace(/\D/g,'')||'').padEnd(16,'*').replace(/(.{4})/g,'$1 ').trim();
    document.getElementById('pNum').textContent=n;
    document.getElementById('pHolder').textContent=(document.getElementById('cHolder').value||'HOLDER').toUpperCase();
    document.getElementById('pExpiry').textContent=document.getElementById('cExpiry').value||'MM/YY';
    document.getElementById('pBank').textContent=document.getElementById('cBank').value||'Bank';
    document.getElementById('pType').textContent=(document.getElementById('cType').value||'visa').toUpperCase();
    p.style.background=CARD_BG[selCol];
  };
  ['cNum','cHolder','cExpiry','cBank','cType'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('input',upd);});
  document.getElementById('cNum').addEventListener('input',function(){
    this.value=this.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19);upd();
  });
  document.getElementById('cExpiry').addEventListener('input',function(){
    let v=this.value.replace(/\D/g,'');if(v.length>=3)v=v.slice(0,2)+'/'+v.slice(2,4);this.value=v;upd();
  });
  document.querySelectorAll('.color-dot').forEach(d=>{
    d.addEventListener('click',()=>{
      document.querySelectorAll('.color-dot').forEach(x=>x.classList.remove('sel'));
      d.classList.add('sel'); selCol=d.dataset.c; upd();
    });
  });
  document.querySelector('.color-dot')?.classList.add('sel');
  document.getElementById('addCardBtn').addEventListener('click',()=>{
    addCard(document.getElementById('cNum').value,document.getElementById('cHolder').value,
      document.getElementById('cExpiry').value,document.getElementById('cBank').value,
      document.getElementById('cType').value,selCol);
  });
  document.getElementById('openTransferBtn')?.addEventListener('click', showTransferModal);
  renderCardsList();
}

function renderCardsList() {
  const list = document.getElementById('cardsList');
  if (!list) return;
  if (!DATA.cards.length) {
    list.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:30px;color:var(--tx3);">
      <i class="fas fa-credit-card" style="font-size:36px;opacity:.2;display:block;margin-bottom:10px;"></i>
      ${t('noCards')}
    </div>`;
    return;
  }

  list.innerHTML = DATA.cards.map(c => {
    const allTxs   = DATA.transactions.filter(tx => tx.cardId === c.id);
    const expTxs   = allTxs.filter(tx => tx.type === 'expense');
    const incTxs   = allTxs.filter(tx => tx.type === 'income');
    const totalSp  = expTxs.reduce((s, tx) => s + tx.amount, 0);
    const totalInc = incTxs.reduce((s, tx) => s + tx.amount, 0);
    const balance  = totalInc - totalSp; // net on this card

    // This month
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const monthExp = expTxs.filter(tx => tx.date >= monthStart).reduce((s,tx) => s + tx.amount, 0);
    const monthInc = incTxs.filter(tx => tx.date >= monthStart).reduce((s,tx) => s + tx.amount, 0);

    // Last 7 days
    const week = Date.now() - 7 * 86400000;
    const weekSp = expTxs.filter(tx => tx.date >= week).reduce((s,tx) => s + tx.amount, 0);

    // Categories breakdown
    const cats = {};
    expTxs.forEach(tx => { cats[tx.category] = (cats[tx.category] || 0) + tx.amount; });
    const topCats = Object.entries(cats).sort((a,b) => b[1] - a[1]);
    const maxCatAmt = topCats[0]?.[1] || 1;

    // Recent txs (last 3)
    const recent = [...allTxs].sort((a,b) => b.date - a.date).slice(0, 3);

    return `<div style="background:var(--bg2);border:1px solid var(--brd);border-radius:var(--r);overflow:hidden;">

      <!-- Card visual -->
      <div class="bank-card" style="background:${CARD_BG[c.color]||CARD_BG.purple};border-radius:0;position:relative;">
        <button class="card-del-btn" data-id="${c.id}"><i class="fas fa-times"></i></button>
        <div class="bc-top"><div class="bc-bank">${esc(c.bank)}</div><div class="bc-type">${esc(c.type).toUpperCase()}</div></div>
        <div class="bc-chip">▣ ▣</div>
        <div class="bc-num">**** **** **** ${esc(c.number)}</div>
        <div class="bc-bot">
          <div><div style="font-size:8px;color:rgba(255,255,255,.5);">ДЕРЖАТЕЛЬ</div><div class="bc-holder">${esc(c.holder)}</div></div>
          <div><div style="font-size:8px;color:rgba(255,255,255,.5);">СРОК</div><div class="bc-holder">${esc(c.expiry)}</div></div>
        </div>
      </div>

      <!-- Key stats row -->
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;border-bottom:1px solid var(--brd);">
        <div style="padding:11px;text-align:center;border-right:1px solid var(--brd);">
          <div style="font-size:10px;color:var(--tx3);margin-bottom:3px;">Потрачено всего</div>
          <div style="font-size:15px;font-weight:800;color:var(--red);">${fmtAmt(totalSp)}</div>
        </div>
        <div style="padding:11px;text-align:center;border-right:1px solid var(--brd);">
          <div style="font-size:10px;color:var(--tx3);margin-bottom:3px;">Этот месяц</div>
          <div style="font-size:15px;font-weight:800;color:var(--red);">${fmtAmt(monthExp)}</div>
        </div>
        <div style="padding:11px;text-align:center;">
          <div style="font-size:10px;color:var(--tx3);margin-bottom:3px;">За 7 дней</div>
          <div style="font-size:15px;font-weight:800;color:var(--gold);">${fmtAmt(weekSp)}</div>
        </div>
      </div>

      <div style="padding:12px 14px;">

        ${topCats.length ? `
        <!-- Spending by category -->
        <div style="margin-bottom:12px;">
          <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:var(--tx3);margin-bottom:8px;">Куда уходят деньги</div>
          ${topCats.slice(0,5).map(([cat, amt]) => {
            const pct = Math.round(amt / maxCatAmt * 100);
            const pctOfTotal = totalSp > 0 ? Math.round(amt / totalSp * 100) : 0;
            return `<div style="margin-bottom:7px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:3px;font-size:12px;">
                <span>${catEmoji(cat)} ${cat}</span>
                <div style="display:flex;gap:8px;align-items:center;">
                  <span style="font-size:10px;color:var(--tx3);">${pctOfTotal}%</span>
                  <strong style="color:var(--red);">${fmtAmt(amt)}</strong>
                </div>
              </div>
              <div style="height:4px;background:var(--bg4);border-radius:4px;overflow:hidden;">
                <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--acc),var(--acc2));border-radius:4px;"></div>
              </div>
            </div>`;
          }).join('')}
        </div>` : ''}

        ${recent.length ? `
        <!-- Recent transactions -->
        <div style="margin-bottom:12px;">
          <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:var(--tx3);margin-bottom:7px;">Последние операции</div>
          ${recent.map(tx => {
            const d = new Date(tx.date).toLocaleDateString('ru-RU', {day:'2-digit',month:'2-digit'});
            return `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--brd);">
              <div class="tx-ic ${tx.type}" style="width:26px;height:26px;border-radius:7px;flex-shrink:0;font-size:10px;"><i class="fas fa-${tx.type==='income'?'arrow-down':'arrow-up'}"></i></div>
              <div style="flex:1;min-width:0;">
                <div style="font-size:12px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(tx.text)}</div>
                <div style="font-size:10px;color:var(--tx3);">${d} · ${tx.category}</div>
              </div>
              <div style="font-size:12px;font-weight:700;color:${tx.type==='income'?'var(--green)':'var(--red)'};">
                ${tx.type==='income'?'+':'-'}${fmtAmt(tx.amount)}
              </div>
            </div>`;
          }).join('')}
        </div>` : ''}

        <!-- Action buttons -->
        <div style="display:flex;gap:7px;">
          <button class="btn btn-outline btn-sm add-spend-card" data-id="${c.id}" style="flex:1;justify-content:center;">
            <i class="fas fa-plus"></i> Добавить трату
          </button>
          <button class="btn btn-outline btn-sm import-card-pdf" data-id="${c.id}" style="flex:1;justify-content:center;">
            <i class="fas fa-file-pdf" style="color:#ef4444;"></i> Загрузить выписку
          </button>
        </div>

        <!-- PDF import hidden input per card -->
        <input type="file" accept=".pdf" class="card-pdf-input" data-id="${c.id}" style="display:none;"/>

      </div>
    </div>`;
  }).join('');

  // Bind events
  list.querySelectorAll('.card-del-btn').forEach(b => {
    b.addEventListener('click', () => delCard(parseInt(b.dataset.id)));
  });
  list.querySelectorAll('.add-spend-card').forEach(b => {
    b.addEventListener('click', () => {
      const v = prompt(t('spendQ'));
      if (v) addTx(v, parseInt(b.dataset.id));
    });
  });

  // PDF import per card
  list.querySelectorAll('.import-card-pdf').forEach(btn => {
    btn.addEventListener('click', () => {
      const inp = list.querySelector(`.card-pdf-input[data-id="${btn.dataset.id}"]`);
      if (inp) inp.click();
    });
  });
  list.querySelectorAll('.card-pdf-input').forEach(inp => {
    inp.addEventListener('change', () => {
      if (inp.files[0]) importPDFForCard(inp.files[0], parseInt(inp.dataset.id));
    });
  });
}

async function importPDFForCard(file, cardId) {
  const card = DATA.cards.find(c => c.id === cardId);
  if (!card) return;

  // Show loading toast
  const toast = document.createElement('div');
  toast.style.cssText = 'position:fixed;bottom:80px;right:20px;z-index:9999;background:var(--bg2);border:1px solid var(--brd2);border-radius:var(--r);padding:14px 18px;font-size:13px;box-shadow:var(--shadow);display:flex;align-items:center;gap:10px;max-width:300px;';
  toast.innerHTML = `<div style="display:flex;gap:4px;"><div style="width:6px;height:6px;border-radius:50%;background:var(--acc2);animation:typingBounce 1.2s infinite;"></div><div style="width:6px;height:6px;border-radius:50%;background:var(--acc2);animation:typingBounce 1.2s infinite .2s;"></div><div style="width:6px;height:6px;border-radius:50%;background:var(--acc2);animation:typingBounce 1.2s infinite .4s;"></div></div><span>ИИ читает выписку ${card.bank}...</span>`;
  document.body.appendChild(toast);

  try {
    const base64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const systemPrompt = `Ты финансовый аналитик. Извлеки ВСЕ транзакции из банковской выписки.
Верни ТОЛЬКО JSON без пояснений:
{"transactions":[{"text":"описание","amount":1500,"type":"expense","category":"Кафе/доставка","date":"2024-01-15"},...],
"analysis":{"totalIncome":0,"totalExpense":0,"topCategory":"","summary":"","tips":[],"monthBalance":""}}
Категории: Транспорт,Учёба,Здоровье,Связь/подписки,Одежда/обувь,Красота/уход,Кафе/доставка,Подарки,Развлечения,Большая покупка,Поездка/путешествие,Зарплата,Стипендия,Перевод от семьи,Другое`;

    const userMessage = {
      role: 'user',
      content: [{
        type: 'document',
        source: { type: 'base64', media_type: 'application/pdf', data: base64 }
      }, {
        type: 'text',
        text: 'Извлеки транзакции из этой банковской выписки и верни JSON.'
      }]
    };

    // PDF statements contain sensitive financial information. Only send them
    // through the authenticated server proxy; never ask users to paste API keys.
    if(!API_BASE || !getToken()) throw new Error(t('aiUnavailable'));
    const aiData = await apiFetch('/ai', {
      method:'POST',
      body:JSON.stringify({system:systemPrompt,messages:[userMessage],max_tokens:4000})
    });
    const rawText = aiData.content?.[0]?.text || '';
    if(!rawText) throw new Error('Empty AI response');

    // Robust JSON extraction
    let parsed = null;
    try {
      // Try 1: find JSON block in markdown
      const stripped = rawText.replace(/```json\s*/gi,'').replace(/```\s*/gi,'');
      // Try to find the outermost { ... }
      const firstBrace = stripped.indexOf('{');
      const lastBrace = stripped.lastIndexOf('}');
      if (firstBrace >= 0 && lastBrace > firstBrace) {
        parsed = JSON.parse(stripped.slice(firstBrace, lastBrace + 1));
      }
    } catch(e1) {
      try {
        // Try 2: extract just transactions array
        const arrMatch = rawText.match(/"transactions"\s*:\s*(\[[\s\S]*?\])/);
        if (arrMatch) {
          parsed = { transactions: JSON.parse(arrMatch[1]), analysis: {} };
        }
      } catch(e2) {
        // Try 3: return raw text as error info
        throw new Error('Не удалось разобрать ответ ИИ. Ответ: ' + rawText.slice(0,200));
      }
    }
    if (!parsed) throw new Error('JSON не найден в ответе ИИ');

    const txs = (parsed.transactions || []).map((tx, i) => ({
      id: DATA.nextId + i,
      text: tx.text || 'Операция',
      amount: Math.abs(Number(tx.amount) || 0),
      type: tx.type === 'income' ? 'income' : 'expense',
      category: tx.category || 'Другое',
      date: tx.date ? new Date(tx.date).getTime() : Date.now(),
      cardId: cardId  // ← linked to THIS card
    }));
    DATA.nextId += txs.length;

    const anal = parsed.analysis || {};
    DATA.transactions.push(...txs);
    saveData(); checkAch();

    toast.remove();

    // Show result modal
    const modal = document.createElement('div');
    modal.className = 'modal-ov';
    modal.innerHTML = `<div class="modal-box" style="max-width:420px;">
      <div class="modal-hdr">
        <h3><i class="fas fa-file-pdf" style="color:#ef4444;"></i> Выписка импортирована</h3>
        <button class="modal-close" onclick="this.closest('.modal-ov').remove()">✕</button>
      </div>
      <div style="text-align:center;margin-bottom:16px;">
        <div style="font-size:36px;">✅</div>
        <div style="font-size:15px;font-weight:700;margin-top:6px;">Добавлено ${txs.length} операций</div>
        <div style="font-size:12px;color:var(--tx3);">Карта ${card.bank} •••• ${card.number}</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
        <div style="padding:12px;background:rgba(16,185,129,.08);border-radius:var(--r);text-align:center;">
          <div style="font-size:10px;color:var(--tx3);">Доходы</div>
          <div style="font-size:16px;font-weight:800;color:var(--green);">+${fmtAmt(anal.totalIncome||0)}</div>
        </div>
        <div style="padding:12px;background:rgba(244,63,94,.08);border-radius:var(--r);text-align:center;">
          <div style="font-size:10px;color:var(--tx3);">Расходы</div>
          <div style="font-size:16px;font-weight:800;color:var(--red);">-${fmtAmt(anal.totalExpense||0)}</div>
        </div>
      </div>
      ${anal.summary ? `<div style="padding:12px;background:var(--bg3);border-radius:var(--r);font-size:12px;color:var(--tx2);line-height:1.6;margin-bottom:12px;">${anal.summary}</div>` : ''}
      ${anal.tips?.length ? `<div style="margin-bottom:14px;">${anal.tips.map(tip=>`<div style="display:flex;gap:8px;padding:5px 0;font-size:12px;color:var(--tx2);border-bottom:1px solid var(--brd);">
        <span style="color:var(--acc2);">💡</span><span>${tip}</span></div>`).join('')}</div>` : ''}
      <button class="btn btn-primary wf" onclick="this.closest('.modal-ov').remove();renderCardsTab()" style="justify-content:center;">
        <i class="fas fa-credit-card"></i> Смотреть на карте
      </button>
    </div>`;
    document.body.appendChild(modal);
    modal.addEventListener('click', e => { if(e.target===modal) modal.remove(); });

  } catch(err) {
    toast.remove();
    alert('❌ Ошибка чтения PDF: ' + (err.message || 'Проверьте файл'));
  }
}

// ── STATISTICS TAB ─────────────────────
function renderStatsTab() {
  const inc=DATA.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const exp=DATA.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const bal=inc-exp;
  const catData={};
  DATA.transactions.filter(t=>t.type==='expense').forEach(t=>{catData[t.category]=(catData[t.category]||0)+t.amount;});
  const cats=Object.entries(catData).sort((a,b)=>b[1]-a[1]);
  const maxCat=cats[0]?.[1]||1;

  // 7-day chart
  const dayData={};
  for(let i=6;i>=0;i--){
    const d=new Date(Date.now()-864e5*i);
    const k=d.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'});
    dayData[k]={income:0,expense:0};
  }
  DATA.transactions.forEach(tx=>{
    if(!tx.date)return;
    const k=new Date(tx.date).toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'});
    if(dayData[k])dayData[k][tx.type]+=tx.amount;
  });
  const days=Object.entries(dayData);
  const maxDay=Math.max(...days.map(([,v])=>Math.max(v.income,v.expense)),1);

  // Monthly comparison
  const monthMap={};
  DATA.transactions.forEach(tx=>{
    if(!tx.date)return;
    const d=new Date(tx.date);
    const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
    if(!monthMap[k])monthMap[k]={inc:0,exp:0,label:d.toLocaleDateString('ru-RU',{month:'short',year:'numeric'})};
    monthMap[k][tx.type==='income'?'inc':'exp']+=tx.amount;
  });
  const monthArr=Object.entries(monthMap).sort(([a],[b])=>a.localeCompare(b)).slice(-6);

  document.getElementById('content').innerHTML=`
    <div class="grid3" style="margin-bottom:14px;">
      <div class="card">
        <div class="clbl"><i class="fas fa-chart-pie"></i> ${t('stats')}</div>
        <div style="margin-top:10px;">
          <div style="text-align:center;margin-bottom:12px;">
            <div style="font-size:30px;font-weight:800;color:${bal>=0?'var(--green)':'var(--red)'};">${fmtAmt(bal)}</div>
          </div>
          <div style="display:flex;gap:7px;">
            <div style="flex:1;background:var(--gd);border:1px solid rgba(16,185,129,.2);border-radius:var(--r);padding:9px;text-align:center;">
              <div style="font-size:10px;color:var(--green);">${t('income')}</div>
              <div style="font-weight:700;font-size:13px;">${fmtAmt(inc)}</div>
            </div>
            <div style="flex:1;background:var(--rd);border:1px solid rgba(244,63,94,.2);border-radius:var(--r);padding:9px;text-align:center;">
              <div style="font-size:10px;color:var(--red);">${t('expense')}</div>
              <div style="font-weight:700;font-size:13px;">${fmtAmt(exp)}</div>
            </div>
          </div>
          ${inc>0?`<div style="margin-top:8px;font-size:11px;color:var(--tx3);text-align:center;">${t('savingsRate')}: <strong style="color:var(--acc2);">${Math.round(bal/inc*100)}%</strong></div>`:''}
        </div>
      </div>
      <div class="card">
        <div class="clbl"><i class="fas fa-globe"></i> ${t('curRates')}</div>
        <div class="cur-table" style="margin-top:8px;">
          <div class="cur-row cur-hdr"><span></span><span>Val</span><span>${t('income').slice(0,4)}</span><span>${t('expense').slice(0,4)}</span><span>Bal</span></div>
          ${Object.entries(CUR).map(([k,v])=>`<div class="cur-row ${k===CUR_KEY?'active-cur':''}">
            <span class="cur-flag">${v.flag}</span><span class="cur-name">${k}</span>
            <span style="color:var(--green);">${Math.round(inc*v.rate).toLocaleString()}</span>
            <span style="color:var(--red);">${Math.round(exp*v.rate).toLocaleString()}</span>
            <span style="font-weight:700;color:${bal>=0?'var(--green)':'var(--red)'};">${Math.round(bal*v.rate).toLocaleString()} ${v.sym}</span>
          </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="clbl"><i class="fas fa-credit-card"></i> ${t('cardStats')}</div>
        <div style="margin-top:8px;">
          ${DATA.cards.length===0?`<div style="text-align:center;padding:20px;color:var(--tx3);">${t('noCards')}</div>`:
            DATA.cards.map(c=>`<div class="card-stat-row">
              <div class="cs-dot" style="background:${CARD_BG[c.color]?.split(',')[0]?.replace('linear-gradient(135deg,','')?.trim()};"></div>
              <div style="flex:1;"><div style="font-size:12px;font-weight:600;">${c.bank} **** ${c.number}</div><div style="font-size:10px;color:var(--tx3);">${cardTxCount(c.id)} ${t('numOps')}</div></div>
              <div style="font-weight:700;font-size:12px;color:var(--red);">${fmtAmt(cardSpent(c.id))}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:14px;">
      <div class="clbl"><i class="fas fa-chart-bar"></i> ${t('by7')}</div>
      <div class="bar-chart" style="margin-top:14px;height:120px;">
        ${days.map(([day,v])=>`<div class="bar-col"><div class="bar-wrap">
          <div class="bar inc-bar" style="height:${Math.round(v.income/maxDay*90)}px;" title="${fmtAmt(v.income)}"></div>
          <div class="bar exp-bar" style="height:${Math.round(v.expense/maxDay*90)}px;" title="${fmtAmt(v.expense)}"></div>
        </div><div class="bar-lbl">${day}</div></div>`).join('')}
      </div>
      <div style="display:flex;gap:12px;margin-top:8px;font-size:11px;color:var(--tx3);">
        <span><span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:var(--green);margin-right:3px;"></span>${t('income')}</span>
        <span><span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:var(--red);margin-right:3px;"></span>${t('expense')}</span>
      </div>
    </div>

    <div class="grid2" style="margin-bottom:14px;">
      <div class="card">
        <div class="clbl"><i class="fas fa-tags"></i> ${t('byCat')}</div>
        <div style="margin-top:10px;">
          ${cats.length===0?`<div style="text-align:center;padding:20px;color:var(--tx3);">${t('noExp')}</div>`:
            cats.map(([cat,amt])=>`<div style="margin-bottom:11px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px;font-size:12px;">
                <span>${catEmoji(cat)} <strong>${cat}</strong></span>
                <div><span style="color:var(--red);font-weight:700;">${fmtAmt(amt)}</span><span style="color:var(--tx3);font-size:10px;margin-left:4px;">${exp>0?Math.round(amt/exp*100):0}%</span></div>
              </div>
              <div style="height:4px;background:var(--bg4);border-radius:4px;overflow:hidden;">
                <div style="height:100%;width:${Math.round(amt/maxCat*100)}%;background:linear-gradient(90deg,var(--acc),var(--acc2));border-radius:4px;"></div>
              </div>
            </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="clbl"><i class="fas fa-calendar"></i> ${t('compTitle')}</div>
        <div style="margin-top:10px;">
          ${monthArr.length<2?`<div style="text-align:center;padding:20px;color:var(--tx3);">Нужно больше данных (2+ месяца)</div>`:
            monthArr.map(([k,v])=>{
              const b=v.inc-v.exp; const plus=b>=0;
              return `<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--brd);">
                <span style="font-size:11px;color:var(--tx2);">${v.label}</span>
                <div style="display:flex;gap:10px;font-size:11px;">
                  <span style="color:var(--green);">↑${fmtAmt(v.inc)}</span>
                  <span style="color:var(--red);">↓${fmtAmt(v.exp)}</span>
                  <strong style="color:${plus?'var(--green)':'var(--red)'};">${plus?'+':''}${fmtAmt(b)}</strong>
                </div>
              </div>`;
            }).join('')}
        </div>
      </div>
    </div>`;
}

// ── GOALS TAB ──────────────────────────
function renderGoalsTab() {
  document.getElementById('content').innerHTML=`
    <div class="card" style="margin-bottom:14px;">
      <div class="clbl"><i class="fas fa-plus-circle"></i> ${t('newGoal')}</div>
      <div class="igrp" style="margin-top:9px;">
        <input class="finput" type="text" id="gName" placeholder="${t('goalNamePh')}"/>
        <input class="finput" type="number" id="gTarget" placeholder="${t('goalAmtPh')}" style="max-width:140px;"/>
        <button class="btn btn-primary" id="gAddBtn"><i class="fas fa-plus"></i> ${t('createGoal')}</button>
      </div>
    </div>
    <div class="card" style="margin-bottom:14px;">
      <div class="card-hdr"><div class="clbl"><i class="fas fa-bullseye"></i> ${t('myGoals')}</div><span style="font-size:11px;color:var(--tx3);">${DATA.goals.length}</span></div>
      <div id="goalsList"></div>
    </div>
    <div class="card">
      <div class="clbl"><i class="fas fa-route"></i> ${t('roadmap')}</div>
      <div id="roadmap" style="text-align:center;padding:14px;color:var(--tx3);font-size:13px;">${t('pickGoal')}</div>
    </div>`;
  document.getElementById('gAddBtn').addEventListener('click',()=>{
    addGoal(document.getElementById('gName').value.trim(),parseInt(document.getElementById('gTarget').value));
  });
  renderGoalsList();
}

function renderGoalsList() {
  const list=document.getElementById('goalsList'); if(!list) return;
  list.innerHTML=DATA.goals.map(g=>{
    const pct=Math.min(100,Math.round(g.saved/g.target*100));
    return `<div class="goal-item ${g.id===DATA.activeGoalId?'active':''}" data-id="${g.id}">
      <span class="g-emoji">${g.emoji}</span>
      <div class="g-info"><div class="g-name">${esc(g.name)}</div><div class="g-sub">${fmtAmt(g.saved)} / ${fmtAmt(g.target)}</div></div>
      <div class="g-bar"><div class="fill" style="width:${pct}%;"></div></div>
      <div class="g-pct">${pct}%</div>
      <button class="btn btn-primary btn-xs g-plus" data-id="${g.id}" title="+"><i class="fas fa-plus"></i></button>
      <button class="btn btn-outline btn-xs g-edit" data-id="${g.id}" title="✏️"><i class="fas fa-pen"></i></button>
      <button class="btn btn-danger btn-xs g-del" data-id="${g.id}" title="🗑"><i class="fas fa-times"></i></button>
    </div>`;
  }).join('')||`<div style="text-align:center;padding:18px;color:var(--tx3);">${t('noGoals')}</div>`;
  list.querySelectorAll('.goal-item').forEach(el=>{
    el.addEventListener('click',e=>{if(!e.target.closest('button')){DATA.activeGoalId=parseInt(el.dataset.id);saveData();renderGoalsList();}});
  });
  list.querySelectorAll('.g-plus').forEach(b=>{
    b.addEventListener('click',e=>{e.stopPropagation();const a=prompt(t('contribute'));if(a&&parseInt(a)>0)contributeGoal(parseInt(b.dataset.id),parseInt(a));});
  });
  list.querySelectorAll('.g-edit').forEach(b=>{
    b.addEventListener('click',e=>{
      e.stopPropagation();
      const g=DATA.goals.find(x=>x.id===parseInt(b.dataset.id)); if(!g) return;
      const n=prompt(t('renameGoal'),g.name); if(n&&n.trim()){g.name=n.trim();saveData();renderGoalsList();}
    });
  });
  list.querySelectorAll('.g-del').forEach(b=>{
    b.addEventListener('click',e=>{
      e.stopPropagation();
      if(!confirm(t('deleteGoal')))return;
      const gid=parseInt(b.dataset.id);
      DATA.goals=DATA.goals.filter(x=>x.id!==gid);
      if(DATA.activeGoalId===gid)DATA.activeGoalId=DATA.goals[0]?.id||null;
      saveData();renderGoalsList();renderHeader();
    });
  });
  renderRoadmap();
}

function renderRoadmap() {
  const g=DATA.goals.find(x=>x.id===DATA.activeGoalId);
  const d=document.getElementById('roadmap'); if(!d) return;
  if(!g){d.innerHTML=`🌟 ${t('pickGoal')}`;return;}
  const pct=Math.min(100,Math.round(g.saved/g.target*100));
  const steps=[t('start'),'25%','50%','75%',t('finish')];
  const cur=Math.min(4,Math.floor(pct/100*4));
  d.innerHTML=`<div style="text-align:center;">
    <div style="font-size:30px;">${g.emoji}</div>
    <div style="font-size:15px;font-weight:700;margin:5px 0;">${esc(g.name)}</div>
    <div style="font-size:12px;color:var(--tx3);">${fmtAmt(g.saved)} / ${fmtAmt(g.target)}</div>
    <div style="height:6px;background:var(--bg4);border-radius:4px;margin:10px 0;overflow:hidden;"><div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--acc),var(--acc2));border-radius:4px;transition:width .5s;"></div></div>
    <div style="font-size:28px;font-weight:900;color:var(--acc2);">${pct}%</div>
    <div style="display:flex;justify-content:center;gap:5px;margin-top:10px;flex-wrap:wrap;">
      ${steps.map((s,i)=>`<span style="padding:3px 10px;border-radius:20px;font-size:10px;font-weight:700;${i<cur?'background:var(--green);color:#fff;':i===cur?'background:var(--acc);color:#fff;':'background:var(--bg4);color:var(--tx3);'}">${s}</span>`).join('')}
    </div>
    ${pct>=100?`<div style="margin-top:10px;color:var(--green);font-size:13px;">${t('goalDone')}</div>`:''}
  </div>`;
}

// ── DEPOSITS TAB ───────────────────────
function renderDepositsTab() {
  if(!DATA.deposits) DATA.deposits=[];
  // Migrate old deposits: add currentAmount if missing
  DATA.deposits.forEach(d=>{ if(!d.currentAmount) d.currentAmount=d.amount; if(!d.history) d.history=[]; });

  const totAmt = DATA.deposits.reduce((s,d)=>s+(d.currentAmount||d.amount),0);
  const totInc = DATA.deposits.reduce((s,d)=>s+d.income,0);

  document.getElementById('content').innerHTML=`
    <div class="card" style="margin-bottom:14px;">
      <div class="clbl"><i class="fas fa-piggy-bank"></i> ${t('newDep')}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px;">
        <div class="fgrp"><label>${t('depName')}</label><input class="finput wf" type="text" id="dName" placeholder="${t('depName')}"/></div>
        <div class="fgrp"><label>${t('depAmt')}</label><input class="finput wf" type="number" id="dAmt" placeholder="100000"/></div>
        <div class="fgrp"><label>${t('depRate')}</label><input class="finput wf" type="number" id="dRate" placeholder="12" step="0.1"/></div>
        <div class="fgrp"><label>${t('depTerm')}</label><input class="finput wf" type="number" id="dMonths" placeholder="12" min="1" max="120"/></div>
      </div>
      <button class="btn btn-primary wf" id="dAddBtn"><i class="fas fa-plus"></i> ${t('addDep')}</button>
    </div>

    ${DATA.deposits.length ? `
    <div class="grid3" style="margin-bottom:14px;">
      <div class="card">
        <div class="clbl"><i class="fas fa-coins"></i> Всего на депозитах</div>
        <div style="font-size:24px;font-weight:800;color:var(--acc2);margin-top:6px;">${fmtAmt(totAmt)}</div>
      </div>
      <div class="card">
        <div class="clbl"><i class="fas fa-chart-line"></i> Ожидаемый доход</div>
        <div style="font-size:24px;font-weight:800;color:var(--green);margin-top:6px;">+${fmtAmt(totInc)}</div>
      </div>
      <div class="card">
        <div class="clbl"><i class="fas fa-piggy-bank"></i> Депозитов</div>
        <div style="font-size:24px;font-weight:800;color:var(--gold);margin-top:6px;">${DATA.deposits.length}</div>
      </div>
    </div>` : ''}

    <div class="card">
      <div class="card-hdr">
        <div class="clbl"><i class="fas fa-piggy-bank"></i> ${t('myDeps')}</div>
      </div>
      <div id="depList"></div>
    </div>`;

  document.getElementById('dAddBtn').addEventListener('click',()=>{
    addDeposit(
      document.getElementById('dName').value.trim(),
      parseFloat(document.getElementById('dAmt').value)||0,
      parseFloat(document.getElementById('dRate').value)||0,
      parseInt(document.getElementById('dMonths').value)||0
    );
  });

  const dlist = document.getElementById('depList');
  if(!DATA.deposits.length){
    dlist.innerHTML=`<div style="text-align:center;padding:24px;color:var(--tx3);"><i class="fas fa-piggy-bank" style="font-size:32px;opacity:.2;display:block;margin-bottom:8px;"></i>${t('noDeps')}</div>`;
    return;
  }

  dlist.innerHTML = DATA.deposits.map(d=>{
    const cur = d.currentAmount || d.amount;
    const end = new Date(d.createdAt+d.months*30*864e5).toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit',year:'numeric'});
    const daysLeft = Math.max(0, Math.ceil((d.createdAt+d.months*30*864e5 - Date.now())/864e5));
    const progress = Math.min(100, Math.round((Date.now()-d.createdAt)/(d.months*30*864e5)*100));
    const history = (d.history||[]).slice(-3).reverse();

    return `<div style="background:var(--bg3);border:1px solid var(--brd);border-radius:var(--r);margin-bottom:10px;overflow:hidden;">
      <!-- Header -->
      <div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:flex-start;">
        <div>
          <div style="font-size:14px;font-weight:700;margin-bottom:4px;">🏦 ${d.name}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span style="font-size:10px;background:var(--bg4);padding:2px 8px;border-radius:20px;color:var(--tx3);">${d.rate}% год</span>
            <span style="font-size:10px;background:var(--bg4);padding:2px 8px;border-radius:20px;color:var(--tx3);">${d.months} мес</span>
            <span style="font-size:10px;background:var(--bg4);padding:2px 8px;border-radius:20px;color:var(--tx3);">до ${end}</span>
            ${daysLeft > 0 ? `<span style="font-size:10px;background:rgba(245,158,11,.12);padding:2px 8px;border-radius:20px;color:var(--gold);">⏳ ${daysLeft} дн.</span>` : `<span style="font-size:10px;background:rgba(16,185,129,.12);padding:2px 8px;border-radius:20px;color:var(--green);">✅ Завершён</span>`}
          </div>
        </div>
        <button class="tx-del dep-del" data-id="${d.id}" style="margin-top:2px;"><i class="fas fa-times"></i></button>
      </div>

      <!-- Balance row -->
      <div style="display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--brd);border-bottom:1px solid var(--brd);">
        <div style="padding:11px 16px;border-right:1px solid var(--brd);">
          <div style="font-size:10px;color:var(--tx3);margin-bottom:3px;">Текущий баланс</div>
          <div style="font-size:18px;font-weight:800;color:var(--acc2);">${fmtAmt(cur)}</div>
        </div>
        <div style="padding:11px 16px;">
          <div style="font-size:10px;color:var(--tx3);margin-bottom:3px;">Ожид. доход</div>
          <div style="font-size:18px;font-weight:800;color:var(--green);">+${fmtAmt(d.income)}</div>
        </div>
      </div>

      <!-- Progress bar -->
      <div style="padding:8px 16px;border-bottom:1px solid var(--brd);">
        <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--tx3);margin-bottom:4px;">
          <span>Прогресс срока</span><span>${progress}%</span>
        </div>
        <div style="height:4px;background:var(--bg4);border-radius:4px;overflow:hidden;">
          <div style="height:100%;width:${progress}%;background:linear-gradient(90deg,var(--acc),var(--green));border-radius:4px;transition:width .5s;"></div>
        </div>
      </div>

      ${history.length ? `
      <!-- Recent history -->
      <div style="padding:8px 16px;border-bottom:1px solid var(--brd);">
        <div style="font-size:10px;color:var(--tx3);margin-bottom:6px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;">История операций</div>
        ${history.map(h=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;font-size:11px;">
          <div style="display:flex;align-items:center;gap:7px;">
            <span style="color:${h.type==='deposit'?'var(--green)':'var(--gold)'};">${h.type==='deposit'?'↑':'↓'}</span>
            <span style="color:var(--tx2);">${h.note||''}</span>
            <span style="color:var(--tx3);">${new Date(h.date).toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'})}</span>
          </div>
          <strong style="color:${h.type==='deposit'?'var(--green)':'var(--gold)'};">${h.type==='deposit'?'+':'-'}${fmtAmt(h.amount)}</strong>
        </div>`).join('')}
      </div>` : ''}

      <!-- Action buttons -->
      <div style="display:flex;gap:8px;padding:12px 16px;">
        <button class="btn btn-success btn-sm dep-add-btn" data-id="${d.id}" style="flex:1;justify-content:center;">
          <i class="fas fa-plus"></i> Пополнить
        </button>
        <button class="btn btn-warning btn-sm dep-withdraw-btn" data-id="${d.id}" style="flex:1;justify-content:center;">
          <i class="fas fa-minus"></i> Снять
        </button>
      </div>
    </div>`;
  }).join('');

  // Delete
  dlist.querySelectorAll('.dep-del').forEach(b=>{
    b.addEventListener('click',()=>{
      if(confirm(t('delDep'))){
        DATA.deposits=DATA.deposits.filter(d=>d.id!==parseInt(b.dataset.id));
        saveData(); renderDepositsTab();
      }
    });
  });

  // Add money
  dlist.querySelectorAll('.dep-add-btn').forEach(b=>{
    b.addEventListener('click',()=>{
      const dep = DATA.deposits.find(d=>d.id===parseInt(b.dataset.id)); if(!dep) return;
      const amtStr = prompt('💰 Сколько пополнить (₸)?');
      if(!amtStr) return;
      const amt = parseFloat(amtStr.replace(/\s/g,''));
      if(!amt||amt<=0){alert('Введите сумму больше 0');return;}
      const note = prompt('📝 Примечание (необязательно):') || 'Пополнение';
      depositToAccount(dep.id, amt, note);
    });
  });

  // Withdraw money
  dlist.querySelectorAll('.dep-withdraw-btn').forEach(b=>{
    b.addEventListener('click',()=>{
      const dep = DATA.deposits.find(d=>d.id===parseInt(b.dataset.id)); if(!dep) return;
      const cur = dep.currentAmount || dep.amount;
      const amtStr = prompt(`💸 Сколько снять? (доступно: ${fmtAmt(cur)})`);
      if(!amtStr) return;
      const amt = parseFloat(amtStr.replace(/\s/g,''));
      if(!amt||amt<=0){alert('Введите сумму больше 0');return;}
      const note = prompt('📝 Примечание (необязательно):') || 'Снятие';
      withdrawFromDeposit(dep.id, amt, note);
    });
  });
}

// ── GAMIFICATION TAB ───────────────────
function renderGamTab() {
  refreshDailyQuests();
  const ri=getRankInfo();
  const xpPct=ri.next?Math.min(100,Math.round(DATA.xp/ri.next.xp*100)):100;
  document.getElementById('content').innerHTML=`
    <div class="grid2" style="margin-bottom:14px;">
      <div class="card" style="text-align:center;">
        <div class="clbl" style="justify-content:center;"><i class="fas fa-crown"></i> Ранг</div>
        <div style="font-size:64px;margin:8px 0;">${ri.current.icon}</div>
        <div style="font-size:20px;font-weight:800;color:var(--gold);">${ri.current.name}</div>
        <div style="font-size:12px;color:var(--tx3);margin:5px 0;">XP: ${DATA.xp}${ri.next?` / ${ri.next.xp}`:''}</div>
        <div style="height:5px;background:var(--bg4);border-radius:4px;overflow:hidden;margin:7px 0;">
          <div style="height:100%;width:${xpPct}%;background:linear-gradient(90deg,var(--gold),#f97316);border-radius:4px;"></div>
        </div>
        ${ri.next?`<div style="font-size:11px;color:var(--tx3);">До ${ri.next.name}: ${ri.next.xp-DATA.xp} XP</div>`:'<div style="font-size:11px;color:var(--gold);">🌟 Максимум!</div>'}
      </div>
      <div class="card">
        <div class="card-hdr"><div class="clbl"><i class="fas fa-tasks"></i> ${t('quests')}</div><span style="font-size:11px;color:var(--tx3);">${DATA.quests.filter(q=>q.done).length}/${DATA.quests.length}</span></div>
        <div id="questList"></div>
      </div>
    </div>
    <div class="card">
      <div class="card-hdr"><div class="clbl"><i class="fas fa-trophy"></i> ${t('achievements')}</div><span style="font-size:11px;color:var(--tx3);">${Object.values(DATA.achievements).filter(v=>v).length}/9</span></div>
      <div class="ach-grid" id="achGrid"></div>
    </div>`;
  renderQuests(); renderAch();
}

function renderQuests() {
  const list=document.getElementById('questList'); if(!list) return;
  const now = new Date();
  const midnight = new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  const msLeft = midnight-now;
  const hLeft = Math.floor(msLeft/36e5);
  const mLeft = Math.floor((msLeft%36e5)/6e4);
  list.innerHTML=`
    <div style="display:flex;align-items:center;gap:6px;padding:7px 10px;background:rgba(6,182,212,.07);border:1px solid rgba(6,182,212,.2);border-radius:var(--rsm);margin-bottom:9px;font-size:11px;color:var(--cyan);">
      <i class="fas fa-clock"></i>
      <span>Обновятся через: <strong>${hLeft}ч ${mLeft}мин</strong></span>
      <span style="margin-left:auto;color:var(--tx3);">${DATA.quests.filter(q=>q.done).length}/${DATA.quests.length} выполнено</span>
    </div>`+
  DATA.quests.map(q=>`<div class="quest-item ${q.done?'done':''}">
    <span style="font-size:16px;">${q.done?'✅':'📌'}</span>
    <div style="flex:1;"><div class="q-title">${q.title}</div><div class="q-desc">${q.desc}</div></div>
    ${!q.done?`<button class="btn btn-primary btn-xs quest-btn" data-id="${q.id}">✓</button>`:''}
    <span class="q-xp">+${q.reward} XP</span>
  </div>`).join('');
  list.querySelectorAll('.quest-btn').forEach(b=>b.addEventListener('click',()=>completeQuest(parseInt(b.dataset.id))));
}

function renderAch() {
  const g=document.getElementById('achGrid'); if(!g) return;
  const list=[{key:'first_tx',icon:'🌟',name:'Первый шаг'},{key:'five_tx',icon:'📝',name:'5 записей'},{key:'ten_tx',icon:'📊',name:'10 записей'},
    {key:'first_goal',icon:'🎯',name:'Первая цель'},{key:'goal_50',icon:'🚀',name:'Полпути'},{key:'quest_master',icon:'⚡',name:'Мастер'},
    {key:'saver',icon:'💰',name:'Экономный'},{key:'level_5',icon:'⭐',name:'Уровень 5'},{key:'first_card',icon:'💳',name:'Карта'}];
  g.innerHTML=list.map(a=>`<div class="ach-item ${DATA.achievements[a.key]?'unlocked':''}"><span class="ach-icon">${a.icon}</span><span class="ach-name">${DATA.achievements[a.key]?a.name:'🔒'}</span></div>`).join('');
}

// ── AI TAB ─────────────────────────────
function renderAITab() {
  // AI tab is free during 30-day trial
  document.getElementById('content').innerHTML=`
    <div class="grid2" style="margin-bottom:14px;">
      <div class="card">
        <div class="card-hdr">
          <div class="clbl"><i class="fas fa-chart-line"></i> ${t('aiAnalysis')}</div>
          <button class="btn btn-primary btn-sm" id="refreshAI"><i class="fas fa-sync-alt"></i> ${t('refreshBtn')}</button>
        </div>
        <div id="aiAnalysisBox" style="margin-top:8px;min-height:80px;">
          <div style="display:flex;gap:5px;align-items:center;padding:14px;background:var(--bg3);border-radius:var(--r);">
            <div class="ai-dot"></div><div class="ai-dot"></div><div class="ai-dot"></div>
            <span style="font-size:12px;color:var(--tx3);margin-left:5px;">${t('aiLoading')}</span>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="clbl"><i class="fas fa-lightbulb"></i> Советы</div>
        <div id="aiTipsBox" style="margin-top:8px;">
          <div style="display:flex;gap:5px;padding:10px;"><div class="ai-dot"></div><div class="ai-dot"></div><div class="ai-dot"></div></div>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="clbl"><i class="fas fa-comments"></i> Финансовый консультант</div>
      <div style="font-size:11px;color:var(--tx3);margin:5px 0 10px;">Задайте любой вопрос о деньгах, накоплениях, инвестициях</div>
      <div id="aiTabMsgs" style="max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:10px;">
        <div class="ai-msg ai-msg-bot"><div class="ai-msg-bubble">Привет, ${CUR_USER.name}! 👋 ${t('aiGreet')}</div></div>
      </div>
      <div style="display:flex;gap:7px;">
        <input type="text" id="aiTabInp" style="flex:1;padding:9px 12px;background:var(--bg3);border:1px solid var(--brd2);border-radius:var(--r);font-family:Inter,sans-serif;font-size:12px;color:var(--tx);outline:none;" placeholder="${t('aiPh')}"/>
        <button class="btn btn-primary" id="aiTabSend"><i class="fas fa-paper-plane"></i></button>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:7px;">
        ${['Как накопить быстрее?','Где сократить расходы?','Советы по инвестициям','Анализ трат'].map(q=>`<button class="btn btn-outline btn-xs ai-q" data-q="${q}">${q}</button>`).join('')}
      </div>
    </div>`;

  runAnalysis(); loadTips();
  loadAIMemory().then(renderAIHistory);
  document.getElementById('refreshAI').addEventListener('click',runAnalysis);
  const doSend=()=>{
    const inp=document.getElementById('aiTabInp'); const msg=inp.value.trim(); if(!msg) return;
    appendTabMsg(msg,'user'); inp.value='';
    sendAI(msg,document.getElementById('aiTabMsgs'));
  };
  document.getElementById('aiTabSend').addEventListener('click',doSend);
  document.getElementById('aiTabInp').addEventListener('keydown',e=>{if(e.key==='Enter')doSend();});
  document.querySelectorAll('.ai-q').forEach(b=>b.addEventListener('click',()=>{document.getElementById('aiTabInp').value=b.dataset.q;doSend();}));
}

function appendTabMsg(text,role) {
  const msgs=document.getElementById('aiTabMsgs'); if(!msgs) return;
  const d=document.createElement('div'); d.className=`ai-msg ai-msg-${role==='user'?'user':'bot'}`;
  d.innerHTML=`<div class="ai-msg-bubble">${text}</div>`; msgs.appendChild(d); msgs.scrollTop=msgs.scrollHeight;
}

function buildCtx() {
  const inc=DATA.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const exp=DATA.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const cats={};
  DATA.transactions.filter(t=>t.type==='expense').forEach(t=>{cats[t.category]=(cats[t.category]||0)+t.amount;});
  const top=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>`${k}:${v.toLocaleString()}₸`).join(', ');
  const goals=DATA.goals.map(g=>`${g.name}:${Math.round(g.saved/g.target*100)}%`).join(', ');
  let dnaContext='Financial DNA: модуль анализа недоступен.';
  try {
    const dna=window.MYWAY_FINANCIAL_DNA_ENGINE?.analyze(DATA.transactions,{days:90});
    if(dna) {
      const dnaTop=dna.categories.slice(0,3).map(item=>`${item.name} ${Math.round(item.share*100)}% (${item.amount.toLocaleString()}₸)`).join(', ');
      const rate=dna.savingsRate===null?'нет данных':(dna.savingsRate*100).toFixed(1)+'%';
      dnaContext=`Financial DNA за 90 дней: операций ${dna.transactionCount}, активных дней ${dna.activeDays}, качество данных ${dna.dataQuality}; доходы ${dna.income.toLocaleString()}₸, расходы ${dna.expenses.toLocaleString()}₸, разница ${dna.net.toLocaleString()}₸, остаток от дохода ${rate}; основные категории: ${dnaTop||'нет данных'}. Паттерны: регулярность ${dna.patterns.activity}, баланс ${dna.patterns.savings}, концентрация расходов ${dna.patterns.concentration}. Анализируй только как записи пользователя, учитывай ограничения выборки.`;
    }
  } catch(error) { console.warn('[MY WAY] Financial DNA context unavailable.',error); }
  return `Пользователь: ${CUR_USER.name}. Доходы: ${inc.toLocaleString()}₸, Расходы: ${exp.toLocaleString()}₸, Баланс: ${(inc-exp).toLocaleString()}₸. Топ расходы: ${top||'нет'}. Карт: ${DATA.cards.length}. Цели: ${goals||'нет'}. Депозитов: ${DATA.deposits.length}. Уровень: ${DATA.level}, XP: ${DATA.xp}. ${dnaContext}`;
}

// AI is optional and must run through the authenticated server proxy.
// Never collect or persist provider API keys in browser storage.
async function aiCall(systemPrompt, userMsg, maxTokens=500) {
  if(!API_BASE || !getToken()) throw new Error(t('aiUnavailable'));
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),20000);
  try{
    const data = await apiFetch('/ai', {
      method:'POST',
      signal:controller.signal,
      body:JSON.stringify({system:systemPrompt,messages:[{role:'user',content:userMsg}],max_tokens:maxTokens})
    });
    if(data.error) throw new Error(data.error.message || 'AI service error');
    const answer=String(data.content?.[0]?.text||'').trim();
    if(!answer) throw new Error('AI вернул пустой ответ');
    return answer;
  } finally {
    clearTimeout(timer);
  }
}

async function runAnalysis() {
  const box=document.getElementById('aiAnalysisBox'); if(!box) return;
  box.innerHTML=`<div style="display:flex;gap:5px;padding:14px;background:var(--bg3);border-radius:var(--r);"><div class="ai-dot"></div><div class="ai-dot"></div><div class="ai-dot"></div><span style="font-size:12px;color:var(--tx3);margin-left:5px;">Анализирую...</span></div>`;
  const sys=`Ты помощник по финансовой грамотности MY WAY. Объясняй закономерности в данных, указывай ограничения выборки и предлагай нейтральные образовательные шаги. Не обещай доходность и не советуй покупать конкретные активы, брать кредит или раскрывать банковские данные. Язык: ${LANG==='kz'?'казахский':LANG==='en'?'английский':'русский'}. Формат: 3-4 коротких абзаца.`;
  try {
    const text=await aiCall(sys,`Сделай анализ:\n${buildCtx()}`);
    box.innerHTML=`<div class="ai-insights">${text.split('\n').filter(l=>l.trim()).map(l=>`<p>${esc(l)}</p>`).join('')}</div>`;
  } catch(e) {
    box.innerHTML=localAnalysis();
  }
}

async function loadTips() {
  const box=document.getElementById('aiTipsBox'); if(!box) return;
  const sys=`Ты помощник по финансовой грамотности. Дай 4 нейтральных образовательных совета по планированию бюджета и пониманию расходов. Не обещай доходность и не советуй конкретные инвестиции или кредиты. Каждый совет — одно короткое предложение с эмодзи. Язык: ${LANG==='kz'?'казахский':LANG==='en'?'английский':'русский'}.`;
  try {
    const text=await aiCall(sys,`Советы для: ${buildCtx()}`);
    const tips=text.split('\n').filter(l=>l.trim()).slice(0,5);
    box.innerHTML=tips.map(t=>`<div style="padding:8px 10px;border-radius:var(--r);background:var(--bg3);border:1px solid var(--brd);margin-bottom:5px;font-size:12px;line-height:1.5;">${esc(t)}</div>`).join('');
  } catch(e) {
    box.innerHTML=localTips().map(t=>`<div style="padding:8px 10px;border-radius:var(--r);background:var(--bg3);border:1px solid var(--brd);margin-bottom:5px;font-size:12px;line-height:1.5;">${t}</div>`).join('');
  }
}

function localAnalysis() {
  const inc=DATA.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const exp=DATA.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const count=DATA.transactions.length, goalCount=DATA.goals.length;
  const save=inc>0?Math.round((inc-exp)/inc*100):null;
  const copy={
    ru:{rate:'Доля остатка от учтённых доходов',noRate:'Недостаточно данных о доходах для расчёта доли сбережений.',tx:'Операций в журнале',goals:'Финансовых целей',note:'Расчёт основан только на данных, которые вы внесли.'},
    kz:{rate:'Енгізілген кірістерден қалған үлес',noRate:'Жинақ үлесін есептеу үшін кіріс деректері жеткіліксіз.',tx:'Журналдағы операциялар',goals:'Қаржылық мақсаттар',note:'Есеп тек өзіңіз енгізген деректерге негізделген.'},
    en:{rate:'Share remaining from recorded income',noRate:'There is not enough income data to calculate a savings share.',tx:'Recorded transactions',goals:'Financial goals',note:'This calculation uses only the data you entered.'}
  }[LANG]||{rate:'Recorded income balance share',noRate:'Not enough income data to calculate a savings share.',tx:'Recorded transactions',goals:'Financial goals',note:'Based only on the data you entered.'};
  return `<div class="ai-insights"><p>💡 <strong>${copy.rate}:</strong> ${save===null?copy.noRate:save+'%'}</p><p>📊 <strong>${copy.tx}:</strong> ${count}</p><p>🎯 <strong>${copy.goals}:</strong> ${goalCount}</p><p class="muted-note">${copy.note}</p></div>`;
}

function localTips() {
  const inc=DATA.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const exp=DATA.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const goal=DATA.goals[0], left=goal?fmtAmt(Math.max(0,goal.target-goal.saved)):'';
  const copy={
    ru:[`💰 Сравнивайте планируемые расходы с реально учтёнными доходами.`,`📱 Раз в месяц проверяйте, какими подписками вы действительно пользуетесь.`,goal?`🎯 До цели «${esc(goal.name)}» осталось ${left}.`:'🎯 Создайте цель с конкретной суммой и сроком.',`📊 Учтённый баланс: ${fmtAmt(inc-exp)}. Проверьте, все ли операции внесены.`],
    kz:[`💰 Жоспарланған шығындарды тіркелген кірістермен салыстырыңыз.`,`📱 Ай сайын шынымен қолданатын жазылымдарыңызды тексеріңіз.`,goal?`🎯 «${esc(goal.name)}» мақсатына ${left} қалды.`:'🎯 Нақты сомасы мен мерзімі бар мақсат қойыңыз.',`📊 Есептелген баланс: ${fmtAmt(inc-exp)}. Барлық операция енгізілгенін тексеріңіз.`],
    en:[`💰 Compare planned spending with the income you have recorded.`,`📱 Review monthly subscriptions and keep track of the ones you use.`,goal?`🎯 ${left} remains toward “${esc(goal.name)}”.`:'🎯 Set a goal with a clear amount and timeline.',`📊 Recorded balance: ${fmtAmt(inc-exp)}. Check whether all transactions are included.`]
  };
  return copy[LANG]||copy.ru;
}

// ── AI CHAT BUBBLE ─────────────────────
let _hist=[];
let _memoryLoaded=false;

async function loadAIMemory() {
  if(_memoryLoaded) return;
  let loaded=false;
  if(getToken() && API_BASE) {
    try {
      const data=await apiFetch('/assistant/memory');
      if(Array.isArray(data.history)){_hist=data.history.slice(-80);loaded=true;}
    } catch (_) { /* Use the account data fallback below. */ }
  }
  if(!loaded && Array.isArray(DATA?.aiChatHistory)) _hist=DATA.aiChatHistory.slice(-80);
  if(!loaded && !_hist.length) {
    try { _hist=JSON.parse(localStorage.getItem('mw_ai_memory_'+(getSession()||'guest'))||'[]').slice(-80); } catch (_) { _hist=[]; }
  }
  _memoryLoaded=true;
  renderAIHistory();
}

function renderAIHistory() {
  const containers=[document.getElementById('aiMessages'),document.getElementById('aiTabMsgs')].filter(Boolean);
  containers.forEach(container=>{
    container.innerHTML='';
    if(!_hist.length){
      const d=document.createElement('div');d.className='ai-msg ai-msg-bot';
      const b=document.createElement('div');b.className='ai-msg-bubble';b.textContent=t('aiGreet');
      d.appendChild(b);container.appendChild(d);
    }else{
      _hist.slice(-40).forEach(item=>{
        const d=document.createElement('div');d.className='ai-msg ai-msg-'+(item.role==='user'?'user':'bot');
        const b=document.createElement('div');b.className='ai-msg-bubble';b.textContent=String(item.content||'');
        d.appendChild(b);container.appendChild(d);
      });
    }
    container.scrollTop=container.scrollHeight;
  });
}

async function saveAIMemory() {
  _hist=_hist.slice(-80);
  try { localStorage.setItem('mw_ai_memory_'+(getSession()||'guest'),JSON.stringify(_hist)); } catch (_) {}
  if(DATA && CUR_USER){
    DATA.aiChatHistory=_hist.slice(-80);
    saveData();
  }
  if(!getToken() || !API_BASE) return;
  apiFetch('/assistant/memory',{method:'PUT',body:JSON.stringify({history:_hist})})
    .catch(()=>{/* Account DATA and local cache remain the durable fallback. */});
}

async function clearAIMemory() {
  _hist=[];
  try { localStorage.removeItem('mw_ai_memory_'+(getSession()||'guest')); } catch (_) {}
  if(getToken() && API_BASE) {
    try { await apiFetch('/assistant/memory/clear',{method:'POST',body:'{}'}); } catch (_) {}
  }
  const box=document.getElementById('aiMessages');
  if(box) box.innerHTML='';
  const d=document.createElement('div'); d.className='ai-msg ai-msg-bot';
  const b=document.createElement('div'); b.className='ai-msg-bubble';
  b.textContent=LANG==='kz'?'Жеке жады тазартылды.':LANG==='en'?'Personal memory cleared.':'Личная память очищена.';
  d.appendChild(b); if(box) box.appendChild(d);
}


function initAIChat() {
  const win=document.getElementById('aiWindow');
  const tog=document.getElementById('aiToggle');
  const cls=document.getElementById('aiClose');
  const memoryClear=document.getElementById('aiMemoryClear');
  const send=document.getElementById('aiSend');
  const inp=document.getElementById('aiInput');
  const msgs=document.getElementById('aiMessages');
  if(!tog) return;
  loadAIMemory();
  if(win) win.style.display='none';
  document.getElementById('aiChat').classList.remove('hidden');

  // Update greeting in chat lang
  if(msgs&&msgs.children.length===0){
    const d=document.createElement('div'); d.className='ai-msg ai-msg-bot';
    d.innerHTML=`<div class="ai-msg-bubble">${t('aiGreet')}</div>`; msgs.appendChild(d);
  }
  if(document.getElementById('aiWinName')) document.getElementById('aiWinName').textContent=t('aiTitle');
  if(inp) inp.placeholder=t('aiPh');

  tog.addEventListener('click',()=>{
    if(!win) return;
    const show=win.style.display!=='flex';
    win.style.display=show?'flex':'none';
    if(show)win.style.flexDirection='column';
  });
  if(cls) cls.addEventListener('click',()=>{if(win)win.style.display='none';});
  if(memoryClear) memoryClear.addEventListener('click',()=>{
    if(confirm(LANG==='kz'?'Жеке AI жадын тазалайсыз ба?':LANG==='en'?'Clear personal AI memory?':'Очистить личную память ИИ?')) clearAIMemory();
  });

  const doSend=()=>{
    const msg=inp.value.trim(); if(!msg) return; inp.value='';
    const d=document.createElement('div'); d.className='ai-msg ai-msg-user';
    const bubble=document.createElement('div'); bubble.className='ai-msg-bubble'; bubble.textContent=msg;
    d.appendChild(bubble); msgs.appendChild(d); msgs.scrollTop=msgs.scrollHeight;
    sendAI(msg,msgs);
  };
  send.addEventListener('click',doSend);
  inp.addEventListener('keydown',e=>{if(e.key==='Enter')doSend();});
}

let _myWayLocalEngine = null;
let _myWayLocalEnginePromise = null;
let _myWayAIUnloadTimer = null;
let _myWayAIRequestActive = false;

function scheduleMyWayAIUnload() {
  clearTimeout(_myWayAIUnloadTimer);
  _myWayAIUnloadTimer = setTimeout(async () => {
    if (!_myWayLocalEngine || _myWayAIRequestActive) return;
    const engine = _myWayLocalEngine;
    _myWayLocalEngine = null;
    _myWayLocalEnginePromise = null;
    try {
      await engine.unload();
      setMyWayAIStatus(LANG === 'kz' ? 'AI жады босатылды · келесі сұрақта қайта жүктеледі' : LANG === 'en' ? 'AI memory released · reloads on next question' : 'Память ИИ освобождена · загрузится при следующем вопросе');
    } catch (error) {
      console.warn('[MY WAY AI unload]', error);
    }
  }, 900000); // Keep the local model warm between questions; unload only after 15 minutes idle.
}

function setMyWayAIStatus(message) {
  const node = document.getElementById('aiModelStatus');
  if (node) node.textContent = message;
}

async function getMyWayLocalEngine() {
  if (_myWayLocalEngine) return _myWayLocalEngine;
  if (_myWayLocalEnginePromise) return _myWayLocalEnginePromise;
  if (!navigator.gpu) {
    throw new Error(LANG === 'kz'
      ? 'Бұл браузерде WebGPU қолжетімсіз. AI үшін WebGPU қолдайтын браузер мен құрылғы қажет.'
      : LANG === 'en'
        ? 'WebGPU is unavailable in this browser or device. A WebGPU-capable browser and device are required.'
        : 'На этом устройстве или в браузере недоступен WebGPU. Для локального ИИ нужен совместимый браузер и графический процессор.');
  }
  _myWayLocalEnginePromise = (async () => {
    setMyWayAIStatus(LANG === 'kz' ? 'AI моделі жүктелуде…' : LANG === 'en' ? 'Loading local AI model…' : 'Загрузка локальной модели ИИ…');
    const webllm = await import('https://esm.run/@mlc-ai/web-llm');
    const modelId = 'Qwen2.5-0.5B-Instruct-q4f16_1-MLC';
    const engine = await webllm.CreateMLCEngine(modelId, {
      initProgressCallback: (report) => {
        const pct = Number.isFinite(report.progress) ? Math.round(report.progress * 100) : 0;
        const detail = report.text || '';
        setMyWayAIStatus((LANG === 'kz' ? 'AI жүктелуде ' : LANG === 'en' ? 'Loading AI ' : 'Загрузка ИИ ') + pct + '%' + (detail ? ' · ' + detail : ''));
      }
    });
    _myWayLocalEngine = engine;
    setMyWayAIStatus(LANG === 'kz' ? 'Жергілікті AI дайын' : LANG === 'en' ? 'Local AI ready' : 'Локальный ИИ готов');
    return engine;
  })().catch(error => {
    _myWayLocalEnginePromise = null;
    setMyWayAIStatus(LANG === 'kz' ? 'AI іске қосылмады' : LANG === 'en' ? 'AI could not start' : 'ИИ не удалось запустить');
    throw error;
  });
  return _myWayLocalEnginePromise;
}

async function sendAI(userMsg, container) {
  // Queue messages from the two MY WAY chat surfaces instead of silently dropping one.
  while (_myWayAIRequestActive) await new Promise(resolve=>setTimeout(resolve,120));
  _myWayAIRequestActive = true;
  clearTimeout(_myWayAIUnloadTimer);
  const typing=document.createElement('div');
  typing.className='ai-msg ai-msg-bot';
  typing.innerHTML='<div class="ai-typing"><div class="ai-dot"></div><div class="ai-dot"></div><div class="ai-dot"></div></div>';
  container.appendChild(typing); container.scrollTop=container.scrollHeight;
  try {
    await loadAIMemory();
    const previousHistory=_hist.slice(-6);
    _hist.push({role:'user',content:userMsg});
    await saveAIMemory();
    const context = buildCtx();
    const system = [
      'Ты — MY WAY, персональный финансовый помощник и наставник пользователя.',
      'Отвечай на языке вопроса: русском, казахском или английском.',
      'Используй финансовый контекст только для персонализации; не выдумывай данные.',
      'Объясняй понятно, практично и кратко. Если данных недостаточно — уточни.',
      'Не обещай доходность и не подталкивай к кредитам, покупкам или инвестициям.',
      'Никогда не проси пароли, PIN, одноразовые коды, полные номера карт или банковские логины.',
      'Финансовый контекст: ' + String(context || 'не предоставлен').slice(0, 1600)
    ].join('\\n');
    let reply='';
    // Prefer the authenticated server AI for faster replies; use local WebGPU as fallback.
    if(API_BASE && getToken()){
      try{
        reply=String(await aiCall(system,userMsg,320)||'').trim();
      }catch(serverError){
        console.warn('[MY WAY AI server fallback]',serverError);
      }
    }
    if(!reply){
      const engine = await getMyWayLocalEngine();
      const response = await engine.chat.completions.create({
        messages: [
          {role:'system', content:system},
          ...previousHistory.map(item => ({role:item.role, content:String(item.content).slice(0,500)})),
          {role:'user', content:userMsg.slice(0,1200)}
        ],
        temperature:0.5,
        max_tokens:280
      });
      reply=String(response.choices?.[0]?.message?.content||'').trim();
    }
    if(!reply) throw new Error(LANG==='kz' ? 'ЖИ бос жауап қайтарды.' : LANG==='en' ? 'The AI returned an empty response.' : 'ИИ вернул пустой ответ.');
    _hist.push({role:'assistant',content:reply});
    saveAIMemory();
    typing.remove();
    const d=document.createElement('div'); d.className='ai-msg ai-msg-bot';
    const bubble=document.createElement('div'); bubble.className='ai-msg-bubble'; bubble.textContent=reply;
    d.appendChild(bubble); container.appendChild(d); container.scrollTop=container.scrollHeight;
  } catch(error) {
    console.error('[MY WAY local AI]', error);
    typing.remove();
    const d=document.createElement('div'); d.className='ai-msg ai-msg-bot';
    const bubble=document.createElement('div'); bubble.className='ai-msg-bubble';
    const fallback = localAIReply(userMsg);
    _hist.push({role:'assistant',content:fallback});
    saveAIMemory();
    const note = LANG==='kz'
      ? 'Жергілікті қаржылық режим қосылды. Бұл режим енгізілген деректер бойынша есептейді, бірақ толық тілдік модель емес.'
      : LANG==='en'
        ? 'Local finance mode is active. It calculates from your recorded data but is not a full language model.'
        : 'Включён локальный финансовый режим. Он считает по внесённым данным, но не является полноценной языковой моделью.';
    setMyWayAIStatus(LANG==='kz' ? 'Жергілікті қаржылық режим' : LANG==='en' ? 'Local finance mode' : 'Локальный финансовый режим');
    bubble.textContent = fallback + '\n\n' + note;
    d.appendChild(bubble); container.appendChild(d); container.scrollTop=container.scrollHeight;
  } finally {
    _myWayAIRequestActive = false;
    if (_myWayLocalEngine) scheduleMyWayAIUnload();
  }
}
function localAIReply(msg) {
  const transactions = Array.isArray(DATA.transactions) ? DATA.transactions : [];
  const goals = Array.isArray(DATA.goals) ? DATA.goals : [];
  const low = String(msg || "").toLowerCase().replace(/ё/g, "е");
  const lang = LANG || "ru";
  const is = (...words) => words.some(w => low.includes(w));
  const money = value => fmtAmt(Number(value) || 0);
  const num = value => Number(value) || 0;
  const incomes = transactions.filter(x => x.type === "income");
  const expenses = transactions.filter(x => x.type === "expense");
  const inc = incomes.reduce((sum, x) => sum + num(x.amount), 0);
  const exp = expenses.reduce((sum, x) => sum + num(x.amount), 0);
  const balance = inc - exp;
  const goal = goals.find(g => num(g.target) > 0) || goals[0];
  const remaining = goal ? Math.max(0, num(goal.target) - num(goal.saved)) : 0;
  const progress = goal && num(goal.target) > 0 ? Math.min(100, Math.round(num(goal.saved) / num(goal.target) * 100)) : 0;
  const categories = {};
  expenses.forEach(x => {
    const name = String(x.category || x.cat || (lang === "kz" ? "Басқа" : lang === "en" ? "Other" : "Прочее"));
    categories[name] = (categories[name] || 0) + num(x.amount);
  });
  const topCategories = Object.entries(categories).sort((a,b) => b[1] - a[1]).slice(0,3);
  const categorySummary = topCategories.length
    ? topCategories.map(([name, amount]) => name + " — " + money(amount)).join("; ")
    : "";
  const pct = inc > 0 ? Math.round(balance / inc * 100) : null;
  const monthsMatch = low.match(/(\d+)\s*(?:мес|месяц|ай|month)/i);
  const months = monthsMatch ? Math.max(1, Number(monthsMatch[1])) : 0;
  const amountMatch = low.match(/(\d[\d\s]*(?:[.,]\d{1,2})?)/);
  const askedAmount = amountMatch ? Number(amountMatch[1].replace(/\s/g,"").replace(",", ".")) : 0;

  const text = {
    ru: {
      intro: "Я работаю в локальном режиме MY WAY: анализирую внесённые операции и помогаю с финансовыми расчётами. Могу ошибаться в понимании свободного текста — если вопрос неоднозначный, уточню.",
      budget: "По всем операциям, которые сейчас внесены в MY WAY:\n• Доходы: " + money(inc) + "\n• Расходы: " + money(exp) + "\n• Разница: " + money(balance) + (pct === null ? "\nПока нет данных о доходах для расчёта процента остатка." : "\nОстаток относительно внесённых доходов: " + pct + "%.") + "\n\nЭто сумма всех доступных записей, а не обязательно статистика за текущий месяц. Проверь даты операций.",
      savings: "Чтобы накопить без риска для необходимых расходов, сначала определи реальный свободный остаток после обязательных платежей. " + (goal ? "Текущая цель «" + goal.name + "»: " + money(goal.saved) + " из " + money(goal.target) + " (" + progress + "%). Осталось " + money(remaining) + "." : "У тебя пока нет цели с суммой в разделе «Цели».") + " Выбери посильный взнос и пересматривай его, если меняются доходы или расходы.",
      goal: goal ? "Твоя цель «" + goal.name + "»:\n• Накоплено: " + money(goal.saved) + "\n• Нужно всего: " + money(goal.target) + "\n• Осталось: " + money(remaining) + "\n• Выполнено: " + progress + "%" : "В разделе «Цели» пока нет цели с суммой. Добавь название и целевую сумму — тогда я смогу считать прогресс и остаток.",
      spending: "Всего внесено расходов: " + money(exp) + "." + (categorySummary ? "\nСамые крупные категории:\n• " + categorySummary.replace(/; /g, "\n• ") : "\nПока недостаточно данных по категориям.") + "\n\nСравни расходы за одинаковый период. Не урезай необходимые траты на здоровье, питание и безопасность.",
      inflation: "Инфляция — это общий рост цен, из-за которого одинаковая сумма со временем покупает меньше. Для оценки реальной доходности вычитай влияние инфляции и учитывай комиссии, налоги, срок и риск. Будущую доходность нельзя гарантировать.",
      credit: "Перед любым кредитным обязательством важно понять полную сумму выплат, ставку, срок, комиссии, штрафы и условия досрочного погашения. Проверь, останутся ли средства на обязательные расходы. Не подписывай непонятные условия — попроси надёжного взрослого или независимого специалиста помочь их разобрать.",
      safety: "Никому не сообщай PIN, пароль и одноразовые коды. Не открывай неожиданные ссылки и не устанавливай приложения по просьбе незнакомцев. Для связи с банком самостоятельно открой официальное приложение или используй номер с официального сайта.",
      invest: "Инвестиции могут привести к потере части вложенных денег. Перед изучением инструментов разберись в риске, диверсификации, ликвидности, комиссиях и сроке. Не используй заёмные деньги или средства, необходимые для повседневной жизни. Это объяснение, а не рекомендация покупать актив.",
      help: "Могу помочь с такими задачами:\n• разобрать доходы и расходы;\n• найти самые крупные категории трат;\n• посчитать прогресс финансовой цели;\n• рассчитать регулярный взнос для накоплений;\n• объяснить инфляцию, кредиты и финансовую безопасность.\n\nНапиши вопрос обычными словами — например: «Сколько нужно откладывать, чтобы накопить 50 000 за 5 месяцев?»"
    },
    kz: {
      intro: "Мен MY WAY жергілікті режимінде жұмыс істеймін: енгізілген операцияларды талдап, қаржылық есептеулерге көмектесемін. Сұрақ түсініксіз болса, нақтылаймын.",
      budget: "MY WAY жүйесіне енгізілген барлық операция бойынша:\n• Кіріс: " + money(inc) + "\n• Шығыс: " + money(exp) + "\n• Айырма: " + money(balance) + (pct === null ? "\nПайызды есептеу үшін кіріс дерегі жеткіліксіз." : "\nКіріске қатысты қалдық: " + pct + "%.") + "\n\nБұл барлық енгізілген жазбалардың жиынтығы, тек ағымдағы ай емес. Операциялардың күндерін тексер.",
      savings: "Жинақ бастамас бұрын міндетті төлемдерден кейін нақты қанша ақша қалатынын есепте. " + (goal ? "Қазіргі мақсатың «" + goal.name + "»: " + money(goal.saved) + " / " + money(goal.target) + " (" + progress + "%). Қалғаны: " + money(remaining) + "." : "Әзірге «Мақсаттар» бөлімінде сомасы көрсетілген мақсат жоқ.") + " Қажетті шығындарға арналған ақшаны жинаққа қоспа.",
      goal: goal ? "«" + goal.name + "» мақсаты:\n• Жиналды: " + money(goal.saved) + "\n• Мақсат сомасы: " + money(goal.target) + "\n• Қалды: " + money(remaining) + "\n• Орындалды: " + progress + "%" : "«Мақсаттар» бөлімінде сомасы бар мақсат жоқ. Атауы мен қажетті соманы енгіз — прогресті есептей аламын.",
      spending: "Енгізілген шығын: " + money(exp) + "." + (categorySummary ? "\nЕң үлкен шығын санаттары:\n• " + categorySummary.replace(/; /g, "\n• ") : "\nСанаттар бойынша дерек жеткіліксіз.") + "\n\nБірдей кезеңдерді салыстыр. Денсаулық пен негізгі қажеттіліктерге зиян келтіретін үнем жасама.",
      inflation: "Инфляция — бағалардың жалпы өсуі, соның салдарынан ақшаға сатып алуға болатын тауар азаяды. Қаржы құралдарын салыстырғанда инфляцияны, комиссияны, салықты, мерзім мен тәуекелді ескер.",
      credit: "Несие алдында толық төлем сомасын, мөлшерлемені, мерзімді, комиссияны, айыппұлды және мерзімінен бұрын өтеу шарттарын түсін. Міндетті шығындарға ақша қалатынын тексер. Түсініксіз шартқа қол қойма.",
      safety: "PIN, құпиясөз және бір реттік кодтарды ешкімге берме. Күмәнді сілтемелерді ашпа. Банкке тек ресми қосымша немесе ресми сайттағы байланыс арқылы хабарлас.",
      invest: "Инвестицияда ақша жоғалту қаупі бар. Тәуекел, әртараптандыру, өтімділік, комиссия және мерзімді зертте. Қарызға алынған немесе күнделікті қажет ақшаны салма.",
      help: "Мына сұрақтар бойынша көмектесе аламын:\n• кіріс пен шығысты талдау;\n• ең үлкен шығын санаттарын табу;\n• мақсаттың орындалуын есептеу;\n• жинақ жарнасын есептеу;\n• инфляция, несие және қаржылық қауіпсіздікті түсіндіру.\n\nСұрағыңды еркін түрде жаз."
    },
    en: {
      intro: "I'm running MY WAY's local assistant mode. I can analyze recorded transactions and do finance calculations. If a question is ambiguous, I'll ask for clarification.",
      budget: "Across all transactions currently recorded in MY WAY:\n• Income: " + money(inc) + "\n• Expenses: " + money(exp) + "\n• Difference: " + money(balance) + (pct === null ? "\nThere is not enough income data to calculate a remaining percentage." : "\nRemaining share of recorded income: " + pct + "%.") + "\n\nThis includes all available records, not necessarily only this month. Check transaction dates.",
      savings: "First calculate what remains after essential bills. " + (goal ? "Your current goal, “" + goal.name + "”: " + money(goal.saved) + " of " + money(goal.target) + " (" + progress + "%). Remaining: " + money(remaining) + "." : "You have no goal with a target amount recorded yet.") + " Choose a contribution that does not affect essential spending.",
      goal: goal ? "Your goal, “" + goal.name + "”:\n• Saved: " + money(goal.saved) + "\n• Target: " + money(goal.target) + "\n• Remaining: " + money(remaining) + "\n• Complete: " + progress + "%" : "There is no goal with a target amount yet. Add a name and target in Goals so I can track progress.",
      spending: "Recorded expenses total " + money(exp) + "." + (categorySummary ? "\nLargest categories:\n• " + categorySummary.replace(/; /g, "\n• ") : "\nThere is not enough category data yet.") + "\n\nCompare the same time period and do not cut essential health, food, or safety spending.",
      inflation: "Inflation is a general rise in prices, reducing what the same amount of money can buy. Consider inflation, fees, taxes, time horizon, and risk when comparing financial options. Future returns are uncertain.",
      credit: "Before taking on credit, understand the total repayment amount, rate, term, fees, penalties, and early repayment rules. Check that essentials remain affordable. Do not sign terms you do not understand.",
      safety: "Never share your PIN, password, or one-time codes. Avoid unexpected links and apps suggested by strangers. Contact your bank only through its official app or independently verified details.",
      invest: "Investing can result in losing money. Learn about risk, diversification, liquidity, fees, and time horizon. Do not use borrowed or essential living money. This is educational information, not a recommendation to buy an asset.",
      help: "I can help you:\n• review recorded income and expenses;\n• find your largest spending categories;\n• calculate goal progress;\n• calculate a regular savings contribution;\n• explain inflation, credit, and financial safety.\n\nAsk in your own words."
    }
  };
  const c = text[lang] || text.ru;

  if (is("привет","здравств","hello","hi","сәлем","салем")) return c.intro;
  if (is("бюдж","баланс","доход","кіріс","бюджет","budget","income","balance")) return c.budget;
  if (is("цель","мақсат","goal","progress","прогресс")) return c.goal;
  if (is("расход","трат","покуп","подпис","шығын","spend","expense","категор")) return c.spending;
  if (is("накоп","сберег","откладыв","жина","save","saving")) {
    if (askedAmount > 0 && months > 0) {
      const contribution = askedAmount / months;
      if (lang === "kz") return months + " айда " + money(askedAmount) + " жинау үшін ай сайын шамамен " + money(contribution) + " жинау керек. Бұл есеп пайызсыз және қосымша шығынсыз жасалды. Міндетті төлемдерден кейін мұндай жарна қолжетімді екеніне көз жеткіз.";
      if (lang === "en") return "To save " + money(askedAmount) + " in " + months + " months, you would need to set aside about " + money(contribution) + " per month, assuming no interest or extra fees. Make sure this fits after essential expenses.";
      return "Чтобы накопить " + money(askedAmount) + " за " + months + " мес., нужно откладывать примерно " + money(contribution) + " в месяц. Расчёт без процентов и дополнительных расходов. Сначала проверь, что такая сумма остаётся после обязательных платежей.";
    }
    if (goal && months > 0) {
      const contribution = remaining / months;
      return lang === "en"
        ? "To reach “" + goal.name + "” in " + months + " months, the simple estimate is " + money(contribution) + " per month, assuming no interest or fees. Check that it is affordable after essentials."
        : lang === "kz"
          ? "«" + goal.name + "» мақсатына " + months + " айда жету үшін ай сайын шамамен " + money(contribution) + " жинау керек. Есеп пайызсыз жасалды; қажетті шығындарды ескер."
          : "Чтобы достичь цели «" + goal.name + "» за " + months + " мес., нужно откладывать примерно " + money(contribution) + " в месяц. Расчёт без процентов; проверь, что сумма посильна после обязательных расходов.";
    }
    return c.savings;
  }
  if (is("инфляц","inflation")) return c.inflation;
  if (is("кредит","заем","займ","loan","credit")) return c.credit;
  if (is("мошен","безопас","код из","sms","скам","scam","қауіпсіз","қауiп")) return c.safety;
  if (is("инвест","invest","акци","облигац")) return c.invest;
  return c.help;
}

// ── WISDOM TIPS TAB ────────────────────
function renderTipsTab() {
  const wisdomByLang = {
    ru:[
      {person:'Warren Buffett',emoji:'🧓',title:'Долгосрочное мышление',tip:'Оценивайте не только цену, но и понятную вам ценность.',detail:'Изучайте основы и риски прежде, чем принимать финансовые решения.'},
      {person:'Robert Kiyosaki',emoji:'📚',title:'Активы и обязательства',tip:'Разделяйте то, что может приносить доход, и то, что требует регулярных расходов.',detail:'Учитывайте обслуживание, комиссии и возможные изменения стоимости.'},
      {person:'Dave Ramsey',emoji:'💰',title:'План погашения',tip:'Составьте список обязательств и сравните варианты их погашения.',detail:'Учитывайте процент, срок, комиссии и минимальный платёж.'},
      {person:'Tony Robbins',emoji:'🚀',title:'Сначала план',tip:'Заранее распределяйте доход между расходами, целями и резервом.',detail:'План помогает не принимать финансовые решения в спешке.'},
      {person:'Benjamin Graham',emoji:'📈',title:'Запас прочности',tip:'Не принимайте решение, основываясь только на оптимистичном сценарии.',detail:'Проверьте, что произойдёт при снижении дохода или росте расходов.'},
      {person:'Nassim Taleb',emoji:'🦢',title:'Резерв на неожиданное',tip:'Планируйте запас для непредвиденных расходов.',detail:'Размер резерва зависит от стабильности дохода и обязательных платежей.'},
      {person:'Charlie Munger',emoji:'🧠',title:'Сила привычек',tip:'Небольшие регулярные действия помогают поддерживать финансовый порядок.',detail:'Проверяйте бюджет регулярно, а не только в конце месяца.'},
      {person:'Peter Lynch',emoji:'🔍',title:'Понимание продукта',tip:'Не используйте финансовый инструмент, пока не понимаете, как он работает.',detail:'Изучайте устройство продукта, возможные риски и комиссии.'}
    ],
    kz:[
      {person:'Warren Buffett',emoji:'🧓',title:'Ұзақ мерзімді ойлау',tip:'Тек бағаны емес, өзіңіз түсінетін құндылықты да бағалаңыз.',detail:'Қаржылық шешім қабылдамас бұрын негіздер мен тәуекелдерді зерттеңіз.'},
      {person:'Robert Kiyosaki',emoji:'📚',title:'Активтер мен міндеттемелер',tip:'Табыс әкелуі мүмкін нәрселерді тұрақты шығын талап ететін нәрселерден ажыратыңыз.',detail:'Қызмет көрсету шығындарын, комиссияларды және бағаның өзгеруін ескеріңіз.'},
      {person:'Dave Ramsey',emoji:'💰',title:'Қарызды өтеу жоспары',tip:'Міндеттемелер тізімін жасап, өтеу нұсқаларын салыстырыңыз.',detail:'Пайызды, мерзімді, комиссияны және ең төменгі төлемді ескеріңіз.'},
      {person:'Tony Robbins',emoji:'🚀',title:'Алдымен жоспар',tip:'Кірісті шығындарға, мақсаттарға және қорға алдын ала бөліңіз.',detail:'Жоспар асығыс қаржылық шешім қабылдамауға көмектеседі.'},
      {person:'Benjamin Graham',emoji:'📈',title:'Қауіпсіздік қоры',tip:'Тек оптимистік сценарийге сүйеніп шешім қабылдамаңыз.',detail:'Кіріс азайса немесе шығын көбейсе не болатынын тексеріңіз.'},
      {person:'Nassim Taleb',emoji:'🦢',title:'Күтпеген жағдайға резерв',tip:'Күтпеген шығындарға арналған қор жоспарлаңыз.',detail:'Қор мөлшері кірістің тұрақтылығы мен міндетті төлемдерге байланысты.'},
      {person:'Charlie Munger',emoji:'🧠',title:'Әдеттердің күші',tip:'Шағын әрі тұрақты әрекеттер қаржылық тәртіпті сақтауға көмектеседі.',detail:'Бюджетті ай соңында ғана емес, үнемі тексеріп отырыңыз.'},
      {person:'Peter Lynch',emoji:'🔍',title:'Өнімді түсіну',tip:'Қалай жұмыс істейтінін түсінбейтін қаржы құралын қолданбаңыз.',detail:'Өнімнің құрылымын, тәуекелдері мен комиссияларын зерттеңіз.'}
    ],
    en:[
      {person:'Warren Buffett',emoji:'🧓',title:'Long-term thinking',tip:'Look beyond the price and understand the value of what you are considering.',detail:'Learn the basics and risks before making financial decisions.'},
      {person:'Robert Kiyosaki',emoji:'📚',title:'Assets and obligations',tip:'Separate things that may generate income from things that create recurring costs.',detail:'Consider maintenance, fees, and possible changes in value.'},
      {person:'Dave Ramsey',emoji:'💰',title:'A repayment plan',tip:'List your obligations and compare possible repayment approaches.',detail:'Consider interest, term, fees, and minimum payments.'},
      {person:'Tony Robbins',emoji:'🚀',title:'Plan first',tip:'Decide in advance how income is split between expenses, goals, and reserves.',detail:'A plan can help prevent rushed financial decisions.'},
      {person:'Benjamin Graham',emoji:'📈',title:'Safety margin',tip:'Do not make a decision based only on an optimistic scenario.',detail:'Check what happens if income falls or expenses rise.'},
      {person:'Nassim Taleb',emoji:'🦢',title:'A reserve for surprises',tip:'Plan a buffer for unexpected expenses.',detail:'The right reserve depends on income stability and essential commitments.'},
      {person:'Charlie Munger',emoji:'🧠',title:'Habit matters',tip:'Small, consistent actions can support better financial routines.',detail:'Review your budget regularly, not only at the end of the month.'},
      {person:'Peter Lynch',emoji:'🔍',title:'Understand the product',tip:'Do not use a financial product until you understand how it works.',detail:'Learn how it is structured and what risks and fees it may involve.'}
    ]
  };
  const wisdomTips = wisdomByLang[LANG] || wisdomByLang.ru;  document.getElementById('content').innerHTML=`
    <div style="margin-bottom:16px;">
      <div style="font-family:'Space Grotesk',sans-serif;font-size:20px;font-weight:700;margin-bottom:4px;">${t('tipsTitle')}</div>
      <div style="font-size:12px;color:var(--tx3);">${t('tipsDesc')}</div>
    </div>
    <div class="grid2">
      ${wisdomTips.map(w=>`
        <div class="card" style="border-left:3px solid var(--acc);cursor:default;transition:transform .15s;" onmouseenter="this.style.transform='translateY(-2px)'" onmouseleave="this.style.transform='translateY(0)'">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
            <span style="font-size:28px;">${w.emoji}</span>
            <div>
              <div style="font-size:13px;font-weight:700;">${w.title}</div>
              <div style="font-size:10px;color:var(--acc2);">${w.person}</div>
            </div>
          </div>
          <div style="font-size:12px;font-style:italic;color:var(--tx);line-height:1.55;margin-bottom:8px;padding:8px 10px;background:var(--bg3);border-radius:var(--r);">"${w.tip}"</div>
          <div style="font-size:11px;color:var(--tx2);line-height:1.55;">${w.detail}</div>
        </div>`).join('')}
    </div>`;
}

// ── IMPORT TAB ─────────────────────────
function renderImportTab() {
  document.getElementById('content').innerHTML=`
    <div class="card" style="margin-bottom:14px;">
      <div class="clbl"><i class="fas fa-file-pdf" style="color:#ef4444;"></i> ${t('importTitle')}</div>
      <div style="margin-top:8px;font-size:13px;color:var(--tx2);line-height:1.6;">${t('importDesc')}</div>


      <div style="border:2px dashed var(--brd2);border-radius:var(--r);padding:36px 20px;text-align:center;cursor:pointer;margin-top:14px;transition:all .2s;" id="dropZone">
        <i class="fas fa-file-pdf" style="font-size:42px;color:#ef4444;margin-bottom:12px;display:block;"></i>
        <div style="font-size:15px;font-weight:700;margin-bottom:4px;">${t('importBtn')}</div>
        <div style="font-size:12px;color:var(--tx2);line-height:1.5;">Загрузи банковскую выписку или PDF-квитанцию</div>
        <div style="margin-top:8px;font-size:11px;color:var(--tx3);">Kaspi · Halyk · ForteBank · другие банки · до 20 МБ</div>
        <input type="file" id="importFile" accept="application/pdf,.pdf" style="display:none;"/>
      </div>

      <div id="importResult" style="margin-top:12px;"></div>
    </div>

    <div class="card" id="importPreview" style="display:none;">
      <div class="clbl"><i class="fas fa-robot" style="color:var(--acc2);"></i> ИИ-анализ выписки</div>
      <div id="aiAnalysisResult" style="margin-top:10px;"></div>
      <div id="previewList" style="margin-top:10px;"></div>
      <div style="display:flex;gap:8px;margin-top:12px;" id="importActions"></div>
    </div>`;

  const drop = document.getElementById('dropZone');
  const fileInp = document.getElementById('importFile');
  let importedTxs = [];

  drop.addEventListener('click', () => fileInp.click());
  drop.addEventListener('dragover', e => { e.preventDefault(); drop.style.borderColor='var(--acc)'; drop.style.background='rgba(124,58,237,.05)'; });
  drop.addEventListener('dragleave', () => { drop.style.borderColor='var(--brd2)'; drop.style.background=''; });
  drop.addEventListener('drop', e => {
    e.preventDefault(); drop.style.borderColor='var(--brd2)'; drop.style.background='';
    if(e.dataTransfer.files[0]) processPDF(e.dataTransfer.files[0]);
  });
  fileInp.addEventListener('change', () => { if(fileInp.files[0]) processPDF(fileInp.files[0]); });

  async function processPDF(file) {
    const res = document.getElementById('importResult');
    const prev = document.getElementById('importPreview');
    if(!file)return;
    const isPdf=file.type==='application/pdf'||/\\.pdf$/i.test(file.name||'');
    if(!isPdf){res.innerHTML='<div class="import-error">Выбери файл в формате PDF.</div>';return;}
    if(file.size>20*1024*1024){res.innerHTML='<div class="import-error">Файл больше 20 МБ. Сохрани квитанцию в меньшем размере и попробуй снова.</div>';return;}
    if(!file.size){res.innerHTML='<div class="import-error">Файл пустой или недоступен.</div>';return;}

    res.innerHTML = `<div style="display:flex;align-items:center;gap:10px;padding:14px;background:var(--bg3);border-radius:var(--r);font-size:13px;">
      <div style="display:flex;gap:3px;">
        <div style="width:7px;height:7px;border-radius:50%;background:var(--acc2);animation:typingBounce 1.2s infinite;"></div>
        <div style="width:7px;height:7px;border-radius:50%;background:var(--acc2);animation:typingBounce 1.2s infinite .2s;"></div>
        <div style="width:7px;height:7px;border-radius:50%;background:var(--acc2);animation:typingBounce 1.2s infinite .4s;"></div>
      </div>
      <span style="color:var(--tx2);">Читаю PDF и извлекаю транзакции...</span>
    </div>`;
    prev.style.display = 'none';

    try {
      // Extract text with a worker fallback for iPhone/Safari.
      if(typeof pdfjsLib==='undefined')throw new Error('Модуль чтения PDF не загрузился. Обнови страницу и попробуй ещё раз.');
      const arrayBuffer=await file.arrayBuffer();
      let pdf;
      try{
        pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        pdf=await pdfjsLib.getDocument({data:arrayBuffer.slice(0)}).promise;
      }catch(workerError){
        pdf=await pdfjsLib.getDocument({data:arrayBuffer.slice(0),disableWorker:true}).promise;
      }
      let fullText='';
      for(let i=1;i<=pdf.numPages;i++){
        const page=await pdf.getPage(i);
        const tc=await page.getTextContent();
        const rows=new Map();
        for(const item of tc.items){
          if(!item.str||!item.str.trim())continue;
          const y=Math.round(Number(item.transform?.[5]||0)/3)*3;
          if(!rows.has(y))rows.set(y,[]);
          rows.get(y).push({x:Number(item.transform?.[4]||0),text:item.str.trim()});
        }
        fullText+=[...rows.entries()].sort((a,b)=>b[0]-a[0]).map(([,parts])=>parts.sort((a,b)=>a.x-b.x).map(x=>x.text).join(' ')).join('\\n')+'\\n';
        page.cleanup?.();
      }
      if(!fullText.trim())throw new Error('В PDF нет текстового слоя. Похоже, это скан/фото квитанции. Автоматическое распознавание сканов пока не поддерживается.');
      // Parse transactions locally — no API needed
      importedTxs = parseBankStatement(fullText);
      if (!importedTxs.length) throw new Error('Не нашёл в PDF понятных операций или строки «Итого». Проверь, что загружена выписка/квитанция с текстом, а не фото внутри PDF.');

      importedTxs.sort((a,b)=>(Number(a.date)||0)-(Number(b.date)||0));
      const seen = new Set((DATA.transactions || []).map(transactionFingerprint));
      importedTxs = importedTxs.filter(tx => {
        const key = transactionFingerprint(tx);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      if (!importedTxs.length) throw new Error('Все распознанные операции уже есть в аккаунте — повторный импорт не добавлен.');

      const nextId = (DATA.transactions||[]).reduce((next, tx) => Math.max(next, (Number(tx.id)||0)+1), Number(DATA.nextId)||1);
      importedTxs = importedTxs.map((tx, i) => ({ ...tx, id: nextId + i }));

      // Compute summary
      const totalIncome = importedTxs.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
      const totalExpense = importedTxs.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
      const balance = totalIncome - totalExpense;

      res.innerHTML = `<div style="display:flex;align-items:center;gap:8px;padding:10px 14px;background:rgba(16,185,129,.1);border:1px solid rgba(16,185,129,.25);border-radius:var(--r);font-size:13px;color:var(--green);">
        <i class="fas fa-check-circle"></i>
        <strong>Найдено ${importedTxs.length} транзакций из PDF</strong>
      </div>`;
      prev.style.display = 'block';

      document.getElementById('aiAnalysisResult').innerHTML = `
        <div style="padding:16px;background:linear-gradient(135deg,rgba(124,58,237,.08),rgba(6,182,212,.05));border:1px solid rgba(124,58,237,.2);border-radius:var(--r);margin-bottom:14px;">
          <div style="font-size:13px;font-weight:700;color:var(--acc2);margin-bottom:10px;"><i class="fas fa-chart-bar"></i> Анализ выписки</div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
            <div style="text-align:center;padding:10px;background:rgba(16,185,129,.08);border-radius:8px;">
              <div style="font-size:11px;color:var(--tx3);">Доходы</div>
              <div style="font-size:16px;font-weight:800;color:var(--green);">+${fmtAmt(totalIncome)}</div>
            </div>
            <div style="text-align:center;padding:10px;background:rgba(244,63,94,.08);border-radius:8px;">
              <div style="font-size:11px;color:var(--tx3);">Расходы</div>
              <div style="font-size:16px;font-weight:800;color:var(--red);">-${fmtAmt(totalExpense)}</div>
            </div>
            <div style="text-align:center;padding:10px;background:rgba(124,58,237,.08);border-radius:8px;">
              <div style="font-size:11px;color:var(--tx3);">Итог</div>
              <div style="font-size:16px;font-weight:800;color:var(--acc2);">${balance>=0?'+':''}${fmtAmt(balance)}</div>
            </div>
          </div>
        </div>`;

      const plist = document.getElementById('previewList');
      plist.innerHTML = `<div style="font-size:12px;font-weight:700;color:var(--tx3);margin-bottom:8px;">ОПЕРАЦИИ (первые 10 из ${importedTxs.length}):</div>` +
        importedTxs.slice(0,10).map(tx => `<div class="tx-item import-tx-row">
          <div class="tx-l">
            <div class="tx-ic ${tx.type}"><i class="fas fa-${tx.type==='income'?'arrow-down':'arrow-up'}"></i></div>
            <div class="import-tx-meta"><span class="tx-txt">${esc(tx.text)}</span><small>${new Date(tx.date).toLocaleDateString('ru-RU')} · ${esc(tx.category)}</small></div>
          </div>
          <div class="tx-amt ${tx.type}">${tx.type==='income'?'+':'-'}${fmtAmt(tx.amount)}</div>
        </div>`).join('') +
        (importedTxs.length > 10 ? `<div style="text-align:center;padding:8px;font-size:11px;color:var(--tx3);">... и ещё ${importedTxs.length-10} операций</div>` : '');

      document.getElementById('importActions').innerHTML = `
        <button class="btn btn-success" style="flex:1;justify-content:center;" id="confirmImport">
          <i class="fas fa-check"></i> Импортировать все ${importedTxs.length}
        </button>
        <button class="btn btn-ghost" style="flex:1;justify-content:center;" onclick="renderImportTab()">
          <i class="fas fa-redo"></i> Загрузить другой
        </button>`;
      document.getElementById('confirmImport').addEventListener('click', () => {
        DATA.transactions.push(...importedTxs);
        DATA.nextId = Math.max(Number(DATA.nextId)||1, ...DATA.transactions.map(tx => (Number(tx.id)||0)+1), 1);
        saveData(); checkAch();
        document.getElementById('importActions').innerHTML =
          `<div style="color:var(--green);font-size:13px;font-weight:700;padding:10px;">✅ Импортировано ${importedTxs.length} операций!</div>`;
        importedTxs = [];
      });

    } catch(err) {
      res.innerHTML = `<div style="padding:12px;background:rgba(244,63,94,.1);border:1px solid rgba(244,63,94,.25);border-radius:var(--r);font-size:13px;color:var(--red);">
        <i class="fas fa-exclamation-circle"></i> <strong>Ошибка:</strong> ${err.message}
      </div>`;
    }
  }
} // end renderImportTab

// ══════════════════════════════════════════════════════
// LOCAL PDF BANK STATEMENT PARSER — no API needed
// ══════════════════════════════════════════════════════
function transactionFingerprint(tx) {
  const date = new Date(Number(tx.date)||0);
  const day = Number.isFinite(date.getTime()) ? date.toISOString().slice(0,10) : '';
  const description = String(tx.text||'').trim().toLowerCase().replace(/\s+/g,' ');
  return [day, String(tx.type||''), Math.round((Number(tx.amount)||0)*100)/100, description].join('|');
}

function parseBankStatement(text) {
  const txs = [];
  const lines = text.split(/\n/).map(l => l.trim()).filter(Boolean);

  // Category guesser
  function guessCategory(desc, type) {
    if (type === 'income') {
      if (/зарплат|salary/i.test(desc)) return 'Зарплата';
      if (/стипенди/i.test(desc)) return 'Стипендия';
      if (/перевод|family|жания|айнур|аийша|ералы|айман/i.test(desc)) return 'Перевод от семьи';
      return 'Другой доход';
    }
    if (/такси|taxi|uber|яндекс.такси/i.test(desc)) return 'Транспорт';
    if (/magnum|дикси|small|market|продукт|супермар|grocery|кх адилет/i.test(desc)) return 'Продукты';
    if (/кафе|coffee|cafe|доставка|food|resto|lanzhou|qatty|обед|ресторан/i.test(desc)) return 'Кафе/доставка';
    if (/аптек|pharmacy|здоров|больниц|клиник|medical/i.test(desc)) return 'Здоровье';
    if (/zara|h&m|sinsay|одежд|обувь|fashion|shop|магазин/i.test(desc)) return 'Одежда/обувь';
    if (/салон|beauty|nail|парикмах|косметик|cakeDecor|decor/i.test(desc)) return 'Красота/уход';
    if (/перевод|transfer/i.test(desc)) return 'Переводы';
    if (/интернет|телефон|связь|мобил|beeline|kcell|activ|netflix|spotify/i.test(desc)) return 'Связь/подписки';
    if (/учёба|учеб|курс|school|university|образован/i.test(desc)) return 'Учёба';
    if (/цветн|подарок|gift|flower/i.test(desc)) return 'Подарки';
    return 'Другое';
  }

  // Pattern 1: Kaspi/Halyk format — "28.06.26 - 3 470,00 ₸ Покупка ИП АЙДОС"
  // or "28.06.2026 - 3 470,00 ₸ Покупка ИП АЙДОС"
  const kaspiRe = /(\d{2}\.\d{2}\.\d{2,4})\s+([+-])\s+([\d\s]+[,.]\d{2})\s*[₸T]?\s*(Покупка|Пополнение|Перевод|Снятие|Зачисление)?\s*(.*)/;

  for (const line of lines) {
    const m = line.match(kaspiRe);
    if (!m) continue;
    const [, dateStr, sign, amtRaw, opType, detail] = m;
    const amount = parseFloat(amtRaw.replace(/\s/g,'').replace(',','.'));
    if (!amount || amount <= 0) continue;

    // Parse date
    const parts = dateStr.split('.');
    let year = parseInt(parts[2]);
    if (year < 100) year += 2000;
    const month = parseInt(parts[1]), day = parseInt(parts[0]);
    const parsedDate = new Date(year, month-1, day);
    if (parsedDate.getFullYear() !== year || parsedDate.getMonth() !== month-1 || parsedDate.getDate() !== day) continue;
    const date = parsedDate.getTime();

    const isIncome = sign === '+' || /пополнение|зачисление/i.test(opType||'');
    const type = isIncome ? 'income' : 'expense';
    const desc = ((opType||'') + ' ' + (detail||'')).trim() || 'Операция';
    const category = guessCategory(desc, type);

    txs.push({ text: desc, amount, type, category, date, cardId: null });
  }

  // Pattern 2: flexible date + amount rows.
  if(txs.length===0){
    const simpleRe=/(\\d{2}\\.\\d{2}\\.\\d{2,4}).*?([+-]?[\\d\\s]{1,10}(?:[,.]\\d{1,2})?)/g;
    let m2;
    while((m2=simpleRe.exec(text))!==null){
      const amount=parseFloat(m2[2].replace(/\\s/g,'').replace(',','.'));
      if(!Number.isFinite(amount)||Math.abs(amount)<1)continue;
      const parts=m2[1].split('.');
      let year=parseInt(parts[2]);if(year<100)year+=2000;
      const month=parseInt(parts[1]),day=parseInt(parts[0]);
      const parsedDate=new Date(year,month-1,day);
      if(parsedDate.getFullYear()!==year||parsedDate.getMonth()!==month-1||parsedDate.getDate()!==day)continue;
      const line=(text.split(/\\n/).find(x=>x.includes(m2[0]))||'').trim();
      const type=amount<0?'expense':'income';
      txs.push({text:line.replace(m2[1],'').trim().slice(0,90)||'Операция',amount:Math.abs(amount),type,category:guessCategory(line,type),date:parsedDate.getTime(),cardId:null});
    }
  }

  // Pattern 3: a receipt with an explicit total line.
  if(txs.length===0){
    const normalized=lines.join('\\n');
    const patterns=[
      /(?:итого|к оплате|всего|total|amount due|сумма оплаты)[^\\d]{0,30}([\\d\\s]+(?:[,.]\\d{1,2})?)\\s*(?:₸|тг|KZT)?/i,
      /([\\d\\s]+(?:[,.]\\d{1,2})?)\\s*(?:₸|тг|KZT)\\s*(?:итого|всего|total)/i
    ];
    let match=null;for(const re of patterns){match=normalized.match(re);if(match)break;}
    if(match){
      const amount=parseFloat(match[1].replace(/\\s/g,'').replace(',','.'));
      if(Number.isFinite(amount)&&amount>0){
        const dm=normalized.match(/(\\d{2})[.\\-/](\\d{2})[.\\-/](\\d{2,4})/);
        let date=Date.now();
        if(dm){let year=Number(dm[3]);if(year<100)year+=2000;const d=new Date(year,Number(dm[2])-1,Number(dm[1]));if(!Number.isNaN(d.getTime()))date=d.getTime();}
        const merchant=lines.find(line=>line.length>2&&!/(касса|чек|бин|иин|фискаль|итого|total|к оплате|дата|время)/i.test(line))||'Покупка по квитанции';
        txs.push({text:merchant.slice(0,90),amount,type:'expense',category:guessCategory(merchant,'expense'),date,cardId:null});
      }
    }
  }

  return txs;
}

// ══════════════════════════════════════════════════════
// QUICK PRICE BUTTONS — editable prices
// ══════════════════════════════════════════════════════
const DEFAULT_PRICES = {
  coffee:350, lunch:1500, taxi:800, groceries:5000, salary:300000, invest:20000
};

function getQuickPrices() {
  if(!DATA.quickPrices) DATA.quickPrices = {...DEFAULT_PRICES};
  return DATA.quickPrices;
}

function renderQuickButtons() {
  const p = getQuickPrices();
  const items = [
    {key:'coffee',   emoji:'☕', label:'Кофе',    type:'expense'},
    {key:'lunch',    emoji:'🍽', label:'Обед',    type:'expense'},
    {key:'taxi',     emoji:'🚗', label:'Такси',   type:'expense'},
    {key:'groceries',emoji:'🛒', label:'Продукты',type:'expense'},
    {key:'salary',   emoji:'💰', label:'ЗП',      type:'income'},
    {key:'invest',   emoji:'📈', label:'Инвест',  type:'expense'},
  ];
  return items.map(it=>`
    <div style="display:flex;flex-direction:column;align-items:center;gap:2px;">
      <button class="btn btn-outline btn-sm template" data-key="${it.key}" data-type="${it.type}"
        style="padding:6px 10px;white-space:nowrap;">
        ${it.emoji} ${it.label}
        <span class="qprice" data-key="${it.key}" style="font-size:10px;color:var(--acc2);margin-left:3px;">${p[it.key].toLocaleString()}₸</span>
      </button>
      <button class="qedit-btn" data-key="${it.key}" data-label="${it.label}" title="Изменить цену"
        style="background:transparent;border:none;font-size:9px;color:var(--tx3);cursor:pointer;padding:0;">
        <i class="fas fa-pen" style="font-size:8px;"></i> изменить
      </button>
    </div>`).join('');
}

function initQuickButtons(container) {
  if(!container) return;
  // Template click — add transaction with saved price
  container.querySelectorAll('.template').forEach(b=>{
    b.addEventListener('click',()=>{
      const key = b.dataset.key;
      const type = b.dataset.type;
      const p = getQuickPrices();
      const label = b.querySelector('span') ? b.textContent.replace(b.querySelector('.qprice').textContent,'').trim() : key;
      const inp = document.getElementById('txInp');
      if(inp){ inp.value = `${label} ${p[key]}`; document.getElementById('txAddBtn').click(); }
      else addTx(`${label} ${p[key]}`);
    });
  });
  // Edit price click
  container.querySelectorAll('.qedit-btn').forEach(b=>{
    b.addEventListener('click',()=>{
      const key = b.dataset.key;
      const p = getQuickPrices();
      const newVal = prompt(`Новая цена для "${b.dataset.label}" (₸):`, p[key]);
      if(newVal && parseInt(newVal) > 0){
        DATA.quickPrices[key] = parseInt(newVal);
        saveData();
        // Re-render quick buttons
        const qb = document.getElementById('quickBtns');
        if(qb) qb.innerHTML = renderQuickButtons();
        initQuickButtons(qb);
      }
    });
  });
}

// ══════════════════════════════════════════════════════
// EDIT TRANSACTION MODAL
// ══════════════════════════════════════════════════════
function showEditTxModal(tx, onSave) {
  document.querySelector('.edit-tx-modal')?.remove();
  const m = document.createElement('div');
  m.className = 'modal-ov edit-tx-modal';
  const cats = ['Еда','Кафе/Доставка','Транспорт','Учёба','Здоровье','Связь','Одежда',
    'Красота','Развлечения','Жильё','Инвестиции','Подарки','Большая покупка','Путешествие',
    'Стипендия','Зарплата','Перевод','Прочее'];
  m.innerHTML = `<div class="modal-box" style="max-width:380px;">
    <div class="modal-hdr">
      <h3><i class="fas fa-pen"></i> Изменить операцию</h3>
      <button class="modal-close" onclick="this.closest('.edit-tx-modal').remove()">✕</button>
    </div>
    <div class="fgrp"><label>Описание</label>
      <input class="finput wf" type="text" id="etDesc" value="${esc(tx.text)}"/>
    </div>
    <div class="fgrp"><label>Сумма (₸)</label>
      <input class="finput wf" type="number" id="etAmt" value="${tx.amount}" min="1"/>
    </div>
    <div class="fgrp"><label>Тип</label>
      <div style="display:flex;gap:7px;">
        <button class="btn ${tx.type==='expense'?'btn-danger':'btn-outline'} btn-sm et-type" data-t="expense">📤 Расход</button>
        <button class="btn ${tx.type==='income'?'btn-success':'btn-outline'} btn-sm et-type" data-t="income">📥 Доход</button>
      </div>
    </div>
    <div class="fgrp"><label>Категория</label>
      <select class="finput wf" id="etCat">
        ${cats.map(c=>`<option value="${c}" ${c===tx.category?'selected':''}>${catEmoji(c)} ${c}</option>`).join('')}
      </select>
    </div>
    <div style="display:flex;gap:8px;margin-top:4px;">
      <button class="btn btn-primary" style="flex:1;justify-content:center;" id="etSave"><i class="fas fa-check"></i> Сохранить</button>
      <button class="btn btn-ghost" style="flex:1;justify-content:center;" onclick="this.closest('.edit-tx-modal').remove()">Отмена</button>
    </div>
  </div>`;
  document.body.appendChild(m);
  m.addEventListener('click',e=>{ if(e.target===m) m.remove(); });

  let selType = tx.type;
  m.querySelectorAll('.et-type').forEach(b=>{
    b.addEventListener('click',()=>{
      selType = b.dataset.t;
      m.querySelectorAll('.et-type').forEach(x=>{
        x.className = x.dataset.t==='expense'
          ? `btn ${selType==='expense'?'btn-danger':'btn-outline'} btn-sm et-type`
          : `btn ${selType==='income'?'btn-success':'btn-outline'} btn-sm et-type`;
      });
    });
  });

  document.getElementById('etSave').addEventListener('click',()=>{
    const desc = document.getElementById('etDesc').value.trim();
    const amt  = parseInt(document.getElementById('etAmt').value);
    const cat  = document.getElementById('etCat').value;
    if(!desc || amt<=0){ alert('Заполните все поля'); return; }
    tx.text = desc; tx.amount = amt; tx.type = selType; tx.category = cat;
    saveData(); m.remove(); if(onSave) onSave();
  });
}

// ══════════════════════════════════════════════════════
// CREDITS / LOANS / MORTGAGE TAB
// ══════════════════════════════════════════════════════
function addCredit(name, totalAmount, monthlyPayment, rate, termMonths, type) {
  if(!name||totalAmount<=0||monthlyPayment<=0){alert('Заполните все поля');return false;}
  if(!DATA.credits) DATA.credits=[];
  DATA.credits.push({
    id:Date.now(), name, totalAmount, monthlyPayment,
    rate, termMonths, type, startDate:Date.now(),
    paid:0, active:true
  });
  saveData(); return true;
}

function deleteCredit(id) {
  if(!confirm('Удалить кредит?')) return;
  DATA.credits = (DATA.credits||[]).filter(c=>c.id!==id);
  saveData(); renderCreditsTab();
}

function makePayment(id) {
  const c = (DATA.credits||[]).find(x=>x.id===id); if(!c) return;
  c.paid += c.monthlyPayment;
  if(c.paid >= c.totalAmount){ c.paid = c.totalAmount; c.active = false; }
  DATA.transactions.push({
    id:DATA.nextId++, text:`Платёж: ${c.name}`,
    amount:c.monthlyPayment, type:'expense',
    category:'Кредит', cardId:null, date:Date.now()
  });
  saveData(); renderCreditsTab(); renderHeader();
}

function renderCreditsTab() {
  if(!DATA.credits) DATA.credits=[];
  const totalDebt = DATA.credits.filter(c=>c.active).reduce((s,c)=>s+(c.totalAmount-c.paid),0);
  const totalMonthly = DATA.credits.filter(c=>c.active).reduce((s,c)=>s+c.monthlyPayment,0);

  document.getElementById('content').innerHTML=`
    <div class="grid2" style="margin-bottom:14px;">
      <div class="card">
        <div class="clbl"><i class="fas fa-plus-circle"></i> Добавить кредит / ипотеку</div>
        <div style="margin-top:10px;">
          <div class="fgrp"><label>Название</label>
            <input class="finput wf" type="text" id="crName" placeholder="Ипотека Kaspi / Авто-кредит..."/>
          </div>
          <div class="fgrp"><label>Тип</label>
            <select class="finput wf" id="crType">
              <option value="mortgage">🏠 Ипотека</option>
              <option value="auto">🚗 Авто-кредит</option>
              <option value="consumer">💳 Потребительский</option>
              <option value="other">📋 Другой</option>
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="fgrp"><label>Общая сумма (₸)</label>
              <input class="finput" type="number" id="crTotal" placeholder="5000000"/>
            </div>
            <div class="fgrp"><label>Уже оплачено (₸)</label>
              <input class="finput" type="number" id="crPaid" placeholder="0"/>
            </div>
            <div class="fgrp"><label>Платёж в месяц (₸)</label>
              <input class="finput" type="number" id="crMonthly" placeholder="85000"/>
            </div>
            <div class="fgrp"><label>Ставка % год.</label>
              <input class="finput" type="number" id="crRate" placeholder="18" step="0.1"/>
            </div>
          </div>
          <button class="btn btn-primary wf" id="crAddBtn" style="margin-top:4px;">
            <i class="fas fa-plus"></i> Добавить
          </button>
        </div>
      </div>
      <div class="card">
        <div class="clbl"><i class="fas fa-chart-pie"></i> Сводка долгов</div>
        <div style="margin-top:12px;">
          <div style="text-align:center;margin-bottom:14px;">
            <div style="font-size:11px;color:var(--tx3);margin-bottom:4px;">Общий долг</div>
            <div style="font-family:'Space Grotesk',sans-serif;font-size:30px;font-weight:800;color:var(--red);">${fmtAmt(totalDebt)}</div>
          </div>
          <div style="display:flex;justify-content:space-between;padding:9px 12px;background:var(--bg3);border-radius:var(--r);margin-bottom:7px;">
            <span style="font-size:12px;color:var(--tx3);">Активных кредитов</span>
            <strong>${DATA.credits.filter(c=>c.active).length}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;padding:9px 12px;background:var(--bg3);border-radius:var(--r);margin-bottom:7px;">
            <span style="font-size:12px;color:var(--tx3);">Платёж в месяц</span>
            <strong style="color:var(--red);">${fmtAmt(totalMonthly)}</strong>
          </div>
          ${DATA.credits.filter(c=>c.active).length>0?`<div style="margin-top:10px;">
            ${DATA.credits.filter(c=>c.active).map(c=>{
              const pct = Math.min(100,Math.round(c.paid/c.totalAmount*100));
              return `<div style="margin-bottom:8px;">
                <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">
                  <span>${esc(c.name)}</span><span style="color:var(--tx3);">${pct}%</span>
                </div>
                <div style="height:4px;background:var(--bg4);border-radius:4px;overflow:hidden;">
                  <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--acc),var(--cyan));border-radius:4px;"></div>
                </div>
              </div>`;
            }).join('')}
          </div>`:''}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-hdr">
        <div class="clbl"><i class="fas fa-list"></i> Мои кредиты (${DATA.credits.length})</div>
      </div>
      <div id="creditsList"></div>
    </div>`;

  document.getElementById('crAddBtn').addEventListener('click',()=>{
    const name = document.getElementById('crName').value.trim();
    const type = document.getElementById('crType').value;
    const total = parseInt(document.getElementById('crTotal').value)||0;
    const paid  = parseInt(document.getElementById('crPaid').value)||0;
    const monthly = parseInt(document.getElementById('crMonthly').value)||0;
    const rate  = parseFloat(document.getElementById('crRate').value)||0;
    if(addCredit(name,total,monthly,rate,0,type)){
      // Set already paid amount
      const c = DATA.credits[DATA.credits.length-1]; if(c) c.paid=paid;
      saveData(); renderCreditsTab();
    }
  });

  renderCreditsList();
}

function renderCreditsList() {
  const list = document.getElementById('creditsList'); if(!list) return;
  if(!DATA.credits||!DATA.credits.length){
    list.innerHTML=`<div style="text-align:center;padding:28px;color:var(--tx3);">
      <i class="fas fa-hand-holding-usd" style="font-size:36px;opacity:.2;display:block;margin-bottom:10px;"></i>
      Нет кредитов — вы свободны от долгов! 🎉
    </div>`;
    return;
  }
  const typeIcons = {mortgage:'🏠',auto:'🚗',consumer:'💳',other:'📋'};
  list.innerHTML = DATA.credits.map(c=>{
    const pct = Math.min(100,Math.round(c.paid/c.totalAmount*100));
    const remaining = Math.max(0,c.totalAmount-c.paid);
    const monthsLeft = c.monthlyPayment>0?Math.ceil(remaining/c.monthlyPayment):0;
    return `<div style="padding:14px;background:var(--bg3);border:1px solid var(--brd);border-radius:var(--r);margin-bottom:9px;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px;">
        <div>
          <div style="font-size:14px;font-weight:700;">${typeIcons[c.type]||'📋'} ${esc(c.name)}</div>
          <div style="font-size:11px;color:var(--tx3);margin-top:2px;">${c.rate>0?c.rate+'% год. · ':''}${c.active?'Активный':'✅ Закрыт'}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:15px;font-weight:800;color:var(--red);">${fmtAmt(remaining)}</div>
          <div style="font-size:10px;color:var(--tx3);">осталось долга</div>
        </div>
      </div>
      <div style="height:5px;background:var(--bg4);border-radius:4px;margin-bottom:10px;overflow:hidden;">
        <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--green),var(--cyan));border-radius:4px;transition:width .5s;"></div>
      </div>
      <div style="display:flex;gap:10px;font-size:11px;margin-bottom:10px;flex-wrap:wrap;">
        <span style="color:var(--tx3);">Оплачено: <strong style="color:var(--green);">${fmtAmt(c.paid)}</strong></span>
        <span style="color:var(--tx3);">Всего: <strong>${fmtAmt(c.totalAmount)}</strong></span>
        <span style="color:var(--tx3);">Платёж: <strong style="color:var(--red);">${fmtAmt(c.monthlyPayment)}/мес</strong></span>
        ${monthsLeft>0?`<span style="color:var(--tx3);">~${monthsLeft} мес. до закрытия</span>`:''}
      </div>
      <div style="display:flex;gap:7px;">
        ${c.active?`<button class="btn btn-success btn-sm" onclick="makePayment(${c.id})">
          <i class="fas fa-coins"></i> Внести платёж ${fmtAmt(c.monthlyPayment)}
        </button>`:'<span style="color:var(--green);font-size:12px;font-weight:700;">✅ Полностью выплачен!</span>'}
        <button class="btn btn-outline btn-sm" onclick="showEditCreditModal(${c.id})">
          <i class="fas fa-pen"></i>
        </button>
        <button class="btn btn-danger btn-sm" onclick="deleteCredit(${c.id})">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>`;
  }).join('');
}

function showEditCreditModal(id) {
  const c = (DATA.credits||[]).find(x=>x.id===id); if(!c) return;
  document.querySelector('.edit-cr-modal')?.remove();
  const m = document.createElement('div'); m.className='modal-ov edit-cr-modal';
  m.innerHTML=`<div class="modal-box" style="max-width:360px;">
    <div class="modal-hdr">
      <h3><i class="fas fa-pen"></i> Изменить кредит</h3>
      <button class="modal-close" onclick="this.closest('.edit-cr-modal').remove()">✕</button>
    </div>
    <div class="fgrp"><label>Название</label><input class="finput wf" id="ecName" value="${esc(c.name)}"/></div>
    <div class="fgrp"><label>Общая сумма (₸)</label><input class="finput wf" type="number" id="ecTotal" value="${c.totalAmount}"/></div>
    <div class="fgrp"><label>Уже оплачено (₸)</label><input class="finput wf" type="number" id="ecPaid" value="${c.paid}"/></div>
    <div class="fgrp"><label>Платёж в месяц (₸)</label><input class="finput wf" type="number" id="ecMonthly" value="${c.monthlyPayment}"/></div>
    <div class="fgrp"><label>Ставка % год.</label><input class="finput wf" type="number" id="ecRate" value="${c.rate}" step="0.1"/></div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-primary" style="flex:1;justify-content:center;" id="ecSave"><i class="fas fa-check"></i> Сохранить</button>
      <button class="btn btn-ghost" style="flex:1;justify-content:center;" onclick="this.closest('.edit-cr-modal').remove()">Отмена</button>
    </div>
  </div>`;
  document.body.appendChild(m);
  m.addEventListener('click',e=>{if(e.target===m)m.remove();});
  document.getElementById('ecSave').addEventListener('click',()=>{
    c.name = document.getElementById('ecName').value.trim()||c.name;
    c.totalAmount = parseInt(document.getElementById('ecTotal').value)||c.totalAmount;
    c.paid = parseInt(document.getElementById('ecPaid').value)||0;
    c.monthlyPayment = parseInt(document.getElementById('ecMonthly').value)||c.monthlyPayment;
    c.rate = parseFloat(document.getElementById('ecRate').value)||c.rate;
    c.active = c.paid < c.totalAmount;
    saveData(); m.remove(); renderCreditsTab();
  });
}

// ══════════════════════════════════════════════════════
// PATCH renderTxTab to init quick buttons
// ══════════════════════════════════════════════════════
const _origRenderTxTab = renderTxTab;


// ── BOOT ───────────────────────────────
initAuth();