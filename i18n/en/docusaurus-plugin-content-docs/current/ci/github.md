---
sidebar_position: 2
title: GitHub
description: How to run GitHub Actions on Layero runners — install the app, set the runs-on label, use a ready workflow file.
---

# Runners for GitHub Actions

1. In the dashboard open “CI/CD” → “Connect” and choose GitHub. Only a team owner or
   admin can connect.
2. On GitHub, install the Layero CI app and choose repositories. It is a separate app:
   the [deploy app](../team/github-app.md) does not give access to runners.
3. Change the label in your `.github/workflows/` file:

   ```diff
   - runs-on: ubuntu-latest
   + runs-on: layero-basic
   ```

4. Push a commit. The job appears in the “CI/CD” section.

## Ready workflow file

Node.js tests with PostgreSQL, then a Docker image build. Save it as
`.github/workflows/layero-ci.yml` and replace the commands with yours.

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

# A new commit cancels the previous run of the branch, so you don't pay for stale runs.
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

## Public repositories in an organization

In a GitHub organization, public repositories may be blocked from self-hosted runners
by default, so the job stays queued. Check the organization settings:
Settings → Actions → Runner groups → Default → Allow public repositories.
