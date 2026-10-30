import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
export default defineConfig({
  plugins: [react()],
  base: "./",
  resolve: {
    alias: {
      "@maple-design/shared-react": fileURLToPath(
        new URL("../maple-shared/src/index.ts", import.meta.url),
      ),
      "@maple-design/use-react": fileURLToPath(
        new URL("../maple-use/src/index.ts", import.meta.url),
      ),
    },
  },
  css: { preprocessorOptions: { less: { javascriptEnabled: true } } },
  build: { outDir: "dist" },
});
