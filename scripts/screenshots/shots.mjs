/**
 * Every screenshot in the docs. A shot sets the editor up through `editor` (see take.mjs)
 * and returns what to keep: a Playwright locator, a clip rectangle, or nothing for the whole window.
 * Pages show a shot with <Shot id="…" alt="…" />. Keep ids in page order, prefixed by page.
 */

import { readFileSync } from "node:fs";

const story = (name) => JSON.parse(readFileSync(new URL(`./stories/${name}.json`, import.meta.url), "utf8"));

export const shots = [
  // Start here › Your first story
  {
    id: "first-story-new",
    async take(editor) {
      await editor.newStory();
      return editor.around(".react-flow__node", 56);
    },
  },
  {
    id: "first-story-choices",
    async take(editor) {
      await editor.open(story("first-story"), "The Door");
      await editor.select("start");
      await editor.inspectorTab("Paths");
      return editor.inspector();
    },
  },
  {
    id: "first-story-run",
    async take(editor) {
      await editor.open(story("first-story"), "The Door");
      await editor.run();
      await editor.panelHeight(380);
      await editor.toggle("Variables", false);
      return editor.panel();
    },
  },

  // Start here › The editor at a glance
  {
    id: "editor-window",
    async take(editor) {
      await editor.openExample("inkwell");
      await editor.select("inkwell-n1");
      await editor.run();
      await editor.panelHeight(340);
      await editor.fit();
      return null;
    },
  },
];
