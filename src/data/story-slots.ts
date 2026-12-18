/**
 * The hero's story graph rewrites itself as each of these in turn. Every
 * story fills the same four nodes: a start node (a), a choice node (b), an
 * end node (c) and a text node (d), each with a title (T), body (B) and, for
 * a and b, two choices (1, 2).
 */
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
