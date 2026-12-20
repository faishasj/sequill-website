import { story } from "../story.mjs";

async function runWithPane(editor, pane, height, width) {
  await editor.run();
  await editor.panelHeight(height);
  await editor.toggle(pane, true);
  if (width) {
    const { page } = editor;
    const handle = await page.getByLabel("Resize side pane").boundingBox();
    const x = handle.x + handle.width / 2;
    const y = handle.y + handle.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(1440 - width, y, { steps: 8 });
    await page.mouse.up();
    await page.mouse.move(0, 450);
  }
  await editor.page.waitForTimeout(800);
}

/** Side-pane crop below the Run tab strip. */
async function sidePane(editor) {
  const panel = await editor.panel().boundingBox();
  const handle = await editor.page.getByLabel("Resize side pane").boundingBox();
  const x = handle.x + handle.width;
  return { x, y: handle.y, width: panel.x + panel.width - x, height: panel.y + panel.height - handle.y };
}

export default [
  // Advanced › Custom CSS

  {
    id: "custom-css-group-chat",
    async take(editor) {
      await editor.open(story("custom-css-group-chat"), "The lake");
      await runWithPane(editor, "Style", 600, 520);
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
      await editor.fit();
      await editor.select("a9cf14b9-d8d8-4735-bf3d-1afe708b9352");
      await editor.inspectorTab("Properties");
      return editor.inspector();
    },
  },
  {
    id: "style-hooks-tag",
    async take(editor) {
      await editor.openExample("spotlight");
      await editor.select("c3bf4ea7-502d-40b6-90bf-46637fe69062");
      await editor.inspectorTab("Content");
      const { page } = editor;
      const line = page.locator("aside[data-inspector] [contenteditable=true]").getByText("The role is the keeper of a ferry");
      await line.click({ clickCount: 3 });
      await page.getByRole("button", { name: "Tag", exact: true }).click();
      await page.waitForTimeout(500);
      // Crop to the tagged line, excluding the empty editor below.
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
      // Fit first; the target node starts off screen.
      await editor.fit();
      await editor.select("786f9003-edfb-4cd8-b023-7d35255a9008");
      await editor.inspectorTab("Content");
      await editor.page.mouse.move(0, 450);
      const box = await editor.page.locator("aside[data-inspector] .sq-conditional").first().boundingBox();
      return { x: box.x - 16, y: box.y - 16, width: box.width + 32, height: box.height + 32 };
    },
  },
];
