本页说明在主流现代构建工具（Vite、Rsbuild、Rspack、Webpack 5、Rollup、Next.js）中按需引入组件、图标与样式的标准做法。存量 Webpack 4 工程的模块解析兼容配置见「平台选择与兼容性」。

## 自动按需引入（推荐）

安装官方维护的 `@maple-design/resolver-react` 与 `unplugin-auto-import`。编译时只会导入页面实际使用到的组件子路径及对应 CSS，不会打包未使用的组件或图标全集。

```sh
pnpm add -D @maple-design/resolver-react unplugin-auto-import
```

> **请勿使用 `babel-plugin-import`**：早期插件通过硬拼接 `lib/<component>` 物理目录工作，会绕过 `package.json` 的标准 `"exports"` 导出表并破坏双格式类型解析。现代工程请统一使用官方 Resolver 或标准子路径导入。

### Vite

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import AutoImport from "unplugin-auto-import/vite";
import { MapleResolver } from "@maple-design/resolver-react";

export default defineConfig({
  plugins: [
    react(),
    AutoImport({
      resolvers: [MapleResolver()],
      dts: false,
    }),
  ],
});
```

### Rsbuild

```ts
// rsbuild.config.ts
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import AutoImport from "unplugin-auto-import/rspack";
import { MapleResolver } from "@maple-design/resolver-react";

export default defineConfig({
  plugins: [pluginReact()],
  tools: {
    rspack: {
      plugins: [
        AutoImport({
          resolvers: [MapleResolver()],
          dts: false,
        }),
      ],
    },
  },
});
```

### Rspack CLI

```ts
// rspack.config.mjs
import AutoImport from "unplugin-auto-import/rspack";
import { MapleResolver } from "@maple-design/resolver-react";

export default {
  plugins: [
    AutoImport({
      resolvers: [MapleResolver()],
      dts: false,
    }),
  ],
};
```

### Webpack 5

```js
// webpack.config.mjs
import AutoImport from "unplugin-auto-import/webpack";
import { MapleResolver } from "@maple-design/resolver-react";

export default {
  plugins: [
    AutoImport({
      resolvers: [MapleResolver()],
      dts: false,
    }),
  ],
};
```

### Rollup / Rolldown

```js
// rollup.config.mjs
import AutoImport from "unplugin-auto-import/rollup";
import { MapleResolver } from "@maple-design/resolver-react";

export default {
  plugins: [
    AutoImport({
      resolvers: [MapleResolver()],
      dts: false,
    }),
  ],
};
```

### Next.js（App Router）

所有交互组件构建产物顶部均已内置 `"use client"` 指令，可在 Next.js App Router 客户端组件中直接按子路径导入（或在 `next.config.mjs` 的 `webpack` 钩子中挂载 `unplugin-auto-import/webpack`）：

```tsx
"use client";

import { Button } from "@maple-design/ui-react/button";
import "@maple-design/ui-react/button/style";

export function SubmitAction() {
  return <Button status="primary">提交</Button>;
}
```

## 手动按需引入

不使用自动导入插件时，可通过包的标准 `exports` 子路径显式导入组件、独立 SVG 图标与对应样式，同样具备完整的 Tree-Shaking 效果：

```tsx
import { Button } from "@maple-design/ui-react/button";
import { IconInfoCircleFill } from "@maple-design/icons-react";
import "@maple-design/ui-react/button/style";
import "@maple-design/icons-react/style.css";

export default function SaveButton() {
  return (
    <Button status="primary">
      <IconInfoCircleFill />
      确认
    </Button>
  );
}
```

## 全量样式与全局重置

- **关闭按需样式注入**：若应用已在入口统一导入全量样式 `import "@maple-design/ui-react/style"`，可将 Resolver 设为 `MapleResolver({ importStyle: false })` 避免重复导入单组件 CSS。
- **可选浏览器样式重置**：组件 CSS 不会篡改宿主页面的 `body` 字号与外边距；如需内置的 `normalize` 重置，可在入口显式引入 `import "@maple-design/ui-react/reset.css"`。

## TypeScript 配置

启用 Resolver 自动按需时，在 `src/env.d.ts`（需包含在 `tsconfig.json` 的 `include` 中）添加一行三斜线指令即可获得全部前缀组件的 JSX 类型推导，无需生成本地 `auto-imports.d.ts`：

```ts
/// <reference types="@maple-design/resolver-react/globals" />
```
