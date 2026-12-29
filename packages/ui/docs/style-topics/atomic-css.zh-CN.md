Maple React 提供两套互补的工具类能力：

| 能力 | 包 / 入口 | 何时使用 |
| --- | --- | --- |
| 固定语义工具类 `mp-*` | `@maple-design/ui-react/utilities/style` | 不接入 UnoCSS / Tailwind 时直接使用内置颜色与海拔类 |
| UnoCSS / Tailwind 预设 | `@maple-design/preset-unocss-react` / `@maple-design/preset-tailwindcss-react` | 需要带 `mp-` 前缀的完整布局、间距、字号与响应式原子类体系 |

Preset 是构建期配置而非运行时组件。下方交互示例使用等价 CSS 变量演示视觉效果；业务工程中真实原子类由 UnoCSS 或 Tailwind CSS 按需扫描生成。两套引擎生成的类名完全一致（如 `mp-flex`、`mp-p-16`、`mp-text-md`、`mp-bg-primary`），项目中二选一启用即可。日常分类速查见 [常用写法](/zh-CN/guide/style/atomic-usage/)。

> **Tailwind `prefix` 边界**：Tailwind 的 `prefix` 属于全局配置，同一个 Tailwind 实例不能同时挂载 Cedar（`c-`）与 Maple（`mp-`）两个预设，请按当前应用端侧选择其一。桌面端 Cedar 对应 `@cedar-design/preset-unocss-react` 与 `@cedar-design/preset-tailwindcss-react`。

### 新手示例

UnoCSS 与 Tailwind **二选一配置**，但 JSX 组件内的 `className` 写法完全一致。可复制下面这张卡片并按需调整类名：

```tsx
import { Button } from "@maple-design/ui-react/button";
import "@maple-design/ui-react/button/style";
import "@maple-design/ui-react/utilities/style";

export function StarterAtomicCard() {
  return (
    <div className="mp-flex mp-max-w-md mp-flex-col mp-gap-12 mp-rounded-lg mp-border mp-border-solid mp-border-gray-200 mp-bg-body mp-p-16">
      <h3 className="mp-m-0 mp-text-lg mp-text-primary">第一张原子化卡片</h3>
      <p className="mp-m-0 mp-text-sm">组合小类完成布局，无需额外编写组件私有样式。</p>

      <div className="mp-flex mp-items-center mp-justify-between mp-gap-8 mp-rounded-md mp-bg-gray-100 mp-p-12">
        <code>mp-flex mp-items-center mp-gap-8</code>
        <span className="mp-text-success">Success</span>
      </div>

      <Button className="mp-rounded-md mp-border-0 mp-bg-primary mp-px-16 mp-py-8 mp-text-white hover:mp-opacity-80">
        保存
      </Button>
    </div>
  );
}
```

读法：`mp-` 为 Maple 前缀；`flex` 控制布局；`p / px / py / gap` 控制像素间距；`bg / text / border` 控制主题色；`rounded` 控制圆角；`hover:` 为交互变体。

### 与固定工具类的分工

| 能力 | 类名示例 | 说明 |
| --- | --- | --- |
| Preset 主题色 | `mp-bg-primary`、`mp-text-success` | 需配置 UnoCSS 或 Tailwind 预设 |
| Preset 字号 | `mp-text-xs` … `mp-text-lg` | 关联 `--mp-font-size-*` |
| Preset 响应式断点 | `sm:`、`md:`、`lg:`、`xl:` | 断点宽度 `768 / 992 / 1200 / 1920` |
| 固定 Utilities | `mp-content-primary`、`mp-surface-muted`、`mp-elevation--4` | 随 `@maple-design/ui-react/utilities/style` 开箱提供 |

---

## UnoCSS 配置（Vite 项目推荐）

### 1. 安装依赖

```sh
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

可选自定义覆盖：`presetMaple({ colors, fontSize, breakpoints })`。

### 3. 入口引入样式

在 `src/main.tsx` 中引入 Maple 主题变量样式与 UnoCSS 虚拟样式表：

```ts
// src/main.tsx
// 1. 加载 --mp-* 主题变量与内置语义类（完整引入项目可改用 '@maple-design/ui-react/style'）：
import "@maple-design/ui-react/utilities/style";

// 2. 加载 UnoCSS 生成的原子类样式（mp-flex / mp-p-16 等由此生效）
import "virtual:uno.css";
```

---

## Tailwind CSS 配置

### 1. 安装依赖

```sh
pnpm add -D tailwindcss @maple-design/preset-tailwindcss-react
```

### 2. 配置与样式入口（Tailwind v3）

```js
// tailwind.config.js
import { presetMaple } from "@maple-design/preset-tailwindcss-react";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  presets: [presetMaple()],
};
```

```css
/* src/styles.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```ts
// src/main.tsx
import "@maple-design/ui-react/utilities/style"; // 完整引入项目可改用 '@maple-design/ui-react/style'
import "./styles.css";
```

### 2. 配置与样式入口（Tailwind v4）

```js
// tailwind.config.js
import { presetMaple } from "@maple-design/preset-tailwindcss-react";

export default {
  presets: [presetMaple({ tailwindVersion: 4 })],
};
```

```css
/* src/styles.css */
@import "tailwindcss";
@config "../tailwind.config.js";
```

在 `src/main.tsx` 中同样引入 `@maple-design/ui-react/utilities/style`（或 `@maple-design/ui-react/style`）与 `./styles.css`。Tailwind v4 中前缀以冒号分隔：`mp:p-4`、`mp:bg-primary`、`mp:sm:p-4`（v4 不应用 v3 的 `corePlugins` 阴影屏蔽配置）。

---

## 与主题绑定的类名目录

完整日常速查（Flex / 间距 / 尺寸 / 溢出 / 圆角等）见 [常用写法](/zh-CN/guide/style/atomic-usage/)。以下列出预设直接绑定到 Maple Token 的核心项：

### 颜色

| Theme Key | 关联 CSS 变量 | 常用类名 |
| --- | --- | --- |
| `body` | `--mp-sys-color-surface-page` | `mp-bg-body` |
| `primary` | `--mp-sys-color-action-primary` | `mp-bg-primary`、`mp-text-primary`、`mp-border-primary` |
| `info` | `--mp-sys-color-status-info` | `mp-bg-info`、`mp-text-info` |
| `success` | `--mp-sys-color-status-success` | `mp-bg-success`、`mp-text-success` |
| `warning` | `--mp-sys-color-status-warning` | `mp-bg-warning`、`mp-text-warning` |
| `danger` | `--mp-sys-color-status-danger` | `mp-bg-danger`、`mp-text-danger`、`mp-border-danger` |
| `disabled` | `--mp-sys-color-surface-disabled` | `mp-bg-disabled`、`mp-text-disabled` |

### 字号

| 档位 | CSS 变量 | UnoCSS / Tailwind 类名 |
| --- | --- | --- |
| `xs` | `--mp-font-size-xs` | `mp-text-xs` |
| `sm` | `--mp-font-size-sm` | `mp-text-sm` |
| `md` | `--mp-font-size-md` | `mp-text-md` |
| `lg` | `--mp-font-size-lg` | `mp-text-lg` |

请勿与固定工具类的语义文字色 `mp-content-primary` … `mp-content-decorative` 混淆。

### 像素间距与宽高（`1 = 1px`）

间距与尺寸数值直接映射像素（`1 = 1px`），如 `mp-p-16` 为 `16px`、`mp-h-44` 为 `44px`；百分比使用 `mp-w-full` / `mp-h-full` 或分数 `mp-w-1/2`。

| 类型 | 示例 |
| --- | --- |
| `margin` | `mp-m-16`、`mp-mt-16`、`mp-mx-8`、`mp-my-24`、`mp-m-auto`、`mp-ml-auto` |
| `padding` | `mp-p-16`、`mp-pt-16`、`mp-px-8`、`mp-py-24` |
| `gap` | `mp-gap-8`、`mp-gap-x-16`、`mp-gap-y-24` |
| `width / height` | `mp-w-10`、`mp-h-10`、`mp-w-full`、`mp-h-auto`、`mp-w-1/2` |

### 响应式断点

`sm: 768px` / `md: 992px` / `lg: 1200px` / `xl: 1920px`，例如 `sm:mp-bg-info`、`md:mp-p-24`。

```tsx
export function ResponsiveBanner() {
  return (
    <div className="mp-bg-body mp-content-primary mp-text-md">
      <span className="mp-text-primary">primary</span>
      <div className="mp-bg-primary mp-text-lg sm:mp-bg-info md:mp-bg-warning">maple</div>
    </div>
  );
}
```
