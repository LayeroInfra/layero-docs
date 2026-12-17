---
sidebar_position: 3
title: What Layero can do
description: What Layero supports, what it doesn't and what works with caveats — in one list. Apps and background processes, network and outbound connections, databases and queues, regions, deploy steps, request limits.
---

# What Layero can do

**One list of what works on Layero, what doesn't, and what works with caveats.** If something you need is missing, tell us via the link in its row: we read these requests and use them for planning.

## Apps

| What | On Layero |
|---|---|
| Static site, SPA | yes — [frameworks](../build/frameworks.md) |
| App with a server on Node.js or Python | yes — [apps with a server](../runtime/overview.md) |
| Go, Java, PHP, .NET and other languages | yes, with [your own Dockerfile](../runtime/dockerfile.md) |
| Frontend and backend in one repository | yes, the `frontend` and `backend` keys in [`layero.json`](../build/layero-json.md) |
| Docker Compose, several containers in one project | no: one container per project. Several services — several projects. [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=Docker%20Compose%20or%20several%20containers%20in%20one%20project) |
| A bot, worker or scheduler running around the clock | yes, in the paid [Always On](../runtime/always-on.md) mode. By default the app sleeps without requests, and background work stops |
| Scheduled runs by the platform (cron) | no. Run the scheduler inside the app in Always On. [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=Scheduled%20runs%20by%20the%20platform%20%28cron%29) |
| WebSocket | yes |
| GPU | no. [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=GPU%20for%20apps) |
| A terminal or SSH into the container | no. Logs — `npx layero@latest logs` |
| A persistent disk | no: the disk is reset on restart. Data goes to the database, files to storage — see [Files and state](../runtime/stateless.md) |

## Build and deploy

| What | On Layero |
|---|---|
| Deploy from GitHub, GitVerse, GitLab, GitFlic, SourceCraft | yes — [connecting a repository](../deploys/git-providers.md) |
| Deploy from a folder without Git | yes, `npx layero@latest deploy` |
| Branch previews | yes — [environments](../deploys/environments.md) |
| Roll back to an earlier build | yes — [rollback](../deploys/rollback.md) |
| A separate step before start (migrations, release) | there is no separate step — put commands at the start of the start command, see below. [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=A%20separate%20step%20before%20start%3A%20migrations%2C%20release%2C%20preDeploy) |

### Migrations on every deploy

Put commands that must run before the server starts into the start command: the
`start` script in `package.json` or `startCommand` in [`layero.json`](../build/layero-json.md).
In `startCommand`, wrap the chain in `sh -c`, otherwise only the first command
runs and the server doesn't start:

```json
{ "startCommand": "sh -c 'npx prisma migrate deploy && node dist/server.js'" }
```

The start command runs on every container start, including after sleep, so
migrations must be safe to repeat. `prisma migrate deploy`, `alembic upgrade head`
and `manage.py migrate` are.

## Network

| What | On Layero |
|---|---|
| Outbound connections from the app to the internet | yes, to any port of public addresses. Mail — over ports 465 and 587 |
| Outbound mail over port 25 | no: use 465 or 587 |
| Connections to private networks (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) | no |
| Inbound connections other than HTTP (your own TCP or UDP port) | no: only HTTP(S) and WebSocket are open to the outside. [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=Inbound%20connections%20other%20than%20HTTP%3A%20own%20TCP%20or%20UDP%20port) |
| Request body size | up to 50 MB; larger gets `413` — see [Sleeps when idle](../runtime/lifecycle.md) |
| Response time | up to 60 seconds |
| Custom domain with HTTPS | yes, the Let's Encrypt certificate is issued automatically — [custom domain](../addresses/custom-domains.md) |
| Upload your own certificate | not yet — contact [support](../support.md) |
| Choosing a region or country | no: apps and databases run on servers in Russia. [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=Choosing%20a%20hosting%20region%2C%20e.g.%20Europe) |

## Data

| What | On Layero |
|---|---|
| PostgreSQL | yes, a managed database with backups — [databases](../database/index.md) |
| REST and RPC to the database, user sign-in, file storage | yes — [Data API](../data-api/index.md). A file in storage — up to 50 MB |
| Redis | no. Valkey, compatible with Redis, is marked «Скоро» (Coming soon) in the list of databases. Until then — [cache and queue in PostgreSQL or an external Redis](../runtime/stateless.md#redis). [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=Managed%20Redis%20or%20Valkey) |
| Kafka, RabbitMQ, other message brokers | no. A queue — a PostgreSQL table, or an external broker at an address from environment variables. [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=Managed%20message%20queue%3A%20Kafka%20or%20RabbitMQ) |
| MySQL, MongoDB | no. [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=Managed%20MySQL%20or%20MongoDB) |
| ClickHouse | marked «Скоро» (Coming soon). [need it? tell us](https://docs.layero.ru/en/feedback/?kind=missing_feature&problem=Managed%20ClickHouse) |

## Didn't find what you need

Tell us what is missing via the [form](https://docs.layero.ru/en/feedback/?kind=missing_feature) or [support](../support.md).
