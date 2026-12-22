## API

Import `NoticeBar` along with `NoticeBarProps`, `NoticeBarStatus`, `NoticeBarVariant` and `NoticeBarInstance` from `@maple-design/ui-react/notice-bar`. Load `@maple-design/ui-react/notice-bar/style` for on-demand styles.

### NoticeBar Props

Reduced-motion system preferences (`prefers-reduced-motion`) disable marquee animation automatically. Remount the notice component if you need to show it again after built-in dismissal.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `text` | Plain-text notice message; `children` takes precedence when both are provided. | `string` | - |
| `status` | Semantic status color. | `'info' \| 'success' \| 'warning' \| 'danger'` | `'warning'` |
| `variant` | Surface appearance variant. | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` |
| `color` | Overrides text and icon color. | `string` | - |
| `background` | Overrides bar background color. | `string` | - |
| `closable` | Displays the built-in close button; custom `action` content takes precedence. | `boolean` | `false` |
| `scrollable` | Enables horizontal marquee scrolling. | `boolean` | `false` |
| `paused` | Pauses marquee scrolling at its current position. | `boolean` | `false` |
| `speed` | Marquee scroll speed in pixels per second. | `number \| string` | `50` |
| `delay` | Initial marquee animation delay in seconds. | `number \| string` | `1` |

### NoticeBar Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom notice content; takes precedence over `text`. |
| `icon` | `ReactNode` | Registered icon name or custom React node; defaults to `'info-circle'`, and an empty string `''` hides the icon. |
| `action` | `ReactNode` | Custom trailing action node; takes precedence over the `mode="closeable"` button. |

### NoticeBar Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fired with the close-button click event when dismissed. |
| `onReplay` | `() => void` | Fired after each marquee animation cycle finishes. |

### NoticeBar Methods

`ref` (typed as `NoticeBarInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  NoticeBar,
  type NoticeBarInstance,
  type NoticeBarProps,
  type NoticeBarStatus,
  type NoticeBarVariant,
} from '@maple-design/ui-react'
```

```ts
export type NoticeBarStatus = (typeof noticeBarStatuses)[number]
export type NoticeBarVariant = SurfaceVariant
export type NoticeBarInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-notice-bar-accent-danger-color` | `var(--mp-sys-color-content-danger)` | `border-color`, `color` |
| `--mp-notice-bar-accent-info-color` | `var(--mp-sys-color-content-info)` | `border-color`, `color` |
| `--mp-notice-bar-accent-success-color` | `var(--mp-sys-color-content-success)` | `border-color`, `color` |
| `--mp-notice-bar-accent-warning-color` | `var(--mp-sys-color-content-warning)` | `border-color`, `color` |
| `--mp-notice-bar-border-width` | `1px` | `border` |
| `--mp-notice-bar-close-margin` | `0 0 0 8px` | `margin` |
| `--mp-notice-bar-close-margin-rtl` | `0 8px 0 0` | `margin` |
| `--mp-notice-bar-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background` |
| `--mp-notice-bar-danger-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-notice-bar-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-notice-bar-height` | `40px` | `min-height` |
| `--mp-notice-bar-icon-margin` | `0 8px 0 0` | `margin` |
| `--mp-notice-bar-icon-margin-rtl` | `0 0 0 8px` | `margin` |
| `--mp-notice-bar-icon-size` | `18px` | `font-size` |
| `--mp-notice-bar-info-background-color` | `var(--mp-sys-color-status-info)` | `background` |
| `--mp-notice-bar-info-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-notice-bar-padding` | `0 12px` | `padding` |
| `--mp-notice-bar-success-background-color` | `var(--mp-sys-color-status-success)` | `background` |
| `--mp-notice-bar-success-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-notice-bar-tonal-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-danger) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-tonal-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-info) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-tonal-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-success) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-tonal-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-warning) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background` |
| `--mp-notice-bar-warning-color` | `var(--mp-sys-color-content-on-dark)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-notice-bar-accent-danger-color: var(--mp-sys-color-content-danger);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
