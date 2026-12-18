import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { story } from "../story.mjs";

/**
 * Gives the stubbed bridge the Small meaning model, so Test reply can score replies. The model
 * comes from the sequill-desktop checkout the shots are taken from.
 */
async function provideMeaningModel(editor) {
  const desktop = resolve(process.env.SEQUILL_DESKTOP ?? join(import.meta.dirname, "../../../../sequill-desktop"));
  const base64 = readFileSync(join(desktop, "assets/models/potion-base-8M.bin")).toString("base64");
  await editor.page.evaluate((base64) => {
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const bridge = window.menuAPI;
    window.menuAPI = new Proxy(bridge, {
      get: (target, key) => (key === "readMeaningModel" ? async (id) => (id === "potion-base-8M" ? bytes : null) : target[key]),
    });
  }, base64);
}

/** The Ferry with `coins` added, as the Variables page creates it. */
const ferryWithCoins = () => {
  const ferry = story("variables-ferry");
  ferry.variables.push({ id: "v-coins", name: "coins", type: "NUMBER", initialValue: 3, min: 0, max: 10 });
  return ferry;
};

/** Drags the edge above the Explorer's Variables pane up by `dy` px, so the pane lists more. */
async function growVariables(editor, dy) {
  const { page } = editor;
  const handle = await page.getByLabel("Resize variables").boundingBox();
  const x = handle.x + handle.width / 2;
  const y = handle.y + handle.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y - dy, { steps: 8 });
  await page.mouse.up();
  await page.mouse.move(0, 450);
  await page.waitForTimeout(400);
}

/** The Explorer's Variables pane, from its header to the end of what it lists. */
async function variablesPane(editor) {
  return editor.page.evaluate(() => {
    const explorer = document.querySelector('aside[aria-label="Explorer"]');
    const header = [...explorer.querySelectorAll("*")].find(
      (el) => el.children.length === 0 && el.textContent.trim().toUpperCase() === "VARIABLES",
    );
    const top = header.getBoundingClientRect().top - 8;
    const box = explorer.getBoundingClientRect();
    let bottom = top;
    for (const el of explorer.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.top >= top && r.bottom <= box.bottom && r.height > 0 && r.height < 200) bottom = Math.max(bottom, r.bottom);
    }
    return { x: box.left, y: top, width: box.width, height: bottom - top + 8 };
  });
}

/** Drags the inspector's left edge by `dx` px (negative widens it), so long values fit. */
async function widenInspector(editor, dx) {
  const { page } = editor;
  const handle = await page.getByLabel("Resize inspector").boundingBox();
  const x = handle.x + handle.width / 2;
  const y = handle.y + handle.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx, y, { steps: 8 });
  await page.mouse.up();
  await page.mouse.move(0, 450);
  await page.waitForTimeout(400);
}

/** The inspector from the section headed `title` down to the end of what it shows, scrolled to that section. */
async function inspectorFrom(editor, title) {
  await editor.page.evaluate((title) => {
    const aside = document.querySelector("aside[data-inspector]");
    const header = [...aside.querySelectorAll("*")].find(
      (el) => !el.closest("[role=tab]") && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim() === title),
    );
    header.closest("div").setAttribute("data-shot-from", "");
    header.closest("div").scrollIntoView({ block: "start" });
  }, title);
  await editor.page.waitForTimeout(300);
  const box = await editor.inspector();
  const top = (await editor.page.locator("[data-shot-from]").boundingBox()).y;
  // Less the scrollbar's gutter on the right.
  return { ...box, y: top, width: box.width - 10, height: box.y + box.height - top };
}

/** State: variables, maps, conditions and actions, conditional text. */
export default [
  // State › Variables
  {
    id: "variables-new",
    async take(editor) {
      const { page } = editor;
      await editor.open(story("variables-ferry"), "The Ferry");
      await page.getByRole("button", { name: "New variable…", exact: true }).first().click();
      const form = page.getByRole("group", { name: "New variable" });
      await form.getByLabel("Type").click();
      await page.getByRole("option", { name: "Number" }).click();
      await form.getByLabel("Variable name").fill("coins");
      await form.getByLabel("Initial value").fill("3");
      await form.getByLabel("Min").fill("0");
      await form.getByLabel("Max").fill("10");
      await page.mouse.move(0, 450);
      await page.waitForTimeout(400);
      return variablesPane(editor);
    },
  },
  {
    id: "variables-built-in",
    async take(editor) {
      const { page } = editor;
      await editor.open(ferryWithCoins(), "The Ferry");
      await growVariables(editor, 260);
      await page.getByRole("button", { name: "Expand built-in variables" }).click();
      await page.mouse.move(0, 450);
      await page.waitForTimeout(400);
      return variablesPane(editor);
    },
  },
  {
    id: "variables-in-text",
    async take(editor) {
      await editor.open(ferryWithCoins(), "The Ferry");
      await editor.select("dock");
      const box = await editor.inspector();
      return { ...box, height: Math.min(box.height, 240) };
    },
  },

  // State › Maps
  {
    id: "maps-new",
    async take(editor) {
      const { page } = editor;
      const ferry = story("maps-ferry");
      ferry.variables = ferry.variables.filter((v) => v.name !== "trust");
      await editor.open(ferry, "The Ferry");
      await page.getByRole("button", { name: "New variable…", exact: true }).first().click();
      const form = page.getByRole("group", { name: "New variable" });
      await form.getByLabel("Type").click();
      await page.getByRole("option", { name: "Map" }).click();
      await form.getByLabel("Variable name").fill("trust");
      await form.getByLabel("Value type").click();
      await page.getByRole("option", { name: "Number values" }).click();
      await form.getByLabel("Initial entries").fill("alice: 2; bob: 0");
      await page.mouse.move(0, 450);
      await page.waitForTimeout(400);
      return variablesPane(editor);
    },
  },
  {
    id: "maps-in-text",
    async take(editor) {
      await editor.open(story("maps-ferry"), "The Ferry");
      await editor.select("harbour");
      const box = await editor.inspector();
      return { ...box, height: Math.min(box.height, 240) };
    },
  },
  {
    id: "maps-actions",
    async take(editor) {
      await editor.open(story("maps-ferry"), "The Ferry");
      await editor.select("harbour");
      await widenInspector(editor, -120);
      await editor.inspectorTab("Actions");
      // On enter only: On exit is empty.
      const box = await editor.inspector();
      return { ...box, height: Math.min(box.height, 336) };
    },
  },

  // State › Conditions and actions
  {
    id: "conditions-paths",
    async take(editor) {
      await editor.open(story("conditions-ferry"), "The Ferry");
      await editor.select("dock");
      await widenInspector(editor, -160);
      await editor.inspectorTab("Paths");
      return inspectorFrom(editor, "Paths");
    },
  },
  {
    id: "conditions-canvas",
    async take(editor) {
      await editor.open(story("conditions-ferry"), "The Ferry");
      await editor.deselect();
      const nodes = ".react-flow__node";
      const canvas = await editor.canvas();
      const box = await editor.around(nodes, 0);
      await editor.pan(canvas.x + canvas.width / 2 - (box.x + box.width / 2), canvas.y + canvas.height / 2 - (box.y + box.height / 2));
      const around = await editor.around(nodes, 32);
      const x = Math.max(around.x, canvas.x + 2);
      const y = Math.max(around.y, canvas.y + 2);
      return { x, y, width: Math.min(around.x + around.width, canvas.x + canvas.width - 2) - x, height: Math.min(around.y + around.height, canvas.y + canvas.height - 2) - y };
    },
  },
  {
    id: "conditions-reorder",
    async clip(editor, frame) {
      const { page } = editor;
      await editor.open(story("conditions-ferry"), "The Ferry");
      await editor.select("dock");
      await widenInspector(editor, -160);
      await editor.inspectorTab("Paths");
      const box = await inspectorFrom(editor, "Paths");
      const handle = await page.getByLabel("Reorder path 3").boundingBox();
      const first = await page.getByLabel("Reorder path 1").boundingBox();
      const from = { x: handle.x + handle.width / 2, y: handle.y + handle.height / 2 };
      const to = { x: from.x, y: first.y + first.height / 2 - 6 };
      const rest = { x: from.x + 160, y: from.y + 30 };
      await editor.showPointer();
      await page.mouse.move(rest.x, rest.y);
      await frame(box, 8);
      await editor.glide(rest, from, { steps: 10, onStep: () => frame(box) });
      await frame(box, 4);
      // The list starts a drag once the pointer has moved a few pixels while pressed.
      await page.mouse.down();
      await page.mouse.move(from.x, from.y - 6, { steps: 3 });
      await page.waitForTimeout(150);
      await editor.glide({ x: from.x, y: from.y - 6 }, to, { steps: 24, onStep: () => frame(box) });
      await frame(box, 4);
      await page.mouse.up();
      for (let i = 0; i < 8; i += 1) {
        await page.waitForTimeout(40);
        await frame(box);
      }
      await editor.glide(to, rest, { steps: 10, onStep: () => frame(box) });
      await frame(box, 30);
    },
  },
  {
    id: "conditions-actions",
    async take(editor) {
      await editor.open(story("conditions-ferry"), "The Ferry");
      await editor.select("crossing");
      await widenInspector(editor, -200);
      await editor.inspectorTab("Actions");
      // On enter only: On exit is empty.
      const box = await editor.inspector();
      return { ...box, height: Math.min(box.height, 446) };
    },
  },
  {
    id: "conditions-meaning",
    async take(editor) {
      const { page } = editor;
      await provideMeaningModel(editor);
      await editor.open(story("meaning-ferry"), "The Ferry");
      await editor.select("start");
      await widenInspector(editor, -160);
      await editor.inspectorTab("Paths");
      await page.locator("#node-test-reply").fill("row me across to the island");
      await page.locator("#node-test-reply-hint[role=list]").waitFor();
      await page.mouse.move(0, 450);
      await page.waitForTimeout(400);
      const box = await inspectorFrom(editor, "Reply matching");
      const list = await page.locator("#node-test-reply-hint").boundingBox();
      return { ...box, height: list.y + list.height + 16 - box.y };
    },
  },

  // State › Conditional text
  {
    id: "conditional-text-branches",
    async take(editor) {
      await editor.open(story("conditional-text-ferry"), "The Ferry");
      await editor.select("fog");
      const box = await editor.inspector();
      return { ...box, height: Math.min(box.height, 346) };
    },
  },
  {
    id: "conditional-text-run",
    async take(editor) {
      await editor.open(story("conditional-text-ferry"), "The Ferry");
      await editor.run();
      await editor.panelHeight(360);
      await editor.toggle("Variables", true);
      await editor.page.mouse.move(0, 450);
      await editor.page.waitForTimeout(800);
      return editor.panel();
    },
  },
  {
    id: "conditional-text-run-lantern",
    async take(editor) {
      const ferry = story("conditional-text-ferry");
      ferry.variables.find((v) => v.name === "lantern").initialValue = true;
      await editor.open(ferry, "The Ferry");
      await editor.run();
      await editor.panelHeight(360);
      await editor.toggle("Variables", true);
      await editor.page.mouse.move(0, 450);
      await editor.page.waitForTimeout(800);
      return editor.panel();
    },
  },
  {
    id: "conditional-text-popover",
    async take(editor) {
      const { page } = editor;
      await editor.open(story("conditional-text-ferry"), "The Ferry");
      await editor.select("fog");
      await page.locator("aside[data-inspector] .sq-branch-label").first().click();
      await page.mouse.move(0, 450);
      await page.waitForTimeout(500);
      const inspector = await editor.inspector();
      const popover = await page.locator(".MuiPopover-paper").boundingBox();
      const label = await page.locator("aside[data-inspector] .sq-branch-label").first().boundingBox();
      const y = label.y - 16;
      return { x: inspector.x, y, width: inspector.width, height: popover.y + popover.height + 16 - y };
    },
  },
];
