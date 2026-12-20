/** Serve the renderer with a stubbed Electron bridge; menu commands run through `__menu`. */

import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

export function serve(dir) {
  const server = createServer(async (request, response) => {
    const path = normalize(decodeURIComponent(new URL(request.url, "http://x").pathname));
    const file = join(dir, path === "/" ? "index.html" : path);
    try {
      const body = await readFile(file);
      response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  return new Promise((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve({ url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() })),
  );
}

/** Stub a first launch with the supplied user data. */
function stubBridge(userData) {
  const listeners = {};
  const results = {
    fetchUserData: [userData, true],
    saveUserData: true,
    saveStory: null,
    saveStoryAs: null,
    autosaveStory: null,
    readRecovery: null,
    writeRecovery: null,
    openStoryByPath: null,
    selectImageFile: null,
    readMeaningModel: null,
    getLanguageInfo: { locale: "en-US", systemLanguages: ["en-US"] },
  };
  window.__dirname = "/";
  // Shots show macOS shortcuts, as the docs write them.
  Object.defineProperty(Navigator.prototype, "platform", { get: () => "MacIntel" });
  window.menuAPI = new Proxy(
    {},
    {
      get: (_, key) => {
        if (key === "openStory") return async () => window.__openStory ?? null;
        // Capture exports in memory instead of writing files.
        if (key === "exportStory") {
          return async (files, title) => {
            window.__exported = files;
            return { filePath: `/Stories/${title}.html` };
          };
        }
        if (key in results) return async () => results[key];
        // These IPC calls must remain synchronous: returning a Promise from a React effect breaks cleanup.
        if (/^(set|update)[A-Z]|^autosaveStoryOnClose$/.test(key)) return () => undefined;
        if (/^on[A-Z]/.test(key)) {
          return (callback) => {
            listeners[key] = callback;
            return () => delete listeners[key];
          };
        }
        return () => Promise.resolve(undefined);
      },
    },
  );
  window.__menu = { fire: (key, ...args) => listeners[key]?.(...args) };
}

export async function openStory(page, story, name) {
  await page.evaluate(
    ([storyJson, filePath]) => {
      window.__openStory = { storyJson, filePath };
      window.__menu.fire("onOpen");
    },
    [JSON.stringify(story), `/Stories/${name}.sequill`],
  );
  await page.waitForURL(/#\/edit/);
  // Wait for the canvas to measure and centre the start node.
  await page.waitForTimeout(1200);
}

export async function openEditor(browser, url, mode, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2, colorScheme: mode });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(stubBridge, { colorMode: mode, recentFiles: [] });
  await page.goto(url);
  await page
    .waitForFunction(() => document.body.innerText.includes("READY."), null, { timeout: 15000 })
    .catch(() => {
      throw new Error(`The editor didn't reach its welcome screen.\n${errors.join("\n")}`);
    });
  await page.evaluate(() => document.fonts.ready);
  return page;
}
