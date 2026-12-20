/** Four graph nodes (a–d); T/B are title/body, 1/2 are choices on a and b. */
export const SLOTS = [
  "aT",
  "aB",
  "a1",
  "a2",
  "bT",
  "bB",
  "b1",
  "b2",
  "cT",
  "cB",
  "dT",
  "dB",
] as const;

export type Slot = (typeof SLOTS)[number];
export type Story = Record<Slot, string>;
