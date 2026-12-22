## API

Import `Badge` from `@maple-design/ui-react/badge` and its stylesheet from `@maple-design/ui-react/badge/style`.

### Badge Props

Omitting `content` renders a dot indicator by default. When neither `children` nor `description` is provided, a standalone badge automatically switches to the `inline` layout.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `content` | Numeric count or text displayed inside the badge; omitting it selects dot mode by default. | `string \| number` | - |
| `dot` | Forces dot indicator presentation even when `content` is provided. | `boolean` | `false` |
| `max` | Maximum numeric count before displaying `{max}+`; pass `0` to disable capping. | `number` | `99` |
| `show` | Controls whether the badge indicator is visible. | `boolean` | `true` |
| `showZero` | Displays the badge when `content` is numeric `0`. | `boolean` | `false` |
| `description` | Host text content used when `children` is not supplied. | `string` | - |
| `mode` | Layout mode (`"floating"` over a host corner or `"inline"` alongside content); standalone badges always render inline. | `"floating" \| "inline"` | `"floating"` |
| `position` | Corner/side placement for `"floating"` badges. | `"top-right" \| "top-left" \| "bottom-right" \| "bottom-left" \| "left" \| "right"` | `"top-right"` |
| `inlinePosition` | Inline placement relative to the host content in `"inline"` mode. | `"start" \| "end"` | `"end"` |
| `offsetX` | Horizontal offset in pixels for `"floating"` badges. | `number` | `0` |
| `offsetY` | Vertical offset in pixels. | `number` | `0` |
| `size` | Badge size. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `status` | Semantic status color. | `"info" \| "success" \| "warning" \| "danger" \| "default"` | `"danger"` |
| `variant` | Visual variant (`"default"` filled, `"outline"` bordered, or `"tonal"` translucent soft fill). | `"default" \| "outline" \| "tonal"` | `"default"` |
| `color` | Custom background color (border and default text color for `outline`; translucent soft fill and text color for `tonal`). | `string` | - |
| `textColor` | Custom indicator text color. | `string` | - |

### Badge Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `badgeContent` | `ReactNode` | Custom indicator content replacing the built-in count or dot. |
| `children` | `ReactNode` | Host element wrapped by the badge, taking precedence over `description`. |

### Badge Methods

`ref` (`BadgeInstance`) forwards to the root native `HTMLSpanElement`.

## Types

```ts
import {
  Badge,
  type BadgeInlinePosition,
  type BadgeInstance,
  type BadgeMode,
  type BadgePosition,
  type BadgeProps,
  type BadgeVariant,
} from '@maple-design/ui-react'
```

## CSS Variables

Filled badge colors follow Button: primary, info, success, warning, danger and secondary use `content-on-dark`; default uses black fill with `content-on-dark` in light mode and light neutral fill with `content-on-bright` in dark mode; tertiary uses `content-on-dark` in light mode and `content-primary` in dark mode. Default notification badges use red backgrounds and white text.

Colored outline text and borders follow Button, using the matching `content-brand`, `content-info`, `content-success`, `content-warning` and `content-danger` semantic roles; secondary and tertiary outlines use `content-secondary` for readability. `variant-outline-bg-color` works for every status and defaults to transparent. The `color` prop overrides outline text and border; `text-color` overrides text further. Both preserve control through the background variable. Recheck contrast after customizing foreground or background.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-badge-background-color` | `var(--mp-danger-7)` | `background-color` |
| `--mp-badge-border-color` | `var(--mp-sys-color-surface-default)` | `background-color`, `box-shadow` |
| `--mp-badge-description-size-lg-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-badge-description-size-md-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-badge-description-size-sm-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-description-size-xl-font-size` | `var(--mp-sys-font-size-xl)` | `font-size` |
| `--mp-badge-description-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-description-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-badge-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-badge-offset` | `2px` | `bottom`, `left`, `right`, `top` |
| `--mp-badge-ring-width` | `2px` | `box-shadow`, `line-height` |
| `--mp-badge-size-lg-border-radius` | `28px` | `border-radius` |
| `--mp-badge-size-lg-dot-height` | `7px` | `height` |
| `--mp-badge-size-lg-dot-width` | `7px` | `width` |
| `--mp-badge-size-lg-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-badge-size-lg-height` | `28px` | `line-height`, `min-width` |
| `--mp-badge-size-lg-padding` | `0 var(--mp-sys-space-4)` | `padding` |
| `--mp-badge-size-lg-scale` | `1` | `transform` |
| `--mp-badge-size-lg-space` | `var(--mp-sys-space-3)` | `margin-inline` |
| `--mp-badge-size-md-border-radius` | `24px` | `border-radius` |
| `--mp-badge-size-md-dot-height` | `6px` | `height` |
| `--mp-badge-size-md-dot-width` | `6px` | `width` |
| `--mp-badge-size-md-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-size-md-height` | `24px` | `line-height`, `min-width` |
| `--mp-badge-size-md-padding` | `0 var(--mp-sys-space-4)` | `padding` |
| `--mp-badge-size-md-scale` | `1` | `transform` |
| `--mp-badge-size-md-space` | `var(--mp-sys-space-3)` | `margin-inline` |
| `--mp-badge-size-sm-border-radius` | `20px` | `border-radius` |
| `--mp-badge-size-sm-dot-height` | `5px` | `height` |
| `--mp-badge-size-sm-dot-width` | `5px` | `width` |
| `--mp-badge-size-sm-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-size-sm-height` | `20px` | `line-height`, `min-width` |
| `--mp-badge-size-sm-padding` | `0 var(--mp-sys-space-3)` | `padding` |
| `--mp-badge-size-sm-scale` | `0.8333` | `transform` |
| `--mp-badge-size-sm-space` | `var(--mp-sys-space-1)` | `margin-inline` |
| `--mp-badge-size-xl-border-radius` | `32px` | `border-radius` |
| `--mp-badge-size-xl-dot-height` | `8px` | `height` |
| `--mp-badge-size-xl-dot-width` | `8px` | `width` |
| `--mp-badge-size-xl-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-badge-size-xl-height` | `32px` | `line-height`, `min-width` |
| `--mp-badge-size-xl-padding` | `0 10px` | `padding` |
| `--mp-badge-size-xl-scale` | `1` | `transform` |
| `--mp-badge-size-xl-space` | `var(--mp-sys-space-4)` | `margin-inline` |
| `--mp-badge-size-xs-border-radius` | `20px` | `border-radius` |
| `--mp-badge-size-xs-dot-height` | `4px` | `height` |
| `--mp-badge-size-xs-dot-width` | `4px` | `width` |
| `--mp-badge-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-size-xs-height` | `20px` | `line-height`, `min-width` |
| `--mp-badge-size-xs-padding` | `0 var(--mp-sys-space-3)` | `padding` |
| `--mp-badge-size-xs-scale` | `0.6667` | `transform` |
| `--mp-badge-size-xs-space` | `0px` | `margin-inline` |
| `--mp-badge-status-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-badge-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-badge-status-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-badge-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-badge-status-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-badge-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-badge-status-primary-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-badge-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-badge-status-secondary-background-color` | `var(--mp-sys-color-status-secondary)` | `background-color` |
| `--mp-badge-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-badge-status-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-badge-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-badge-status-tertiary-background-color` | `var(--mp-sys-color-status-tertiary)` | `background-color` |
| `--mp-badge-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-badge-status-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-badge-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-badge-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-badge-variant-outline-background-color` | `transparent` | `background-color` |
| `--mp-badge-variant-outline-status-danger-text-color` | `var(--mp-sys-color-content-danger)` | `border`, `color` |
| `--mp-badge-variant-outline-status-default-text-color` | `var(--mp-sys-color-content-primary)` | `border`, `color` |
| `--mp-badge-variant-outline-status-info-text-color` | `var(--mp-sys-color-content-info)` | `border`, `color` |
| `--mp-badge-variant-outline-status-primary-text-color` | `var(--mp-sys-color-content-brand)` | `border`, `color` |
| `--mp-badge-variant-outline-status-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `border`, `color` |
| `--mp-badge-variant-outline-status-success-text-color` | `var(--mp-sys-color-content-success)` | `border`, `color` |
| `--mp-badge-variant-outline-status-tertiary-text-color` | `var(--mp-sys-color-content-tertiary)` | `border`, `color` |
| `--mp-badge-variant-outline-status-warning-text-color` | `var(--mp-sys-color-content-warning)` | `border`, `color` |
| `--mp-badge-variant-outline-text-color` | `var(--mp-sys-color-content-danger)` | `border`, `color` |
| `--mp-badge-variant-tonal-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-content-danger) 18%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-badge-variant-tonal-status-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-danger-text-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-badge-variant-tonal-status-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-content-on-dark) 12%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-badge-variant-tonal-status-default-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-badge-variant-tonal-status-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-info-text-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-badge-variant-tonal-status-primary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-brand) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-primary-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-badge-variant-tonal-status-secondary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-secondary) var(--mp-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-badge-variant-tonal-status-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-success-text-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-badge-variant-tonal-status-tertiary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-tertiary) var(--mp-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-tertiary-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-badge-variant-tonal-status-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-warning-text-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-badge-variant-tonal-text-color` | `var(--mp-sys-color-content-danger)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-badge-background-color: var(--mp-danger-7);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
