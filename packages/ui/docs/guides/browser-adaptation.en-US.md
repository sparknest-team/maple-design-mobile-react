## Browser compatibility and native device acceptance

Maple React primarily targets mobile environments: the latest two stable versions of iOS Safari and Android Chrome, alongside Android System WebView, WeChat WebView, and hybrid app WebViews used in production. Minimum OS and browser engine baselines must be verified on physical devices rather than inferred solely from desktop emulation.

Viewport unit scaling and desktop touch emulation address layout proportions and pointer translation; release QA should additionally verify touch gestures, IME composition and autofill, software keyboard occlusion, popup scroll locking, orientation and address-bar resizing, device safe-area insets, and file/camera upload flows on real hardware.

## Mobile viewport unit adaptation

### 1. Build-time PostCSS conversion

Component dimensions are authored against a `375px` mobile reference viewport. Use [postcss-px-to-viewport](https://github.com/evrone/postcss-px-to-viewport) to convert `px` rules in stylesheets to `vmin` (or `vw`) at build time (`375px -> 100vmin`):

```sh
pnpm add -D postcss-px-to-viewport
```

Create `postcss.config.cjs` at your project root:

```js
// postcss.config.cjs
module.exports = {
  plugins: {
    "postcss-px-to-viewport": {
      viewportWidth: 375,
      unitPrecision: 6,
      unitToConvert: "px",
      viewportUnit: "vmin",
      fontViewportUnit: "vmin",
      propList: ["*"],
    },
  },
};
```

### 2. Runtime theme preset conversion (`Themes.toViewport`)

Runtime theme presets passed to `<ThemeProvider theme={...}>` apply CSS custom properties inline and bypass build-time PostCSS plugins. Use `Themes.toViewport` from `@maple-design/ui-react/themes` to convert runtime theme presets using the same `375px -> 100vmin` default rule:

```tsx
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";
import { Themes } from "@maple-design/ui-react/themes";

const viewportDarkTheme = Themes.toViewport(Themes.default.dark);

// Custom viewport width, unit, and decimal precision
const customViewportTheme = Themes.toViewport(Themes.firefly.light, {
  viewportWidth: 750, // default: 375
  viewportUnit: "vw", // default: 'vmin'
  unitPrecision: 4,   // default: 6
});

export function MobileViewportApp() {
  return <ThemeProvider theme={viewportDarkTheme}>{/* App content */}</ThemeProvider>;
}
```

### 3. Runtime theme preset rem conversion (`Themes.toRem`)

For projects scaling layouts via `postcss-pxtorem` and root `font-size`, convert runtime theme presets to `rem` with `Themes.toRem`:

```ts
import { Themes } from "@maple-design/ui-react/themes";

// Defaults: rootFontSize = 16, unitPrecision = 6
const remTheme = Themes.toRem(Themes.default.dark);

const customRemTheme = Themes.toRem(Themes.default.dark, {
  rootFontSize: 32,
  unitPrecision: 4,
});
```

## Desktop touch emulation (`@maple-design/touch-emulator-react`)

Gesture-driven mobile components such as `PullRefresh`, `SwipeCell`, wheel `Picker`, `Slider`, and `FloatingPanel` listen to native `touch` events. To preview or operate mobile flows with a desktop mouse, load `@maple-design/touch-emulator-react` to translate primary mouse drags into single-finger `touch` sequences:

```sh
pnpm add @maple-design/touch-emulator-react
```

Import it once at the top of your client entry:

```ts
import "@maple-design/touch-emulator-react";
```

Built-in environment detection and conflict safeguards:

- **Skips physical touch devices & DevTools mobile emulation**: Automatically stays inactive on mobile hardware and inside Chrome DevTools mobile touch emulation, pausing and resuming live when DevTools device mode is toggled without a page reload.
- **Scoped iframe & element opt-out**: Add `data-no-touch-simulate` or `data-touch-emulator="off"` on `<iframe>`, `<html>`, or specific containers to bypass synthetic touch events locally.
- **Singleton deduplication & third-party coexistence**: Multiple imports share one global listener and yield automatically if another touch emulator is already active on the page.

## App / WebView safe areas

See [SafeArea and App Integration](/en-US/components/safe-area/) for per-edge notch/home-indicator insets, nested safe-area consumption boundaries, bottom popup integration, and native WebView CSS variable overrides.
