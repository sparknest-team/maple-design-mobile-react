`@maple-design/ui-react` 原生支持 React 18.3+ 与 React 19 的服务端渲染（`renderToString` / `renderToPipeableStream`）以及 **Next.js App Router** 等 React Server Components（RSC）框架。

## 核心架构契约

1. **内置 `"use client"` 模块边界**：所有包含交互状态、Effect 或 Context 的公开组件入口顶部均已内建标准 `"use client"` 指令，可在 Next.js App Router 的服务端布局或页面中直接按子路径组合传递。
2. **确定性首屏与零水合抖动**：内部无障碍关联 ID 统一通过 `React.useId` 生成；全局浮层起始层级在服务端固定输出确定性快照（`2000`），避免服务端与客户端水合不一致。
3. **Portal 弹层延迟挂载**：`Popup`、`Dialog`、`Popover`、`ImagePreview` 等默认挂载到 `document.body` 的浮层在服务端不会访问 `document`，客户端水合完成后再安全挂载 Portal（传入 `popupContainer={false}` 的行内模式则支持直接在服务端输出 HTML）。

## 在 Next.js（App Router）中接入

### 1. 安装组件库

```sh
pnpm add @maple-design/ui-react @maple-design/icons-react
```

### 2. 在根布局引入样式与请求级 Provider

在 `app/layout.tsx` 中引入全局样式（或按组件子路径引入样式），并使用 `<LocaleProvider>` 与 `<ThemeProvider>` 包裹子树，为每个请求提供独立的语言与主题边界：

```tsx
// app/layout.tsx
import type { ReactNode } from "react";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { enUS, zhCN } from "@maple-design/ui-react/locale";
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";
import { Themes } from "@maple-design/ui-react/themes";
import "@maple-design/ui-react/reset.css";
import "@maple-design/ui-react/style";

export default function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params?: { lang?: "zh-CN" | "en-US" };
}) {
  const locale = params?.lang === "en-US" ? "en-US" : "zh-CN";
  return (
    <html lang={locale}>
      <body>
        <LocaleProvider locale={locale} messages={{ "zh-CN": zhCN, "en-US": enUS }}>
          <ThemeProvider theme={Themes.default.light}>{children}</ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
```

### 3. 在客户端组件中按需使用交互组件

涉及 `useState`、事件回调或命令式提示（`Message`、`Dialog`）的业务页面请声明 `"use client"`：

```tsx
// app/inspection/submit-panel.tsx
"use client";

import { useState } from "react";
import { Button } from "@maple-design/ui-react/button";
import { Input } from "@maple-design/ui-react/input";
import { Message } from "@maple-design/ui-react/message";

export function SubmitPanel() {
  const [station, setStation] = useState("");

  return (
    <div>
      <Input
        placeholder="输入巡检站点"
        value={station}
        onValueChange={(next) => setStation(next ?? "")}
      />
      <Button
        status="primary"
        onClick={() => Message.success(`已登记站点：${station || "默认站"}`)}
      >
        确认登记
      </Button>
    </div>
  );
}
```

## SSR 注意事项清单

- **禁止在服务端修改模块单例**：`Locale.use(...)`、`Context.zIndex = ...` 与 `Component.setPropsDefaults(...)` 属于进程级单例操作，请勿在服务端请求内按用户动态改写；请求级语言与主题一律通过 `<LocaleProvider>` 与 `<ThemeProvider>` 传递。
- **水合一致性**：服务端渲染与客户端首次水合必须传入相同的 `locale`、`dir`、`theme` 以及受控初始值（避免在渲染期间直接读取 `window.innerWidth` 或未同步的 `localStorage` 分支）。
- **自定义 Webpack / Next.js 自动按需导入**：如需在 Next.js 中免手写导入使用 `<MpButton>`，可在 `next.config.mjs` 的 `webpack` 钩子中挂载 `unplugin-auto-import/webpack` 与 `MapleResolver()`，详见 [按需引入](/zh-CN/guide/import-on-demand/)。
