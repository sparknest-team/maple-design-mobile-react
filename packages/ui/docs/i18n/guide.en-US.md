Maple React defaults to Simplified Chinese (`zh-CN`) and uses a **three-layer internationalization architecture**: modular per-component `zh-CN` fallback slices, tree-shakeable per-locale subpath exports, and dual subtree/global scoping. Importing individual components on demand bundles only that component's own lightweight `zh-CN` slice—never the full locale barrel or unused language packs.

## Architecture and Scope Selection

Choose between declarative subtree scoping (`LocaleProvider`) and functional global singleton switching (`Locale`) based on your rendering architecture:

| Scenario | Recommended Approach | Scope and Inheritance | SSR Concurrency Safety | Tree-Shaking Behavior |
| --- | --- | --- | --- | --- |
| **SSR / RSC Apps (Next.js / Remix / custom SSR)** | Wrap root client layout with `<LocaleProvider locale={...} messages={...}>` | Scoped to wrapped subtree; supports nested overrides and per-key parent fallback | **Safe** (isolated per request tree) | Import from `/locale/<lang>` to bundle only required locales |
| **Micro-frontends / Multi-locale Subtrees** | Wrap target container with `<LocaleProvider>` | Overrides global `Locale` and outer providers without mutating sibling subtrees | **Safe** | Bundles only imported language packs |
| **Client-only SPA Global Switching** | `Locale.add` + `Locale.use` / `Locale.merge` | Module-level singleton shared by components without a local provider | **Do not call inside SSR requests** | Registers only explicitly imported packs |

## Built-in Language Packs and On-demand Subpaths

Maple React ships **6 complete built-in language packs**. Prefer importing individual packs from `@maple-design/ui-react/locale/<lang>` (both standard BCP-47 casing like `/locale/en-US` and lowercase `/locale/en-us` are supported) so unused locales are completely excluded from production bundles:

| Language | Code (BCP-47) | On-demand Subpath (Recommended) | Barrel Export | Direction Recommendation |
| --- | --- | --- | --- | --- |
| Simplified Chinese | `zh-CN` | `@maple-design/ui-react/locale/zh-CN` | `Locale.zhCN` / `zhCN` | `ltr` (active by default via component slices) |
| English (US) | `en-US` | `@maple-design/ui-react/locale/en-US` | `Locale.enUS` / `enUS` | `ltr` |
| Traditional Chinese (Taiwan) | `zh-TW` | `@maple-design/ui-react/locale/zh-TW` | `Locale.zhTW` / `zhTW` | `ltr` |
| Traditional Chinese (Hong Kong) | `zh-HK` | `@maple-design/ui-react/locale/zh-HK` | `Locale.zhHK` / `zhHK` | `ltr` |
| Japanese | `ja-JP` | `@maple-design/ui-react/locale/ja-JP` | `Locale.jaJP` / `jaJP` | `ltr` |
| Persian (Farsi) | `fa-IR` | `@maple-design/ui-react/locale/fa-IR` | `Locale.faIR` / `faIR` | Pair with `dir="rtl"` |

## Subtree Scoped Configuration (Recommended)

Import your required language packs on demand from `@maple-design/ui-react/locale/<lang>`, pass the active locale code to `LocaleProvider` via `locale`, and supply the dictionary map via `messages`. Missing keys fall back automatically through ancestor `LocaleProvider` instances, the global `Locale`, and each component's default slice:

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
  "en-US": enUS,
  "zh-CN": zhCN,
  "ja-JP": jaJP,
};

export default function LocalizedView() {
  const [date, setDate] = useState("2026-04-08");
  const [locale] = useState<"en-US" | "zh-CN" | "ja-JP">("en-US");

  return (
    <LocaleProvider locale={locale} messages={messages}>
      <DatePicker value={date} onChange={(next) => typeof next === "string" && setDate(next)} />
      <Pagination total={86} showTotal simple />
      <Empty />
    </LocaleProvider>
  );
}
```

> Tip: Declarative overlays mounted via React Portal (such as `Popup`, `Dialog`, `ActionSheet`, and `Date` popups) remain inside their React Context tree and inherit `locale` and `dir` from their originating `LocaleProvider`. Imperative service calls (such as `Dialog.open` or `Message`) fall back to the global `Locale`.

## Global Registration and Dynamic Switching

`Locale` exported from `@maple-design/ui-react/locale` is a global singleton initialized with `zh-CN`. To switch the global default locale in a client-side SPA, register target packs with `Locale.add` first and activate one with `Locale.use`:

```ts
import { Locale } from "@maple-design/ui-react/locale";
import enUS from "@maple-design/ui-react/locale/en-US";
import jaJP from "@maple-design/ui-react/locale/ja-JP";

// 1. Register built-in or custom language packs on demand
Locale.add("en-US", enUS);
Locale.add("ja-JP", jaJP);

// 2. Switch the global active locale (all mounted components without a local LocaleProvider re-render automatically)
Locale.use("en-US");
```

## Customizing Messages and Extending Locales

### Overriding Built-in Messages

- **Scoped partial override**: Supply a `Partial<Message>` dictionary in `<LocaleProvider messages={...}>`; omitted keys fall back automatically through parent providers and global defaults.
- **Global shallow merge**: Call `Locale.merge(lang, partial)` to shallow-merge custom entries into a target locale and activate it immediately:

```ts
import { Locale } from "@maple-design/ui-react/locale";
import enUS from "@maple-design/ui-react/locale/en-US";

Locale.add("en-US", enUS);
Locale.merge("en-US", {
  dialogTitle: "Notice",
  emptyDescription: "No matching records found",
});
```

### Adding New Locales and Date Library Sync

To add a language beyond the 6 built-in packs (such as Korean `ko-KR`), type your dictionary against `Message` and synchronize your date formatting library (such as `dayjs`) alongside UI locale updates:

```ts
import dayjs from "dayjs";
import "dayjs/locale/ko";
import { Locale, type Message } from "@maple-design/ui-react/locale";
import enUS from "@maple-design/ui-react/locale/en-US";

export const customKoKR: Message = {
  ...enUS,
  emptyDescription: "No records available",
  dialogConfirmButtonText: "Confirm",
  dialogCancelButtonText: "Cancel",
};

export function switchAppLocale(nextLocale: "en-US" | "ko-KR") {
  Locale.add("en-US", enUS);
  Locale.add("ko-KR", customKoKR);
  Locale.use(nextLocale);
  dayjs.locale(nextLocale === "ko-KR" ? "ko" : "en");
}
```

## Reading Direction (RTL) and Server-Side Rendering (SSR)

### RTL Reading Direction Integration

Message dictionaries (`locale`) and layout reading direction (`dir`) are decoupled—switching locales never mutates reading direction implicitly. Pair right-to-left languages such as Persian (`fa-IR`) or Arabic with `dir="rtl"` on `LocaleProvider`:

```tsx
import { Alert } from "@maple-design/ui-react/alert";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { Pagination } from "@maple-design/ui-react/pagination";
import faIR from "@maple-design/ui-react/locale/fa-IR";

const messages = { "fa-IR": faIR };

export function PersianSection() {
  return (
    <LocaleProvider locale="fa-IR" messages={messages} dir="rtl">
      <Alert closable status="info">Right-to-left layout scope is active.</Alert>
      <Pagination total={50} showTotal simple />
    </LocaleProvider>
  );
}
```

### SSR Request Isolation

`Locale.use`, `Locale.add`, and `Locale.merge` mutate a **module-level singleton** shared across concurrent requests in the same Node.js process. **Never call `Locale.use` inside an SSR request handler** (such as Next.js Server Components, route loaders, or `renderToString` pipelines), as concurrent requests will overwrite one another and cause client hydration mismatches.

In SSR applications, always wrap your root client layout with `<LocaleProvider locale={requestLocale} messages={requestMessages} dir={requestDir}>` and pass identical props during client hydration.
