import { defineConfig } from "tsdown";
export default defineConfig({
  entry: ["src/index.ts", "src/icon-*.tsx"],
  format: ["esm", "cjs"],
  dts: true,
  platform: "neutral",
  logLevel: "warn",
  tsconfig: "../../tsconfig.json",
});
