/* ==========================================================================
   УРОК 14: ПРОСУВАННЯ ТА SEO-ОПТИМІЗАЦІЯ
   Інтерактивні модулі:
     1. Генератор SEO-мета-тегів та Open Graph із живим Google SERP прев'ю
     2. Конструктор robots.txt
     3. Інтерактивний SEO-аудит чек-ліст (0–100%)
   ========================================================================== */

(function () {
  'use strict';

  function escapeHtml(str) {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     1. ГЕНЕРАТОР SEO-МЕТА-ТЕГІВ ТА SERP-ПРЕВ'Ю
     ------------------------------------------------------------------------ */
  function initSeoGenerator() {
    const titleInput = document.getElementById('seoTitleInput');
    const descInput = document.getElementById('seoDescInput');
    const urlInput = document.getElementById('seoUrlInput');
    const titleCounter = document.getElementById('seoTitleCounter');
    const descCounter = document.getElementById('seoDescCounter');
    const serpTitle = document.getElementById('serpPreviewTitle');
    const serpDesc = document.getElementById('serpPreviewDesc');
    const serpUrl = document.getElementById('serpPreviewUrl');
    const codeOut = document.getElementById('seoCodeOutput');
    if (!titleInput || !descInput || !urlInput || !codeOut) return;

    function update() {
      const t = titleInput.value.trim() || 'Заголовок сторінки';
      const d = descInput.value.trim() || 'Короткий опис сторінки для пошукових систем.';
      const u = urlInput.value.trim() || 'https://example.edu.ua/';

      if (titleCounter) {
        titleCounter.textContent = `${t.length} / 60`;
        titleCounter.className = 'seo-counter' + (t.length > 60 ? ' over' : t.length < 30 ? ' warn' : '');
      }
      if (descCounter) {
        descCounter.textContent = `${d.length} / 160`;
        descCounter.className = 'seo-counter' + (d.length > 160 ? ' over' : d.length < 70 ? ' warn' : '');
      }

      if (serpTitle) serpTitle.textContent = t;
      if (serpDesc) serpDesc.textContent = d;
      if (serpUrl) serpUrl.textContent = u;

      codeOut.textContent =
`<title>${escapeHtml(t)}</title>
<meta name="description" content="${escapeHtml(d)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(t)}">
<meta property="og:description" content="${escapeHtml(d)}">
<meta property="og:url" content="${escapeHtml(u)}">
<link rel="canonical" href="${escapeHtml(u)}">`;
    }

    titleInput.addEventListener('input', update);
    descInput.addEventListener('input', update);
    urlInput.addEventListener('input', update);
    update();
  }

  /* ------------------------------------------------------------------------
     2. КОНСТРУКТОР ROBOTS.TXT
     ------------------------------------------------------------------------ */
  function initRobotsBuilder() {
    const allowAll = document.getElementById('robotsAllowAll');
    const disallowAdmin = document.getElementById('robotsDisallowAdmin');
    const disallowPrivate = document.getElementById('robotsDisallowPrivate');
    const includeSitemap = document.getElementById('robotsIncludeSitemap');
    const output = document.getElementById('robotsOutput');
    if (!allowAll || !output) return;

    function render() {
      const lines = ['User-agent: *'];
      if (allowAll.checked) lines.push('Allow: /');
      if (disallowAdmin && disallowAdmin.checked) lines.push('Disallow: /admin/');
      if (disallowPrivate && disallowPrivate.checked) lines.push('Disallow: /private/');
      if (includeSitemap && includeSitemap.checked) {
        lines.push('');
        lines.push('Sitemap: https://my-school-site.edu.ua/sitemap.xml');
      }
      output.textContent = lines.join('\n');
    }

    [allowAll, disallowAdmin, disallowPrivate, includeSitemap].forEach(el => {
      if (el) el.addEventListener('change', render);
    });
    render();
  }

  /* ------------------------------------------------------------------------
     3. ІНТЕРАКТИВНИЙ SEO-АУДИТ ЧЕК-ЛІСТ
     ------------------------------------------------------------------------ */
  function initSeoChecklist() {
    const checks = document.querySelectorAll('.seo-audit-checkbox');
    const scoreText = document.getElementById('seoScoreText');
    const scoreBar = document.getElementById('seoScoreBar');
    if (!checks.length || !scoreText || !scoreBar) return;

    function updateScore() {
      const checked = Array.from(checks).filter(c => c.checked).length;
      const pct = Math.round((checked / checks.length) * 100);
      scoreText.textContent = `${checked} / ${checks.length} (${pct}%)`;
      scoreBar.style.width = pct + '%';
    }

    checks.forEach(c => c.addEventListener('change', updateScore));
    updateScore();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSeoGenerator();
    initRobotsBuilder();
    initSeoChecklist();
    console.log('🚀 Урок 14 (Просування та SEO-оптимізація) успішно ініціалізовано!');
  });
})();
