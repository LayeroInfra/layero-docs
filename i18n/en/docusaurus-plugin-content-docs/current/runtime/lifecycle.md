---
sidebar_position: 2
title: Running and idling
description: How an app with a server freezes, goes to sleep and wakes up on the first request, what that means for your code, what resources the plan gives, how to keep an app always on and which time is paid for.
---

# Running and idling

**An app with a server runs only while it's being called.** Without requests
it freezes, then goes to sleep, and the next request wakes it up. The request
isn't lost: it waits on the platform and gets a real answer, not an error.

## States

| State | When it starts | What a visitor sees |
|---|---|---|
| Running | requests are coming in | the app's normal speed |
| Frozen | after about 20 seconds without requests | the app unfreezes in a fraction of a second |
| Asleep | after 15 minutes without requests, or earlier when the server is short of memory | the app is restored from a snapshot — slower than unfreezing, faster than starting from scratch |
| Removed from the server | after 48 hours without visitors, on any plan | the app starts from scratch: the slowest case, the time depends on the stack |

While at least one connection is open, such as a WebSocket, the app doesn't freeze.

## What this means for your code

- **Background tasks stop together with the app.** While the app is frozen or asleep, timers, schedulers (`node-cron`, APScheduler) and long-polling bots stop until the next request. A bot or worker that needs a constantly running
  process needs the [Always On](#always-on) mode.
- **Up to 60 seconds for a response.** If the app hasn't answered by then, the platform drops the connection. Split long work into parts and keep the progress in the database.
- **The disk is temporary.** Everything the app writes to disk is gone after a restart — see [Files and state](./stateless.md).

## Next.js with server rendering

A Next.js site with server rendering doesn't keep its own process: its pages
are rendered on the platform's shared servers. That's why only page rendering
time is paid for — see [Usage and limits](../billing/usage.md#apps).

## Resources

| Plan | Memory | CPU |
|---|---|---|
| Free | 256 MB | 0.25 CPU |
| Pro | up to 1 GB | up to 0.5 CPU |

If you subscribed to Pro before 8 December 2026, your app still gets up to 1 CPU.

You can lower the resources and the time before sleep with the `memory_mb`,
`cpu_quota` and `idle_timeout_s` keys in [`layero.json`](../build/layero-json.md),
but not raise them above the plan.

If the app crashes for lack of memory, the app log shows it:
`npx layero@latest logs --runtime`. Heavy apps usually do fine with 1 GB on
Pro.

## Always On

**The Always On mode keeps the app running without pauses** — it doesn't
freeze or go to sleep. It's for long-polling bots, queue workers, schedulers
and apps that need a fast first response. The mode is in beta.

Turn it on in the project settings: «Настройки» (Settings) → «Сборка и деплой»
(Build and deploy) → «Ресурсы приложения» (App resources) → the «Всегда
включено» (Always On) tab. It's available for apps with a server that have a
published deploy. Static sites and Next.js with server rendering don't need it:
they don't sleep.

| Configuration | CPU and memory | With Pro, per month | Without Pro, per month |
|---|---|---|---|
| Basic | 0.25 CPU · 512 MB | 590 ₽ | 690 ₽ |
| Plus | 0.5 CPU · 1 GB | 1 290 ₽ | 1 490 ₽ |
| Max | 1 CPU · 2 GB | 2 190 ₽ | 2 390 ₽ |

- **Paid by the hour from the organization's balance**, never more than the
  monthly price per month. To turn the mode on, the balance must hold the
  configuration's monthly price, or auto top-up must be on. The money stays on
  the balance and is charged by the hour.
- **The price follows the plan.** When the organization's plan changes, the
  price changes from that hour; hours already charged aren't recalculated. When
  you change the configuration, the new configuration's price for your plan
  applies. The mode turned on before 8 December 2026 keeps its price.
- **Hours in the mode don't use the Apps limit** (GB·h): paying for the mode
  already covers running the app.
- **If the balance runs short**, you get an email the day before. After a day
  of debt the mode turns off: the app keeps running and sleeping as usual, the
  project and data are unaffected. You can turn the mode on again with a new
  order.
- **If the app runs out of memory**, it restarts by itself; on frequent
  crashes you get an email and a warning in the panel. A larger configuration
  helps.
- **Capacity for the mode is limited.** When it runs out, the order button is
  unavailable.

The terms are in [Appendix No. 4 to the offer](https://layero.ru/always-on-terms).

## What it costs

App time is counted in GB·h: the time the app isn't asleep times the memory
of its configuration. Frozen time counts, sleep time doesn't. Hours in the Always On mode don't count toward GB·h — the mode is paid for separately. Limits and prices are on
[Usage and limits](../billing/usage.md#apps).
