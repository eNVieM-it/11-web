/* Автотест інтерактивних модулів та DOM-лабораторії Уроку 10 (js-dom.html) у jsdom.
   Запуск: node test/lesson10-dom.test.js */

const { read, check, section, boot, report } = require('./helpers');

section('Тестування інтерактивних модулів Уроку 10 (js-dom.html)');

const { dom, window, error } = boot('js-dom.html');
const doc = dom.window.document;

check('js-dom.html ініціалізовано без помилок', !error, error ? error.file + ' → ' + error.error : '');
check('core.js підключено з версією ?v=10', read('js-dom.html').includes('js/core.js?v=10'));

const menuBadge = doc.querySelector('.marquee-menu-badge');
check('Бейдж програми показує 10 з 15 доступно', !!menuBadge && menuBadge.textContent.includes('10 з 15 доступно'), menuBadge ? menuBadge.textContent : '');

const activeLesson10 = doc.querySelector('.course-dropdown-item[data-num="10"]');
check('Пункт Уроку 10 у меню активний і веде на js-dom.html',
  !!activeLesson10 && activeLesson10.classList.contains('active') && !activeLesson10.classList.contains('upcoming') && activeLesson10.getAttribute('href') === 'js-dom.html');
check('Пункт Уроку 10 має прев’ю img/preview-lesson-10.svg',
  !!activeLesson10 && activeLesson10.getAttribute('data-img') === 'img/preview-lesson-10.svg');

/* --- 1. Hero JS+DOM демонстратор --- */
section('1. Hero JS+DOM демонстратор');
const heroBtns = doc.querySelectorAll('.hero-dom-btn');
const heroCard = doc.getElementById('heroDomCard');
const heroTitle = doc.getElementById('heroDomTitle');
const heroTags = doc.getElementById('heroDomTags');
const heroRunBtn = doc.getElementById('heroDomRunBtn');
const heroCode = doc.getElementById('heroDomCode');

check('Є 3 кнопки режимів у Hero', heroBtns.length === 3);
check('Початковий режим Hero показує textContent', !!heroCode && heroCode.textContent.includes('textContent'));

const titleBefore = heroTitle.textContent;
heroRunBtn.click();
check('Клік «Змінити текст» оновлює #heroDomTitle', heroTitle.textContent !== titleBefore);

const styleBtn = doc.querySelector('.hero-dom-btn[data-dom-mode="style"]');
styleBtn.click();
check('Режим style перемикає клас is-accent на #heroDomCard', heroCard.classList.contains('is-accent'));
check('Код Hero оновлюється під classList.toggle', heroCode.textContent.includes('classList.toggle'));

const createBtn = doc.querySelector('.hero-dom-btn[data-dom-mode="create"]');
const tagsBefore = heroTags.children.length;
createBtn.click();
check('Режим create додає новий тег у #heroDomTags', heroTags.children.length === tagsBefore + 1);
check('Код Hero оновлюється під createElement', heroCode.textContent.includes('createElement'));

/* --- 2. Інтерактивний інспектор DOM-дерева --- */
section('2. Інтерактивний інспектор DOM-дерева');
const domNodes = doc.querySelectorAll('[data-dom-node]');
const inspName = doc.getElementById('inspNodeName');
const inspParent = doc.getElementById('inspParentEl');
const inspChildren = doc.getElementById('inspChildren');
const inspAttrs = doc.getElementById('inspAttributes');
const inspNote = doc.getElementById('inspNodeNote');

check('Є вузли DOM-дерева для кліку', domNodes.length >= 8, 'знайдено ' + domNodes.length);
check('Стартово вибрано вузол <a>', inspName.textContent === 'A' && inspAttrs.textContent.includes('href'));

const h1Node = doc.querySelector('[data-dom-node="h1"]');
h1Node.click();
check('Клік на <h1> оновлює назву вузла на H1', inspName.textContent === 'H1');
check('Клік на <h1> показує батька <body>', inspParent.textContent.includes('<body>'));
check('Клік на <h1> оновлює атрибути id="mainTitle"', inspAttrs.textContent.includes('mainTitle'));

const bodyNode = doc.querySelector('[data-dom-node="body"]');
bodyNode.click();
check('Клік на <body> показує 3 дочірні елементи', inspChildren.textContent.includes('3 елементи'));
check('Клік на <body> оновлює примітку інспектора', inspNote.textContent.includes('document.body'));

/* --- 3. Живий тренажер CSS-селекторів --- */
section('3. Живий тренажер селекторів (querySelector / querySelectorAll)');
const selStage = doc.getElementById('selectorDemoStage');
const selInput = doc.getElementById('selectorInput');
const selCode = doc.getElementById('selectorJsCall');
const selCount = doc.getElementById('selectorMatchCount');
const singleBtn = doc.querySelector('.selector-mode-btn[data-sel-mode="single"]');
const allBtn = doc.querySelector('.selector-mode-btn[data-sel-mode="all"]');
const presetBtns = doc.querySelectorAll('.selector-preset-btn');

check('Є кнопки режимів querySelector та querySelectorAll', !!singleBtn && !!allBtn);
check('Є пресети селекторів', presetBtns.length >= 3);

selInput.value = '.card';
selInput.dispatchEvent(new window.Event('input', { bubbles: true }));
const allMatchedCount = selStage.querySelectorAll('.sel-matched').length;
check('Режим querySelectorAll знаходить 3 картки .card', allMatchedCount === 3 && selCount.textContent.includes('NodeList.length = 3'));
check('JS-виклик показує querySelectorAll', selCode.textContent.includes("document.querySelectorAll('.card')"));

singleBtn.click();
check('Режим querySelector підсвічує рівно 1 елемент', selStage.querySelectorAll('.sel-matched').length === 1);
check('JS-виклик показує querySelector', selCode.textContent.includes("document.querySelector('.card')"));

selInput.value = '###invalid';
selInput.dispatchEvent(new window.Event('input', { bubbles: true }));
check('Невалідний CSS-селектор коректно перехоплюється', selCount.textContent.includes('Помилка синтаксису'));

allBtn.click();
presetBtns[0].click();
check('Клік на пресет оновлює поле селектора', selInput.value === presetBtns[0].getAttribute('data-selector'));

/* --- 4. Безпека: textContent vs innerHTML (XSS-демо) --- */
section('4. Порівняння безпеки textContent vs innerHTML (XSS-демо)');
const xssInput = doc.getElementById('xssDemoInput');
const xssTextOut = doc.getElementById('xssTextContentOut');
const xssHtmlOut = doc.getElementById('xssInnerHtmlOut');
const xssAlert = doc.getElementById('xssDangerAlert');
const xssPresets = doc.querySelectorAll('.xss-preset-btn');

check('Елементи XSS-демо присутні', !!xssInput && !!xssTextOut && !!xssHtmlOut && !!xssAlert && xssPresets.length >= 2);

xssInput.value = '<img src=x onerror="alert(1)"><b>Тест</b>';
xssInput.dispatchEvent(new window.Event('input', { bubbles: true }));
check('textContent виводить HTML-теги як безпечний текст', xssTextOut.textContent.includes('<img src=x') && xssTextOut.querySelectorAll('img').length === 0);
check('Небезпечний payload вмикає попередження XSS', xssAlert.classList.contains('visible'));
check('innerHTML-демо вирізає атрибут onerror', !xssHtmlOut.innerHTML.includes('onerror'));

xssInput.value = 'Звичайний безпечний текст';
xssInput.dispatchEvent(new window.Event('input', { bubbles: true }));
check('Безпечний текст приховує попередження XSS', !xssAlert.classList.contains('visible'));

/* --- 5. Фабрика DOM-елементів --- */
section('5. Фабрика DOM-елементів (createElement / append / prepend / remove)');
const factoryList = doc.getElementById('factoryList');
const factoryInput = doc.getElementById('factoryInput');
const appendBtn = doc.getElementById('factoryAppendBtn');
const prependBtn = doc.getElementById('factoryPrependBtn');
const toggleBtn = doc.getElementById('factoryToggleBtn');
const removeBtn = doc.getElementById('factoryRemoveBtn');
const factoryCount = doc.getElementById('factoryCount');
const factoryCode = doc.getElementById('factoryLastCode');

const initialFactoryCount = factoryList.children.length;
check('Фабрика стартує з базовими елементами', initialFactoryCount >= 2);

factoryInput.value = 'Новий у кінець';
appendBtn.click();
check('append() додає елемент у кінець списку',
  factoryList.children.length === initialFactoryCount + 1 &&
  factoryList.lastElementChild.textContent.includes('Новий у кінець'));
check('Лічильник і код фабрики оновлюються після append()',
  factoryCount.textContent.includes(String(initialFactoryCount + 1)) && factoryCode.textContent.includes('list.append(li)'));

factoryInput.value = 'Перший елемент';
prependBtn.click();
check('prepend() додає елемент на початок списку',
  factoryList.firstElementChild.textContent.includes('Перший елемент'));

toggleBtn.click();
check('classList.toggle() додає клас highlight останньому елементу',
  factoryList.lastElementChild.classList.contains('highlight'));

const countBeforeRemove = factoryList.children.length;
removeBtn.click();
check('.remove() видаляє останній елемент зі списку',
  factoryList.children.length === countBeforeRemove - 1 && factoryCode.textContent.includes('.remove()'));

/* --- 6. Візуалізатор спливання подій (Event Bubbling) --- */
section('6. Візуалізатор спливання подій (Event Bubbling)');
const bubbleInner = doc.getElementById('bubbleInner');
const bubbleStopChk = doc.getElementById('bubbleStopPropChk');
const bubbleLog = doc.getElementById('bubbleLogList');
const bubbleClearBtn = doc.getElementById('bubbleClearBtn');

bubbleInner.click();
const entriesWithoutStop = bubbleLog.querySelectorAll('.bubbling-log-entry').length;
check('Клік по #bubbleInner спливає через усі 3 шари DOM', entriesWithoutStop === 3, 'отримано ' + entriesWithoutStop);

bubbleStopChk.checked = true;
bubbleInner.click();
const entriesWithStop = bubbleLog.querySelectorAll('.bubbling-log-entry').length;
check('З e.stopPropagation() подія зупиняється на 1-му шарі',
  entriesWithStop === 1 && bubbleLog.textContent.includes('stopPropagation'));

bubbleClearBtn.click();
check('Кнопка «Очистити» повертає початкову підказку журналу', !!bubbleLog.querySelector('.bubble-placeholder'));

/* --- 7. Інтерактивна DOM-лабораторія «Мій DOM-трекер завдань» --- */
section('7. Інтерактивна DOM-лабораторія (Практикум)');
const labBox = doc.getElementById('domSandboxContainer');
const labArea = doc.getElementById('domLabCodeArea');
const labFrame = doc.getElementById('domLabIframe');
const labConsole = doc.getElementById('domLabConsole');
const labBadge = doc.getElementById('domValidatorBadge');
const tabJs = doc.getElementById('domTabJsBtn');
const tabHtml = doc.getElementById('domTabHtmlBtn');
const tabCss = doc.getElementById('domTabCssBtn');
const runBtn = doc.getElementById('domLabRunBtn');
const solutionBtn = doc.getElementById('domLabSolutionBtn');
const resetBtn = doc.getElementById('domLabResetBtn');
const fsBtn = doc.getElementById('domLabFullscreenBtn');

check('Стартовий JS-код лабораторії завантажено у редактор', labArea.value.includes('querySelector') && labArea.value.includes('addEventListener'));
check('Iframe лабораторії рендериться через srcdoc', labFrame.srcdoc.includes('id="taskList"') && labFrame.srcdoc.includes('dom-lab-test-result'));
check('Стартовий код проходить 3/6 перевірок (Крок 1 готовий)', labBadge.textContent.includes('3/6'), labBadge.textContent);

// Перемикання вкладок
tabHtml.click();
check('Вкладка index.html показує HTML-розмітку трекера', tabHtml.classList.contains('active') && labArea.value.includes('<!DOCTYPE html>'));
tabCss.click();
check('Вкладка style.css показує стилі .app-card', tabCss.classList.contains('active') && labArea.value.includes('.app-card'));
tabJs.click();
check('Повернення на вкладку script.js зберігає JS-код', tabJs.classList.contains('active') && labArea.value.includes('updateCounter'));

// Покрокові підказки
const hintToggle = doc.querySelector('.lab-hint-toggle[data-hint-target="hintStep2"]');
const hintBox = doc.getElementById('hintStep2');
hintToggle.click();
check('Покрокова підказка Кроку 2 розгортається по кліку', hintBox.classList.contains('is-open') && hintToggle.getAttribute('aria-expanded') === 'true');
hintToggle.click();
check('Повторний клік згортає підказку', !hintBox.classList.contains('is-open'));

// Кнопка повноекранного режиму + Escape
fsBtn.click();
check('Повноекранний режим лабораторії вмикається', labBox.classList.contains('is-fullscreen'));
doc.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
check('Клавіша Escape вимикає фулскрин лабораторії', !labBox.classList.contains('is-fullscreen'));

// Кнопка «Показати приклад рішення» + перевірка чек-ліста і postMessage live-тесту
solutionBtn.click();
check('Приклад рішення містить createElement, textContent, append і remove',
  labArea.value.includes('createElement') && labArea.value.includes('.remove()'));
check('Статичний аналіз рішення проходить 5/6 (до живого тесту)', labBadge.textContent.includes('5/6'), labBadge.textContent);
check('Чек-ліст позначає створення й видалення як пройдені',
  doc.getElementById('chkDomCreate').classList.contains('passed') &&
  doc.getElementById('chkDomRemove').classList.contains('passed'));

window.dispatchEvent(new window.MessageEvent('message', {
  data: {
    type: 'dom-lab-test-result',
    passedTheme: true,
    passedAdd: true,
    passedDone: true,
    passedRemove: true,
    allPassed: true
  }
}));
check('Повідомлення dom-lab-test-result завершує чек-ліст на 6/6',
  labBadge.textContent.includes('6/6') &&
  doc.getElementById('chkDomLiveTest').classList.contains('passed') &&
  labConsole.classList.contains('is-success'));

window.dispatchEvent(new window.MessageEvent('message', {
  data: { type: 'dom-lab-error', message: 'ReferenceError: test' }
}));
check('Повідомлення dom-lab-error виводить помилку в консоль лабораторії',
  labConsole.classList.contains('is-error') && labConsole.textContent.includes('ReferenceError: test'));

resetBtn.click();
check('Кнопка «Скинути» повертає стартовий код (3/6)', labBadge.textContent.includes('3/6'));

runBtn.click();
check('Кнопка «Запустити» оновлює srcdoc без помилок', labFrame.srcdoc.length > 0);

/* --- 8. Пагінатор та узгодженість з Уроком 9 --- */
section('8. Навігація пагінатора між Уроком 9 та Уроком 10');
const prevCard = doc.querySelector('.lesson-pager-card.prev');
const nextCard = doc.getElementById('upcomingLessonCard');
check('Попередній урок у js-dom.html веде на css-animations.html', !!prevCard && prevCard.getAttribute('href') === 'css-animations.html');
check('Наступний урок у js-dom.html — заглушка Уроку 11 (#upcomingLessonCard)', !!nextCard);

dom.window.close();

// Крос-перевірка Уроку 9 → Урок 10
const l9 = boot('css-animations.html');
const l9Doc = l9.dom.window.document;
const l9Next = l9Doc.querySelector('.lesson-pager-card.next');
check('Наступний урок у css-animations.html веде на js-dom.html',
  !!l9Next && l9Next.tagName === 'A' && l9Next.getAttribute('href') === 'js-dom.html');
const l9MenuItem10 = l9Doc.querySelector('.course-dropdown-item[data-num="10"]');
check('У меню css-animations.html Урок 10 доступний і має прев’ю SVG',
  !!l9MenuItem10 && !l9MenuItem10.classList.contains('upcoming') &&
  l9MenuItem10.getAttribute('href') === 'js-dom.html' &&
  l9MenuItem10.getAttribute('data-img') === 'img/preview-lesson-10.svg');
l9.dom.window.close();

process.exit(report());
