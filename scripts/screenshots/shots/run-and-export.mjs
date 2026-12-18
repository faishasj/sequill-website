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
    id: "export-page",
    async take(editor) {
      const { page } = editor;
      await editor.openExample("bitquest");
      await exportView(editor);
      await page.getByRole("button", { name: "Export story…" }).click();
      await page.waitForFunction(() => window.__exported);
      const { html } = await page.evaluate(() => window.__exported);
      const dark = await page.evaluate(() => matchMedia("(prefers-color-scheme: dark)").matches);
      const chrome = dark
        ? { bar: "#2b2b2b", field: "#1c1c1c", text: "#b8b8b2", dot: "#4a4a4a", edge: "#454545" }
        : { bar: "#e8e6e1", field: "#ffffff", text: "#55554f", dot: "#c4c1b9", edge: "#b9b5ab" };
      // The exported file in a plain browser window, as a reader opens it.
      await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">
        <div id="window" style="width:1000px;border:1px solid ${chrome.edge};background:${chrome.bar};font:13px system-ui,sans-serif">
          <div style="height:40px;display:flex;align-items:center;gap:8px;padding:0 14px">
            <span style="width:11px;height:11px;border-radius:50%;background:${chrome.dot}"></span>
            <span style="width:11px;height:11px;border-radius:50%;background:${chrome.dot}"></span>
            <span style="width:11px;height:11px;border-radius:50%;background:${chrome.dot}"></span>
            <span style="margin-left:16px;flex:1;height:24px;display:flex;align-items:center;padding:0 12px;border-radius:6px;background:${chrome.field};color:${chrome.text}">Dungeon of DOOM.EXE.html</span>
          </div>
          <iframe id="story" style="display:block;width:1000px;height:520px;border:0;background:#fff"></iframe>
        </div></body></html>`);
      await page.evaluate((html) => { document.getElementById("story").srcdoc = html; }, html);
      // Let the opening type out.
      await page.waitForTimeout(6000);
      return editor.around("#window", 0);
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
