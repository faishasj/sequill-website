/**
 * Every screenshot and clip in the docs. A shot sets the editor up through `editor` (see take.mjs)
 * and returns what to keep: a Playwright locator, a clip rectangle, or nothing for the whole window.
 * A clip (`clip` instead of `take`) calls `frame(box, count)` to add frames: it becomes a looping
 * animated WebP at 15 frames a second, shown with <Clip>.
 * Pages show a shot with <Shot id="…" alt="…" />. Keep ids in page order, prefixed by page.
 */

import { readFileSync } from "node:fs";

const story = (name) => JSON.parse(readFileSync(new URL(`./stories/${name}.json`, import.meta.url), "utf8"));

export const shots = [
  // Start here › Your first story
  {
    id: "first-story-theme",
    async take(editor) {
      await editor.page.evaluate(() => window.__menu.fire("onNew"));
      await editor.page.getByRole("button", { name: "Create story" }).waitFor();
      await editor.page.waitForTimeout(400);
      return editor.page.getByRole("dialog");
    },
  },
  {
    id: "first-story-new",
    async take(editor) {
      await editor.newStory();
      return editor.around(".react-flow__node", 56);
    },
  },
  {
    id: "first-story-opening",
    async clip(editor, frame) {
      await editor.newStory();
      const { page } = editor;
      const node = page.locator(".react-flow__node").first();
      // Bring the node up near the inspector's text, so the clip needn't show the empty canvas between.
      let box = await node.boundingBox();
      await editor.pan(0, 150 - box.y);
      box = await node.boundingBox();
      const title = { x: box.x + 40, y: box.y + 12 };
      const rest = { x: box.x + 40, y: box.y + box.height + 60 };
      await editor.showPointer();
      await page.mouse.move(rest.x, rest.y);
      // The inspector opens on the right without moving the canvas, so the box spans both.
      const clip = { x: box.x - 48, y: 38, width: 1440 - (box.x - 48), height: box.y + box.height + 90 - 38 };
      await frame(clip, 8);
      await editor.glide(rest, title, { steps: 10, onStep: () => frame(clip) });
      await page.mouse.click(title.x, title.y);
      await frame(clip, 6);
      // Into the Content tab: select the placeholder text and type over it.
      const field = page.locator("aside[data-inspector] [contenteditable=true]").first();
      const fieldBox = await field.boundingBox();
      const into = { x: fieldBox.x + 60, y: fieldBox.y + 14 };
      await editor.glide(title, into, { steps: 12, onStep: () => frame(clip) });
      await page.mouse.click(into.x, into.y, { clickCount: 3 });
      await page.mouse.move(into.x + 40, into.y + 90);
      await frame(clip, 8);
      const text = "A door stands at the end of the corridor. Light shows under it.";
      for (let i = 0; i < text.length; i += 1) {
        await page.keyboard.type(text[i]);
        if (i % 2 === 1 || i === text.length - 1) await frame(clip);
      }
      await page.waitForTimeout(300);
      await frame(clip, 36);
    },
  },
  {
    id: "first-story-choices",
    async take(editor) {
      await editor.open(story("first-story-choices"), "The Door");
      await editor.select("start");
      await editor.inspectorTab("Paths");
      return editor.inspector();
    },
  },
  {
    id: "first-story-connect",
    async clip(editor, frame) {
      await editor.open(story("first-story-choices"), "The Door");
      // The editor centres a new node on the canvas. Dropping the path at the centre keeps the
      // canvas still, and nothing is selected yet, so the inspector opens outside the clip.
      const canvas = await editor.canvas();
      // Its top goes where the path is dropped, so drop it a little above the middle.
      const to = { x: canvas.x + canvas.width / 2, y: canvas.y + canvas.height / 2 - 44 };
      let start = await editor.node("start");
      await editor.pan(to.x - 180 - (start.x + start.width), to.y + 10 - start.y);
      start = await editor.node("start");
      const from = await editor.port("start", "button:open");
      const box = { x: start.x - 40, y: start.y - 50, width: to.x + 136 - (start.x - 40), height: start.height + 100 };
      await editor.showPointer();
      const rest = { x: from.x - 130, y: from.y + 40 };
      await editor.page.mouse.move(rest.x, rest.y);
      await frame(box, 8);
      // The pointer glides to the port, then drags a path out to empty canvas.
      await editor.glide(rest, from, { steps: 10, onStep: () => frame(box) });
      await frame(box, 4);
      await editor.drag(from, to, { steps: 18, onStep: () => frame(box) });
      // The pointer moves off, so neither node shows its + path slot.
      await editor.page.mouse.move(to.x - 140, to.y + 170);
      for (let i = 0; i < 8; i += 1) await frame(box);
      await frame(box, 30);
    },
  },
  {
    id: "first-story-graph",
    async take(editor) {
      await editor.open(story("first-story"), "The Door");
      await editor.fit();
      return editor.around(".react-flow__node", 48);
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
