import { story } from "../story.mjs";

/** Opens the Run tab at `height` px with one side pane showing, `width` px wide. */
async function runWithPane(editor, pane, height, width) {
  await editor.run();
  await editor.panelHeight(height);
  await editor.toggle(pane, true);
  if (width) {
    const { page } = editor;
    const handle = await page.getByLabel("Resize side pane").boundingBox();
    const x = handle.x + handle.width / 2;
    const y = handle.y + handle.height / 2;
    // The pane ends at the window's right edge, so its width is what's right of the handle.
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(1440 - width, y, { steps: 8 });
    await page.mouse.up();
    await page.mouse.move(0, 450);
  }
  await editor.page.waitForTimeout(800);
}

/** The Run tab's side pane under the tab strip, from its resize handle to the panel's right edge. */
async function sidePane(editor) {
  const panel = await editor.panel().boundingBox();
  const handle = await editor.page.getByLabel("Resize side pane").boundingBox();
  const x = handle.x + handle.width;
  return { x, y: handle.y, width: panel.x + panel.width - x, height: panel.y + panel.height - handle.y };
}

/** Advanced: custom CSS, style hooks, scripts. */
export default [
  // Advanced › Custom CSS
  {
    id: "custom-css-group-chat-before",
    async take(editor) {
      // The same story and size as the next shot, without its custom CSS.
      const { customCss, ...plain } = story("custom-css-group-chat");
      await editor.open(plain, "The lake");
      await runWithPane(editor, "Style", 600, 520);
      await editor.page.frameLocator("iframe").getByRole("button", { name: "I'll pick you up" }).click();
      await editor.page.mouse.move(0, 450);
      await editor.page.waitForTimeout(800);
      return editor.around('section[aria-label="Panel"] iframe', 0);
    },
  },
  {
    id: "custom-css-group-chat",
    async take(editor) {
      await editor.open(story("custom-css-group-chat"), "The lake");
      await runWithPane(editor, "Style", 600, 520);
      // Reply as the reader, so the run shows their bubble and the answer after it.
      await editor.page.frameLocator("iframe").getByRole("button", { name: "I'll pick you up" }).click();
      await editor.page.mouse.move(0, 450);
      await editor.page.waitForTimeout(800);
      return editor.panel();
    },
  },
  {
    id: "custom-css-hooks",
    async take(editor) {
      await editor.open(story("custom-css-keeper"), "The Keeper");
      await runWithPane(editor, "Style", 560, 560);
      await editor.toggle("Hooks", true);
      return sidePane(editor);
    },
  },

  // Advanced › Style hooks
  {
    id: "style-hooks-properties",
    async take(editor) {
      await editor.openExample("spotlight");
      await editor.select("spotlight-n7");
      await editor.inspectorTab("Properties");
      return editor.inspector();
    },
  },
  {
    id: "style-hooks-tag",
    async take(editor) {
      await editor.openExample("spotlight");
      await editor.select("spotlight-n1");
      await editor.inspectorTab("Content");
      const { page } = editor;
      const line = page.locator("aside[data-inspector] [contenteditable=true]").getByText("State your character");
      await line.click({ clickCount: 3 });
      await page.getByRole("button", { name: "Tag", exact: true }).click();
      await page.waitForTimeout(500);
      // Down to the tagged line under the popover, not the empty editor below it.
      const aside = await page.locator("aside[data-inspector]").boundingBox();
      const text = await line.boundingBox();
      const popover = await page.locator(".MuiPopover-paper").boundingBox();
      const bottom = Math.max(text.y + text.height, popover.y + popover.height) + 32;
      return { x: aside.x, y: aside.y, width: aside.width, height: bottom - aside.y };
    },
  },

  // Advanced › Scripts
  {
    id: "scripts-pane",
    async take(editor) {
      await editor.openExample("bitquest");
      await runWithPane(editor, "Script", 660, 680);
      return editor.panel();
    },
  },
  {
    id: "scripts-condition",
    async take(editor) {
      await editor.openExample("bitquest");
      // The node is off screen at first: fit the graph so it can be clicked.
      await editor.fit();
      await editor.select("bitquest-n7");
      await editor.inspectorTab("Content");
      await editor.page.mouse.move(0, 450);
      // The first conditional: its two branches and their text.
      const box = await editor.page.locator("aside[data-inspector] .sq-conditional").first().boundingBox();
      return { x: box.x - 16, y: box.y - 16, width: box.width + 32, height: box.height + 32 };
    },
  },
];
