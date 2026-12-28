## API

Import `Loading` and `LoadingOverlay` from `@maple-design/ui-react/loading`, and its stylesheet from `@maple-design/ui-react/loading/style`.

### Loading Props

Used standalone without `children`, `Loading` renders the spinner directly. When wrapping `children`, `loading` toggles the overlay and `aria-busy` state while keeping the wrapped content mounted.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `loading` | Toggles the loading overlay when wrapping `children`. | `boolean` | `false` |
| `type` | Built-in indicator animation style. | `"circle" \| "wave" \| "cube" \| "rect" \| "disappear"` | `"circle"` |
| `size` | Indicator size preset or pixel number. | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number` | `"md"` |
| `radius` | Custom radius for the `"circle"` spinner. | `string \| number` | - |
| `color` | Custom color for the indicator and tip label. | `string` | - |
| `hideIcon` | Hides the spinner graphic (combine with `tip` to display text only). | `boolean` | `false` |

### Loading Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `tip` | `ReactNode` | Loading label text or custom node displayed beside/below the indicator. |
| `icon` | `ReactNode` | Custom indicator graphic replacing the built-in `type` animation. |
| `children` | `ReactNode` | Wrapped content overlaid while `loading` is `true`. |

### Loading Methods

`ref` (`LoadingInstance`) forwards to the root native `HTMLDivElement`.

### LoadingOverlay Props

`LoadingOverlay` portals a loading mask onto an existing DOM `host`, setting `aria-busy="true"` while active and restoring the host's prior `aria-busy` attribute upon release. It also accepts `type`, `size`, `radius`, `color`, `hideIcon`, and `tip`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `host` | Target DOM element to cover with the overlay (required). | `HTMLElement \| null` | - |
| `loading` | Controls whether the overlay is active. | `boolean` | `false` |
| `fullscreen` | Covers the full viewport and locks document scrolling while active. | `boolean` | `false` |
| `background` | Custom overlay background color. | `string` | - |

## Types

```ts
import {
  Loading,
  LoadingOverlay,
  type LoadingDirectiveOptions,
  type LoadingInstance,
  type LoadingOverlayProps,
  type LoadingProps,
  type LoadingSize,
  type LoadingType,
} from '@maple-design/ui-react'
```

```ts
export type LoadingType = "circle" | "wave" | "cube" | "rect" | "disappear"
export type LoadingSize = ComponentSize | number
export type LoadingInstance = HTMLDivElement
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-loading-color` | `var(--mp-sys-color-action-primary)` | `background-color`, `color` |
| `--mp-loading-description-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-loading-description-margin` | `8px 0 0` | `margin` |
| `--mp-loading-directive-z-index` | `2000` | `z-index` |
| `--mp-loading-indicator-size` | `20px` | `font-size` |
| `--mp-loading-opacity` | `0.38` | `opacity` |
| `--mp-loading-overlay-background-color` | `color-mix(in srgb, var(--mp-sys-color-surface-default) 62%, transparent)` | `background` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-loading-color: var(--mp-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Overlay styles

| Variable | Description |
| --- | --- |
| `--mp-loading-overlay-background-color` | Directive overlay background; the background option overrides this value. |
