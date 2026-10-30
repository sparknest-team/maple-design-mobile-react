import { build } from "tsup";
import less from "less";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
await build({
  entry: { index: "src/index.ts", "button/index": "src/button/index.ts" },
  outDir: "es",
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  splitting: false,
  sourcemap: true,
  target: "es2020",
  external: ["react", "react-dom", "react/jsx-runtime"],
  noExternal: ["@maple-design/shared-react", "@maple-design/use-react"],
  banner: { js: '"use client";' },
});
const filename = path.resolve("src/button/style/react-entry.less");
const input = [
  "../../style/index.less",
  "../../loading/style/index.less",
  "../../hover/style/index.less",
  "./index.less",
  "./react.less",
]
  .map((file) => `@import "${file}";`)
  .join("\n");
const { css } = await less.render(input, { filename, javascriptEnabled: true });
await mkdir("es/button/style", { recursive: true });
await writeFile("es/style.css", css);
await writeFile("es/button/style.css", css);
await writeFile("es/button/style/index.js", 'import "../style.css";\n');
await writeFile("es/button/style/index.cjs", 'require("../style.css");\n');
await writeFile("es/button/style/index.d.ts", "export {};\n");
// Private workspace helpers are bundled; the publishable manifest has no sibling dependencies.
const pkg = JSON.parse(await readFile("package.json", "utf8"));
if (!pkg.peerDependencies.react)
  throw new Error("React must remain a peer dependency");
console.log("Library JS, declarations and platform CSS built");
