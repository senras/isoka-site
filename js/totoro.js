/* ==========================================================================
   isoka.dev — Totoro Illustration Crossfade Stage
   ========================================================================== */

(function (global) {
  'use strict';

  const INTERVAL_MS = 6500;

  function initTotoroStage() {
    const data = global.ISOKA_DATA;
    const i18n = global.ISOKA_I18N;
    if (!data || !i18n) return;

    const slides = data.TOTORO_SLIDES || [];
    const stageEl = document.getElementById('totoro-stage');
    const frameEl = document.getElementById('totoro-frame');
    const pillsEl = document.getElementById('totoro-pills');
    const playBtn = document.getElementById('totoro-play-btn');

    if (!stageEl || !frameEl || !pillsEl || slides.length === 0) return;

    const reducedMotion = global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentIndex = 0;
    let isManuallyPaused = reducedMotion;
    let isHovered = false;
    let timerId = null;

    // Build image elements
    const imgElements = slides.map((slide, idx) => {
      const img = document.createElement('img');
      img.src = slide.src;
      img.alt = 'Totoro — ' + i18n.t(slide.labelKey);
      img.className = 'totoro-slide' + (idx === 0 ? ' is-active' : '');
      img.setAttribute('data-ink', slide.isInk ? 'true' : 'false');
      img.loading = idx === 0 ? 'eager' : 'lazy';
      frameEl.appendChild(img);
      return img;
    });

    // Build pill buttons
    const pillButtons = slides.map((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'totoro-pill' + (idx === 0 ? ' is-active' : '');
      btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
      btn.textContent = i18n.t(slide.labelKey);
      btn.addEventListener('click', () => {
        goTo(idx);
        restartTimer();
      });
      pillsEl.appendChild(btn);
      return btn;
    });

    function goTo(index) {
      currentIndex = (index + slides.length) % slides.length;
      imgElements.forEach((img, idx) => {
        img.classList.toggle('is-active', idx === currentIndex);
      });
      pillButtons.forEach((btn, idx) => {
        const active = idx === currentIndex;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    function next() {
      goTo(currentIndex + 1);
    }

    function syncPlayButton() {
      if (!playBtn) return;
      playBtn.classList.toggle('is-paused', isManuallyPaused);
      playBtn.setAttribute('aria-pressed', isManuallyPaused ? 'true' : 'false');
      const key = isManuallyPaused ? 'totoro.play' : 'totoro.pause';
      const label = i18n.t(key);
      playBtn.setAttribute('aria-label', label);
      playBtn.setAttribute('title', label);
    }

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startTimer() {
      stopTimer();
      if (isManuallyPaused || isHovered || document.hidden) return;
      timerId = setInterval(next, INTERVAL_MS);
    }

    function restartTimer() {
      stopTimer();
      startTimer();
    }

    stageEl.addEventListener('click', () => {
      next();
      restartTimer();
    });

    stageEl.addEventListener('mouseenter', () => {
      isHovered = true;
      stopTimer();
    });

    stageEl.addEventListener('mouseleave', () => {
      isHovered = false;
      startTimer();
    });

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        isManuallyPaused = !isManuallyPaused;
        syncPlayButton();
        if (isManuallyPaused) {
          stopTimer();
        } else {
          startTimer();
        }
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopTimer();
      } else {
        startTimer();
      }
    });

    document.addEventListener('isoka:langchange', () => {
      slides.forEach((slide, idx) => {
        const label = i18n.t(slide.labelKey);
        pillButtons[idx].textContent = label;
        imgElements[idx].alt = 'Totoro — ' + label;
      });
      syncPlayButton();
    });

    syncPlayButton();
    startTimer();
  }

  global.ISOKA_TOTORO = { initTotoroStage };
})(window);
