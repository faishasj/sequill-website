/**
 * Shortcuts as the app shows them (sequill-desktop `src/utils/shortcuts.ts`, `formatShortcut`):
 * written `Mod+Shift+P`, shown `⇧⌘P` on macOS (Apple's modifier order) and `Ctrl+Shift+P` elsewhere.
 * A lone modifier (`Mod`, for ⌘-click) shows as its symbol or name. Keep the two in step.
 */

const MAC_SYMBOLS: Record<string, string> = { Mod: "⌘", Shift: "⇧", Alt: "⌥" };
const PC_NAMES: Record<string, string> = { Mod: "Ctrl", Shift: "Shift", Alt: "Alt" };
const MAC_ORDER = ["Alt", "Shift", "Mod"];

export const formatShortcut = (shortcut: string, mac: boolean): string => {
  const parts = shortcut.split("+");
  // A modifier on its own, as in ⌘-click.
  if (parts.length === 1 && shortcut in MAC_SYMBOLS) return mac ? MAC_SYMBOLS[shortcut] : PC_NAMES[shortcut];
  const key = parts[parts.length - 1];
  const mods = new Set(parts.slice(0, -1));
  const label = key.length === 1 ? key.toUpperCase() : key;
  if (mac) {
    return MAC_ORDER.filter((m) => mods.has(m)).map((m) => MAC_SYMBOLS[m]).join("") + label;
  }
  return [...[...mods].map((m) => PC_NAMES[m]), label].join("+");
};

/** Readers on Apple devices see the Mac form; the app is the same on macOS. */
export const isApplePlatform = (): boolean => {
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ?? navigator.platform;
  return /mac|iphone|ipad/i.test(platform);
};
