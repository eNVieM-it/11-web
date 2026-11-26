/**
 * ==========================================================================
 * УРОК 10: ВЕБ-ПРОГРАМУВАННЯ ТА ІНТЕРАКТИВНІ СТОРІНКИ — JAVASCRIPT І DOM
 * Інтерактивні модулі (js-dom.html):
 * 1. Hero-демонстратор: як JS оживляє DOM (textContent / classList / createElement)
 * 2. Інтерактивний інспектор DOM-дерева (синхронізація HTML ↔ вузли ↔ властивості)
 * 3. Живий тренажер CSS-селекторів (querySelector vs querySelectorAll)
 * 4. Інтерактивне порівняння безпеки textContent vs innerHTML (XSS-демо)
 * 5. Фабрика DOM-елементів (createElement, append, prepend, classList, remove)
 * 6. Візуалізатор спливання подій (Event Bubbling + stopPropagation)
 * 7. Інтерактивна DOM-лабораторія «Мій DOM-трекер завдань» (3 вкладки,
 *    покрокові підказки, рішення, live-перевірка через postMessage + 6/6 чек-ліст)
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroDomDemo();
  initDomTreeInspector();
  initSelectorPlayground();
  initXssSafetyDemo();
  initDomFactory();
  initEventBubblingDemo();
  initDomPracticumLab();
});

/* --------------------------------------------------------------------------
   1. HERO-ДЕМОНСТРАТОР: ЯК JS ОЖИВЛЯЄ DOM У РЕАЛЬНОМУ ЧАСІ
   -------------------------------------------------------------------------- */
const HERO_DOM_MODES = {
  text: {
    btnLabel: 'Змінити текст',
    code: `const title = document.querySelector('#demoTitle');
title.textContent = 'Привіт, живий DOM! ⚡';`
  },
  style: {
    btnLabel: 'Перемкнути клас',
    code: `const card = document.querySelector('#demoCard');
card.classList.toggle('is-accent');`
  },
  create: {
    btnLabel: 'Додати новий тег',
    code: `const badge = document.createElement('span');
badge.textContent = '#JS_DOM';
tagsBox.append(badge);`
  }
};

function initHeroDomDemo() {
  const modeBtns = document.querySelectorAll('.hero-dom-btn');
  const card = document.getElementById('heroDomCard');
  const titleEl = document.getElementById('heroDomTitle');
  const tagsBox = document.getElementById('heroDomTags');
  const actionBtn = document.getElementById('heroDomRunBtn');
  const codeEl = document.getElementById('heroDomCode');
  if (!modeBtns.length || !card || !titleEl || !actionBtn || !codeEl) return;

  let activeMode = 'text';
  let textStep = 0;
  let tagCount = 0;

  const sampleTitles = [
    'Статична HTML-картка',
    'Привіт, живий DOM! ⚡',
    'JS оновив текст миттєво ✨'
  ];

  const sampleTags = ['#JavaScript', '#DOM_API', '#addEventListener', '#classList'];

  function selectMode(modeKey) {
    activeMode = HERO_DOM_MODES[modeKey] ? modeKey : 'text';
    const cfg = HERO_DOM_MODES[activeMode];
    actionBtn.textContent = '▶ ' + cfg.btnLabel;
    codeEl.textContent = cfg.code;
    modeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-dom-mode') === activeMode);
    });
  }

  function runCurrentAction() {
    if (activeMode === 'text') {
      textStep = (textStep + 1) % sampleTitles.length;
      titleEl.textContent = sampleTitles[textStep];
    } else if (activeMode === 'style') {
      card.classList.toggle('is-accent');
    } else if (activeMode === 'create' && tagsBox) {
      if (tagCount >= sampleTags.length) {
        tagsBox.innerHTML = '<span class="hero-dom-tag">#HTML5</span><span class="hero-dom-tag">#CSS3</span>';
        tagCount = 0;
      } else {
        const span = document.createElement('span');
        span.className = 'hero-dom-tag';
        span.textContent = sampleTags[tagCount];
        tagsBox.append(span);
        tagCount += 1;
      }
    }
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectMode(btn.getAttribute('data-dom-mode'));
      runCurrentAction();
    });
  });

  actionBtn.addEventListener('click', runCurrentAction);
  selectMode('text');
}

/* --------------------------------------------------------------------------
   2. ВІДЖЕТ №1: ІНТЕРАКТИВНИЙ ІНСПЕКТОР DOM-ДЕРЕВА (С. 104–105 ПІДРУЧНИКА)
   -------------------------------------------------------------------------- */
const DOM_TREE_NODES = {
  document: {
    nodeName: '#document',
    nodeType: '9 — Document (корінь і точка входу)',
    parent: 'null (це вершина дерева)',
    children: '1 елемент: [<html>]',
    firstChild: '<html>',
    nextSibling: 'null',
    textContent: 'My title My header Це абзац сторінки My link',
    attributes: 'Немає (атрибути належать тегам Element)',
    note: 'Об’єкт document — головна точка входу. Саме з нього починаються пошуки на кшталт document.querySelector().'
  },
  html: {
    nodeName: 'HTML',
    nodeType: '1 — Element (кореневий тег документа)',
    parent: 'null (parentNode → #document)',
    children: '2 елементи: [<head>, <body>]',
    firstChild: '<head>',
    nextSibling: 'null',
    textContent: 'Увесь текст сторінки всередині <html>',
    attributes: 'lang="uk"',
    note: 'Кореневий елемент, доступний у JS напряму як document.documentElement.'
  },
  head: {
    nodeName: 'HEAD',
    nodeType: '1 — Element (службові метадані)',
    parent: '<html>',
    children: '1 елемент: [<title>]',
    firstChild: '<title>',
    nextSibling: '<body>',
    textContent: 'My title',
    attributes: 'Немає',
    note: 'Містить заголовок вкладки, підключення CSS та <script defer>. Доступний як document.head.'
  },
  title: {
    nodeName: 'TITLE',
    nodeType: '1 — Element',
    parent: '<head>',
    children: '0 елементів (має текстовий вузол Text)',
    firstChild: 'null (firstChild → Text "My title")',
    nextSibling: 'null',
    textContent: '"My title"',
    attributes: 'Немає',
    note: 'У JS заголовок вкладки можна швидко змінити через document.title = "Новий заголовок".'
  },
  body: {
    nodeName: 'BODY',
    nodeType: '1 — Element (видимий вміст сторінки)',
    parent: '<html>',
    children: '3 елементи: [<h1>, <p>, <a>]',
    firstChild: '<h1>',
    nextSibling: 'null',
    textContent: 'My header Це абзац сторінки My link',
    attributes: 'Немає',
    note: 'Усе, що бачить користувач на екрані, живе всередині document.body.'
  },
  h1: {
    nodeName: 'H1',
    nodeType: '1 — Element (заголовок 1-го рівня)',
    parent: '<body>',
    children: '0 елементів (усередині текстовий вузол)',
    firstChild: 'null',
    nextSibling: '<p>',
    textContent: '"My header"',
    attributes: 'id="mainTitle"',
    note: 'У прикладі з підручника (рис. 4.1) це перший видимий елемент у <body>.'
  },
  p: {
    nodeName: 'P',
    nodeType: '1 — Element (абзац тексту)',
    parent: '<body>',
    children: '0 елементів',
    firstChild: 'null',
    nextSibling: '<a>',
    textContent: '"Це абзац сторінки"',
    attributes: 'class="lead"',
    note: 'Елементи <h1>, <p> та <a> — сусіди (siblings), бо мають спільного батька <body>.'
  },
  a: {
    nodeName: 'A',
    nodeType: '1 — Element (гіперпосилання)',
    parent: '<body>',
    children: '0 елементів (усередині текстовий вузол "My link")',
    firstChild: 'null',
    nextSibling: 'null (останній сусід у <body>)',
    textContent: '"My link"',
    attributes: 'href="https://example.com" (метадані, НЕ дочірній вузол!)',
    note: 'Зверніть увагу: на рис. 4.2 підручника href зображено як окрему гілку, але за стандартом WHATWG атрибути читають через a.getAttribute("href"), вони не входять у children.'
  }
};

function initDomTreeInspector() {
  const nodeTriggers = document.querySelectorAll('[data-dom-node]');
  if (!nodeTriggers.length) return;

  const fields = {
    name: document.getElementById('inspNodeName'),
    type: document.getElementById('inspNodeType'),
    parent: document.getElementById('inspParentEl'),
    children: document.getElementById('inspChildren'),
    firstChild: document.getElementById('inspFirstChild'),
    nextSibling: document.getElementById('inspNextSibling'),
    text: document.getElementById('inspTextContent'),
    attrs: document.getElementById('inspAttributes'),
    note: document.getElementById('inspNodeNote')
  };

  function selectNode(key) {
    const info = DOM_TREE_NODES[key] || DOM_TREE_NODES.h1;
    nodeTriggers.forEach((el) => {
      const isMatch = el.getAttribute('data-dom-node') === key;
      el.classList.toggle('active', isMatch);
      if (el.tagName === 'BUTTON') {
        el.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      }
    });

    if (fields.name) fields.name.textContent = info.nodeName;
    if (fields.type) fields.type.textContent = info.nodeType;
    if (fields.parent) fields.parent.textContent = info.parent;
    if (fields.children) fields.children.textContent = info.children;
    if (fields.firstChild) fields.firstChild.textContent = info.firstChild;
    if (fields.nextSibling) fields.nextSibling.textContent = info.nextSibling;
    if (fields.text) fields.text.textContent = info.textContent;
    if (fields.attrs) fields.attrs.textContent = info.attributes;
    if (fields.note) fields.note.textContent = info.note;
  }

  nodeTriggers.forEach((el) => {
    el.addEventListener('click', () => selectNode(el.getAttribute('data-dom-node')));
  });

  selectNode('a');
}

/* --------------------------------------------------------------------------
   3. ВІДЖЕТ №2: ЖИВИЙ ТРЕНАЖЕР СЕЛЕКТОРІВ (querySelector / querySelectorAll)
   -------------------------------------------------------------------------- */
function initSelectorPlayground() {
  const stage = document.getElementById('selectorDemoStage');
  const input = document.getElementById('selectorInput');
  const modeBtns = document.querySelectorAll('.selector-mode-btn');
  const presetBtns = document.querySelectorAll('.selector-preset-btn');
  const codeOut = document.getElementById('selectorJsCall');
  const countBadge = document.getElementById('selectorMatchCount');
  if (!stage || !input || !codeOut || !countBadge) return;

  let mode = 'all'; // 'single' | 'all'

  function clearMatches() {
    stage.querySelectorAll('.sel-matched').forEach((el) => el.classList.remove('sel-matched'));
  }

  function runSelector() {
    clearMatches();
    const raw = input.value.trim();
    const fnName = mode === 'single' ? 'querySelector' : 'querySelectorAll';
    codeOut.textContent = `document.${fnName}('${raw || '...'}')`;

    if (!raw) {
      countBadge.textContent = 'Введіть CSS-селектор';
      countBadge.className = 'badge badge-yellow';
      return;
    }

    try {
      if (mode === 'single') {
        const found = stage.querySelector(raw);
        if (found) {
          found.classList.add('sel-matched');
          countBadge.textContent = `Знайдено 1 елемент: <${found.tagName.toLowerCase()}>`;
          countBadge.className = 'badge badge-green';
        } else {
          countBadge.textContent = 'Повернуло null (збігів немає)';
          countBadge.className = 'badge badge-red';
        }
      } else {
        const list = stage.querySelectorAll(raw);
        list.forEach((el) => el.classList.add('sel-matched'));
        if (list.length > 0) {
          countBadge.textContent = `NodeList.length = ${list.length}`;
          countBadge.className = 'badge badge-green';
        } else {
          countBadge.textContent = 'NodeList порожній (length = 0)';
          countBadge.className = 'badge badge-red';
        }
      }
    } catch (err) {
      countBadge.textContent = 'Помилка синтаксису CSS-селектора';
      countBadge.className = 'badge badge-red';
    }
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.getAttribute('data-sel-mode') === 'single' ? 'single' : 'all';
      modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      runSelector();
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      input.value = btn.getAttribute('data-selector') || '';
      presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
      runSelector();
    });
  });

  input.addEventListener('input', () => {
    presetBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-selector') === input.value.trim()));
    runSelector();
  });

  runSelector();
}

/* --------------------------------------------------------------------------
   4. ІНТЕРАКТИВНЕ ПОРІВНЯННЯ БЕЗПЕКИ: textContent VS innerHTML (XSS-ДЕМО)
   -------------------------------------------------------------------------- */
function sanitizeDemoHtmlForPreview(raw) {
  // Безпечно демонструємо парсинг тегів форматування без виконання скриптів і без 404-запитів
  return raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '<span style="color:#ef4444;font-weight:700;">[🚨 &lt;script&gt; заблоковано демонстратором!]</span>')
    .replace(/<(img|iframe|svg|object|embed)\b[^>]*>/gi, '<span style="color:#ef4444;font-weight:700;">[🚨 &lt;$1&gt; заблоковано демонстратором!]</span>')
    .replace(/\son[a-z]+\s*=\s*(['"]).*?\1/gi, '')
    .replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, '')
    .replace(/javascript:/gi, '');
}

function initXssSafetyDemo() {
  const input = document.getElementById('xssDemoInput');
  const outText = document.getElementById('xssTextContentOut');
  const outHtml = document.getElementById('xssInnerHtmlOut');
  const alertEl = document.getElementById('xssDangerAlert');
  const presetBtns = document.querySelectorAll('.xss-preset-btn');
  if (!input || !outText || !outHtml) return;

  function update() {
    const val = input.value;
    outText.textContent = val;
    outHtml.innerHTML = sanitizeDemoHtmlForPreview(val);

    const hasDangerousPayload = /<script|on[a-z]+\s*=|javascript:/i.test(val);
    if (alertEl) {
      alertEl.classList.toggle('visible', hasDangerousPayload);
    }
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      input.value = btn.getAttribute('data-xss-sample') || '';
      update();
    });
  });

  input.addEventListener('input', update);
  update();
}

/* --------------------------------------------------------------------------
   5. ВІДЖЕТ №3: ФАБРИКА DOM-ЕЛЕМЕНТІВ (createElement / append / remove)
   -------------------------------------------------------------------------- */
function initDomFactory() {
  const list = document.getElementById('factoryList');
  const input = document.getElementById('factoryInput');
  const appendBtn = document.getElementById('factoryAppendBtn');
  const prependBtn = document.getElementById('factoryPrependBtn');
  const toggleBtn = document.getElementById('factoryToggleBtn');
  const removeBtn = document.getElementById('factoryRemoveBtn');
  const countEl = document.getElementById('factoryCount');
  const codeEl = document.getElementById('factoryLastCode');
  if (!list || !appendBtn || !removeBtn) return;

  let itemCounter = list.children.length;

  function syncCounter() {
    if (countEl) {
      countEl.textContent = `list.children.length = ${list.children.length}`;
    }
  }

  function makeItem(label) {
    const li = document.createElement('li');
    li.className = 'factory-item';
    const textSpan = document.createElement('span');
    textSpan.textContent = label;
    const tagCode = document.createElement('code');
    tagCode.textContent = '<li>';
    li.append(textSpan, tagCode);
    return li;
  }

  function getNextLabel() {
    const custom = input ? input.value.trim() : '';
    if (custom) {
      input.value = '';
      return custom;
    }
    itemCounter += 1;
    return `Елемент №${itemCounter}`;
  }

  appendBtn.addEventListener('click', () => {
    const label = getNextLabel();
    const li = makeItem(label);
    list.append(li);
    syncCounter();
    if (codeEl) {
      codeEl.textContent = `const li = document.createElement('li');\nli.textContent = '${label}';\nlist.append(li); // додано в кінець списку`;
    }
  });

  if (prependBtn) {
    prependBtn.addEventListener('click', () => {
      const label = getNextLabel();
      const li = makeItem(label);
      list.prepend(li);
      syncCounter();
      if (codeEl) {
        codeEl.textContent = `const li = document.createElement('li');\nli.textContent = '${label}';\nlist.prepend(li); // додано на початок списку`;
      }
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const target = list.lastElementChild;
      if (!target) {
        if (codeEl) codeEl.textContent = '// Список порожній — спочатку додайте елемент!';
        return;
      }
      target.classList.toggle('highlight');
      const hasClass = target.classList.contains('highlight');
      if (codeEl) {
        codeEl.textContent = `list.lastElementChild.classList.toggle('highlight');\n// Тепер містить клас highlight: ${hasClass}`;
      }
    });
  }

  removeBtn.addEventListener('click', () => {
    const last = list.lastElementChild;
    if (!last) {
      if (codeEl) codeEl.textContent = '// Немає що видаляти: list.lastElementChild === null';
      return;
    }
    last.remove();
    syncCounter();
    if (codeEl) {
      codeEl.textContent = `list.lastElementChild.remove();\n// Залишилось елементів: ${list.children.length}`;
    }
  });

  syncCounter();
}

/* --------------------------------------------------------------------------
   6. ВІДЖЕТ №4: ВІЗУАЛІЗАТОР СПЛИВАННЯ ПОДІЙ (EVENT BUBBLING & DELEGATION)
   -------------------------------------------------------------------------- */
function initEventBubblingDemo() {
  const outer = document.getElementById('bubbleOuter');
  const middle = document.getElementById('bubbleMiddle');
  const inner = document.getElementById('bubbleInner');
  const stopChk = document.getElementById('bubbleStopPropChk');
  const logList = document.getElementById('bubbleLogList');
  const clearBtn = document.getElementById('bubbleClearBtn');
  if (!outer || !middle || !inner || !logList) return;

  let timers = [];
  let stepCounter = 0;

  function clearVisuals() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
    [outer, middle, inner].forEach((el) => el.classList.remove('is-bubbling'));
  }

  function appendLog(stepNum, currentName, targetName, stopped) {
    if (logList.querySelector('.bubble-placeholder')) {
      logList.innerHTML = '';
    }
    const li = document.createElement('li');
    li.className = 'bubbling-log-entry';
    li.textContent = `${stepNum}. Спрацював ${currentName} | target: ${targetName}${stopped ? ' ⛔ stopPropagation()' : ''}`;
    logList.append(li);
    logList.scrollTop = logList.scrollHeight;
  }

  function schedulePulse(el, delayMs) {
    const t1 = setTimeout(() => {
      el.classList.add('is-bubbling');
    }, delayMs);
    const t2 = setTimeout(() => {
      el.classList.remove('is-bubbling');
    }, delayMs + 520);
    timers.push(t1, t2);
  }

  function handleLayerClick(layerEl, layerName, e) {
    const isOrigin = e.target === layerEl;
    if (isOrigin) {
      clearVisuals();
      stepCounter = 0;
      logList.innerHTML = '';
    }

    stepCounter += 1;
    const stopEnabled = !!(stopChk && stopChk.checked && layerEl === inner);
    const targetLabel = e.target.id ? '#' + e.target.id : e.target.tagName.toLowerCase();

    if (stopEnabled) {
      e.stopPropagation();
    }

    appendLog(stepCounter, layerName, targetLabel, stopEnabled);
    schedulePulse(layerEl, (stepCounter - 1) * 260);
  }

  inner.addEventListener('click', (e) => handleLayerClick(inner, 'button#bubbleInner', e));
  middle.addEventListener('click', (e) => handleLayerClick(middle, 'div#bubbleMiddle', e));
  outer.addEventListener('click', (e) => handleLayerClick(outer, 'section#bubbleOuter', e));

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      clearVisuals();
      stepCounter = 0;
      logList.innerHTML = '<li class="bubbling-log-entry bubble-placeholder">Натисніть на кнопку всередині, щоб побачити шлях спливання події вгору по DOM.</li>';
    });
  }
}

/* --------------------------------------------------------------------------
   7. ІНТЕРАКТИВНА DOM-ЛАБОРАТОРІЯ: «МІЙ DOM-ТРЕКЕР ЗАВДАНЬ»
   -------------------------------------------------------------------------- */
const DOM_LAB_DEFAULT_HTML = `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8">
  <title>Мій DOM-трекер завдань</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="app-card" id="appCard">
    <div class="app-top">
      <h2 id="appTitle">⚡ Мій DOM-трекер</h2>
      <span class="counter-pill" id="taskCount">Завдань: 2</span>
    </div>

    <div class="toolbar">
      <button type="button" id="themeBtn">🎨 Змінити акцент</button>
    </div>

    <div class="input-row">
      <input type="text" id="taskInput" placeholder="Нова справа (наприклад, Вивчити DOM)...">
      <button type="button" id="addBtn">+ Додати</button>
    </div>

    <ul id="taskList">
      <li>Розібратися з DOM-деревом</li>
      <li>Спробувати querySelector та addEventListener</li>
    </ul>
    <p class="hint">Клік по завданню — позначити виконаним; подвійний клік — видалити.</p>
  </main>
  <script src="script.js" defer></script>
</body>
</html>`;

const DOM_LAB_DEFAULT_CSS = `body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #fbf9f4;
  color: #111318;
  margin: 0;
  padding: 18px;
}
.app-card {
  max-width: 440px;
  margin: 0 auto;
  background: #ffffff;
  border: 3px solid #111318;
  border-radius: 12px;
  padding: 18px;
  box-shadow: 5px 5px 0 #111318;
  transition: background-color 0.25s ease;
}
.app-card.accent-mode {
  background: #fef08a;
}
.app-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}
.app-top h2 {
  margin: 0;
  font-size: 1.15rem;
}
.counter-pill {
  background: #2563eb;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.78rem;
  padding: 4px 10px;
  border-radius: 999px;
  border: 2px solid #111318;
}
.toolbar {
  margin-bottom: 12px;
}
.input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
}
input {
  flex: 1;
  padding: 8px 10px;
  border: 2px solid #111318;
  border-radius: 6px;
  font-size: 0.9rem;
}
button {
  padding: 8px 12px;
  font-weight: 700;
  background: #10b981;
  color: #111318;
  border: 2px solid #111318;
  border-radius: 6px;
  cursor: pointer;
  box-shadow: 2px 2px 0 #111318;
}
button:hover {
  filter: brightness(1.05);
}
#themeBtn {
  background: #facc15;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
li {
  padding: 9px 12px;
  background: #f1ede2;
  border: 2px solid #111318;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  user-select: none;
}
li.done {
  text-decoration: line-through;
  background: #d1fae5;
  color: #065f46;
}
.hint {
  margin: 12px 0 0;
  font-size: 0.78rem;
  color: #475569;
}`;

const DOM_LAB_STARTER_JS = `// 1. Знаходимо потрібні елементи DOM один раз
const appCard = document.querySelector('#appCard');
const themeBtn = document.querySelector('#themeBtn');
const taskInput = document.querySelector('#taskInput');
const addBtn = document.querySelector('#addBtn');
const taskList = document.querySelector('#taskList');
const taskCount = document.querySelector('#taskCount');

// Допоміжна функція для оновлення лічильника
function updateCounter() {
  taskCount.textContent = \`Завдань: \${taskList.children.length}\`;
}

// КРОК 1 (готовий приклад): перемикаємо акцентну тему картки
themeBtn.addEventListener('click', () => {
  appCard.classList.toggle('accent-mode');
});

// КРОК 2 (допиши сам!): додавання нового <li> по кліку на addBtn
// Підказка: прочитай taskInput.value.trim(), створи createElement('li'),
// задай li.textContent, додай через taskList.append(li) і виклич updateCounter()
addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return;
  // TODO: створи <li> і додай у #taskList
});

// КРОК 3 (допиши сам!): делегування кліку (клас 'done') і dblclick (.remove())
// Повісь addEventListener('click', ...) та addEventListener('dblclick', ...) на taskList
`;

const DOM_LAB_SOLUTION_JS = `// Повне сучасне рішення DOM-лабораторії (2026)
const appCard = document.querySelector('#appCard');
const themeBtn = document.querySelector('#themeBtn');
const taskInput = document.querySelector('#taskInput');
const addBtn = document.querySelector('#addBtn');
const taskList = document.querySelector('#taskList');
const taskCount = document.querySelector('#taskCount');

function updateCounter() {
  taskCount.textContent = \`Завдань: \${taskList.children.length}\`;
}

// КРОК 1: перемикання класу accent-mode через classList.toggle
themeBtn.addEventListener('click', () => {
  appCard.classList.toggle('accent-mode');
  const isAccent = appCard.classList.contains('accent-mode');
  themeBtn.textContent = isAccent ? '⬜ Звичайна тема' : '🎨 Змінити акцент';
});

// КРОК 2: безпечне створення й додавання нового елемента
addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.textContent = text;
  taskList.append(li);

  taskInput.value = '';
  updateCounter();
});

// КРОК 3: делегування подій на батьківському <ul>
taskList.addEventListener('click', (event) => {
  const item = event.target.closest('li');
  if (!item) return;
  item.classList.toggle('done');
});

taskList.addEventListener('dblclick', (event) => {
  const item = event.target.closest('li');
  if (!item) return;
  item.remove();
  updateCounter();
});

updateCounter();`;

function buildDomLabSrcdoc(htmlSource, cssSource, jsSource) {
  const safeJs = jsSource.replace(/<\/script>/gi, '<\\/script>');
  const harness = `
(function () {
  function send(payload) {
    try {
      window.parent.postMessage(payload, '*');
    } catch (e) {}
  }

  window.addEventListener('error', function (ev) {
    send({ type: 'dom-lab-error', message: ev.message || 'Помилка виконання JS' });
  });

  function runLiveMutationTest() {
    var result = {
      type: 'dom-lab-test-result',
      passedTheme: false,
      passedAdd: false,
      passedDone: false,
      passedRemove: false,
      allPassed: false
    };

    try {
      var card = document.querySelector('#appCard');
      var themeBtn = document.querySelector('#themeBtn');
      var input = document.querySelector('#taskInput');
      var addBtn = document.querySelector('#addBtn');
      var list = document.querySelector('#taskList');

      if (card && themeBtn) {
        var beforeAccent = card.classList.contains('accent-mode');
        themeBtn.click();
        var afterAccent = card.classList.contains('accent-mode');
        result.passedTheme = beforeAccent !== afterAccent;
        if (result.passedTheme) themeBtn.click();
      }

      if (input && addBtn && list) {
        var prevVal = input.value;
        var countEl = document.querySelector('#taskCount');
        var prevCountText = countEl ? countEl.textContent : null;
        var beforeLen = list.children.length;
        input.value = 'Автотест DOM';
        addBtn.click();
        var afterLen = list.children.length;
        var addedLi = list.lastElementChild;
        if (afterLen === beforeLen + 1 && addedLi && addedLi.textContent.indexOf('Автотест DOM') !== -1) {
          result.passedAdd = true;

          addedLi.dispatchEvent(new MouseEvent('click', { bubbles: true }));
          result.passedDone = addedLi.classList.contains('done');

          addedLi.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
          result.passedRemove = list.children.length === beforeLen;
          if (!result.passedRemove && addedLi.parentElement) {
            addedLi.remove();
            if (countEl && prevCountText !== null) {
              countEl.textContent = prevCountText;
            }
          }
        }
        input.value = prevVal;
      }

      result.allPassed = result.passedTheme && result.passedAdd && result.passedDone && result.passedRemove;
    } catch (err) {
      send({ type: 'dom-lab-error', message: err.message });
    }

    send(result);
  }

  window.addEventListener('message', function (ev) {
    if (ev && ev.data && ev.data.type === 'dom-lab-run-test') {
      runLiveMutationTest();
    }
  });

  window.addEventListener('DOMContentLoaded', function () {
    setTimeout(runLiveMutationTest, 60);
  });
})();`;

  let html = htmlSource;
  if (/<link[^>]*href=["']style\.css["'][^>]*>/i.test(html)) {
    html = html.replace(/<link[^>]*href=["']style\.css["'][^>]*>/i, `<style>\n${cssSource}\n</style>`);
  } else if (html.includes('</head>')) {
    html = html.replace('</head>', `<style>\n${cssSource}\n</style>\n</head>`);
  }

  const combinedScripts = `<script>\n${harness}\n</script>\n<script>\n${safeJs}\n</script>`;
  if (/<script[^>]*src=["']script\.js["'][^>]*><\/script>/i.test(html)) {
    html = html.replace(/<script[^>]*src=["']script\.js["'][^>]*><\/script>/i, combinedScripts);
  } else if (html.includes('</body>')) {
    html = html.replace('</body>', `${combinedScripts}\n</body>`);
  } else {
    html += combinedScripts;
  }

  return html;
}

function initDomPracticumLab() {
  const codeArea = document.getElementById('domLabCodeArea');
  const iframe = document.getElementById('domLabIframe');
  const tabJsBtn = document.getElementById('domTabJsBtn');
  const tabHtmlBtn = document.getElementById('domTabHtmlBtn');
  const tabCssBtn = document.getElementById('domTabCssBtn');
  const runBtn = document.getElementById('domLabRunBtn');
  const testBtn = document.getElementById('domLabTestBtn');
  const resetBtn = document.getElementById('domLabResetBtn');
  const copyBtn = document.getElementById('domLabCopyBtn');
  const solutionBtn = document.getElementById('domLabSolutionBtn');
  const scoreBadge = document.getElementById('domValidatorBadge');
  const consoleBox = document.getElementById('domLabConsole');
  const hintToggleBtns = document.querySelectorAll('.lab-hint-toggle');

  if (!codeArea || !iframe) return;

  let currentTab = 'js';
  let storedJs = DOM_LAB_STARTER_JS;
  let storedHtml = DOM_LAB_DEFAULT_HTML;
  let storedCss = DOM_LAB_DEFAULT_CSS;
  let liveMutationPassed = false;
  let debounceTimer = null;

  function setConsole(text, stateClass) {
    if (!consoleBox) return;
    consoleBox.textContent = text;
    consoleBox.className = 'dom-sandbox-console' + (stateClass ? ' ' + stateClass : '');
  }

  function stripJsComments(code) {
    return code
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, '');
  }

  function validateCode() {
    const cleanJs = stripJsComments(storedJs);
    const hasSelect = /(querySelector|getElementById)\s*\(/i.test(cleanJs);
    const hasModernDecl = /\b(const|let)\b/.test(cleanJs) && !/\bvar\b/.test(cleanJs);
    const hasListener = /\.addEventListener\s*\(/i.test(cleanJs);
    const hasClassList = /\.classList\.(toggle|add|remove)\s*\(/i.test(cleanJs);
    const hasSafeCreate = /createElement\s*\(/i.test(cleanJs)
      && /\.textContent\s*=/i.test(cleanJs)
      && /\.(append|prepend|appendChild)\s*\(/i.test(cleanJs)
      && !/document\.write\s*\(/i.test(cleanJs);
    const hasRemove = /\.remove\s*\(\s*\)/i.test(cleanJs);

    const checks = [
      { id: 'chkDomSelect', ok: hasSelect && hasModernDecl },
      { id: 'chkDomListener', ok: hasListener },
      { id: 'chkDomClassList', ok: hasClassList },
      { id: 'chkDomCreate', ok: hasSafeCreate },
      { id: 'chkDomRemove', ok: hasRemove },
      { id: 'chkDomLiveTest', ok: liveMutationPassed }
    ];

    let passed = 0;
    checks.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) {
        el.classList.toggle('passed', c.ok);
        const icon = el.querySelector('.chk-icon');
        if (icon) icon.textContent = c.ok ? '✅' : '⬜';
      }
      if (c.ok) passed += 1;
    });

    if (scoreBadge) {
      scoreBadge.textContent = `Перевірка лабораторії: ${passed}/6`;
      scoreBadge.className = passed === 6 ? 'badge badge-green' : 'badge badge-yellow';
    }
  }

  function renderLab() {
    liveMutationPassed = false;
    setConsole('▶ Код запущено. Спробуйте кнопки у прев’ю або натисніть «🧪 Протестувати в дії».', '');
    const docHtml = buildDomLabSrcdoc(storedHtml, storedCss, storedJs);
    if (typeof SandboxUI !== 'undefined' && SandboxUI.renderPreview) {
      SandboxUI.renderPreview(iframe, docHtml);
    } else {
      iframe.srcdoc = docHtml;
    }
    validateCode();
  }

  function syncFromEditor() {
    if (currentTab === 'js') storedJs = codeArea.value;
    else if (currentTab === 'html') storedHtml = codeArea.value;
    else storedCss = codeArea.value;
  }

  function switchTab(tab) {
    syncFromEditor();
    currentTab = tab;
    codeArea.value = tab === 'js' ? storedJs : (tab === 'html' ? storedHtml : storedCss);
    if (tabJsBtn) tabJsBtn.classList.toggle('active', tab === 'js');
    if (tabHtmlBtn) tabHtmlBtn.classList.toggle('active', tab === 'html');
    if (tabCssBtn) tabCssBtn.classList.toggle('active', tab === 'css');
  }

  if (tabJsBtn) tabJsBtn.addEventListener('click', () => switchTab('js'));
  if (tabHtmlBtn) tabHtmlBtn.addEventListener('click', () => switchTab('html'));
  if (tabCssBtn) tabCssBtn.addEventListener('click', () => switchTab('css'));

  codeArea.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      syncFromEditor();
      renderLab();
    }, 380);
  });

  if (runBtn) {
    runBtn.addEventListener('click', () => {
      syncFromEditor();
      renderLab();
    });
  }

  if (testBtn) {
    testBtn.addEventListener('click', () => {
      syncFromEditor();
      if (iframe.contentWindow && typeof iframe.contentWindow.postMessage === 'function') {
        iframe.contentWindow.postMessage({ type: 'dom-lab-run-test' }, '*');
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      storedJs = DOM_LAB_STARTER_JS;
      storedHtml = DOM_LAB_DEFAULT_HTML;
      storedCss = DOM_LAB_DEFAULT_CSS;
      codeArea.value = currentTab === 'js' ? storedJs : (currentTab === 'html' ? storedHtml : storedCss);
      renderLab();
    });
  }

  if (solutionBtn) {
    solutionBtn.addEventListener('click', () => {
      storedJs = DOM_LAB_SOLUTION_JS;
      currentTab = 'js';
      codeArea.value = storedJs;
      if (tabJsBtn) tabJsBtn.classList.add('active');
      if (tabHtmlBtn) tabHtmlBtn.classList.remove('active');
      if (tabCssBtn) tabCssBtn.classList.remove('active');
      renderLab();
    });
  }

  if (copyBtn && typeof SandboxUI !== 'undefined') {
    SandboxUI.initCopyButton(copyBtn, () => {
      syncFromEditor();
      return currentTab === 'js' ? storedJs : (currentTab === 'html' ? storedHtml : storedCss);
    });
  }

  hintToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-hint-target');
      const box = targetId ? document.getElementById(targetId) : null;
      if (!box) return;
      const isOpen = box.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      btn.textContent = isOpen ? '🙈 Сховати підказку' : '💡 Показати підказку';
    });
  });

  window.addEventListener('message', (ev) => {
    const data = ev && ev.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'dom-lab-error') {
      liveMutationPassed = false;
      setConsole(`❌ Помилка JS у пісочниці: ${data.message}`, 'is-error');
      validateCode();
    } else if (data.type === 'dom-lab-test-result') {
      liveMutationPassed = !!data.allPassed;
      const reportParts = [
        `Тема: ${data.passedTheme ? '✅' : '⬜'}`,
        `Додавання <li>: ${data.passedAdd ? '✅' : '⬜'}`,
        `Клік (.done): ${data.passedDone ? '✅' : '⬜'}`,
        `Видалення (.remove): ${data.passedRemove ? '✅' : '⬜'}`
      ];
      if (data.allPassed) {
        setConsole(`🎉 Автотест пройдено! ${reportParts.join(' · ')}`, 'is-success');
      } else {
        setConsole(`🧪 Результат перевірки: ${reportParts.join(' · ')}`, '');
      }
      validateCode();
    }
  });

  if (typeof SandboxUI !== 'undefined' && SandboxUI.initFullscreen) {
    SandboxUI.initFullscreen({
      containerId: 'domSandboxContainer',
      buttonId: 'domLabFullscreenBtn',
      extraLaunchIds: [],
      hasTasksDrawer: false
    });
  }

  codeArea.value = storedJs;
  renderLab();
}
