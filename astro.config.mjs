// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { STARLIGHT_LOCALES } from "./src/i18n/config.ts";
import en from "./src/i18n/messages/en.ts";

/** A sidebar group listing a docs folder's pages, in their `sidebar.order`. */
const group = (key, directory, collapsed = false) => ({
  label: en[key],
  collapsed,
  items: [{ autogenerate: { directory: `docs/${directory}` } }],
});

export default defineConfig({
  site: "https://sequill.app",
  integrations: [
    starlight({
      title: "Sequill docs",
      // Starlight sets up Astro's i18n routing from these, for the landing page too.
      defaultLocale: "root",
      locales: STARLIGHT_LOCALES,
      logo: {
        light: "./src/assets/mark-light.svg",
        dark: "./src/assets/mark-dark.svg",
      },
      favicon: "/favicon.svg",
      head: [{ tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } }],
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/faishasj/sequill-desktop" },
      ],
      editLink: { baseUrl: "https://github.com/faishasj/sequill-website/edit/main/" },
      sidebar: [
        group("docs.group.startHere", "start-here"),
        group("docs.group.structure", "structure"),
        group("docs.group.state", "state"),
        group("docs.group.runAndExport", "run-and-export", true),
        group("docs.group.advanced", "advanced", true),
        group("docs.group.reference", "reference", true),
        group("docs.group.contributing", "contributing", true),
      ],
      // The header, page title, footer and right-hand column, drawn as in the Docs mockup.
      components: {
        Header: "./src/components/docs/Header.astro",
        ThemeSelect: "./src/components/docs/ThemeSelect.astro",
        PageTitle: "./src/components/docs/PageTitle.astro",
        PageSidebar: "./src/components/docs/PageSidebar.astro",
        Footer: "./src/components/docs/Footer.astro",
        Pagination: "./src/components/docs/Pagination.astro",
      },
      customCss: [
        "@fontsource/ibm-plex-mono/400.css",
        "@fontsource/ibm-plex-mono/500.css",
        "@fontsource/ibm-plex-mono/600.css",
        "@fontsource/ibm-plex-sans/400.css",
        "@fontsource/ibm-plex-sans/600.css",
        "./src/styles/docs.css",
      ],
    }),
  ],
});
