// A self-contained illustration. No microphone, network or personal data.
(() => {
  const strings = {
    en: {
      titles: ['Say what you spent.', 'Check and save.', 'See your week.'],
      steps: [
        'With Pullar Premium, tap the mic and describe a purchase or payment.',
        'Check the amount and category. You can edit either one before you save.',
        'See the new balance, daily spending and totals by category. Income changes your balance without adding to expenses.'
      ],
      samples: ['Lunch', 'Taxi', 'Salary'],
      speech: ['12 dollars for lunch', '18 dollars for a taxi', 'Salary of 3,200 dollars'],
      cats: ['Eating out', 'Transport', 'Groceries', 'Salary'],
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      account: 'Sample account', balance: 'Balance', expenses: 'Expenses', average: 'Avg', breakdown: 'Spending by category',
      recent: 'Recent transactions', save: 'Save', saved: 'Saved',
      weekly: 'This week', edit: 'Review entry', label: 'Pullar demo', theme: 'Dark mode',
      pause: 'Pause demo', play: 'Play demo', close: 'Close demo', choose: 'Sample transaction'
    },
    es: {
      titles: ['Di cuánto gastaste.', 'Revisa y guarda.', 'Consulta tu semana.'],
      steps: [
        'Con Pullar Premium, toca el micrófono y describe una compra o un ingreso.',
        'Comprueba el importe y la categoría. Puedes modificar ambos antes de guardar.',
        'Consulta el saldo y los gastos por día y categoría. Los ingresos cambian tu saldo sin aumentar los gastos.'
      ],
      samples: ['Comida', 'Taxi', 'Sueldo'],
      speech: ['12 dólares por la comida', '18 dólares de taxi', 'Sueldo de 3200 dólares'],
      cats: ['Comidas', 'Transporte', 'Compras', 'Sueldo'],
      days: ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'],
      account: 'Cuenta de ejemplo', balance: 'Saldo', expenses: 'Gastos', average: 'Media', breakdown: 'Gastos por categoría',
      recent: 'Movimientos recientes', save: 'Guardar', saved: 'Guardado',
      weekly: 'Esta semana', edit: 'Revisar', label: 'Demo de Pullar', theme: 'Modo oscuro',
      pause: 'Pausar demo', play: 'Reproducir demo', close: 'Cerrar demo', choose: 'Ejemplo'
    },
    ru: {
      titles: ['Назовите сумму.', 'Проверьте запись.', 'Итоги недели.'],
      steps: [
        'В Pullar Premium нажмите на микрофон и скажите, сколько потратили или получили.',
        'Проверьте сумму и категорию. Их можно изменить перед сохранением.',
        'Посмотрите баланс и расходы по дням и категориям. Доходы меняют баланс, но не увеличивают расходы.'
      ],
      samples: ['Обед', 'Такси', 'Зарплата'],
      speech: ['12 долларов за обед', '18 долларов за такси', 'Зарплата 3200 долларов'],
      cats: ['Кафе', 'Транспорт', 'Продукты', 'Зарплата'],
      days: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
      account: 'Пример счёта', balance: 'Баланс', expenses: 'Расходы', average: 'В среднем', breakdown: 'Расходы по категориям',
      recent: 'Последние операции', save: 'Сохранить', saved: 'Готово',
      weekly: 'За неделю', edit: 'Проверка', label: 'Демо Pullar', theme: 'Тёмная тема',
      pause: 'Пауза', play: 'Запустить демо', close: 'Закрыть демо', choose: 'Пример операции'
    }
  };
  const t = strings[document.documentElement.lang] || strings.en;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const preview = document.querySelector('#preview');
  const watch = document.querySelector('#watch');
  const icons = {
    wallet: '<rect x="2" y="5" width="20" height="15" rx="4"/><path d="M2 10h20M6 15h4"/>',
    mic: '<rect x="8.5" y="2" width="7" height="13" rx="3.5" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v4"/>',
    fork: '<path d="M4 3v5q0 4 4 4t4-4V3M8 3v18M19 3q-4 2-4 10h4m0-10v18"/>',
    car: '<path d="m4 10 2-5h12l2 5M3 16v4m18-4v4M6 13h1m10 0h1"/><rect x="2" y="10" width="20" height="7" rx="2"/>',
    bag: '<path d="M5 7h14l2 14H3L5 7Zm4 2V5a3 3 0 0 1 6 0v4"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12q9 4 18 0"/>',
    plus: '<path d="M4 12h16M12 4v16"/>',
    pie: '<path d="M10 3a9 9 0 1 0 11 11H10ZM14 3v7h7a9 9 0 0 0-7-7Z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m10 2-.7 2.5-2.2 1-2.4-.8-2 3 1.7 2-.2 3-1.7 2.2 1.9 3.5 2.8-.6 2 1.2.7 2.8h4l.7-2.8 2.2-1.2 2.7.6 2-3.5-1.8-2.2v-3l1.7-2-2-3-2.5.8-2.2-1L14 2Z"/>',
    play: '<path fill="currentColor" d="M7 4v16l13-8Z"/>',
    pause: '<path stroke-width="4" d="M8 5v14M16 5v14"/>',
    close: '<path d="M5 5l14 14M5 19 19 5"/>',
    moon: '<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  };
  function icon(name) {
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
  }
  function badge(i) {
    return `<span class="badge b${i}">${icon(['fork','car','bag','case'][i])}</span>`;
  }
  const samples = [
    { amount: -12, category: 0 },
    { amount: -18, category: 1 },
    { amount: 3200, category: 3 }
  ];
  const dollars = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const amountText = n => (n < 0 ? '−' : '+') + dollars(Math.abs(n));
  const bars = [9,17,11,29,39,20,10,18,29,14,10,21,44,34,18,26,12,8,17,33,45,21,11,18,9,14,25,36,21,13,20,11,6];
  const tour = document.createElement('div');
  tour.className = 'tour';
  tour.setAttribute('role', 'group');
  tour.setAttribute('aria-label', t.label);
  tour.innerHTML = `
    <div class="model" role="img" aria-label="">
      <div class="device" aria-hidden="true">
        <div class="screen">
          <div class="status"><b>9:41</b><i></i>
            <svg viewBox="0 0 70 14" fill="currentColor">
              <path d="M0 13V9h3v4zm5 0V6h3v7zm5 0V3h3v10zm5 0V0h3v13z"/>
              <path d="M24 4q9-8 18 0l-2 2q-7-6-14 0zm3 3q6-5 12 0l-2 2q-4-3-8 0zm3 3q3-3 6 0l-3 3z"/>
              <rect x="47" y="1" width="20" height="12" rx="3" stroke="currentColor" fill="none" opacity=".6"/><rect x="48.6" y="2.5" width="17" height="9" rx="2"/><path d="M69 5q2 2 0 4z"/>
            </svg>
          </div>
          <div class="utilities"><span>${icon('wallet')}${t.account}</span>${icon('pie')}${icon('settings')}</div>
          <div class="balance">${t.balance}<strong></strong></div>
          <div class="expense-label">${t.expenses}<span></span></div>
          <div class="plot">
          <svg class="trend" viewBox="0 0 350 134" preserveAspectRatio="none">
            <defs>
              <linearGradient id="ink" x2="0" y2="1">
                <stop stop-color="#d9733d" stop-opacity=".62"/>
                <stop offset="1" stop-color="#d9733d" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <path class="area" fill="url(#ink)"/>
            <path class="mean" stroke="currentColor" stroke-dasharray="4 4" opacity=".4"/>
            <path class="line" stroke="var(--trace)" stroke-width="2.6" fill="none"/>
            <circle class="point" cx="325" r="5.5" stroke="var(--screen)" stroke-width="2" fill="var(--trace)"/>
          </svg>
          <span class="sunday"></span>
          </div>
          <div class="axis">${t.days.map(d => `<span>${d}</span>`).join('')}</div>
          <div class="categories">
            <b>${t.breakdown}</b>
            <div class="tiles">${[0,1,2].map(i => `<div>${badge(i)}${t.cats[i]}<strong></strong></div>`).join('')}</div>
          </div>
          <div class="ledger"><b>${t.recent}</b><div class="entries"></div></div>
          <div class="dock">${icon('plus')}${icon('mic')}</div>
        </div>
      </div>
      <div class="callout" aria-hidden="true">
        <div class="record">
          <span class="voice">${icon('mic')}</span>
          <div><div class="bars">${bars.map((v,i) => `<i style="height:${v*2}%;animation-delay:-${i*173}ms"></i>`).join('')}</div>
          <strong class="phrase"></strong></div>
        </div>
        <div class="review">
          <div>${t.edit}<b class="save">${t.save}</b></div>
          <div class="draft"></div>
        </div>
        <div class="insight">
          <div>${t.weekly}<strong class="spent"></strong></div>
          <div class="allocation"><i class="b0"></i><i class="b1"></i><i class="b2"></i></div>
          <div class="share"></div>
        </div>
      </div>
    </div>
    <div class="transport">
      <button class="playback"></button>
      ${t.titles.map(title => `<button class="seek" aria-label="${title}"><span></span></button>`).join('')}
    </div>`;
  const dialog = document.createElement('dialog');
  dialog.className = 'theatre';
  dialog.setAttribute('aria-label', t.label);
  dialog.innerHTML = `
    <div class="toolbar">
      <div class="samples" role="group" aria-label="${t.choose}">${t.samples.map(name => `<button>${name}</button>`).join('')}</div>
      <button class="mode" aria-label="${t.theme}" aria-pressed="false">${icon('moon')}</button>
      <button class="dismiss" aria-label="${t.close}" autofocus>${icon('close')}</button>
    </div>
    <div class="stage">
      <div class="chapters">
        ${t.titles.map((title,i) => `<button class="chapter"><span>${title}</span><small>${t.steps[i]}</small></button>`).join('')}
      </div>
      <div class="player"></div>
      <p class="caption"></p>
    </div>`;
  document.body.append(dialog);
  preview.replaceChildren(tour);
  watch.hidden = false;

  const find = selector => tour.querySelector(selector);
  const playback = find('.playback');
  const save = find('.save');
  const expenseLabel = find('.expense-label span');
  const seek = [...tour.querySelectorAll('.seek')];
  const chapters = [...dialog.querySelectorAll('.chapter')];
  const examples = [...dialog.querySelectorAll('.samples button')];
  const mode = dialog.querySelector('.mode');
  const duration = [4600, 3400, 5700];
  const money = [104, 72, 148];
  const startingBalance = 4840.50;
  let sample = 0;
  let chapter = 0;
  let elapsed = 0;
  let playing = !reduced.matches;
  let visible = false;
  let frame;
  let previous;

  function transaction(category, amount) {
    return `${badge(category)}<span>${t.cats[category]}</span><strong class="${amount > 0 ? 'income' : ''}">${amountText(amount)}</strong>`;
  }

  // The same Sunday transaction changes the balance, chart, category and recent activity.
  function render() {
    const { amount, category } = samples[sample];
    const saved = chapter === 2;
    const delta = saved ? amount : 0;
    const costs = money.map((value, i) => i === category ? value - delta : value);
    const sum = costs.reduce((a, b) => a + b, 0);
    const sunday = 20 - Math.min(delta, 0);
    const end = 126 - sunday * 1.25;
    find('.sunday').textContent = '$' + sunday;
    find('.sunday').style.top = (end / 134 * 100) + '%';
    const curve = `M-10 106 H25 C48 106 52 36 75 36 S102 91 125 91 S152 18.5 175 18.5 S202 81 225 81 S252 43.5 275 43.5 S302 ${end} 325 ${end} H360`;
    tour.dataset.step = chapter;
    dialog.querySelector('.caption').textContent = t.steps[chapter];
    find('.line').setAttribute('d', curve);
    find('.mean').setAttribute('d', 'M0 ' + (126 - sum / 7 * 1.25) + 'H350');
    find('.area').setAttribute('d', curve + ' V134 H-10 Z');
    find('.point').setAttribute('cy', end);
    find('.balance strong').textContent = dollars(startingBalance + delta);
    expenseLabel.textContent = t.average + ' ' + dollars(sum / 7);
    tour.classList.remove('reveal');
    tour.querySelectorAll('.tiles strong').forEach((node, i) => node.textContent = dollars(costs[i]));
    tour.querySelectorAll('.allocation i').forEach((node, i) => node.style.flex = costs[i]);
    find('.entries').innerHTML = '<div>' + (saved ? transaction(category, amount) : transaction(2, -20)) + '</div>';
    find('.phrase').textContent = '“' + t.speech[sample] + '”';
    find('.draft').innerHTML = transaction(category, amount);
    find('.spent').textContent = dollars(sum);
    find('.share').innerHTML = amount > 0 ? transaction(category, amount)
      : badge(category) + '<span>' + t.cats[category] + '</span><strong>' + dollars(costs[category]) + '</strong>';
    find('.model').setAttribute('aria-label', [
      t.speech[sample], t.edit + ' · ' + t.cats[category] + ' ' + amountText(amount),
      t.saved + ' · ' + t.balance + ' ' + dollars(startingBalance + delta) + ' · ' + t.expenses + ' ' + dollars(sum)
    ][chapter]);
    [seek, chapters, examples].forEach(group => group.forEach((el,i) => {
      el.setAttribute('aria-pressed', i === (group === examples ? sample : chapter));
    }));
    progress();
  }

  function progress() {
    seek[chapter].style.setProperty('--played', elapsed / duration[chapter]);
    const saving = chapter === 1 && elapsed > duration[1] - 650;
    const revealed = chapter === 2 && (elapsed > 3150 || reduced.matches);
    if (revealed && !tour.classList.contains('reveal')) {
      tour.classList.add('reveal');
      expenseLabel.textContent = t.weekly + ' ' + find('.spent').textContent;
    }
    if (saving !== save.classList.contains('done')) {
      save.classList.toggle('done', saving);
      save.textContent = saving ? t.saved : t.save;
    }
  }
  function tick(now) {
    elapsed += previous ? Math.min(100, now - previous) : 0;
    previous = now;
    if (elapsed >= duration[chapter]) {
      chapter = (chapter + 1) % duration.length;
      elapsed = 0;
      render();
    } else {
      progress();
    }
    frame = requestAnimationFrame(tick);
  }
  function syncPlayback() {
    cancelAnimationFrame(frame);
    previous = 0;
    const active = playing && visible && !document.hidden;
    tour.classList.toggle('running', active);
    playback.setAttribute('aria-label', playing ? t.pause : t.play);
    playback.innerHTML = icon(playing ? 'pause' : 'play');
    if (active) frame = requestAnimationFrame(tick);
  }
  function start(index, run) {
    chapter = index;
    elapsed = 0;
    playing = run;
    tour.classList.toggle('still', !run);
    render();
    syncPlayback();
  }
  playback.onclick = () => {
    playing = !playing;
    if (playing) tour.classList.remove('still');
    syncPlayback();
  };
  for (const group of [seek, chapters]) {
    group.forEach((button, i) => button.onclick = () => start(i, playing));
  }
  examples.forEach((button, i) => button.onclick = () => {
    sample = i;
    start(0, playing);
  });
  mode.onclick = () => {
    const dark = tour.classList.toggle('night');
    mode.setAttribute('aria-pressed', dark);
    mode.innerHTML = icon(dark ? 'sun' : 'moon');
  };
  let resume;
  watch.onclick = () => {
    resume = { chapter, playing, sample };
    dialog.querySelector('.player').append(tour);
    dialog.showModal();
    dialog.scrollTop = 0;
    start(0, !reduced.matches);
  };
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    preview.append(tour);
    sample = resume.sample;
    start(resume.chapter, resume.playing && !reduced.matches);
    watch.focus({ preventScroll: true });
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(tour);
  document.addEventListener('visibilitychange', syncPlayback);
  reduced.onchange = () => start(chapter, !reduced.matches);
  render();
  syncPlayback();
})();
