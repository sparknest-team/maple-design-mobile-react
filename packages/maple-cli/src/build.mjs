import { build } from "tsup";
import less from "less";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const components = ["button", "input"];
await build({
  entry: {
    index: "src/index.ts",
    ...Object.fromEntries(
      components.map((name) => [`${name}/index`, `src/${name}/index.ts`]),
    ),
  },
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
const foundation = ["../../style/index.less", "../../loading/style/index.less"];
const imports = {
  button: [
    ...foundation,
    "../../hover/style/index.less",
    "./index.less",
    "./react.less",
  ],
  input: [
    ...foundation,
    "../../field-decorator/style/index.less",
    "./index.less",
  ],
};
for (const name of components) {
  const input = imports[name].map((file) => `@import "${file}";`).join("\n");
  const { css } = await less.render(input, {
    filename: path.resolve(`src/${name}/style/react-entry.less`),
    javascriptEnabled: true,
  });
  await mkdir(`es/${name}/style`, { recursive: true });
  await writeFile(`es/${name}/style.css`, css);
  await writeFile(`es/${name}/style/index.js`, 'import "../style.css";\n');
  await writeFile(`es/${name}/style/index.cjs`, 'require("../style.css");\n');
  await writeFile(`es/${name}/style/index.d.ts`, "export {};\n");
}
const combined = [
  "../style/index.less",
  "../loading/style/index.less",
  "../hover/style/index.less",
  "../button/style/index.less",
  "../button/style/react.less",
  "../field-decorator/style/index.less",
  "../input/style/index.less",
]
  .map((file) => `@import "${file}";`)
  .join("\n");
const { css } = await less.render(combined, {
  filename: path.resolve("src/style/react-entry.less"),
  javascriptEnabled: true,
});
await writeFile("es/style.css", css);
console.log("Library JS, declarations, full and per-component CSS built");
