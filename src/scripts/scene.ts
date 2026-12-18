/**
 * Small looping animations for the landing page's pictures. A scene is an
 * async function that steps through states with `clock.wait`; its clock only
 * runs while the picture is on screen and the tab is visible, so a scene
 * starts when it's scrolled to and picks up where it left off. Readers who
 * prefer reduced motion never start one, so they see the markup as written:
 * every picture's final state.
 */
export interface Clock {
  wait(ms: number): Promise<void>;
}

export function startScene(root: HTMLElement, scene: (clock: Clock) => Promise<void>) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let now = 0;
  let last = performance.now();
  let onScreen = false;
  let waiters: { until: number; resolve: () => void }[] = [];

  const clock: Clock = {
    wait: (ms) => new Promise((resolve) => waiters.push({ until: now + ms, resolve })),
  };

  new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting), {
    threshold: 0.3,
  }).observe(root);

  setInterval(() => {
    const time = performance.now();
    if (onScreen && !document.hidden) now += time - last;
    last = time;
    const due = waiters.filter((waiter) => waiter.until <= now);
    if (due.length === 0) return;
    waiters = waiters.filter((waiter) => waiter.until > now);
    for (const waiter of due) waiter.resolve();
  }, 16);

  root.dataset.animated = "";
  void scene(clock);
}

/** The elements of `root` marked `data-part="<name>"`. */
export function parts(root: HTMLElement) {
  return (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
}

export const show = (...elements: HTMLElement[]) =>
  elements.forEach((el) => el.classList.remove("is-hidden"));

export const hide = (...elements: HTMLElement[]) =>
  elements.forEach((el) => el.classList.add("is-hidden"));

/** Empties an element, keeping its text to type back in. */
export function clear(el: HTMLElement) {
  el.dataset.text ??= el.textContent ?? "";
  el.textContent = "";
}

/** Types an element's text back in, a character every `perChar` ms, with a caret. */
export async function type(el: HTMLElement, clock: Clock, perChar = 30) {
  const text = (el.dataset.text ??= el.textContent ?? "");
  const caret = document.createElement("span");
  caret.className = "caret";
  show(el);
  for (let i = 0; i <= text.length; i++) {
    el.textContent = text.slice(0, i);
    el.append(caret);
    await clock.wait(perChar);
  }
  caret.remove();
}

/** Fades a scene out, resets it while hidden and fades it back in. */
export async function fadeReset(root: HTMLElement, clock: Clock, reset: () => void) {
  root.classList.add("is-fading");
  await clock.wait(400);
  reset();
  root.classList.remove("is-fading");
}
