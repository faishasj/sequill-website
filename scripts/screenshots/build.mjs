/**
 * Builds Sequill's editor (the desktop app's renderer) as a plain web page, from a
 * checkout of the app (faishasj/sequill), so a browser can drive it without Electron.
 * Uses the checkout's own webpack setup and dependencies; run `npm install` there first.
 */

import { existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

/** Pro icons the build can't find without a licence key draw as this free one instead. */
const STAND_IN_ICON = "pixelarticons/react/Square.js";

export async function buildEditor(desktopDir, outDir) {
  const require = createRequire(join(desktopDir, "package.json"));
  require("ts-node").register({
    transpileOnly: true,
    skipProject: true,
    compilerOptions: { module: "commonjs", moduleResolution: "node", esModuleInterop: true, ignoreDeprecations: "6.0" },
  });

  const webpack = require("webpack");
  const HtmlWebpackPlugin = require("html-webpack-plugin");
  const { rendererConfig } = require(join(desktopDir, "webpack.renderer.config.ts"));

  const icons = join(desktopDir, "node_modules/pixelarticons/react");
  const missing = (name) => !existsSync(join(icons, name));
  const standIns = { count: 0 };

  const config = {
    ...rendererConfig,
    mode: "production",
    target: "web",
    context: desktopDir,
    entry: join(desktopDir, "src/renderer.ts"),
    output: { path: outDir, filename: "index.js", publicPath: "/", clean: true },
    devtool: false,
    performance: { hints: false },
    plugins: [
      // Type checking is the app's job; it only slows this build.
      ...rendererConfig.plugins.filter((p) => p.constructor.name !== "ForkTsCheckerWebpackPlugin"),
      new HtmlWebpackPlugin({ template: join(desktopDir, "src/index.html") }),
      new webpack.NormalModuleReplacementPlugin(/^pixelarticons\/react\/[\w-]+\.js$/, (resource) => {
        const name = resource.request.split("/").pop();
        if (missing(name)) {
          standIns.count += 1;
          resource.request = STAND_IN_ICON;
        }
      }),
    ],
  };

  const stats = await new Promise((resolve, reject) =>
    webpack(config).run((error, result) => (error ? reject(error) : resolve(result))),
  );
  if (stats.hasErrors()) {
    throw new Error(stats.toString({ all: false, errors: true }));
  }
  return { standIns: standIns.count, files: readdirSync(outDir).length };
}
