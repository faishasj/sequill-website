/**
 * Every screenshot and clip in the docs, one file per docs section in shots/. A shot sets the editor
 * up through `editor` (see take.mjs) and returns what to keep: a Playwright locator, a clip rectangle,
 * or nothing for the whole window. A clip (`clip` instead of `take`) calls `frame(box, count)` to add
 * frames: it becomes a looping animated WebP at 15 frames a second, shown with <Clip>.
 * Pages show a shot with <Shot id="…" alt="…" />. Keep ids in page order, prefixed by page.
 */

import advanced from "./shots/advanced.mjs";
import contributing from "./shots/contributing.mjs";
import runAndExport from "./shots/run-and-export.mjs";
import startHere from "./shots/start-here.mjs";
import state from "./shots/state.mjs";
import structure from "./shots/structure.mjs";

export const shots = [...startHere, ...structure, ...state, ...runAndExport, ...advanced, ...contributing];

const ids = new Set();
for (const { id } of shots) {
  if (ids.has(id)) throw new Error(`Two shots share the id “${id}”.`);
  ids.add(id);
}
