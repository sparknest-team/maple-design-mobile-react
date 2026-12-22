## API

Import `Textarea`, `TextareaProps`, `TextareaHandle` and `TextareaInstance` from `@maple-design/ui-react/textarea`. The stylesheet is `@maple-design/ui-react/textarea/style`. Name and describe the control with `ariaLabel` or native `aria-label` and `aria-describedby`.

### Textarea Props

A native form reset discards pending IME composition input. In direct editing, if a custom `wordLength`, `wordSlice`, `emptyValue` factory or `onClear` callback synchronously replaces the value, locks the textarea or unmounts it, that edit or clear operation is cancelled. In popup editing (`editMode="popup"`), cancelling discards queued text events and unfinished IME composition; switching to `disabled` or `readOnly` during IME composition also clears uncommitted text while preserving the accepted value.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled multiline text value. | `string \| null` | `undefined` |
| `defaultValue` | Initial text value in uncontrolled mode. | `string` | `''` |
| `rows` | Native visible row count (accepts a positive integer or numeric string). | `number \| string` | - |
| `autoSize` | Grows height automatically with content, optionally bounded by `minRows` and `maxRows`. | `boolean \| { minRows?: number; maxRows?: number }` | `false` |
| `resize` | Enables native vertical drag resizing. | `boolean` | `false` |
| `maxLength` | Maximum character limit; pass `{ length, errorOnly: true }` to retain over-limit text while reporting an error. | `number \| { length: number; errorOnly?: boolean }` | `0` |
| `showWordLimit` | Displays the live character counter. | `boolean` | `false` |
| `wordLength` | Custom character counting function. | `(value: string) => number` | - |
| `wordSlice` | Custom slicing function when truncating to `maxLength`. | `(value: string, maxLength: number) => string` | - |
| `modelModifiers` | Text model processing modifiers. | `{ trim?: boolean; lazy?: boolean }` | - |
| `clearable` | Displays the clear control when non-empty. | `boolean` | `false` |
| `emptyValue` | Value or factory written when cleared. | `string \| null \| (() => string \| null)` | `undefined` |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | `[null, undefined, '']` |
| `size` | Field size scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Field decorator visual variant. | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `placeholder` | Placeholder text when empty. | `string` | - |
| `hint` | Enables floating hint presentation. | `boolean` | `false` |
| `ariaLabel` | Accessible label for the textarea. | `string` | - |
| `disabled` | Disables the textarea. | `boolean` | `undefined` |
| `readOnly` | Makes the textarea read-only. | `boolean` | `undefined` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Displays a loading indicator. | `boolean` | `false` |
| `loadingMode` | Chooses spinner or bottom progress line loading feedback. | `'default' \| 'line'` | `'default'` |
| `editMode` | Edits in place (`'direct'`) or edits a draft inside a popup (`'popup'`) published on confirmation. | `'direct' \| 'popup'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility of the deferred popup editor. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Commit guard receiving `({ value, previousValue }, done, { signal })`; return a boolean or Promise, or call `done`. | `FormBeforeFieldCommit<string \| null>` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | `undefined` |
| `emptyText` | Empty placeholder text in read-pretty mode. | `string` | `'-'` |
| `instanceRef` | Receives the imperative `TextareaHandle` exposing `textareaRef`, `focus`, `select` and `blur`. | `Ref<TextareaHandle>` | - |

### Textarea Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading field content. |
| `suffix` | `ReactNode` | Trailing field content. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Customizes the clear button control. |
| `renderRead` | `(value: string \| null, text: string) => ReactNode` | Customizes the `readPretty` view. |

### Textarea Events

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

### Textarea Methods

`ref` (typed as `TextareaInstance`) forwards the native `HTMLTextAreaElement` directly. Pass `instanceRef` to receive `TextareaHandle` (which also exposes readonly `textareaRef: HTMLTextAreaElement | null`):

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the textarea, requesting to open the popup editor first when needed. |
| `select` | `() => void` | Selects all text in the textarea, requesting to open the popup editor first when needed. |
| `blur` | `() => void` | Blurs the active textarea and cancels any deferred focus action. |

## Types

```ts
import {
  Textarea,
  type TextareaAutoSize,
  type TextareaEmits,
  type TextareaExpose,
  type TextareaHandle,
  type TextareaInstance,
  type TextareaMaxLength,
  type TextareaProps,
  type TextareaSlots,
  type TextareaVariant,
  type WordLength,
  type WordSlice,
} from '@maple-design/ui-react'
```

```ts
export type TextareaAutoSize = TextareaAutoSizeOptions
export type TextareaMaxLength = InputMaxLength
export type TextareaVariant = InputVariant
export type TextareaInstance = HTMLTextAreaElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-textarea-caret-color` | `var(--mp-field-caret-color)` | `caret-color` |
| `--mp-textarea-counter-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-textarea-counter-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-textarea-counter-margin-top` | `var(--mp-sys-space-2)` | `margin-block-start` |
| `--mp-textarea-font-size` | `16px` | `font-size` |
| `--mp-textarea-height` | `auto` | `height` |
| `--mp-textarea-line-height` | `1.5` | `line-height` |
| `--mp-textarea-min-height` | `96px` | `min-height` |
| `--mp-textarea-padding-horizontal` | `0px` | `padding`, `padding-inline-end` |
| `--mp-textarea-padding-vertical` | `var(--mp-field-content-padding-vertical)` | `padding` |
| `--mp-textarea-placeholder-color` | `var(--mp-sys-color-content-secondary)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-textarea-caret-color: var(--mp-field-caret-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
