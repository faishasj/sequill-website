import { story } from "../story.mjs";

/** Types `text` into the Run tab's reply field and sends it. */
async function reply(editor, text) {
  const field = editor.page.frameLocator('section[aria-label="Panel"] iframe').locator("#text");
  await field.fill(text);
  await field.press("Enter");
}

/** Opens the Export view and keeps it, down to the Export story… button. */
async function exportView(editor) {
  await editor.page.keyboard.press("Meta+E");
  await editor.page.waitForTimeout(500);
  return exportBox(editor);
}

async function exportBox(editor) {
  const aside = await editor.page.locator('aside[aria-label="Export"]').boundingBox();
  const button = await editor.page.getByRole("button", { name: "Export story…" }).boundingBox();
  return { x: aside.x, y: aside.y, width: aside.width, height: button.y + button.height + 20 - aside.y };
}

/** Run and export: run, problems, export. */
export default [
  // Run and export › The Run tab
  {
    id: "run-tab",
    async take(editor) {
      await editor.openExample("inkwell");
      await editor.run();
      await editor.panelHeight(600);
      await editor.toggle("Variables", true);
      // The stub loads no meaning model, so this reply matches the phrase exactly.
      // One reply, then the Auto node and the next node's delay, so the run has moved on and can step back.
      await reply(editor, "open the letter");
      await editor.page.waitForTimeout(3200);
      await editor.page.mouse.move(0, 450);
      return editor.panel();
    },
  },
  {
    id: "run-style",
    async take(editor) {
      await editor.openExample("spotlight");
      await editor.run();
      await editor.panelHeight(400);
      await editor.toggle("Style", true);
      await editor.page.waitForTimeout(800);
      return editor.panel();
    },
  },

  // Run and export › Problems
  {
    id: "problems-tab",
    async take(editor) {
      await editor.open(story("problems-cellar"), "The Cellar");
      await editor.page.keyboard.press("Alt+O");
      await editor.page.waitForTimeout(400);
      await editor.panelHeight(230);
      return editor.panel();
    },
  },

  // Run and export › Export
  {
    id: "export-view",
    async take(editor) {
      await editor.openExample("bitquest");
      return exportView(editor);
    },
  },
  {
    id: "export-zip",
    async take(editor) {
      await editor.openExample("bitquest");
      await exportView(editor);
      await editor.page.getByRole("button", { name: "ZIP", exact: true }).click();
      await editor.page.mouse.move(0, 450);
      await editor.page.waitForTimeout(400);
      // Only the Format field: the rest is as in export-view.
      const box = await exportBox(editor);
      const files = await editor.page.locator("#export-format-hint").boundingBox();
      return { ...box, height: files.y + files.height + 12 - box.y };
    },
  },
];
