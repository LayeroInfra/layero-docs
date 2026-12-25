---
sidebar_position: 4
title: Runner reference
description: Preinstalled software on Layero runners, job limits, network, cache, reclaimed servers and why a job doesn't start.
---

# Runner reference

## Preinstalled software

Ubuntu 24.04, x86-64: Docker with buildx and compose, git and git-lfs, Python 3 with pip
and venv, C/C++ compilers (`build-essential`), curl, wget, jq, zip, rsync, ssh.
Passwordless `sudo` is available.

Node.js, Go, Java and other languages are not preinstalled. On GitHub, add a regular step
such as `actions/setup-node`; on GitVerse, run them in a container.

## Limits

| What | Limit |
|---|---|
| Job duration | 3 hours |
| Disk | 40 GB |
| Outbound traffic | 50 GB per job |
| Concurrent jobs per team | 4 `layero-basic` jobs, the rest wait |

A job that exceeds a limit is stopped. The time it ran is billed.

## Network

The internet is open. Private addresses and port 25 are closed: send email through port
465 or 587. The runner's address changes between jobs, so you can't allowlist it.

## Cache

The `actions/cache` step works as usual. Docker layers are not kept between jobs:
every job starts with a clean Docker, so no one else's code can end up in your build.
To speed up image builds, keep the cache in a registry:

```bash
docker buildx build --cache-from type=registry,ref=REGISTRY/app:cache \
  --cache-to type=registry,ref=REGISTRY/app:cache,mode=max .
```

## If the server is reclaimed

Runners use servers that the cloud provider can take back at any moment. That is why
they cost less.

- The job hasn't started — it moves to another server and you won't notice.
- The job was running — it stops and costs 0 ₽. GitHub shows this within five minutes;
  the reason “Сервер отозван” (server reclaimed) appears on the commit and in the
  dashboard right away.

To rerun such jobs automatically, turn on “CI/CD” → “Settings” → “Auto-rerun”. It is off
by default: a rerun may repeat a step that already worked, such as publishing a release.

## Why a job doesn't start

| Reason in the dashboard | What to do |
|---|---|
| Label not found | Fix `runs-on`: `layero-basic` is available now |
| Size unavailable | Use `layero-basic` |
| No money on the balance | [Top up](../billing/overage.md) the team balance and rerun the job |
| CI budget reached | Raise the monthly budget in CI/CD settings |
| CI blocked | Mining was found in a job. Contact [support](../support.md) |

If the job is neither in the dashboard nor in the queue, check that the repository is
connected and, on GitVerse, that CI/CD is turned on.
