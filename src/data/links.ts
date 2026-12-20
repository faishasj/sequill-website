/**
 * Where the site's links go outside it. Downloads point at the desktop app's
 * releases. Links within the site go through astro:i18n, so they keep the locale.
 */
export const LINKS = {
  github: "https://github.com/faishasj/sequill",
  download: "https://github.com/faishasj/sequill/releases",
  webApp: "https://write.sequill.app",
  changelog: "https://github.com/faishasj/sequill/releases",
  bug: "https://github.com/faishasj/sequill/issues/new",
  licence: "https://github.com/faishasj/sequill/blob/main/LICENSE",
};

/** Docs pages the landing page links to, relative to the locale's root. */
export const DOCS_PAGES = {
  stories: "docs/structure/nodes-and-paths/",
  editor: "docs/start-here/the-editor/",
  respond: "docs/structure/nodes-and-paths/",
  export: "docs/run-and-export/export/",
};
