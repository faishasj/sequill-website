# 🪶 Sequill website

The website for [Sequill](https://github.com/faishasj/sequill-desktop), an interactive fiction engine for the desktop: the landing page at sequill.app and the docs at sequill.app/docs. It's a static [Astro](https://astro.build) site, with the docs built on [Starlight](https://starlight.astro.build).

## 🚀 Quick start

### Dependencies

- [Node.js](https://nodejs.org) 22.12 or later

1. **Clone this repository.**
   ```bash
   git clone https://github.com/faishasj/sequill-website.git
   cd sequill-website
   ```
2. **Install the packages.**
   ```bash
   npm install
   ```
3. **Start the dev server.** It serves the site at http://localhost:4321 and reloads as you edit.
   ```bash
   npm run dev
   ```

## 📘 Usage

| Command | What it does |
| --- | --- |
| `npm run dev` | Serves the site locally with live reload |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the built site from `dist/` |

The landing page is built from the components in `src/components/`, and every piece of its text is a message in `src/i18n/messages/en.ts`. Each docs page is a Markdown file in `src/content/docs/docs/`, served at the same path under `/docs`.

### Adding a language

The site is in English, which has no path prefix. Another language gets its own prefix, such as `/ja/` and `/ja/docs/`.

1. **List it in `LOCALES`** in `src/i18n/config.ts`.
2. **Translate the messages** in a new `src/i18n/messages/<locale>.ts`, and add it to `MESSAGES` in `src/i18n/index.ts`. Any message it leaves out shows in English.
3. **Translate the hero's stories**, if you like, in `src/i18n/stories/<locale>.ts`, added to `STORIES` in the same file.
4. **Translate the docs** into `src/content/docs/<locale>/docs/`, mirroring the English files. Pages not yet translated show in English.
