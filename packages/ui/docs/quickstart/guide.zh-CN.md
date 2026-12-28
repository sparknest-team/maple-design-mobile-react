## 安装组件库

确保项目已安装 `react` 与 `react-dom`（支持 **18.3.1+** 与 **19.x**），然后通过包管理器安装核心组件包与图标包：

```sh
pnpm add @maple-design/ui-react @maple-design/icons-react
```

也可以使用 `npm` 或 `yarn`：

```sh
npm install @maple-design/ui-react @maple-design/icons-react
# 或
yarn add @maple-design/ui-react @maple-design/icons-react
```

## 快速接入（自动按需引入）

推荐安装官方 Resolver 与 `unplugin-auto-import`，在编译期自动完成组件与样式按需导入（完整构建工具配置见「按需引入」章节）：

```sh
pnpm add -D @maple-design/resolver-react unplugin-auto-import
```

**Vite**（`vite.config.ts`）：

```ts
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

**Rsbuild**（`rsbuild.config.ts`）：

```ts
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import AutoImport from "unplugin-auto-import/rspack";
import { MapleResolver } from "@maple-design/resolver-react";

export default defineConfig({
  plugins: [pluginReact()],
  tools: {
    rspack: {
      plugins: [AutoImport({ resolvers: [MapleResolver()], dts: false })],
    },
  },
});
```

## TypeScript 类型声明

在已纳入 `tsconfig.json` `include` 的全局类型文件（如 `src/env.d.ts`）中启用随包提供的全局组件声明：

```ts
/// <reference types="@maple-design/resolver-react/globals" />
```

完成后即可直接在 JSX 中使用带前缀的组件：
