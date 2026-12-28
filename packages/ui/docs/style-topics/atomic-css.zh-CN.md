## 职责分工与接入选择

Maple 提供两层样式工具能力，按项目是否接入原子化构建器选择：

| 层级 | 包 / 样式入口 | 负责范围 | 适用场景 |
| --- | --- | --- | --- |
| **UnoCSS / Tailwind Preset** | `@maple-design/preset-unocss-react` 或 `@maple-design/preset-tailwindcss-react` | 完整布局（`mp-flex` / `mp-grid`）、数值间距与宽高（`mp-p-16`，`1 = 1px`）、圆角、字号、断点及主题功能色 | 需要完整原子化布局体系的项目（二选一接入） |
| **内置语义工具类** | `@maple-design/ui-react/utilities/style`（全量 `@maple-design/ui-react/style` 已包含） | 语义文字前景（`mp-content-*`）、容器表面（`mp-surface-*`）、中性填充（`mp-fill-*`）、语义描边（`mp-border-*`）、海拔阴影（`mp-elevation--*`）及 `--mp-*` 主题变量 | 不接 UnoCSS / Tailwind 时直接使用，也可作为原子化项目的主题变量入口 |

## UnoCSS（Vite 项目推荐）

### 1. 安装依赖

```shell
pnpm add -D unocss @maple-design/preset-unocss-react
```

### 2. 构建配置

新建 `uno.config.ts` 并在 `vite.config.ts` 中注册插件：

```ts
// uno.config.ts
import { presetMaple } from "@maple-design/preset-unocss-react";
import { defineConfig } from "unocss";

export default defineConfig({
  presets: [presetMaple()],
});
```

```ts
// vite.config.ts
import react from "@vitejs/plugin-react";
import UnoCSS from "unocss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), UnoCSS()],
});
```

### 3. 入口引入样式

在 `main.tsx` 中引入 Maple 主题变量样式与 UnoCSS 虚拟样式表：

```ts
// main.tsx
// 1. 加载 --mp-* 主题变量与内置语义类（完整引入项目用 '@maple-design/ui-react/style'；按需引入项目推荐用下面这行）：
import "@maple-design/ui-react/utilities/style";

// 2. 加载 UnoCSS 生成的原子类样式（mp-flex / mp-p-16 等由此生效）
import "virtual:uno.css";
```

## Tailwind CSS

### 1. 安装依赖

```shell
pnpm add -D tailwindcss @maple-design/preset-tailwindcss-react
```

### 2. 配置与样式入口（Tailwind v3 / v4）

```js
// tailwind.config.js (Tailwind v3)
import { presetMaple } from "@maple-design/preset-tailwindcss-react";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  presets: [presetMaple()],
};
```

在全局样式文件（如 `src/style.css`）中添加 `@tailwind base; @tailwind components; @tailwind utilities;`（Tailwind v4 则在配置中传 `presetMaple({ tailwindVersion: 4 })`，并在 `src/style.css` 写 `@import 'tailwindcss'; @config '../tailwind.config.js';`，类名为 `mp:p-4`），然后在 `main.tsx` 中引入：

```ts
// main.tsx
import "@maple-design/ui-react/utilities/style"; // 全量引入项目可改用 '@maple-design/ui-react/style'
import "./style.css";
```

## 注意事项与跨端说明

- **类名静态扫描**：不要写 `mp-bg-${status}` 动态拼接；UnoCSS / Tailwind 只扫描源码中完整出现的类名字符串。
- **单一生成器**：同一应用内 UnoCSS 与 Tailwind CSS 二选一，不要同时启用。
- **与 Cedar（桌面端）的关系**：Cedar React 对应预设包为 `@cedar-design/preset-unocss-react` 与 `@cedar-design/preset-tailwindcss-react`（前缀 `c-`）。请按当前应用只加载对应端的一个 Preset，不要在同一个生成器实例中混装两套 Preset。
