## API

Import `Button`, `ButtonGroup` (or `Button.Group`), and related types from `@maple-design/ui-react/button`. Import `@maple-design/ui-react/button/style` for styles.

### Button Props

Native ARIA attributes (`aria-label`, `aria-labelledby`, `aria-busy`) are forwarded to the root element. Provide an accessible label for icon-only buttons; internal `loading` automatically sets `aria-busy="true"`. Both `disabled` and `loading` block activation and strip the effective `href` when `component="a"`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Semantic status color; inherits from `ButtonGroup` when omitted, falling back to `"default"`. | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `"default"` |
| `variant` | Surface visual variant; inherits from `ButtonGroup` when omitted, falling back to `"outline"`. | `"default" \| "standard" \| "text" \| "outline" \| "tonal"` | `"outline"` |
| `size` | Button size resolved from `Button`, `ButtonGroup`, then global config before falling back to `"md"`. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `component` | Underlying HTML tag; use `component="a"` with `href` for navigation links. | `"button" \| "a"` | `"button"` |
| `htmlType` | Native `type` attribute when `component="button"`. | `"button" \| "submit" \| "reset"` | `"button"` |
| `form` | Associates a submit button with an external `<form>` by ID. | `string` | - |
| `formAction` | Overrides the form action for this submitter (accepts a function in React 19). | `ButtonHTMLAttributes<HTMLButtonElement>["formAction"]` | - |
| `shape` | Outer corner shape; inherits from `ButtonGroup` when omitted, falling back to `"default"`. | `"default" \| "rounded" \| "pill" \| "circle"` | `"default"` |
| `block` | Expands the button to fill available inline width. | `boolean` | `false` |
| `disabled` | Blocks activation; inherits from `ButtonGroup` when omitted, while an explicit `false` overrides a disabled group. Native buttons also honor ancestor `fieldset` rules, including the first-`legend` exception. | `boolean` | - |
| `loading` | Displays busy feedback and blocks activation; loading state is owned by the caller. | `boolean` | `false` |
| `loadingMode` | Loading presentation: `"default"` renders an inline spinner, `"fill"` covers the label visually while keeping its accessible name, and `"line"` shows a bottom progress line. | `"default" \| "fill" \| "line"` | `"default"` |
| `loadingType` | Spinner graphic style. | `"circle" \| "wave" \| "cube" \| "rect" \| "disappear"` | `"circle"` |
| `loadingSize` | Spinner size key or pixel value; defaults to matching the button size. | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number` | - |
| `loadingColor` | Spinner or progress-line color (`"line"` mode reads only this color). | `string` | `"currentColor"` |
| `stacked` | Places the icon above the label vertically (inherits from `ButtonGroup` when omitted). | `boolean` | - |
| `color` | Custom appearance base color (inherits from `ButtonGroup` when omitted). | `string` | - |
| `textColor` | Custom text color (inherits from `ButtonGroup` when omitted). | `string` | - |
| `elevation` | Shadow elevation for the `"default"` variant (`true` selects level `1`; numbers are rounded and clamped to `0`–`24`). `ButtonGroup` manages the shadow for grouped buttons. | `boolean \| number` | `false` |
| `ripple` | Enables touch/click ripple feedback. | `boolean` | `true` |
| `focusable` | Keeps the button in sequential `Tab` navigation when `true`. | `boolean` | `true` |
| `autofocus` | Requests initial focus on mount (native `autoFocus` is also supported). | `boolean` | `false` |

### Button Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` | Leading (or stacked top) icon node. |
| `children` | `ReactNode` | Button label or custom inner content. |

### Button Events

Native event handlers attach directly to the rendered `<button>` or `<a>` element.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Reports native activation; its return value does not toggle `loading`. If a returned Promise rejects, the error is reported via the button's browser window. Re-clicking the same button synchronously inside a capture or bubble listener triggers only a single activation and a single form submission. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired on keydown on the underlying element. |
| `onPointerDown` | `(event: PointerEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired on pointerdown on the underlying element. |
| `onTouchStart` | `(event: TouchEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired on touchstart on the underlying element. |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired when the button receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired when the button loses focus. |

### Button Methods

`ref` (`ButtonInstance`) resolves to the native `HTMLButtonElement` or `HTMLAnchorElement`.

### ButtonGroup Props

`ButtonGroup` and `Button.Group` reference the same component. The root renders with `role="group"` by default; pass `aria-label` or `aria-labelledby` to name the group. Joined borders apply to directly adjacent button children, and explicit child props override group defaults.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Default semantic status inherited by child buttons. | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `"default"` |
| `variant` | Default visual variant inherited by child buttons. | `"default" \| "standard" \| "text" \| "outline" \| "tonal"` | `"outline"` |
| `shape` | Default outer corner shape inherited by child buttons. | `"default" \| "rounded" \| "pill"` | `"default"` |
| `size` | Default size inherited by child buttons (inherits global config when omitted). | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - |
| `color` | Default base color inherited by child buttons. | `string` | - |
| `textColor` | Default text color inherited by child buttons. | `string` | - |
| `disabled` | Default disabled state inherited by child buttons. | `boolean` | `false` |
| `stacked` | Default stacked icon layout inherited by child buttons. | `boolean` | `false` |
| `vertical` | Arranges direct child buttons vertically instead of horizontally. | `boolean` | `false` |
| `elevation` | Unified shadow elevation applied to the group for the enabled `"default"` variant. | `boolean \| number` | `false` |

### ButtonGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped `Button` children. |

### ButtonGroup Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Receives click events bubbling up from grouped buttons along the React event tree. |

### ButtonGroup Methods

`ref` (`ButtonGroupInstance`) resolves to the native group `HTMLDivElement` augmented with a read-only `buttonGroupProvider` snapshot of effective group settings.

## Types

```ts
import {
  Button,
  ButtonGroup,
  type ButtonGroupInstance,
  type ButtonGroupProps,
  type ButtonInstance,
  type ButtonLoadingMode,
  type ButtonProps,
  type ButtonShape,
  type ButtonVariant,
  type ComponentSize,
  type LoadingType,
  type SemanticStatus,
} from '@maple-design/ui-react'

import {
  type ButtonOwnProps,
} from '@maple-design/ui-react/button'
```

```ts
export type ButtonVariant = (typeof buttonVariants)[number]
export type ButtonLoadingMode = (typeof buttonLoadingModes)[number]
export type ButtonInstance = HTMLButtonElement | HTMLAnchorElement
```

## CSS Variables

Button exposes 58 appearance tokens. `{status}-color` controls the solid background, `{status}-foreground-color` controls text/outline/tonal foreground, and `{status}-tonal-color` controls soft backgrounds. `solid-text-color` and `solid-state-layer-color` are shared by semantic statuses; default/tertiary foregrounds and primary/tertiary state layers retain theme-specific roles.

Sizes use xs/sm/md/lg/xl. Font sizes, transition duration, focus width/offset and stacked-height increments reuse system variables. Button groups and stacked buttons share border-radius. Four state opacity variables preserve hover/active differences. loading-duration controls only the bottom progress line; Loading controls other loading animations. Internal variables and fixed animation geometry are not public customization points.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-button-border-radius` | `var(--mp-sys-control-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--mp-button-border-width` | `var(--mp-sys-control-border-width)` | `border-left`, `border-right`, `border-top`, `border-width`, `margin-left`, `margin-right`, `margin-top` |
| `--mp-button-box-shadow` | `none` | `box-shadow` |
| `--mp-button-content-gap` | `var(--mp-sys-space-3)` | `gap` |
| `--mp-button-danger-color` | `var(--mp-sys-color-status-danger)` | `background-color`, `border-color`, `color` |
| `--mp-button-danger-color-disabled` | `color-mix(in srgb, var(--mp-button-danger-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-danger-foreground-color` | `var(--mp-button-danger-color)` | `background-color`, `color` |
| `--mp-button-danger-standard-text-color` | `var(--mp-button-danger-foreground-color)` | `color` |
| `--mp-button-danger-tonal-color` | `color-mix(in srgb, var(--mp-button-danger-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-default-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-button-default-foreground-color` | `var(--mp-sys-color-content-primary)` | `background-color`, `color` |
| `--mp-button-default-standard-text-color` | `var(--mp-button-default-foreground-color)` | `color` |
| `--mp-button-default-state-layer-color` | `var(--mp-sys-color-content-on-default)` | `background-color` |
| `--mp-button-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-button-default-tonal-color` | `color-mix(in srgb, var(--mp-button-default-foreground-color) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-button-color-disabled` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-button-disabled-solid-text-color` | `var(--mp-sys-color-content-on-dark)`<br>`rgba(255, 255, 255, 0.3)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-button-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-button-color-focus` | `var(--mp-sys-color-accent)` | `outline` |
| `--mp-button-focus-ring-color` | `var(--mp-sys-focus-ring-color)` | Component styling |
| `--mp-button-focus-ring-offset` | `var(--mp-sys-focus-ring-offset)` | `outline-offset` |
| `--mp-button-focus-ring-width` | `var(--mp-sys-focus-ring-width)` | `outline` |
| `--mp-button-info-color` | `var(--mp-sys-color-status-info)` | `background-color`, `border-color`, `color` |
| `--mp-button-info-color-disabled` | `color-mix(in srgb, var(--mp-button-info-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-info-foreground-color` | `var(--mp-button-info-color)` | `background-color`, `color` |
| `--mp-button-info-standard-text-color` | `var(--mp-button-info-foreground-color)` | `color` |
| `--mp-button-info-tonal-color` | `color-mix(in srgb, var(--mp-button-info-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-lg-height` | `var(--mp-sys-control-height-lg)` | `height`, `min-width`, `width` |
| `--mp-button-lg-padding` | `0 var(--mp-sys-space-7)` | `padding` |
| `--mp-button-loading-duration` | `1s` | `animation` |
| `--mp-button-loading-line-height` | `3px` | `height` |
| `--mp-button-md-height` | `var(--mp-sys-control-height-sm)` | `height`, `min-width`, `width` |
| `--mp-button-md-padding` | `0 var(--mp-sys-space-6)` | `padding` |
| `--mp-button-outline-border-color` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-button-plain-state-opacity-active` | `var(--mp-sys-state-plain-opacity-active)` | `opacity` |
| `--mp-button-plain-state-opacity-hover` | `var(--mp-sys-state-plain-opacity-hover)` | `opacity` |
| `--mp-button-primary-color` | `var(--mp-sys-color-action-primary)` | `background-color`, `border-color`, `color` |
| `--mp-button-primary-color-disabled` | `color-mix(in srgb, var(--mp-button-primary-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-primary-foreground-color` | `var(--mp-button-primary-color)` | `background-color`, `color` |
| `--mp-button-primary-standard-text-color` | `var(--mp-button-primary-foreground-color)` | `color` |
| `--mp-button-primary-state-layer-color` | `var(--mp-button-solid-state-layer-color)` | `background-color` |
| `--mp-button-primary-tonal-color` | `color-mix(in srgb, var(--mp-button-primary-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background-color` |
| `--mp-button-secondary-foreground-color` | `var(--mp-sys-color-content-secondary)` | `background-color`, `color` |
| `--mp-button-secondary-standard-text-color` | `var(--mp-button-secondary-foreground-color)` | `color` |
| `--mp-button-secondary-tonal-color` | `color-mix(in srgb, var(--mp-button-secondary-foreground-color) var(--mp-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--mp-button-sm-height` | `calc(var(--mp-sys-control-height-xs) - 4px)` | `height`, `min-width`, `width` |
| `--mp-button-sm-padding` | `0 var(--mp-sys-space-5)` | `padding` |
| `--mp-button-solid-state-layer-color` | `var(--mp-sys-color-content-on-dark)` | `background-color` |
| `--mp-button-solid-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-button-stacked-gap` | `var(--mp-sys-space-2)` | `gap`, `min-height`, `min-width` |
| `--mp-button-state-layer-color` | `var(--mp-sys-color-surface-page)` | `background-color` |
| `--mp-button-state-opacity-active` | `var(--mp-sys-state-opacity-active)` | `opacity` |
| `--mp-button-state-opacity-hover` | `var(--mp-sys-state-opacity-hover)` | `opacity` |
| `--mp-button-success-color` | `var(--mp-sys-color-status-success)` | `background-color`, `border-color`, `color` |
| `--mp-button-success-color-disabled` | `color-mix(in srgb, var(--mp-button-success-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-success-foreground-color` | `var(--mp-button-success-color)` | `background-color`, `color` |
| `--mp-button-success-standard-text-color` | `var(--mp-button-success-foreground-color)` | `color` |
| `--mp-button-success-tonal-color` | `color-mix(in srgb, var(--mp-button-success-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background-color` |
| `--mp-button-tertiary-foreground-color` | `var(--mp-sys-color-content-tertiary)` | `background-color`, `color` |
| `--mp-button-tertiary-standard-text-color` | `var(--mp-button-tertiary-foreground-color)` | `color` |
| `--mp-button-tertiary-state-layer-color` | `var(--mp-sys-color-content-on-bright)`<br>`var(--mp-sys-color-content-on-dark)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-button-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-button-tertiary-tonal-color` | `color-mix(in srgb, var(--mp-button-tertiary-foreground-color) var(--mp-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--mp-button-warning-color` | `var(--mp-sys-color-status-warning)` | `background-color`, `border-color`, `color` |
| `--mp-button-warning-color-disabled` | `color-mix(in srgb, var(--mp-button-warning-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-warning-foreground-color` | `var(--mp-button-warning-color)` | `background-color`, `color` |
| `--mp-button-warning-standard-text-color` | `var(--mp-button-warning-foreground-color)` | `color` |
| `--mp-button-warning-tonal-color` | `color-mix(in srgb, var(--mp-button-warning-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-xl-height` | `calc(var(--mp-sys-control-height-xl) + 4px)` | `height`, `min-width`, `width` |
| `--mp-button-xl-padding` | `0 var(--mp-sys-space-8)` | `padding` |
| `--mp-button-xs-height` | `calc(var(--mp-sys-control-height-xs) - 12px)` | `height`, `min-width`, `width` |
| `--mp-button-xs-padding` | `0 var(--mp-sys-space-4)` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-button-border-radius: var(--mp-sys-control-border-radius);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
