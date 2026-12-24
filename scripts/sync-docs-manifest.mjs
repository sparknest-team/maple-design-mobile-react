import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  parseComponentExamplesStructure,
  toManifestShape,
} from "./quality/docs-structure.mjs";

const reactRoot = path.resolve(import.meta.dirname, "..");
const manifestPath = path.join(reactRoot, "scripts/quality/docs-structure.json");
const source = path.resolve(reactRoot, "../maple-design-mobile");
const sourceSrcRoot = path.join(source, "packages/ui/src");

const entries = (await readdir(sourceSrcRoot, { withFileTypes: true }))
  .filter(entry => entry.isDirectory() && !entry.name.startsWith("_"))
  .map(entry => entry.name)
  .sort();

const components = {};

for (const id of entries) {
  let zhReadmePath = path.join(sourceSrcRoot, id, "docs/zh-CN.md");
  let enReadmePath = path.join(sourceSrcRoot, id, "docs/en-US.md");
  if (!existsSync(zhReadmePath)) {
    zhReadmePath = path.join(sourceSrcRoot, id, "README.md");
    enReadmePath = path.join(sourceSrcRoot, id, "README.en-US.md");
  }
  if (!existsSync(zhReadmePath)) continue;

  const zhParsed = parseComponentExamplesStructure(await readFile(zhReadmePath, "utf8"), { isFullReadme: true });
  const enParsed = existsSync(enReadmePath)
    ? parseComponentExamplesStructure(await readFile(enReadmePath, "utf8"), { isFullReadme: true })
    : null;

  const totalDemos = zhParsed.chapters.reduce(
    (sum, ch) => sum + ch.directDemoCount + ch.entries.reduce((acc, e) => acc + e.demoCount, 0),
    0,
  );
  if (totalDemos === 0) continue;

  components[id] = {
    zh: toManifestShape(zhParsed),
    ...(enParsed ? { en: toManifestShape(enParsed) } : {}),
  };
}

const sourceCommit = execFileSync("git", ["-C", source, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const manifest = {
  sourceRepository: "sparknest-team/maple-design-mobile",
  sourceCommit,
  note: "Offline mirror of component example chapter/demo outline structure from maple-design-mobile. Build and check:docs-structure read this React repository exclusively; sync via pnpm sync:docs-manifest.",
  pendingParity: [],
  components,
};

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Synced Maple docs structure manifest for ${Object.keys(components).length} components from ${sourceCommit.slice(0, 12)}`);
