/** Production builds hide the pseudo-locale toggle; stub the launch locale instead. */
async function pseudoLocale(page) {
  await page.addInitScript(() => {
    const bridge = window.menuAPI;
    window.menuAPI = new Proxy(bridge, {
      get: (target, key) =>
        key === "getLanguageInfo" ? async () => ({ locale: "en-XA", systemLanguages: ["en-US"] }) : target[key],
    });
  });
  await page.reload();
  await page.waitForFunction(() => document.body.innerText.includes("ŔÉÀÐÝ."), null, { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
}

export default [
  // Contributing › Translate
  {
    id: "translate-pseudo",
    async take(editor) {
      await pseudoLocale(editor.page);
      await editor.openExample("inkwell");
      await editor.select("86ebb305-e0fe-4bb3-9c67-90ceb44842bb");
      await editor.page.keyboard.press("Alt+E");
      await editor.page.waitForTimeout(400);
      const box = await editor.inspector();
      return { ...box, height: Math.min(box.height, 448) };
    },
  },
];
