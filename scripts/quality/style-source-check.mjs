import { readFile } from "node:fs/promises";
import path from "node:path";
import less from "less";
import uiBuild from "../../packages/ui/ui-build.config.mjs";
import { collectStyleFiles, hashStyleFiles } from "./style-files.mjs";

const styleEntry = await readFile(new URL("../../packages/ui/src/style.ts", import.meta.url), "utf8");
const componentStyles = new Set(Array.from(styleEntry.matchAll(/^import ["']\.\/(.+)\/style["'];?$/gm), match => match[1]));
for (const component of uiBuild.components) {
  if (!componentStyles.has(component)) throw new Error(`Missing component in source style entry: ${component}`);
}

// Less reports transitive imports too, including components that reuse another component's styles.
const sourceRoot = path.join(uiBuild.root, "src");
const fullBundle = await less.render(
  uiBuild.fullStyleImports.map(file => `@import ${JSON.stringify(file)};`).join("\n"),
  { filename: path.join(sourceRoot, "style/react-entry.less"), javascriptEnabled: true },
);
const included = new Set(fullBundle.imports.map(file => path.resolve(file)));
const missingFromBundle = new Set();
for (const component of uiBuild.components) {
  for (const entry of uiBuild.styleImports[component]) {
    const file = path.resolve(sourceRoot, component, "style", entry);
    if (!included.has(file)) missingFromBundle.add(path.relative(sourceRoot, file));
  }
}
if (missingFromBundle.size) {
  throw new Error(`Full CSS bundle is missing component styles: ${[...missingFromBundle].join(", ")}`);
}

const manifest = JSON.parse(
  await readFile(new URL("./style-sources.json", import.meta.url), "utf8"),
);
const expected = new Map();
for (const entry of manifest.files) {
  if (expected.has(entry.path)) throw new Error(`Duplicate style manifest entry: ${entry.path}`);
  expected.set(entry.path, entry.sha256);
}

const localPaths = await collectStyleFiles(uiBuild.root);
const localHashes = await hashStyleFiles(uiBuild.root, localPaths);

const extra = [];
const changed = [];
const missing = [];
for (const [relPath, entry] of localHashes) {
  const recorded = expected.get(relPath);
  if (!recorded) extra.push(relPath);
  else if (recorded !== entry.hash) changed.push(relPath);
}
for (const relPath of expected.keys()) {
  if (!localHashes.has(relPath)) missing.push(relPath);
}

if (extra.length || missing.length || changed.length) {
  const problems = [
    extra.length ? `Unrecorded local style files (${extra.length}): ${extra.join(", ")}` : "",
    missing.length ? `Missing manifest style files (${missing.length}): ${missing.join(", ")}` : "",
    changed.length ? `Modified style files (${changed.length}): ${changed.join(", ")}` : "",
  ].filter(Boolean).join("\n");
  throw new Error(`Style integrity check failed:\n${problems}`);
}

console.log(`Verified ${manifest.files.length} 1:1 synced React style hashes and file set`);
