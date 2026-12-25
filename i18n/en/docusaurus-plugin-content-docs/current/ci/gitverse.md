---
sidebar_position: 3
title: GitVerse
description: How to run GitVerse CI/CD on Layero runners — turn on CI/CD, connect the repository in the dashboard, add a workflow file.
---

# Runners for GitVerse

1. On GitVerse, turn on CI/CD: repository → «Настройки» → «Репозиторий» → «CI/CD».
   GitVerse creates no jobs without it.
2. Connect GitVerse to your Layero team [with a token](../deploys/gitverse.md) if you
   haven't yet.
3. In the dashboard open “CI/CD” → “Connect”, choose GitVerse and the repository.
   Only a team owner or admin can connect.
4. Add a workflow file with the `layero-basic` label and push a commit.

## Ready workflow file

Node.js tests, then a Docker image build. Save it as
`.gitverse/workflows/layero-ci.yaml` and replace the commands with yours.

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

## Python and Go

Replace the steps of the `test` job. Python is preinstalled, Go runs from an image.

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

## Differences from GitHub

- Repositories are connected one at a time.
- Layero polls GitVerse for new jobs, so a job starts a few seconds later.
- To see why a job was stopped, open the Layero dashboard: the reason is not shown on
  the GitVerse commit.
- Jobs from fork pull requests don't run: code from a fork could get access to the
  runner. Move the branch to your own repository.
