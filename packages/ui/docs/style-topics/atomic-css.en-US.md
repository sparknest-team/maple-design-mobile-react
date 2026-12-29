Maple React provides two complementary utility layers:

| Layer | Package / Entry | When to use |
| --- | --- | --- |
| Built-in semantic utilities `mp-*` | `@maple-design/ui-react/utilities/style` | Use semantic colors and elevation without UnoCSS / Tailwind |
| UnoCSS / Tailwind presets | `@maple-design/preset-unocss-react` / `@maple-design/preset-tailwindcss-react` | Full atomic layout, spacing, font-size, and responsive system with the `mp-` prefix |

Presets are build-time generator configs rather than runtime components. The interactive example below previews the visual tokens, while UnoCSS or Tailwind CSS scans and emits atomic classes on demand in your app. Both engines share identical class names (`mp-flex`, `mp-p-16`, `mp-text-md`, `mp-bg-primary`)—enable one generator per project. For a daily class cheat sheet, see [Common Patterns](/en-US/guide/style/atomic-usage/).

> **Tailwind `prefix` boundary**: Because Tailwind's `prefix` is global, a single Tailwind instance cannot load Cedar (`c-`) and Maple (`mp-`) presets simultaneously; choose the preset matching your target platform. Desktop Cedar provides `@cedar-design/preset-unocss-react` and `@cedar-design/preset-tailwindcss-react`.

### Starter example

Configure either UnoCSS or Tailwind—the `className` utilities inside JSX are identical:

```tsx
import { Button } from "@maple-design/ui-react/button";
import "@maple-design/ui-react/button/style";
import "@maple-design/ui-react/utilities/style";

export function StarterAtomicCard() {
  return (
    <div className="mp-flex mp-max-w-md mp-flex-col mp-gap-12 mp-rounded-lg mp-border mp-border-solid mp-border-gray-200 mp-bg-body mp-p-16">
      <h3 className="mp-m-0 mp-text-lg mp-text-primary">My first atomic card</h3>
      <p className="mp-m-0 mp-text-sm">Compose small utilities instead of authoring one-off CSS.</p>

      <div className="mp-flex mp-items-center mp-justify-between mp-gap-8 mp-rounded-md mp-bg-gray-100 mp-p-12">
        <code>mp-flex mp-items-center mp-gap-8</code>
        <span className="mp-text-success">Success</span>
      </div>

      <Button className="mp-rounded-md mp-border-0 mp-bg-primary mp-px-16 mp-py-8 mp-text-white hover:mp-opacity-80">
        Save
      </Button>
    </div>
  );
}
```

Reading left to right: `mp-` is the Maple prefix; `flex` controls layout; `p / px / py / gap` set pixel spacing; `bg / text / border` apply theme colors; `rounded` sets corner radius; `hover:` applies interaction state variants.

### Built-in utilities vs. generator presets

| Capability | Examples | Notes |
| --- | --- | --- |
| Preset theme colors | `mp-bg-primary`, `mp-text-success` | Generated via UnoCSS or Tailwind preset |
| Preset font sizes | `mp-text-xs` … `mp-text-lg` | Bound to `--mp-font-size-*` |
| Preset breakpoints | `sm:`, `md:`, `lg:`, `xl:` | `768 / 992 / 1200 / 1920px` |
| Built-in Utilities | `mp-content-primary`, `mp-surface-muted`, `mp-elevation--4` | Shipped directly in `@maple-design/ui-react/utilities/style` |

---

## UnoCSS setup (Recommended for Vite)

### 1. Install

```sh
pnpm add -D unocss @maple-design/preset-unocss-react
```

### 2. Configure

Create `uno.config.ts` and register the Vite plugin in `vite.config.ts`:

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

Optional overrides: `presetMaple({ colors, fontSize, breakpoints })`.

### 3. Import styles in app entry

Import Maple's theme variables and UnoCSS's virtual stylesheet in `src/main.tsx`:

```ts
// src/main.tsx
// 1. Load --mp-* theme variables and built-in semantic utilities (or '@maple-design/ui-react/style' for full import):
import "@maple-design/ui-react/utilities/style";

// 2. Load UnoCSS generated atomic utilities (enables mp-flex, mp-p-16, etc.)
import "virtual:uno.css";
```

---

## Tailwind CSS setup

### 1. Install

```sh
pnpm add -D tailwindcss @maple-design/preset-tailwindcss-react
```

### 2. Configure & import (Tailwind v3)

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
import "@maple-design/ui-react/utilities/style"; // Or '@maple-design/ui-react/style' for full import
import "./styles.css";
```

### 2. Configure & import (Tailwind v4)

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

Import `@maple-design/ui-react/utilities/style` (or `@maple-design/ui-react/style`) and `./styles.css` in `src/main.tsx`. In Tailwind v4, the prefix uses colon syntax (`mp:p-4`, `mp:bg-primary`, `mp:sm:p-4`), and v3 `corePlugins` shadow exclusions do not apply.

---

## Theme-bound class catalog

See [Common Patterns](/en-US/guide/style/atomic-usage/) for the complete Flex, spacing, sizing, overflow, and corner-radius cheat sheet. Below are the preset mappings wired directly to Maple CSS tokens:

### Colors

| Theme Key | CSS Token | Common classes |
| --- | --- | --- |
| `body` | `--mp-sys-color-surface-page` | `mp-bg-body` |
| `primary` | `--mp-sys-color-action-primary` | `mp-bg-primary`, `mp-text-primary`, `mp-border-primary` |
| `info` | `--mp-sys-color-status-info` | `mp-bg-info`, `mp-text-info` |
| `success` | `--mp-sys-color-status-success` | `mp-bg-success`, `mp-text-success` |
| `warning` | `--mp-sys-color-status-warning` | `mp-bg-warning`, `mp-text-warning` |
| `danger` | `--mp-sys-color-status-danger` | `mp-bg-danger`, `mp-text-danger`, `mp-border-danger` |
| `disabled` | `--mp-sys-color-surface-disabled` | `mp-bg-disabled`, `mp-text-disabled` |

### Font sizes

| Step | CSS Token | UnoCSS / Tailwind class |
| --- | --- | --- |
| `xs` | `--mp-font-size-xs` | `mp-text-xs` |
| `sm` | `--mp-font-size-sm` | `mp-text-sm` |
| `md` | `--mp-font-size-md` | `mp-text-md` |
| `lg` | `--mp-font-size-lg` | `mp-text-lg` |

Do not confuse font-size classes with built-in semantic text colors (`mp-content-primary` … `mp-content-decorative`).

### Pixel spacing & dimensions (`1 = 1px`)

Numeric spacing and width/height values map directly to pixels (`1 = 1px`): `mp-p-16` equals `16px` and `mp-h-44` equals `44px`. Use `mp-w-full`, `mp-h-full`, or fractions like `mp-w-1/2` for percentages.

| Kind | Examples |
| --- | --- |
| `margin` | `mp-m-16`, `mp-mt-16`, `mp-mx-8`, `mp-my-24`, `mp-m-auto`, `mp-ml-auto` |
| `padding` | `mp-p-16`, `mp-pt-16`, `mp-px-8`, `mp-py-24` |
| `gap` | `mp-gap-8`, `mp-gap-x-16`, `mp-gap-y-24` |
| `width / height` | `mp-w-10`, `mp-h-10`, `mp-w-full`, `mp-h-auto`, `mp-w-1/2` |

### Responsive breakpoints

`sm: 768px` / `md: 992px` / `lg: 1200px` / `xl: 1920px` (for example `sm:mp-bg-info`, `md:mp-p-24`).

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
