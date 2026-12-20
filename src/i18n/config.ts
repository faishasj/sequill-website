/**
 * English uses the root path. Add other locales here, in messages/<locale>.ts, optional
 * stories/<locale>.ts and src/content/docs/<locale>/docs/.
 */
export const DEFAULT_LOCALE = "en";

export const LOCALES = {
  en: { label: "English", lang: "en" },
} as const satisfies Record<string, { label: string; lang: string; dir?: "rtl" | "ltr" }>;

export type Locale = keyof typeof LOCALES;

/** Starlight's locale map uses `root` for the default locale. */
export const STARLIGHT_LOCALES = Object.fromEntries(
  Object.entries(LOCALES).map(([code, locale]) => [code === DEFAULT_LOCALE ? "root" : code, locale]),
);
