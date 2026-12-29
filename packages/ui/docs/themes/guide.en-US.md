## Application usage {#themes-application-usage}

### 1. Choose a built-in theme

| Theme | Light | Dark | Visual style |
| --- | --- | --- | --- |
| Default | `Themes.default.light` | `Themes.default.dark` | Teal primary actions and balanced neutral hierarchy |
| Firefly | `Themes.firefly.light` | `Themes.firefly.dark` | Yellow-green primary buttons, violet interactive accents, dark-blue copy, and rounded fields |

Firefly light follows brand guidelines; Firefly dark is a Maple React adaptation. Load custom brand font files in your application—system font fallbacks apply when omitted.

#### Firefly color roles and component APIs

| Purpose | Maple React usage | Brand role |
| --- | --- | --- |
| Yellow solid primary action | `status="primary" variant="default"` | `primary` |
| Neutral secondary action | `status="secondary"` | `secondary` |
| Violet auxiliary solid action | `status="tertiary" variant="default"` | `tertiary` (Firefly extension) |
| Violet text action | `status="tertiary" variant="text"` | `text` |
| Neutral text action | `status="default" variant="text"` | `text_secondary` |
| Yellow text on dark surfaces | `status="primary" variant="text"` | `text_bg` |

Yellow primary stays `#EAFF68`, auxiliary violet fill uses `#CFC7FF`, and light-mode violet text uses `#9A89EB`. `secondary` remains neutral rather than violet. Selection states, focus rings, sliders, date ranges, and emphasized links follow `--mp-sys-color-accent` automatically.

### 2. Configure page background and text

Pair component themes with application page surfaces on the root element inside `ThemeProvider`:

```css
.app-page {
  color: var(--mp-sys-color-content-primary);
  background-color: var(--mp-sys-color-surface-page);
  color-scheme: var(--mp-color-scheme);
}
```

### 3. Layer local variable overrides on a preset

Combine `theme` and `styleVars` on `ThemeProvider` to customize individual public tokens on top of a brand preset:

```tsx
import { useState } from "react";
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";
import { Themes } from "@maple-design/ui-react/themes";

export default function ThemedApp() {
  const [mode] = useState<"light" | "dark">("dark");
  return (
    <ThemeProvider
      theme={Themes.firefly[mode]}
      styleVars={{ "--mp-button-border-radius": "12px" }}
    >
      <div className="app-page">Application content</div>
    </ThemeProvider>
  );
}
```

Omit `theme` to inherit from an outer `ThemeProvider`, or pass `'light' | 'dark'` or a `Themes` preset object to establish an explicit theme boundary that re-evaluates component variable aliases. `styleVars` overrides continue to inherit inward (inner keys win; `null` clears overrides at the current layer). Declarative library overlays (`Popup`, `Dialog`, `Picker`, `Popover`) automatically inherit their owning `ThemeProvider` through React Context whether portaled to `document.body` or mounted in a custom `popupContainer`.

## Corner Radius and Shape Hierarchy {#themes-corner-hierarchy}

Maple separates control corner geometry into three orthogonal layers so brand presets and per-instance geometric overrides compose without conflict:

| Layer | Control | Design intent & when to use |
| --- | --- | --- |
| Theme default radius | `--mp-sys-radius-sm / md / lg / pill` and `--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius` | Owns platform and brand corner defaults (for example mobile `Search` defaults to `sys-radius-pill`, and `Themes.firefly` renders capsule buttons via `--mp-button-border-radius`) without JSX template changes. |
| Local geometric intent | Component `shape` prop (`'default' \| 'rounded' \| 'pill' \| 'circle'` on `Button`; `'default' \| 'rounded' \| 'pill'` on `ButtonGroup`, `Tag`, and `Search`) | `'default'` inherits the active theme radius token; pass `shape="circle"`, `shape="pill"`, or `shape="rounded"` for circular icon buttons, pill tags, or rectangular overrides inside `Themes.firefly`. |
| Visual surface hierarchy | Component `variant` prop (`default`, `outline`, `tonal`, `text`, etc.) | Controls fill, border, and foreground emphasis only, never outer corner roundness, and composes freely with any `shape`. |

## Seed generation and unit conversion {#themes-utilities}

- **Generate themes from a brand seed (`Themes.fromSeed`)**: Derives a complete light or dark token map in OKLCH color space from a primary brand color and optional `accent`, `radius`, `density`, `shadow`, and `blur` presets:

```ts
import { Themes } from "@maple-design/ui-react/themes";

const customLight = Themes.fromSeed({
  primary: "#2563eb",
  mode: "light",
  radius: "lg",
});
```

- **Viewport and rem conversion (`Themes.toViewport` / `Themes.toRem`)**: Return new theme objects scaled from `375px` (`vmin`, precision `6`) and `16px` (precision `6`) by default. Reference dimensions must be finite positive numbers; invalid options throw `RangeError`. `Themes.convert(theme, converter)` exposes the underlying `px` replacement hook.

## Finding variables and override boundaries {#themes-override-boundaries}

| Layer | Examples | Use case & boundary |
| --- | --- | --- |
| Foundation ramps | `--mp-primary-1` … `--mp-primary-10` | Underlying brand palettes and neutral scales |
| System roles & shared archetypes | `--mp-sys-color-content-primary`, `--mp-sys-color-accent`, `--mp-sys-popup-border-radius`, `--mp-sys-option-border-radius`, `--mp-sys-control-border-radius` | Unify page/text roles, selection accents, and **restyle all popups, options, and shared internal sub-panels globally in one line** |
| Public Component tokens | `--mp-button-primary-color`, `--mp-button-border-radius`, `--mp-field-border-radius` | Target a single component or form field shell without side effects |
| Internal implementation tokens | `--mp-internal-*` (and camelCase `mpInternal*`) | **Never override**: reserved for internal state registers, parent-child layout math, and JS runtime measurements; rejected at compile time by `StyleVars` (`never`) |

See [Design Tokens and CSS Variables](/en-US/guide/design-tokens/) for the full four-layer architecture and System Token catalog, and the `CSS Variables` section at the bottom of each component page for public component tokens.

## Global defaults {#themes-defaults}

```ts
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";

ThemeProvider.setPropsDefaults({
  theme: "light",
  tag: "section",
  styleVars: () => ({}),
});
```

Defaults apply to instances rendered afterward; explicit instance props take precedence, and `styleVars` factories create per-instance copies. SSR outputs the exact same theme boundary as the client without retaining theme state across requests.

## API

### ThemeProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `theme` | Light/dark mode or theme preset object; inherits from parent `ThemeProvider` when omitted | `'light' \| 'dark' \| StyleVars` | `-` |
| `styleVars` | Public CSS variables for this boundary (`--mp-*` or camelCase `mp*`); `null` clears overrides | `StyleVars \| null` | `{}` |
| `tag` | Wrapper HTML element tag | `string` | `'div'` |
| `children` | Wrapped React subtree | `ReactNode` | `-` |

### Types

```ts
import { Themes, type ThemeSeed, type FromSeedOptions } from "@maple-design/ui-react/themes";
import {
  ThemeProvider,
  type ThemeProviderProps,
  type ThemeProviderInstance,
  type ThemeProviderDefaults,
  type ThemeProviderTheme,
  type ThemeProviderMode,
  type StyleVarName,
  type StyleVars,
} from "@maple-design/ui-react/theme-provider";
```

## CSS Variables {#themes-css-variables}

`ThemeProvider` declares no separate private visual tokens of its own; pass any public `--mp-sys-*` and `--mp-{component}-*` tokens through `theme` and `styleVars` to style its subtree and associated portals.
