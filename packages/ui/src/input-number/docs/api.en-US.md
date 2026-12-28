## API

Import `InputNumber`, `InputNumberProps`, `InputNumberHandle`, and `InputNumberInstance` from `@maple-design/ui-react/input-number`. The stylesheet is `@maple-design/ui-react/input-number/style`.

### InputNumber Props

Intermediate text may remain while typing; committed values are normalized against `min`, `max`, and `precision`. Step buttons use the value and bounds active after focusing the field, and hold-to-repeat tracks the initiating pointer (disabling an enclosing native `fieldset` ends the active hold immediately; press again once re-enabled). Confirming immediately after consecutive steps in `"popup"` mode commits the latest draft.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled numeric value (`InputNumberValue` accepts `number`, `null`, or `undefined`). | `number \| null` | - |
| `defaultValue` | Initial numeric value in uncontrolled mode. | `number` | - |
| `min` | Minimum allowed committed value. | `number` | - |
| `max` | Maximum allowed committed value. | `number` | - |
| `step` | Step increment/decrement interval. | `number` | `1` |
| `precision` | Decimal precision applied on normalization and display. | `number` | - |
| `formatter` | Formats numeric text for display; an in-progress edit is discarded if this callback synchronously replaces the value, locks the field, or unmounts it. | `(text: string) => string` | - |
| `parser` | Parses entered display text back into numeric text; an in-progress edit is discarded if this callback synchronously replaces the value, locks the field, or unmounts it. | `(text: string) => string` | - |
| `mode` | Layout mode: `"embed"` inline steppers, `"button"` flanking steppers, or `"input"` plain text field. | `"embed" \| "button" \| "input"` | `"embed"` |
| `incrementButton` | Shows or hides the increment stepper button. | `boolean` | `true` |
| `decrementButton` | Shows or hides the decrement stepper button. | `boolean` | `true` |
| `press` | Enables press-and-hold continuous stepping. | `boolean` | `true` |
| `disableInput` | Disables direct keyboard typing while keeping stepper controls active. | `boolean` | `false` |
| `disableIncrement` | Disables the increment button individually. | `boolean` | `false` |
| `disableDecrement` | Disables the decrement button individually. | `boolean` | `false` |
| `disabled` | Disables the entire field. | `boolean` | - |
| `readOnly` | Makes the field read-only. | `boolean` | - |
| `clearable` | Enables the clear button. | `boolean` | `false` |
| `emptyValue` | Value written when clearing (accepts a factory function; direct clearing is cancelled if the factory synchronously replaces the value, locks the field, or unmounts it). | `NumberModel \| (() => NumberModel)` | - |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | `[null, undefined]` |
| `modelEvent` | Event timing at which model updates publish (`"change"` or `"input"`). | `"change" \| "input"` | `"change"` |
| `editMode` | `"direct"` edits in place; `"popup"` edits a draft in a modal sheet and publishes on confirmation. | `"direct" \| "popup"` | `"direct"` |
| `open` | Controlled visibility of the popup editor. | `boolean` | - |
| `defaultOpen` | Initial visibility of the popup editor in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Portal mount target for the popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Commit guard returning a boolean or Promise, or calling `done`; denied commits can be retried. | `(payload: { value: NumberModel; previousValue: NumberModel }, done: BeforeHookDone, context: { signal: AbortSignal }) => BeforeHookResult` | - |
| `readPretty` | Renders read-pretty presentation. | `boolean` | - |
| `emptyText` | Fallback text displayed in `readPretty` mode when empty. | `string` | `"-"` |
| `size` | Field size. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | Visual field variant. | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | Enables floating hint presentation. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Displays loading feedback. | `boolean` | `false` |
| `loadingMode` | Loading indicator style. | `"default" \| "line"` | `"default"` |
| `instanceRef` | Imperative `InputNumberHandle` reference. | `Ref<InputNumberHandle>` | - |

### InputNumber Slots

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

### InputNumber Events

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

### InputNumber Methods

`ref` (`InputNumberInstance`) forwards to the native `HTMLInputElement`. Pass `instanceRef` to access `InputNumberHandle`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the input (opening the deferred popup editor first if collapsed). |
| `blur` | `() => void` | Blurs the active input. |
| `select` | `() => void` | Selects the input text. |
| `inputRef` | `readonly HTMLInputElement \| null` | Read-only getter returning the mounted native `<input>` element. |

## Types

```ts
import {
  InputNumber,
  inputNumberModelEvents,
  type InputNumberEmits,
  type InputNumberExpose,
  type InputNumberFormatter,
  type InputNumberHandle,
  type InputNumberInstance,
  type InputNumberMode,
  type InputNumberModelEvent,
  type InputNumberParser,
  type InputNumberProps,
  type InputNumberSize,
  type InputNumberSlots,
  type InputNumberValue,
  type InputNumberVariant,
} from '@maple-design/ui-react'
```

```ts
export type InputNumberHandle = InputHandle
export type InputNumberInstance = HTMLInputElement
export type InputNumberMode = NonNullable<InputNumberProps["mode"]>
export type InputNumberModelEvent = NonNullable<InputNumberProps["modelEvent"]>
export type InputNumberSize = NonNullable<InputNumberProps["size"]>
export type InputNumberVariant = NonNullable<InputNumberProps["variant"]>
export type InputNumberFormatter = NonNullable<InputNumberProps["formatter"]>
export type InputNumberParser = NonNullable<InputNumberProps["parser"]>
```

## CSS Variables

Shared field appearance still uses FieldDecorator `--mp-field-*` tokens.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-input-number-addon-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-input-number-addon-border-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-input-number-addon-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-input-number-border-radius` | `var(--mp-field-border-radius)` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--mp-input-number-border-width` | `1px` | `border`, `border-bottom`, `border-end-end-radius`, `border-end-start-radius`, `border-inline-end`, `border-inline-start`, `border-start-end-radius`, `border-start-start-radius`, `border-top`, `margin-inline-start` |
| `--mp-input-number-caret-color` | `var(--mp-field-caret-color)` | `caret-color` |
| `--mp-input-number-size-lg-step-button-width` | `var(--mp-sys-control-height-lg)` | `width` |
| `--mp-input-number-size-md-step-button-width` | `var(--mp-sys-control-height-md)` | `width` |
| `--mp-input-number-size-sm-step-button-width` | `var(--mp-sys-control-height-sm)` | `width` |
| `--mp-input-number-size-xl-step-button-width` | `var(--mp-sys-control-height-xl)` | `width` |
| `--mp-input-number-size-xs-step-button-width` | `var(--mp-sys-control-height-xs)` | `width` |
| `--mp-input-number-step-button-background-color-active` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-input-number-step-button-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-input-number-step-button-border-color` | `var(--mp-sys-color-border-subtle)` | `border-inline-end`, `border-inline-start`, `border-top` |
| `--mp-input-number-step-button-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-input-number-step-button-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-input-number-step-button-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-input-number-step-button-icon-size` | `14px` | `font-size` |
| `--mp-input-number-step-button-transition-duration` | `0.2s` | `transition` |
| `--mp-input-number-step-button-width` | `var(--mp-sys-control-height-md)` | `width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-input-number-addon-background-color: var(--mp-sys-color-surface-muted);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
