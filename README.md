# Sequill website

The landing page and documentation for Sequill, a desktop application for creating interactive fiction. The website is built with [Astro](https://astro.build/) and the documentation with [Starlight](https://starlight.astro.build/).

[Website](https://sequill.app/) · [Documentation](https://sequill.app/docs/) · [Desktop app source](https://github.com/faishasj/sequill)

## Run locally

### Prerequisites

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/en/download) 22.12 or later
- npm (included with Node.js)

The `.nvmrc` file and Netlify configuration use Node.js 22.

### Clone and run

1. Clone the repository and open its folder:

   ```sh
   git clone https://github.com/faishasj/sequill-website.git
   cd sequill-website
   ```

2. Install the dependencies from the lockfile:

   ```sh
   npm ci
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

   Open [http://localhost:4321](http://localhost:4321). The site reloads as you save changes.

### Development commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Serves the site locally with live reload |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the built site from `dist/` |
| `npm run screenshots` | Generates documentation screenshots and clips |
| `npm run astro -- <command>` | Runs an Astro CLI command |

## Project structure

| Folder or file | Holds |
| --- | --- |
| `src/components/` | Landing page components |
| `src/components/docs/` | Documentation layout and components |
| `src/content/docs/docs/` | English documentation, in Markdown and MDX, served under `/docs/` |
| `src/i18n/messages/en.ts` | English copy and interface messages |
| `src/i18n/stories/en.ts` | Stories shown in the landing page's animated graph |
| `src/styles/` | Website and documentation styles |
| `src/data/links.ts` | External links, including downloads from the desktop app's releases |
| `src/assets/docs/` | Generated screenshots and clips |
| `scripts/screenshots/` | Automated captures of the real Sequill editor |
| `astro.config.mjs` | Site configuration, documentation sidebar and language settings |
| `netlify.toml` | Production build and deployment configuration |

## Write and update documentation

Follow the [documentation style guide](docs/STYLE.md) for voice, terminology, formatting, examples and review checks. Use the desktop app's current source and behaviour as the reference for technical claims.

Documentation pages live in `src/content/docs/docs/`. Use MDX for pages that include components such as `Shot`, `Clip` or `Keys`. The sidebar is generated from the section folders and each page's `sidebar.order`.

Keep new pages as drafts (`draft: true`) until approved for publication.

### Capture screenshots and clips

The capture workflow uses the desktop app's renderer so the documentation shows the real editor. You need:

- A checkout of [Sequill](https://github.com/faishasj/sequill) with its dependencies installed. By default, the script looks for a sibling folder named `sequill`. Set `SEQUILL_APP` to the checkout's path if it is elsewhere.
- Playwright's Chromium browser. After installing the website's dependencies, run:

  ```sh
  npx playwright install chromium
  ```

Generate all captures or only those whose IDs contain a given string:

```sh
npm run screenshots
npm run screenshots -- editor-window
```

Definitions live in `scripts/screenshots/shots/` and story fixtures in `scripts/screenshots/stories/`. The workflow generates light and dark images in `src/assets/docs/shots/` and animated WebP clips with PNG fallbacks in `src/assets/docs/clips/`.

Set `SEQUILL_EDITOR_BUILD` to a directory to reuse the built renderer between capture runs. Use a fresh build when the app changes. See the [capture workflow](docs/STYLE.md#capture-workflow) for how to add captures and use them in the documentation.

## Add a language

English is the default language and has no path prefix. Other languages use their own prefix, such as `/ja/` and `/ja/docs/`.

1. Add the locale to `LOCALES` in `src/i18n/config.ts`.
2. Translate the messages in a new `src/i18n/messages/<locale>.ts` and register them in `MESSAGES` in `src/i18n/index.ts`. Missing messages use the English text.
3. To translate the landing page's animated stories, add `src/i18n/stories/<locale>.ts` and register it in `STORIES` in the same file. Otherwise, the English stories are used.
4. Translate the documentation under `src/content/docs/<locale>/docs/`, mirroring the English files. Pages not yet translated show in English.
5. Add any overrides for Starlight's interface messages in `src/content/i18n/<locale>.json`.

## Check changes and build

Before committing changes, build the site and preview the result:

```sh
npm run build
npm run preview
```

Check the changed pages and their links, including narrow and wide layouts, light and dark appearance, and reduced motion for animations and clips. For documentation changes, follow the [review checklist](docs/STYLE.md#review-checklist).

Netlify builds the site with `npm run build` and publishes the `dist/` directory, as configured in `netlify.toml`.
