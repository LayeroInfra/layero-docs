# Layero Docs

**Layero — облачная платформа для разработки, деплоя и хостинга приложений.**
В документации вы найдёте инструкции для сайтов, API, ботов и приложений
с PostgreSQL. Узнайте, как подключить репозиторий, настроить круглосуточную
работу приложения или поручить деплой ИИ-агенту.

[Документация](https://docs.layero.ru/) · [English](https://docs.layero.ru/en/) · [Примеры](https://github.com/LayeroInfra/examples) · [Навыки и MCP](https://github.com/LayeroInfra/layero-agents)

## С чего начать

- [Опубликовать первый проект](https://docs.layero.ru/getting-started/quickstart/)
- [Выбрать режим работы для API или бота](https://docs.layero.ru/runtime/modes/)
- [Подключить PostgreSQL](https://docs.layero.ru/database/)
- [Настроить деплой из GitHub Actions](https://docs.layero.ru/cli/github-actions/)

Сайт работает на [Docusaurus](https://docusaurus.io). Для агентов есть
[оглавление](https://docs.layero.ru/llms.txt) и [полная документация](https://docs.layero.ru/llms-full.txt).

## Структура

```
docs/                  # Основная документация (markdown / mdx)
  intro.md             # Корень сайта (slug: /)
  getting-started/     # Категория «Быстрый старт»
blog/                  # Блог Layero
  authors.yml
  tags.yml
  YYYY-MM-DD-*.mdx
src/                   # Кастомизация темы (CSS, кастомные компоненты)
static/                # Статические файлы (favicon, logo, картинки)
docusaurus.config.ts   # Главный конфиг (siteUrl, navbar, footer, и т.д.)
sidebars.ts            # Конфиг сайдбара
```

`docs.routeBasePath = '/'` — документация лежит в корне домена,
блог — на `/blog`.

## Локальная разработка

```bash
npm install
npm start            # http://localhost:3000 (live reload)
npm run build        # production-сборка в ./build
npm run serve        # локальный preview production-сборки
```

Node 18+ (рекомендуется 20/22/24).

## Контент

- **Документация** — `docs/**/*.{md,mdx}`. Сайдбар автогенерится из структуры
  каталогов. Метаданные категории — в `_category_.json`.
- **Блог** — `blog/YYYY-MM-DD-slug.mdx`. Авторы — `blog/authors.yml`,
  теги — `blog/tags.yml`. Маркер «свернуть превью» — `{/* truncate */}`
  (MDX-комментарий, не HTML).

## Деплой

Push в `main` (при изменении `docs/`, `blog/`, `i18n/`, `src/`, `static/`,
`scripts/`, конфигов сборки или `deploy.sh`) запускает workflow
**Deploy docs** (`.github/workflows/deploy-docs.yml`). Он собирает обе
локали, проверяет внешние ссылки и вызывает `deploy.sh`: тот готовит
`llms.txt` и Markdown-копии страниц и заливает изменённые файлы в бакет
`layero-docs` в Selectel ru-6. Последний шаг сверяет `build-id.txt` на
docs.layero.ru с SHA коммита.

```bash
gh run list -R LayeroInfra/layero-docs --workflow 'Deploy docs' -L 3
curl -sI https://docs.layero.ru/build-id.txt
```

`deploy.sh` руками для прода не запускать. Подробности — раздел «Деплой»
в [AGENTS.md](AGENTS.md).
