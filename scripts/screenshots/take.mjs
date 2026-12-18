/**
 * Takes the docs' screenshots from the real editor, in light and dark.
 *
 *   npm run screenshots                 every shot
 *   npm run screenshots -- first-story  shots whose id contains "first-story"
 *
 * Set SEQUILL_EDITOR_BUILD to a folder to build the editor there once and reuse it.
 *
 * Needs a sequill-desktop checkout with its dependencies installed, beside this repo or at
 * SEQUILL_DESKTOP. With PIXELARTICONS_LICENSE_KEY set when it was installed, icons are the real
 * ones; without, Pro icons draw as squares. Writes src/assets/docs/shots/<id>-<mode>.png.
 */

import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

import { buildEditor } from "./build.mjs";
import { openEditor, openStory, serve } from "./editor.mjs";
import { shots } from "./shots.mjs";

const root = resolve(import.meta.dirname, "../..");
const desktopDir = resolve(process.env.SEQUILL_DESKTOP ?? join(root, "../sequill-desktop"));
const outDir = join(root, "src/assets/docs/shots");
const clipDir = join(root, "src/assets/docs/clips");
/** Clips play at this many frames a second. */
const FPS = 15;
const VIEWPORT = { width: 1440, height: 900 };
const MODES = ["light", "dark"];

/** The steps shots take, so each one reads as what a person would do. */
function editorSteps(page) {
  const settle = () => page.waitForTimeout(400);
  return {
    page,
    async newStory() {
      await page.evaluate(() => window.__menu.fire("onNew"));
      await page.getByRole("button", { name: "Create story" }).click();
      await page.waitForURL(/#\/edit/);
      // The canvas centres the start node once it has measured it.
      await page.waitForTimeout(1200);
    },
    async open(story, name) {
      await openStory(page, story, name);
    },
    async openExample(themeId) {
      await page.evaluate((id) => window.__menu.fire("onOpenExample", id), themeId);
      await page.waitForURL(/#\/edit/);
      await settle();
    },
    async select(nodeId) {
      await page.locator(`.react-flow__node[data-id="${nodeId}"]`).click({ position: { x: 20, y: 10 } });
      await settle();
    },
    async inspectorTab(name) {
      await page.locator("aside[data-inspector]").getByRole("tab", { name: new RegExp(`^${name}`, "i") }).click();
      await settle();
    },
    async run() {
      await page.keyboard.press("Meta+R");
      await page.waitForTimeout(800);
    },
    async fit() {
      await page.keyboard.press("Meta+0");
      await settle();
    },
    async toggle(label, on) {
      const button = page.getByRole("button", { name: label, exact: true });
      if ((await button.getAttribute("aria-pressed")) !== String(on)) await button.click();
      // Move off it, so its tooltip doesn't show.
      await page.mouse.move(0, VIEWPORT.height / 2);
      await settle();
    },
    /** Drags the edge above the bottom panel so the panel is `height` px tall. */
    async panelHeight(height) {
      const handle = await page.getByLabel("Resize panel").boundingBox();
      const panel = await page.locator('section[aria-label="Panel"]').boundingBox();
      const y = handle.y + handle.height / 2;
      await page.mouse.move(handle.x + handle.width / 2, y);
      await page.mouse.down();
      await page.mouse.move(handle.x + handle.width / 2, y - (height - panel.height), { steps: 8 });
      await page.mouse.up();
      await settle();
    },
    panel: () => page.locator('section[aria-label="Panel"]'),
    /** The centre of a node's port, by the port's id (`button:<choice id>` for a choice). */
    async port(nodeId, handleId) {
      const box = await page.locator(`.react-flow__node[data-id="${nodeId}"] .react-flow__handle[data-handleid="${handleId}"]`).boundingBox();
      return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    },
    /** Box of the canvas on screen. */
    canvas: () => page.locator(".react-flow").boundingBox(),
    /** A point on empty canvas, preferring the side `dx` moves away from, so a drag from it pans. */
    emptyPoint: (dx = 0) =>
      page.evaluate((dx) => {
        const box = document.querySelector(".react-flow").getBoundingClientRect();
        const xs = [];
        for (let x = box.left + 40; x < box.right - 40; x += 40) xs.push(x);
        if (dx < 0) xs.reverse();
        for (let y = box.top + 40; y < box.bottom - 40; y += 40)
          for (const x of xs) if (document.elementFromPoint(x, y)?.classList.contains("react-flow__pane")) return { x, y };
        throw new Error("No empty canvas to pan from.");
      }, dx),
    /** Clicks empty canvas, which clears the selection. */
    async deselect() {
      const point = await this.emptyPoint();
      await page.mouse.click(point.x, point.y);
      await settle();
    },
    /** Pans the canvas by dragging empty pane. */
    async pan(dx, dy) {
      const from = await this.emptyPoint(dx);
      await page.mouse.move(from.x, from.y);
      await page.mouse.down();
      await page.mouse.move(from.x + dx, from.y + dy, { steps: 10 });
      await page.mouse.up();
      await settle();
    },
    /** Box of a node on screen. */
    node: (nodeId) => page.locator(`.react-flow__node[data-id="${nodeId}"]`).boundingBox(),
    /** Drags from `from` to `to` in `steps` moves, calling `onStep` after each (a clip's frames). */
    async drag(from, to, options = {}) {
      await page.mouse.move(from.x, from.y);
      await page.mouse.down();
      await this.glide(from, to, options);
      await page.mouse.up();
    },
    /** Moves the mouse from `from` to `to` without pressing, easing in and out. */
    async glide(from, to, { steps = 20, onStep = async () => {} } = {}) {
      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
        const ease = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        await page.mouse.move(from.x + (to.x - from.x) * ease, from.y + (to.y - from.y) * ease);
        await onStep();
      }
    },
    /** Draws a pointer where the mouse is: headless screenshots leave the real one out. */
    async showPointer() {
      await page.evaluate(() => {
        const pointer = document.createElement("div");
        pointer.innerHTML =
          '<svg width="20" height="28" viewBox="0 0 20 28"><path d="M1 1v22l6-6 4 9 4-2-4-9h8z" fill="#fff" stroke="#000" stroke-width="1.5" stroke-linejoin="round"/></svg>';
        Object.assign(pointer.style, { position: "fixed", left: "-40px", top: "-40px", zIndex: 99999, pointerEvents: "none" });
        document.body.append(pointer);
        addEventListener("mousemove", (e) => Object.assign(pointer.style, { left: `${e.clientX - 1}px`, top: `${e.clientY - 1}px` }), true);
      });
    },
    /**
     * Numbers parts of the window for a shot whose text lists them: each mark puts a numbered badge
     * inside the first element matching `selector`, at a corner (`tl`, `tr`, `bl`, `br`), the
     * middle of its left (`l`) or right (`r`) edge, or its centre (`c`).
     */
    async annotate(marks) {
      await page.evaluate((marks) => {
        for (const { selector, n, at } of marks) {
          const box = document.querySelector(selector).getBoundingClientRect();
          const size = Math.min(26, box.height - 4);
          const inset = Math.min(10, (box.width - size) / 2, (box.height - size) / 2);
          const left = at.includes("r")
            ? box.right - size - inset
            : at === "c"
              ? box.left + (box.width - size) / 2
              : box.left + inset;
          const top = at.includes("t")
            ? box.top + inset
            : at.includes("b")
              ? box.bottom - size - inset
              : box.top + (box.height - size) / 2;
          const badge = document.createElement("div");
          badge.textContent = String(n);
          Object.assign(badge.style, {
            position: "fixed", left: `${left}px`, top: `${top}px`, width: `${size}px`, height: `${size}px`,
            display: "grid", placeItems: "center", boxSizing: "border-box", zIndex: 99999, pointerEvents: "none",
            background: "#f5d547", color: "#141414", border: "2px solid #141414",
            font: `700 ${Math.round(size * 0.55)}px "IBM Plex Mono", monospace`,
          });
          document.body.append(badge);
        }
      }, marks);
    },
    /** The inspector, down to the end of what it shows. */
    async inspector() {
      return page.evaluate(() => {
        const aside = document.querySelector("aside[data-inspector]");
        const box = aside.getBoundingClientRect();
        let bottom = box.top;
        for (const el of aside.querySelectorAll("*")) {
          const r = el.getBoundingClientRect();
          if (r.height > 0 && r.height < box.height * 0.9) bottom = Math.max(bottom, r.bottom);
        }
        return { x: box.left, y: box.top, width: box.width, height: Math.min(box.height, bottom - box.top + 24) };
      });
    },
    /** The box around every element matching `selector`, grown by `pad` px. */
    async around(selector, pad) {
      return page.evaluate(
        ([selector, pad]) => {
          const boxes = [...document.querySelectorAll(selector)].map((e) => e.getBoundingClientRect());
          const x = Math.min(...boxes.map((b) => b.left)) - pad;
          const y = Math.min(...boxes.map((b) => b.top)) - pad;
          const right = Math.max(...boxes.map((b) => b.right)) + pad;
          const bottom = Math.max(...boxes.map((b) => b.bottom)) + pad;
          return { x, y, width: right - x, height: bottom - y };
        },
        [selector, pad],
      );
    },
  };
}

/** An animated WebP that loops like a GIF, and its last frame as a PNG for readers who prefer reduced motion. */
async function saveClip(frames, base) {
  await mkdir(clipDir, { recursive: true });
  await sharp(frames, { join: { animated: true } })
    .webp({ quality: 82, effort: 6, loop: 0, delay: frames.map(() => Math.round(1000 / FPS)) })
    .toFile(`${base}.webp`);
  await sharp(frames[frames.length - 1]).png().toFile(`${base}.png`);
}

const filter = process.argv[2];
const chosen = shots.filter((shot) => !filter || shot.id.includes(filter));
if (chosen.length === 0) throw new Error(`No shot id contains “${filter}”.`);

// SEQUILL_EDITOR_BUILD keeps the built editor in that folder and reuses it on later runs.
const keptBuild = process.env.SEQUILL_EDITOR_BUILD;
const buildDir = keptBuild ? resolve(keptBuild) : await mkdtemp(join(tmpdir(), "sequill-editor-"));
if (keptBuild && existsSync(join(buildDir, "index.html"))) {
  console.log(`Using the editor built in ${buildDir}.`);
} else {
  console.log(`Building the editor from ${desktopDir}…`);
  await mkdir(buildDir, { recursive: true });
  const { standIns } = await buildEditor(desktopDir, buildDir);
  if (standIns > 0) console.warn(`${standIns} Pro icons are missing and draw as squares: install sequill-desktop with PIXELARTICONS_LICENSE_KEY set.`);
}

const server = await serve(buildDir);
const browser = await chromium.launch();
await mkdir(outDir, { recursive: true });
try {
  for (const shot of chosen) {
    for (const mode of MODES) {
      const page = await openEditor(browser, server.url, mode, VIEWPORT);
      const editor = editorSteps(page);
      if (shot.clip) {
        const frames = [];
        const clip = await shot.clip(editor, async (box, count = 1) => {
          const frame = await page.screenshot({ clip: box });
          for (let i = 0; i < count; i += 1) frames.push(frame);
        });
        await saveClip(frames, join(clipDir, `${shot.id}-${mode}`));
        console.log(`  ${shot.id}-${mode}.webp (${frames.length} frames)`);
        await page.close();
        continue;
      }
      const kept = await shot.take(editor);
      const path = join(outDir, `${shot.id}-${mode}.png`);
      if (kept && typeof kept.screenshot === "function") await kept.screenshot({ path });
      else await page.screenshot({ path, ...(kept && { clip: kept }) });
      await page.close();
      console.log(`  ${shot.id}-${mode}.png`);
    }
  }
} finally {
  await browser.close();
  server.close();
  if (!keptBuild) await rm(buildDir, { recursive: true, force: true });
}
