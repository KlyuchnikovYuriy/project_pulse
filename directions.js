/* PULSE — интерактив страницы «Направления»: модалка с описанием */

(function () {
  'use strict';

  /* ---------- Данные направлений ---------- */
  const directions = {
    functional: {
      zone: 'Функционалка',
      title: 'Функциональный тренинг',
      desc: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
      ],
      coaches: ['Алексей Морозов', 'Марина Соколова'],
      price: 'от 700 ₽ / занятие'
    },
    strength: {
      zone: 'Силовой зал',
      title: 'Силовая подготовка',
      desc: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.'
      ],
      coaches: ['Дмитрий Волков', 'Екатерина Белова'],
      price: 'от 800 ₽ / занятие'
    },
    boxing: {
      zone: 'Зал бокса',
      title: 'Бокс',
      desc: [
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
        'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.'
      ],
      coaches: ['Игорь Лебедев', 'Анна Тарасова'],
      price: 'от 900 ₽ / занятие'
    },
    kickboxing: {
      zone: 'Зал бокса',
      title: 'Кикбоксинг',
      desc: [
        'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem.',
        'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati.'
      ],
      coaches: ['Сергей Орлов', 'Ольга Крылова'],
      price: 'от 900 ₽ / занятие'
    },
    crossfit: {
      zone: 'Функционалка',
      title: 'Круговая тренировка',
      desc: [
        'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
        'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.'
      ],
      coaches: ['Павел Никитин', 'Юлия Ершова'],
      price: 'от 750 ₽ / занятие'
    },
    stretch: {
      zone: 'Восстановление',
      title: 'Растяжка и мобильность',
      desc: [
        'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore.',
        'Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.'
      ],
      coaches: ['Ксения Ларина', 'Максим Громов'],
      price: 'от 650 ₽ / занятие'
    }
  };

  /* ---------- Элементы модалки ---------- */
  const modal = document.getElementById('directionModal');
  const modalZone = document.getElementById('modalZone');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalCoaches = document.getElementById('modalCoaches');
  const modalPrice = document.getElementById('modalPrice');

  if (!modal) return;

  let lastFocused = null;

  const openModal = (key) => {
    const data = directions[key];
    if (!data) return;

    modalZone.textContent = data.zone;
    modalTitle.textContent = data.title;
    modalDesc.innerHTML = data.desc.map((p) => `<p>${p}</p>`).join('');
    modalCoaches.innerHTML = data.coaches.map((c) => `<li>${c}</li>`).join('');
    modalPrice.textContent = data.price;

    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('.modal__close');
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  /* ---------- Открытие по клику/Enter на карточке ---------- */
  document.querySelectorAll('.direction-card[data-direction]').forEach((card) => {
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
