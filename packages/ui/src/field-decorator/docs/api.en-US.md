## API

Import `FieldDecorator` and its types from `@maple-design/ui-react/field-decorator`, and its stylesheet from `@maple-design/ui-react/field-decorator/style`.

`FieldDecorator` renders a border, floating hint label, loading indicator, and adornments around the control supplied as `children`, driven by field state passed from your control or form. Composite controls can manage their own accessible naming (for instance, `Date` uses the floating hint purely visually while its inner input carries the native accessible name and description). Use `--mp-field-*` CSS variables for shared shell styling, and apply caret styles directly on the native input control.

### FieldDecorator Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `tag` | HTML tag rendered for the outer shell element. | `"div" \| "span"` | `"div"` |
| `title` | Native `title` tooltip attribute on the shell element. | `string` | - |
| `id` | Pass the same `id` to the inner native control so the visible floating label associates with it. | `string` | - |
| `placeholder` | Floating label or placeholder text. | `string` | - |
| `hint` | Enables the floating hint label. | `boolean` | `false` |
| `hintCenter` | Vertically centers the resting floating label; set to `false` for multiline controls. | `boolean` | `true` |
| `value` | Current field value used to float the label and toggle the clear button; `0` and `false` count as filled, while `[]`, `""`, and nullish values count as empty. | `unknown` | - |
| `focused` | Marks the shell as focused (floats the hint label). | `boolean` | `false` |
| `composing` | Marks active IME composition (keeps the hint label floated). | `boolean` | `false` |
| `size` | Shell size from `xs` through `xl`. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | Shell surface and border variant. | `"outline" \| "filled" \| "standard"` | `"outline"` |
| `disabled` | Applies disabled visual styling (set native `disabled` and ARIA descriptions on the inner control itself). | `boolean` | `false` |
| `readOnly` | Applies read-only visual styling. | `boolean` | `false` |
| `status` | Semantic status color controlling border, underline, surface and focus ring | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `clearable` | Displays a clear button when the field is editable and non-empty. | `boolean` | `false` |
| `loading` | Displays busy feedback on the shell without altering the control's disabled state. | `boolean` | `false` |
| `loadingMode` | Loading indicator style (`"default"` inline icon or `"line"` bottom progress line). | `"default" \| "line"` | `"default"` |
| `cursor` | Custom CSS cursor on the shell wrapper. | `CSSProperties["cursor"]` | - |

### FieldDecorator Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Inner native or composite control wrapped by the shell. |
| `prefix` | `ReactNode` | Leading adornment rendered before the control. |
| `suffix` | `ReactNode` | Trailing adornment rendered after the control. |
| `loadingIcon` | `ReactNode` | Custom inline loading indicator when `loadingMode="default"`. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; spread `scope.buttonProps` to preserve accessible naming, focus retention, and click handling. |

### FieldDecorator Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | Fired when the clear button is activated so the owner can clear the value. |

### FieldDecorator Methods

`ref` (`FieldDecoratorInstance`) forwards to the wrapper `HTMLElement` (`HTMLDivElement` or `HTMLSpanElement`).

## Types

```ts
import {
  FieldDecorator,
  type FieldDecoratorInstance,
  type FieldDecoratorLoadingMode,
  type FieldDecoratorLoadingProps,
  type FieldDecoratorOpenTriggerTarget,
  type FieldDecoratorProps,
  type FieldDecoratorSize,
  type FieldDecoratorVariant,
} from '@maple-design/ui-react'
```

```ts
export type FieldDecoratorLoadingMode = (typeof fieldLoadingModes)[number]
export type FieldDecoratorVariant = NonNullable<InputProps["variant"]>
export type FieldDecoratorSize = NonNullable<InputProps["size"]>
export type FieldDecoratorInstance = HTMLElement
export type FieldDecoratorOpenTriggerTarget = "field" | "icon"
```

## Keyboard focus

`variant="outline"` indicates focus through its border, `variant="filled"` through its background fill, and `variant="standard"` through its bottom underline. Clear, password-toggle, and number-stepper buttons retain their own keyboard focus indicators. `readOnly` fields remain focusable, while `disabled` and error (`status="danger"`) colors take precedence over focus colors.

Use `--mp-field-caret-color` (default `currentColor`) to style the input caret across `Input`, `InputNumber`, and `Textarea` without altering text color; each input component also supports its own caret-color CSS variable override. Focus and error colors apply to floating hints and field borders.

### Shared field loading

`loading` displays the shared field loading indicator, and `loadingMode` selects `'default'` (inline spinner) or `'line'` (indeterminate bottom progress line), defaulting to `'default'`. Rendering is handled uniformly by `FieldDecorator` and does not implicitly change `disabled` or `readOnly`; set those props explicitly when editing should be blocked during loading.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-field-blur-color` | `var(--mp-sys-color-content-tertiary)` | `border-bottom`, `color` |
| `--mp-field-border-radius` | `var(--mp-sys-control-border-radius)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--mp-field-border-width` | `var(--mp-sys-control-border-width)` | `border`, `border-bottom`, `margin-inline-start`, `margin-left`, `min-height`, `padding-inline-start` |
| `--mp-field-box-shadow` | `none` | `box-shadow` |
| `--mp-field-caret-color` | `currentColor` | `caret-color` |
| `--mp-field-clear-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-field-clear-icon-size` | `var(--mp-field-icon-size)` | `font-size` |
| `--mp-field-clear-padding` | `4px` | `padding` |
| `--mp-field-clear-border-radius` | `50%` | `border-radius` |
| `--mp-field-clear-visibility` | `visible` | `visibility` |
| `--mp-field-content-gap` | `8px` | `gap`, `padding-inline-end`, `padding-inline-start` |
| `--mp-field-content-padding-vertical` | `8px` | `padding`, `top` |
| `--mp-field-control-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-field-control-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `-webkit-text-fill-color`, `color` |
| `--mp-field-error-color` | `var(--mp-sys-color-status-danger)` | `border-bottom-color`, `border-color`, `color` |
| `--mp-field-color-focus` | `var(--mp-sys-color-accent)` | `border-bottom-color`, `color` |
| `--mp-field-hint-duration` | `0.2s` | `transition` |
| `--mp-field-hint-scale` | `0.75` | `font-size`, `top`, `transform` |
| `--mp-field-hint-space` | `4px` | `padding`, `padding-inline-start` |
| `--mp-field-icon-size` | `20px` | `font-size` |
| `--mp-field-line-height` | `1.5` | `line-height`, `top` |
| `--mp-field-loading-color` | `var(--mp-field-color-focus)` | `color` |
| `--mp-field-loading-duration` | `1s` | `animation` |
| `--mp-field-loading-line-size` | `2px` | `height` |
| `--mp-field-padding-horizontal` | `16px` | `inset-inline-start`, `margin-inline-end`, `margin-inline-start`, `max-width`, `padding`, `padding-inline-end`, `padding-inline-start`, `width` |
| `--mp-field-placeholder-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-field-prefix-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-field-size-lg-font-size` | `16px` | `font-size` |
| `--mp-field-size-lg-height` | `var(--mp-sys-control-height-lg)` | `flex`, `height`, `min-height` |
| `--mp-field-size-md-font-size` | `16px` | `font-size` |
| `--mp-field-size-md-height` | `var(--mp-sys-control-height-sm)` | `flex`, `height`, `min-height` |
| `--mp-field-size-sm-font-size` | `14px` | `font-size` |
| `--mp-field-size-sm-height` | `calc(var(--mp-sys-control-height-xs) - 4px)` | `flex`, `height`, `min-height` |
| `--mp-field-size-xl-font-size` | `18px` | `font-size` |
| `--mp-field-size-xl-height` | `calc(var(--mp-sys-control-height-xl) + 4px)` | `flex`, `height`, `min-height` |
| `--mp-field-size-xs-font-size` | `12px` | `font-size` |
| `--mp-field-size-xs-height` | `calc(var(--mp-sys-control-height-xs) - 12px)` | `flex`, `height`, `min-height` |
| `--mp-field-status-danger-background-color` | `var(--mp-field-variant-filled-background-color-error)` | `background` |
| `--mp-field-status-danger-color` | `var(--mp-field-error-color)` | `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-info-background-color` | `color-mix(in srgb, var(--mp-field-status-info-color) 12%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-primary-background-color` | `color-mix(in srgb, var(--mp-field-status-primary-color) 12%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-secondary-background-color` | `color-mix(in srgb, var(--mp-field-status-secondary-color) 10%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-success-background-color` | `color-mix(in srgb, var(--mp-field-status-success-color) 12%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-tertiary-background-color` | `color-mix(in srgb, var(--mp-field-status-tertiary-color) 10%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-warning-background-color` | `color-mix(in srgb, var(--mp-field-status-warning-color) 12%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-suffix-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-field-variant-filled-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-field-variant-filled-background-color-disabled` | `var(--mp-sys-color-fill-subtle)` | `background` |
| `--mp-field-variant-filled-background-color-error` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-tonal-mix), var(--mp-sys-color-surface-default))` | `background` |
| `--mp-field-variant-filled-background-color-focus` | `var(--mp-sys-color-fill-default)` | `background` |
| `--mp-field-variant-filled-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-field-variant-outline-background-color` | `transparent` | `background` |
| `--mp-field-variant-outline-border-color` | `var(--mp-sys-color-border-default)` | `border`, `border-color` |
| `--mp-field-variant-outline-border-color-disabled` | `var(--mp-sys-color-border-subtle)` | `border-color` |
| `--mp-field-variant-outline-border-color-error` | `var(--mp-sys-color-status-danger)` | Component styling |
| `--mp-field-variant-outline-border-color-focus` | `var(--mp-sys-color-accent)` | `border-color` |
| `--mp-field-variant-outline-border-color-hover` | `color-mix(in srgb, var(--mp-field-variant-outline-border-color) 80%, var(--mp-sys-color-border-strong))` | `border-color` |
| `--mp-field-variant-standard-line-color` | `var(--mp-field-blur-color)` | `border-bottom` |
| `--mp-field-variant-standard-line-color-disabled` | `var(--mp-sys-color-border-subtle)` | `border-bottom-color` |
| `--mp-field-variant-standard-line-color-error` | `var(--mp-field-error-color)` | Component styling |
| `--mp-field-variant-standard-line-color-focus` | `var(--mp-field-color-focus)` | `border-bottom-color` |
| `--mp-field-variant-standard-line-size` | `1px` | `border-bottom` |
| `--mp-field-variant-standard-line-size-focus` | `2px` | `border-bottom-width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-field-blur-color: var(--mp-sys-color-content-tertiary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->


### Error and disabled borders

Prefix these suffixes with `--c-field-` / `--mp-field-`: `variant-outline-border-color-error` controls outline error borders; `variant-standard-line-color-error` controls standard error underlines; `variant-standard-line-color-disabled` controls standard disabled underlines and defaults to system border-subtle. Disabled overrides error, hover and focus. All three support local overrides. `field-error-color` still controls error text.
