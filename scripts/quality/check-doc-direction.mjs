import { readdir, readFile } from "node:fs/promises";

const assets = new URL("../../packages/ui/dist/assets/", import.meta.url);
const styles = (await readdir(assets)).filter((name) => name.endsWith(".css"));
for (const name of styles) {
  const css = await readFile(new URL(name, assets), "utf8");
  if (css.includes(".mp-notice-bar__text--scroll:dir(rtl)")) process.exit(0);
}
throw new Error("The documentation build lost its native .mp-notice-bar__text--scroll:dir(rtl) selector");
