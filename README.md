# Вебтехнології · 10–11 класи

Інтерактивний навчальний курс із 15 уроків навчальної програми (10–11 класи). Статичний сайт без збірки:
достатньо відкрити `index.html` у браузері (працює з `file://` та GitHub Pages).

## Уроки курсу (Навчальна програма)

| № | Файл | Тема уроку | Статус |
|---|---|---|---|
| 1 | `index.html` | Тренди вебдизайну, види сайтів, інструменти, структура | Доступно |
| 2 | `html-basics.html` | Основи HTML5, розмітка тексту, гіперпосилання | Доступно |
| 3 | `css-basics.html` | Каскадні таблиці стилів CSS, селектори, шрифти | Доступно |
| 4 | `box-model.html` | Проектування та блочна модель верстки (Box Model) | Доступно |
| 5 | `responsive-design.html` | Адаптивна верстка, viewport, медіазапити, flex-direction | Доступно |
| 6 | `cross-browser-optimization.html` | Кросбраузерність та оптимізація: рушії (Blink, WebKit, Gecko), префікси, @supports, WebP/AVIF, lazy loading, defer, мініфікація | Доступно |
| 7 | `web-graphics.html` | Графіка для веб-середовища: растр vs вектор, JPEG, PNG, GIF, SVG, WebP, AVIF, авторське право та ліцензії Creative Commons | Доступно |
| 8 | `web-multimedia.html` | Мультимедіа на веб-сторінках: класифікація, MIME-типи, контейнери й кодеки, теги `<video>`, `<audio>`, `<source>`, `<track>` (WebVTT), Autoplay Policy та відеогалерея | Доступно |
| 9 | `css-animations.html` | Анімаційні ефекти та переходи: CSS `transition`, `transform`, криві часу, `@keyframes`, `animation`, інтерактивна студія та Практична №8 | Доступно |
| 10 | `js-dom.html` | Веб-програмування та інтерактивні сторінки: основи JavaScript, DOM-дерево, `querySelector`/`querySelectorAll`, `textContent` vs `innerHTML`, `classList`, `createElement`/`append`/`remove`, події `addEventListener`, спливання та інтерактивна DOM-лабораторія | Доступно |
| 11 | `web-forms.html` | Інтерактивні веб-форми: елементи HTML5-форм, доступність `label/id`, валідація, `FormData` та `localStorage` | Доступно |
| 12 | `web-api.html` | Веб-сервер, база даних та API: клієнт–сервер, HTTP-методи, статус-коди, SQL vs NoSQL, REST API, JSON, `fetch()` | Доступно |
| 13 | `web-hosting.html` | Хостинг та доменні імена: DNS, види хостингу, SSL/HTTPS, FTP та публікація на GitHub Pages | Доступно |
| 14 | `web-seo.html` | Просування та SEO-оптимізація: мета-теги, Open Graph, `robots.txt`, `sitemap.xml`, веб-аналітика та SEO-аудит | Доступно |
| 15 | `final-project.html` | Захист власного веб-проєкту: юзабіліті та доступність (a11y), QA чек-ліст, таймер презентації та 12-бальні критерії | Доступно |

## Структура

```
├── index.html                    точка входу (Урок 1)
├── html-basics.html              Урок 2: Основи HTML
├── css-basics.html               Урок 3: Основи CSS
├── box-model.html                Урок 4: Блочна модель
├── responsive-design.html        Урок 5: Адаптивна верстка
├── cross-browser-optimization.html Урок 6: Кросбраузерність та оптимізація
├── web-graphics.html             Урок 7: Графіка для веб-середовища
├── web-multimedia.html           Урок 8: Мультимедіа на веб-сторінках
├── css-animations.html           Урок 9: Анімаційні ефекти та переходи
├── js-dom.html                   Урок 10: Веб-програмування та інтерактивні сторінки (DOM)
├── favicon.svg
├── img/
│   ├── preview-lesson-*.png      прев'ю уроків 1–5
│   └── preview-lesson-*.svg      прев'ю уроків 6–10
├── docs/                         методичні матеріали (PDF)
├── test/                         автотести в jsdom (smoke + уроки 7–10)
├── js/
│   ├── core.js                   спільне ядро інтерфейсу та навігації (усі сторінки)
│   ├── sandbox.js                спільна логіка практикумів та копіювання коду
│   ├── app.js                    Урок 1
│   ├── html-lesson.js            Урок 2
│   ├── css-lesson.js             Урок 3
│   ├── box-model.js              Урок 4
│   ├── responsive-lesson.js      Урок 5
│   ├── optimization-lesson.js    Урок 6
│   ├── graphics-lesson.js        Урок 7
│   ├── multimedia-lesson.js      Урок 8
│   ├── animations-lesson.js      Урок 9
│   └── dom-lesson.js             Урок 10
└── styles/
    ├── main.css                  змінні, теми, хедер/футер, акордеони
    ├── hero.css
    ├── modules.css               картки, кнопки, тренажери, пісочниця
    ├── responsive.css            брейкпоінти
    ├── html-lesson.css           Урок 2
    ├── css-lesson.css            Уроки 3, 4 і 5
    ├── optimization-lesson.css   Урок 6
    ├── graphics-lesson.css       Урок 7
    ├── multimedia-lesson.css     Урок 8
    ├── animations-lesson.css     Урок 9
    └── dom-lesson.css            Урок 10
```

## Архітектура

- **`js/core.js`** — єдине джерело системних компонентів: перемикач теми
  день/ніч (з урахуванням `prefers-color-scheme`), меню «Уроки курсу»,
  бургер-навігація, підсвітка активного пункту змісту, смуга прогресу читання,
  акордеони, реєстр уроків `COURSE_LESSONS` та локальне збереження прогресу. Підключається **на всіх** сторінках перед специфічним скриптом.
- **`js/sandbox.js`** — спільна логіка практикумів: рендер коду в iframe
  (`srcdoc`, без витоку `Blob URL`), повноекранний режим (кнопки + `Esc` +
  deep-link `?fullscreen=1`), пісочниця з автозапуском, кнопки «Скинути код» та «Скопіювати код» (`copyToClipboard`) з миттєвим візуальним фідбеком.
- Скрипти сторінок не дублюють ці функції, а лише викликають їх на `DOMContentLoaded`.

## Версії ассетів

Усі підключення мають параметр `?v=N` для інвалідації кешу браузера.
Схема: спільні `main|hero|modules|responsive.css?v=9`,
урокові стилі (`dom-lesson.css?v=1`, `animations-lesson.css?v=2` тощо),
`core.js?v=10`, `sandbox.js?v=2`, урокові JS — `?v=1`–`?v=6`.

**Після редагування CSS/JS піднімайте номер `?v=`**, інакше браузер
покаже застарілу закешовану версію.

## Налаштування спільного ядра

У `js/core.js` об'єкт `CORE_CONFIG`:

```js
var CORE_CONFIG = {
  navHighlightOffset: 130,   // зсув підсвітки пункту меню, px
  themeStorageKey: 'site_theme',
  defaultTheme: 'light'
};
```

## Тести

Автотести перевіряють синтаксис, порядок підключень, відсутність дублювання
та поведінку інтерфейсу й інтерактивних модулів усіх сторінок уроків у jsdom.

```bash
npm install
node test/dom-smoke.test.js
node test/lesson9-animations.test.js
node test/lesson10-dom.test.js
```

- **`test/dom-smoke.test.js`** — smoke-тест усіх 10 уроків: підключення `core.js`, ініціалізація теми/меню/акордеонів, Marquee-меню на 15 тем із картками прев'ю (10 з 15 доступно), пагінатор між уроками, пісочниці та рендер `iframe.srcdoc`.
- **`test/lesson7-graphics.test.js`**, **`test/lesson8-multimedia.test.js`**, **`test/lesson9-animations.test.js`** — виділені тести інтерактивів Уроків 7–9.
- **`test/lesson10-dom.test.js`** — виділений тест Уроку 10: Hero JS+DOM демонстратор, інспектор DOM-дерева, тренажер селекторів (`querySelector`/`querySelectorAll`), XSS-порівняння (`textContent` vs `innerHTML`), фабрика DOM-елементів, візуалізатор спливання подій та інтерактивна DOM-лабораторія з чек-лістом 6/6.

## Публікація на GitHub

Сайт уже опубліковано через GitHub Pages. Розділ — для тих, хто оновлює
його надалі.

`node_modules/` внесений у `.gitignore` і не потрапить у репозиторій.
Папка з'явилася локально разом з `npm install` (для smoke-тестів) — на сайт
вона не потрібна.

### Крок 0. Встановіть Git (якщо ще не встановлено)

```powershell
winget install Git.Git
```

Після цього перезапустіть термінал (або VS Code), щоб `git` з'явився в PATH.

### Крок 1. Заберіть оновлену версію проєкту

Найкраще — клонувати репозиторій і скопіювати в нього зміни з `e:\11 web`,
або одразу працювати в клоні:

```bash
cd e:\
git clone https://github.com/eNVieM-it/11-web.git
```

Якщо хочете залишити робочу папку `e:\11 web`, підключіть її до
наявного репозиторію:

```bash
cd "e:\11 web"
git init
git remote add origin https://github.com/eNVieM-it/11-web.git
git fetch origin
git branch --set-upstream-to=origin/main main   # або main/master — як у вас
```

### Крок 2. Закомітьте та запушіть

```bash
git add .
git status            # перевір: у списку НЕ має бути node_modules/
git commit -m "Опис зміни"
git push
```

Якщо `git push` відхилить через «non-fast-forward» (бо в репозиторії є
коміти, яких немає локально), спочатку підтягніть їх:

```bash
git pull origin main --rebase
git push
```

Сайт оновиться за 1–2 хвилини.

### Якщо репозиторій треба створити з нуля

github.com → **New repository**, назва `veb-tehnologiyi`, і **зніміть**
галочки «Add a README file» та «Add .gitignore» — інакше виникнуть
конфлікти при першому пуші, бо все це вже є локально.

---

## Особливості проєкту під Pages

- Усі шляхи **відносні** (`styles/main.css`, `js/core.js`), тому сайт
  однаково працює і на GitHub Pages, і з локального `file://`, і на
  будь-якому хостингу. Нічого переробляти не потрібно.
- Файл `.nojekyll` створено — він вимикає обробку Jekyll, щоб Pages
  не фільтрував файли з підкресленням.
- Тести (`test/`) і `package.json` потрапляють у репозиторій, але
  на сайт не впливають.
- Ключ налаштування Pages: **Settings → Pages → Source: Deploy from a
  branch**, branch **main**, folder **/ (root)**.

### 📄 PDF у папці `docs/`

Файл `docs/veb-tehnologiyi.pdf` (50 МБ) **не входить у репозиторій** — папка
`docs/*.pdf` додана в `.gitignore`. Файл лишається локально, у репозиторій
його немає.

Якщо PDF уже був закомічений раніше, приберіть його з відстеження один раз:

```bash
git rm --cached docs/veb-tehnologiyi.pdf
git commit -m "Прибрати PDF з репозиторію"
git push
```

Файл при цьому залишиться на вашому диску.

---

## Оновлення сайту

Після зміни будь-якого файлу:

```bash
cd "e:\11 web"
git add .
git commit -m "Опис зміни"
git push
```

Сайт оновиться за 1–2 хвилини.

**Не забудьте підняти номер `?v=`** у підключеннях CSS/JS, інакше браузер
покаже закешовану версію.

