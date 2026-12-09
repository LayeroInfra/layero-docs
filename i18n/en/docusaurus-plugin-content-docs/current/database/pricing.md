---
sidebar_position: 7
title: Pricing
description: How much Layero databases cost — the shared Nano database in the Pro plan and additional Nano databases, Small, Medium and Large configurations, prices with and without Pro, hourly charges from the balance, changing the configuration, deletion, and what happens if the balance runs short.
---

# Pricing

**The first shared Nano database is part of Pro; other databases are paid by the hour from the organization's balance.** In more detail:

- **The first shared Nano database is included in the Pro plan**; nothing
  extra is charged for it.
- **Each further Nano costs 690 ₽ per month** (790 ₽ without Pro). On Free even
  the first Nano is paid — 790 ₽ per month.
- **A dedicated database costs from 1 350 ₽ per month** (from 1 500 ₽ without
  Pro) and is paid for separately from the subscription, on any plan.
- The price depends on the organization's current plan: it's lower with Pro.
- Money is taken **from the organization's balance by the hour** while the database runs. A calendar month never costs more than the monthly price.
- When the plan changes, the price changes from that hour; hours already
  charged aren't recalculated. Databases ordered before 8 December 2026 keep their price.
- When you delete a database, the charges simply stop.

Legally all of this is set out in the [database
terms](https://layero.ru/databases-terms) — an annex to the offer; version 2.4,
published 9 December 2026. This page retells them and gives examples.

## Shared database

| What | How |
|---|---|
| Plan | Pro — monthly or annual. On Free Nano is paid — [790 ₽ per month](#additional-nano) |
| Price | included in Pro |
| How many | the first is included in Pro, further ones are [paid](#additional-nano) |
| Space | 0.5 GB, can't be extended |
| Backups | included in the plan: once a day, kept for up to 7 days. On by default |

When space runs low, there are two ways out: clean up the database or move it
to a dedicated server — see [below](#moving-from-a-shared-database-to-a-dedicated-one).

### Additional Nano

A paid Nano is the same 0.5 GB shared database: on Pro — every one after the
first, on Free — from the first.

| What | How |
|---|---|
| Price | 690 ₽ per month with Pro, 790 ₽ without Pro, by the hour from the balance |
| How many | unlimited |
| Order | the balance holds the monthly price, or auto top-up is on |
| End of Pro | not closed, the price becomes 790 ₽ |
| Pro purchased | the price becomes 690 ₽; if no Nano is included in Pro, the oldest paid one becomes included |

If the balance runs short, an additional Nano goes the same way as a dedicated
database — see [below](#if-the-balance-runs-short).

### If Pro isn't renewed

If the subscription couldn't be renewed, Pro and the shared database keep working for the whole grace period: 5 days for a monthly subscription, 10 for a yearly one (if you subscribed before 19.11.2026 — 7 and 30 days). There is no grace period after a trial. Details — [Balance and renewal](../billing/lifecycle.md#grace-period).

After the grace period the shared database isn't closed: from that hour it becomes paid — 790 ₽ per month, by the hour from the balance, like an [additional Nano](#additional-nano). You'll get an email about it. If the balance runs short, the database goes the usual [unpaid path](#if-the-balance-runs-short). Subscribe to Pro again and one Nano is included in the plan again. Additional Nano and dedicated databases also move to the price without Pro.

## Dedicated database

A separate server with the cores, memory, and disk you choose. It doesn't
need a Pro subscription: a dedicated database can be ordered on Free too.

### Configurations

| Configuration | CPU and memory | Disk | With Pro, per month | Without Pro, per month |
|---|---|---|---|---|
| Small | 0.5 CPU · 1 GB | from 8 GB | 1 350 ₽ | 1 500 ₽ |
| Medium | 1 CPU · 2 GB | from 20 GB | 2 200 ₽ | 2 400 ₽ |
| Large | 2 CPU · 4 GB | from 40 GB | 4 400 ₽ | 4 600 ₽ |

The disk only grows, up to 100 GB. The wizard shows the exact amount before you
press the button; when the organization's plan changes, the price moves to the
new plan's price from that hour. Databases ordered
earlier in another configuration keep working and are billed as before.

### Dedicated database backups

Backups are a paid option, off by default. The price depends on the disk and
the number of backups kept. Examples for one backup:

| Database disk | One backup per month |
|---|---|
| 8 GB | 100 ₽ |
| 40 GB | 300 ₽ |
| 80 GB | 600 ₽ |

The enable dialog shows the exact amount before you confirm. The cost of
backups is taken from the balance together with the database charge. How to turn
them on — on the [Backups](./backups.md#dedicated-database) page.

## How payment works

**Who pays.** The organization: the database's cost is taken from its
balance. You top the balance up on the organization's **«Оплата и тариф»**
(Billing & plan) page — by card, SBP, T-Pay, SberPay, ЮMoney, or Alfa Pay.

**Ordering.** You can order a database if the balance holds at least its
monthly price. This is a condition of the order, not a prepayment: the money
stays on the balance and is taken by the hour. If it falls short and auto
top-up is on, the balance is topped up to the required amount before the
order.

**Charging.** The order dialog shows the price per month and per hour. The cost is counted by the hour while the database runs and never exceeds the
monthly price for a calendar month. Spending is shown on the «Оплата и тариф»
page.

**Receipts** under Federal Law 54-FZ arrive by email: for a balance top-up —
right away, for charges — as one receipt for the month. No VAT.

## If the balance runs short

| When | What happens |
|---|---|
| Less than a day's worth of money is left | you get an email |
| The first day without money | charges continue, the database works. If auto top-up is on, we try to top up the balance |
| One more day later | access closes: connections and queries stop, the Data API doesn't respond, the data is intact, nothing more is charged |
| 3 days after access closes | the database is deleted together with its data. A backup of an additional Nano is kept for 7 days and handed over through support |

Until the database is deleted, top up the balance and access comes back. We
email you when access closes and when the database is deleted.

⚠️ Before deleting, we try to take a backup, but we don't guarantee that it
will succeed and be kept. If the data matters, don't let it get that far: keep
a reserve on the balance or turn on auto top-up, and keep backups on.

## Changing the configuration

The «⋮» menu on the database overview → «Изменить конфигурацию» (Change configuration).

- The new hourly price applies from the moment of the change. There are no
  extra charges or recalculations for past hours.
- You can choose Small, Medium or Large; the price is for your plan at the
  time of the change.
- You can move to a **more expensive** one if the balance holds the
  difference between the monthly prices.
- The **disk** only grows, up to 100 GB; it can't be shrunk.
- Changing cores or memory may briefly restart the database — the dialog
  warns you before you confirm. Growing the disk happens without
  interruption.

### Moving from a shared database to a dedicated one

A shared database has a «Перевести на выделенный» (Move to dedicated) button on its «Настройки» (Settings) page: the database moves to a separate server along with the data. Payment works as for a new dedicated
database: the balance must hold the monthly price, then it's charged by the
hour. Within a day the database can be moved back.

## Deletion

You can delete a dedicated database at any time. Charges stop from the hour
of deletion; what was charged before that stays in the month's spending.
There is no prepayment, so there's nothing to refund.

Money on the balance stays with the organization: you can spend it on other
services or withdraw it — [contact support](../support.md).

If you're a consumer, you have the right to refuse the service at any time and
get the money back for services not rendered under Article 32 of the Russian
Consumer Rights Protection Law.

## Reliability

We make reasonable efforts to keep databases running continuously, but we
don't promise operation without interruptions. If a dedicated database is
unavailable through our fault for more than 24 hours in a row, you have the
right to ask for a price reduction for that time — write to support. Details —
section 10 of the [database terms](https://layero.ru/databases-terms).

## Questions

**Do I need Pro for a dedicated database?** No. A dedicated database is paid
for separately and is available on any plan.

**What happens to the shared database if I don't renew Pro?** After the grace period it keeps working and becomes paid — 790 ₽ per month, see [If Pro isn't renewed](#if-pro-isnt-renewed).

**Can I have two shared databases?** Yes. The first is included in Pro, each
further one is an [additional Nano](#additional-nano) for 690 ₽ per month
(790 ₽ without Pro).

**Do databases count toward the plan limits?** The databases themselves
don't. Only Data API calls and file storage count toward the limits, see
[Usage & limits](../billing/usage.md).
