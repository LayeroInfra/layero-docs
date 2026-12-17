---
sidebar_position: 3
title: Что умеет Layero
description: Что Layero поддерживает, чего нет и что работает с оговорками — одним списком. Приложения и фоновые процессы, сеть и исходящие соединения, базы и очереди, регионы, шаги деплоя, лимиты запроса.
---

# Что умеет Layero

**Здесь одним списком — что на Layero работает, чего нет и что работает с оговорками.** Если нужного нет, напишите нам по ссылке в строке: такие запросы мы разбираем и учитываем в планах.

## Приложения

| Что | На Layero |
|---|---|
| Статический сайт, SPA | да — [фреймворки](../build/frameworks.md) |
| Приложение с сервером на Node.js или Python | да — [приложения с сервером](../runtime/overview.md) |
| Go, Java, PHP, .NET и другие языки | да, через [свой Dockerfile](../runtime/dockerfile.md) |
| Фронтенд и бэкенд в одном репозитории | да, ключи `frontend` и `backend` в [`layero.json`](../build/layero-json.md) |
| Docker Compose, несколько контейнеров в одном проекте | нет: один контейнер на проект. Несколько сервисов — несколько проектов. [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=Docker%20Compose%20%D0%B8%D0%BB%D0%B8%20%D0%BD%D0%B5%D1%81%D0%BA%D0%BE%D0%BB%D1%8C%D0%BA%D0%BE%20%D0%BA%D0%BE%D0%BD%D1%82%D0%B5%D0%B9%D0%BD%D0%B5%D1%80%D0%BE%D0%B2%20%D0%B2%20%D0%BE%D0%B4%D0%BD%D0%BE%D0%BC%20%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B5) |
| Бот, воркер, планировщик, работающие круглосуточно | да, в платном режиме [«Всегда включено»](../runtime/always-on.md). В режиме по умолчанию приложение засыпает без запросов, и фоновые задачи стоят |
| Запуск по расписанию силами платформы (cron) | нет. Планировщик — внутри приложения в режиме «Всегда включено». [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=%D0%97%D0%B0%D0%BF%D1%83%D1%81%D0%BA%20%D0%B7%D0%B0%D0%B4%D0%B0%D1%87%20%D0%BF%D0%BE%20%D1%80%D0%B0%D1%81%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D1%8E%20%D1%81%D0%B8%D0%BB%D0%B0%D0%BC%D0%B8%20%D0%BF%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D1%8B%20%28cron%29) |
| WebSocket | да |
| GPU | нет. [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=GPU%20%D0%B4%D0%BB%D1%8F%20%D0%BF%D1%80%D0%B8%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D0%B9) |
| Терминал или SSH в контейнер | нет. Логи — `npx layero@latest logs` |
| Постоянный диск | нет: диск обнуляется при перезапуске. Данные — в базе, файлы — в хранилище, см. [«Файлы и состояние»](../runtime/stateless.md) |

## Сборка и деплой

| Что | На Layero |
|---|---|
| Деплой из GitHub, GitVerse, GitLab, GitFlic, SourceCraft | да — [подключение репозитория](../deploys/git-providers.md) |
| Деплой из папки без Git | да, `npx layero@latest deploy` |
| Превью веток | да — [окружения](../deploys/environments.md) |
| Откат на прежнюю сборку | да — [откат](../deploys/rollback.md) |
| Отдельный шаг перед запуском (миграции, release) | отдельного шага нет — команды ставят в начало команды запуска, см. ниже. [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=%D0%9E%D1%82%D0%B4%D0%B5%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D1%88%D0%B0%D0%B3%20%D0%BF%D0%B5%D1%80%D0%B5%D0%B4%20%D0%B7%D0%B0%D0%BF%D1%83%D1%81%D0%BA%D0%BE%D0%BC%3A%20%D0%BC%D0%B8%D0%B3%D1%80%D0%B0%D1%86%D0%B8%D0%B8%2C%20release%2C%20preDeploy) |

### Миграции при каждом деплое

Команды перед стартом сервера ставят в команду запуска: в скрипт `start` файла
`package.json` или в `startCommand` файла [`layero.json`](../build/layero-json.md).
В `startCommand` оберните цепочку в `sh -c`, иначе выполнится только первая
команда, и сервер не запустится:

```json
{ "startCommand": "sh -c 'npx prisma migrate deploy && node dist/server.js'" }
```

Команда запуска выполняется при каждом старте контейнера, в том числе после
сна, поэтому миграции должны быть повторяемыми. `prisma migrate deploy`,
`alembic upgrade head` и `manage.py migrate` такими и являются.

## Сеть

| Что | На Layero |
|---|---|
| Исходящие соединения в интернет из приложения | да, на любые порты публичных адресов. Почта — через порты 465 и 587 |
| Исходящая почта через порт 25 | нет: используйте 465 или 587 |
| Соединения в частные сети (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) | нет |
| Входящие соединения не по HTTP (свой TCP- или UDP-порт наружу) | нет: наружу открыты только HTTP(S) и WebSocket. [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=%D0%92%D1%85%D0%BE%D0%B4%D1%8F%D1%89%D0%B8%D0%B5%20%D1%81%D0%BE%D0%B5%D0%B4%D0%B8%D0%BD%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%BD%D0%B5%20%D0%BF%D0%BE%20HTTP%3A%20%D1%81%D0%B2%D0%BE%D0%B9%20TCP-%20%D0%B8%D0%BB%D0%B8%20UDP-%D0%BF%D0%BE%D1%80%D1%82) |
| Размер тела запроса | до 50 МБ, больше — ответ `413` — см. [«Засыпает при простое»](../runtime/lifecycle.md) |
| Время ответа | до 60 секунд |
| Свой домен с HTTPS | да, сертификат Let's Encrypt выпускается сам — [свой домен](../addresses/custom-domains.md) |
| Загрузить свой сертификат | пока нет — напишите в [поддержку](../support.md) |
| Выбор региона или страны | нет: приложения и базы работают на серверах в России. [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=%D0%92%D1%8B%D0%B1%D0%BE%D1%80%20%D1%80%D0%B5%D0%B3%D0%B8%D0%BE%D0%BD%D0%B0%20%D1%80%D0%B0%D0%B7%D0%BC%D0%B5%D1%89%D0%B5%D0%BD%D0%B8%D1%8F%2C%20%D0%BD%D0%B0%D0%BF%D1%80%D0%B8%D0%BC%D0%B5%D1%80%20%D0%95%D0%B2%D1%80%D0%BE%D0%BF%D0%B0) |

## Данные

| Что | На Layero |
|---|---|
| PostgreSQL | да, управляемая база с резервными копиями — [базы данных](../database/index.md) |
| REST и RPC к базе, вход пользователей, хранилище файлов | да — [Data API](../data-api/index.md). Файл в хранилище — до 50 МБ |
| Redis | нет. Valkey, совместимый с Redis, в списке баз помечен «Скоро». Пока — [кеш и очередь в PostgreSQL или внешний Redis](../runtime/stateless.md#redis). [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=%D0%A3%D0%BF%D1%80%D0%B0%D0%B2%D0%BB%D1%8F%D0%B5%D0%BC%D1%8B%D0%B9%20Redis%20%D0%B8%D0%BB%D0%B8%20Valkey) |
| Kafka, RabbitMQ, другие брокеры сообщений | нет. Очередь — таблица в PostgreSQL, или внешний брокер по адресу из переменных окружения. [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=%D0%A3%D0%BF%D1%80%D0%B0%D0%B2%D0%BB%D1%8F%D0%B5%D0%BC%D0%B0%D1%8F%20%D0%BE%D1%87%D0%B5%D1%80%D0%B5%D0%B4%D1%8C%20%D1%81%D0%BE%D0%BE%D0%B1%D1%89%D0%B5%D0%BD%D0%B8%D0%B9%3A%20Kafka%20%D0%B8%D0%BB%D0%B8%20RabbitMQ) |
| MySQL, MongoDB | нет. [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=%D0%A3%D0%BF%D1%80%D0%B0%D0%B2%D0%BB%D1%8F%D0%B5%D0%BC%D1%8B%D0%B5%20MySQL%20%D0%B8%D0%BB%D0%B8%20MongoDB) |
| ClickHouse | помечен «Скоро». [нужно? напишите нам](https://docs.layero.ru/feedback/?kind=missing_feature&problem=%D0%A3%D0%BF%D1%80%D0%B0%D0%B2%D0%BB%D1%8F%D0%B5%D0%BC%D1%8B%D0%B9%20ClickHouse) |

## Не нашли нужного

Напишите, чего не хватает, через [форму](https://docs.layero.ru/feedback/?kind=missing_feature) или в [поддержку](../support.md).
