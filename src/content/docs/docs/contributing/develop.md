---
title: Develop Sequill
description: Set up Sequill's code on your computer to fix bugs, add features or build installers. Sequill is built with Electron, TypeScript and React.
sidebar:
  order: 1
---

## Prerequisites

You need:

- [Git](https://git-scm.com/downloads).
- [Node.js](https://nodejs.org/en/download) 22.13 or later.
- [npm](https://docs.npmjs.com/try-the-latest-stable-version-of-npm) 11.9.0.

## Clone and install

1. Clone the repository and open its folder:

   ```sh
   git clone https://github.com/faishasj/sequill.git
   cd sequill
   ```

2. Install the dependencies:

   ```sh
   npm install
   ```

## Run locally

```sh
npm start
```

This builds the app in development mode and opens it. Changes to the editor's code update the open window when you save them. Changes to the main process (`src/index.ts`, `src/preload.ts`) need the app restarted: type `rs` in the terminal running `npm start` and press <kbd>Enter</kbd>.

## Testing and linting

```sh
npm test
npm run lint
```

- `npm test` runs the Jest suite in `src/__tests__/`, which mirrors the folders under `src/`. To run some of the tests, pass part of a file's path, for example `npm test -- engine`.
- `npm run lint` runs ESLint over the TypeScript. It fails on English written straight into a component, since every label goes through a translation (see [Translate Sequill](/docs/contributing/translate/)).

## Build installers

```sh
npm run make
```

This packages the app and builds installers for the system you run it on, into `out/make`: a `.dmg` and a `.zip` on macOS, a `Setup.exe` on Windows, and `.deb` and `.rpm` packages on Linux. `npm run package` creates the packaged app in `out` without building an installer.

## Project structure

The app's code is organised under `src/`:

| Folder or file | Holds |
| --- | --- |
| `index.ts`, `preload.ts` | The main process: windows, menus, files and dialogs. The preload script provides the only interface between the main process and the editor. |
| `app.tsx`, `renderer.ts` | The editor's entry point. |
| `features/story-editor/` | The editor itself: canvas, inspector, Explorer, Assets, Run tab, Problems, Export and Story settings. |
| `features/main-menu/`, `features/new-story/`, `features/settings/`, `features/commands/` | The welcome screen, the New story and Settings dialogs, and the commands, shortcuts and palette. |
| `features/about/`, `features/licenses/` | The About dialog and the third-party licences. |
| `store/` | The app's state, in Zustand slices. Every change to a story goes through an undoable command. |
| `models/` | Type definitions for nodes, paths, variables, conditions and actions. |
| `lib/` | The story player, shared by the Run tab and exports: the engine, expressions, the story page and the script API. |
| `utils/` | Pure functions, from Problems' checks to the export compiler. |
| `ui/` | Shared components and the pixel icons. |
| `themes/`, `examples/` | The built-in themes and their example stories. |
| `i18n/` | The editor's messages, in every language it ships in. |
