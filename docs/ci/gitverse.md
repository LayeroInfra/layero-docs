---
sidebar_position: 3
title: GitVerse
description: Как запустить CI/CD GitVerse на раннерах Layero — включить CI/CD в репозитории, подключить его в панели и добавить файл workflow.
---

# Раннеры для GitVerse

1. На GitVerse включите CI/CD: репозиторий → «Настройки» → «Репозиторий» → «CI/CD».
   Без этого GitVerse не создаёт задачи.
2. Подключите GitVerse к команде Layero [по токену](../deploys/gitverse.md), если ещё
   не подключали.
3. В панели откройте «CI/CD» → «Подключить», выберите GitVerse и репозиторий.
   Подключать может владелец или администратор команды.
4. Добавьте файл workflow с меткой `layero-basic` и отправьте коммит.

## Готовый файл

Тесты Node.js и сборка Docker-образа. Сохраните как
`.gitverse/workflows/layero-ci.yaml` и замените команды своими.

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: layero-basic
    steps:
      - uses: actions/checkout@v4
      - uses: actions/cache@v3
        with:
          path: ~/.npm
          key: npm-${{ hashFiles('**/package-lock.json') }}
      # Node — из образа: на раннере Node.js не предустановлен.
      - run: docker run --rm -v "$PWD:/app" -v "$HOME/.npm:/root/.npm" -w /app node:22 sh -c "npm ci && npm test"

  image:
    needs: test
    runs-on: layero-basic
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t app:${{ github.sha }} .
```

## Python и Go

Замените шаги задачи `test`. Python есть на раннере, Go запускается из образа.

```yaml
      - uses: actions/checkout@v4
      - uses: actions/cache@v3
        with:
          path: ~/.cache/pip
          key: pip-${{ hashFiles('**/requirements.txt') }}
      - run: python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python -m pytest
```

```yaml
      - uses: actions/checkout@v4
      - uses: actions/cache@v3
        with:
          path: ~/go
          key: go-${{ hashFiles('**/go.sum') }}
      - run: docker run --rm -v "$PWD:/app" -v "$HOME/go:/go" -w /app golang:1.23 go test ./...
```

## Отличия от GitHub

- Репозитории подключаются по одному.
- Layero узнаёт о задаче опросом, поэтому она начинается на несколько секунд позже.
- Причину остановки смотрите в панели Layero: на коммите GitVerse её не будет.
- Задачи pull request из форков не запускаются: код из форка мог бы получить доступ
  к раннеру. Перенесите ветку в свой репозиторий.
