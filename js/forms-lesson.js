/* ==========================================================================
   УРОК 11: ІНТЕРАКТИВНІ ВЕБ-ФОРМИ. ВАЛІДАЦІЯ ТА ЗБЕРЕЖЕННЯ ДАНИХ
   Логіка інтерактивних лабораторій, демонстраторів та тесту
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeroDemo();
  initInputShowcase();
  initCopyButtons();
  initGuideInteractive();
  initValidationLab();
  initLocalStorageLab();
});

/* ---------- 1. Hero-демонстратор ---------- */
function initHeroDemo() {
  const nick = document.getElementById('heroNick');
  const email = document.getElementById('heroEmail');
  const status = document.getElementById('heroFormStatus');
  if (!nick || !email || !status) return;

  const updateStatus = () => {
    const nickOk = nick.checkValidity() && nick.value.trim().length >= 3;
    const emailOk = email.checkValidity() && email.value.trim().length > 0;

    if (nickOk && emailOk) {
      status.textContent = '✅ Форма валідна! Готова до відправки';
      status.style.color = '#10b981';
      status.style.background = 'rgba(16, 185, 129, 0.1)';
      status.style.borderColor = 'rgba(16, 185, 129, 0.25)';
    } else {
      status.textContent = '⏳ Заповніть нік (від 3 символів) та коректний email';
      status.style.color = '#f59e0b';
      status.style.background = 'rgba(245, 158, 11, 0.1)';
      status.style.borderColor = 'rgba(245, 158, 11, 0.25)';
    }
  };

  nick.addEventListener('input', updateStatus);
  email.addEventListener('input', updateStatus);
  updateStatus();
}

/* ---------- 2. Демо-контроли у вітрині елементів ---------- */
function initInputShowcase() {
  const rangeInput = document.getElementById('demoRangeInput');
  const rangeVal = document.getElementById('demoRangeVal');
  if (rangeInput && rangeVal) {
    rangeInput.addEventListener('input', () => {
      rangeVal.textContent = `${rangeInput.value} / 100`;
    });
  }

  const colorInput = document.getElementById('demoColorInput');
  const colorVal = document.getElementById('demoColorVal');
  if (colorInput && colorVal) {
    colorInput.addEventListener('input', () => {
      colorVal.textContent = colorInput.value.toUpperCase();
    });
  }
}

/* ---------- 3. Лабораторія 1: Конструктор і рентген форми ---------- */
function initValidationLab() {
  const form = document.getElementById('validationLabForm');
  if (!form) return;

  const modeButtons = document.querySelectorAll('[data-val-mode]');
  const modeDesc = document.getElementById('valModeDesc');
  const xrayPseudos = document.getElementById('xrayPseudos');
  const xrayFormData = document.getElementById('xrayFormData');
  const submitFeedback = document.getElementById('labSubmitFeedback');

  const nick = document.getElementById('labNick');
  const email = document.getElementById('labEmail');
  const pass = document.getElementById('labPass');
  const age = document.getElementById('labAge');
  const role = document.getElementById('labRole');

  const passFill = document.getElementById('passMeterFill');
  const passLabel = document.getElementById('passMeterLabel');

  let currentMode = 'js'; // 'none' | 'html5' | 'js'

  const modeDescriptions = {
    none: 'Режим «Без валідації»: атрибут novalidate вимикає перевірку браузера. Можна відправити навіть порожню форму!',
    html5: 'Режим «Тільки HTML5»: браузер сам перевіряє required, pattern, min/max і показує стандартні підказки.',
    js: 'Режим «JS + UX-підказки»: preventDefault() перехоплює відправку, а Constraint Validation API показує зрозумілі підказки під полями.'
  };

  const fields = [
    { el: nick, name: 'Нікнейм', errEl: document.getElementById('errNick') },
    { el: email, name: 'Email', errEl: document.getElementById('errEmail') },
    { el: pass, name: 'Пароль', errEl: document.getElementById('errPass') },
    { el: age, name: 'Вік', errEl: document.getElementById('errAge') },
    { el: role, name: 'Роль', errEl: document.getElementById('errRole') }
  ];

  function updatePasswordMeter() {
    if (!pass || !passFill || !passLabel) return;
    const val = pass.value;
    let score = 0;
    if (val.length >= 6) score += 1;
    if (val.length >= 10) score += 1;
    if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score += 1;
    if (/[^a-zA-Z0-9]/.test(val)) score += 1;

    const widths = ['0%', '25%', '50%', '75%', '100%'];
    const colors = ['#94a3b8', '#ef4444', '#f59e0b', '#3b82f6', '#10b981'];
    const labels = [
      'Надійність: введіть пароль (мін. 6 символів)',
      'Надійність: слабкий',
      'Надійність: середній',
      'Надійність: добрий',
      'Надійність: супер-надійний!'
    ];

    passFill.style.width = widths[score];
    passFill.style.backgroundColor = colors[score];
    passLabel.textContent = labels[score];
  }

  function clearFieldStates() {
    fields.forEach(({ el, errEl }) => {
      const wrapper = el.closest('.lab-field');
      if (wrapper) wrapper.classList.remove('is-valid', 'is-invalid');
      if (errEl) errEl.textContent = '';
    });
  }

  function getUkrainianError(el) {
    const v = el.validity;
    if (v.valueMissing) return 'Це поле обов’язкове для заповнення.';
    if (v.typeMismatch) return 'Введіть коректну електронну адресу (наприклад, alex@gmail.com).';
    if (v.tooShort) return `Занадто коротко! Мінімум ${el.minLength} символи.`;
    if (v.rangeUnderflow) return `Мінімальне значення — ${el.min}.`;
    if (v.rangeOverflow) return `Максимальне значення — ${el.max}.`;
    if (v.patternMismatch) return 'Дозволені лише латинські літери, цифри та символ _ (3–16 символів).';
    return '';
  }

  function updateXray() {
    if (xrayPseudos) {
      xrayPseudos.innerHTML = fields
        .map(({ el, name }) => {
          const isValid = el.checkValidity();
          const cls = isValid ? 'active-valid' : 'active-invalid';
          const pseudo = isValid ? ':valid' : ':invalid';
          return `<span class="pseudo-badge ${cls}">${name} → ${pseudo}</span>`;
        })
        .join('');
    }

    if (xrayFormData) {
      const fd = new FormData(form);
      const obj = {};
      for (const [k, v] of fd.entries()) {
        obj[k] = k === 'password' && v ? '•'.repeat(v.length) : v;
      }
      xrayFormData.textContent = JSON.stringify(obj, null, 2);
    }
  }

  function setMode(mode) {
    currentMode = mode;
    modeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.valMode === mode);
    });
    if (modeDesc) modeDesc.textContent = modeDescriptions[mode];
    form.noValidate = mode === 'none' || mode === 'js';
    clearFieldStates();
    if (submitFeedback) {
      submitFeedback.className = 'lab-submit-feedback';
      submitFeedback.textContent = '';
    }
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.valMode));
  });

  fields.forEach(({ el, errEl }) => {
    el.addEventListener('input', () => {
      if (el === pass) updatePasswordMeter();
      updateXray();

      if (currentMode === 'js') {
        const wrapper = el.closest('.lab-field');
        const msg = getUkrainianError(el);
        if (msg) {
          wrapper?.classList.remove('is-valid');
          wrapper?.classList.add('is-invalid');
          if (errEl) errEl.textContent = msg;
        } else {
          wrapper?.classList.remove('is-invalid');
          wrapper?.classList.add('is-valid');
          if (errEl) errEl.textContent = '';
        }
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!submitFeedback) return;

    if (currentMode === 'none') {
      submitFeedback.className = 'lab-submit-feedback show success';
      submitFeedback.textContent = '⚠️ Форму відправлено БЕЗ перевірки! У реальному проєкті це призведе до сміття в базі даних.';
      return;
    }

    if (currentMode === 'html5') {
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      submitFeedback.className = 'lab-submit-feedback show success';
      submitFeedback.textContent = '✅ HTML5-валідація пройдена! Дані готові до відправки на сервер.';
      return;
    }

    // Режим JS + UX
    let allValid = true;
    fields.forEach(({ el, errEl }) => {
      const wrapper = el.closest('.lab-field');
      const msg = getUkrainianError(el);
      if (msg) {
        allValid = false;
        wrapper?.classList.remove('is-valid');
        wrapper?.classList.add('is-invalid');
        if (errEl) errEl.textContent = msg;
      } else {
        wrapper?.classList.remove('is-invalid');
        wrapper?.classList.add('is-valid');
        if (errEl) errEl.textContent = '';
      }
    });

    if (allValid) {
      submitFeedback.className = 'lab-submit-feedback show success';
      submitFeedback.textContent = `🎉 Вітаємо, ${nick.value}! Заявку на турнір сформовано через FormData без перезавантаження сторінки.`;
    } else {
      submitFeedback.className = 'lab-submit-feedback show error';
      submitFeedback.textContent = '❌ Виправте підсвічені поля вище — ми не використовуємо дратуючий alert().';
    }
  });

  setMode('js');
  updatePasswordMeter();
  updateXray();
}

/* ---------- 4. Лабораторія 2: Симулятор LocalStorage ---------- */
function initLocalStorageLab() {
  const STORAGE_KEY = 'webtech_lesson11_draft';
  const nameInput = document.getElementById('lsName');
  const techInput = document.getElementById('lsTech');
  const ideaInput = document.getElementById('lsIdea');
  const jsonOutput = document.getElementById('lsJsonOutput');
  const statusPill = document.getElementById('lsStatusPill');
  const reloadBtn = document.getElementById('lsSimulateReloadBtn');
  const clearBtn = document.getElementById('lsClearBtn');

  if (!nameInput || !techInput || !ideaInput || !jsonOutput) return;

  function renderStorageView() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      jsonOutput.textContent = '// localStorage["webtech_lesson11_draft"] порожній';
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      jsonOutput.textContent = JSON.stringify(parsed, null, 2);
    } catch {
      jsonOutput.textContent = raw;
    }
  }

  function saveDraft() {
    const draft = {
      name: nameInput.value,
      favoriteTech: techInput.value,
      projectIdea: ideaInput.value,
      updatedAt: new Date().toLocaleTimeString('uk-UA')
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    renderStorageView();
    if (statusPill) statusPill.textContent = '💾 Автозбережено в localStorage';
  }

  function restoreDraft() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const draft = JSON.parse(raw);
      nameInput.value = draft.name || '';
      techInput.value = draft.favoriteTech || 'HTML + CSS';
      ideaInput.value = draft.projectIdea || '';
    } catch {
      // Ігноруємо пошкоджений JSON
    }
  }

  [nameInput, techInput, ideaInput].forEach((el) => {
    el.addEventListener('input', saveDraft);
  });

  if (reloadBtn) {
    reloadBtn.addEventListener('click', () => {
      nameInput.value = '';
      ideaInput.value = '';
      if (statusPill) statusPill.textContent = '🔄 Імітація перезавантаження вкладки...';
      setTimeout(() => {
        restoreDraft();
        if (statusPill) statusPill.textContent = '✅ Дані відновлено з localStorage!';
      }, 450);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      nameInput.value = '';
      techInput.value = 'HTML + CSS';
      ideaInput.value = '';
      renderStorageView();
      if (statusPill) statusPill.textContent = '🗑️ Сховище очищено (removeItem)';
    });
  }

  restoreDraft();
  renderStorageView();
}

/* ---------- 5. Кнопки «Копіювати код» у рецептах ---------- */
function initCopyButtons() {
  document.querySelectorAll('.copy-code-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;
      try {
        await navigator.clipboard.writeText(codeEl.textContent);
        const orig = btn.textContent;
        btn.textContent = '✅ Скопійовано!';
        setTimeout(() => { btn.textContent = orig; }, 1500);
      } catch {
        btn.textContent = '⚠️ Не вдалося';
      }
    });
  });
}


/* ---------- 6. Інтерактив вбудованого конспекту (#lesson-guide) ---------- */
function initGuideInteractive() {
  const rangeInput = document.getElementById('d-range');
  const rangeVal = document.getElementById('d-range-val');
  if (rangeInput && rangeVal) {
    rangeInput.addEventListener('input', () => {
      rangeVal.textContent = rangeInput.value;
    });
  }

  const colorInput = document.getElementById('d-color');
  const colorVal = document.getElementById('d-color-val');
  if (colorInput && colorVal) {
    colorInput.addEventListener('input', () => {
      colorVal.textContent = colorInput.value;
    });
  }

  const printBtn = document.getElementById('guidePrintBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}
