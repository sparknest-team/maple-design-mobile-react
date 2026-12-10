import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import manifest from "./package.json" with { type: "json" };

// Documentation and tests use the same source modules and React contexts.
const sourceEntries = new Map<string, string>();
for (const [subpath, target] of Object.entries(manifest.exports)) {
  if (typeof target !== "object" || !("import" in target)) continue;
  const name = manifest.name + subpath.slice(1);
  const source = target.import.default.replace("./es/", "./src/").replace(/\.js$/, ".ts");
  const filename = fileURLToPath(new URL(source, import.meta.url));
  sourceEntries.set(name, filename);
  if (subpath.endsWith("/style") && Object.hasOwn(manifest.exports, subpath + ".css")) {
    sourceEntries.set(name + ".css", filename);
  }
}

const styles = fileURLToPath(new URL("./src/style.ts", import.meta.url));
sourceEntries.set(manifest.name + "/style", styles);
sourceEntries.set(manifest.name + "/style.css", styles);

export const uiSourceEntries: Plugin = {
  name: "ui-source-entries",
  enforce: "pre",
  resolveId(id) {
    return sourceEntries.get(id);
  },
};
