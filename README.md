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

The landing page is `src/pages/index.astro`. Each docs page is a Markdown file in `src/content/docs/docs/`, served at the same path under `/docs`.
