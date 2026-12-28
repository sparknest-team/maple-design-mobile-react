## API

Import `Radio`, `RadioGroup` (aliased as `Radio.Group`), `RadioValue`, `RadioInstance` and `RadioGroupInstance` from `@maple-design/ui-react/radio`. The component stylesheet is `@maple-design/ui-react/radio/style`.

### Radio Props

On native form reset, uncontrolled items restore their initial value while controlled items keep the value accepted by their owner; a group spanning multiple forms retains a choice owned by another form, and resetting emits no selection callbacks. Native attributes (`name`, `form`, `required`, `aria-label`) target the underlying radio `<input>`, and items without an explicit `name` inherit the enclosing group's `name`; supply `ariaLabel` or `aria-label` when there is no visible label. In deferred popup editing (`editMode="popup"`), consecutive interactions in an open editor each operate on the latest draft, and cancelling the editor discards queued click and keyboard events.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Controlled standalone model value; checked when equal to `value`. | `RadioValue \| null` | `undefined` |
| `defaultValue` | Initial standalone model value in uncontrolled mode. | `RadioValue \| null` | `null` |
| `value` | Option value represented by this radio (`string \| number \| boolean`). | `RadioValue` | `true` |
| `variant` | Chooses standard radio indicator, `'capsule'`, `'enclosed'`, or `'outline'` button appearance. | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | Segment control size (`xs`–`xl`); inherits group or form when omitted | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | Semantic status color when checked; inherits group when omitted | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `disabled` | Disables user interaction. | `boolean` | `undefined` |
| `readOnly` | Keeps the control focusable while preventing selection changes. | `boolean` | `undefined` |
| `name` | Native `<input>` `name`; inherited from `RadioGroup` when omitted. | `string` | - |
| `ariaLabel` | Accessible label for the radio control. | `string` | - |
| `iconSize` | Indicator icon size in `'radio'` variant. | `number \| string` | - |
| `checkedColor` | Icon color when checked. | `string` | - |
| `uncheckedColor` | Icon color when unchecked. | `string` | - |
| `ripple` | Enables press ripple feedback in `'radio'` appearance. | `boolean` | `true` |
| `uninjectGroupContext` | Opts out of an enclosing `RadioGroup` context at mount when `true`. | `boolean` | `false` |
| `editMode` | Field presentation mode; pass `'popup'` for deferred overlay editing. | `'direct' \| 'popup'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | `undefined` |
| `defaultOpen` | Initial popup editor visibility in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Validation guard run before committing a deferred edit. | `FormBeforeFieldCommit` | - |
| `clearable` | Enables clearing the selection in field / popup presentation. | `boolean` | `false` |
| `emptyValue` | Value published when cleared. | `RadioValue \| null \| (() => RadioValue \| null)` | `undefined` |
| `emptyValues` | Custom values treated as empty by field validation. | `readonly unknown[]` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | `undefined` |
| `emptyText` | Placeholder text for empty values in read-pretty mode. | `string` | - |

### Radio Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean; disabled: boolean }) => ReactNode)` | Label content or render function receiving checked and disabled state. |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | Replaces the radio indicator control completely. |
| `checkedIcon` | `ReactNode` | Custom icon node shown when checked. |
| `uncheckedIcon` | `ReactNode` | Custom icon node shown when unchecked. |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | Customizes the `readPretty` presentation. |

### Radio Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | Fired first when the model value updates. |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | Fired after `onValueChange` with the updated value and originating native event when available. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change. |
| `onClick` | `(event: MouseEvent<HTMLInputElement>) => void` | Click handler forwarded to the radio input. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Focus handler forwarded to the radio input. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Blur handler forwarded to the radio input. |

### Radio Methods

`ref` exposes `RadioInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `() => void` | Programmatically selects this radio when enabled and writable. |
| `focus` | `(options?: FocusOptions) => void` | Focuses the underlying radio input or active popup editor. |
| `blur` | `() => void` | Blurs the underlying radio input or active popup editor. |

### RadioGroup Props

Arrow keys, Home and End navigate within the group, with Left and Right following reading direction (LTR / RTL). Radio activation and group keyboard navigation are skipped during IME text composition. Arrow navigation skips radios disabled by an enclosing native `fieldset`, while enabled controls inside its first `legend` remain navigable.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selected value of the group. | `RadioValue \| null` | `undefined` |
| `defaultValue` | Initial selected value in uncontrolled mode. | `RadioValue \| null` | `null` |
| `options` | Array of primitives or option records, or an async `('', { signal })` loader function. | `ChoiceOptions` | - |
| `fieldNames` | Maps `value`, `label`, `disabled` and `readonly` to custom option record keys. | `ChoiceFieldNames` | - |
| `orientation` | Layout direction of radios in the group. | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `block` | Whether to stretch to the parent width; equal-width items in horizontal segmented variants. | `boolean` | `false` |
| `size` | Size scale applied to group items. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `status` | Semantic status color inherited by checked items | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `variant` | Shared visual variant for items in the group. | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `name` | Shared `name` applied to native radio inputs in the group. | `string` | - |
| `disabled` | Disables all radios in the group. | `boolean` | `undefined` |
| `readOnly` | Makes all radios in the group read-only. | `boolean` | `undefined` |
| `ariaLabel` | Accessible label for the radio group. | `string` | - |
| `editMode` | Direct inline or deferred popup editing mode. | `'direct' \| 'popup'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility of the deferred popup editor. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Validation guard run before committing a deferred popup edit. | `FormBeforeFieldCommit` | - |
| `clearable` | Allows clearing the group selection. | `boolean` | `false` |
| `emptyValue` | Value published when cleared. | `RadioValue \| null \| (() => RadioValue \| null)` | `undefined` |
| `emptyValues` | Custom values treated as empty. | `readonly unknown[]` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | `undefined` |
| `emptyText` | Placeholder text for empty values in read-pretty mode. | `string` | - |

### RadioGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Radio` child elements. |
| `renderLabel` | `(state: { data: RadioOption; checked: boolean }) => ReactNode` | Customizes option labels when rendering from `options`. |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | Shared custom indicator renderer for items in the group. |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | Customizes the group's `readPretty` presentation. |

### RadioGroup Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | First callback fired when the group value updates. |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | Fired after `onValueChange` with the updated value and originating native event when available. |
| `onLoadError` | `(reason: unknown) => void` | Fired when an async `options` loader rejects. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Keydown handler on the group root; call `event.preventDefault()` to suppress built-in arrow, Home and End navigation. |

### RadioGroup Methods

In direct presentation, `RadioGroup`'s `ref` (typed as `RadioGroupInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  RadioGroup,
  Radio,
  type RadioEmits,
  type RadioExpose,
  type RadioGroupEmits,
  type RadioGroupInstance,
  type RadioGroupProps,
  type RadioGroupSlots,
  type RadioInstance,
  type RadioOption,
  type RadioProps,
  type RadioSlots,
  type RadioValue,
  type RadioVariant,
} from '@maple-design/ui-react'
```

```ts
export type RadioValue = string | number | boolean
export type RadioVariant = (typeof radioVariants)[number]
export type RadioInstance = RadioExpose
export type RadioGroupInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-radio-action-padding` | `6px` | `padding` |
| `--mp-radio-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-radio-control-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-radio-control-border-width` | `2px` | `border` |
| `--mp-radio-control-color` | `var(--mp-sys-color-border-default)` | `border-color`, `color` |
| `--mp-radio-control-color-checked` | `var(--mp-sys-color-accent)` | `background`, `border-color`, `color` |
| `--mp-radio-control-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-radio-control-color-error` | `var(--mp-sys-color-content-danger)` | `border-color`, `box-shadow`, `color` |
| `--mp-radio-control-size` | `24px` | `font-size`, `height`, `width` |
| `--mp-radio-group-gap` | `0` | `gap` |
| `--mp-radio-label-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-radio-label-gap` | `0` | `margin-inline-start` |
| `--mp-radio-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-radio-label-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-radio-outline-border-radius` | `var(--mp-sys-control-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--mp-radio-segment-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-radio-status-danger-background-color` | `var(--mp-radio-status-danger-color)` | `background` |
| `--mp-radio-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-radio-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-radio-status-default-background-color` | `var(--mp-radio-status-default-color)` | `background` |
| `--mp-radio-status-default-color` | `var(--mp-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--mp-radio-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-radio-status-info-background-color` | `var(--mp-radio-status-info-color)` | `background` |
| `--mp-radio-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-radio-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-radio-status-primary-background-color` | `var(--mp-radio-status-primary-color)` | `background` |
| `--mp-radio-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-radio-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-radio-status-secondary-background-color` | `var(--mp-radio-status-secondary-color)` | `background` |
| `--mp-radio-status-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--mp-radio-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-radio-status-success-background-color` | `var(--mp-radio-status-success-color)` | `background` |
| `--mp-radio-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-radio-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-radio-status-tertiary-background-color` | `var(--mp-radio-status-tertiary-color)` | `background` |
| `--mp-radio-status-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--mp-radio-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-radio-status-warning-background-color` | `var(--mp-radio-status-warning-color)` | `background` |
| `--mp-radio-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-radio-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-radio-action-padding: 6px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
