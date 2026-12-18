import { DEFAULT_LOCALE, LOCALES, type Locale } from "./config";
import en from "./messages/en";
import enStories from "./stories/en";
import type { Story } from "../data/story-slots";

export { DEFAULT_LOCALE, LOCALES, type Locale };

export type MessageKey = keyof typeof en;
export type Messages = Partial<Record<MessageKey, string>>;

/** Each locale's messages; a key a locale leaves out falls back to English. */
const MESSAGES: Record<Locale, Messages> = { en };

/** Each locale's hero stories; a locale without its own shows English. */
const STORIES: Partial<Record<Locale, Story[]>> = { en: enStories };

export function toLocale(value: string | undefined): Locale {
  return value && value in LOCALES ? (value as Locale) : DEFAULT_LOCALE;
}

/** Fills {name} placeholders in a message. */
export function format(message: string, values: Record<string, string | number> = {}): string {
  return message.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? String(values[name]) : match,
  );
}

/** Splits a message into text and placeholder names, for placeholders that hold markup. */
export function formatParts(message: string): ({ text: string } | { name: string })[] {
  return message
    .split(/(\{\w+\})/)
    .filter(Boolean)
    .map((part) => (/^\{\w+\}$/.test(part) ? { name: part.slice(1, -1) } : { text: part }));
}

export function useTranslations(locale: Locale) {
  const messages = { ...en, ...MESSAGES[locale] };
  return (key: MessageKey, values?: Record<string, string | number>) =>
    format(messages[key], values);
}

export function getStories(locale: Locale): Story[] {
  return STORIES[locale] ?? enStories;
}
