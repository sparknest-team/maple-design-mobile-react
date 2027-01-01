Maple React 默认使用简体中文（`zh-CN`），采用**组件级默认切片 + 独立语言包子路径按需引入 + 子树/全局双层作用域**的三层国际化架构。按需引入单个组件时，仅打入该组件所需的轻量级 `zh-CN` 默认词条切片，不会夹带整份语言字典或其他未使用的语种。

## 设计机制与作用域选型

根据应用的渲染架构与多语言粒度，可在声明式 `<LocaleProvider>` 与函数式 `Locale` 全局单例之间选择：

| 使用场景 | 推荐配置方式 | 作用域与继承规则 | SSR 并发安全性 | 按需 Tree Shaking |
| --- | --- | --- | --- | --- |
| **SSR / RSC 同构应用（Next.js / Remix）** | 根客户端布局包裹 `<LocaleProvider locale={...} messages={...}>` | 仅作用于子树，支持多层嵌套覆盖与词条级向上回退 | **安全**（请求级树天然隔离） | 配合 `/locale/<lang>` 子路径仅打包目标语种 |
| **微前端 / 页面局部多语言面板** | 局部容器包裹 `<LocaleProvider>` | 优先于父级与全局 `Locale`，不影响页面其余区域 | **安全** | 按需导入使用到的语言包 |
| **纯客户端单页应用（CSR SPA）全局切换** | `Locale.add` + `Locale.use` / `Locale.merge` | 模块级全局单例，驱动所有未包裹局部 Provider 的组件 | **禁止在 SSR 请求内调用** | 按需注册所需语言包 |

## 内置语言包与按需子路径

组件库内置 **6 套完整语言包**。推荐优先从 `@maple-design/ui-react/locale/<lang>` 单语种子路径按需导入（同时兼容标准 BCP-47 大小写如 `/locale/en-US` 与全小写路径 `/locale/en-us`），也可从 `@maple-design/ui-react/locale` 具名导入或通过 `Locale.<lang>` 访问：

| 语言名称 | 语言编码（BCP-47） | 按需子路径导入（推荐） | 聚合入口导出 | 阅读方向建议 |
| --- | --- | --- | --- | --- |
| 简体中文 | `zh-CN` | `@maple-design/ui-react/locale/zh-CN` | `Locale.zhCN` / `zhCN` | `ltr`（默认内置切片，无需额外导入） |
| 英语（美国） | `en-US` | `@maple-design/ui-react/locale/en-US` | `Locale.enUS` / `enUS` | `ltr` |
| 繁体中文（台湾） | `zh-TW` | `@maple-design/ui-react/locale/zh-TW` | `Locale.zhTW` / `zhTW` | `ltr` |
| 繁体中文（香港） | `zh-HK` | `@maple-design/ui-react/locale/zh-HK` | `Locale.zhHK` / `zhHK` | `ltr` |
| 日语 | `ja-JP` | `@maple-design/ui-react/locale/ja-JP` | `Locale.jaJP` / `jaJP` | `ltr` |
| 波斯语 | `fa-IR` | `@maple-design/ui-react/locale/fa-IR` | `Locale.faIR` / `faIR` | 建议配合 `dir="rtl"` |

## 子树局部语言配置（推荐）

从 `@maple-design/ui-react/locale/<lang>` 按需导入目标语言包，将当前语言编码传给 `LocaleProvider` 的 `locale`，并通过 `messages` 传入按语言编码索引的语言包映射。缺失的词条会依次沿父级 `LocaleProvider`、全局 `Locale` 与组件默认切片回退：

```tsx
import { useState } from "react";
import { DatePicker } from "@maple-design/ui-react/date";
import { Empty } from "@maple-design/ui-react/empty";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { Pagination } from "@maple-design/ui-react/pagination";
import enUS from "@maple-design/ui-react/locale/en-US";
import jaJP from "@maple-design/ui-react/locale/ja-JP";
import zhCN from "@maple-design/ui-react/locale/zh-CN";

const messages = {
  "zh-CN": zhCN,
  "en-US": enUS,
  "ja-JP": jaJP,
};

export default function LocalizedView() {
  const [date, setDate] = useState("2026-04-08");
  const [locale] = useState<"zh-CN" | "en-US" | "ja-JP">("en-US");

  return (
    <LocaleProvider locale={locale} messages={messages}>
      <DatePicker value={date} onChange={(next) => typeof next === "string" && setDate(next)} />
      <Pagination total={86} showTotal simple />
      <Empty />
    </LocaleProvider>
  );
}
```

> 提示：通过 React Portal 挂载到外部的声明式弹层（如 `Popup`、`Dialog`、`ActionSheet`、`Date` 弹出面板）仍保留在所属 React Context 树内，自动继承调用处所在的 `LocaleProvider` 语言与方向作用域；命令式服务（如 `Dialog.open`、`Message`）默认读取全局 `Locale`。

## 全局语言注册与动态切换

`@maple-design/ui-react/locale` 导出的 `Locale` 是全局单例，初始仅注册并启用 `zh-CN`。在纯客户端 SPA 中全局切换默认语言时，先调用 `Locale.add` 注册目标语言包，再调用 `Locale.use` 切换：

```ts
import { Locale } from "@maple-design/ui-react/locale";
import enUS from "@maple-design/ui-react/locale/en-US";
import jaJP from "@maple-design/ui-react/locale/ja-JP";

// 1. 按需注册内置或扩展语言包
Locale.add("en-US", enUS);
Locale.add("ja-JP", jaJP);

// 2. 切换全局激活语言（所有未包裹局部 LocaleProvider 的已挂载组件自动重渲染）
Locale.use("en-US");
```

## 自定义文案覆盖与扩展新语种

### 覆盖部分内置文案

- **局部覆盖**：在传给 `<LocaleProvider messages={...}>` 的字典中仅提供需要覆写的键值（支持 `Partial<Message>`），未覆盖词条自动向上回退。
- **全局增量覆盖**：使用 `Locale.merge(lang, partial)` 将自定义文案浅合并进目标语言包并立即激活该语言：

```ts
import { Locale } from "@maple-design/ui-react/locale";
import enUS from "@maple-design/ui-react/locale/en-US";

Locale.add("en-US", enUS);
Locale.merge("en-US", {
  dialogTitle: "Notice",
  emptyDescription: "No matching records found",
});
```

### 扩展全新语种与日期库联动

接入内置 6 种语言之外的语种（如韩语 `ko-KR`）时，可基于 `Message` 类型契约构造语言字典，并同步切换业务侧 `dayjs` 等日期格式化工具的 locale：

```ts
import dayjs from "dayjs";
import "dayjs/locale/ko";
import { Locale, type Message } from "@maple-design/ui-react/locale";
import enUS from "@maple-design/ui-react/locale/en-US";

export const customKoKR: Message = {
  ...enUS,
  emptyDescription: "데이터가 없습니다",
  dialogConfirmButtonText: "확인",
  dialogCancelButtonText: "취소",
};

export function switchAppLocale(nextLocale: "en-US" | "ko-KR") {
  Locale.add("en-US", enUS);
  Locale.add("ko-KR", customKoKR);
  Locale.use(nextLocale);
  dayjs.locale(nextLocale === "ko-KR" ? "ko" : "en");
}
```

## 阅读方向（RTL）与服务端渲染（SSR）

### RTL 从右向左排版联动

语言词典（`locale`）与布局阅读方向（`dir`）相互解耦——切换语言不会自动修改阅读方向。接入波斯语（`fa-IR`）、阿拉伯语等从右向左语言时，请在 `LocaleProvider` 上显式传入 `dir="rtl"`：

```tsx
import { Alert } from "@maple-design/ui-react/alert";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { Pagination } from "@maple-design/ui-react/pagination";
import faIR from "@maple-design/ui-react/locale/fa-IR";

const messages = { "fa-IR": faIR };

export function PersianSection() {
  return (
    <LocaleProvider locale="fa-IR" messages={messages} dir="rtl">
      <Alert closable status="info">چیدمان راست‌به‌چپ فعال است.</Alert>
      <Pagination total={50} showTotal simple />
    </LocaleProvider>
  );
}
```

### SSR 并发请求隔离规范

`Locale.use` / `Locale.add` / `Locale.merge` 操作的是**模块级全局单例**，同一 Node.js 进程内的多个并发请求会共享该状态。**在 Next.js、Remix 或自定义 `renderToString` 服务端渲染中，严禁在请求处理中调用 `Locale.use` 实现请求隔离**，否则会导致并发请求串染与水合不匹配（Hydration Mismatch）。

在 SSR 场景中，请始终在客户端根布局组件包裹 `<LocaleProvider locale={requestLocale} messages={requestMessages} dir={requestDir}>`，并在服务端渲染与客户端水合时传入一致的配置。
