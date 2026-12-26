/* PULSE — звуки интерфейса + фиксированная кнопка отключения звука */

(function () {
  'use strict';

  const STORAGE_KEY = 'pulse-sound-muted';

  /* ---------- Состояние ---------- */
  let muted = false;
  try { muted = localStorage.getItem(STORAGE_KEY) === '1'; } catch (err) { muted = false; }

  /* ---------- Аудиоконтекст (создаётся при первом действии пользователя) ---------- */
  let ctx = null;
  let master = null;

  const ensureCtx = () => {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.4;
      master.connect(ctx.destination);
    } catch (err) {
      ctx = null;
    }
    return ctx;
  };

  const unlock = () => {
    const c = ensureCtx();
    if (c && c.state === 'suspended') c.resume();
  };

  /* ---------- Синтез одного тона ---------- */
  const tone = (opts) => {
    const c = ensureCtx();
    if (!c) return;
    if (c.state === 'suspended') c.resume();

    const freq = opts.freq;
    const dur = opts.dur || 0.1;
    const gain = opts.gain || 0.15;
    const t0 = c.currentTime + (opts.delay || 0);

    const osc = c.createOscillator();
    const g = c.createGain();

    osc.type = opts.type || 'triangle';
    osc.frequency.setValueAtTime(freq, t0);
    if (opts.to) osc.frequency.exponentialRampToValueAtTime(opts.to, t0 + dur);

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  };

  /* ---------- Звуки ---------- */
  const sounds = {
    // клик — короткий «щелчок»
    click: () => tone({ freq: 470, to: 130, dur: 0.09, gain: 0.18 }),
    // наведение — тихий высокий «тук»
    hover: () => tone({ freq: 1150, type: 'sine', dur: 0.06, gain: 0.045 }),
    // успешная отправка анкеты — восходящий аккорд
    success: () => {
      [523.25, 659.25, 783.99].forEach((f, i) =>
        tone({ freq: f, type: 'triangle', dur: 0.22, gain: 0.15, delay: i * 0.09 })
      );
      tone({ freq: 1046.5, type: 'sine', dur: 0.4, gain: 0.11, delay: 0.27 });
    }
  };

  const play = (name) => {
    if (muted) return;
    const fn = sounds[name];
    if (fn) fn();
  };

  /* ---------- Кнопка отключения звука ---------- */
  const iconOn =
    '<svg class="sound-toggle__icon sound-toggle__icon--on" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
    '<path d="M11 5L6 9H3v6h3l5 4V5z" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';

  const iconOff =
    '<svg class="sound-toggle__icon sound-toggle__icon--off" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
    '<path d="M11 5L6 9H3v6h3l5 4V5z" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M16 9l5 6M21 9l-5 6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sound-toggle';
  btn.innerHTML = iconOn + iconOff;

  const applyState = () => {
    btn.classList.toggle('is-muted', muted);
    btn.setAttribute('aria-pressed', String(muted));
    btn.setAttribute('aria-label', muted ? 'Включить звук' : 'Выключить звук');
    btn.title = muted ? 'Включить звук' : 'Выключить звук';
  };
  applyState();

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    muted = !muted;
    try { localStorage.setItem(STORAGE_KEY, muted ? '1' : '0'); } catch (err) {}
    applyState();
    if (!muted) { unlock(); play('click'); }
  });

  /* Стек с кнопкой «Наверх» и кнопкой звука — правый нижний угол */
  const toTop = document.getElementById('toTop');
  if (toTop) {
    const dock = document.createElement('div');
    dock.className = 'fab-dock';
    dock.appendChild(toTop);
    dock.appendChild(btn);
    document.body.appendChild(dock);
  } else {
    btn.classList.add('sound-toggle--standalone');
    document.body.appendChild(btn);
  }

  /* ---------- Разблокировка аудио по первому действию ---------- */
  ['pointerdown', 'keydown'].forEach((evt) =>
    window.addEventListener(evt, unlock, { once: true, passive: true })
  );

  /* ---------- Клик по кнопкам и ссылкам ---------- */
  const CLICK_SELECTOR = 'button, a, [role="button"], .section-option';

  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;
    if (e.target.closest('.sound-toggle')) return;
    if (e.target.closest(CLICK_SELECTOR)) play('click');
  });

  /* ---------- Наведение на карточки и интерактивные объекты ---------- */
  const HOVER_SELECTOR = [
    '.btn', '.nav__link', '.filter-btn', '.back-home', '.footer__contact',
    '.hero__more', '.scroll-hint', '.schedule-card', '.direction-card',
    '.goal__card', '.equip-card', '.timeline__card', '.section-option', '.stat'
  ].join(', ');

  document.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    if (!(e.target instanceof Element)) return;
    const el = e.target.closest(HOVER_SELECTOR);
    if (!el) return;
    // не играем повторно, если курсор просто перешёл внутри того же объекта
    if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
    play('hover');
  });

  /* ---------- Публичный API ---------- */
  window.PulseSound = {
    play: play,
    unlock: unlock,
    isMuted: () => muted,
    toggle: () => btn.click()
  };
})();