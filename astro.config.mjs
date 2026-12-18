// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { STARLIGHT_LOCALES } from "./src/i18n/config.ts";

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
      customCss: [
        "@fontsource/ibm-plex-mono/400.css",
        "@fontsource/ibm-plex-mono/600.css",
        "@fontsource/ibm-plex-sans/400.css",
        "@fontsource/ibm-plex-sans/600.css",
        "./src/styles/docs.css",
      ],
    }),
  ],
});
