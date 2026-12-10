## Install the library

### Build a local package

Check out the private `sparknest-team/design-ui-react` tools repository next to the library repository. From the library repository root, run `pnpm --dir ../design-ui-react install` to prepare the build and preview tools.

From the library repository root, run `pnpm install` and `pnpm build:lib`. Then run `cd packages/ui` and `pnpm pack` to create the installable archive.

### Add it to a React project

For an app using React and React DOM 18.3.1 or 19, run `pnpm add /path/to/maple-design-ui-react-0.1.0-alpha.0.tgz` in the app directory. Replace the example path with the archive created by `pnpm pack`.

### Configure auto-imports

Pack the resolver in the repository root, then install the development dependencies in your app.

```sh
pnpm --dir packages/resolver pack
```

```sh
pnpm add -D /path/to/maple-design-resolver-react-0.1.0-alpha.0.tgz unplugin-auto-import@^21
```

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
