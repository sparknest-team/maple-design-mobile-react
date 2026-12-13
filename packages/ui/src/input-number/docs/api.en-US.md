## InputNumber API

Import `InputNumber`, `InputNumberProps`, `InputNumberHandle`, and `InputNumberInstance` from `@maple-design/ui-react/input-number`. The stylesheet is `@maple-design/ui-react/input-number/style`.

### Props

Intermediate text may remain while typing; committed values are normalized against `min`, `max`, and `precision`. Step buttons use the value and bounds active after focusing the field, and hold-to-repeat tracks the initiating pointer (disabling an enclosing native `fieldset` ends the active hold immediately; press again once re-enabled). Confirming immediately after consecutive steps in `"popup"` mode commits the latest draft.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | - | Controlled numeric value (`InputNumberValue` accepts `number`, `null`, or `undefined`). |
| `defaultValue` | `number` | - | Initial numeric value in uncontrolled mode. |
| `min` | `number` | - | Minimum allowed committed value. |
| `max` | `number` | - | Maximum allowed committed value. |
| `step` | `number` | `1` | Step increment/decrement interval. |
| `precision` | `number` | - | Decimal precision applied on normalization and display. |
| `formatter` | `(text: string) => string` | - | Formats numeric text for display; an in-progress edit is discarded if this callback synchronously replaces the value, locks the field, or unmounts it. |
| `parser` | `(text: string) => string` | - | Parses entered display text back into numeric text; an in-progress edit is discarded if this callback synchronously replaces the value, locks the field, or unmounts it. |
| `mode` | `"embed" \| "button" \| "input"` | `"embed"` | Layout mode: `"embed"` inline steppers, `"button"` flanking steppers, or `"input"` plain text field. |
| `incrementButton` | `boolean` | `true` | Shows or hides the increment stepper button. |
| `decrementButton` | `boolean` | `true` | Shows or hides the decrement stepper button. |
| `press` | `boolean` | `true` | Enables press-and-hold continuous stepping. |
| `disableInput` | `boolean` | `false` | Disables direct keyboard typing while keeping stepper controls active. |
| `disableIncrement` | `boolean` | `false` | Disables the increment button individually. |
| `disableDecrement` | `boolean` | `false` | Disables the decrement button individually. |
| `disabled` | `boolean` | - | Disables the entire field. |
| `readOnly` | `boolean` | - | Makes the field read-only. |
| `clearable` | `boolean` | `false` | Enables the clear button. |
| `emptyValue` | `NumberModel \| (() => NumberModel)` | - | Value written when clearing (accepts a factory function; direct clearing is cancelled if the factory synchronously replaces the value, locks the field, or unmounts it). |
| `emptyValues` | `readonly unknown[]` | `[null, undefined]` | Values treated as empty. |
| `modelEvent` | `"change" \| "input"` | `"change"` | Event timing at which model updates publish (`"change"` or `"input"`). |
| `editMode` | `"direct" \| "popup"` | `"direct"` | `"direct"` edits in place; `"popup"` edits a draft in a modal sheet and publishes on confirmation. |
| `open` | `boolean` | - | Controlled visibility of the popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the popup editor in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount target for the popup editor. |
| `beforeCommit` | `(payload: { value: NumberModel; previousValue: NumberModel }, done: BeforeHookDone, context: { signal: AbortSignal }) => BeforeHookResult` | - | Commit guard returning a boolean or Promise, or calling `done`; denied commits can be retried. |
| `readPretty` | `boolean` | - | Renders read-pretty presentation. |
| `emptyText` | `string` | `"-"` | Fallback text displayed in `readPretty` mode when empty. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Field size. |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | Visual field variant. |
| `hint` | `boolean` | `false` | Enables floating hint presentation. |
| `error` | `boolean` | - | Displays error styling. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `loading` | `boolean` | `false` | Displays loading feedback. |
| `loadingMode` | `"default" \| "line"` | `"default"` | Loading indicator style. |
| `instanceRef` | `Ref<InputNumberHandle>` | - | Imperative `InputNumberHandle` reference. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading adornment inside the field shell. |
| `suffix` | `ReactNode` | Trailing adornment inside the field shell. |
| `prepend` | `ReactNode` | Content rendered outside before the field shell. |
| `append` | `ReactNode` | Content rendered outside after the field shell. |
| `plus` | `ReactNode` | Custom content inside the increment button. |
| `minus` | `ReactNode` | Custom content inside the decrement button. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |
| `renderRead` | `(value: NumberModel, text: string) => ReactNode` | Custom renderer for `readPretty` presentation. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: NumberModel) => void` | Fired when the model value updates. |
| `onChange` | `(value: NumberModel, event: Event) => void` | Fired when the model value updates, along with the originating event. |
| `onInput` | `(value: NumberModel, text: string, event: Event) => void` | Fired during typing with the parsed number, display string, and native event. |
| `onCommit` | `(value: NumberModel, event: Event) => void` | Fired when an edit is committed. |
| `onStep` | `(value: number, direction: "add" \| "subtract", event: Event) => void` | Fired after a successful step with the new number, step direction, and event. |
| `onClear` | `(event: Event) => void` | Fired when the clear button is activated. |
| `onCommitError` | `(error: unknown) => void` | Fired in direct mode when `beforeCommit` throws or rejects. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the popup editor requests to open or close. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the input receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the input loses focus. |

### Instance Methods

`ref` (`InputNumberInstance`) forwards to the native `HTMLInputElement`. Pass `instanceRef` to access `InputNumberHandle`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the input (opening the deferred popup editor first if collapsed). |
| `blur` | `() => void` | Blurs the active input. |
| `select` | `() => void` | Selects the input text. |
| `inputRef` | `readonly HTMLInputElement \| null` | Read-only getter returning the mounted native `<input>` element. |
