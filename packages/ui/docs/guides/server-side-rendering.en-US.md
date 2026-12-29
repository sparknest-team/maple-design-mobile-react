`@maple-design/ui-react` supports server-side rendering (`renderToString` / `renderToPipeableStream`) on React 18.3+ and React 19, as well as React Server Components (RSC) frameworks such as **Next.js App Router**.

## Core SSR guarantees

1. **Built-in `"use client"` boundaries**: Every interactive component entry includes the standard `"use client"` directive at the module boundary, allowing Server Components to import and compose public subpaths seamlessly.
2. **Deterministic markup & hydration safety**: Accessible ARIA relationships rely on `React.useId`, and the global overlay z-index store reports a deterministic server snapshot (`2000`) so server HTML matches client hydration cleanly.
3. **Portal lifecycle safety**: Floating components that portal to `document.body` by default (`Popup`, `Dialog`, `Popover`, `ImagePreview`) guard against server `document` access and mount portals safely on hydration (while inline `popupContainer={false}` mode renders directly into server HTML).

## Next.js (App Router) integration

### 1. Install packages

```sh
pnpm add @maple-design/ui-react @maple-design/icons-react
```

### 2. Configure styles and request-scoped providers in your root layout

Load the stylesheet in `app/layout.tsx` and wrap your tree with `<LocaleProvider>` and `<ThemeProvider>` for request-isolated localization and theming:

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

### 3. Use interactive controls inside Client Components

Add `"use client"` to application modules that manage local state, event callbacks, or imperative services (`Message`, `Dialog`):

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
        placeholder="Enter station name"
        value={station}
        onValueChange={(next) => setStation(next ?? "")}
      />
      <Button
        status="primary"
        onClick={() => Message.success(`Registered: ${station || "Default Station"}`)}
      >
        Confirm
      </Button>
    </div>
  );
}
```

## SSR checklist

- **Do not mutate module singletons per request**: `Locale.use(...)`, `Context.zIndex = ...`, and `Component.setPropsDefaults(...)` mutate process-wide state. Always scope per-request locales and themes with `<LocaleProvider>` and `<ThemeProvider>`.
- **Keep server and initial client props identical**: Pass the same `locale`, `dir`, `theme`, and initial controlled values during server rendering and initial hydration (avoid branching directly on `window.innerWidth` or unsynchronized `localStorage` during the first render).
- **Optional auto-imports**: To use `<MpButton>` auto-imports in Next.js, register `unplugin-auto-import/webpack` with `MapleResolver()` inside `next.config.mjs` (see [Import On Demand](/en-US/guide/import-on-demand/)).
