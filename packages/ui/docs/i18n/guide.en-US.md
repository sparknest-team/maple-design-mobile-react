Maple React defaults to Simplified Chinese (`zh-CN`) and supports both declarative subtree scoping via `<LocaleProvider>` and client-wide defaults via the `Locale` singleton.

## Multi-language switch (declarative `LocaleProvider`)

Import built-in message packs (such as `zhCN` and `enUS`) from `@maple-design/ui-react/locale`. Pass the active language code to `LocaleProvider`'s `locale` prop alongside a `messages` map keyed by language code. Missing keys fall back to ancestor `LocaleProvider` boundaries and then to the global `Locale`:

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
        Switch Locale
      </Button>
    </LocaleProvider>
  );
}
```

## Multi-language switch (functional global default)

`Locale` from `@maple-design/ui-react/locale` starts with only `zh-CN` registered and active. On the client, register additional packs with `Locale.add`, override specific entries with `Locale.merge`, and activate a language with `Locale.use`:

```ts
import { Locale } from "@maple-design/ui-react/locale";

// 1. Register a built-in or custom language pack
Locale.add("en-US", Locale.enUS);

// 2. Shallow-merge custom message overrides
Locale.merge("en-US", {
  dialogTitle: "Hello",
});

// 3. Switch the active global language
Locale.use("en-US");
```

## Locale scope and server-side rendering (SSR)

- `Locale.use` mutates a module-level singleton shared across all React roots in the same process; **do not call `Locale.use` on the server for per-request isolation**.
- `LocaleProvider` scopes translations cleanly to its React subtree and is **recommended for SSR and Next.js**. Pass identical `locale` and `messages` props during server rendering and client hydration. For right-to-left scripts such as Farsi (`fa-IR`), pass `dir="rtl"` on `LocaleProvider`.

## Supported built-in languages

| Language | Code | Export | Notes |
| --- | --- | --- | --- |
| `Simplified Chinese` | `zh-CN` | `Locale.zhCN` / `zhCN` | Registered and active by default |
| `English` | `en-US` | `Locale.enUS` / `enUS` | Built-in pack |
| `Traditional Chinese (TW)` | `zh-TW` | `Locale.zhTW` / `zhTW` | Built-in pack |
| `Traditional Chinese (HK)` | `zh-HK` | `Locale.zhHK` / `zhHK` | Built-in pack |
| `Farsi` | `fa-IR` | `Locale.faIR` / `faIR` | Pair with `dir="rtl"` |
| `Japanese` | `ja-JP` | `Locale.jaJP` / `jaJP` | Built-in pack |
