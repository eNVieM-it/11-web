/* ==========================================================================
   УРОК 15: ЗАХИСТ ВЛАСНОГО ВЕБ-ПРОЄКТУ
   Інтерактивні модулі:
     1. Pre-Defense QA & a11y чек-ліст
     2. Таймер репетиції захисту (3 або 5 хв)
     3. Калькулятор критеріїв оцінювання (0–12 балів)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. QA & A11Y ЧЕК-ЛІСТ ГОТОВНОСТІ ДО ЗАХИСТУ
     ------------------------------------------------------------------------ */
  function initQaChecklist() {
    const checkboxes = document.querySelectorAll('.qa-checkbox');
    const fill = document.getElementById('qaProgressFill');
    const statusBadge = document.getElementById('qaStatusBadge');
    const heroReadiness = document.getElementById('heroReadinessText');
    if (!checkboxes.length || !fill || !statusBadge) return;

    function update() {
      const checked = Array.from(checkboxes).filter(c => c.checked).length;
      const pct = Math.round((checked / checkboxes.length) * 100);
      fill.style.width = pct + '%';

      if (pct === 100) {
        statusBadge.textContent = `🏆 ${checked}/${checkboxes.length} (100%) · Готово до захисту!`;
        statusBadge.classList.add('ready');
      } else if (pct >= 70) {
        statusBadge.textContent = `👍 ${checked}/${checkboxes.length} (${pct}%) · Майже готово`;
        statusBadge.classList.remove('ready');
      } else {
        statusBadge.textContent = `🛠️ ${checked}/${checkboxes.length} (${pct}%) · Потребує перевірки`;
        statusBadge.classList.remove('ready');
      }

      if (heroReadiness) {
        heroReadiness.textContent = `${pct}% (${checked} з ${checkboxes.length} пунктів)`;
      }
    }

    checkboxes.forEach(cb => cb.addEventListener('change', update));
    update();
  }

  /* ------------------------------------------------------------------------
     2. ТАЙМЕР РЕПЕТИЦІЇ ЗАХИСТУ
     ------------------------------------------------------------------------ */
  function initPitchTimer() {
    const display = document.getElementById('pitchTimerDisplay');
    const startBtn = document.getElementById('timerStartBtn');
    const pauseBtn = document.getElementById('timerPauseBtn');
    const resetBtn = document.getElementById('timerResetBtn');
    const preset3Btn = document.getElementById('timerPreset3Btn');
    const preset5Btn = document.getElementById('timerPreset5Btn');
    if (!display || !startBtn || !pauseBtn || !resetBtn) return;

    let defaultSeconds = 180;
    let remaining = defaultSeconds;
    let intervalId = null;

    function format(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    function render() {
      display.textContent = format(remaining);
    }

    function stop() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    }

    startBtn.addEventListener('click', () => {
      if (intervalId) return;
      if (remaining <= 0) remaining = defaultSeconds;
      intervalId = setInterval(() => {
        if (remaining > 0) {
          remaining--;
          render();
        } else {
          stop();
        }
      }, 1000);
    });

    pauseBtn.addEventListener('click', stop);

    resetBtn.addEventListener('click', () => {
      stop();
      remaining = defaultSeconds;
      render();
    });

    if (preset3Btn) {
      preset3Btn.addEventListener('click', () => {
        stop();
        defaultSeconds = 180;
        remaining = 180;
        render();
      });
    }

    if (preset5Btn) {
      preset5Btn.addEventListener('click', () => {
        stop();
        defaultSeconds = 300;
        remaining = 300;
        render();
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     3. КАЛЬКУЛЯТОР КРИТЕРІЇВ ОЦІНЮВАННЯ (0–12 БАЛІВ)
     ------------------------------------------------------------------------ */
  function initRubricCalculator() {
    const sliders = document.querySelectorAll('.rubric-slider');
    const totalEl = document.getElementById('rubricTotalScore');
    const levelEl = document.getElementById('rubricGradeLevel');
    if (!sliders.length || !totalEl || !levelEl) return;

    function update() {
      let sum = 0;
      sliders.forEach(slider => {
        const val = Number(slider.value) || 0;
        sum += val;
        const out = document.getElementById(slider.dataset.out || '');
        if (out) out.textContent = `${val} / 3`;
      });

      totalEl.textContent = `${sum} / 12 балів`;
      if (sum >= 10) levelEl.textContent = 'Високий рівень (відмінно)';
      else if (sum >= 7) levelEl.textContent = 'Достатній рівень (добре)';
      else if (sum >= 4) levelEl.textContent = 'Середній рівень';
      else levelEl.textContent = 'Початковий рівень (доопрацювати проєкт)';
    }

    sliders.forEach(s => s.addEventListener('input', update));
    update();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initQaChecklist();
    initPitchTimer();
    initRubricCalculator();
    console.log('🚀 Урок 15 (Захист власного веб-проєкту) успішно ініціалізовано!');
  });
})();
