## API

Import `Result`, `ResultProps` and `ResultInstance` from `@maple-design/ui-react/result`. The stylesheet is `@maple-design/ui-react/result/style`. Built-in status graphics are decorative; supply an accessible name in custom `icon` content when needed.

### Result Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Result status determining the built-in graphic and accent palette. | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` |
| `imageSize` | Built-in graphic size; numbers and integer strings use `px`, and CSS lengths are supported. | `number \| string` | - |
| `animation` | Enables entrance animation on built-in graphics. | `boolean` | `true` |

### Result Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode \| ((props: { size?: string }) => ReactNode)` | Custom icon node or renderer receiving the normalized `{ size }`. |
| `title` | `ReactNode` | Primary result heading content. |
| `subtitle` | `ReactNode` | Secondary description content below the title. |
| `extra` | `ReactNode` | Action controls area. |
| `children` | `ReactNode` | Additional body details rendered below the header and actions. |

### Result Methods

`ref` (typed as `ResultInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  Result,
  type ResultInstance,
  type ResultProps,
  type ResultStatus,
} from '@maple-design/ui-react'
```

```ts
export type ResultStatus = (typeof resultStatuses)[number]
export type ResultInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-result-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-result-border-radius` | `3px` | `border-radius` |
| `--mp-result-content-margin` | `20px 0 0` | `margin` |
| `--mp-result-danger-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) 30%, transparent)` | `border-color` |
| `--mp-result-danger-color` | `var(--mp-sys-color-content-danger)` | `fill` |
| `--mp-result-empty-border-color` | `color-mix(in srgb, var(--mp-sys-color-content-tertiary) 24%, transparent)` | `border-color` |
| `--mp-result-empty-color` | `var(--mp-sys-color-content-tertiary)` | `fill` |
| `--mp-result-extra-margin` | `20px 0 0` | `margin` |
| `--mp-result-image-size` | `80px` | `border`, `height`, `width` |
| `--mp-result-info-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) 30%, transparent)` | `border-color` |
| `--mp-result-info-color` | `var(--mp-sys-color-content-info)` | `fill` |
| `--mp-result-padding` | `24px` | `padding` |
| `--mp-result-question-border-color` | `color-mix(in srgb, var(--mp-sys-color-content-secondary) 24%, transparent)` | `border-color` |
| `--mp-result-question-color` | `var(--mp-sys-color-content-secondary)` | `fill` |
| `--mp-result-subtitle-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-result-subtitle-font-size` | `14px` | `font-size` |
| `--mp-result-subtitle-line-height` | `1.6` | `line-height` |
| `--mp-result-subtitle-margin` | `10px 0 0` | `margin` |
| `--mp-result-success-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) 30%, transparent)` | `border-color` |
| `--mp-result-success-color` | `var(--mp-sys-color-content-success)` | `fill` |
| `--mp-result-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-result-title-font-size` | `32px` | `font-size` |
| `--mp-result-title-font-weight` | `500` | `font-weight` |
| `--mp-result-title-margin` | `15px 0 0` | `margin` |
| `--mp-result-warning-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) 30%, transparent)` | `border-color` |
| `--mp-result-warning-color` | `var(--mp-sys-color-content-warning)` | `fill` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-result-background-color: var(--mp-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
