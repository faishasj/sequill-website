import { readFileSync } from "node:fs";

/** A story file from scripts/screenshots/stories/. */
export const story = (name) => JSON.parse(readFileSync(new URL(`./stories/${name}.json`, import.meta.url), "utf8"));
