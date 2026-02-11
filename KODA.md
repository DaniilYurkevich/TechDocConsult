# KODA.md — Инструкция по проекту

## Обзор проекта

### Название и назначение

**Название:** gulp-scss-starter  
**Тип проекта:** Frontend-стартер для разработки веб-сайтов и лендингов

Проект представляет собой готовую сборку для разработки современных адаптивных веб-сайтов. Включает полный цикл автоматизации задач: компиляция стилей, сборка скриптов, оптимизация изображений, генерация SVG-спрайтов и фавиконов, а также автоматический live-reload при разработке.

Основан на популярном шаблоне [gulp-scss-starter](https://github.com/vlad-f-crocode/gulp-scss-starter) с адаптацией под конкретные задачи проекта.

---

## Технологический стек

| Технология | Версия | Назначение |
|------------|--------|------------|
| **Node.js** | Указывается в `.nvmrc` | Среда выполнения |
| **Gulp** | ^5.0 | Автоматизация задач сборки |
| **Webpack** | ^5.0 | Сборка JavaScript модулей |
| **Babel** | ^7.0 | Транспиляция ES6+ в поддерживаемый браузерами код |
| **Dart Sass** | ^1.0 | Компиляция SCSS в CSS |
| **Stylelint** | ^16.0 | Линтинг SCSS/CSS |
| **ESLint** | ^9.0 | Линтинг JavaScript |
| **Prettier** | ^3.0 | Форматирование кода |
| **Swiper** | ^11.0 | Слайдер для секции "Gratitude" |
| **BrowserSync** | ^2.0 | Live-reload сервер |

---

## Структура проекта

```
gulp-scss-starter/
├── .babelrc.json                    # Конфигурация Babel
├── .browserlistrc                   # Поддерживаемые браузеры
├── .editorconfig                    # Настройки редактора
├── .eslintrc.json                   # Правила ESLint
├── .lintstagedrc.json               # Конфигурация lint-staged
├── .nvmrc                           # Версия Node.js
├── .prettierignore                  # Файлы, игнорируемые Prettier
├── .stylelintignore                 # Файлы, игнорируемые Stylelint
├── .stylelintrc                     # Правила Stylelint
├── .yarnrc.yml                      # Конфигурация Yarn
├── .husky/                          # Git hooks
│   ├── pre-commit                   # Pre-commit хук
│   └── pre-merge-commit             # Pre-merge хук
├── .continue/                       # Конфигурация AI-ассистента
│   └── rules/
│       └── new-rule.md              # Правила для новых файлов
├── gulp-tasks/                      # Gulp задачи
│   ├── assets.js                    # Копирование ассетов
│   ├── clean.js                     # Очистка директорий
│   ├── favicons.js                  # Генерация фавиконов
│   ├── fonts.js                     # Копирование шрифтов
│   ├── gzip.js                      # Gzip-сжатие
│   ├── images.js                    # Оптимизация изображений
│   ├── scripts.js                   # Сборка JavaScript
│   ├── serve.js                     # Сервер разработки
│   ├── sprites.js                   # Генерация SVG-спрайтов
│   ├── styles.js                    # Компиляция SCSS
│   ├── views.js                     # Сборка HTML шаблонов
│   └── webp.js                      # Конвертация изображений в WebP
├── gulpfile.babel.js                # Основной файл Gulp
├── webpack.config.js                 # Конфигурация Webpack
├── netlify.toml                      # Конфигурация Netlify
├── package.json                     # Зависимости и скрипты
├── LICENSE                          # Лицензия
├── README.md                        # Документация
│
├── src/
│   ├── .htaccess                    # Конфигурация Apache
│   ├── assets/                      # Статические ассеты
│   │   ├── fonts/                   # Шрифты проекта
│   │   │   ├── Raleway/
│   │   │   │   └── stylesheet.css
│   │   │   └── TTNorms/
│   │   │       └── stylesheet.css
│   │   └── images/                  # Изображения проекта
│   │       └── hero.jpg
│   │
│   ├── scripts/                    # JavaScript файлы
│   │   ├── main.js                 # Основной файл скриптов
│   │   └── sections/
│   │       ├── gratitude.js        # Инициализация Swiper
│   │       └── phone-mask.js       # Маска для телефона
│   │
│   ├── styles/                     # SCSS стили
│   │   ├── main.scss               # Главный файл стилей
│   │   ├── base/                   # Базовые стили
│   │   │   ├── _fonts.scss         # Подключение шрифтов
│   │   │   ├── _functions.scss     # Sass-функции (rem)
│   │   │   ├── _mixins.scss        # Sass-миксины (media-breakpoint)
│   │   │   ├── _reboot.scss        # Сброс стилей
│   │   │   └── _root.scss          # CSS-переменные
│   │   ├── blocks/                 # БЭМ-блоки
│   │   │   ├── container.scss      # Контейнер
│   │   │   ├── header.scss         # Шапка сайта
│   │   │   └── footer.scss         # Подвал сайта
│   │   ├── components/             # Переиспользуемые компоненты
│   │   │   ├── button.scss         # Кнопки
│   │   │   ├── search.scss         # Поиск
│   │   │   └── title.scss          # Заголовки
│   │   ├── sections/               # Секции страницы
│   │   │   ├── hero.scss           # Первый экран
│   │   │   ├── about-us.scss       # О компании
│   │   │   ├── process.scss        # Процесс работы
│   │   │   ├── gratitude.scss      # Благодарности (слайдер)
│   │   │   └── contact-us.scss     # Контакты
│   │   └── scripts/               # Стили для скриптов
│   │       └── swiper.scss         # Стили Swiper
│   │
│   └── views/                      # HTML шаблоны
│       ├── layout/                 # Шаблоны макета
│       │   ├── html-top.html       # Начало HTML документа
│       │   └── html-bottom.html    # Конец HTML документа
│       ├── blocks/                 # БЭМ-блоки
│       │   ├── header.html         # Шапка сайта
│       │   └── footer.html         # Подвал сайта
│       ├── components/             # Переиспользуемые компоненты
│       │   ├── button.html         # Кнопка
│       │   ├── button-link.html    # Кнопка-ссылка
│       │   ├── search.html         # Поиск
│       │   └── title.html          # Заголовок
│       ├── sections/               # Секции страницы
│       │   ├── hero.html           # Первый экран
│       │   ├── about-us.html       # О компании
│       │   ├── process.html        # Процесс работы
│       │   ├── gratitude.html      # Благодарности
│       │   └── contact-us.html     # Контакты
│       └── templates/              # Шаблоны страниц
│           ├── index.html          # Главная страница
│           └── 404.html            # Страница 404
│
└── dist/                            # Собранный проект (генерируется)
```

---

## Страницы сайта

Проект представляет собой **одностраничный лендинг** со следующими секциями:

| Секция         | HTML-файл         | Описание                                             |
|----------------|-------------------|------------------------------------------------------|
| **Hero**       | `hero.html`       | Главный экран с заголовком, описанием и кнопками CTA |
| **About Us**   | `about-us.html`   | Секция "О компании"                                  |
| **Process**    | `process.html`    | Секция "Процесс работы"                              |
| **Gratitude**  | `gratitude.html`  | Секция "Благодарности" со слайдером Swiper           |
| **Contact Us** | `contact-us.html` | Секция контактов с формой                            |

---

## Команды для работы с проектом

### Установка зависимостей

```bash
# Установка всех зависимостей
yarn install

# Установка зависимостей для конкретной версии Node.js
nvm use && yarn install
```

### Разработка

```bash
# Запуск сервера разработки с live-reload
yarn start

# Запуск сервера с отключением автоматического форматирования
yarn start:no-lint
```

### Сборка проекта

```bash
# Сборка проекта для production (с оптимизацией)
yarn build

# Сборка для production без минификации (для отладки)
yarn build:dev
```

### Линтинг и форматирование

```bash
# Проверка JavaScript без исправлений
yarn lint:scripts

# Проверка JavaScript с автоматическим исправлением
yarn lint:scripts:fix

# Проверка SCSS без исправлений
yarn lint:styles

# Проверка SCSS с автоматическим исправлением
yarn lint:styles:fix

# Проверка всего кода (JS + SCSS)
yarn lint

# Форматирование всего кода
yarn format
```

---

## Правила разработки

### Стиль кодирования JavaScript

**ESLint rules** (`.eslintrc.json`):

| Правило | Значение | Описание |
|---------|-----------|----------|
| `indent` | `["error", 2]` | Отступ 2 пробела |
| `linebreak-style` | `["error", "unix"]` | Unix-конец строк (LF) |
| `semi` | `["error", "always"]` | Точка с запятой обязательна |
| `quotes` | `["error", "double"]` | Двойные кавычки |
| `camelcase` | `error` | camelCase для переменных |
| `no-console` | `warn` | Предупреждение на console.log |
| `no-var` | `error` | Запрет `var`, использовать `const`/`let` |
| `no-unused-vars` | `error` | Запрет неиспользуемых переменных |

**Модульность:**

- Использование ES6+ модулей (`import`/`export`)
- Webpack собирает все файлы из `src/scripts/*.js`
- Основной файл: `src/scripts/main.js`
- Секционные скрипты в `src/scripts/sections/`

### Стиль кодирования SCSS

**Stylelint rules** (`.stylelintrc`):

| Правило | Значение | Описание |
|---------|-----------|----------|
| `indentation` | `2` | Отступ 2 пробела |
| `color-hex-case` | `lower` | HEX-цвета строчными |
| `color-no-hex` | true | Только CSS-переменные для цветов |
| `string-quotes` | `double` | Двойные кавычки |
| `at-rule-empty-line-before` | `always` | Пустая строка перед @-правилами |
| `declaration-block-semicolon-newline-after` | `always` | Точка с запятой с новой строкой |
| `selector-max-id` | `0` | Запрет ID в селекторах |
| `max-nesting-depth` | `3` | Максимум 3 уровня вложенности |

**CSS-переменные:**

Цвета и другие значения определяются в `:root` (`src/styles/base/_root.scss`):

```scss
:root {
  --palette-text-primary: #222222;
  --palette-background-default: #ffffff;
  --typography-rootFontSize: 16px;
  --typography-fontFamily: system-ui, -apple-system, ...;
}
```

**Breakpoints:**

```scss
$breakpoints: (
  xs: 0,
  sm: 480px,
  md: 768px,
  lg: 992px,
  xl: 1280px,
  xxl: 1536px,
  xxxl: 1920px,
);
```

### HTML-шаблонизация

Используется `gulp-file-include` для переиспользования блоков:

```html
<!-- Подключение блока -->
@@include("../blocks/header.html")

<!-- Подключение с параметрами -->
@@include("../components/button.html", {
  text: "Кнопка",
  type: "button",
  variant: "primary"
})
```

### Компонентный подход

**БЭМ-именование:**

```html
<!-- Блок -->
<div class="hero">...</div>

<!-- Элемент -->
<div class="hero__content">...</div>

<!-- Модификатор -->
<h1 class="hero__title hero__title--blue">...</h1>
```

**Структура компонентов:**

- `src/views/components/` — переиспользуемые компоненты
- `src/styles/components/` — стили компонентов
- Компоненты подключаются через `@@include`

---

## Архитектура сборки

### Gulp tasks

| Задача | Назначение |
|--------|------------|
| `clean` | Очистка директории `dist` |
| `styles` | Компиляция SCSS → CSS, автопрефиксы, группировка медиа-запросов |
| `scripts` | Сборка JS через Webpack + Babel |
| `views` | Сборка HTML шаблонов через gulp-file-include |
| `fonts` | Копирование шрифтов |
| `images` | Оптимизация изображений |
| `webp` | Конвертация изображений в WebP |
| `sprites` | Генерация SVG-спрайтов |
| `favicons` | Генерация фавиконов |
| `assets` | Копирование ассетов |
| `gzip` | Gzip-сжатие файлов |
| `serve` | Запуск BrowserSync сервера |

### Webpack configuration

```javascript
// entry: все файлы из src/scripts/*.js
entry: glob.sync("./src/scripts/*.js").reduce(...)

// output: в dist/scripts/
// chunkFilename: [name].js

// optimization: splitChunks для vendor-библиотек
```

### Сборка стилей

1. Исходные файлы: `src/styles/**/*.scss`
2. Компиляция через Dart Sass
3. Группировка медиа-запросов (`gulp-group-css-media-queries`)
4. Автопрефиксы (для production)
5. Минификация (для production)
6. Выход: `dist/styles/main.css` / `dist/styles/main.min.css`

---

## Конфигурация

### Browserlist (`.browserlistrc`)

```yaml
# Глобальные настройки
defaults
# Поддержка последних 2 версий браузеров
last 2 versions
# Поддержка браузеров > 1%
> 1%
```

### Babel (`.babelrc.json`)

```json
{
  "presets": [
    ["@babel/preset-env", {
      "modules": false
    }]
  ]
}
```

### Prettier (`.prettierignore`)

```
dist/
node_modules/
.gitignore
.editorconfig
```

---

## Зависимости

### Основные dependencies

| Пакет | Версия | Назначение |
|-------|--------|------------|
| `swiper` | ^11.0 | Слайдер для секции "Gratitude" |

### Основные devDependencies

| Пакет | Версия | Назначение |
|-------|--------|------------|
| `@babel/core` | ^7.0 | Ядро Babel |
| `@babel/preset-env` | ^7.0 | Preset для современных браузеров |
| `@babel/eslint-parser` | ^7.0 | ESLint-парсер для Babel |
| `gulp` | ^5.0 | Автоматизация задач |
| `gulp-autoprefixer` | ^9.0 | Автопрефиксы CSS |
| `gulp-clean-css` | ^4.5 | Минификация CSS |
| `gulp-file-include` | ^2.0 | Шаблонизатор HTML |
| `gulp-group-css-media-queries` | ^1.2 | Группировка медиа-запросов |
| `gulp-rename` | ^2.0 | Переименование файлов |
| `gulp-sourcemaps` | ^3.0 | Source maps для отладки |
| `sass` | ^1.0 | Dart Sass |
| `webpack` | ^5.0 | Сборка JS модулей |
| `stylelint` | ^16.0 | Линтинг SCSS |
| `eslint` | ^9.0 | Линтинг JS |
| `prettier` | ^3.0 | Форматирование кода |
| `husky` | ^9.0 | Git hooks |
| `lint-staged` | ^15.0 | Линтинг перед коммитом |

---

## Git hooks

### Pre-commit hook

Файл: `.husky/pre-commit`

```bash
npx lint-staged
```

Перед каждым коммитом автоматически запускается линтинг и форматирование изменённых файлов.

---

## Особенности проекта

### Переиспользуемые компоненты

1. **Кнопки** (`src/views/components/button.html`):
   - Поддерживает параметры: `text`, `type`, `variant`, `class`, `onclick`
   - Варианты: `primary`, `secondary`

2. **Кнопка-ссылка** (`src/views/components/button-link.html`):
   - Аналогична кнопке, но является ссылкой

3. **Поиск** (`src/views/components/search.html`)

4. **Заголовок** (`src/views/components/title.html`)

### CSS-функции

```scss
// Конвертация px в rem
rem(16px)  // возвращает 1rem
rem(24px)  // возвращает 1.5rem
```

### SCSS-миксины

```scss
// Mobile-first подход

// Минимальная ширина (>= breakpoint)
@include media-breakpoint-up(md) { ... }

// Максимальная ширина (< breakpoint)
@include media-breakpoint-down(md) { ... }

// Между двумя breakpoints
@include media-breakpoint-between(sm, lg) { ... }
```

---

## Troubleshooting

### Ошибки при запуске

**Проблема:** `Node version mismatch`  
**Решение:** Убедитесь, что используете версию Node.js из `.nvmrc`

**Проблема:** `Cannot find module 'gulp-sass'`  
**Решение:** Переустановите зависимости: `yarn install`

**Проблема:** Стили не применяются  
**Решение:** Проверьте путь в `html-top.html`: `<link href="/styles/main.css" rel="stylesheet">`

---

## Полезные ссылки

- [Документация Gulp](https://gulpjs.com/)
- [Документация Sass](https://sass-lang.com/)
- [Документация Stylelint](https://stylelint.io/)
- [Документация ESLint](https://eslint.org/)
- [Документация Swiper](https://swiperjs.com/)
- [Документация BrowserSync](https://browsersync.io/)