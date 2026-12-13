## Radio API

Import `Radio`, `RadioGroup` (aliased as `Radio.Group`), `RadioValue`, `RadioInstance` and `RadioGroupInstance` from `@maple-design/ui-react/radio`. The component stylesheet is `@maple-design/ui-react/radio/style`.

### Radio Props

On native form reset, uncontrolled items restore their initial value while controlled items keep the value accepted by their owner; a group spanning multiple forms retains a choice owned by another form, and resetting emits no selection callbacks. Native attributes (`name`, `form`, `required`, `aria-label`) target the underlying radio `<input>`, and items without an explicit `name` inherit the enclosing group's `name`; supply `ariaLabel` or `aria-label` when there is no visible label. In deferred popup editing (`editMode="popup"`), consecutive interactions in an open editor each operate on the latest draft, and cancelling the editor discards queued click and keyboard events.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `RadioValue \| null` | `undefined` | Controlled standalone model value; checked when equal to `value`. |
| `defaultValue` | `RadioValue \| null` | `null` | Initial standalone model value in uncontrolled mode. |
| `value` | `RadioValue` | `true` | Option value represented by this radio (`string \| number \| boolean`). |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | Chooses standard radio indicator, `'capsule'`, `'enclosed'`, or `'outline'` button appearance. |
| `size` | `ComponentSize` | `undefined` | Segment control size (`xs`–`xl`); inherits group or form when omitted |
| `status` | `SemanticStatus` | `undefined` | Semantic status color when checked; inherits group when omitted |
| `disabled` | `boolean` | `undefined` | Disables user interaction. |
| `readOnly` | `boolean` | `undefined` | Keeps the control focusable while preventing selection changes. |
| `error` | `boolean` | `undefined` | Applies validation error styling. |
| `name` | `string` | - | Native `<input>` `name`; inherited from `RadioGroup` when omitted. |
| `ariaLabel` | `string` | - | Accessible label for the radio control. |
| `iconSize` | `number \| string` | - | Indicator icon size in `'radio'` variant. |
| `checkedColor` | `string` | - | Icon color when checked. |
| `uncheckedColor` | `string` | - | Icon color when unchecked. |
| `ripple` | `boolean` | `true` | Enables press ripple feedback in `'radio'` appearance. |
| `uninjectGroupContext` | `boolean` | `false` | Opts out of an enclosing `RadioGroup` context at mount when `true`. |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | Field presentation mode; pass `'popup'` for deferred overlay editing. |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial popup editor visibility in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the deferred popup editor. |
| `beforeCommit` | `BeforeFieldCommit` | - | Validation guard run before committing a deferred edit. |
| `clearable` | `boolean` | `false` | Enables clearing the selection in field / popup presentation. |
| `emptyValue` | `RadioValue \| null \| (() => RadioValue \| null)` | `undefined` | Value published when cleared. |
| `emptyValues` | `readonly unknown[]` | - | Custom values treated as empty by field validation. |
| `readPretty` | `boolean` | `undefined` | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Placeholder text for empty values in read-pretty mode. |

### Radio Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean; disabled: boolean }) => ReactNode)` | Label content or render function receiving checked and disabled state. |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | Replaces the radio indicator control completely. |
| `checkedIcon` | `ReactNode` | Custom icon node shown when checked. |
| `uncheckedIcon` | `ReactNode` | Custom icon node shown when unchecked. |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | Customizes the `readPretty` presentation. |

### Radio Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | Fired first when the model value updates. |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | Fired after `onValueChange` with the updated value and originating native event when available. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change. |
| `onClick` | `(event: MouseEvent<HTMLInputElement>) => void` | Click handler forwarded to the radio input. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Focus handler forwarded to the radio input. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Blur handler forwarded to the radio input. |

### Radio Instance Methods

`ref` exposes `RadioInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `() => void` | Programmatically selects this radio when enabled and writable. |
| `focus` | `(options?: FocusOptions) => void` | Focuses the underlying radio input or active popup editor. |
| `blur` | `() => void` | Blurs the underlying radio input or active popup editor. |

### RadioGroup Props

Arrow keys, Home and End navigate within the group, with Left and Right following reading direction (LTR / RTL). Radio activation and group keyboard navigation are skipped during IME text composition. Arrow navigation skips radios disabled by an enclosing native `fieldset`, while enabled controls inside its first `legend` remain navigable.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `RadioValue \| null` | `undefined` | Controlled selected value of the group. |
| `defaultValue` | `RadioValue \| null` | `null` | Initial selected value in uncontrolled mode. |
| `options` | `ChoiceOptions` | - | Array of primitives or option records, or an async `('', { signal })` loader function. |
| `fieldNames` | `ChoiceFieldNames` | - | Maps `value`, `label`, `disabled` and `readonly` to custom option record keys. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout direction of radios in the group. |
| `block` | `boolean` | `false` | Whether to stretch to the parent width; equal-width items in horizontal segmented variants. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Size scale applied to group items. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color inherited by checked items |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | Shared visual variant for items in the group. |
| `name` | `string` | - | Shared `name` applied to native radio inputs in the group. |
| `disabled` | `boolean` | `undefined` | Disables all radios in the group. |
| `readOnly` | `boolean` | `undefined` | Makes all radios in the group read-only. |
| `error` | `boolean` | `undefined` | Applies error state styling to the group. |
| `ariaLabel` | `string` | - | Accessible label for the radio group. |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | Direct inline or deferred popup editing mode. |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the deferred popup editor. |
| `beforeCommit` | `BeforeFieldCommit` | - | Validation guard run before committing a deferred popup edit. |
| `clearable` | `boolean` | `false` | Allows clearing the group selection. |
| `emptyValue` | `RadioValue \| null \| (() => RadioValue \| null)` | `undefined` | Value published when cleared. |
| `emptyValues` | `readonly unknown[]` | - | Custom values treated as empty. |
| `readPretty` | `boolean` | `undefined` | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Placeholder text for empty values in read-pretty mode. |

### RadioGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Radio` child elements. |
| `renderLabel` | `(state: { data: RadioOption; checked: boolean }) => ReactNode` | Customizes option labels when rendering from `options`. |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | Shared custom indicator renderer for items in the group. |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | Customizes the group's `readPretty` presentation. |

### RadioGroup Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | First callback fired when the group value updates. |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | Fired after `onValueChange` with the updated value and originating native event when available. |
| `onLoadError` | `(reason: unknown) => void` | Fired when an async `options` loader rejects. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Keydown handler on the group root; call `event.preventDefault()` to suppress built-in arrow, Home and End navigation. |

### RadioGroup Ref

In direct presentation, `RadioGroup`'s `ref` (typed as `RadioGroupInstance`) points to the root `HTMLDivElement`.
