Maple React 面向移动端 H5、混合容器与跨端触控应用，基于 React 18.3+ / React 19 构建；桌面高密度中后台场景请选择 Cedar React。

## React 与服务端渲染兼容性

- **React 版本范围**：持续兼容验证目标为 **React 18.3.1+** 与 **React 19.x**（`peerDependencies` 声明为 `^18.3.1 || ^19.0.0`）。
- **SSR 与水合（Hydration）**：组件内部使用 `React.useId` 与确定性首屏渲染逻辑，支持 `renderToString` / `renderToPipeableStream` 服务端渲染与客户端水合。
- **React Server Components（RSC）**：所有客户端交互入口顶部均带有标准 `"use client"` 指令，可在 Next.js App Router 等 RSC 架构中直接由服务端组件向客户端子树边界传递与渲染。

## 标准双格式产物规范（ESM-First）

`@maple-design/ui-react`、`@maple-design/icons-react`、`@maple-design/shared-react` 与 `@maple-design/use-react` 全部遵循统一的现代 ESM-First 双产物标准：

| 维度 | 规范约定 |
| --- | --- |
| 包模块类型 | `"type": "module"` |
| ESM 产物 | `es/**/*.js`（配对 `es/**/*.d.ts`，保留原生 `import` / `export` 供 Tree-Shaking） |
| CommonJS 产物 | `es/**/*.cjs`（配对 `es/**/*.d.cts`，供 Node CJS / Jest 等 `require()` 环境消费） |
| JavaScript 语法目标 | **ES2019**（发布前已转译可选链 `?.` 与空值合并 `??`） |
| 导出映射 | 通过标准 `package.json` `"exports"` 暴露根入口、组件子路径（`./<component>`）与按需样式入口（`./<component>/style`） |

## 现代构建工具兼容矩阵

| 构建工具 | `"exports"` 与 `"type": "module"` | 按需引入方式 | 额外模块解析配置 |
| --- | --- | --- | --- |
| **Vite 5–8+** | 原生支持 | `unplugin-auto-import/vite` + `MapleResolver` | 无需额外配置 |
| **Rsbuild / Rspack** | 原生支持 | `unplugin-auto-import/rspack` + `MapleResolver` | 无需额外配置 |
| **Webpack 5** | 原生支持 | `unplugin-auto-import/webpack` + `MapleResolver` | 无需额外配置 |
| **Next.js 14–15+** | 原生支持 | 标准子路径导入或 `webpack` 插件 | 无需额外配置 |
| **Rollup / Rolldown** | 原生支持 | `unplugin-auto-import/rollup` + `MapleResolver` | 无需额外配置 |

## 存量老项目兼容（Webpack 4）

Webpack 4 诞生于 Node `"exports"` 与 `"type": "module"` 定稿之前：它不识别 `package.json` 的 `"exports"` 子路径映射、默认 `resolve.extensions` 不包含 `.cjs`，且在遇到 `"type": "module"` 时会触发无 `fullySpecified: false` 开关的严格 ESM 校验。

存量 Webpack 4 业务工程接入时，只需在项目的 `webpack.config.js` 中合并以下模块解析与 `alias` 配置：

```js
const path = require("path");
const AutoImport = require("unplugin-auto-import/webpack");
const { MapleResolver } = require("@maple-design/resolver-react");

const uiRoot = path.dirname(require.resolve("@maple-design/ui-react/package.json"));
const iconsRoot = path.dirname(require.resolve("@maple-design/icons-react/package.json"));

module.exports = {
  resolve: {
    // 1. 补齐 .mjs / .cjs 扩展名解析
    extensions: [".mjs", ".js", ".cjs", ".jsx", ".ts", ".tsx", ".json"],
    // 2. 为不支持 package.json "exports" 的 Webpack 4 映射公开样式与组件子路径（精确样式置于前缀之前）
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
        // 3. 使用 javascript/auto 兼容 "type": "module" 包的 ESM Tree-Shaking 与 CJS 互操作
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

- **若业务依赖链中包含高于 ES2019 的第三方包**（Webpack 4 内置 Acorn 解析器不支持 `?.` / `??`），可为上述规则补充 `babel-loader`（`@babel/preset-env` 设 `modules: false`）。组件库自身产物已预编译至 ES2019。
- **CSS 现代特性边界**：构建通过不等于旧版浏览器内核具备所有现代 CSS 能力（如 `color-mix()`、`:has()`）；请在目标终端浏览器实机验证视觉表现。
