/* ==========================================================================
   УРОК 13: ХОСТИНГ, ДОМЕННІ ІМЕНА ТА ПУБЛІКАЦІЯ САЙТУ
   Інтерактивні модулі:
     1. Hero DNS & URL Journey Visualizer
     2. Інспектор доменних імен та DNS-записів
     3. Калькулятор вибору хостингу
     4. Симулятор публікації на GitHub Pages
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. HERO: DNS & URL JOURNEY VISUALIZER
     ------------------------------------------------------------------------ */
  function initDnsHero() {
    const buttons = document.querySelectorAll('.dns-step-btn');
    const traceBox = document.getElementById('dnsTraceBox');
    if (!buttons.length || !traceBox) return;

    const stepsInfo = {
      '1': '1) Браузер отримує URL: https://school-site.edu.ua/index.html\n→ Перевіряє локальний кеш DNS на комп’ютері.',
      '2': '2) Запит до DNS-сервера (Domain Name System):\n→ «Яка IP-адреса відповідає домену school-site.edu.ua?»',
      '3': '3) DNS повертає A-запис:\n→ school-site.edu.ua → 185.199.108.153 (TTL: 3600s).',
      '4': '4) Захищене HTTPS-з’єднання (TLS 1.3 + SSL-сертифікат):\n→ Веб-сервер віддає 200 OK та HTML/CSS/JS сторінки!'
    };

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const step = btn.dataset.step || '1';
        traceBox.textContent = stepsInfo[step] || stepsInfo['1'];
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. ІНСПЕКТОР ДОМЕННИХ ІМЕН ТА DNS-ЗАПИСІВ
     ------------------------------------------------------------------------ */
  function initDomainInspector() {
    const input = document.getElementById('domainInput');
    const presets = document.querySelectorAll('.domain-preset-btn');
    const statusEl = document.getElementById('domainStatusBanner');
    const protoEl = document.getElementById('partProtocol');
    const subEl = document.getElementById('partSubdomain');
    const sldEl = document.getElementById('partSld');
    const tldEl = document.getElementById('partTld');
    const dnsBody = document.getElementById('dnsRecordsBody');
    if (!input || !statusEl || !dnsBody) return;

    function analyze(raw) {
      let val = (raw || '').trim().toLowerCase();
      let protocol = 'https://';
      if (val.startsWith('http://')) {
        protocol = 'http://';
        val = val.slice(7);
      } else if (val.startsWith('https://')) {
        protocol = 'https://';
        val = val.slice(8);
      }
      val = val.split('/')[0];

      const domainRegex = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/;
      const isValid = domainRegex.test(val);

      if (!isValid) {
        statusEl.className = 'domain-status-banner invalid';
        statusEl.textContent = '❌ Некоректне доменне ім’я. Використовуйте латиницю, цифри, дефіс та доменну зону (наприклад, portfolio.edu.ua).';
        if (protoEl) protoEl.textContent = protocol;
        if (subEl) subEl.textContent = '—';
        if (sldEl) sldEl.textContent = '—';
        if (tldEl) tldEl.textContent = '—';
        dnsBody.innerHTML = '<tr><td colspan="3">Введіть коректний домен, щоб побачити DNS-записи.</td></tr>';
        return;
      }

      const parts = val.split('.');
      let tld = '.' + parts[parts.length - 1];
      let sld = parts[parts.length - 2];
      let sub = parts.length > 2 ? parts.slice(0, parts.length - 2).join('.') : '(немає / www)';

      // Обробка двоскладових українських зон (.edu.ua, .com.ua, .gov.ua, .org.ua)
      const secondLevelUa = ['edu', 'com', 'gov', 'org', 'net', 'in'];
      if (parts.length >= 3 && parts[parts.length - 1] === 'ua' && secondLevelUa.includes(parts[parts.length - 2])) {
        tld = '.' + parts[parts.length - 2] + '.ua';
        sld = parts[parts.length - 3];
        sub = parts.length > 3 ? parts.slice(0, parts.length - 3).join('.') : '(немає / www)';
      }

      statusEl.className = 'domain-status-banner valid';
      statusEl.textContent = `✅ Коректний домен: ${val} (захищений протокол ${protocol.toUpperCase().replace('://', '')})`;

      if (protoEl) protoEl.textContent = protocol;
      if (subEl) subEl.textContent = sub;
      if (sldEl) sldEl.textContent = sld;
      if (tldEl) tldEl.textContent = tld;

      const isGithub = val.endsWith('github.io');
      const ip = isGithub ? '185.199.108.153' : '93.184.216.34';
      dnsBody.innerHTML = `
        <tr><td><strong>A</strong></td><td>${val}</td><td>${ip} (IPv4-адреса сервера)</td></tr>
        <tr><td><strong>CNAME</strong></td><td>www.${val}</td><td>${val} (псевдонім)</td></tr>
        <tr><td><strong>MX</strong></td><td>${val}</td><td>mail.${val} (поштовий сервер)</td></tr>
        <tr><td><strong>TXT</strong></td><td>${val}</td><td>v=spf1 include:_spf.example.com ~all</td></tr>
      `;
    }

    input.addEventListener('input', () => analyze(input.value));
    presets.forEach(btn => {
      btn.addEventListener('click', () => {
        input.value = btn.dataset.domain || '';
        analyze(input.value);
      });
    });

    analyze(input.value);
  }

  /* ------------------------------------------------------------------------
     3. КАЛЬКУЛЯТОР ВИБОРУ ХОСТИНГУ
     ------------------------------------------------------------------------ */
  function initHostingSelector() {
    const typeSelect = document.getElementById('projectTypeSelect');
    const budgetSelect = document.getElementById('projectBudgetSelect');
    const resultBox = document.getElementById('hostingRecommendation');
    if (!typeSelect || !budgetSelect || !resultBox) return;

    function update() {
      const type = typeSelect.value;
      const budget = budgetSelect.value;
      let title = '';
      let desc = '';

      if (type === 'static' || budget === 'free') {
        title = '☁️ Статичний хмарний хостинг (GitHub Pages / Netlify / Cloudflare Pages)';
        desc = 'Ідеально для HTML/CSS/JS сайтів, портфоліо та шкільних проєктів. Безкоштовний HTTPS, автодеплой з Git та миттєве завантаження через CDN.';
      } else if (type === 'cms') {
        title = '🏢 Віртуальний хостинг (Shared Hosting)';
        desc = 'Найкращий вибір для блогів, сайтів-візитівок і CMS (WordPress). Невисока ціна, зручна панель керування (cPanel) та готова підтримка PHP + MySQL.';
      } else if (type === 'shop') {
        title = '⚙️ VPS / VDS (Віртуальний виділений сервер)';
        desc = 'Підходить для інтернет-магазинів і веб-додатків із власною базою даних та бекендом (Node.js/Python). Гарантовані ресурси CPU/RAM і повний root-доступ.';
      } else {
        title = '🚀 Хмарна інфраструктура (Cloud: AWS / GCP / Dedicated)';
        desc = 'Для високонавантажених сервісів, онлайн-ігор та платформ із тисячами одночасних користувачів. Автомасштабування та висока відмовостійкість.';
      }

      resultBox.innerHTML = `<h4 style="margin-bottom:0.35rem;">${title}</h4><p style="margin:0;color:var(--text-muted);">${desc}</p>`;
    }

    typeSelect.addEventListener('change', update);
    budgetSelect.addEventListener('change', update);
    update();
  }

  /* ------------------------------------------------------------------------
     4. СИМУЛЯТОР ПУБЛІКАЦІЇ НА GITHUB PAGES
     ------------------------------------------------------------------------ */
  function initDeploySimulator() {
    const pills = document.querySelectorAll('.deploy-step-pill');
    const terminal = document.getElementById('deployTerminal');
    const nextBtn = document.getElementById('deployNextBtn');
    const resetBtn = document.getElementById('deployResetBtn');
    if (!pills.length || !terminal || !nextBtn || !resetBtn) return;

    const logs = [
      '$ git init && git add .\n$ git commit -m "feat: мій перший сайт"\n[main (root-commit) a1b2c3d] feat: мій перший сайт\n 4 files changed, 210 insertions(+)',
      '$ git remote add origin https://github.com/student/my-site.git\n$ git push -u origin main\nEnumerating objects: 6, done.\nTo https://github.com/student/my-site.git\n * [new branch]      main -> main',
      '⚙️ GitHub Settings → Pages → Source: Deploy from a branch\n→ Branch: main / (root) → Save\n⏳ GitHub Actions: pages-build-deployment запущено...',
      '✅ Збірку завершено за 18с!\n🔒 SSL-сертифікат Let’s Encrypt активовано.\n🌐 Ваш сайт опубліковано: https://student.github.io/my-site/'
    ];

    let currentStep = 0;

    function render() {
      pills.forEach((pill, idx) => {
        pill.classList.toggle('done', idx < currentStep);
      });
      if (currentStep === 0) {
        terminal.textContent = 'Натисніть «Наступний крок деплою ▶», щоб пройти шлях публікації сайту на GitHub Pages.';
      } else {
        terminal.textContent = logs.slice(0, currentStep).join('\n\n');
      }
      nextBtn.disabled = currentStep >= logs.length;
    }

    nextBtn.addEventListener('click', () => {
      if (currentStep < logs.length) {
        currentStep++;
        render();
      }
    });

    resetBtn.addEventListener('click', () => {
      currentStep = 0;
      render();
    });

    pills.forEach((pill, idx) => {
      pill.addEventListener('click', () => {
        currentStep = idx + 1;
        render();
      });
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDnsHero();
    initDomainInspector();
    initHostingSelector();
    initDeploySimulator();
    console.log('🚀 Урок 13 (Хостинг та доменні імена) успішно ініціалізовано!');
  });
})();
