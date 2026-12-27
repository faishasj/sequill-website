/**
 * One file per docs section. Shots return a locator, crop rectangle or nothing (whole window). Clips
 * call `frame(box, count)` at 15 fps. Reference shot/clip IDs with `<Shot>`/`<Clip>`; keep IDs prefixed
 * by page.
 */

import advanced from "./shots/advanced.mjs";
import contributing from "./shots/contributing.mjs";
import reference from "./shots/reference.mjs";
import runAndExport from "./shots/run-and-export.mjs";
import startHere from "./shots/start-here.mjs";
import state from "./shots/state.mjs";
import structure from "./shots/structure.mjs";

export const shots = [...startHere, ...structure, ...state, ...runAndExport, ...advanced, ...reference, ...contributing];

const ids = new Set();
for (const { id } of shots) {
  if (ids.has(id)) throw new Error(`Two shots share the id “${id}”.`);
  ids.add(id);
}
