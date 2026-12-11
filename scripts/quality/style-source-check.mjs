import { readFile } from "node:fs/promises";
import path from "node:path";
import less from "less";
import { createHash } from "node:crypto";
import uiBuild from "../../packages/ui/ui-build.config.mjs";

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
const missing = new Set();
for (const component of uiBuild.components) {
  for (const entry of uiBuild.styleImports[component]) {
    const file = path.resolve(sourceRoot, component, "style", entry);
    if (!included.has(file)) missing.add(path.relative(sourceRoot, file));
  }
}
if (missing.size) throw new Error(`Full CSS bundle is missing component styles: ${[...missing].join(", ")}`);

const manifest = JSON.parse(
  await readFile(new URL("./style-sources.json", import.meta.url), "utf8"),
);
for (const file of manifest.files) {
  const bytes = await readFile(
    new URL(`../../packages/ui/src/${file.path}`, import.meta.url),
  );
  if (createHash("sha256").update(bytes).digest("hex") !== file.sha256)
    throw new Error(`Style source changed: ${file.path}`);
}
console.log(`Verified ${manifest.files.length} local React style baseline hashes`);
