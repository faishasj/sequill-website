import { readFileSync } from "node:fs";

export const story = (name) => JSON.parse(readFileSync(new URL(`./stories/${name}.json`, import.meta.url), "utf8"));
