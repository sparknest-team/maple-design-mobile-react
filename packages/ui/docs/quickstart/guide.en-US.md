Start with an existing React 18 / 19 + Vite project and render your first button with explicit subpath imports. See [Import On Demand](/en-US/guide/import-on-demand/) for automatic on-demand imports across bundlers.

## 1. Install

Ensure `react` and `react-dom` (**18.3.1+** or **19.x**) are installed, then add the UI and icon packages:

```sh
# pnpm
pnpm add @maple-design/ui-react @maple-design/icons-react

# npm
npm install @maple-design/ui-react @maple-design/icons-react

# yarn
yarn add @maple-design/ui-react @maple-design/icons-react
```

## 2. Render your first component

Import `Button` and its stylesheet in `App.tsx`:

```tsx
import { Button } from "@maple-design/ui-react/button";
import "@maple-design/ui-react/button/style";

export default function App() {
  return <Button status="primary">Confirm</Button>;
}
```

The component style entry includes the required foundation CSS variables automatically. Run your development server to inspect the button.

### Optional global reset

Component stylesheets do not reset page elements or override `body` typography and margins. To opt in to the bundled `normalize.css` baseline, import it explicitly in your application entry:

```ts
import "@maple-design/ui-react/reset.css";
```

Configure fonts, page backgrounds, and global box sizing in your application.

## 3. Automatic on-demand imports (optional)

Install `@maple-design/resolver-react` with `unplugin-auto-import` to use `Mp`-prefixed components directly in JSX across Vite, Rsbuild, Rspack, Webpack 5, and Rollup:

```sh
pnpm add -D @maple-design/resolver-react unplugin-auto-import
```

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import AutoImport from "unplugin-auto-import/vite";
import { MapleResolver } from "@maple-design/resolver-react";

export default defineConfig({
  plugins: [
    react(),
    AutoImport({ resolvers: [MapleResolver()], dts: false }),
  ],
});
```

Reference the bundled global declarations in a file included by `tsconfig.json` (for example `src/env.d.ts`):

```ts
/// <reference types="@maple-design/resolver-react/globals" />
/// <reference types="@maple-design/resolver-react/icons" />
```

## Next steps

- [Import On Demand](/en-US/guide/import-on-demand/): configure automatic imports, standalone icons, imperative services, or full stylesheets.
- [Platforms and compatibility](/en-US/guide/platform/): review Cedar vs. Maple positioning, React 18/19 SSR, and dual ESM/CJS outputs.
- [Defaults and global configuration](/en-US/guide/configuration/): customize global component defaults, overlay z-index, and ripple behavior.
- [Theme Customization](/en-US/themes/): switch built-in brand presets, dark mode, or scoped CSS variables.
