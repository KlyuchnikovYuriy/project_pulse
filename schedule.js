/* PULSE — интерактив страницы «Расписание»: модалка с расписанием направления */

(function () {
  'use strict';

  /* ---------- Дни недели ---------- */
  const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  /* ---------- Данные расписания направлений ---------- */
  const schedules = {
    functional: {
      zone: 'Функционалка',
      title: 'Функциональный тренинг',
      slots: ['10:00–12:00', '14:00–16:00', '17:00–19:00', '20:00–21:00'],
      duration: '60 минут',
      days: [true, false, true, false, true, true, false]
    },
    strength: {
      zone: 'Силовой зал',
      title: 'Силовая подготовка',
      slots: ['11:00–13:00', '15:00–17:00', '18:00–20:00', '21:00–22:00'],
      duration: '75 минут',
      days: [true, true, false, true, false, true, false]
    },
    boxing: {
      zone: 'Зал бокса',
      title: 'Бокс',
      slots: ['15:00–16:30', '17:00–18:30', '19:30–21:00'],
      duration: '90 минут',
      days: [false, true, true, false, true, false, true]
    },
    kickboxing: {
      zone: 'Зал бокса',
      title: 'Кикбоксинг',
      slots: ['14:00–15:30', '16:00–17:30', '18:30–20:00'],
      duration: '90 минут',
      days: [true, false, true, true, false, true, false]
    },
    crossfit: {
      zone: 'Функционалка',
      title: 'Круговая тренировка',
      slots: ['09:00–09:45', '11:00–11:45', '15:00–15:45', '19:15–20:00'],
      duration: '45 минут',
      days: [true, true, true, false, true, false, true]
    },
    stretch: {
      zone: 'Восстановление',
      title: 'Растяжка и мобильность',
      slots: ['12:00–12:50', '15:00–15:50', '19:00–19:50', '21:10–22:00'],
      duration: '50 минут',
      days: [false, true, false, true, true, false, true]
    }
  };

  /* ---------- Элементы модалки ---------- */
  const modal = document.getElementById('scheduleModal');
  const modalZone = document.getElementById('modalZone');
  const modalTitle = document.getElementById('modalTitle');
  const modalTime = document.getElementById('modalTime');
  const modalDuration = document.getElementById('modalDuration');
  const modalDaysHead = document.getElementById('modalDaysHead');
  const modalDaysCells = document.getElementById('modalDaysCells');

  if (!modal) return;

  let lastFocused = null;

  /* ---------- Отрисовка дней недели ---------- */
  const renderDays = (days) => {
    modalDaysHead.innerHTML = DAYS
      .map((d) => `<span class="modal__day">${d}</span>`)
      .join('');

    modalDaysCells.innerHTML = days
      .map((hasTraining, i) =>
        `<span class="modal__cell${hasTraining ? ' is-active' : ''}" aria-label="${DAYS[i]}: ${hasTraining ? 'тренировка есть' : 'тренировки нет'}"></span>`
      )
      .join('');
  };

  /* ---------- Открытие модалки ---------- */
  const openModal = (key) => {
    const data = schedules[key];
    if (!data) return;

    modalZone.textContent = data.zone;
    modalTitle.textContent = data.title;
    modalTime.innerHTML = data.slots
      .map((slot) => `<span class="modal__time-slot">${slot}</span>`)
      .join(', ');
    modalDuration.innerHTML = `Длительность тренировки — <strong>${data.duration}</strong>`;
    renderDays(data.days);

    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('.modal__close');
    if (closeBtn) closeBtn.focus();
  };

  /* ---------- Закрытие модалки ---------- */
  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  /* ---------- Клик / Enter по карточке ---------- */
  document.querySelectorAll('.schedule-card[data-direction]').forEach((card) => {
    const key = card.dataset.direction;

    card.addEventListener('click', () => openModal(key));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(key);
      }
    });
  });

  /* ---------- Закрытие ---------- */
  modal.querySelectorAll('[data-modal-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
})();