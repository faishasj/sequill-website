export default [
  // Reference › Text formatting
  {
    id: "text-formatting-images",
    async take(editor) {
      const { page } = editor;
      await editor.openExample("bitquest");
      await editor.sidebar("Assets");
      const assets = page.locator('aside[aria-label="Assets"]');
      await assets.getByRole("button", { name: "Goblin", exact: true }).click();
      await page.mouse.move(700, 450);
      await page.waitForTimeout(400);
      const aside = await assets.boundingBox();
      const last = await assets.getByRole("button", { name: "Treasure", exact: true }).boundingBox();
      return { x: aside.x, y: aside.y, width: aside.width, height: last.y + last.height + 16 - aside.y };
    },
  },
];
