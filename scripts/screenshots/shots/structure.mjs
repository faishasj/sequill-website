import { story } from "../story.mjs";

/** Types `text` into the Run tab's reply field and sends it. */
async function reply(editor, text) {
  const field = editor.page.frameLocator('section[aria-label="Panel"] iframe').locator("#text");
  await field.fill(text);
  await field.press("Enter");
}

/** Drags the edge left of the inspector so the inspector is `width` px wide. */
async function inspectorWidth(editor, width) {
  const { page } = editor;
  const handle = await page.getByLabel("Resize inspector").boundingBox();
  const aside = await page.locator("aside[data-inspector]").boundingBox();
  const x = handle.x + handle.width / 2;
  const y = handle.y + handle.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - (width - aside.width), y, { steps: 8 });
  await page.mouse.up();
  await page.mouse.move(0, 450);
  await page.waitForTimeout(400);
}

/** The bottom panel, cut to its top `height` px. */
async function panelTop(editor, height) {
  const box = await editor.panel().boundingBox();
  return { ...box, height: Math.min(box.height, height) };
}

/** A selector for the canvas nodes with these ids. */
const nodes = (...ids) => ids.map((id) => `.react-flow__node[data-id="${id}"]`).join(", ");

/** Closes the inspector and pans so the nodes `ids` sit in the middle of the canvas, then returns the box around them. */
async function centre(editor, ids, pad) {
  await editor.deselect();
  const canvas = await editor.canvas();
  const box = await editor.around(nodes(...ids), 0);
  await editor.pan(canvas.x + canvas.width / 2 - (box.x + box.width / 2), canvas.y + canvas.height / 2 - (box.y + box.height / 2));
  await editor.page.mouse.move(0, 450);
  await editor.page.waitForTimeout(300);
  return editor.around(nodes(...ids), pad);
}

/** Structure: nodes and paths, choices and links, forks, portals. */
export default [
  // Structure › Nodes and paths
  {
    id: "nodes-and-paths-draw",
    async clip(editor, frame) {
      const { page } = editor;
      await editor.open(story("nodes-and-paths-draw"), "The Ferry");
      const box = await centre(editor, ["start", "island"], 48);
      const slot = page.locator('.react-flow__node[data-id="start"] .graphNode__addPath');
      const start = await editor.node("start");
      const island = await editor.node("island");
      const rest = { x: start.x + start.width / 2, y: start.y + start.height + 70 };
      await editor.showPointer();
      await page.mouse.move(rest.x, rest.y);
      await frame(box, 8);
      // Onto the node, so its + path slot shows, then down to the slot.
      const over = { x: start.x + start.width - 60, y: start.y + start.height - 30 };
      await editor.glide(rest, over, { steps: 8, onStep: () => frame(box) });
      await frame(box, 4);
      const slotBox = await slot.boundingBox();
      const from = { x: slotBox.x + slotBox.width / 2, y: slotBox.y + slotBox.height / 2 };
      await editor.glide(over, from, { steps: 6, onStep: () => frame(box) });
      await frame(box, 6);
      const to = { x: island.x + 60, y: island.y + island.height / 2 };
      await editor.drag(from, to, { steps: 18, onStep: () => frame(box) });
      await page.waitForTimeout(300);
      const away = { x: island.x - 80, y: island.y + island.height + 30 };
      await editor.glide(to, away, { steps: 8, onStep: () => frame(box) });
      await frame(box, 30);
    },
  },
  {
    id: "nodes-and-paths-types",
    async take(editor) {
      await editor.open(story("nodes-and-paths-types"), "The Ferry");
      return centre(editor, ["ask", "fog", "light"], 40);
    },
  },
  {
    id: "nodes-and-paths-reply",
    async take(editor) {
      await editor.open(story("nodes-and-paths"), "The Ferry");
      await editor.select("start");
      await inspectorWidth(editor, 500);
      await editor.inspectorTab("Paths");
      return editor.inspector();
    },
  },
  {
    id: "nodes-and-paths-run",
    async take(editor) {
      await editor.open(story("nodes-and-paths"), "The Ferry");
      await editor.run();
      await editor.panelHeight(640);
      await editor.toggle("Variables", false);
      await reply(editor, "Anywhere");
      await editor.page.waitForTimeout(300);
      await reply(editor, "The island!");
      // The next node's delay, then the Auto node moves on to the ending.
      await editor.page.waitForTimeout(2500);
      await editor.page.mouse.move(0, 450);
      return panelTop(editor, 590);
    },
  },

  // Structure › Choices and links
  {
    id: "choices-and-links-type",
    async clip(editor, frame) {
      const { page } = editor;
      await editor.open(story("choices-and-links-type"), "The Ferry");
      const node = page.locator('.react-flow__node[data-id="start"]');
      let box = await node.boundingBox();
      await editor.pan(0, 150 - box.y);
      await editor.select("start");
      // Clear of the inspector, which the selection opened over the canvas.
      const aside = await page.locator("aside[data-inspector]").boundingBox();
      box = await node.boundingBox();
      await editor.pan(aside.x - 60 - (box.x + box.width), 0);
      box = await node.boundingBox();
      const clip = { x: box.x - 48, y: 38, width: 1440 - (box.x - 48), height: box.y + box.height + 80 - 38 };
      const field = page.locator("aside[data-inspector] [contenteditable=true]").first();
      const fieldBox = await field.boundingBox();
      // The end of the text: click past it on its last line.
      const text = await field.locator("p").first().boundingBox();
      const end = { x: Math.min(fieldBox.x + fieldBox.width - 12, text.x + text.width - 4), y: text.y + text.height - 10 };
      const rest = { x: end.x - 120, y: end.y + 120 };
      await editor.showPointer();
      await page.mouse.move(rest.x, rest.y);
      await frame(clip, 8);
      await editor.glide(rest, end, { steps: 10, onStep: () => frame(clip) });
      await page.mouse.click(end.x, end.y);
      await page.keyboard.press("End");
      await page.mouse.move(end.x + 40, end.y + 110);
      await frame(clip, 6);
      const typed = " You could [[board now]].";
      for (let i = 0; i < typed.length; i += 1) {
        await page.keyboard.type(typed[i]);
        if (i % 2 === 1 || i === typed.length - 1) await frame(clip);
      }
      await page.waitForTimeout(300);
      await frame(clip, 36);
    },
  },
  {
    id: "choices-and-links-paths",
    async take(editor) {
      await editor.open(story("choices-and-links"), "The Ferry");
      await editor.select("start");
      await inspectorWidth(editor, 500);
      await editor.inspectorTab("Paths");
      return editor.inspector();
    },
  },
  {
    id: "choices-and-links-run",
    async take(editor) {
      await editor.open(story("choices-and-links"), "The Ferry");
      await editor.run();
      await editor.panelHeight(420);
      await editor.toggle("Variables", false);
      await editor.page.mouse.move(0, 450);
      return panelTop(editor, 320);
    },
  },

  // Structure › Forks
  {
    id: "forks-fork",
    async take(editor) {
      await editor.open(story("forks"), "The Ferry");
      return centre(editor, ["start", "gate", "bribe", "toll", "turned"], 40);
    },
  },
  {
    id: "forks-random",
    async take(editor) {
      await editor.open(story("forks-random"), "The Ferry");
      await editor.select("weather");
      await editor.inspectorTab("Paths");
      return editor.inspector();
    },
  },

  // Structure › Portals
  {
    id: "portals-add",
    async take(editor) {
      const { page } = editor;
      await editor.open(story("portals"), "The Ferry");
      const point = await editor.emptyPoint();
      await page.mouse.click(point.x, point.y, { button: "right" });
      await page.getByRole("menuitem", { name: "Add portal…" }).click();
      await page.keyboard.type("The Harbour Inn");
      await page.waitForTimeout(400);
      return page.getByRole("dialog");
    },
  },
  {
    id: "portals-inside",
    async take(editor) {
      const { page } = editor;
      await editor.open(story("portals"), "The Ferry");
      const visit = await editor.node("visit");
      await page.mouse.dblclick(visit.x + 40, visit.y + 12);
      await page.waitForTimeout(1200);
      // The portal's nodes, just under the breadcrumb at the top of the canvas, which names the portal.
      await editor.deselect();
      const ids = nodes("anvil", "bought", "left");
      const canvas = await editor.canvas();
      const before = await editor.around(ids, 0);
      await editor.pan(canvas.x + canvas.width / 2 - (before.x + before.width / 2), canvas.y + 90 - before.y);
      await page.mouse.move(0, 450);
      await page.waitForTimeout(300);
      const box = await editor.around(ids, 40);
      return { ...box, y: canvas.y, height: box.y + box.height - canvas.y };
    },
  },
  {
    id: "portals-placed",
    async take(editor) {
      await editor.open(story("portals"), "The Ferry");
      return centre(editor, ["start", "visit", "gate"], 40);
    },
  },
  {
    id: "portals-move",
    async clip(editor, frame) {
      const { page } = editor;
      await editor.open(story("portals-move"), "The Ferry");
      await centre(editor, ["start", "anvil", "bought", "gate"], 0);
      // Select the ticket office's two nodes, then right-click one of them. The rightmost first: selecting
      // one node opens the inspector over it, and it closes again once two are selected.
      const anvil = await editor.node("anvil");
      const bought = await editor.node("bought");
      await page.mouse.click(bought.x + 40, bought.y + 12);
      await page.waitForTimeout(300);
      await page.keyboard.down("Shift");
      await page.mouse.click(anvil.x + 40, anvil.y + 12);
      await page.keyboard.up("Shift");
      await page.waitForTimeout(400);
      const graph = await editor.around(nodes("start", "anvil", "bought", "gate"), 40);
      const canvas = await editor.canvas();
      const box = { x: graph.x, y: canvas.y, width: graph.width, height: graph.y + graph.height - canvas.y };
      const target = { x: anvil.x + 60, y: anvil.y + 50 };
      const rest = { x: target.x - 100, y: target.y + 160 };
      await editor.showPointer();
      await page.mouse.move(rest.x, rest.y);
      await frame(box, 8);
      await editor.glide(rest, target, { steps: 10, onStep: () => frame(box) });
      await page.mouse.click(target.x, target.y, { button: "right" });
      await page.waitForTimeout(300);
      await frame(box, 8);
      const item = await page.getByRole("menuitem", { name: "Move to new portal…" }).boundingBox();
      const pick = { x: item.x + 40, y: item.y + item.height / 2 };
      await editor.glide(target, pick, { steps: 10, onStep: () => frame(box) });
      await frame(box, 4);
      await page.mouse.click(pick.x, pick.y);
      await page.waitForTimeout(400);
      await frame(box, 6);
      const name = "The Ticket Office";
      for (let i = 0; i < name.length; i += 1) {
        await page.keyboard.type(name[i]);
        if (i % 2 === 1 || i === name.length - 1) await frame(box);
      }
      await frame(box, 6);
      const move = await page.getByRole("button", { name: "Move", exact: true }).boundingBox();
      const press = { x: move.x + move.width / 2, y: move.y + move.height / 2 };
      await editor.glide(pick, press, { steps: 10, onStep: () => frame(box) });
      await frame(box, 4);
      await page.mouse.click(press.x, press.y);
      await page.waitForTimeout(500);
      await frame(box, 10);
      // The new portal is selected and the inspector opens over it: click empty canvas to close it.
      const start = await editor.node("start");
      const empty = { x: start.x + 60, y: start.y + start.height + 150 };
      await editor.glide(press, empty, { steps: 12, onStep: () => frame(box) });
      await page.mouse.click(empty.x, empty.y);
      await page.waitForTimeout(500);
      await frame(box, 36);
    },
  },
  {
    id: "portals-explorer",
    async take(editor) {
      const { page } = editor;
      await editor.open(story("portals"), "The Ferry");
      // The Explorer opens with each portal expanded. Keep it down to the end of Portals.
      await page.mouse.move(700, 450);
      await page.waitForTimeout(400);
      const aside = await page.locator('aside[aria-label="Explorer"]').boundingBox();
      const portals = await page.locator('aside[aria-label="Explorer"] section[aria-label="Portals"]').boundingBox();
      return { x: aside.x, y: aside.y, width: aside.width, height: portals.y + portals.height + 16 - aside.y };
    },
  },
];
