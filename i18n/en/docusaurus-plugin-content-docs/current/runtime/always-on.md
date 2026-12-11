---
sidebar_position: 4
title: Always On
description: "Always On keeps a server app running without sleep: for bots, schedulers, workers and monitoring. Basic, Plus and Max configurations, hourly billing from the balance, how to turn it on in the dashboard and the CLI, what happens on a crash and a new deploy, limitations."
---

# Always On

**The Always On mode keeps a server app running without pauses: it doesn't freeze or go to sleep, even when nobody sends it requests.** You pay for the chosen configuration by the hour from the organization's balance.

Without the mode, an app runs only while it receives requests — see
[Sleeps when idle](./lifecycle.md). That's fine for a website, but not for a
process that has to work on its own.

## When you need it

| App | Without the mode | With the mode |
|---|---|---|
| Long-polling bot | goes silent 20 seconds after the last HTTP request | always answers |
| Scheduler, `cron` inside the app | jobs wait until someone opens the app | jobs run on schedule |
| Queue worker | jobs wait for the first request | jobs are processed right away |
| Monitoring, scheduled data collection | checks stop together with the app | checks run around the clock |
| API that needs a fast first response | the first request after sleep waits for startup | the app is already running |

You don't need it for:

- **static sites** — the platform serves them, there's nothing to sleep;
- **Next.js with server rendering** — its pages are rendered on shared
  platform servers that don't sleep;
- **a rarely visited site**, if a couple of seconds for the first response
  after idle doesn't matter: sleep is free.

An app that needs the mode, with every step, is
[Uptime monitor on your own Dockerfile](./example-uptime.mdx).

## Configurations and prices

| Configuration | CPU and memory | With Pro, per month | Without Pro, per month |
|---|---|---|---|
| Basic | 0.25 CPU · 512 MB | 590 ₽ | 690 ₽ |
| Plus | 0.5 CPU · 1 GB | 1 290 ₽ | 1 490 ₽ |
| Max | 1 CPU · 2 GB | coming soon | coming soon |

Max will arrive after the pilot; it can't be ordered yet. All configurations of both modes side by side are on [Modes and resources](./modes.md).

The mode is available on any plan, a Pro subscription is not required. The
"with Pro" price applies to an organization on the Pro plan, including its
free and grace periods.

## How it's billed

- **By the hour from the organization's balance.** An hour costs the monthly
  price divided by 720: Basic with Pro is 0.82 ₽ an hour, about 20 ₽ a day.
  A calendar month never costs more than the monthly price.
- **To turn the mode on**, the balance must hold the configuration's monthly
  price, or auto top-up must be on. The money isn't taken at once: it stays
  on the balance and is charged by the hour.
- **The price follows the plan.** When the organization's plan changes, the
  new plan's price applies from that hour. Hours already charged aren't
  recalculated.
- **Hours in the mode don't use the Apps limit** (GB·h): the mode's price
  already covers running the app. See [Usage and limits](../billing/usage.md#apps).
- **The organization's owner pays**; team members turn the mode on at the
  expense of its balance.

The price of modes turned on before 8 December 2026 doesn't change.

## How to turn it on

The mode is available to a server app with a published deploy. A new project
can be created with the mode right away: the app is kept running as soon as
the first deploy appears.

### In the dashboard

Project → "Settings" → "Build and deploy" → "App resources" → the "Always On"
tab. Choose a configuration and confirm the price.

### In the CLI

```bash
# which configurations are available and what they cost for this organization
npx layero@latest always-on --project my-app

# turn it on: the price is confirmed explicitly, without --confirm-price nothing is ordered
npx layero@latest always-on on basic --project my-app --confirm-price 590

# change the configuration
npx layero@latest always-on set plus --project my-app --confirm-price 1290

# turn it off
npx layero@latest always-on off --project my-app
```

From the project folder `--project` can be omitted. If the price changed since
you saw it, the server refuses and shows the new one.

### For AI agents

The MCP tool `project_resources` shows whether the app sleeps or is always
on, the configurations with the organization's price and the free capacity.
It only reads: an agent turns the mode on or changes the configuration with
the CLI command above with `--confirm-price`, after a person has agreed to
the price. See [MCP tools](../agents/mcp-tools.md).

## What happens once it's on

- **The app doesn't sleep.** Timers, schedulers and background jobs run
  without pauses, the first request is answered right away.
- **Turning it on and changing the configuration** restart the app with the
  new configuration's resources.
- **The mode keeps the project's main address.** Branch previews work as
  usual and sleep when idle.
- **A new deploy.** The mode moves to the new version by itself: it is
  started before the old one stops, the app doesn't sleep and isn't left
  without an answer. For a few dozen seconds the old and new versions run at
  the same time, so a background job can run twice. A queue worker should
  take jobs with a lock in the database (`FOR UPDATE SKIP LOCKED`), a
  scheduler should mark finished work in the database.
- **The app crashed.** The platform starts it again without waiting for a
  visitor: after 5 seconds, with pauses of up to 30 seconds on repeated
  crashes.
- **The server rebooted.** The app comes back by itself, without requests
  and without you.
- **Not enough memory.** The process may use the configuration's memory plus
  up to 256 MB of swap — 768 MB for Basic. Beyond that the process is stopped
  and started again. If the app crashes 3 times an hour or more, you get an
  email (at most once a day), and the project settings show how many crashes
  there were. A larger configuration helps.

## Limitations

- **The app needs an HTTP port.** At start the platform checks that the app
  answers on the port from the `$PORT` variable. The check is a `GET /` that expects an answer without 5xx: give a bot or a worker without a web interface a handler for the root address with a short `ok`. A mode
  for processes without a port is planned.
- **The disk is still temporary.** A restart after a crash and a new deploy
  start from a clean disk. Keep data in a database — see
  [Files and state](./stateless.md).
- **Capacity is limited.** A shared amount of memory on the servers is set
  aside for the mode. When it's taken, configurations can't be ordered and
  the server answers `always_on_pool_full`. The app keeps working as before
  and sleeps when idle.
- **One configuration per project.** CPU is given as a share of a core: when
  the server has spare capacity the app may run faster, but only the share
  from the table is guaranteed.

## If the balance runs short

- A day before the money runs out, you get an email.
- After a day of debt the mode turns off: the app keeps working and sleeping
  as usual, the project, address and data are unaffected.
- You can turn the mode on again with a new order once the balance is topped
  up.

## How to turn it off

In the dashboard — the same "Always On" tab, in the CLI —
`npx layero@latest always-on off`. Hourly charges stop that minute; the last
partial hours are charged at once. Deleting the project turns the mode off the
same way.

## Terms

Ordering, payment and turning off are governed by the [Terms of Service:
Always On](https://layero.ru/always-on-terms) (Appendix No. 4 to the offer).
