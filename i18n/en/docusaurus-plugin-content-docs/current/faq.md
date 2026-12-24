---
slug: /faq
sidebar_position: 89
title: FAQ
description: Answers to the questions support hears most often — plans and payment, failed builds, server apps, custom domains, project settings, databases and blocks.
---

# FAQ

**These are the questions people ask support most often, with short answers and links to the detailed pages.** Didn't find yours? Write to [support](./support.md).

## Plans and payment

### What does the free Free plan include?

Up to 5 projects, 100 builds a month, a `<project>.layero.app` address with HTTPS, and server apps with 0.25 CPU and 256 MB. Free has no custom domains, no search engine indexing and no shared database, and sites show the "Made with Layero" label. The comparison with Pro is on [Free and Pro plans](./billing/plans.md); traffic, request and app limits are on [Usage and limits](./billing/usage.md).

### Is there a database on Free?

There is no free database on Free. On Free you can order a shared Nano database for 790 ₽ a month or a dedicated one from 1,500 ₽ a month. Pro includes one shared 0.5 GB Nano database at no extra cost. Prices are on [Database pricing](./database/pricing.md).

### How much does file storage cost?

Free includes 1 GB, Pro includes 10 GB. Beyond the limit on Pro — 10 ₽ per gigabyte, 100 GB at most in total. Space is counted on average over the month: 5 GB kept for half a month is 2.5 GB. More in [Usage and limits](./billing/usage.md#file-storage).

### How do I pay for Pro?

Pro is paid from the organization's balance. Open the organization's «Оплата и тариф» (Billing and plan) page, press «Пополнить» (Top up), then «Перейти на Pro» (Upgrade to Pro). Pro starts working right after payment. You can pay by card, СБП, T-Pay, SberPay, ЮMoney and Alfa Pay. Details — [Free and Pro plans](./billing/plans.md#how-to-pay).

### I topped up the balance, but Pro didn't turn on

A top-up alone doesn't start a subscription. If the organization doesn't have Pro yet or it has already ended, press «Перейти на Pro» (Upgrade to Pro) on the «Оплата и тариф» (Billing and plan) page after topping up — the payment goes from the balance. If Pro is active, the renewal is charged from the balance on its own on the last day of the period — see [Balance and renewal](./billing/lifecycle.md).

### Is there a trial?

You can try Pro for free for 7 days, once. The trial needs a card: we check it with a 1 ₽ charge and refund it right away. If paying for Pro fails after the trial, the organization moves to Free — see [When the trial ends](./billing/lifecycle.md#when-the-trial-ends).

### How do I cancel the subscription?

«Оплата и тариф» (Billing and plan) → «Отменить подписку» (Cancel subscription). Pro runs until the end of the paid period, then the organization moves to Free. To stop Pro at once, press «Прекратить сейчас» (Stop now) after cancelling: the cost of the unused days goes back to the organization's balance. For refund questions, write to [support](./support.md).

### What happens to my sites if Pro ends?

Nothing is deleted. Everything that isn't part of Free is paused: projects beyond five, custom domains, indexing. Sites show the label again. The shared database keeps working but becomes paid. Once Pro is paid again, everything comes back on its own — see [What happens after moving to Free](./billing/lifecycle.md#what-happens-after-moving-to-free).

## A build failed

### Where do I start?

Look at the stage where the build stopped and at the error line. The "symptom → fix" table is on the [layero.json](./build/layero-json.md#symptom--fix) page. If the error says the cause is on the platform side, press «Повторить» (Retry) once. If it happens again, write to support and don't change your code or settings.

### "Сборка НЕ запускалась: проект собирается как статический сайт… нет index.html"

Layero serves a static site as is, and the root of the uploaded folder must contain `index.html`. Common causes:

- only one changed file was uploaded instead of the whole site. Every upload must contain the full site;
- the folder has a shortcut (`index.html.url`) or a file with a double extension instead of `index.html`;
- `index.html` is in a subfolder — set it in the project's «Папка приложения» (App folder) setting.

If the site needs a build (Vite, React and so on) but the project was detected as static, set the framework to `generic` — see [Frameworks](./build/frameworks.md).

### "no package.json at the build root" or "nothing to build in the branch"

The root of the repository or the selected branch has no `package.json`, `requirements.txt` or `layero.json`. Check three things:

- **the app is in a subfolder** — set it in the project's «Папка приложения» (App folder) setting or in the CLI: `npx layero@latest deploy --root apps/web`;
- **the code is in another branch** — publish the branch that has the app;
- **the repository holds an archive** (`.zip`, `.tar.gz`) — Layero doesn't unpack archives. Unpack it and commit the files.

### "Сборка отработала, но папки 'dist' нет"

The build succeeded, but the result is in a different folder. The error lists what is on disk after the build: take the folder with `index.html` from there and set it in the project's «Каталог с результатом» (Output directory) setting or in the `outputDirectory` key of [`layero.json`](./build/layero-json.md).

### "Приложение не запустилось" (the app didn't start)

The app was built but didn't start answering on its port. Check that:

- the start command runs a production server, not dev mode (`astro dev`, `vite`, `next dev` won't do);
- the app listens on `0.0.0.0` and the port from `$PORT`, not on `127.0.0.1`;
- file names in the command match in case: `server.js` and `Server.js` are different files on the server;
- the app answers `GET /` without a 5xx error.

The app's output is in the build log at the «Запуск приложения» (Starting the app) stage or via `npx layero@latest logs --runtime`. Details — [When you need a server app](./runtime/overview.md).

### "Квота работы приложений исчерпана" (app quota used up)

The organization has used up its server app limit for the billing period: 50 GB·h on Free, 400 GB·h on Pro. At the limit a running app keeps running, while new and sleeping apps don't start until the next period. On Pro you can turn on extra usage — then work over the limit is paid from the balance. Usage by project is in the «Потребление» (Usage) section. Details — [What happens when a limit runs out](./billing/usage.md#what-happens-when-a-limit-runs-out).

### My framework needs a newer Node.js

Layero only looks at the first number of the version: `"22"` and `"22.14.0"` give the same Node.js 22 build, and the platform picks the exact version inside it. If the framework needs a newer version than Node.js 22 has, move to the next major — for example, `{ "nodeVersion": "24" }` in `layero.json`. How the version is set — [Node.js and Python versions](./build/runtime-versions.md).

### An app in Go, Java, PHP or .NET

Without your own `Dockerfile`, Layero runs Node.js and Python apps. An app in another language builds from your `Dockerfile` — see [Building from your own Dockerfile](./runtime/dockerfile.md).

### The build ran out of time

Builds have a time limit, stated in the error text. If the build downloads a large catalogue or generates thousands of pages every time, move that work out of the build: keep the data in a [database](./database/index.md) and let the site read it on request.

## Server apps

### Why does my app fall asleep?

By default a server app runs only while it gets requests: without them it freezes, and after 15 minutes it goes to sleep. The next request wakes it up and isn't lost. This is the "Sleeps when idle" mode — see [the mode's page](./runtime/lifecycle.md).

### I need a bot, worker or scheduler that runs all the time

In the default mode, background tasks stop together with the app. For a long-polling bot, a queue worker or a scheduler, turn on [Always on](./runtime/always-on.md): the app doesn't sleep, and it's paid by the hour from the balance. All configurations and prices are on [Modes and resources](./runtime/modes.md).

### Files and SQLite disappear after a new build

The app is ephemeral: whatever it keeps in memory and writes to disk is lost when it stops — after 15 minutes without requests, sometimes earlier — and after a new build. Keep data in a [database](./database/index.md) and uploaded files in [file storage](./data-api/storage.md). Details — [Files and state](./runtime/stateless.md).

### How many resources does an app get?

On Free an app gets 0.25 CPU and 256 MB of memory, on Pro — 0.5 CPU and 1 GB. More is available in the Always on mode. The table of all configurations is on [Modes and resources](./runtime/modes.md).

### Is there a persistent disk (volume)?

No. An app's disk is temporary: everything the app writes is lost when the app stops — after 15 minutes without requests, sometimes earlier — and after a new build. A persistent volume can't be attached. Keep data in the [database](./database/index.md) and files in [Data API storage](./data-api/storage.md). More in [Files and state](./runtime/stateless.md).

### What is the app response timeout?

60 seconds. If the app hasn't answered by then, the platform closes the connection. Split long work into parts and keep progress in the database — see [Sleeps when idle](./runtime/lifecycle.md#what-this-means-for-your-code).

### Is there a terminal in the dashboard?

There is no terminal for running commands inside the app. The start command goes into the `start` script in `package.json` or the `startCommand` key of [`layero.json`](./build/layero-json.md). App logs — `npx layero@latest logs --runtime`.

## Custom domain

### How do I connect my own domain?

Custom domains are available on Pro. Project → «Домены» (Domains) → enter the domain → add the two DNS records shown on the domain card at your registrar. Step by step — [Custom domain](./addresses/custom-domains.md).

### Which NS servers should I set?

Layero doesn't provide its own NS servers: the domain stays with your DNS provider. Add the records from the domain card there — `A` for a root domain or `CNAME` for a subdomain, plus `TXT` for verification.

### Layero complains about an AAAA record, but I don't have one

Most likely your hosting or registrar added it, and it isn't shown in your list of records. Check what DNS returns:

```bash
dig +short my-site.ru AAAA
```

If the command returns an address, find and delete that record in your DNS panel — its name field is `@` or empty. About records left by the previous host — [Moving from another host](./addresses/custom-domains.md#moving-from-another-host).

### I added the records, but the domain doesn't connect

Connecting usually takes from a couple of minutes to an hour, and nearly all of it is waiting for the records to appear in your registrar's DNS — see [How long it takes](./addresses/custom-domains.md#how-long-it-takes). Layero rechecks DNS about every 15 minutes; the «Проверить» (Check) button on the domain card runs a check right away. If it takes longer, check the previous host's records, `CAA` and `ALIAS` — see [Moving from another host](./addresses/custom-domains.md#moving-from-another-host).

### My registrar adds a dot at the end of the CNAME

That's fine: `cname.layero.ru.` with a dot and `cname.layero.ru` are the same record.

### My domain behind Cloudflare doesn't open

Set Proxy status to "DNS only" (grey cloud) for Layero's records in Cloudflare. With the orange cloud, Cloudflare substitutes the certificate, and Layero can't issue its own.

### How do I detach a domain and move the site to another host?

First point the domain's DNS records to the new host. Then in Layero open the project → «Домены» (Domains) and delete the domain with the cross in the top right corner of its card. If `www` is connected too, delete it as well. Layero removes the certificate and its configuration — see [Detaching](./addresses/custom-domains.md#detaching).

### Can I upload my own certificate?

Layero issues a Let's Encrypt certificate itself. Uploading a ready certificate in the dashboard isn't possible yet — if you need one, write to [support](./support.md).

## Project

### How do I publish a specific build?

Open the project's deploy list and click «Сделать основной» (Make main) on the
build — it starts serving the main address and domains. From the CLI —
`npx layero@latest rollback --deploy <id>`. More in [Environments and previews](./deploys/environments.md#picking-a-build-by-hand).

### Where is the link to my site?

The address appears on the project page after the first successful build — like `<project>.layero.app`. If there is no link, open the latest build: most likely it failed, and it says why.

### How do I update the site or add a file?

It depends on how the project was published:

- **from a repository** — push changes to the branch, and Layero builds the new version itself;
- **via the CLI** — run `npx layero@latest deploy` again in the same folder;
- **by uploading a folder** — press «Обновить файлы» (Update files) in the project and upload the whole folder, not just the changed file.

### Why does my site have an address with `-cli`?

It's the address of the `cli` environment, where folder uploads and CLI deploys go. For a project without a repository it's the only environment, and both links show the same build. If a repository is connected, a CLI upload reaches the main address only with the `--prod` flag. Details — [Environments and previews](./deploys/environments.md).

### How do I pause the site or protect it with a password?

- **Pause** — in the project list press ⋯ on the project card → «Приостановить проект» (Pause project). The site stops opening; files and settings are kept. To bring it back — «Возобновить проект» (Resume project) in the same menu.
- **Password** — project → «Настройки» (Settings) → «Ограничение доступа» (Access restriction): the site opens only with a login and password.

### How do I rename a project or change its address?

In the dashboard: project → «Настройки» (Settings).

- **«Название проекта» (Project name)** — the name in the project list and the header. The site address doesn't change.
- **«Адрес проекта» (Project address)** — the `<address>.layero.app` subdomain. The addresses of all branches change with it, and the old name is released: another project can take it. Put the new address wherever the old one is written by hand: OAuth callbacks, webhooks, integrations.

The CLI and MCP can't rename yet.

### How do I delete a project?

Project → «Настройки» (Settings) → «Удалить проект» (Delete project). Deletion is permanent: all the project's branches and builds are removed. From the CLI — `npx layero@latest projects delete <slug>`.

### How do I remove the "Made with Layero" label?

On Pro: project → «Настройки» (Settings) → «Layero Label» → «Отключить лейбл» (Turn off the label), then save. The label disappears after the next build — press «Собрать снова» (Build again). The subscription alone doesn't remove the label (watermark): the setting is per project. What the label is — [How it all works](./getting-started/concepts.md#the-made-with-layero-label).

### Why isn't my site indexed by search engines?

A new project is closed to search engines with the `X-Robots-Tag: noindex, nofollow` header. Indexing is turned on in Pro: project → «Настройки» (Settings) → «Индексация сайта» (Site indexing). The subscription alone doesn't turn it on — see [Search engine indexing](./billing/plans.md#search-engine-indexing).

### I changed an environment variable, but the site behaves the old way

Variables take effect from the next build: the published version doesn't see new values. After a change, press «Пересобрать» (Rebuild) on the latest build. Details — [Environment variables](./build/env-vars.md).

### How do I download the project's sources?

With `npx layero@latest source` — it downloads the sources uploaded for the build as a ZIP file. Sources are kept for a limited time — see [Build retention](./deploys/retention.md). All commands — [All commands](./cli/commands.md).

### How do I change the site icon?

There is no dashboard setting: the icon is part of the site's files. Put the image (for example, a 180×180 `apple-touch-icon.png`) into the site folder, add `<link rel="icon" href="/apple-touch-icon.png">` and `<link rel="apple-touch-icon" href="/apple-touch-icon.png">` to `<head>`, and publish the site again.

## Databases and files

### How do I enable a PostgreSQL extension?

Extensions are enabled on a ready database in the «Расширения» (Extensions) section — see [Working in the dashboard](./database/panel.md).

### What is the maximum request size for an app?

50 MB of request body. Anything larger gets `413 Request Entity Too Large` from the platform and never reaches the app. More in [«Sleeps when idle»](./runtime/lifecycle.md#what-this-means-for-your-code).

### Is there Redis?

No. Valkey, which is compatible with Redis, is marked «Скоро» (Coming soon) in
the list of database types. Keep the cache and the queue in the PostgreSQL
database or connect an external Redis — see
[«Files and state»](./runtime/stateless.md#redis).

### What is the maximum file size in storage?

In Data API file storage a single file can be up to 50 MB on any plan. Details — [Files](./data-api/storage.md).

## Blocks

### My project is blocked. Why?

Most often — for a proxy, VPN or tunnel. Running proxy, VPN and tunnel servers on Layero isn't allowed, including for personal use and including VLESS over WebSocket. The basis is section 4.2 of the [Terms of Service](https://layero.ru/terms) and the [VPN, proxy and mining rules](https://layero.ru/proxy-rules). Such a block isn't lifted.

If your project isn't a proxy (for example, a game or a chat over WebSocket), write to [support](./support.md): what the app does and who connects to it. We'll check it manually.

### How do I delete a blocked project?

A blocked project can't be deleted from the dashboard — write to [support](./support.md), and we'll delete it.

## Other

### Can I make a site from a text description right in Layero?

Layero has no site generator from a description. You can write the code with an AI agent — Claude Code, Cursor, Codex — and publish with it too: see [How an AI agent works with Layero](./agents/index.md).

### Can I rent a VPS?

Layero doesn't rent out virtual servers. Layero runs Node.js and Python apps itself, and apps in other languages from your `Dockerfile`: see [When you need a server app](./runtime/overview.md).

### How do I delete my account?

Dashboard → «Настройки профиля» (Profile settings) → «Удаление аккаунта» (Account deletion) → «Удалить аккаунт» (Delete account). Projects and databases are deleted immediately and permanently — see [Delete your account](./billing/lifecycle.md#delete-your-account).
