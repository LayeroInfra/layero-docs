---
sidebar_position: 6
title: Files and state
description: An app with a server is ephemeral — memory and disk live no longer than one run, and a run ends after 15 minutes without requests. What doesn't work because of that — in-memory state, writes to SQLite, file sessions, uploads to disk — and where to keep data, files and sessions.
---

# Files and state

**An app with a server is ephemeral: its memory and disk live no longer than one run.**
A run ends after 15 minutes without requests, sometimes earlier, and the next request
brings the app up again — from the build, with empty memory and a clean disk.
Keep data in a database, files in storage, sessions in a cookie or in the
database.

## When the app starts again

- **After 15 minutes without requests.** The app stops, the next request starts it
  again — see [Sleeps when idle](./lifecycle.md).
- **At any moment the platform decides**: when servers are updated and when resources
  run short — including under steady traffic.
- **After every new build.**

Don't count on a file or an in-memory variable surviving until the next request: the app
may have been started again between two requests. This isn't a failure but a property of
the platform — other serverless platforms work the same way.

## What doesn't work

- **SQLite with writes**: the database lives only until the app stops — 15 minutes without requests or less.
- **State in process memory**: sessions, game rooms, carts, counters, queues in an array. After a stop they are gone, and a client that remembers an old identifier gets an error.
- **File databases** — `node-persist`, `lowdb`, `nedb` and the like.
- **Sessions in files** — `express-session` with FileStore, Flask file
  sessions and the like.
- **User uploads to disk**: the file is gone after a restart.

## What works

- **Read-only SQLite**, if the file is in the repository and ends up in the
  image.
- **An in-memory cache in the app** as a speed-up you can afford to lose: after a stop it is empty and fills up again.
- **Temporary files in `/tmp`** — an in-memory folder, up to 64 MB — for the data of a single request.

## Where to keep things

| What | Where |
|---|---|
| Data | a [Layero database](../database/index.md) — the platform passes the connection string in `LAYERO_DATABASE_URL` |
| Uploaded files | Data API [file storage](../data-api/storage.md) |
| Sessions | a token in a cookie or a sessions table in the database |
| Cache across restarts | a table in the database |
| Task queue | a table in the database: a worker takes a task with `SELECT … FOR UPDATE SKIP LOCKED` |

## Redis

Layero has no Redis of its own. Valkey, which is compatible with Redis, is
marked «Скоро» (Coming soon) in the list of database types. Until then, keep
the cache in the app's memory or in a database table, and the queue in a
table, as above. If you cannot do without Redis, connect an external one from
another provider: put the address and password in
[environment variables](../build/env-vars.md).
