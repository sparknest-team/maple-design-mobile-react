Maple React targets mobile web, hybrid WebViews, and touch-first applications on React 18.3+ / React 19. For high-density desktop back-office apps, use Cedar React.

## React and SSR compatibility

- **React peer range**: Continuously verified against **React 18.3.1+** and **React 19.x** (`peerDependencies`: `^18.3.1 || ^19.0.0`).
- **SSR and hydration**: Components use `React.useId` and deterministic initial rendering for `renderToString` / `renderToPipeableStream` and client hydration.
- **React Server Components (RSC)**: Interactive entries ship with the standard `"use client"` directive at the module boundary, ready for Next.js App Router and other RSC frameworks.

## Standard ESM-first dual package format

`@maple-design/ui-react`, `@maple-design/icons-react`, `@maple-design/shared-react`, and `@maple-design/use-react` follow the same modern ESM-first dual-format contract:

| Dimension | Contract |
| --- | --- |
| Package module mode | `"type": "module"` |
| ESM output | `es/**/*.js` paired with `es/**/*.d.ts` (preserves native `import` / `export` for tree-shaking) |
| CommonJS output | `es/**/*.cjs` paired with `es/**/*.d.cts` (for Node CJS / Jest `require()` consumers) |
| JavaScript syntax target | **ES2019** (optional chaining `?.` and nullish coalescing `??` are downleveled before publish) |
| Subpath exports | Standard `package.json` `"exports"` map exposing the root entry, component subpaths (`./<component>`), and style entries (`./<component>/style`) |

## Modern bundler compatibility

| Bundler | `"exports"` & `"type": "module"` | On-demand integration | Extra module resolution config |
| --- | --- | --- | --- |
| **Vite 5–8+** | Native | `unplugin-auto-import/vite` + `MapleResolver` | None |
| **Rsbuild / Rspack** | Native | `unplugin-auto-import/rspack` + `MapleResolver` | None |
| **Webpack 5** | Native | `unplugin-auto-import/webpack` + `MapleResolver` | None |
| **Next.js 14–15+** | Native | Public subpath imports or `webpack` plugin | None |
| **Rollup / Rolldown** | Native | `unplugin-auto-import/rollup` + `MapleResolver` | None |

## Legacy Webpack 4 configuration

Webpack 4 predates Node `"exports"` and `"type": "module"`: it ignores `package.json` `"exports"`, omits `.cjs` from default `resolve.extensions`, and enforces strict ESM resolution without Webpack 5's `fullySpecified: false` option.

To integrate with an existing Webpack 4 application, merge the following resolution rules and aliases into your `webpack.config.js`:

```js
const path = require("path");
const AutoImport = require("unplugin-auto-import/webpack");
const { MapleResolver } = require("@maple-design/resolver-react");

const uiRoot = path.dirname(require.resolve("@maple-design/ui-react/package.json"));
const iconsRoot = path.dirname(require.resolve("@maple-design/icons-react/package.json"));

module.exports = {
  resolve: {
    // 1. Include .mjs and .cjs in extension resolution
    extensions: [".mjs", ".js", ".cjs", ".jsx", ".ts", ".tsx", ".json"],
    // 2. Map public styles and ESM subpaths for Webpack 4 (place exact style aliases before prefix aliases)
    alias: {
      "@maple-design/ui-react/style$": path.join(uiRoot, "es/style.css"),
      "@maple-design/ui-react/reset.css$": path.join(uiRoot, "reset/index.css"),
      "@maple-design/ui-react": path.join(uiRoot, "es"),
      "@maple-design/icons-react/style.css$": path.join(iconsRoot, "style.css"),
      "@maple-design/icons-react$": path.join(iconsRoot, "dist/index.js"),
    },
  },
  module: {
    rules: [
      {
        // 3. Use javascript/auto so Webpack 4 handles "type": "module" ESM tree-shaking and CJS interop cleanly
        test: /\.[cm]?js$/,
        include: /node_modules\/@(cedar-design|maple-design|sparknest)/,
        type: "javascript/auto",
      },
    ],
  },
  plugins: [
    AutoImport({
      resolvers: [MapleResolver()],
      dts: false,
    }),
  ],
};
```

- **Transpiling third-party dependencies above ES2019**: If other packages in `node_modules` emit untranspiled `?.` or `??`, attach `babel-loader` (`@babel/preset-env` with `modules: false`) to the rule above. Component library artifacts themselves are precompiled to ES2019.
- **Modern CSS capabilities**: Bundler compatibility does not polyfill modern CSS features such as `color-mix()` or `:has()` in legacy browser engines; always verify rendering in your target browsers.
