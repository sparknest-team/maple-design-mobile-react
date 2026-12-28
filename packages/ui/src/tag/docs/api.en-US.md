## API

Import `Tag`, `TagProps` and `TagInstance` from `@maple-design/ui-react/tag`, and load its stylesheet from `@maple-design/ui-react/tag/style`.

### Tag Props

While `loading` is `true`, `Tag` blocks `checkable` toggling and removes the close control.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `size` | Tag size scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `status` | Semantic color status. | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `variant` | Surface appearance variant (`default` solid filled, `tonal` soft translucent). | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` |
| `color` | Named palette color (such as `'blue'` or `'brand'`) or custom CSS color string. | `TagColor \| string` | - |
| `textColor` | Custom text color override. | `string` | - |
| `shape` | Outer corner shape of the tag. | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `nowrap` | Keeps label text on a single line with ellipsis truncation. | `boolean` | `false` |
| `checkable` | Enables checkbox-like selection toggling (`role="checkbox"`). | `boolean` | `false` |
| `value` | Controlled checked state when `checkable` is enabled. | `boolean` | `undefined` |
| `defaultValue` | Initial checked state in uncontrolled `checkable` mode. | `boolean` | `true` |
| `closable` | Renders a separate trailing close control. | `boolean` | `false` |
| `closeButtonAriaLabel` | Accessible name for the close control. | `string` | - |
| `show` | Controlled tag visibility. | `boolean` | `undefined` |
| `defaultShow` | Initial tag visibility in uncontrolled mode. | `boolean` | `true` |
| `loading` | Marks an operation as pending, blocking selection and hiding the close control. | `boolean` | `false` |

### Tag Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Tag label content. |
| `icon` | `ReactNode` | Leading icon node. |
| `closeIcon` | `ReactNode` | Custom icon rendered inside the close control. |

### Tag Events

Toggling a `checkable` tag invokes `onValueChange`, `onChange` and `onCheck` in that order.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean) => void` | First callback invoked with the proposed checked state. |
| `onChange` | `(checked: boolean) => void` | Invoked after `onValueChange` with the proposed checked state. |
| `onCheck` | `(checked: boolean, event: MouseEvent<HTMLSpanElement>) => void` | Invoked after `onChange` with the proposed checked state and activation event. |
| `onShowChange` | `(visible: boolean) => void` | Receives `false` when the close control requests dismissal. |
| `onClose` | `(event: MouseEvent<HTMLSpanElement>) => void` | Receives the activation event when the close control is clicked. |

### Tag Methods

`ref` (typed as `TagInstance`) points to the root `HTMLSpanElement`.

## Types

```ts
import {
  TAG_COLORS,
  Tag,
  type TagColor,
  type TagEmits,
  type TagInstance,
  type TagProps,
  type TagShape,
  type TagSlots,
  type TagVariant,
} from '@maple-design/ui-react'
```

```ts
export type TagColor = typeof TAG_COLORS[number]
export type TagVariant = SurfaceVariant
export type TagShape = ControlShape
export type TagInstance = HTMLSpanElement
```

## CSS Variables

The complete public contract is the `--mp-tag-*` set in `style/token.less`. Customize it with [ThemeProvider](/en-US/components/theme-provider/). Cedar uses the same logical names with a different brand prefix.

Status text and outline borders use the corresponding theme semantic colors with light colored fills. Unselected tags remain neutral; selected status colors take precedence over hover. The neutral background switches between fill-2 and fill-3. color takes precedence over status. Keep text readable on custom backgrounds and set text-color when needed.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-tag-background-color-not-checked-hover` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-tag-blue-background-color` | `var(--mp-blue-1)` | `background-color` |
| `--mp-tag-blue-background-color-hover` | `var(--mp-blue-2)` | `background-color` |
| `--mp-tag-blue-border-color` | `transparent` | `border-color` |
| `--mp-tag-blue-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-blue-icon-color` | `var(--mp-blue-6)` | `color` |
| `--mp-tag-blue-text-color` | `var(--mp-blue-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-tag-border-type` | `solid` | `border` |
| `--mp-tag-border-width` | `var(--mp-sys-border-width)` | `border`, `line-height` |
| `--mp-tag-brand-background-color` | `var(--mp-brand-1)` | `background-color` |
| `--mp-tag-brand-background-color-hover` | `var(--mp-brand-2)` | `background-color` |
| `--mp-tag-brand-border-color` | `transparent` | `border-color` |
| `--mp-tag-brand-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-brand-icon-color` | `var(--mp-brand-6)` | `color` |
| `--mp-tag-brand-text-color` | `var(--mp-brand-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-close-font-size` | `var(--mp-tag-size-md-font-size)` | `font-size` |
| `--mp-tag-close-margin-left` | `var(--mp-sys-space-3)` | `margin-inline-start` |
| `--mp-tag-custom-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-tag-cyan-background-color` | `var(--mp-cyan-1)` | `background-color` |
| `--mp-tag-cyan-background-color-hover` | `var(--mp-cyan-2)` | `background-color` |
| `--mp-tag-cyan-border-color` | `transparent` | `border-color` |
| `--mp-tag-cyan-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-cyan-icon-color` | `var(--mp-cyan-6)` | `color` |
| `--mp-tag-cyan-text-color` | `var(--mp-cyan-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-tag-default-background-color-hover` | `var(--mp-sys-color-fill-default)` | `background-color` |
| `--mp-tag-default-border-color` | `transparent` | `border-color` |
| `--mp-tag-default-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-default-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tag-default-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-tag-fade-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |
| `--mp-tag-gold-background-color` | `var(--mp-gold-1)` | `background-color` |
| `--mp-tag-gold-background-color-hover` | `var(--mp-gold-2)` | `background-color` |
| `--mp-tag-gold-border-color` | `transparent` | `border-color` |
| `--mp-tag-gold-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-gold-icon-color` | `var(--mp-gold-6)` | `color` |
| `--mp-tag-gold-text-color` | `var(--mp-gold-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-gray-background-color` | `var(--mp-gray-2)` | `background-color` |
| `--mp-tag-gray-background-color-hover` | `var(--mp-gray-3)` | `background-color` |
| `--mp-tag-gray-border-color` | `transparent` | `border-color` |
| `--mp-tag-gray-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-gray-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tag-gray-text-color` | `var(--mp-sys-color-content-secondary)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-green-background-color` | `var(--mp-green-1)` | `background-color` |
| `--mp-tag-green-background-color-hover` | `var(--mp-green-2)` | `background-color` |
| `--mp-tag-green-border-color` | `transparent` | `border-color` |
| `--mp-tag-green-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-green-icon-color` | `var(--mp-green-6)` | `color` |
| `--mp-tag-green-text-color` | `var(--mp-green-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-icon-margin-right` | `var(--mp-sys-space-3)` | `margin-inline-end` |
| `--mp-tag-lime-background-color` | `var(--mp-lime-1)` | `background-color` |
| `--mp-tag-lime-background-color-hover` | `var(--mp-lime-2)` | `background-color` |
| `--mp-tag-lime-border-color` | `transparent` | `border-color` |
| `--mp-tag-lime-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-lime-icon-color` | `var(--mp-lime-6)` | `color` |
| `--mp-tag-lime-text-color` | `var(--mp-lime-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-magenta-background-color` | `var(--mp-magenta-1)` | `background-color` |
| `--mp-tag-magenta-background-color-hover` | `var(--mp-magenta-2)` | `background-color` |
| `--mp-tag-magenta-border-color` | `transparent` | `border-color` |
| `--mp-tag-magenta-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-magenta-icon-color` | `var(--mp-magenta-6)` | `color` |
| `--mp-tag-magenta-text-color` | `var(--mp-magenta-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-orange-background-color` | `var(--mp-orange-1)` | `background-color` |
| `--mp-tag-orange-background-color-hover` | `var(--mp-orange-2)` | `background-color` |
| `--mp-tag-orange-border-color` | `transparent` | `border-color` |
| `--mp-tag-orange-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-orange-icon-color` | `var(--mp-orange-6)` | `color` |
| `--mp-tag-orange-text-color` | `var(--mp-orange-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-orangered-background-color` | `var(--mp-orangered-1)` | `background-color` |
| `--mp-tag-orangered-background-color-hover` | `var(--mp-orangered-2)` | `background-color` |
| `--mp-tag-orangered-border-color` | `transparent` | `border-color` |
| `--mp-tag-orangered-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-orangered-icon-color` | `var(--mp-orangered-6)` | `color` |
| `--mp-tag-orangered-text-color` | `var(--mp-orangered-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-padding-horizontal` | `8px` | `padding` |
| `--mp-tag-padding-vertical` | `0` | `line-height`, `padding` |
| `--mp-tag-pinkpurple-background-color` | `var(--mp-pinkpurple-1)` | `background-color` |
| `--mp-tag-pinkpurple-background-color-hover` | `var(--mp-pinkpurple-2)` | `background-color` |
| `--mp-tag-pinkpurple-border-color` | `transparent` | `border-color` |
| `--mp-tag-pinkpurple-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-pinkpurple-icon-color` | `var(--mp-pinkpurple-6)` | `color` |
| `--mp-tag-pinkpurple-text-color` | `var(--mp-pinkpurple-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-purple-background-color` | `var(--mp-purple-1)` | `background-color` |
| `--mp-tag-purple-background-color-hover` | `var(--mp-purple-2)` | `background-color` |
| `--mp-tag-purple-border-color` | `transparent` | `border-color` |
| `--mp-tag-purple-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-purple-icon-color` | `var(--mp-purple-6)` | `color` |
| `--mp-tag-purple-text-color` | `var(--mp-purple-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-red-background-color` | `var(--mp-red-1)` | `background-color` |
| `--mp-tag-red-background-color-hover` | `var(--mp-red-2)` | `background-color` |
| `--mp-tag-red-border-color` | `transparent` | `border-color` |
| `--mp-tag-red-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-red-icon-color` | `var(--mp-red-6)` | `color` |
| `--mp-tag-red-text-color` | `var(--mp-red-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-size-lg` | `30px` | `height`, `line-height` |
| `--mp-tag-size-lg-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-tag-size-md` | `26px` | `height`, `line-height` |
| `--mp-tag-size-md-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-tag-size-sm` | `22px` | `height`, `line-height` |
| `--mp-tag-size-sm-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tag-size-xl` | `34px` | `height`, `line-height` |
| `--mp-tag-size-xl-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-tag-size-xs` | `18px` | `height`, `line-height` |
| `--mp-tag-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tag-status-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-tag-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-tag-status-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-tag-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-tag-status-primary-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-tag-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-tag-status-secondary-background-color` | `var(--mp-sys-color-status-secondary)` | `background-color` |
| `--mp-tag-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-tag-status-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-tag-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-tag-status-tertiary-background-color` | `var(--mp-sys-color-status-tertiary)` | `background-color` |
| `--mp-tag-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-tag-status-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-tag-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-tag-text-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-tag-variant-default-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-tag-variant-default-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-tag-variant-outline-default-border-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-tag-variant-outline-default-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-tag-variant-outline-status-danger-color` | `var(--mp-sys-color-content-danger)` | `border`, `color` |
| `--mp-tag-variant-outline-status-info-color` | `var(--mp-sys-color-content-info)` | `border`, `color` |
| `--mp-tag-variant-outline-status-primary-color` | `var(--mp-sys-color-content-brand)` | `border`, `color` |
| `--mp-tag-variant-outline-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `border`, `color` |
| `--mp-tag-variant-outline-status-success-color` | `var(--mp-sys-color-content-success)` | `border`, `color` |
| `--mp-tag-variant-outline-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `border`, `color` |
| `--mp-tag-variant-outline-status-warning-color` | `var(--mp-sys-color-content-warning)` | `border`, `color` |
| `--mp-tag-variant-tonal-status-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-danger-text-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-tag-variant-tonal-status-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-info-text-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-tag-variant-tonal-status-primary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-brand) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-primary-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-tag-variant-tonal-status-secondary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-secondary) var(--mp-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tag-variant-tonal-status-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-success-text-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-tag-variant-tonal-status-tertiary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-tertiary) var(--mp-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-tertiary-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-tag-variant-tonal-status-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-warning-text-color` | `var(--mp-sys-color-content-warning)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-tag-blue-border-color: transparent;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.
