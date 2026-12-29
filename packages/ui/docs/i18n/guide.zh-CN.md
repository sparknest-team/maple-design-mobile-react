组件库默认使用简体中文（`zh-CN`），支持通过声明式 `<LocaleProvider>` 为子树隔离语言，也支持通过函数式 `Locale` 单例在客户端全局注册与切换语言。

## 多语言切换（声明式 `LocaleProvider`）

从 `@maple-design/ui-react/locale` 导入所需语言包（如 `zhCN`、`enUS`），将当前语言编码传给 `LocaleProvider` 的 `locale`，并通过 `messages` 传入按语言编码索引的语言包映射。缺失的文案会先向上层 `LocaleProvider` 查找，最终回退到全局 `Locale`：

```tsx
import { useState } from "react";
import { Button } from "@maple-design/ui-react/button";
import { DatePicker } from "@maple-design/ui-react/date";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { enUS, zhCN } from "@maple-design/ui-react/locale";

export default function LocaleExample() {
  const [date, setDate] = useState("2026-04-08");
  const [locale, setLocale] = useState<"zh-CN" | "en-US">("zh-CN");

  return (
    <LocaleProvider locale={locale} messages={{ "zh-CN": zhCN, "en-US": enUS }}>
      <DatePicker value={date} onValueChange={(next) => next && setDate(next)} />
      <Button
        status="primary"
        onClick={() => setLocale((prev) => (prev === "zh-CN" ? "en-US" : "zh-CN"))}
      >
        切换语言
      </Button>
    </LocaleProvider>
  );
}
```

## 多语言切换（函数式全局默认）

`@maple-design/ui-react/locale` 导出的 `Locale` 默认只注册并启用 `zh-CN`。客户端初始化或全局切换时，先调用 `Locale.add` 注册目标语言，再调用 `Locale.use` 切换；也可用 `Locale.merge` 浅合并覆盖指定文案并切换到该语言：

```ts
import { Locale } from "@maple-design/ui-react/locale";

// 1. 注册内置语言包或扩展自定义语言
Locale.add("en-US", Locale.enUS);

// 2. 按需覆盖部分内置文案
Locale.merge("en-US", {
  dialogTitle: "Hello",
});

// 3. 切换全局激活语言
Locale.use("en-US");
```

## 语言作用域与服务端渲染（SSR）

- `Locale.use` 操作的是模块级全局单例，同一 Node 进程内的多个请求会共享该状态；**请勿在服务端渲染请求中直接调用 `Locale.use` 实现请求隔离**。
- `LocaleProvider` 仅对所包裹的 React 子树生效，天然具备请求级隔离能力，**推荐在 SSR / Next.js 场景中包裹根布局**，在服务端渲染与客户端水合时传入相同的 `locale` 与 `messages`。需要从右向左排版（如波斯语 `fa-IR`）时，可同时在 `LocaleProvider` 上传入 `dir="rtl"`。

## 目前支持的内置语言

| 语言名称 | 语言编码 | 语言包导出 | 说明 |
| --- | --- | --- | --- |
| `简体中文` | `zh-CN` | `Locale.zhCN` / `zhCN` | 默认已注册并启用 |
| `英语` | `en-US` | `Locale.enUS` / `enUS` | 内置完整语言包 |
| `繁体中文（台湾）` | `zh-TW` | `Locale.zhTW` / `zhTW` | 内置完整语言包 |
| `繁体中文（香港）` | `zh-HK` | `Locale.zhHK` / `zhHK` | 内置完整语言包 |
| `波斯语` | `fa-IR` | `Locale.faIR` / `faIR` | 建议配合 `dir="rtl"` 使用 |
| `日语` | `ja-JP` | `Locale.jaJP` / `jaJP` | 内置完整语言包 |
