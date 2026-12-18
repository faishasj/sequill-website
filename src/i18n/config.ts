/**
 * The site's languages. English is the default and has no path prefix; any
 * other locale here is served under its own (/ja/, /ja/docs/), for the landing
 * page and the docs alike. To add one: list it here, add
 * messages/<locale>.ts (and stories/<locale>.ts to translate the hero's
 * stories), then its docs under src/content/docs/<locale>/docs/.
 */
export const DEFAULT_LOCALE = "en";

export const LOCALES = {
  en: { label: "English", lang: "en" },
} as const satisfies Record<string, { label: string; lang: string; dir?: "rtl" | "ltr" }>;

export type Locale = keyof typeof LOCALES;

/** The same languages as Starlight's `locales`, with the default at its root. */
export const STARLIGHT_LOCALES = Object.fromEntries(
  Object.entries(LOCALES).map(([code, locale]) => [code === DEFAULT_LOCALE ? "root" : code, locale]),
);
