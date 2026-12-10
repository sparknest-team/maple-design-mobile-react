## Textarea API

Import `Textarea`, `TextareaProps`, `TextareaHandle` and `TextareaInstance` from `@maple-design/ui-react/textarea`. The stylesheet is `@maple-design/ui-react/textarea/style`. Name and describe the control with `ariaLabel` or native `aria-label` and `aria-describedby`.

### Props

A native form reset discards pending IME composition input. In direct editing, if a custom `wordLength`, `wordSlice`, `emptyValue` factory or `onClear` callback synchronously replaces the value, locks the textarea or unmounts it, that edit or clear operation is cancelled. In popup editing (`editMode="popup"`), cancelling discards queued text events and unfinished IME composition; switching to `disabled` or `readOnly` during IME composition also clears uncommitted text while preserving the accepted value.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | `undefined` | Controlled multiline text value. |
| `defaultValue` | `string` | `''` | Initial text value in uncontrolled mode. |
| `rows` | `number \| string` | - | Native visible row count (accepts a positive integer or numeric string). |
| `autoSize` | `boolean \| { minRows?: number; maxRows?: number }` | `false` | Grows height automatically with content, optionally bounded by `minRows` and `maxRows`. |
| `resize` | `boolean` | `false` | Enables native vertical drag resizing. |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | `0` | Maximum character limit; pass `{ length, errorOnly: true }` to retain over-limit text while reporting an error. |
| `showWordLimit` | `boolean` | `false` | Displays the live character counter. |
| `wordLength` | `(value: string) => number` | - | Custom character counting function. |
| `wordSlice` | `(value: string, maxLength: number) => string` | - | Custom slicing function when truncating to `maxLength`. |
| `modelModifiers` | `{ trim?: boolean; lazy?: boolean }` | - | Text model processing modifiers. |
| `clearable` | `boolean` | `false` | Displays the clear control when non-empty. |
| `emptyValue` | `string \| null \| (() => string \| null)` | `undefined` | Value or factory written when cleared. |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Values treated as empty. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Field size scale. |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | Field decorator visual variant. |
| `placeholder` | `string` | - | Placeholder text when empty. |
| `hint` | `boolean` | `false` | Enables floating hint presentation. |
| `line` | `boolean` | `true` | Shows the underline in the `'standard'` variant. |
| `textColor` | `string` | - | Custom input text color. |
| `focusColor` | `string` | - | Custom focused border/underline color. |
| `blurColor` | `string` | - | Custom unfocused border/underline color. |
| `ariaLabel` | `string` | - | Accessible label for the textarea. |
| `disabled` | `boolean` | `undefined` | Disables the textarea. |
| `readOnly` | `boolean` | `undefined` | Makes the textarea read-only. |
| `error` | `boolean` | `undefined` | Applies validation error styling. |
| `loading` | `boolean` | `false` | Displays a loading indicator. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Chooses spinner or bottom progress line loading feedback. |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | Edits in place (`'direct'`) or edits a draft inside a popup (`'popup'`) published on confirmation. |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the deferred popup editor. |
| `beforeCommit` | `BeforeFieldCommit<string \| null>` | - | Commit guard receiving `({ value, previousValue }, done, { signal })`; return a boolean or Promise, or call `done`. |
| `readPretty` | `boolean` | `undefined` | Enables read-pretty presentation. |
| `emptyText` | `string` | `'-'` | Empty placeholder text in read-pretty mode. |
| `instanceRef` | `Ref<TextareaHandle>` | - | Receives the imperative `TextareaHandle` exposing `textareaRef`, `focus`, `select` and `blur`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading field content. |
| `suffix` | `ReactNode` | Trailing field content. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Customizes the clear button control. |
| `renderRead` | `(value: string \| null, text: string) => ReactNode` | Customizes the `readPretty` view. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Fired with the updated value whenever the model changes. |
| `onChange` | `(value: string \| null, event: SyntheticEvent<HTMLElement>) => void` | Fired with the component value and synthetic event on edits. |
| `onCommit` | `(value: string \| null, event: SyntheticEvent<HTMLElement>) => void` | Fired with the committed value and synthetic event on commit. |
| `onInput` | `(event: FormEvent<HTMLTextAreaElement>) => void` | React callback for the native `<textarea>` input event. |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | Fired when the clear control is activated. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the popup editor requests to open or close. |
| `onFocus` | `(event: FocusEvent<HTMLTextAreaElement>) => void` | Fired when the textarea gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLTextAreaElement>) => void` | Fired when the textarea loses focus. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLTextAreaElement>) => void` | Fired on textarea keydown events. |

### Instance Methods

`ref` (typed as `TextareaInstance`) forwards the native `HTMLTextAreaElement` directly. Pass `instanceRef` to receive `TextareaHandle` (which also exposes readonly `textareaRef: HTMLTextAreaElement | null`):

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the textarea, requesting to open the popup editor first when needed. |
| `select` | `() => void` | Selects all text in the textarea, requesting to open the popup editor first when needed. |
| `blur` | `() => void` | Blurs the active textarea and cancels any deferred focus action. |
