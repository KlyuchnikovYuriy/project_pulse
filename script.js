/* PULSE — интерактив: шапка, появление блоков, тост */

(function () {
  'use strict';

  /* ---------- Шапка: фон при скролле + кнопка «Наверх» ---------- */
  const header = document.getElementById('header');
  const toTop = document.getElementById('toTop');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    if (toTop) toTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Мобильное меню (кнопка-гамбургер) ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  if (burger && nav) {
    const setMenu = (open) => {
      burger.classList.toggle('is-open', open);
      nav.classList.toggle('is-open', open);
      header.classList.toggle('is-menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    };

    burger.addEventListener('click', () => {
      setMenu(!nav.classList.contains('is-open'));
    });

    // Закрываем меню после выбора пункта
    nav.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) setMenu(false);
    });

    // При переходе на десктопную ширину сбрасываем состояние
    window.addEventListener('resize', () => {
      if (window.innerWidth > 940 && nav.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- Плавное появление блоков ---------- */
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Форма записи (модальное окно) ---------- */
  const sections = [
    { id: 'functional', title: 'Функциональный тренинг', zone: 'Функционалка' },
    { id: 'strength', title: 'Силовая подготовка', zone: 'Силовой зал' },
    { id: 'boxing', title: 'Бокс', zone: 'Зал бокса' },
    { id: 'kickboxing', title: 'Кикбоксинг', zone: 'Зал бокса' },
    { id: 'crossfit', title: 'Круговая тренировка', zone: 'Функционалка' },
    { id: 'stretch', title: 'Растяжка и мобильность', zone: 'Восстановление' }
  ];

  const ageGroups = [
    { value: '14-15', label: '14–15 лет' },
    { value: '16-17', label: '16–17 лет' },
    { value: '18', label: '18 лет' }
  ];

  const checkSvg =
    '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">' +
    '<path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const closeSvg =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">' +
    '<path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const arrowSvg =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">' +
    '<path d="M5 12h13M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const chevronSvg =
    '<svg class="sections-toggle__chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">' +
    '<path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const sectionOptionsHtml = sections
    .map(
      (s) =>
        '<label class="section-option">' +
        '<input type="checkbox" name="section" value="' + s.id + '" />' +
        '<span class="section-option__label">' +
        '<span class="section-option__title">' + s.title + '</span>' +
        '<span class="section-option__zone">' + s.zone + '</span>' +
        '</span></label>'
    )
    .join('');

  const ageOptionsHtml = ageGroups
    .map((a) => '<option value="' + a.value + '">' + a.label + '</option>')
    .join('');

  const signupHtml =
    '<div class="signup" id="signupModal" aria-hidden="true">' +
    '<div class="signup__overlay" data-signup-close></div>' +
    '<div class="signup__dialog" role="dialog" aria-modal="true" aria-labelledby="signupTitle">' +
    '<button type="button" class="signup__close" data-signup-close aria-label="Закрыть">' + closeSvg + '</button>' +
    '<h2 class="signup__title" id="signupTitle">Записаться</h2>' +
    '<p class="signup__subtitle">Оставь заявку — куратор свяжется с тобой и поможет выбрать первую тренировку.</p>' +
    '<form class="signup__form" id="signupForm" novalidate>' +
    '<div class="field">' +
    '<label class="field__label" for="signupName">ФИО</label>' +
    '<input class="field__input" type="text" id="signupName" name="name" placeholder="Иванов Иван Иванович" autocomplete="name" />' +
    '</div>' +
    '<div class="field">' +
    '<label class="field__label" for="signupAge">Возрастная группа</label>' +
    '<select class="field__input" id="signupAge" name="age">' +
    '<option value="" disabled selected>Выбери возрастную группу</option>' +
    ageOptionsHtml +
    '</select>' +
    '</div>' +
    '<div class="field">' +
    '<span class="field__label">Секции</span>' +
    '<button type="button" class="sections-toggle" id="sectionsToggle" aria-expanded="false" aria-controls="sectionsPanel">' +
    '<span class="sections-toggle__value is-empty" id="sectionsValue">Выбери секции</span>' +
    chevronSvg +
    '</button>' +
    '<div class="sections-panel" id="sectionsPanel">' +
    '<div class="sections-panel__inner">' +
    '<div class="sections-panel__list" role="group" aria-label="Секции">' + sectionOptionsHtml + '</div>' +
    '</div></div>' +
    '</div>' +
    '<div class="field">' +
    '<label class="field__label" for="signupPhone">Номер телефона</label>' +
    '<input class="field__input" type="tel" id="signupPhone" name="phone" placeholder="+7 (___) ___-__-__" autocomplete="tel" />' +
    '</div>' +
    '<button type="submit" class="btn btn--red btn--lg signup__submit">' +
    'Отправить заявку' + arrowSvg +
    '</button>' +
    '</form>' +
    '<div class="signup__success">' +
    '<span class="signup__success-icon">' + checkSvg + '</span>' +
    '<h2 class="signup__success-title">Заполнено, скоро с вами свяжутся</h2>' +
    '<p class="signup__success-text">Мы уже получили заявку. Куратор позвонит тебе в ближайшее время.</p>' +
    '<a href="index.html" class="btn btn--red btn--lg">На главную</a>' +
    '</div>' +
    '</div>' +
    '</div>';

  document.body.insertAdjacentHTML('beforeend', signupHtml);

  const signup = document.getElementById('signupModal');
  const signupDialog = signup.querySelector('.signup__dialog');
  const signupForm = document.getElementById('signupForm');
  const sectionsToggle = document.getElementById('sectionsToggle');
  const sectionsPanel = document.getElementById('sectionsPanel');
  const sectionsValue = document.getElementById('sectionsValue');
  const nameInput = document.getElementById('signupName');
  const ageSelect = document.getElementById('signupAge');
  const phoneInput = document.getElementById('signupPhone');

  let signupLastFocused = null;

  const openSignup = () => {
    signupLastFocused = document.activeElement;
    signup.classList.add('is-open');
    signup.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (nameInput) nameInput.focus();
  };

  const closeSignup = () => {
    signup.classList.remove('is-open');
    signup.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (signupLastFocused && typeof signupLastFocused.focus === 'function') signupLastFocused.focus();
  };

  // Открытие по всем кнопкам «Записаться»
  document.querySelectorAll('[data-open-form]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openSignup();
    });
  });

  // Закрытие
  signup.querySelectorAll('[data-signup-close]').forEach((el) => {
    el.addEventListener('click', closeSignup);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && signup.classList.contains('is-open')) closeSignup();
  });

  // Разворачивание панели секций
  if (sectionsToggle && sectionsPanel) {
    sectionsToggle.addEventListener('click', () => {
      const open = sectionsPanel.classList.toggle('is-open');
      sectionsToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Обновление текста выбранных секций
  const updateSectionsValue = () => {
    const chosen = Array.from(signup.querySelectorAll('input[name="section"]:checked')).map((c) => {
      const s = sections.find((x) => x.id === c.value);
      return s ? s.title : c.value;
    });
    if (chosen.length === 0) {
      sectionsValue.textContent = 'Выбери секции';
      sectionsValue.classList.remove('is-chosen');
      sectionsValue.classList.add('is-empty');
    } else {
      sectionsValue.textContent = chosen.length === 1 ? chosen[0] : 'Выбрано секций: ' + chosen.length;
      sectionsValue.classList.add('is-chosen');
      sectionsValue.classList.remove('is-empty');
    }
  };
  signup.querySelectorAll('input[name="section"]').forEach((cb) => {
    cb.addEventListener('change', updateSectionsValue);
  });

  // Очистка подсветки ошибки при вводе
  [nameInput, ageSelect, phoneInput].forEach((input) => {
    if (!input) return;
    const evt = input.tagName === 'SELECT' ? 'change' : 'input';
    input.addEventListener(evt, () => input.classList.remove('is-invalid'));
  });

  // Отправка формы (пока без отправки данных)
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let valid = true;
      if (!nameInput.value.trim()) { nameInput.classList.add('is-invalid'); valid = false; }
      if (!ageSelect.value) { ageSelect.classList.add('is-invalid'); valid = false; }
      if (!phoneInput.value.trim()) { phoneInput.classList.add('is-invalid'); valid = false; }

      if (!valid) {
        const firstInvalid = signup.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Данные никуда не отправляем и не сохраняем
      signupDialog.classList.add('is-success');
      signupDialog.scrollTop = 0;

      // Звук успешно отправленной анкеты
      if (window.PulseSound) window.PulseSound.play('success');
    });
  }
})();
