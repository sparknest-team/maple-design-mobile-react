import AutoImport from "unplugin-auto-import/vite";
import { MapleResolver } from "../resolver/index.cjs";
import { defineConfig } from "vite";
import { demoSourceModules, standaloneDemoSources } from "@sparknest/ui-doc-preview-react/vite";
import react from "@vitejs/plugin-react";
import { globSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { docLanguages, localizedComponentPages, localizedGuidePages } from "./docs/doc-routes.ts";
import { documentationReference } from "./docs/reference-assets.ts";
import { standaloneSource } from "./docs/standalone-source.ts";
import { uiSourceEntries } from "./source-entries.ts";
// Lightning CSS Features.DirSelector. Preserve document direction independently of language.
const preserveDirSelector = 1 << 2;
const resolverIdentifiers: string[] = (
  JSON.parse(readFileSync(fileURLToPath(new URL("../resolver/registry.json", import.meta.url)), "utf8")) as [string, unknown][]
).map(([name]) => name);

export default defineConfig({
  plugins: [AutoImport({ resolvers: [MapleResolver()], include: [/\.tsx$/], dts: false }),
    react(),
    demoSourceModules(MapleResolver(), { identifiers: resolverIdentifiers }),
    standaloneDemoSources(standaloneSource, { query: "?standalone" }),
    {
      name: "documentation-localized-pages",
      generateBundle: {
        order: "post",
        handler(_options, bundle) {
          const entry = bundle["index.html"];
          if (entry?.type !== "asset" || typeof entry.source !== "string") {
            throw new Error("The documentation build is missing index.html");
          }
          const paths = [
            ...localizedComponentPages.map(component => "components/" + component),
            ...localizedGuidePages,
          ];
          for (const language of docLanguages) {
            const examples = new Set(globSync(`*/example/**/*.${language}.tsx`, {
              cwd: fileURLToPath(new URL("./src/", import.meta.url)),
            }).map(path => path.split(/[\\/]/, 1)[0]));
            for (const component of localizedComponentPages) {
              if (!examples.has(component)) {
                throw new Error(`Missing ${language} documentation examples for ${component}`);
              }
            }
            const localized = entry.source.replace('<html lang="zh-CN">', `<html lang="${language}">`);
            for (const path of paths) {
              const root = "../".repeat(path.split("/").length + 1);
              this.emitFile({
                type: "asset",
                fileName: `${language}/${path}/index.html`,
                source: localized.replace(/((?:src|href)=["'])\.\//g, "$1" + root),
              });
            }
          }
        },
      },
    },
    documentationReference(),
    uiSourceEntries,
  ],
  base: "./",
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@maple-design/icons-react/style.css": fileURLToPath(new URL("../icons/style.css", import.meta.url)),
      "@maple-design/icons-react": fileURLToPath(new URL("../icons/src", import.meta.url)),
      "@maple-design/shared-react": fileURLToPath(
        new URL("../shared/src/index.ts", import.meta.url),
      ),
      "@maple-design/use-react": fileURLToPath(
        new URL("../use/src/index.ts", import.meta.url),
      ),
    },
  },
  css: { lightningcss: { exclude: preserveDirSelector }, preprocessorOptions: { less: { javascriptEnabled: true } } },
  build: { outDir: "dist" },
});
