<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/assets/brand/cafofo-logo-dark.png">
    <img alt="cafofo" src="src/assets/brand/cafofo-logo-light.png" width="360">
  </picture>
</p>

<p align="center">
  An open source, self-hosted virtual office in pixel art.<br>
  <em>"Cafofo" is Brazilian slang for your own cozy place.</em>
</p>

<p align="center">
  <a href="https://github.com/piedro404/cafofo-web/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/piedro404/cafofo-web/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-262b44"></a>
</p>

<p align="center">
  <img alt="Two browser tabs showing players walking on a grid in real time" src="https://raw.githubusercontent.com/piedro404/cafofo-server/main/docs/media/cafofo-phase-1.gif" width="720">
</p>

## About

Cafofo is a virtual office where your team walks around a pixel art map, finds each other and talks. Think of tools like Gather, but free, open source and running on your own server.

This repository is the **web client**: the screen you see in the browser. It needs [cafofo-server](https://github.com/piedro404/cafofo-server) running to work.

> **Status: early development.** Phase 1 is done: join with a name, walk on a grid and see everyone else in real time. Phase 2 is in progress: the server already has a map with walls, but this client does not draw them yet, so you may bump into walls you can't see. Rooms, video and the admin editor come next.

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 22.9 or newer
- [cafofo-server](https://github.com/piedro404/cafofo-server) running on `localhost:3000`

### Run it

```bash
git clone https://github.com/piedro404/cafofo-web.git
cd cafofo-web
npm install
npm run dev
```

Open `http://localhost:5173` in two browser tabs, join with different names and walk around.

In development, Vite forwards `/ws` to the server on port 3000, so the client always connects to the same address it was opened from.

To run the server and the client together with Docker, see [Run with Docker](https://github.com/piedro404/cafofo-server#run-with-docker) in cafofo-server.

### Controls

| Key                 | Action                    |
| ------------------- | ------------------------- |
| Arrows or `W A S D` | Tap to turn, hold to walk |

### Scripts

| Command              | What it does                       |
| -------------------- | ---------------------------------- |
| `npm run dev`        | Start the dev server               |
| `npm run build`      | Type-check and build into `dist/`  |
| `npm run preview`    | Serve the production build locally |
| `npm test`           | Run the tests once                 |
| `npm run test:watch` | Run the tests on every change      |
| `npm run typecheck`  | Check types without building       |
| `npm run format`     | Format every file with Prettier    |

## Tech stack

React, TypeScript, Vite, Tailwind CSS and Zustand. The world is drawn on a `<canvas>`; [Phaser](https://phaser.io) will take over the drawing once real maps and sprites arrive.

## Project structure

```
src/
├── main.tsx
├── app/                # top-level screen switching
├── features/
│   ├── join/           # the join screen
│   └── world/          # canvas drawing and keyboard movement
├── net/                # WebSocket connection (lives outside React)
├── store/              # game state: server messages → new state
├── protocol/           # the message contract, copied as-is from cafofo-server
├── assets/
└── styles/             # Tailwind theme with the Cafofo palette
```

`protocol/` is copied unchanged from `cafofo-server`. Never edit it here: change it in the server and copy it over.

## Contributing

Contributions are very welcome, from code to pixel art. Read the [contributing guide](CONTRIBUTING.md) to get started, or open an issue to talk about an idea or a bug.

Before opening a pull request, make sure these pass:

```bash
npm run format:check && npm run typecheck && npm test
```

## License

The code is released under the [MIT License](LICENSE).

The Cafofo name and logo are not covered by the license: forks are welcome, but please use a different name and logo for them.
