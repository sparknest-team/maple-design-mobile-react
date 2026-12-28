## API

Import `BackTop`, `BackTopProps`, and `BackTopInstance` from `@maple-design/ui-react/back-top`, and its stylesheet from `@maple-design/ui-react/back-top/style`.

### BackTop Props

`BackTop` follows its own `duration` and `easing` even when the scroll target sets `scroll-behavior: smooth`, while preserving the horizontal scroll offset. When `duration` is `0` or the user enables reduced motion (`prefers-reduced-motion`), scrolling jumps to the top immediately.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `targetContainer` | Scroll container monitored and scrolled by `BackTop` (CSS selector, `HTMLElement`, or getter); defaults to the document scrolling element. | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined)` | - |
| `popupContainer` | Portal mount target selector or element, or `false` to render inline. | `string \| HTMLElement \| false` | `"body"` |
| `visibleHeight` | Vertical scroll threshold in pixels at which the button becomes visible. | `number \| string` | `200` |
| `duration` | Scroll animation duration in milliseconds (`0` scrolls immediately). | `number` | `200` |
| `easing` | Built-in easing preset or custom easing function taking normalized progress in `[0, 1]`. | `"linear" \| "quartOut" \| "easeInOutCubic" \| ((progress: number) => number)` | `"quartOut"` |
| `right` | Offset from the right edge; numeric values are treated as pixels. | `number \| string` | - |
| `bottom` | Offset from the bottom edge; numeric values are treated as pixels. | `number \| string` | - |
| `elevation` | Shadow elevation level; pass `false` to remove the shadow. | `boolean \| number` | `true` |
| `ariaLabel` | Accessible name for the button (native `aria-label` is also supported). | `string` | `"Back to top"` |

### BackTop Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom button content replacing the default back-to-top icon. |

### BackTop Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fired when the back-to-top button is activated. |

### BackTop Methods

Access `BackTopInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `scrollToTop` | `() => void` | Scrolls the current target container to the top using the latest committed `duration` and `easing`. The method reference may be retained while the component stays mounted. |

## Types

```ts
import {
  BackTop,
  type BackTopEasing,
  type BackTopInstance,
  type BackTopProps,
  type BackTopTarget,
} from '@maple-design/ui-react'
```

```ts
export type BackTopEasing = "linear" | "quartOut" | "easeInOutCubic" | ((progress: number) => number)
export type BackTopTarget = string | HTMLElement | (() => HTMLElement | null | undefined)
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-back-top-background-color` | `var(--mp-sys-color-surface-raised)` | `background` |
| `--mp-back-top-bottom` | `40px` | `bottom` |
| `--mp-back-top-button-border-radius` | `50%` | `border-radius` |
| `--mp-back-top-button-size` | `var(--mp-sys-control-touch-target)` | `height`, `width` |
| `--mp-back-top-color-focus` | `var(--mp-sys-color-action-primary)` | Component styling |
| `--mp-back-top-focus-offset` | `2px` | Component styling |
| `--mp-back-top-focus-width` | `2px` | Component styling |
| `--mp-back-top-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-back-top-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-back-top-icon-size` | `20px` | `height`, `width` |
| `--mp-back-top-right` | `40px` | `right` |
| `--mp-back-top-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-back-top-z-index` | `var(--mp-z-index-local-sticky)` | `z-index` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-back-top-background-color: var(--mp-sys-color-surface-raised);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
