---
sidebar_position: 2
title: Modes and resources
description: "All configurations of an app with a server in one table: Free and Pro in the \"sleeps when idle\" mode, Basic, Plus and Max in the Always On mode. What each costs, how it's paid for, how to choose and how to switch in the dashboard, the CLI and by an AI agent."
---

# Modes and resources

**An app with a server has two modes — "sleeps when idle" and Always On — and each has its own CPU and memory configurations.** They are all in one table here: what each costs and how to switch.

## All configurations

| Mode | Configuration | CPU and memory | Price per month | How it's paid |
|---|---|---|---|---|
| Sleeps when idle | Free | 0.25 CPU · 256 MB | free, on any plan | running time counts toward the plan's Apps limit |
| Sleeps when idle | Pro | 0.5 CPU · 1 GB | included in the Pro plan | the same |
| Always On | Basic | 0.25 CPU · 512 MB | 590 ₽ with Pro, 690 ₽ without Pro | by the hour from the organization's balance, doesn't use the Apps limit |
| Always On | Plus | 0.5 CPU · 1 GB | 1 290 ₽ with Pro, 1 490 ₽ without Pro | the same |
| Always On | Max | 1 CPU · 2 GB | coming soon | — |

- **A new project** always starts in "sleeps when idle" on Free, even in an
  organization with Pro.
- **If you subscribed to Pro before 8 December 2026**, the Pro configuration
  gives 1 CPU.
- **CPU is a share of a core**: when the server has spare capacity the app may
  run faster, but only the share from the table is guaranteed.
- **Next.js with server rendering** isn't part of this table: its pages are
  rendered on shared platform servers, and you pay only for rendering time —
  see [Usage and limits](../billing/usage.md#apps).

How each mode works is on [Sleeps when idle](./lifecycle.md) and
[Always On](./always-on.md).

## How to choose

- **A site, API, admin panel, demo** — anything that answers requests —
  "sleeps when idle". Light Node.js and Python apps do fine on Free.
- **A heavy stack** — Java, .NET, large Python models — usually doesn't start
  in 256 MB: take Pro.
- **A long-polling bot, queue worker, scheduler, monitoring** — anything that
  has to work without visitors — Always On. Basic suits a process that fits
  in 512 MB of memory, heavier ones need Plus.
- **The first answer must always be fast** — Always On: the app doesn't need
  to wake up.

## How to see and switch

| What to do | Dashboard | CLI | AI agent (MCP) |
|---|---|---|---|
| See the mode and configuration | project → "Settings" → "Build and deploy" → "App resources" | `npx layero@latest resources` | `project_resources` |
| Free ↔ Pro | the same place, the "Sleeps when idle" tab | `npx layero@latest resources set pro` | `project_settings` with `instance_tier: "pro"` |
| Pro right away for a new project | — | `npx layero@latest deploy --resources pro` | `project_settings` with `instance_tier: "pro"`, then a deploy |
| Turn on Always On | the "Always On" tab | `npx layero@latest always-on on basic --confirm-price 590` | only with the CLI command, after the person agreed to the price |
| Change the tier | the same place | `npx layero@latest always-on set plus --confirm-price 1290` | the same |
| Turn off Always On | the same place | `npx layero@latest always-on off` | the same |

- **Free and Pro** apply from the next deploy: a running app doesn't change.
  There's no extra charge and no price to confirm.
- **Always On** is paid, so the price is confirmed explicitly: without
  `--confirm-price` the command only shows it. Turning it on and changing the
  tier restart the app with the new resources right away.
- **While Always On is on**, the app runs on its tier. The Free or Pro
  configuration applies again once the mode is turned off.

## Limit the resources

The `memory_mb`, `cpu_quota` and `idle_timeout_s` keys in
[`layero.json`](../build/layero-json.md) can only lower the chosen
configuration's resources and the time before sleep. They can't raise them
above the configuration — pick a bigger configuration for that.

## If memory runs short

Crashes for lack of memory show in the app log:
`npx layero@latest logs --runtime`.

- **Sleeps when idle** — switch from Free to Pro.
- **Always On** — the process may use the tier's memory plus up to 256 MB of
  swap; beyond that it restarts. With 3 crashes an hour or more you get an
  email. A bigger tier helps.
