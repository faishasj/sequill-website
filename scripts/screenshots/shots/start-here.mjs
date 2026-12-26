import { story } from "../story.mjs";

/** Shrink the Variables and Sounds panes so the example's nodes and portals all show. */
async function fitExplorer(editor) {
  await editor.growPane("sounds", -200);
  await editor.growPane("variables", -250);
}

export default [
  // Start here › Your first story
  {
    id: "first-story-theme",
    async take(editor) {
      await editor.page.evaluate(() => window.__menu.fire("onNew"));
      await editor.page.getByLabel("Title").fill("The Door");
      await editor.page.waitForTimeout(800);
      const { x, y, width, height } = await editor.page.getByRole("dialog").boundingBox();
      return { x: Math.ceil(x), y: Math.ceil(y), width: Math.floor(width), height: Math.floor(y + height) - Math.ceil(y) };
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
      // Move the node near the text field to avoid a large empty crop.
      let box = await node.boundingBox();
      await editor.pan(0, 150 - box.y);
      box = await node.boundingBox();
      const title = { x: box.x + 40, y: box.y + 12 };
      const rest = { x: box.x + 40, y: box.y + box.height + 60 };
      await editor.showPointer();
      await page.mouse.move(rest.x, rest.y);
      const clip = { x: box.x - 48, y: 38, width: 1440 - (box.x - 48), height: box.y + box.height + 90 - 38 };
      await frame(clip, 8);
      await editor.glide(rest, title, { steps: 10, onStep: () => frame(clip) });
      await page.mouse.click(title.x, title.y);
      await frame(clip, 6);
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
      // Drop near canvas centre to avoid auto-panning; the inspector opens outside the crop.
      const canvas = await editor.canvas();
      // The drop position becomes the node's top edge.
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
      await editor.glide(rest, from, { steps: 10, onStep: () => frame(box) });
      await frame(box, 4);
      await editor.drag(from, to, { steps: 18, onStep: () => frame(box) });
      // Move the pointer away to hide the nodes' path slots.
      await editor.page.mouse.move(to.x - 140, to.y + 170);
      for (let i = 0; i < 8; i += 1) await frame(box);
      await frame(box, 30);
    },
  },
  {
    id: "first-story-ending",
    async clip(editor, frame) {
      const { page } = editor;
      await editor.open(story("first-story-ending"), "The Door");
      // Fit before deselecting; right-click reopens the inspector outside the crop.
      await editor.select("start");
      await editor.fit();
      const canvas = await editor.canvas();
      const deselect = () => editor.deselect();
      await deselect();
      await page.waitForTimeout(400);
      const away = await editor.node("away");
      const target = { x: away.x + 40, y: away.y + 40 };
      // Open the menu once to measure its crop.
      await page.mouse.click(target.x, target.y, { button: "right" });
      await page.waitForTimeout(500);
      const menu = await page.getByRole("menu").boundingBox();
      await page.keyboard.press("Escape");
      await page.waitForTimeout(500);
      await deselect();
      await page.waitForTimeout(400);
      const graph = await editor.around(".react-flow__node", 40);
      const x = graph.x;
      const y = Math.min(graph.y, menu.y - 16);
      const right = Math.min(canvas.x + canvas.width, Math.max(graph.x + graph.width, menu.x + menu.width + 16));
      const bottom = Math.max(graph.y + graph.height, menu.y + menu.height + 16);
      const box = { x, y, width: right - x, height: bottom - y };
      const rest = { x: target.x - 160, y: target.y + 90 };
      await editor.showPointer();
      await page.mouse.move(rest.x, rest.y);
      await frame(box, 8);
      await editor.glide(rest, target, { steps: 10, onStep: () => frame(box) });
      await page.mouse.click(target.x, target.y, { button: "right" });
      for (let i = 0; i < 4; i += 1) await frame(box);
      await frame(box, 6);
      const item = await page.getByRole("menuitem", { name: "Mark as end" }).boundingBox();
      const pick = { x: item.x + 40, y: item.y + item.height / 2 };
      await editor.glide(target, pick, { steps: 10, onStep: () => frame(box) });
      await frame(box, 4);
      await page.mouse.click(pick.x, pick.y);
      await page.waitForTimeout(300);
      await page.mouse.move(rest.x, rest.y);
      await frame(box, 36);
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
      await fitExplorer(editor);
      await editor.select("86ebb305-e0fe-4bb3-9c67-90ceb44842bb");
      await editor.run();
      await editor.panelHeight(340);
      await editor.fit();
      // Fit can still overflow at minimum zoom; keep the start in view.
      const canvas = await editor.canvas();
      const start = await editor.node("86ebb305-e0fe-4bb3-9c67-90ceb44842bb");
      if (start.y < canvas.y + 16) await editor.pan(0, canvas.y + 16 - start.y);
      // Numbered as the page's list under the shot reads.
      await editor.annotate([
        { selector: 'nav[aria-label="Activity"]', n: 1, at: "bl" },
        { selector: 'aside[aria-label="Explorer"]', n: 2, at: "br" },
        { selector: ".react-flow", n: 3, at: "tr" },
        { selector: 'section[aria-label="Panel"]', n: 4, at: "br" },
        { selector: "aside[data-inspector]", n: 5, at: "br" },
        { selector: "footer", n: 6, at: "c" },
      ]);
      return null;
    },
  },
  {
    id: "editor-sidebar",
    async take(editor) {
      await editor.openExample("inkwell");
      await fitExplorer(editor);
      return editor.around('nav[aria-label="Activity"], aside[aria-label="Explorer"]', 0);
    },
  },
  {
    id: "editor-canvas",
    async take(editor) {
      await editor.openExample("inkwell");
      // Deselect to close the inspector before cropping the first four nodes.
      await editor.deselect();
      const canvas = await editor.canvas();
      const nodes = ["86ebb305-e0fe-4bb3-9c67-90ceb44842bb", "ea1ccfdd-ca53-4fc7-872c-985ec7a72eea", "4e580d91-ee3a-45c5-a598-3c4aa6db89a8", "fcbd2102-34e2-42fe-812e-f6dcdd4ec03d"].map((id) => `.react-flow__node[data-id="${id}"]`).join(", ");
      const box = await editor.around(nodes, 0);
      await editor.pan(canvas.x + canvas.width / 2 - (box.x + box.width / 2), canvas.y + canvas.height / 2 - (box.y + box.height / 2));
      return editor.around(nodes, 40);
    },
  },
  {
    id: "editor-inspector",
    async take(editor) {
      await editor.openExample("inkwell");
      await editor.select("86ebb305-e0fe-4bb3-9c67-90ceb44842bb");
      const box = await editor.inspector();
      return { ...box, height: Math.min(box.height, 320) };
    },
  },
  {
    id: "editor-problems",
    async take(editor) {
      await editor.open(story("first-story-ending"), "The Door");
      await editor.page.keyboard.press("Alt+O");
      await editor.page.waitForTimeout(400);
      await editor.panelHeight(150);
      return editor.panel();
    },
  },
  {
    id: "editor-palette",
    async take(editor) {
      await editor.openExample("inkwell");
      await editor.page.keyboard.press("Meta+K");
      await editor.page.waitForTimeout(400);
      return editor.page.getByRole("dialog");
    },
  },
  {
    id: "editor-settings",
    async take(editor) {
      await editor.openExample("inkwell");
      await editor.page.evaluate(() => window.__menu.fire("onOpenSettings"));
      await editor.page.waitForTimeout(500);
      await editor.page.getByRole("dialog").getByRole("tab", { name: "Defaults" }).click();
      await editor.page.waitForTimeout(300);
      return editor.page.getByRole("dialog");
    },
  },
];
