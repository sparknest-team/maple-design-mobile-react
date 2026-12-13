## Checkbox API

Import `Checkbox`, `CheckboxGroup` (or `Checkbox.Group`), `CheckboxValue`, `CheckboxInstance`, and `CheckboxGroupInstance` from `@maple-design/ui-react/checkbox`. The component stylesheet is `@maple-design/ui-react/checkbox/style`.

Native form reset restores uncontrolled defaults silently without firing selection callbacks, while controlled choices keep their accepted value; if group members belong to different forms, resetting one form restores only its own options. After a canceled native click (`preventDefault`), the native input re-syncs its checked and indeterminate states to the committed value. During IME composition, `Enter` and `Space` are left to the input method.

### Checkbox Props

Both `Checkbox` and `CheckboxGroup` also accept the field-presentation and popup-editor props listed in **Field Presentation and Popup Props** below. Native input attributes (`name`, `form`, `required`, `aria-label`) target the underlying `<input type="checkbox">`; a grouped child without `name` inherits the group's `name`. Provide `ariaLabel` or `aria-label` whenever custom visuals replace a visible text label.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean \| CheckboxValue[] \| null` | - | Standalone controlled model: a boolean tracks checked state, while an array adds or removes `value`. Inside `CheckboxGroup`, the group owns the model unless `uninjectGroupContext` is set. |
| `defaultChecked` | `boolean \| CheckboxValue[] \| null` | `false` | Standalone initial model in uncontrolled mode. |
| `value` | `string \| number \| boolean` | - | Option identifier added to or removed from an array/group model. |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | Visual variant; group setting takes precedence |
| `size` | `ComponentSize` | `undefined` | Segment control size (`xs`–`xl`); inherits group or form when omitted |
| `status` | `SemanticStatus` | `undefined` | Semantic status color when checked; inherits group when omitted |
| `indeterminate` | `boolean` | `false` | Displays the mixed (indeterminate) visual and ARIA state. |
| `disabled` | `boolean` | - | Disables the checkbox. |
| `readOnly` | `boolean` | - | Makes the checkbox read-only while remaining focusable. |
| `error` | `boolean` | - | Applies error styling. |
| `uninjectGroupContext` | `boolean` | `false` | Opts out of an enclosing `CheckboxGroup` at mount so the checkbox manages its own state. |
| `iconSize` | `number \| string` | - | Size of the checkbox state icon. |
| `checkedColor` | `string` | - | Accent color when checked or indeterminate. |
| `uncheckedColor` | `string` | - | Border/icon color when unchecked. |
| `ripple` | `boolean` | `true` | Enables touch/click ripple feedback. |
| `ariaLabel` | `string` | - | Accessible name for the checkbox input (alias of `aria-label`). |

### Checkbox Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean }) => ReactNode)` | Visible label content or render function receiving `{ checked }`. |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | Replaces the visible checkbox indicator control. |
| `checkedIcon` | `ReactNode` | Custom icon rendered when checked. |
| `uncheckedIcon` | `ReactNode` | Custom icon rendered when unchecked. |
| `indeterminateIcon` | `ReactNode` | Custom icon rendered when indeterminate. |
| `renderRead` | `(value: boolean \| CheckboxValue[] \| null, text: string) => ReactNode` | Custom renderer for `readPretty` mode. |

### Checkbox Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean \| CheckboxValue[] \| null) => void` | Fired when the model updates (runs before `onChange`). |
| `onChange` | `(checked: boolean \| CheckboxValue[] \| null, event?: Event) => void` | Fired when the model updates, receiving the originating native `Event` when available. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change (`editMode="popup"`). |

### Checkbox Instance Methods

Access `CheckboxInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `toggle` | `(checked?: boolean) => void` | Toggles the checked state or sets it to an explicit boolean. |
| `focus` | `(options?: FocusOptions) => void` | Focuses the underlying checkbox input. |
| `blur` | `() => void` | Blurs the underlying checkbox input. |

### CheckboxGroup Props

`CheckboxGroup` and `Checkbox.Group` refer to the same component, supporting either `options` records or declarative `Checkbox` children.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `CheckboxValue[] \| null` | - | Controlled array of selected values. |
| `defaultValue` | `CheckboxValue[]` | `[]` | Initial uncontrolled array of selected values. |
| `max` | `number` | - | Maximum number of selections allowed. |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | Group visual variant |
| `size` | `ComponentSize` | `undefined` | Group segment size (`xs`–`xl`); inherits form when omitted |
| `status` | `SemanticStatus` | `undefined` | Semantic status color inherited by checked items |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Layout axis of grouped checkboxes. |
| `block` | `boolean` | `false` | Whether to stretch to the parent width; equal-width items in horizontal segmented variants. |
| `options` | `readonly (CheckboxValue \| CheckboxOption)[] \| OptionsLoader` | - | Primitives, option records, or an async/sync loader receiving `("", { signal })`. |
| `fieldNames` | `ChoiceFieldNames` | - | Maps custom keys for `value`, `label`, `disabled`, `readonly`, and `indeterminate`. |
| `disabled` | `boolean` | - | Disables all checkboxes in the group. |
| `readOnly` | `boolean` | - | Makes all checkboxes in the group read-only. |
| `error` | `boolean` | - | Displays error styling on the group. |
| `name` | `string` | - | Shared `name` attribute inherited by child checkboxes that omit their own `name`. |
| `ariaLabel` | `string` | - | Accessible name for the checkbox group. |

### CheckboxGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Checkbox` children. |
| `renderLabel` | `(state: { data: CheckboxOption; checked: boolean }) => ReactNode` | Custom label renderer for options generated from `options`. |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | Custom indicator renderer shared across checkboxes in the group. |
| `renderRead` | `(value: CheckboxValue[] \| null, text: string) => ReactNode` | Custom renderer for `readPretty` mode. |

### CheckboxGroup Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: CheckboxValue[] \| null) => void` | Fired when the selected values array updates. |
| `onChange` | `(value: CheckboxValue[] \| null, event?: Event) => void` | Fired when the selected values array updates, receiving the native `Event` when available. |
| `onLoadError` | `(error: unknown) => void` | Fired when a remote `options` loader throws or rejects. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change (`editMode="popup"`). |

### CheckboxGroup Instance Methods

Access `CheckboxGroupInstance` via `ref`. Bulk helpers respect `max` and preserve disabled or read-only selections; a controlled parent decides whether to adopt the returned proposal.

| Method | Signature | Description |
| --- | --- | --- |
| `checkAll` | `() => CheckboxValue[]` | Selects all interactive options up to `max` and returns the proposed value array. |
| `inverseAll` | `() => CheckboxValue[]` | Inverts interactive selections within `max` and returns the proposed value array. |

### Field Presentation and Popup Props

Shared by both `Checkbox` and `CheckboxGroup`:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `editMode` | `"direct" \| "popup"` | `"direct"` | Pass `"popup"` for deferred mobile popup editing; consecutive edits update the latest draft and canceling discards queued click/keyboard events. |
| `open` | `boolean` | - | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the deferred popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container for the popup editor. |
| `beforeCommit` | `CommitGuard<V>` | - | Synchronous or asynchronous guard checked before committing a popup draft. |
| `clearable` | `boolean` | `false` | Enables clearing the field value. |
| `emptyValue` | `V \| (() => V)` | - | Value produced when clearing. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty. |
| `readPretty` | `boolean` | - | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Fallback text displayed in `readPretty` mode when empty. |
