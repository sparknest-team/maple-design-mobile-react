## API

Import `Alert` from `@maple-design/ui-react/alert` and its stylesheet from `@maple-design/ui-react/alert/style`.

### Alert Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Semantic alert status. | `"info" \| "success" \| "warning" \| "danger" \| "default"` | `"info"` |
| `variant` | Surface visual variant. | `"standard" \| "default" \| "text" \| "outline" \| "tonal"` | `"standard"` |
| `message` | Plain-text message body; `children` takes precedence when provided. | `string` | - |
| `showIcon` | Whether to show the status icon. | `boolean` | `true` |
| `closable` | Enables the close control, which also responds to `Enter` and `Space`. | `boolean` | `false` |
| `banner` | Applies full-width banner styling. | `boolean` | `false` |
| `center` | Centers the alert content. | `boolean` | `false` |
| `color` | Custom background color. | `string` | - |
| `elevation` | Shadow elevation; `true` uses the default elevation level and a number specifies an explicit level. | `boolean \| number` | `false` |

### Alert Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Optional title content above the message body. |
| `children` | `ReactNode` | Custom message body content, taking precedence over `message`. |
| `icon` | `ReactNode` | Custom status icon replacing the built-in status icon. |
| `action` | `ReactNode` | Optional action area rendered beside the body. |
| `closeIcon` | `ReactNode` | Custom icon rendered inside the close control. |

### Alert Events

Once dismissed, `Alert` unmounts itself; mount a new `Alert` to display it again. When motion is disabled or absent, dismissal completes immediately.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired once when dismissal starts from the close control. |
| `onClosed` | `() => void` | Fired after the leave transition finishes and the alert is removed. |

### Alert Methods

`ref` (`AlertInstance`) points to the root native `HTMLDivElement` while the alert remains mounted.

## Types

```ts
import {
  Alert,
  type AlertInstance,
  type AlertProps,
  type AlertStatus,
  type AlertVariant,
} from '@maple-design/ui-react'
```

```ts
export type AlertStatus = "info" | "success" | "warning" | "danger" | "default"
export type AlertVariant = SurfaceVariant
export type AlertInstance = HTMLDivElement
```

## CSS Variables

See `--mp-alert-*` variables under `:root` in `style/token.less`. All use the `--mp-alert-` prefix and support customization through [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-alert-action-margin-left` | `var(--mp-sys-space-5)` | `margin-inline-start` |
| `--mp-alert-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-alert-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-alert-box-shadow` | `none` | `box-shadow` |
| `--mp-alert-close-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |
| `--mp-alert-close-margin-left` | `var(--mp-sys-space-4)` | `margin-inline-start` |
| `--mp-alert-default-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-alert-default-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-alert-default-default-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-alert-default-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-alert-default-solid-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-alert-default-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-alert-default-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-alert-font-size-content` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-alert-font-size-title` | `var(--mp-sys-font-size-lg)` | `font-size`, `min-height` |
| `--mp-alert-font-weight-title` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-alert-icon-margin-right` | `var(--mp-sys-space-4)` | `margin-inline-end` |
| `--mp-alert-icon-size` | `16px` | `font-size` |
| `--mp-alert-line-height` | `1.5715` | `line-height` |
| `--mp-alert-line-height-title` | `1.5` | `line-height`, `min-height` |
| `--mp-alert-outline-danger-border` | `var(--mp-sys-color-status-danger)` | `border-color` |
| `--mp-alert-outline-danger-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-danger-icon` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-alert-outline-danger-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-default-border` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-alert-outline-default-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-default-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-default-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-info-border` | `var(--mp-sys-color-status-info)` | `border-color` |
| `--mp-alert-outline-info-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-info-icon` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-alert-outline-info-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-success-border` | `var(--mp-sys-color-status-success)` | `border-color` |
| `--mp-alert-outline-success-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-success-icon` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-alert-outline-success-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-warning-border` | `var(--mp-sys-color-status-warning)` | `border-color` |
| `--mp-alert-outline-warning-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-warning-icon` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-alert-outline-warning-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-padding-horizontal` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-alert-padding-horizontal-with-title` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-alert-padding-vertical` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-alert-padding-vertical-with-title` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-alert-standard-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-danger-border` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-danger-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-danger-icon` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-alert-standard-danger-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) 5%, var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-default-border` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-alert-standard-default-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-default-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-default-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-info-border` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-info-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-info-icon` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-alert-standard-info-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-success-border` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-success-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-success-icon` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-alert-standard-success-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-warning-border` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-warning-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-warning-icon` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-alert-standard-warning-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-title-margin-bottom` | `var(--mp-sys-space-2)` | `margin-top` |
| `--mp-alert-tonal-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-danger-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-danger-icon` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-alert-tonal-danger-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-alert-tonal-default-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-default-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-default-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-info-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-info-icon` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-alert-tonal-info-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-success-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-success-icon` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-alert-tonal-success-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-warning-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-warning-icon` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-alert-tonal-warning-title` | `var(--mp-sys-color-content-primary)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-alert-border-radius: var(--mp-sys-radius-md);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.
