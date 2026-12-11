# Maple React JSX auto-imports

[中文](README.md)

In a React project, install `@maple-design/ui-react` and add  `@maple-design/resolver-react` and `unplugin-auto-import@^21` as development dependencies. For local builds, install the UI and resolver tarballs.

## Bundler setup

Add the plugin to your existing React and CSS configuration.

**Vite** — add the plugin to your Vite config.

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import AutoImport from "unplugin-auto-import/vite";
import { MapleResolver } from "@maple-design/resolver-react";

export default defineConfig({
  plugins: [react(), AutoImport({ resolvers: [MapleResolver()], dts: false })],
});
```

**Webpack 5** — add the plugin to your Webpack config.

```js
import AutoImport from "unplugin-auto-import/webpack";
import { MapleResolver } from "@maple-design/resolver-react";

export default {
  plugins: [AutoImport({ resolvers: [MapleResolver()], dts: false })],
};
```

**Rsbuild** — register the Rspack plugin through Rsbuild.

```ts
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import AutoImport from "unplugin-auto-import/rspack";
import { MapleResolver } from "@maple-design/resolver-react";

export default defineConfig({
  plugins: [pluginReact()],
  tools: {
    rspack: { plugins: [AutoImport({ resolvers: [MapleResolver()], dts: false })] },
  },
});
```

## TypeScript and JSX

Enable the bundled declarations in a file covered by your tsconfig, such as `src/env.d.ts`.

```ts
/// <reference types="@maple-design/resolver-react/globals" />
```

Use the component directly in a page.

```tsx
export default function Example() {
  return <MpSelect placeholder="Select an option" />;
}
```

At build time, the resolver imports `MpSelect` and its styles from the Select entry. Child components such as `MpOption` share those styles. Set `importStyle: false` in the resolver options if your project already loads the full stylesheet.

For icons, install `@maple-design/icons-react` and add `/// <reference types="@maple-design/resolver-react/icons" />` to the same declaration file. You can then use `<MIconSearch />` directly.
