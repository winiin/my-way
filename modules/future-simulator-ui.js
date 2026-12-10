(function (root) {
  'use strict';
  const COPY = {
    ru:{title:'Future Simulator',sub:'Сравни три сценария накоплений для своей цели.',target:'Целевая сумма (₸)',current:'Уже накоплено (₸)',monthly:'Сколько планируешь откладывать в месяц (₸)',run:'Рассчитать сценарии',conservative:'Осторожный',baseline:'Базовый',ambitious:'Ускоренный',months:'месяцев',unreachable:'Не рассчитывается при нулевом взносе',done:'Цель уже достигнута',assumptions:'Предположения модели',note:'Расчёт не учитывает проценты, инфляцию, изменение доходов, непредвиденные расходы и комиссии. Это сценарная модель, а не обещание результата.',invalid:'Проверь значения: цель должна быть больше нуля, остальные суммы — неотрицательными.',remaining:'Осталось накопить'},
    kz:{title:'Future Simulator',sub:'Мақсатыңа жетудің үш жинақ сценарийін салыстыр.',target:'Мақсат сомасы (₸)',current:'Қазір жиналғаны (₸)',monthly:'Ай сайын жинайтын сома (₸)',run:'Сценарийлерді есептеу',conservative:'Сақтық',baseline:'Негізгі',ambitious:'Жедел',months:'ай',unreachable:'Нөлдік жарнамен есептелмейді',done:'Мақсат орындалды',assumptions:'Модель болжамдары',note:'Есеп пайызды, инфляцияны, табыстың өзгеруін, күтпеген шығындар мен комиссияларды ескермейді. Бұл — сценарийлік модель, кепілдік емес.',invalid:'Мәндерді тексер: мақсат нөлден жоғары, қалған сомалар теріс болмауы керек.',remaining:'Жинау қалды'},
    en:{title:'Future Simulator',sub:'Compare three savings scenarios for your goal.',target:'Target amount (₸)',current:'Already saved (₸)',monthly:'Planned monthly contribution (₸)',run:'Calculate scenarios',conservative:'Conservative',baseline:'Baseline',ambitious:'Accelerated',months:'months',unreachable:'Cannot calculate with a zero contribution',done:'Goal already reached',assumptions:'Model assumptions',note:'The calculation excludes interest, inflation, income changes, unexpected expenses and fees. This is a scenario model, not a promise.',invalid:'Check the values: target must be positive and other amounts cannot be negative.',remaining:'Remaining to save'}
  };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = value => new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(value)+' ₸';
  function render(lang) {
    const c = COPY[lang] || COPY.ru;
    const host = document.getElementById('content');
    host.innerHTML = '<section style="display:grid;gap:14px;"><div class="card"><div class="clbl"><i class="fas fa-chart-line"></i> '+esc(c.title)+'</div><h2 style="margin:8px 0;font-size:22px;">'+esc(c.sub)+'</h2><div class="grid3" style="margin-top:14px;">'+
      field('fsTarget',c.target,'100000')+field('fsCurrent',c.current,'0')+field('fsMonthly',c.monthly,'10000')+
      '</div><button class="btn btn-primary" id="fsRun" style="margin-top:12px;"><i class="fas fa-calculator"></i> '+esc(c.run)+'</button><div id="fsError" class="auth-error hidden" style="margin-top:10px;"></div></div><div id="fsResults" class="grid3"></div><div class="card"><div class="clbl">'+esc(c.assumptions)+'</div><p style="font-size:12px;line-height:1.7;color:var(--tx2);">'+esc(c.note)+'</p></div></section>';
    host.querySelector('#fsRun').addEventListener('click', () => {
      const input = {target:host.querySelector('#fsTarget').value,current:host.querySelector('#fsCurrent').value,monthly:host.querySelector('#fsMonthly').value};
      const error = host.querySelector('#fsError');
      try {
        const result = root.MYWAY_FUTURE_SIMULATOR_ENGINE.simulate(input);
        error.classList.add('hidden');
        const labels = {conservative:c.conservative,baseline:c.baseline,ambitious:c.ambitious};
        host.querySelector('#fsResults').innerHTML = result.scenarios.map(item => {
          const duration = item.months === null ? c.unreachable : item.months === 0 ? c.done : item.months+' '+c.months;
          const width = item.months === null ? 0 : item.months === 0 ? 100 : Math.min(100,Math.round(result.target/Math.max(result.target,item.totalContributed)*100));
          return '<div class="card"><div class="clbl">'+esc(labels[item.id])+'</div><div class="bal-amount" style="font-size:22px;margin:10px 0;">'+esc(duration)+'</div><div style="height:7px;background:var(--bg4);border-radius:8px;overflow:hidden;"><div style="height:100%;width:'+width+'%;background:var(--acc2);"></div></div><div style="font-size:12px;color:var(--tx2);margin-top:8px;">'+esc(money(item.monthlyContribution))+' / '+esc(c.months)+'</div></div>';
        }).join('');
      } catch (err) {
        error.textContent = c.invalid;
        error.classList.remove('hidden');
        host.querySelector('#fsResults').innerHTML = '';
      }
    });
  }
  function field(id,label,placeholder) {
    return '<div class="fgrp"><label for="'+id+'">'+esc(label)+'</label><input class="finput wf" id="'+id+'" type="number" min="0" step="100" placeholder="'+placeholder+'" value="'+placeholder+'"></div>';
  }
  const api = { render };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.MYWAY_FUTURE_SIMULATOR = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
