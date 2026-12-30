---
sidebar_position: 1
slug: /
title: What is Layero
description: Layero is a cloud platform for websites, APIs, bots and full-stack applications. Deploy from Git, a local folder or an AI agent. Connect PostgreSQL and Data API.
---

# Layero

**Layero is a cloud platform for building, deploying and hosting applications.**
Deploy a website, run an API or keep a bot online around the clock.
Connect a repository, upload a folder or use an AI agent. Layero builds your
project and gives it an HTTPS address.

- [Choose a runtime](./runtime/modes.md) for your API or background worker.
- [Create a PostgreSQL database](./database/index.md) and [connect via HTTP](./data-api/index.md).
- [Deploy from GitHub Actions](./deploys/github-actions.md) after your tests pass.

Cloud functions (TypeScript and Python) and Layero CI runners are currently available to pilot teams only.

## How to deploy a project

- **From a repository.** Connect a repository on GitHub, GitVerse, GitLab,
  GitFlic or SourceCraft. A push to the main branch updates the site; a push
  to any other branch gives a preview at its own address.
  See [Connecting a repository](./deploys/git-providers.md).
- **From a folder.** `npx layero@latest deploy` in the project folder uploads
  the code, and we build it on our side. No git needed. Without a terminal,
  drag the folder into the dashboard: **«Новый проект» → «Загрузить из папки»**
  (New project → Upload a folder). See [Your first site](./getting-started/quickstart.md).
- **Through an AI agent.** Claude Code, Cursor, Codex and other agents
  publish and run the site themselves. See [AI agents](./agents/index.md).

## What else the platform does

- **Apps with a server** — Next.js with server rendering, Node.js and Python
  servers, Streamlit, Gradio and your own Dockerfile in any language. The app
  sleeps when nobody uses it, or runs without pauses in the Always On mode —
  for bots, workers and schedulers. See [Apps with a server](./runtime/overview.md).
- **Custom domains** with automatic HTTPS — on the Pro plan.
  See [Custom domain](./addresses/custom-domains.md).
- **Postgres databases** and the **Data API** — HTTP access to the database
  straight from the frontend. See [Databases](./database/index.md) and
  [Data API](./data-api/index.md).
- **Speed and traffic** — page speed measurement and web analytics.
  See [Page Speed](./performance/index.md) and [Analytics](./performance/analytics.md).

## The platform in brief

| What | How |
|---|---|
| Where it runs | build and delivery servers in Russia |
| Project address | `<project>.layero.app` with HTTPS; a custom domain after a DNS check |
| What it builds with | Node.js 20, 22 or 24 (22 by default), Python 3.10–3.13 (3.12 by default) — see [Node.js and Python versions](./build/runtime-versions.md) |
| Plans | Free and Pro, paid in rubles from the organization's balance — see [Plans](./billing/plans.md) |

## Where to start

- [Your first site](./getting-started/quickstart.md) — publish a site from
  a folder with one command.
- [How it all fits together](./getting-started/concepts.md) — organization,
  project, environment, build, main address.
- [AI agents](./agents/index.md) — the skill, MCP and CLI for Claude Code,
  Cursor, Codex.
- [Support](./support.md) — the chat in the dashboard and support@layero.ru.

Website — [layero.ru](https://layero.ru), dashboard —
[app.layero.ru](https://app.layero.ru), news —
[t.me/layero_ru](https://t.me/layero_ru).
