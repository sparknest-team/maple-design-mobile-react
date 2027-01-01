import AutoImport from "unplugin-auto-import/vite";
import { MapleResolver } from "../resolver/index.cjs";
import { defineConfig } from "vite";
import { demoSourceModules, emitLocalizedRouteHtml, localizedDocsPages, standaloneDemoSources } from "@sparknest/ui-doc-preview-react/vite";
import react from "@vitejs/plugin-react";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { docLanguages, localizedComponentPages, localizedGuidePages } from "./docs/doc-routes.ts";
import { documentationReference } from "./docs/reference-assets.ts";
import { standaloneSource } from "./docs/standalone-source.ts";
import { uiSourceEntries } from "./source-entries.ts";
// Lightning CSS Features.DirSelector. Preserve document direction independently of language.
const preserveDirSelector = 1 << 2;
const localPreviewRoot = fileURLToPath(new URL("../../../design-ui-react/packages/ui-doc-preview", import.meta.url));
const hasLocalPreview = existsSync(resolve(localPreviewRoot, "dist/index.js"));
// Pre-bundle dayjs together with all locale/plugin subpaths used by src/.
// In Vite 8 (Rolldown), chunk fileHash ignores chunk.exports, so discovering
// dayjs/locale/*.js lazily after dayjs leaves a stale dayjs.js missing export `t`.
const dayjsOptimizeDeps = [
  "dayjs",
  "dayjs/locale/zh-cn.js",
  "dayjs/locale/zh-tw.js",
  "dayjs/locale/zh-hk.js",
  "dayjs/locale/ja.js",
  "dayjs/locale/fa.js",
  "dayjs/plugin/advancedFormat.js",
  "dayjs/plugin/customParseFormat.js",
  "dayjs/plugin/quarterOfYear.js",
  "dayjs/plugin/utc.js",
  "dayjs/plugin/weekOfYear.js",
  "dayjs/plugin/weekYear.js",
];
const resolverIdentifiers: string[] = (
  JSON.parse(readFileSync(fileURLToPath(new URL("../resolver/registry.json", import.meta.url)), "utf8")) as [string, unknown][]
).map(([name]) => name);

export default defineConfig({
  plugins: [AutoImport({ resolvers: [MapleResolver()], include: [/\.tsx$/], dts: false }),
    react(),
    demoSourceModules(MapleResolver(), { identifiers: resolverIdentifiers }),
    standaloneDemoSources(standaloneSource, { query: "?standalone" }),
    localizedDocsPages({
      languages: docLanguages,
      componentPaths: localizedComponentPages,
      guidePaths: localizedGuidePages,
      examplesDir: "src",
      examplesPattern: (language) => `*/example/**/*.${language}.tsx`,
      siteTitle: "Maple Design Mobile React",
    }),
    {
      name: "localized-docs-root-entries",
      generateBundle: {
        order: "post",
        handler(_options, bundle) {
          const entry = bundle["index.html"];
          if (entry?.type !== "asset" || typeof entry.source !== "string") return;
          emitLocalizedRouteHtml(
            this,
            entry.source,
            docLanguages.map((lang) => ({ path: lang, lang, title: "Maple Design Mobile React" })),
            { base: "./", prerender: false, siteTitle: "Maple Design Mobile React" },
          );
        },
      },
    },
    documentationReference(),
    uiSourceEntries,
  ],
  base: "./",
  optimizeDeps: {
    include: dayjsOptimizeDeps,
    ...(hasLocalPreview ? { exclude: ["@sparknest/ui-doc-preview-react"] } : {}),
  },
  server: {
    host: "localhost",
    port: 9994,
    ...(hasLocalPreview
      ? { fs: { allow: [fileURLToPath(new URL("../..", import.meta.url)), localPreviewRoot] } }
      : {}),
  },
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      ...(hasLocalPreview
        ? {
            "@sparknest/ui-doc-preview-react/style.css": resolve(localPreviewRoot, "src/style.css"),
            "@sparknest/ui-doc-preview-react": resolve(localPreviewRoot, "dist/index.js"),
          }
        : {}),
      "@maple-design/icons-react/style.css": fileURLToPath(new URL("../icons/style.css", import.meta.url)),
      "@maple-design/icons-react": fileURLToPath(new URL("../icons/src", import.meta.url)),
      "@maple-design/shared-react": fileURLToPath(
        new URL("../shared/src/index.ts", import.meta.url),
      ),
      "@maple-design/touch-emulator-react/core": fileURLToPath(
        new URL("../touch-emulator/core.js", import.meta.url),
      ),
      "@maple-design/touch-emulator-react": fileURLToPath(
        new URL("../touch-emulator/index.js", import.meta.url),
      ),
      "@maple-design/use-react": fileURLToPath(
        new URL("../use/src/index.ts", import.meta.url),
      ),
    },
  },
  css: { lightningcss: { exclude: preserveDirSelector }, preprocessorOptions: { less: { javascriptEnabled: true } } },
  build: {
    outDir: "dist",
    cssCodeSplit: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          minSize: 20000,
          groups: [
            { name: "vendor-react", test: /node_modules\/(?:react|react-dom|scheduler)\// },
            { name: "vendor-prism", test: /node_modules\/prism-react-renderer\// },
            { name: "vendor-docs-shell", test: /(?:@sparknest\/ui-doc-preview-react|packages\/ui-doc-preview\/)/ },
            { name: "vendor-icons", test: /packages\/icons\// },
            {
              name: "vendor-ui-core",
              test: (id) =>
                /packages\/(?:shared|use)\//.test(id) ||
                (/packages\/ui\/(?:src|es)\//.test(id) &&
                  !id.includes("__demos__") &&
                  !id.includes("/example/") &&
                  !id.includes("/examples/") &&
                  !id.includes("/docs/")),
            },
          ],
        },
      },
    },
  },
});
