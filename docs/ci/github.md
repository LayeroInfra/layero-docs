---
sidebar_position: 2
title: GitHub
description: Как запустить GitHub Actions на раннерах Layero — установка приложения, метка runs-on и готовый файл workflow.
---

# Раннеры для GitHub Actions

1. Откройте в панели «CI/CD» → «Подключить» и выберите GitHub. Подключать может
   владелец или администратор команды.
2. На GitHub установите приложение Layero CI и выберите репозитории. Это отдельное
   приложение: [приложение для деплоя](../team/github-app.md) доступа к раннерам не даёт.
3. Замените метку в файле из `.github/workflows/`:

   ```diff
   - runs-on: ubuntu-latest
   + runs-on: layero-basic
   ```

4. Отправьте коммит. Задача появится в разделе «CI/CD».

## Готовый файл

Тесты Node.js с PostgreSQL и сборка Docker-образа. Сохраните как
`.github/workflows/layero-ci.yml` и замените команды своими.

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

# Новый коммит отменяет прежний запуск той же ветки — не платите за устаревшее.
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

permissions:
  contents: read

jobs:
  test:
    runs-on: layero-basic
    timeout-minutes: 20
    services:
      postgres:
        image: postgres:16-alpine
        env:
          POSTGRES_PASSWORD: test
        ports: ["5432:5432"]
        options: >-
          --health-cmd "pg_isready -U postgres"
          --health-interval 3s --health-timeout 3s --health-retries 20
    env:
      DATABASE_URL: postgres://postgres:test@localhost:5432/postgres
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test

  image:
    needs: test
    if: github.event_name == 'push'
    runs-on: layero-basic
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t app:${{ github.sha }} .
```

## Публичный репозиторий организации

В организации GitHub публичные репозитории по умолчанию могут не получать
сторонние раннеры, и задача останется в очереди. Проверьте настройки организации:
Settings → Actions → Runner groups → Default → Allow public repositories.
