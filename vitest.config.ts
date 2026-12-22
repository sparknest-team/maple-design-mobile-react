import AutoImport from "unplugin-auto-import/vite";
import { MapleResolver } from "./packages/resolver/index.cjs";
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
import { uiSourceEntries } from "./packages/ui/source-entries.ts";
export default defineConfig({
  plugins: [AutoImport({ resolvers: [MapleResolver()], include: [/\.tsx$/], dts: false }),uiSourceEntries],
  server: { host: "127.0.0.1" },
  resolve: {
    alias: {
      "@maple-design/icons-react/style.css": fileURLToPath(new URL("./packages/icons/style.css", import.meta.url)),
      "@maple-design/icons-react": fileURLToPath(new URL("./packages/icons/src", import.meta.url)),
      "@maple-design/shared-react": fileURLToPath(
        new URL("./packages/shared/src/index.ts", import.meta.url),
      ),
      "@maple-design/touch-emulator-react/core": fileURLToPath(
        new URL("./packages/touch-emulator/core.js", import.meta.url),
      ),
      "@maple-design/touch-emulator-react": fileURLToPath(
        new URL("./packages/touch-emulator/index.js", import.meta.url),
      ),
      "@maple-design/use-react": fileURLToPath(
        new URL("./packages/use/src/index.ts", import.meta.url),
      ),
    },
  },
  test: {
    environment: "jsdom",
    include: ["packages/**/__tests__/*.test.{ts,tsx}"],
    maxWorkers: 1,
  },
});
