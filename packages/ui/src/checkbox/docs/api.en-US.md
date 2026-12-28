## API

Import `Checkbox`, `CheckboxGroup` (or `Checkbox.Group`), `CheckboxValue`, `CheckboxInstance`, and `CheckboxGroupInstance` from `@maple-design/ui-react/checkbox`. The component stylesheet is `@maple-design/ui-react/checkbox/style`.

Native form reset restores uncontrolled defaults silently without firing selection callbacks, while controlled choices keep their accepted value; if group members belong to different forms, resetting one form restores only its own options. After a canceled native click (`preventDefault`), the native input re-syncs its checked and indeterminate states to the committed value. During IME composition, `Enter` and `Space` are left to the input method.

### Checkbox Props

Both `Checkbox` and `CheckboxGroup` also accept the field-presentation and popup-editor props listed in **Field Presentation and Popup Props** below. Native input attributes (`name`, `form`, `required`, `aria-label`) target the underlying `<input type="checkbox">`; a grouped child without `name` inherits the group's `name`. Provide `ariaLabel` or `aria-label` whenever custom visuals replace a visible text label.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `checked` | Standalone controlled model: a boolean tracks checked state, while an array adds or removes `value`. Inside `CheckboxGroup`, the group owns the model unless `uninjectGroupContext` is set. | `boolean \| CheckboxValue[] \| null` | - |
| `defaultChecked` | Standalone initial model in uncontrolled mode. | `boolean \| CheckboxValue[] \| null` | `false` |
| `value` | Option identifier added to or removed from an array/group model. | `string \| number \| boolean` | - |
| `variant` | Visual variant; group setting takes precedence | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | Segment control size (`xs`–`xl`); inherits group or form when omitted | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | Semantic status color when checked; inherits group when omitted | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `indeterminate` | Displays the mixed (indeterminate) visual and ARIA state. | `boolean` | `false` |
| `disabled` | Disables the checkbox. | `boolean` | - |
| `readOnly` | Makes the checkbox read-only while remaining focusable. | `boolean` | - |
| `uninjectGroupContext` | Opts out of an enclosing `CheckboxGroup` at mount so the checkbox manages its own state. | `boolean` | `false` |
| `iconSize` | Size of the checkbox state icon. | `number \| string` | - |
| `checkedColor` | Accent color when checked or indeterminate. | `string` | - |
| `uncheckedColor` | Border/icon color when unchecked. | `string` | - |
| `ripple` | Enables touch/click ripple feedback. | `boolean` | `true` |
| `ariaLabel` | Accessible name for the checkbox input (alias of `aria-label`). | `string` | - |

### Checkbox Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean }) => ReactNode)` | Visible label content or render function receiving `{ checked }`. |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | Replaces the visible checkbox indicator control. |
| `checkedIcon` | `ReactNode` | Custom icon rendered when checked. |
| `uncheckedIcon` | `ReactNode` | Custom icon rendered when unchecked. |
| `indeterminateIcon` | `ReactNode` | Custom icon rendered when indeterminate. |
| `renderRead` | `(value: boolean \| CheckboxValue[] \| null, text: string) => ReactNode` | Custom renderer for `readPretty` mode. |

### Checkbox Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean \| CheckboxValue[] \| null) => void` | Fired when the model updates (runs before `onChange`). |
| `onChange` | `(checked: boolean \| CheckboxValue[] \| null, event?: Event) => void` | Fired when the model updates, receiving the originating native `Event` when available. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change (`editMode="popup"`). |

### Checkbox Methods

Access `CheckboxInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `toggle` | `(checked?: boolean) => void` | Toggles the checked state or sets it to an explicit boolean. |
| `focus` | `(options?: FocusOptions) => void` | Focuses the underlying checkbox input. |
| `blur` | `() => void` | Blurs the underlying checkbox input. |

### CheckboxGroup Props

`CheckboxGroup` and `Checkbox.Group` refer to the same component, supporting either `options` records or declarative `Checkbox` children.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled array of selected values. | `CheckboxValue[] \| null` | - |
| `defaultValue` | Initial uncontrolled array of selected values. | `CheckboxValue[]` | `[]` |
| `max` | Maximum number of selections allowed. | `number` | - |
| `variant` | Group visual variant | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | Group segment size (`xs`–`xl`); inherits form when omitted | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | Semantic status color inherited by checked items | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `orientation` | Layout axis of grouped checkboxes. | `"horizontal" \| "vertical"` | `"horizontal"` |
| `block` | Whether to stretch to the parent width; equal-width items in horizontal segmented variants. | `boolean` | `false` |
| `options` | Primitives, option records, or an async/sync loader receiving `("", { signal })`. | `readonly (CheckboxValue \| CheckboxOption)[] \| OptionsLoader` | - |
| `fieldNames` | Maps custom keys for `value`, `label`, `disabled`, `readonly`, and `indeterminate`. | `ChoiceFieldNames` | - |
| `disabled` | Disables all checkboxes in the group. | `boolean` | - |
| `readOnly` | Makes all checkboxes in the group read-only. | `boolean` | - |
| `name` | Shared `name` attribute inherited by child checkboxes that omit their own `name`. | `string` | - |
| `ariaLabel` | Accessible name for the checkbox group. | `string` | - |

Shared by both `Checkbox` and `CheckboxGroup`:

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `editMode` | Pass `"popup"` for deferred mobile popup editing; consecutive edits update the latest draft and canceling discards queued click/keyboard events. | `"direct" \| "popup"` | `"direct"` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled visibility of the deferred popup editor. | `boolean` | `false` |
| `popupContainer` | Portal mount container for the popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Synchronous or asynchronous guard checked before committing a popup draft. | `CommitGuard<V>` | - |
| `clearable` | Enables clearing the field value. | `boolean` | `false` |
| `emptyValue` | Value produced when clearing. | `V \| (() => V)` | - |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | - |
| `emptyText` | Fallback text displayed in `readPretty` mode when empty. | `string` | - |

### CheckboxGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Checkbox` children. |
| `renderLabel` | `(state: { data: CheckboxOption; checked: boolean }) => ReactNode` | Custom label renderer for options generated from `options`. |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | Custom indicator renderer shared across checkboxes in the group. |
| `renderRead` | `(value: CheckboxValue[] \| null, text: string) => ReactNode` | Custom renderer for `readPretty` mode. |

### CheckboxGroup Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: CheckboxValue[] \| null) => void` | Fired when the selected values array updates. |
| `onChange` | `(value: CheckboxValue[] \| null, event?: Event) => void` | Fired when the selected values array updates, receiving the native `Event` when available. |
| `onLoadError` | `(error: unknown) => void` | Fired when a remote `options` loader throws or rejects. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change (`editMode="popup"`). |

### CheckboxGroup Methods

Access `CheckboxGroupInstance` via `ref`. Bulk helpers respect `max` and preserve disabled or read-only selections; a controlled parent decides whether to adopt the returned proposal.

| Method | Signature | Description |
| --- | --- | --- |
| `checkAll` | `() => CheckboxValue[]` | Selects all interactive options up to `max` and returns the proposed value array. |
| `inverseAll` | `() => CheckboxValue[]` | Inverts interactive selections within `max` and returns the proposed value array. |

## Types

```ts
import {
  CheckboxGroup,
  Checkbox,
  type CheckboxExpose,
  type CheckboxGroupExpose,
  type CheckboxGroupInstance,
  type CheckboxGroupProps,
  type CheckboxGroupSlots,
  type CheckboxInstance,
  type CheckboxOption,
  type CheckboxProps,
  type CheckboxSlots,
  type CheckboxValue,
  type CheckboxVariant,
  type ChoiceFieldNames,
} from '@maple-design/ui-react'
```

```ts
export type CheckboxValue = string | number | boolean
export type CheckboxVariant = (typeof checkboxVariants)[number]
export type CheckboxInstance = CheckboxExpose
export type CheckboxGroupInstance = CheckboxGroupExpose
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-checkbox-action-padding` | `6px` | `padding` |
| `--mp-checkbox-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-checkbox-control-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-checkbox-control-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-checkbox-control-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-checkbox-control-color` | `var(--mp-sys-color-border-default)` | `border-color`, `color` |
| `--mp-checkbox-control-color-checked` | `var(--mp-sys-color-accent)` | `background`, `border-color`, `color` |
| `--mp-checkbox-control-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-checkbox-control-color-error` | `var(--mp-sys-color-content-danger)` | `border-color`, `box-shadow`, `color` |
| `--mp-checkbox-control-size` | `24px` | `height`, `width` |
| `--mp-checkbox-group-gap` | `0` | `gap` |
| `--mp-checkbox-label-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-checkbox-label-gap` | `0` | `margin-inline-start` |
| `--mp-checkbox-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-checkbox-label-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-checkbox-mark-color` | `var(--mp-sys-color-content-on-dark)` | `background-color`, `color` |
| `--mp-checkbox-outline-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-checkbox-segment-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-checkbox-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `background-color`, `color` |
| `--mp-checkbox-status-default-color` | `var(--mp-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `background-color`, `color` |
| `--mp-checkbox-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `background-color`, `color` |
| `--mp-checkbox-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `background-color`, `color` |
| `--mp-checkbox-status-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `background-color`, `color` |
| `--mp-checkbox-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `background-color`, `color` |
| `--mp-checkbox-status-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `background-color`, `color` |
| `--mp-checkbox-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `background-color`, `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-checkbox-action-padding: 6px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Reduced motion

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside slots.
