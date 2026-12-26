/* PULSE — интерактив страницы «О студии»: счётчики, фильтр оборудования */

(function () {
  'use strict';

  /* ---------- Анимированные счётчики в блоке цифр ---------- */
  const counters = document.querySelectorAll('.stat-big__num[data-count]');

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutCubic — плавное замедление к концу
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (counters.length) {
    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((el) => counterObserver.observe(el));
    } else {
      counters.forEach((el) => { el.textContent = el.dataset.count; });
    }
  }

  /* ---------- Фильтр карточек оборудования по зонам ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const equipCards = document.querySelectorAll('.equip-card[data-zone]');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

      equipCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.zone === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
})();