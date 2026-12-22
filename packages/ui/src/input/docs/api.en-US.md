## API

Import `Input`, `InputPassword` (or `Input.Password`), `InputGroup` (or `Input.Group`), `InputGroupLabel` (or `Input.GroupLabel`), and their types from `@maple-design/ui-react/input`. Import `@maple-design/ui-react/input/style` for styles.

A native form reset discards pending IME composition text. While an ancestor native `fieldset` disables the input, late composition results cannot overwrite the value, and any open deferred popup editor closes immediately, discards its draft, and cancels pending commits (controls inside the first `legend` follow the native HTML exception). Native metadata (`name`, `id`, `aria-*`, `data-*`) forwards to the `<input>`, whereas `className` and `style` target the outer wrapper; loading or a pending commit sets `aria-busy`.

### Input Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled model value; omit for uncontrolled usage. | `string \| null` | - |
| `defaultValue` | Initial value in uncontrolled mode. | `string` | `""` |
| `type` | Native input type (`"number"` still publishes a string text model). | `"text" \| "password" \| "number" \| "tel" \| "email"` | `"text"` |
| `size` | Field size (the nearest configured value takes precedence). | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | Visual variant (the nearest configured value takes precedence). | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `disabled` | Resolves from `Input`, `Input.Group`, `Form.Item`, then `Form`; enabling `disabled` mid-composition clears uncommitted IME text while preserving the accepted value. | `boolean` | - |
| `readOnly` | Read-only inputs remain focusable; resolves from `Input`, `Input.Group`, `Form.Item`, then `Form`, and discards uncommitted IME text if toggled mid-composition. | `boolean` | - |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `hint` | Enables floating hint label styling. | `boolean` | `false` |
| `placeholder` | Native input placeholder text. | `string` | - |
| `autoFocus` | Requests initial focus on mount. | `boolean` | `false` |
| `enterKeyHint` | Soft-keyboard Enter key label hint. | `InputHTMLAttributes<HTMLInputElement>["enterKeyHint"]` | - |
| `ariaLabel` | Accessible name for the input element. | `string` | - |
| `clearable` | Shows a clear button when editable and non-empty. | `boolean` | `false` |
| `emptyValue` | Value written when clearing. | `string \| null \| (() => string \| null)` | `""` |
| `emptyValues` | Overrides the inherited empty-value list for read-pretty display and required validation. | `readonly unknown[]` | - |
| `emptyText` | Fallback text shown in `readPretty` mode when empty. | `string` | - |
| `maxLength` | Positive character limit; pass `{ length, errorOnly: true }` to flag overflow without truncating. | `number \| { length: number; errorOnly?: boolean }` | - |
| `showWordLimit` | Displays the live character counter. | `boolean` | `false` |
| `wordLength` | Custom unit counter; a direct edit is discarded if this callback synchronously replaces the value, locks the input, or unmounts it. | `(value: string) => number` | - |
| `wordSlice` | Custom truncation helper paired with `wordLength`; a direct edit is discarded if it synchronously replaces the value, locks the input, or unmounts it. | `(value: string, maxLength: number) => string` | - |
| `modelModifiers` | Pass `{ trim: true }` to trim leading and trailing whitespace consistently on model updates and commits. | `{ trim?: boolean }` | - |
| `loading` | Shows loading feedback while keeping the input editable. | `boolean` | `false` |
| `loadingMode` | Loading presentation (`"default"` inline spinner or `"line"` bottom bar). | `"default" \| "line"` | `"default"` |
| `editMode` | `"direct"` edits in place; `"popup"` opens a deferred popup editor on tap. | `"direct" \| "popup"` | `"direct"` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | - |
| `defaultOpen` | Initial visibility of the deferred popup editor in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Portal container for the deferred popup editor (`false` renders locally). | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Approves or rejects a deferred draft via return value or `done(allowed)`, with `context.signal` for cancellation. | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | - |
| `readPretty` | Renders read-pretty presentation instead of the editor. | `boolean` | - |
| `instanceRef` | Imperative `InputHandle` reference (see **Input Instance Methods** below). | `Ref<InputHandle>` | - |

### Input Slots

Use native `<label>` elements or ARIA attributes whenever `prefix` or `suffix` content names or describes the input.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading content rendered before the native input. |
| `suffix` | `ReactNode` | Trailing content rendered after the native input. |
| `loadingIcon` | `ReactNode` | Custom inline loading indicator node. |
| `renderClearIcon` | `(scope: { clear: (event: MouseEvent<HTMLButtonElement>) => void; buttonProps: ButtonHTMLAttributes<HTMLButtonElement> }) => ReactNode` | Custom clear button renderer; spread `buttonProps` onto an accessible button. |
| `renderRead` | `(value: string \| null) => ReactNode` | Custom renderer for `readPretty` presentation. |

### Input Events

Cancelling the popup editor discards queued input, paste, keyboard, and unfinished IME composition events from that session.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Publishes the suggested model (live during direct typing, or upon confirmation in popup mode). |
| `onChange` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement \| HTMLButtonElement>) => void` | Reports the same model update along with its React event (clear/confirm events may originate from a button). |
| `onCommit` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement \| HTMLButtonElement>) => void` | Reports a committed value (blur after modification, `Enter`, clear, or an approved deferred draft). |
| `onInput` | `(event: FormEvent<HTMLInputElement>) => void` | Native input event handler. |
| `onPressEnter` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Dedicated callback fired when `Enter` is pressed. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Native keydown event handler. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the input receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the input loses focus. |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | Fired when clearing; in direct mode, clearing is cancelled if `onClear` or `emptyValue` synchronously replaces the value, disables/locks the input, or unmounts it. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Wrapper click handler observing bubbling clicks. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests to open or close. |

### Input Methods

`ref` (`InputInstance`) forwards directly to the native `HTMLInputElement`. Pass `instanceRef` to access `InputHandle` commands (which also work while a deferred popup editor is collapsed):

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the input (requesting the deferred editor to open first if collapsed). |
| `blur` | `() => void` | Blurs the active input. |
| `select` | `() => void` | Selects all text inside the input. |
| `inputRef` | `readonly HTMLInputElement \| null` | Read-only getter returning the mounted native `<input>` element. |

### InputPassword Props

`InputPassword` (`Input.Password`) accepts all `Input` props, render props, callbacks, and `ref` / `instanceRef` except `type` (which it manages internally). Its visibility toggle button honors native disabled `fieldset` rules, including the first-`legend` exception.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `visibility` | Controlled plain-text password visibility. | `boolean` | - |
| `defaultVisibility` | Initial password visibility in uncontrolled mode. | `boolean` | `false` |
| `visibilityToggle` | Shows or hides the password visibility toggle button. | `boolean` | `true` |

### InputPassword Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onVisibilityChange` | `(visible: boolean) => void` | Fired first when the toggle button requests a visibility change. |
| `onVisibilityUpdate` | `(visible: boolean) => void` | Fired immediately after `onVisibilityChange` with the same requested visibility. |

### InputGroup / InputGroupLabel Props

`InputGroup` (`Input.Group`) groups adjacent controls (`ref` forwards to the root `HTMLDivElement`). `InputGroupLabel` (`Input.GroupLabel`) renders group label content (`ref` forwards to `HTMLSpanElement`; pair with `<label>` or ARIA attributes when naming an input).

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `size` | Default size inherited by grouped controls unless overridden. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - |
| `variant` | Default visual variant inherited by grouped controls unless overridden. | `"filled" \| "outline" \| "standard"` | - |
| `disabled` | Default disabled state inherited by grouped controls unless overridden. | `boolean` | - |
| `readOnly` | Default read-only state inherited by grouped controls unless overridden. | `boolean` | - |
| `hint` | Default floating-hint setting inherited by grouped controls unless overridden. | `boolean` | - |

## Types

```ts
import {
  InputPassword,
  InputGroup,
  InputGroupLabel,
  Input,
  type InputEmits,
  type InputExpose,
  type InputGroupInstance,
  type InputGroupLabelInstance,
  type InputGroupProps,
  type InputGroupSlots,
  type InputHandle,
  type InputInstance,
  type InputMaxLength,
  type InputPasswordEmits,
  type InputPasswordExpose,
  type InputPasswordInstance,
  type InputPasswordProps,
  type InputPasswordSlots,
  type InputProps,
  type InputSlots,
  type InputType,
  type InputVariant,
  type WordLength,
  type WordSlice,
} from '@maple-design/ui-react'

import {
  type InputClearIconScope,
} from '@maple-design/ui-react/input'
```

```ts
export type InputType = (typeof inputTypes)[number]
export type InputVariant = (typeof inputVariants)[number]
export type InputMaxLength = number | { length: number
export type WordLength = (value: string) => number
export type WordSlice = (value: string, maxLength: number) => string
export type InputInstance = HTMLInputElement
export type InputPasswordInstance = HTMLInputElement
export type InputGroupInstance = HTMLDivElement
export type InputGroupLabelInstance = HTMLSpanElement
export type InputPasswordSlots = InputSlots
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-input-caret-color` | `var(--mp-field-caret-color)` | `caret-color` |
| `--mp-input-control-font-size` | `inherit` | `font-size` |
| `--mp-input-control-height` | `auto` | `height` |
| `--mp-input-control-line-height` | `inherit` | `line-height` |
| `--mp-input-control-padding-horizontal` | `0` | `padding` |
| `--mp-input-counter-color` | `var(--mp-field-suffix-text-color)` | `color` |
| `--mp-input-counter-font-size` | `12px` | `font-size` |
| `--mp-input-feedback-danger-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-input-feedback-duration` | `1s` | `animation` |
| `--mp-input-feedback-success-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-input-feedback-validating-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-input-feedback-warning-color` | `var(--mp-sys-color-content-warning)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-input-caret-color: var(--mp-field-caret-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Input caret theme

`--mp-field-caret-color` defaults to `currentColor` and sets shared caret color. `--mp-input-caret-color` overrides this component, default `var(--mp-field-caret-color)`.
