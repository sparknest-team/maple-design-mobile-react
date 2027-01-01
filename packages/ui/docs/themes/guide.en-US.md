## Application usage {#themes-application-usage}

### 1. Built-in presets and light/dark switching

| Theme | Light | Dark | Visual style |
| --- | --- | --- | --- |
| Default | `Themes.default.light` (or `theme="light"`) | `Themes.default.dark` (or `theme="dark"`) | Teal primary actions and balanced neutral hierarchy |
| Firefly | `Themes.firefly.light` | `Themes.firefly.dark` | Yellow-green primary buttons, violet interactive accents, dark-blue copy, and rounded fields |

When using the default teal palette, pass `<ThemeProvider theme={isDark ? "dark" : "light"}>` or `theme={Themes.default[mode]}` directly—you do not need `Themes.fromSeed({ mode })`. Firefly light follows brand guidelines; Firefly dark is a Maple React adaptation. Load custom brand font files in your application—system font fallbacks apply when omitted.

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

### 2. Generate brand themes with Themes.fromSeed

Separate **theme customization** from **theme switching**: `Themes.fromSeed(...)` performs **theme customization** (deriving static CSS custom property maps `StyleVars` once at module initialization), while `<ThemeProvider theme={customBrand[mode]}>` performs **runtime theme switching** (an O(1) object reference switch with zero runtime CSS-in-JS computation). Pre-generate `light` and `dark` maps at module scope so mode switching matches built-in presets:

```tsx
import { useState } from "react";
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";
import { Themes } from "@maple-design/ui-react/themes";
import { Button } from "@maple-design/ui-react/button";

const customBrand = {
  light: Themes.fromSeed({ primary: "#6366f1", mode: "light", radius: "lg" }),
  dark: Themes.fromSeed({ primary: "#6366f1", mode: "dark", radius: "lg" }),
};

export function SeededMobileApp() {
  const [mode] = useState<"light" | "dark">("light");
  return (
    <ThemeProvider theme={customBrand[mode]}>
      <div className="app-page">
        <Button status="primary" block>
          Seeded Brand Action
        </Button>
      </div>
    </ThemeProvider>
  );
}
```

### 3. Configure page background and text

Pair component themes with application page surfaces on the root element inside `ThemeProvider`:

```css
.app-page {
  color: var(--mp-sys-color-content-primary);
  background-color: var(--mp-sys-color-surface-page);
  color-scheme: var(--mp-color-scheme);
}
```

### 4. Layer local variable overrides on a preset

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

Omit `theme` to inherit from an outer `ThemeProvider`, or pass `'light' | 'dark'` or a `Themes` / `fromSeed` token object to establish an explicit theme boundary that re-evaluates component variable aliases. `styleVars` overrides continue to inherit inward (inner keys win; `null` clears overrides at the current layer). Declarative library overlays (`Popup`, `Dialog`, `Picker`, `Popover`) automatically inherit their owning `ThemeProvider` through React Context whether portaled to `document.body` or mounted in a custom `popupContainer`.

## Corner Radius and Shape Hierarchy {#themes-corner-hierarchy}

Maple separates control corner geometry into three orthogonal layers so brand presets and per-instance geometric overrides compose without conflict:

| Layer | Control | Design intent & when to use |
| --- | --- | --- |
| Theme default radius | `--mp-sys-radius-sm / md / lg / pill` (or `Themes.fromSeed({ radius })`) and `--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius` | Owns platform and brand corner defaults (for example mobile `Search` defaults to `sys-radius-pill`, and `Themes.firefly` renders capsule buttons via `--mp-button-border-radius`) without JSX template changes. |
| Local geometric intent | Component `shape` prop (`'default' \| 'rounded' \| 'pill' \| 'circle'` on `Button`; `'default' \| 'rounded' \| 'pill'` on `ButtonGroup`, `Tag`, and `Search`) | `'default'` inherits the active theme radius token; pass `shape="circle"`, `shape="pill"`, or `shape="rounded"` for circular icon buttons, pill tags, or rectangular overrides inside `Themes.firefly`. |
| Visual surface hierarchy | Component `variant` prop (`default`, `outline`, `tonal`, `text`, etc.) | Controls fill, border, and foreground emphasis only, never outer corner roundness, and composes freely with any `shape`. |

## Unit conversion (mobile viewport scaling) {#themes-utilities}

When a mobile H5 application uses `postcss-px-to-viewport` or `postcss-pxtorem` for proportional screen scaling, build-time PostCSS plugins cannot rewrite `px` literals inside runtime JavaScript theme objects. Maple provides mobile-specific helpers for those projects:

- **`Themes.toViewport(theme, { viewportWidth = 375, viewportUnit = 'vmin', unitPrecision = 6 })`** and **`Themes.toRem(theme, { rootFontSize = 16, unitPrecision = 6 })`**: Return scaled theme objects. Base dimensions must be finite positive numbers and `unitPrecision` an integer from `0` to `100`; invalid options throw `RangeError`.
- **`Themes.convert(theme, converter)`**: Exposes the underlying `px` replacement hook (pass only dimension tokens suitable for scaling; desktop web apps use responsive grids with fixed control sizing and do not need viewport scaling conversion).

## Finding variables and override boundaries {#themes-override-boundaries}

| Layer | Examples | Use case & boundary |
| --- | --- | --- |
| Foundation ramps | `--mp-primary-1` … `--mp-primary-10`, `--mp-brand-1` … `--mp-brand-10` | Standard CSS color values (`#hex`, `rgb()`, `oklch()`) forming base color and neutral scales; prefer deriving them via `Themes` or `fromSeed` |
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

### Themes.fromSeed(seed, options?)

Derives 10-step perceptual OKLCH color ramps, surface contrast tiers, corner scales, elevation shadows, backdrop blur, and mobile touch density from a concise seed object, returning a `StyleVars` map ready for `<ThemeProvider theme={...} />`:

| Field | Description | Type | Default |
| --- | --- | --- | --- |
| `primary` | Primary brand seed driving primary actions, `--mp-primary-1…10` / `--mp-brand-1…10` ramps, and auto-contrast solid button ink (accepts standard CSS `#hex`, `rgb()` / `rgba()`, `hsl()` / `hsla()`, or `oklch()`; translucent inputs are normalized to opaque ramp steps) | `string` | `'#00bebe'` |
| `accent` | Cross-component interactive accent seed for checkboxes, radios, switches, sliders, focus rings, selected options, and active dates (defaults to `primary` when omitted) | `string` | Follows `primary` |
| `mode` | Color scheme mode (automatically inferred as `'dark'` when omitted and a low-luminance `surface` `< 0.22` is supplied) | `'light' \| 'dark'` | `'light'` |
| `surface` | Base page canvas color (`--mp-sys-color-surface-page`), automatically deriving hue-tinted 10-step neutral ramps and dark-mode elevated container surfaces | `string` | Light `'#ffffff'` / dark `'#17171a'` |
| `content` | Base primary ink color (`--mp-sys-color-content-primary`), deriving text alpha hierarchy plus neutral fill and border ramps; automatically adapts to a hue-matched high-contrast readable ink if a shared dark/light `content` seed lacks contrast against `surface` | `string` | Light `'#1d2129'` / dark `'#f2f3f5'` |
| `info` | Informational status color seed (derives `--mp-info-1…10`, `--mp-blue-1…10`, and accessible foreground/on-solid ink) | `string` | `'#3491fa'` |
| `success` | Success status color seed (derives `--mp-success-1…10` and accessible foreground/on-solid ink) | `string` | `'#00b42a'` |
| `warning` | Warning status color seed (derives `--mp-warning-1…10` and accessible foreground/on-solid ink) | `string` | `'#ff7d00'` |
| `danger` | Danger/error status color seed (derives `--mp-danger-1…10` and accessible foreground/on-solid ink) | `string` | `'#f53f3f'` |
| `radius` | Global corner radius preset or four-step custom map (retains system baseline `sm: 2px, md: 4px, lg: 8px, pill: 999px` when omitted) | `'none' \| 'sharp' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'pill' \| { sm?: string; md?: string; lg?: string; pill?: string }` | — |
| `borderWidth` | Shared control and popup border thickness (`--mp-sys-border-width`, requires explicit CSS units such as `'1.5px'`) | `string` | — (system `'1px'`) |
| `shadow` | Popup and card elevation shadow preset or three-step custom map (`--mp-sys-shadow-sm / md / lg`) | `'none' \| 'flat' \| 'crisp' \| 'soft' \| 'brutal' \| { sm?: string; md?: string; lg?: string }` | — |
| `backdropBlur` | Popup frosted-glass blur preset or custom filter length (e.g. `'12px'` or `'blur(12px)'`; non-zero blur automatically switches `raised` and `overlay` surfaces to translucent fills) | `'none' \| 'sm' \| 'md' \| 'lg' \| (string & {})` | — |
| `density` | Five-step control height density preset or per-size map (`--mp-sys-control-height-xs…xl`) | `'compact' \| 'default' \| 'comfortable' \| Partial<Record<'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl', string>>` | — |
| `fontFamily` | Scoped font family (`--mp-sys-font-family`) | `string` | — |
| `recipe` | Fine-grained soft fill `color-mix` ratios and interactive state opacities | `ThemeSeed['recipe']` | See table below |
| `options.prefix` | Output CSS variable prefix in the optional second `options` argument (also selects mobile `'mp'` vs desktop `'c'` default control heights) | `'mp' \| 'c' \| (string & {})` | `'mp'` |

#### radius preset reference

`--mp-sys-radius-sm` styles list options, compact tags, checkboxes, and calendar cells; `--mp-sys-radius-md` drives buttons, input/select controls (`--mp-sys-control-border-radius`), bottom sheets/Popover panels (`--mp-sys-popup-border-radius`), and cards; `--mp-sys-radius-lg` styles large dialogs and sheets; `--mp-sys-radius-pill` styles search bars, switches, badges, and explicit pill shapes:

| Preset | `--mp-sys-radius-sm` | `--mp-sys-radius-md` | `--mp-sys-radius-lg` | `--mp-sys-radius-pill` | Visual character & linked behavior |
| --- | --- | --- | --- | --- | --- |
| Omitted (system default) | `2px` | `4px` | `8px` | `999px` | Standard library corner baseline |
| `'none'` | `0px` | `0px` | `0px` | `0px` | Crisp zero-radius rectangular geometry (including pill tokens) |
| `'sharp'` | `0px` | `2px` | `4px` | `999px` | Minimal micro-chamfered enterprise style |
| `'sm'` | `2px` | `4px` | `6px` | `999px` | Compact, restrained corners |
| `'md'` | `4px` | `8px` | `12px` | `999px` | Balanced modern corners |
| `'lg'` | `8px` | `14px` | `20px` | `999px` | **Generously rounded card/control style** (upgrades buttons, fields, popups, and cards to `14px`) |
| `'xl'` | `12px` | `20px` | `28px` | `999px` | Extra-rounded soft surfaces |
| `'pill'` | `12px` | `24px` | `32px` | `999px` | **Capsule control style**: also binds `--mp-sys-control-border-radius` to `var(--mp-sys-radius-pill)` so buttons and single-line fields remain full capsules even at `56px` / `60px` touch heights while popups and cards stay `24px` rounded panels |

#### shadow, backdropBlur, and density preset reference

| Field | Preset value | Mapped tokens & behavior |
| --- | --- | --- |
| `shadow` | `'none'` / `'flat'` | Sets `--mp-sys-shadow-sm / md / lg` to `'none'` (flat elevation relying on borders) |
| `shadow` | `'crisp'` | Tight, well-defined elevation shadows (`0.10` base alpha in light mode, `0.36` in dark mode) |
| `shadow` | `'soft'` | Diffused ambient elevation shadows (`0.08` base alpha in light mode, `0.42` in dark mode) |
| `shadow` | `'brutal'` | Neo-brutalist zero-blur hard offset shadows (`2px` / `4px` / `6px` solid offsets using primary ink in light mode and `rgba(0, 0, 0, 0.85)` in dark mode) |
| `backdropBlur` | `'none'` | Sets `--mp-sys-backdrop-filter-popup: none` and keeps floating surfaces opaque |
| `backdropBlur` | `'sm'` / `'md'` / `'lg'` | Maps to `'blur(8px)'` / `'blur(14px)'` / `'blur(24px)'` and switches `raised` / `overlay` surfaces to translucent frosted fills (`0.86 / 0.82` in light mode, `0.80 / 0.76` in dark mode) |
| `density` | `'compact'` | Sets `--mp-sys-control-height-xs…xl` on mobile `'mp'` to `38px / 42px / 46px / 50px / 54px` (desktop `'c'`: `24px / 28px / 32px / 36px / 40px`) |
| `density` | `'default'` | Sets `--mp-sys-control-height-xs…xl` on mobile `'mp'` to `44px / 48px / 52px / 56px / 60px` (desktop `'c'`: `28px / 32px / 36px / 40px / 44px`) |
| `density` | `'comfortable'` | Sets `--mp-sys-control-height-xs…xl` on mobile `'mp'` to `48px / 52px / 56px / 60px / 66px` (desktop `'c'`: `32px / 36px / 40px / 44px / 50px`) |

#### recipe color-mix and state opacity fields (ThemeSeed['recipe'])

| Sub-field | Target token | Description | Default |
| --- | --- | --- | --- |
| `tonalMix` | `--mp-sys-recipe-tonal-mix` | Status foreground mix percentage for `tonal` soft fills | Light `'12%'` / dark `'18%'` |
| `standardBgMix` | `--mp-sys-recipe-standard-background-mix` | Status background mix percentage for `standard` tinted-outline variants | Light `'8%'` / dark `'14%'` |
| `standardBorderMix` | `--mp-sys-recipe-standard-border-mix` | Status border mix percentage for `standard` tinted-outline variants | Light `'30%'` / dark `'38%'` |
| `hoverOpacity` | `--mp-sys-state-opacity-hover` | Hover state opacity for solid controls | — (system default) |
| `activeOpacity` | `--mp-sys-state-opacity-active` | Active/pressed state opacity for solid controls | — (system default) |
| `plainHoverOpacity` | `--mp-sys-state-plain-opacity-hover` | Hover state opacity for plain/text controls | — (system default) |
| `plainActiveOpacity` | `--mp-sys-state-plain-opacity-active` | Active/pressed state opacity for plain/text controls | — (system default) |

### ThemeProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `theme` | Light/dark mode or theme preset object; inherits from parent `ThemeProvider` when omitted | `'light' \| 'dark' \| StyleVars` | `-` |
| `styleVars` | Public CSS variables for this boundary (`--mp-*` or camelCase `mp*`); `null` clears overrides | `StyleVars \| null` | `{}` |
| `tag` | Wrapper HTML element tag | `string` | `'div'` |
| `children` | Wrapped React subtree | `ReactNode` | `-` |

### Types

```ts
import {
  Themes,
  fromSeed,
  ThemeProvider,
  type ThemeSeed,
  type StyleVars,
  type ThemeProviderProps,
  type ThemeProviderInstance,
} from "@maple-design/ui-react";
```

Use standard TypeScript indexed access types for finer-grained fields, such as `ThemeProviderProps["theme"]`, `ThemeSeed["radius"]`, `NonNullable<ThemeSeed["recipe"]>`, and `Parameters<typeof Themes.fromSeed>[1]`.

## CSS Variables {#themes-css-variables}

`ThemeProvider` declares no separate private visual tokens of its own; pass any public `--mp-sys-*` and `--mp-{component}-*` tokens through `theme` and `styleVars` to style its subtree and associated portals.
