## BackTop API

Import `BackTop`, `BackTopProps`, and `BackTopInstance` from `@maple-design/ui-react/back-top`, and its stylesheet from `@maple-design/ui-react/back-top/style`.

### Props

`BackTop` follows its own `duration` and `easing` even when the scroll target sets `scroll-behavior: smooth`, while preserving the horizontal scroll offset. When `duration` is `0` or the user enables reduced motion (`prefers-reduced-motion`), scrolling jumps to the top immediately.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `targetContainer` | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined)` | - | Scroll container monitored and scrolled by `BackTop` (CSS selector, `HTMLElement`, or getter); defaults to the document scrolling element. |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | Portal mount target selector or element, or `false` to render inline. |
| `visibleHeight` | `number \| string` | `200` | Vertical scroll threshold in pixels at which the button becomes visible. |
| `duration` | `number` | `200` | Scroll animation duration in milliseconds (`0` scrolls immediately). |
| `easing` | `"linear" \| "quartOut" \| "easeInOutCubic" \| ((progress: number) => number)` | `"quartOut"` | Built-in easing preset or custom easing function taking normalized progress in `[0, 1]`. |
| `right` | `number \| string` | - | Offset from the right edge; numeric values are treated as pixels. |
| `bottom` | `number \| string` | - | Offset from the bottom edge; numeric values are treated as pixels. |
| `elevation` | `boolean \| number` | `true` | Shadow elevation level; pass `false` to remove the shadow. |
| `ariaLabel` | `string` | `"Back to top"` | Accessible name for the button (native `aria-label` is also supported). |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom button content replacing the default back-to-top icon. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fired when the back-to-top button is activated. |

### Instance Methods

Access `BackTopInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `scrollToTop` | `() => void` | Scrolls the current target container to the top using the latest committed `duration` and `easing`. The method reference may be retained while the component stays mounted. |
