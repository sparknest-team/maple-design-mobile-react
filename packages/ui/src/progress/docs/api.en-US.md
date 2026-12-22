## API

Import `Progress`, `ProgressProps` and `ProgressInstance` from `@maple-design/ui-react/progress`. The stylesheet is `@maple-design/ui-react/progress/style`. Supply `aria-label` or `aria-labelledby` to give the `progressbar` element an accessible name.

### Progress Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `percent` | Accepts a number or numeric string and normalizes it to `0–100`; invalid values fall back to `0`. | `number \| string` | `0` |
| `mode` | Indicator presentation mode. | `'line' \| 'circle'` | `'line'` |
| `size` | Size preset or custom CSS length; custom sizes control bar thickness in `line` mode and ring diameter in `circle` mode. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string` | - |
| `strokeWidth` | Explicitly overrides bar or ring stroke thickness. | `number \| string` | - |
| `steps` | Number of discrete segments in `line` mode when greater than `0`. | `number` | `0` |
| `animation` | Enables active sheen animation on determinate progress. | `boolean` | `false` |
| `indeterminate` | Enables indeterminate looping progress and omits a numeric `aria-valuenow` percentage. | `boolean` | `false` |
| `status` | Semantic status; a determinate value of `100` in `'default'` status automatically uses the success presentation. | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `rotate` | Starting angle rotation in degrees for `circle` mode. | `number` | `0` |
| `color` | Foreground fill color or gradient stop map. | `string \| Record<string, string>` | - |
| `track` | Shows or hides the background track. | `boolean` | `true` |
| `trackColor` | Custom background track color. | `string` | - |
| `bufferColor` | Line-mode buffer layer color or gradient stop map. | `string \| Record<string, string>` | - |
| `showText` | Shows or hides the progress label area. | `boolean` | `true` |
| `textClass` | Additional class name applied to the label element. | `string` | - |

### Progress Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `text` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | Custom label node or render function receiving the normalized `percent` (`0–100`). |
| `children` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | Custom label or center content; a render function receives the normalized `{ percent }`. |

### Progress Methods

`ref` (typed as `ProgressInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  Progress,
  type ProgressColor,
  type ProgressInstance,
  type ProgressMode,
  type ProgressProps,
  type ProgressSize,
  type ProgressStatus,
} from '@maple-design/ui-react'
```

```ts
export type ProgressMode = "line" | "circle"
export type ProgressStatus = SemanticStatus
export type ProgressColor = string | Record<string, string>
export type ProgressInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-progress-animation-duration` | `1.5s` | `animation`, `animation-delay` |
| `--mp-progress-danger-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-progress-default-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-progress-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-progress-info-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-progress-line-border-radius` | `9999px` | `border-radius` |
| `--mp-progress-primary-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-progress-secondary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-progress-steps-gap` | `var(--mp-sys-space-2)` | `gap` |
| `--mp-progress-success-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-progress-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-progress-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-progress-text-gap` | `var(--mp-sys-space-4)` | `gap` |
| `--mp-progress-track-color` | `var(--mp-sys-color-state-hover)` | `background`, `stroke` |
| `--mp-progress-transition-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-progress-warning-color` | `var(--mp-sys-color-content-warning)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-progress-danger-color: var(--mp-sys-color-content-danger);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
