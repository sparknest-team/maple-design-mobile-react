Maple provides official **UnoCSS** and **Tailwind CSS** presets that map layout, numeric spacing (`1 = 1px`), border radius, font sizes, and breakpoints to the `mp-` prefix and `--mp-*` theme CSS variables.

- **Choose one generator**: UnoCSS and Tailwind CSS generate identical class names (such as `mp-flex`, `mp-p-16`, `mp-gap-8`, `mp-bg-primary`). Enable one per app.
- **Automatic theme sync**: Dark mode and `ThemeProvider` updates only switch `--mp-*` CSS variables; class names stay unchanged.
- **Without UnoCSS / Tailwind**: Maple also ships built-in semantic utilities for text hierarchy, surface levels, borders, and elevation (such as `mp-content-primary` and `mp-surface-muted`); see [Utilities Overview](/en-US/guide/style/utilities/).

Daily class cheat sheet: [Common Patterns](/en-US/guide/style/atomic-usage/).

---

### UnoCSS (Recommended for Vite)

#### 1. Install

```shell
pnpm add -D unocss @maple-design/preset-unocss-react
```

#### 2. Configure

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

Optional: `presetMaple({ colors, fontSize, breakpoints })`. Pass `false` to disable a group.

#### 3. Import Styles in App Entry

Import UnoCSS's virtual stylesheet in `main.tsx` alongside Maple's theme CSS variables:

```ts
// main.tsx
// 1. Load --mp-* theme variables (choose one matching your component import mode):
import "@maple-design/ui-react/style"; // Full import already includes all variables and built-in utilities
// import "@maple-design/ui-react/utilities/style"; // On-demand import: loads --mp-* variables + semantic utilities only

// 2. Load UnoCSS generated atomic utilities (enables mp-flex, mp-p-16, etc.)
import "virtual:uno.css";
```

---

### Tailwind CSS

#### 1. Install

```shell
pnpm add -D tailwindcss @maple-design/preset-tailwindcss-react
```

#### 2. Configure & Import (Tailwind v3)

```js
// tailwind.config.js
import { presetMaple } from "@maple-design/preset-tailwindcss-react";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  presets: [presetMaple()],
};
```

Add Tailwind directives to your global stylesheet (e.g. `src/style.css`) and import it with Maple's theme styles in `main.tsx`:

```css
/* src/style.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```ts
// main.tsx
import "@maple-design/ui-react/style"; // Or "@maple-design/ui-react/utilities/style" for on-demand setups
import "./style.css";
```

#### 2. Configure & Import (Tailwind v4)

```js
// tailwind.config.js
import { presetMaple } from "@maple-design/preset-tailwindcss-react";

export default {
  presets: [presetMaple({ tailwindVersion: 4 })],
};
```

```css
/* src/style.css */
@import "tailwindcss";
@config "../tailwind.config.js";
```

Import Maple's theme styles and `./style.css` in `main.tsx`. In Tailwind v4, the prefix uses variant syntax (`mp:p-4`, `mp:bg-primary`, `mp:sm:p-4`), and v3 `corePlugins` shadow exclusions do not apply.

---

### Starter Example

Once either generator is configured, compose `mp-*` utilities directly in component JSX:

```tsx
import { Button } from "@maple-design/ui-react";

export function FirstAtomicCard() {
  return (
    <div className="mp-flex mp-max-w-md mp-flex-col mp-gap-12 mp-rounded-lg mp-border mp-border-solid mp-border-gray-200 mp-bg-body mp-p-16">
      <h3 className="mp-m-0 mp-text-lg mp-text-primary">My first atomic card</h3>
      <p className="mp-m-0 mp-text-sm">Combine small utilities instead of writing component CSS.</p>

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

Read it from left to right: `mp-` is the Maple prefix; `flex` controls layout; `p/px/py/gap` control spacing; `bg/text/border` control colors; `rounded` controls radius; and `hover:` is a state variant.

### Division with Built-in Semantic Utilities

| Layer | Package / Entry | Scope | Examples |
| --- | --- | --- | --- |
| **UnoCSS / Tailwind Preset** | `@maple-design/preset-unocss-react` or `@maple-design/preset-tailwindcss-react` | Layout, spacing, sizing, border radius, breakpoints, theme action/status colors & font sizes | `mp-flex`, `mp-p-16`, `mp-bg-primary`, `mp-text-md`, `sm:mp-flex` |
| **Built-in Semantic Utilities** | `@maple-design/ui-react/utilities/style` (included in full `style`) | Design-system text hierarchy, surface levels, neutral fills, semantic borders, and elevation | `mp-content-primary`, `mp-surface-muted`, `mp-fill-subtle`, `mp-border-default` |

---

### Theme-Bound Class Catalog

Full category cheat sheets (Flex / Spacing / Size / Overflow / Rounded, etc.) live on [Common Patterns](/en-US/guide/style/atomic-usage/). Below are the preset mappings bound to Maple tokens.

#### Colors

| Theme key | CSS Variable | Common Classes |
| --- | --- | --- |
| `body` | `--mp-sys-color-surface-page` | `mp-bg-body` |
| `primary` | `--mp-sys-color-action-primary` | `mp-bg-primary` `mp-text-primary` `mp-border-primary` |
| `info` | `--mp-sys-color-status-info` | `mp-bg-info` `mp-text-info` `mp-border-info` |
| `success` | `--mp-sys-color-status-success` | `mp-bg-success` `mp-text-success` `mp-border-success` |
| `warning` | `--mp-sys-color-status-warning` | `mp-bg-warning` `mp-text-warning` `mp-border-warning` |
| `danger` | `--mp-sys-color-status-danger` | `mp-bg-danger` `mp-text-danger` `mp-border-danger` |
| `disabled` | `--mp-sys-color-surface-disabled` | `mp-bg-disabled` `mp-text-disabled` |

#### Font sizes

| Scale | CSS Variable | UnoCSS / Tailwind Class |
| --- | --- | --- |
| xs | `--mp-font-size-xs` | `mp-text-xs` |
| sm | `--mp-font-size-sm` | `mp-text-sm` |
| md | `--mp-font-size-md` | `mp-text-md` |
| lg | `--mp-font-size-lg` | `mp-text-lg` |

Do not confuse font-size classes with built-in semantic text foreground classes (`mp-content-primary` … `mp-content-decorative`).

#### Spacing

Numeric spacing and dimensions map directly to pixels (`1 = 1px`). For example, `mp-h-10` is `10px`; use `mp-w-full` / `mp-h-full` or `mp-w-1/2` for percentages.

| Kind | Examples |
| --- | --- |
| margin | `mp-m-16` `mp-mt-16` `mp-mx-8` `mp-my-24` |
| padding | `mp-p-16` `mp-pt-16` `mp-px-8` `mp-py-24` |
| gap | `mp-gap-8` `mp-gap-x-16` `mp-gap-y-24` |
| auto | `mp-m-auto` `mp-ml-auto` |
| width / height | `mp-w-10` `mp-h-10` `mp-w-full` `mp-h-auto` `mp-w-1/2` |

#### Breakpoints

`sm` 768px / `md` 992px / `lg` 1200px / `xl` 1920px (the breakpoint prefix itself is unprefixed, such as `sm:mp-bg-info`).

#### Combined example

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

---

### Notes & Cross-Platform Usage

- **Static class scanning**: Do not dynamically interpolate class names like `` `mp-bg-${status}` ``; UnoCSS and Tailwind only extract complete literal class strings.
- **Single generator**: Use either UnoCSS or Tailwind CSS per app, never both together.
- **Cedar (Web desktop)**: Cedar provides `@cedar-design/preset-unocss-react` and `@cedar-design/preset-tailwindcss-react` (prefix `c-`). Because Tailwind's `prefix` is global and both presets share theme keys, load only the preset for the target app rather than merging Cedar and Maple presets in one generator instance.
