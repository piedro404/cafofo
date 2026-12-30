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
  <a href="https://github.com/piedro404/cafofo-server/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/piedro404/cafofo-server/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-262b44"></a>
</p>

<p align="center">
  <img alt="Two browser tabs showing players walking on a grid in real time" src="docs/media/cafofo-phase-1.gif" width="720">
</p>

## About

Cafofo is a virtual office where your team walks around a pixel art map, finds each other and talks. Think of tools like Gather, but free, open source and running on your own server.

This repository is the **server**: it keeps the state of the office and talks to every browser in real time over WebSocket. The browser client lives in [cafofo-web](https://github.com/piedro404/cafofo-web).

> **Status: early development.** Phase 1 is done: players join with a name, walk on a grid and see each other in real time. Phase 2 is in progress: the server loads the office from a map file and walls block the way, but the client does not draw them yet. Rooms, video and the admin editor come next.

## Features (so far)

- Real-time multiplayer over WebSocket
- Grid movement decided by the server (clients only send intents)
- Office map loaded from a plain text file, with walls and a spawn point
- Turn in place with a tap, walk by holding a key
- Every incoming message validated with [zod](https://zod.dev): bad input gets an error, never a crash
- Protocol versioning, so outdated clients get a clear "please refresh"

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 22.9 or newer

### Run it

```bash
git clone https://github.com/piedro404/cafofo-server.git
cd cafofo-server
npm install
cp .env.example .env
npm run dev
```

The server starts on `http://localhost:3000`. Check it with:

```bash
curl http://localhost:3000/health
```

Then start [cafofo-web](https://github.com/piedro404/cafofo-web) and open it in two browser tabs.

### Environment variables

| Variable    | Default             | Description                                          |
| ----------- | ------------------- | ---------------------------------------------------- |
| `NODE_ENV`  | `development`       | `development`, `production` or `test`                |
| `PORT`      | `3000`              | HTTP and WebSocket port                              |
| `LOG_LEVEL` | `info`              | `fatal`, `error`, `warn`, `info`, `debug` or `trace` |
| `MAP_FILE`  | `maps/default.json` | Map file to load, relative to where the server runs  |

The server refuses to start if any of them is invalid, and tells you which one.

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

Edit [`maps/default.json`](maps/default.json), or create another file and point `MAP_FILE` to it. The map is read once, at startup, so restart the server after changing it.

### Scripts

| Command              | What it does                           |
| -------------------- | -------------------------------------- |
| `npm run dev`        | Start in watch mode with readable logs |
| `npm run build`      | Build for production into `dist/`      |
| `npm start`          | Run the production build               |
| `npm test`           | Run the tests once                     |
| `npm run test:watch` | Run the tests on every change          |
| `npm run typecheck`  | Check types without building           |
| `npm run format`     | Format every file with Prettier        |

## Run with Docker

Runs the whole app, server and client, the same way it runs in production. You only need [Docker](https://docs.docker.com/get-docker/) with Compose.

Clone both repositories side by side, because the client is built from `../cafofo-web`:

```bash
git clone https://github.com/piedro404/cafofo-server.git
git clone https://github.com/piedro404/cafofo-web.git
cd cafofo-server
docker compose up --build
```

Then open `http://localhost:8080` in two browser tabs.

The images hold a copy of the code and the map, so changes only show up after running `docker compose up --build` again. To see changes as you code, use the development setup below.

### Development with Docker

With both repositories side by side, run this inside `cafofo-server`:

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
maps/                   # office maps, one text file each
src/
├── index.ts            # wires everything together and starts the server
├── config/             # validated environment, logger
├── protocol/           # the message contract, shared as-is with cafofo-web
├── modules/
│   ├── map/            # map file loading, parsing and walkable tiles
│   └── player/         # player entity, grid movement, public representation
└── realtime/
    ├── gateway.ts      # WebSocket connection lifecycle
    ├── parse.ts        # raw bytes → validated message (never throws)
    ├── room.ts         # who is in the office and where
    ├── transport.ts    # send and broadcast
    └── handlers/       # one handler per message type
```

The `protocol/` folder is the contract between server and client. It imports nothing from outside itself, so it can be copied to `cafofo-web` unchanged. When the message format changes, bump `PROTOCOL_VERSION`.

## Contributing

Contributions are very welcome, from code to pixel art. Read the [contributing guide](CONTRIBUTING.md) to get started, or open an issue to talk about an idea or a bug.

Before opening a pull request, make sure these pass:

```bash
npm run format:check && npm run typecheck && npm test
```

## License

The code is released under the [MIT License](LICENSE).

The Cafofo name and logo are not covered by the license: forks are welcome, but please use a different name and logo for them.
