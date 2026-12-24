---
sidebar_position: 1
title: CI Runners
description: Layero runners for GitHub Actions and GitVerse — servers that run your repository's tests and builds. Label, price and setup.
---

# CI Runners

**Layero runs your repository's CI jobs on its own servers in Russia.** Your workflow
file stays the same except for one line — `runs-on: layero-basic`. Logs, secrets and
check statuses stay on the platform that hosts your code.

This is separate from [deploys on push](../deploys/git-providers.md): Layero builds your site
without any CI. Runners are for your own jobs — tests, linters, Docker image builds.

:::note Beta
CI Runners are not open to every team yet. If you don't see “CI/CD” in the dashboard,
contact [support](../support.md).
:::

## Platforms

| Platform | Status | Setup |
|---|---|---|
| GitHub | available | [GitHub](./github.md) |
| GitVerse | available | [GitVerse](./gitverse.md) |
| GitFlic, SourceCraft, GitLab | not yet | — |

## Label and price

| Label | Server | Job memory | Job disk | Price |
|---|---|---|---|---|
| `layero-basic` | 2 vCPU, 8 GB | 7 GB | 40 GB | 1 ₽ per minute |

- **Billed per second**, with no minimum charge. A 40-second job costs 0.67 ₽.
- **Waiting is free**: queue time and server start-up are not billed.
- **Our failures are free**: if the server disappears mid-job, the job costs 0 ₽.
- Money is taken from the team balance. At zero balance new jobs don't start;
  running jobs finish.

Spending by repository and the monthly budget are in the “CI/CD” section of the dashboard.

## How a job runs

1. You push a commit and the platform queues a job.
2. Layero hands it to a dedicated server. If none is free, a new one starts —
   that takes one to two minutes.
3. The job runs in a clean container. The container is deleted afterwards, and the
   server is never reused for another customer.
4. The status appears on the commit; time and cost appear in the dashboard.

Preinstalled software and limits are in the [Reference](./reference.md).
