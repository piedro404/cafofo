<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/cafofo-logo-dark.png">
    <img alt="cafofo" src="docs/brand/cafofo-logo-light.png" width="360">
  </picture>
</p>

<p align="center">
  An open source, self-hosted virtual office in pixel art.<br>
  <em>"Cafofo" is Brazilian slang for your own cozy place.</em>
</p>

<p align="center">
  <a href="https://github.com/piedro404/cafofo/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/piedro404/cafofo/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-262b44"></a>
</p>

<p align="center">
  <img alt="Two browser tabs showing players walking on a grid in real time" src="docs/media/cafofo-phase-1.gif" width="720">
</p>

## About

Cafofo is a virtual office where your team walks around a pixel art map, finds each other and talks. Think of tools like Gather, but free, open source and running on your own server.

This repository holds everything: the **server**, which keeps the state of the office and talks to every browser in real time over WebSocket, the **web client**, and the **protocol** they share.

> **Status: early development.** Players join with a name, walk on a grid and see each other in real time. The office comes from a map file: walls block the way, and named zones (offices, rooms, desks) show where you are. Conversations, video and the admin editor come next.

## Features (so far)

- Real-time multiplayer over WebSocket
- Grid movement decided by the server (clients only send intents)
- Office map loaded from a JSON file, with walls, a spawn point and named zones
- Turn in place with a tap, walk by holding a key
- Every incoming message validated with [zod](https://zod.dev): bad input gets an error, never a crash
- Protocol versioning, so outdated clients get a clear "please refresh"

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 22.9 or newer

### Run it

```bash
git clone https://github.com/piedro404/cafofo.git
cd cafofo
npm install
cp apps/server/.env.example apps/server/.env
npm run dev
```

This starts the server on `http://localhost:3000` and the client on `http://localhost:5173`. Open the client in two browser tabs, join with different names and walk around with the arrow keys or `W A S D`.

To run only one of them, use `npm run dev -w @cafofo/server` or `npm run dev -w @cafofo/web`.

### Environment variables

| Variable    | Default             | Description                                          |
| ----------- | ------------------- | ---------------------------------------------------- |
| `NODE_ENV`  | `development`       | `development`, `production` or `test`                |
| `PORT`      | `3000`              | HTTP and WebSocket port                              |
| `LOG_LEVEL` | `info`              | `fatal`, `error`, `warn`, `info`, `debug` or `trace` |
| `MAP_FILE`  | `maps/default.json` | Map file to load, relative to where the server runs  |

They live in `apps/server/.env`. The server refuses to start if any of them is invalid, and tells you which one.

### Maps

The office is a JSON file with `tiles` and, optionally, `zones`. `tiles` is a list of rows, one character per tile:

| Character | Tile                                   |
| --------- | -------------------------------------- |
| `#`       | Wall                                   |
| `.`       | Floor                                  |
| `S`       | Spawn point, where players enter (one) |

```json
{
  "tiles": ["#######", "#.....#", "#..S..#", "#.....#", "#######"],
  "zones": [
    {
      "id": "office-1",
      "name": "Office 1",
      "kind": "office",
      "x": 1,
      "y": 1,
      "width": 2,
      "height": 3
    }
  ]
}
```

Every row must have the same width, and the map needs exactly one `S`. Zones are rectangles measured in tiles, with `kind` set to `office`, `room` or `desk`. Their ids must be unique, and they must fit inside the map without overlapping. If something is wrong, the server refuses to start and tells you what to fix.

Edit [`apps/server/maps/default.json`](apps/server/maps/default.json), or create another file and point `MAP_FILE` to it. The map is read once, at startup, so restart the server after changing it.

### Scripts

Run them from the repository root:

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the server and the client in watch mode |
| `npm run build`     | Build every app for production                |
| `npm test`          | Run every test once                           |
| `npm run typecheck` | Check types in every package                  |
| `npm run format`    | Format every file with Prettier               |

Each app also has its own scripts, such as `npm run test:watch -w @cafofo/server`.

## Run with Docker

Runs the whole app, server and client, the same way it runs in production. You only need [Docker](https://docs.docker.com/get-docker/) with Compose.

```bash
git clone https://github.com/piedro404/cafofo.git
cd cafofo
docker compose up --build
```

Then open `http://localhost:8080` in two browser tabs.

The images hold a copy of the code and the map, so changes only show up after running `docker compose up --build` again. To see changes as you code, use the development setup below.

### Development with Docker

From the repository root:

```bash
docker compose -f compose.dev.yaml up
```

Then open `http://localhost:5173`. It runs `npm run dev` for the server and the client on your own files, so code changes show up without rebuilding. It uses ports 3000 and 5173, so stop any `npm run dev` running outside Docker first.

Dependencies are reinstalled every time the containers start, so startup takes a little longer. After changing a map or adding a package, restart them:

```bash
docker compose -f compose.dev.yaml restart
```

## Project structure

```
apps/
├── server/             # @cafofo/server: game state and WebSocket
│   ├── maps/           # office maps, one JSON file each
│   └── src/
│       ├── config/     # validated environment, logger
│       ├── modules/    # map (loading, walls, zones) and player (movement)
│       └── realtime/   # connections, room state, one handler per message
└── web/                # @cafofo/web: React client, canvas drawing, keyboard
packages/
└── protocol/           # @cafofo/protocol: the message contract
docs/                   # brand assets and media
```

`packages/protocol` is the contract between server and client. Both apps import it as `@cafofo/protocol`, so a change there is checked against both at once. When the message format changes, bump `PROTOCOL_VERSION`.

## Contributing

Contributions are very welcome, from code to pixel art. Read the [contributing guide](CONTRIBUTING.md) to get started, or open an issue to talk about an idea or a bug.

Before opening a pull request, make sure these pass:

```bash
npm run format:check && npm run typecheck && npm test
```

## License

The code is released under the [MIT License](LICENSE).

The Cafofo name and logo are not covered by the license: forks are welcome, but please use a different name and logo for them.
