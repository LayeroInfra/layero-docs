---
sidebar_position: 4
title: "Building from your own Dockerfile (beta)"
description: "How to deploy an app in any language — Go, Java, Rust, PHP — from your own Dockerfile: when the platform picks this on its own, what the image needs and which limits apply."
---

# Building from your own Dockerfile (beta)

**If the project has a `Dockerfile`, Layero can build the image from it and run it as a server app — in Go, Java, Rust, PHP or any other language.**
Dockerfile builds are in beta: support turns them on for an organization on request.

## When the platform picks this on its own

On a project's first build Layero looks at the app folder:

- **A framework or server is recognised** — Next.js, Vite, Express, FastAPI,
  Django and others — it builds as usual. A `Dockerfile` next to it changes
  nothing.
- **A ready static site** — there is an `index.html` — it is served as static
  files: faster and cheaper than an nginx container.
- **No framework recognised, but there is a `Dockerfile`** — the image is
  built from it.

A project that has already been built never changes its type by itself.

## Choosing Dockerfile by hand

- **`layero.json`** at the app root:

  ```json title="layero.json"
  { "runtime": "docker" }
  ```

- **CLI**, once: `npx layero@latest deploy -t docker`.
- **Dashboard** — project → “Settings” → “Build and deploy” → framework
  “Dockerfile”. The item is shown to organizations with beta access.

## What the image needs

- **Listen on `$PORT`.** The platform passes the port in `PORT` (`8080` by
  default); the app listens on `0.0.0.0:$PORT`. Another port is set in the
  project settings or with the `port` key in `layero.json`.
- **`linux/amd64`.** A build with `FROM --platform=linux/arm64` is refused
  before it starts.
- **Image up to 3 GB.** From 1 GB the build warns: a large image takes longer
  to wake up after idling. A multi-stage build and a small base image
  (`alpine`, `distroless`, `slim`) fix both.
- **Your own start command.** `CMD` and `ENTRYPOINT` come from the Dockerfile;
  no shell is needed in the image, `distroless` works.

## Project variables

- **At run time** they reach the container as ordinary environment variables.
- **At build time** they are available as a secret and never end up in the
  image or its history:

  ```dockerfile
  RUN --mount=type=secret,id=layero_env \
      . /run/secrets/layero_env && npm run build
  ```

  After you change variables, the next build rebuilds the layers that read
  them.

## Disk and state

Files the container writes to disk are **temporary**: they are lost on
restart, after idling and with a new deploy. Keep data in a database and files
in storage. Details — [Files and state](./stateless.md).

## Not in the beta

- An app without an HTTP port (a background worker, a long-polling bot) does
  not pass the start check: the platform waits for an answer on `$PORT`.
- Like any server app, the container sleeps when idle and wakes on the first
  request.
- Private base images from closed registries are not supported.

## If the build failed

The deploy card shows the line from the failed command. Common causes:

| Message | What to do |
|---|---|
| в папке проекта нет файла Dockerfile (no Dockerfile in the project folder) | Put the `Dockerfile` at the app root or set the app folder in the settings. |
| приложения на Layero работают на linux/amd64 (apps run on linux/amd64) | Remove `--platform` or set `linux/amd64`. |
| образ получился больше 3 ГБ (image is larger than 3 GB) | A multi-stage build and a small base image. |
| не начало принимать запросы на своём порту (did not start accepting requests) | The server crashed on start (output — at the “Starting the app” stage) or listens on another port or `127.0.0.1`: it needs `0.0.0.0` and the port from `$PORT`. |
