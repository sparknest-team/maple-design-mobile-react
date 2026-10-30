import { readFile, access, mkdtemp, writeFile, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { createRequire } from "node:module";
import { build } from "vite";
const folder = path.resolve("packages/maple-ui");
const pkg = JSON.parse(
  await readFile(path.join(folder, "package.json"), "utf8"),
);
for (const condition of Object.values(pkg.exports)) {
  for (const file of typeof condition === "string"
    ? [condition]
    : Object.values(condition))
    await access(path.join(folder, file));
}
if (
  pkg.dependencies &&
  Object.values(pkg.dependencies).some((v) => v.startsWith("workspace:"))
)
  throw new Error("Unpublished workspace dependency");
const require = createRequire(import.meta.url);
const library = require(path.join(folder, "es/index.cjs"));
if (
  !library.Button ||
  !library.ButtonGroup ||
  !library.Input ||
  !library.InputPassword ||
  !library.InputGroup
)
  throw new Error("Missing CJS exports");
const { renderToString } = require("react-dom/server");
const { createElement } = require("react");
const ssr = renderToString(
  createElement(
    library.ButtonGroup,
    null,
    createElement(library.Button, { loading: true }, "SSR"),
  ),
);
const inputSsr = renderToString(
  createElement(library.Input, {
    defaultValue: "SSR input",
    placeholder: "Name",
  }),
);
if (!inputSsr.includes("SSR input")) throw new Error("Input SSR failed");
if (!ssr.includes('aria-busy="true"')) throw new Error("Node SSR failed");
const css = await readFile(path.join(folder, "es/style.css"), "utf8");
if (!css.includes("--mp-button-md-height") || !css.includes(".mp-button"))
  throw new Error("Missing platform CSS");
// Real consumer resolution through the package manifest, including explicit style imports.
const consumer = await mkdtemp(path.join(process.cwd(), ".consumer-"));
try {
  await writeFile(
    path.join(consumer, "index.html"),
    '<div id="root"></div><script type="module" src="/main.tsx"></script>',
  );
  await writeFile(
    path.join(consumer, "main.tsx"),
    `import React from 'react'; import {createRoot} from 'react-dom/client'; import {Input} from '@maple-design/react/input'; import '@maple-design/react/input/style'; createRoot(document.getElementById('root')).render(React.createElement(Input, {defaultValue: 'consumer'}));`,
  );
  const { mkdir } = await import("node:fs/promises");
  await mkdir(path.join(consumer, "node_modules/@maple-design"), {
    recursive: true,
  });
  const packed = JSON.parse(
    execFileSync(
      "pnpm",
      ["--dir", folder, "pack", "--pack-destination", consumer, "--json"],
      { encoding: "utf8" },
    ),
  );
  const installed = path.join(consumer, "node_modules/@maple-design/react");
  await mkdir(installed, { recursive: true });
  execFileSync("tar", [
    "-xzf",
    packed.filename,
    "-C",
    installed,
    "--strip-components=1",
  ]);
  await build({
    configFile: false,
    root: consumer,
    logLevel: "warn",
    build: { outDir: path.join(consumer, "dist") },
  });
  const { readdir } = await import("node:fs/promises");
  const assets = path.join(consumer, "dist/assets");
  const cssFiles = (await readdir(assets)).filter((file) =>
    file.endsWith(".css"),
  );
  const consumerCss = (
    await Promise.all(
      cssFiles.map((file) => readFile(path.join(assets, file), "utf8")),
    )
  ).join("");
  if (
    !consumerCss.includes("--mp-input-caret-color") ||
    !consumerCss.includes(".mp-input")
  )
    throw new Error("Consumer CSS was tree-shaken");
} finally {
  await rm(consumer, { recursive: true, force: true });
}
console.log("Exports, CJS, CSS and independent consumer build passed");
