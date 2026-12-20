---
sidebar_position: 4
title: Connecting to a database
description: Layero database connection string, network access modes, and server certificate verification (verify-full) for psql, asyncpg, node-pg, Prisma, and Drizzle.
---

# Connecting to a database

**The connection string is in the dashboard: database card menu → «Подключить» (Connect).** It looks like this:

```
postgresql://<role>:<password>@db.layero.ru:5432/<database>?sslmode=verify-full
```

`db.layero.ru` is the single entry point for all Layero databases. The
address of the server your particular database lives on isn't exposed: it
can change, but the connection string doesn't.

For applications on Layero, the connection string arrives automatically in
the `LAYERO_DATABASE_URL` variable (with `require` mode, see below), starting with the next build after you connect the database to the project. You only
need to enter it by hand where the application lives outside Layero.

If a second database is connected to the project, its string arrives in `LAYERO_DATABASE_URL_<SLUG>`, where the slug is the database's short Latin name, as in the connection string.

The platform doesn't touch your own `DATABASE_URL` variable. Connections created earlier may use a different variable name — which name your app gets is shown on the database overview, in the «Подключённые проекты» (Connected projects) block.

## What an application can do

Each connected project has its own database user. It acts on behalf of the
database owner and can do the same things as the SQL editor in the
dashboard:

* **create and alter tables.** Migrations that the application runs itself
  on startup go through the same `LAYERO_DATABASE_URL` string — no separate
  string is needed for migrations;
* **work with tables created in the editor, and vice versa.** Anything the
  application creates belongs to the database owner: such tables are visible
  in the editor and can be changed or dropped there.

Disconnecting a project only revokes its user. Other projects and the
editor keep working, and the tables stay in the database.

⚠️ This level of access has two quirks, same as a database owner in other
services:

* **Row-level security (RLS) policies don't apply to the project's user.**
  It has no `BYPASSRLS` attribute: after login it acts as the database owner,
  and the table owner bypasses policies. If your application relies on them,
  create a separate role with the needed permissions on the «Роли» (Roles)
  page, put its connection string into a project variable — for example,
  `DATABASE_URL`, which the platform doesn't touch — and connect with it.
  Roles are created only in the dashboard: `CREATE ROLE` is closed in the SQL editor.
* **The application can change the database owner's password.** After that,
  the SQL editor stops connecting until you reset the password in the
  dashboard.

## Encryption is mandatory

The server rejects connections without TLS — from psql and from any driver
alike. The only question is whether the client verifies whose certificate
it was presented. More on that below.

## `require` encrypts the channel, but doesn't verify the peer

* **`require`** — traffic is encrypted, but the client doesn't verify whose
  certificate it was presented. It protects against reading on an
  intermediate node, but not against server impersonation.
* **`verify-full`** — the client verifies both the certificate's signature
  and that the name matches. It also protects against impersonation.

By default we issue **`verify-full`** — the strictest mode.

The mode is the same for shared and dedicated databases: both connect
through the shared entry point `db.layero.ru`, and encryption terminates at
our certificate.

⚠️ **Except a database you brought yourself** — one on your own server that you added to the dashboard. We know neither who signed that server's certificate nor whether you have its root, so there is nothing to verify against. Its connection string is shown exactly as you saved it,
and the mode switch in the dashboard is disabled for it.

⚠️ `verify-full` has a cost worth knowing about upfront: the mode requires
the client to have the root certificate in the place where the library
looks for it. libpq looks for it at `~/.postgresql/root.crt` and doesn't
check the system store, and `sslrootcert=system` isn't understood by every
driver — asyncpg, for example, doesn't understand it. Without the step from
the next section, some clients won't connect with this string, and it will
look like "the database is down".

The recipe takes two commands. If there's nowhere to put the root
certificate (someone else's container, a CI runner where you can't change files), switch the mode to `require` in the dashboard: database card menu → «Подключить» (Connect), turn off the «Проверять подлинность сервера» (Verify server identity) toggle. The channel stays encrypted, but the
server's identity won't be verified.

For applications on Layero, the platform sets `require` itself: we
can't put a root certificate into an image that you build.

## How to enable `verify-full`

The `db.layero.ru` certificate is issued by Let's Encrypt, with the root
**ISRG Root X1**.

### 1. Put the root certificate where the client looks for it

```bash
mkdir -p ~/.postgresql
curl -fsSL https://letsencrypt.org/certs/isrgrootx1.pem -o ~/.postgresql/root.crt
```

Verify that the file really is the root certificate:

```bash
openssl x509 -in ~/.postgresql/root.crt -noout -subject
# subject=C = US, O = Internet Security Research Group, CN = ISRG Root X1
```

### 2. Check the connection string

If you haven't switched the mode in the dashboard, `sslmode=verify-full` is
already in the string:

```
postgresql://<role>:<password>@db.layero.ru:5432/<database>?sslmode=verify-full
```

### Drivers

| Client | What's needed |
|---|---|
| `psql`, libpq | step 1 above, then `sslmode=verify-full` works |
| `asyncpg` | step 1 is required: it doesn't understand `sslrootcert=system` |
| `node-pg` | picks up system root certificates on its own, step 1 not needed |
| `Prisma` | `sslmode=verify-full` in `DATABASE_URL`, root certificate from step 1 |
| `Drizzle` | depends on the underlying driver — check its row in this table |

### In a container with no home directory

Put the root certificate in the image and point to the path explicitly:

```
postgresql://<role>:<password>@db.layero.ru:5432/<database>?sslmode=verify-full&sslrootcert=/etc/ssl/certs/isrgrootx1.pem
```

## Who to let in

From outside — from a laptop, from CI, from someone else's hosting — only
addresses on the database's list can connect: database page → «Настройки» → «Разрешённые адреса» (Settings → Allowed addresses — the allowlist). Your projects' applications on Layero can
always connect; there's no need to add them to the list.

What the database comes with:

| Database | List after creation |
|---|---|
| **Shared** | one address — the one the database was created from. The dashboard tells you so in a pop-up message |
| **Dedicated** | a `0.0.0.0/0` row marked «Открыта всем при создании» (Open to everyone at creation): anyone who knows the password can connect |

⚠️ If the dedicated database doesn't need to be open to the whole internet,
delete the `0.0.0.0/0` row right after creation and add your own addresses.

How to add an address:

1. «Настройки» → «Разрешённые адреса» → «Добавить» (Settings → Allowed addresses → Add).
2. Enter an address or a subnet. There are quick options: «Мой адрес» (My address) and «Весь интернет» (Entire internet, `0.0.0.0/0`); for the latter, the dashboard asks
   for confirmation.
3. Optionally, note what the address is for and until what date it's
   valid. An expiry is handy when a contractor needs access for a week, not
   forever.

Changes take effect within a minute. IPv6 addresses aren't supported
yet — IPv4 only.

:::tip[If your address changed]
Home and office addresses often change. If connections stopped going
through after switching providers or moving, first check that your
current address is still on the list.
:::

## If the connection fails

| What the client says | What it means |
|---|---|
| `no authentication method is found` | your address isn't on the allowed list — check the database's «Настройки» (Settings) |
| `SASL authentication failed` | the address is allowed, but the password didn't match |
| `no such user` | a typo in the role name |
| certificate verification error | the string has `verify-full`, but the client doesn't have the root certificate — see step 1 |
| `client connections exceeded`, `query_wait_timeout` and others | the database hit its connection or transaction limit — see [What the client sees at the limit](./limits.md#what-the-client-sees-at-the-limit) |
