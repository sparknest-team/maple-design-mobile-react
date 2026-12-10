## 安装组件库

### 生成本地安装包

先将私有工具仓库 `sparknest-team/design-ui-react` 克隆到组件库仓库的同级目录。在组件库仓库根目录运行 `pnpm --dir ../design-ui-react install`，准备构建和文档预览工具。

在组件库仓库根目录依次运行 `pnpm install` 和 `pnpm build:lib`。运行 `cd packages/ui` 进入组件包目录，再运行 `pnpm pack` 生成安装包。

### 添加到 React 项目

在使用 React 和 React DOM 18.3.1 或 19 的项目目录运行 `pnpm add /path/to/maple-design-ui-react-0.1.0-alpha.0.tgz`。将示例路径替换成 `pnpm pack` 输出的实际安装包路径。

### 配置自动导入

在仓库根目录打包 Resolver，然后在应用目录安装开发依赖。

```sh
pnpm --dir packages/resolver pack
```

```sh
pnpm add -D /path/to/maple-design-resolver-react-0.1.0-alpha.0.tgz unplugin-auto-import@^21
```

**Vite** · 在 `vite.config.ts` 中加入插件：

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import AutoImport from "unplugin-auto-import/vite";
import { MapleResolver } from "@maple-design/resolver-react";

export default defineConfig({
  plugins: [react(), AutoImport({ resolvers: [MapleResolver()], dts: false })],
});
```

**Webpack 5** · 在 `webpack.config.mjs` 的 `plugins` 中加入：

```js
import AutoImport from "unplugin-auto-import/webpack";
import { MapleResolver } from "@maple-design/resolver-react";

export default {
  plugins: [AutoImport({ resolvers: [MapleResolver()], dts: false })],
};
```

**Rsbuild** · 通过 `tools.rspack.plugins` 接入：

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

## TypeScript 与页面用法

在项目已纳入 tsconfig 的 `src/env.d.ts` 里启用随包提供的声明：

```ts
/// <reference types="@maple-design/resolver-react/globals" />
```

现在页面可以直接写：
