## Layers and Setup Choices

Maple provides two styling layers depending on whether your app uses an atomic CSS generator:

| Layer | Package / Entry | Scope | When to Use |
| --- | --- | --- | --- |
| **UnoCSS / Tailwind Preset** | `@maple-design/preset-unocss-react` or `@maple-design/preset-tailwindcss-react` | Full layout (`mp-flex` / `mp-grid`), numeric spacing & sizing (`mp-p-16`, `1 = 1px`), border radius, font sizes, breakpoints, and theme action/status colors | Apps needing a full atomic layout system (choose one generator) |
| **Built-in Semantic Utilities** | `@maple-design/ui-react/utilities/style` (already included in full `@maple-design/ui-react/style`) | Semantic text foregrounds (`mp-content-*`), container surfaces (`mp-surface-*`), neutral fills (`mp-fill-*`), semantic borders (`mp-border-*`), elevation (`mp-elevation--*`), plus `--mp-*` theme variables | Apps without UnoCSS / Tailwind, or as the theme variable entry alongside an atomic generator |

## UnoCSS (Recommended for Vite)

### 1. Install

```shell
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

### 3. Import Styles in App Entry

Import Maple's theme variables and UnoCSS's virtual stylesheet in `main.tsx`:

```ts
// main.tsx
// 1. Load --mp-* theme variables and built-in semantic utilities (or use '@maple-design/ui-react/style' for full import):
import "@maple-design/ui-react/utilities/style";

// 2. Load UnoCSS generated atomic utilities (enables mp-flex, mp-p-16, etc.)
import "virtual:uno.css";
```

## Tailwind CSS

### 1. Install

```shell
pnpm add -D tailwindcss @maple-design/preset-tailwindcss-react
```

### 2. Configure & Import (Tailwind v3 / v4)

```js
// tailwind.config.js (Tailwind v3)
import { presetMaple } from "@maple-design/preset-tailwindcss-react";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  presets: [presetMaple()],
};
```

Add `@tailwind base; @tailwind components; @tailwind utilities;` to your global stylesheet `src/style.css` (for Tailwind v4, pass `presetMaple({ tailwindVersion: 4 })`, write `@import 'tailwindcss'; @config '../tailwind.config.js';` in `src/style.css`, and use `mp:p-4`), then import in `main.tsx`:

```ts
// main.tsx
import "@maple-design/ui-react/utilities/style"; // Or '@maple-design/ui-react/style' for full import
import "./style.css";
```

## Notes & Cross-Platform Usage

- **Static class scanning**: Do not dynamically interpolate class names like `mp-bg-${status}`; UnoCSS and Tailwind only extract complete literal class strings.
- **Single generator**: Use either UnoCSS or Tailwind CSS per app, never both together.
- **Cedar (Web desktop)**: Cedar React provides `@cedar-design/preset-unocss-react` and `@cedar-design/preset-tailwindcss-react` (prefix `c-`). Load only the preset for the target app rather than merging Cedar and Maple presets in one generator instance.
