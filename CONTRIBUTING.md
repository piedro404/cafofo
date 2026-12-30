# Contributing to Cafofo

Thanks for wanting to help! Cafofo is built in the open, and every kind of contribution counts: code, pixel art, bug reports, ideas and docs.

## A note from the maintainer

Cafofo is my first open source project, and I'm learning how to run one as I go. If you have experience maintaining open source projects, I'd love your advice: how to organize issues, review pull requests, plan releases, or anything you wish someone had told you when you started. Open an issue or reach out.

And if this is your first contribution anywhere, you're just as welcome. Everyone is: no contribution is too small, and no question is too basic.

## How the repository is organized

Everything lives in this one repository:

- `apps/server`: the server, which keeps the state of the office and talks to every browser over WebSocket.
- `apps/web`: the browser client.
- `packages/protocol`: the messages they exchange, shared by both.

The README explains how to run everything with a single `npm run dev`.

## Ways to help

- **Report a bug:** open an issue with what you did, what you expected and what happened.
- **Suggest an idea:** open an issue and describe the problem it solves before the solution.
- **Pick an issue:** look for the [`good first issue`](https://github.com/piedro404/cafofo/labels/good%20first%20issue) label. Comment on it before you start, so two people don't do the same work.
- **Draw:** furniture, avatars, tiles and decorations are all welcome. See [Pixel art](#pixel-art) below.

For anything big, open an issue first and talk about it. It saves you from writing code that goes in a different direction than the project.

## Workflow

1. Fork the repository and create a branch from `main`:
   ```bash
   git switch -c feat/short-description
   ```
   Use `feat/`, `fix/`, `docs/`, `refactor/`, `test/` or `chore/`.
2. Make your change, with tests for any new rule.
3. Make sure everything passes:
   ```bash
   npm run format:check && npm run typecheck && npm test
   ```
4. Commit using [Conventional Commits](https://www.conventionalcommits.org), with the part you changed as the scope (`server`, `web` or `protocol`). An emoji after the type is fine too, whichever you prefer:
   ```
   feat(server): add walls to the map
   fix(web): 🐛 redraw walls after reconnecting
   docs: explain the protocol package
   ```
5. Open a pull request explaining **what** changed and **why**. Screenshots or a GIF help a lot for anything visual.

CI runs the same checks on every pull request.

## Code guidelines

- **English everywhere** in the code: names, comments, commit messages, logs and docs. The only Portuguese word is "Cafofo" itself.
- **Prettier decides formatting.** It runs on every commit through a git hook, so you don't have to think about it.
- **The server decides.** Clients send intents (`move`, `turn`); the server validates them and decides the result. Never trust data coming from the network: validate it with zod.
- **Keep rules pure and tested.** Logic like movement or state updates lives in plain functions that take everything they need as parameters (including time), so they are easy to test.
- **Comments explain why, not what.** If the code needs a comment to say what it does, try a clearer name first.
- **The protocol is a contract.** `packages/protocol` holds the messages both apps exchange. Change it there, fix whatever breaks in either app in the same pull request, and bump `PROTOCOL_VERSION` when the message format changes.

## Pixel art

Art is as welcome as code. To keep everything looking like one world:

- **Palette:** use the colors in [`docs/brand/cafofo.gpl`](docs/brand/cafofo.gpl). If a new color is truly needed, propose it in an issue.
- **Grid:** one tile is 16×16 pixels. Draw on the grid, with hard edges, no anti-aliasing and no gradients.
- **Source files:** send the editable file (`.aseprite` or similar) along with the exported PNG at 100%.
- **Originality:** only send art you made yourself, or have the right to share under the MIT License. No assets copied from games or other projects.

## Questions

Open an issue or start a discussion. There are no silly questions.
