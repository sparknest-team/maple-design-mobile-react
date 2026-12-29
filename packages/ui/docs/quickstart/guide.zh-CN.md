本页以已有的 React 18 / 19 + Vite 项目为起点，先通过显式导入渲染第一个按钮组件。自动按需引入与多构建工具配置详见[按需引入](/zh-CN/guide/import-on-demand/)。

## 1. 安装

确保项目已安装 `react` 与 `react-dom`（支持 **18.3.1+** 与 **19.x**），然后安装核心组件包与图标包：

```sh
# pnpm
pnpm add @maple-design/ui-react @maple-design/icons-react

# npm
npm install @maple-design/ui-react @maple-design/icons-react

# yarn
yarn add @maple-design/ui-react @maple-design/icons-react
```

## 2. 使用第一个组件

在 `App.tsx` 中按公开子路径导入 `Button` 及其样式：

```tsx
import { Button } from "@maple-design/ui-react/button";
import "@maple-design/ui-react/button/style";

export default function App() {
  return <Button status="primary">确认</Button>;
}
```

组件样式入口会自动带入所需的基础 CSS 变量。启动项目的开发命令即可看到渲染效果。

### 可选的全局重置

组件样式默认不会重置宿主页面元素，也不会篡改 `body` 字号或外边距。需要内置的 `normalize.css` 基线重置时，可在应用入口显式引入：

```ts
import "@maple-design/ui-react/reset.css";
```

页面字体、底色与全局盒模型由业务应用自行管理。

## 3. 自动按需引入（可选）

安装官方 `@maple-design/resolver-react` 与 `unplugin-auto-import` 后，可免手写导入直接在 JSX 中使用带 `Mp` 前缀的组件（支持 Vite、Rsbuild、Rspack、Webpack 5 与 Rollup）：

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

在纳入 `tsconfig.json` `include` 的全局声明文件（如 `src/env.d.ts`）中启用类型提示：

```ts
/// <reference types="@maple-design/resolver-react/globals" />
/// <reference types="@maple-design/resolver-react/icons" />
```

## 下一步

- [按需引入](/zh-CN/guide/import-on-demand/)：配置自动导入、独立图标、函数式组件或全量样式。
- [平台选择与兼容性](/zh-CN/guide/platform/)：了解 Cedar 与 Maple 的跨端分工、React 18/19 SSR 与构建产物规范。
- [默认值与全局配置](/zh-CN/guide/configuration/)：统一设置组件默认属性、浮层起始层级与水波纹开关。
- [主题定制](/zh-CN/themes/)：切换默认与 Firefly 品牌主题、暗色模式或局部覆盖 CSS 变量。
