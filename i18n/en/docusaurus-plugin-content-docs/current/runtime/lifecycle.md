---
sidebar_position: 3
title: Sleeps when idle
description: "The default mode of an app with a server: it runs while it's being called, without requests it freezes and goes to sleep, and the first request wakes it up. What that means for your code, the Free and Pro resources and which time is paid for."
---

# Sleeps when idle

**In this mode an app with a server runs only while it's being called.** Without requests
it freezes, then stops, and the next request starts it again. The request
isn't lost: it waits on the platform and gets a real answer, not an error.

This is the default mode: every new project starts in it. An app that has to
work without visitors needs the second mode — [Always On](./always-on.md).
Both modes and all configurations are on [Modes and resources](./modes.md).

## States

| State | When it starts | What a visitor sees |
|---|---|---|
| Running | requests are coming in | the app's normal speed |
| Frozen | after about 20 seconds without requests | the app unfreezes in a fraction of a second |
| Stopped | after 15 minutes without requests, or earlier when the server is short of resources | the next request starts the app again, with empty memory and a clean disk. Usually about a second; the time depends on the app |

The app can also be restarted under load — when the platform is updated or server
resources are rebalanced. **Process memory and the app's disk live no longer than one
run**: keep everything that has to survive a restart in the database.

While at least one connection is open, such as a WebSocket, the app doesn't freeze.

## What this means for your code

- **Background tasks stop together with the app.** While the app is frozen or stopped, timers, schedulers (`node-cron`, APScheduler) and long-polling bots stop until the next request. A bot or worker that needs a constantly running
  process needs the [Always On](./always-on.md) mode.
- **Up to 60 seconds for a response.** If the app hasn't answered by then, the platform drops the connection. Split long work into parts and keep the progress in the database.
- **Requests up to 50 MB.** The platform rejects a request with a body over 50 MB with `413 Request Entity Too Large`; the app never gets it. The upload also has to fit into the 60 seconds for a response: a large file over a slow connection may not make it. Let the browser upload large files straight to [Data API storage](../data-api/storage.md).
- **Startup check (health check).** The app has to open the port from the `PORT` variable within 30 seconds and then answer `GET /` within 10 seconds with any status below 500 — `404` is fine too. On a 5xx or no answer, the start counts as failed: the platform stops the container, the next request starts the app again, and the app log (`npx layero@latest logs --runtime`) gets a line with the reason. A custom check path can't be set. If an API has no home page and `/` answers 500, return any status below 500 on `/`.
- **Disk and memory last for one run.** Everything the app keeps in memory and writes to disk is gone when it stops: after 15 minutes without requests, sometimes earlier. Sessions, carts, counters, uploaded files and writable SQLite won't survive even a lunch break. Keep state in the database — see [Files and state](./stateless.md).

## Next.js with server rendering

A Next.js site with server rendering doesn't keep its own process: its pages
are rendered on the platform's shared servers. That's why only page rendering
time is paid for — see [Usage and limits](../billing/usage.md#apps).

## Resources

| Configuration | CPU and memory | Available to |
|---|---|---|
| Free | 0.25 CPU · 256 MB | any plan; a new project always starts here |
| Pro | 0.5 CPU · 1 GB | included in the Pro plan, no extra charge |

Pro is chosen explicitly — in the dashboard, with
`npx layero@latest resources set pro` or by an AI agent; it applies from the
next deploy. Heavy stacks — Java, .NET, large Python models — usually don't
start in 256 MB. How to switch and how to limit resources in `layero.json` —
on [Modes and resources](./modes.md#how-to-see-and-switch).

## When this mode isn't enough

If background work has to run without visitors — a long-polling bot, a queue
worker, a scheduler, monitoring — or the first answer always has to be fast,
turn on [Always On](./always-on.md): Basic 590 ₽, Plus 1 290 ₽ a month with
Pro, by the hour from the organization's balance.

## What it costs

App time is counted in GB·h: the time the app is running times the memory
of its configuration. Frozen time counts, time after it stops doesn't. Hours in the Always On mode don't count toward GB·h — the mode is paid for separately. Limits and prices are on
[Usage and limits](../billing/usage.md#apps).
