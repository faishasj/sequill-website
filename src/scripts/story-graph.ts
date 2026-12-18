import { SLOTS, type Slot, type Story } from "../data/story-slots";

/** Each tick types STEP more characters. */
const TICK_MS = 40;
const STEP = 2;
/** Ticks a finished story stays on screen, then ticks it takes to fade out. */
const HOLD = 250;
const FADE = 18;
/** With reduced motion, stories swap whole after this many ticks. */
const REDUCED_HOLD = 300;

interface SlotView {
  text: string;
  caret: boolean;
  faded: boolean;
}

const typeTicks = (story: Story) =>
  Math.ceil(SLOTS.reduce((n, slot) => n + story[slot].length, 0) / STEP);

/** What each slot shows `tick` ticks into `story`. */
function viewAt(story: Story, tick: number, reduced: boolean): Record<Slot, SlotView> {
  const typed = typeTicks(story);
  const view = {} as Record<Slot, SlotView>;
  if (reduced || (tick >= typed && tick < typed + HOLD)) {
    for (const slot of SLOTS) view[slot] = { text: story[slot], caret: false, faded: false };
  } else if (tick < typed) {
    let left = tick * STEP;
    let caretPlaced = false;
    for (const slot of SLOTS) {
      const full = story[slot];
      const text = full.slice(0, Math.max(0, left));
      left -= full.length;
      const caret = !caretPlaced && text.length < full.length;
      if (caret) caretPlaced = true;
      view[slot] = { text, caret, faded: false };
    }
  } else {
    for (const slot of SLOTS) view[slot] = { text: story[slot], caret: false, faded: true };
  }
  return view;
}

/**
 * Types each of `stories` into the graph's `[data-slot]` elements, holds it, fades
 * it and moves to the next. Pauses while the pointer is over the graph, while
 * it's off screen and while the tab is hidden.
 */
export function startStoryGraph(root: HTMLElement, stories: Story[]) {
  if (stories.length === 0) return;
  const elements = new Map<Slot, HTMLElement[]>();
  for (const el of root.querySelectorAll<HTMLElement>("[data-slot]")) {
    const slot = el.dataset.slot as Slot;
    elements.set(slot, [...(elements.get(slot) ?? []), el]);
  }
  const shown = new Map<Slot, string>();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  // Type the first story in too, unless the reader prefers reduced motion.
  let story = 0;
  let tick = 0;
  let hovered = false;
  let visible = true;

  const render = () => {
    const view = viewAt(stories[story], tick, reducedMotion.matches);
    for (const slot of SLOTS) {
      const { text, caret, faded } = view[slot];
      const key = `${text}|${caret}|${faded}`;
      if (shown.get(slot) === key) continue;
      shown.set(slot, key);
      for (const el of elements.get(slot) ?? []) {
        el.textContent = text;
        if (caret) {
          const mark = document.createElement("span");
          mark.className = "caret";
          el.append(mark);
        }
        el.classList.toggle("is-faded", faded);
      }
    }
  };

  render();
  root.dataset.started = "";

  setInterval(() => {
    if (hovered || !visible || document.hidden) return;
    const end = reducedMotion.matches
      ? REDUCED_HOLD
      : typeTicks(stories[story]) + HOLD + FADE;
    if (tick + 1 >= end) {
      story = (story + 1) % stories.length;
      tick = 0;
    } else {
      tick += 1;
    }
    render();
  }, TICK_MS);

  root.addEventListener("pointerenter", () => (hovered = true));
  root.addEventListener("pointerleave", () => (hovered = false));
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(root);
}
