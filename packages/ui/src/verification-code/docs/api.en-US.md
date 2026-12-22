## API

Import `VerificationCode`, `VerificationCodeProps` and `VerificationCodeInstance` from `@maple-design/ui-react/verification-code`. The stylesheet is `@maple-design/ui-react/verification-code/style`.

### VerificationCode Props

Always use strings to preserve leading zeros. Every native cell input declares `autocomplete="off"`, and naming the group with `ariaLabel` or native `aria-label` / `aria-describedby` automatically includes the cell position in each cell's accessible label. Dismissing the deferred popup editor (`editMode="popup"`) also discards any queued input or paste events from that editor.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled code string. | `string \| null` | `undefined` |
| `defaultValue` | Initial code string in uncontrolled mode. | `string` | `''` |
| `length` | Number of character cells (positive integer). | `number` | `6` |
| `type` | Allowed character set. | `'digit' \| 'text' \| 'alphanumeric'` | `'digit'` |
| `formatter` | Formats each character before writing to cell `index`. | `(character: string, index: number) => string` | - |
| `masked` | Masks entered characters visually. | `boolean` | `false` |
| `maskSymbol` | Mask symbol displayed when `masked` is `true`. | `string` | `'•'` |
| `gutter` | Gap between adjacent cells (`0` or `'0px'` enables compact collapsed-border mode). | `number \| string` | - |
| `align` | Alignment of the cell group. | `'start' \| 'center' \| 'end'` | `'center'` |
| `autoFocus` | Automatically focuses on mount. | `boolean` | `false` |
| `allowPaste` | Allows pasting character sequences from the clipboard. | `boolean` | `true` |
| `pasteTransform` | Transforms pasted clipboard text before filling cells. | `(text: string) => string` | - |
| `ariaLabel` | Accessible name for the verification code group. | `string` | - |
| `size` | Cell size scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Cell border and surface variant. | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `disabled` | Disables all cells. | `boolean` | `undefined` |
| `readOnly` | Makes all cells read-only. | `boolean` | `undefined` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `editMode` | Edits in place (`'direct'`) or edits a draft inside a popup (`'popup'`) published on confirmation. | `'direct' \| 'popup'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility of the deferred popup editor. | `boolean` | `false` |
| `popupContainer` | Mount container for the deferred popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Commit guard receiving `({ value, previousValue }, done, { signal })`; return a boolean or Promise, or call `done`. | `FormBeforeFieldCommit<string \| null>` | - |
| `clearable` | Enables the clear action inside popup editing. | `boolean` | `false` |
| `emptyValue` | Value or factory written when cleared in popup editing. | `string \| null \| (() => string \| null)` | `undefined` |
| `emptyValues` | Values treated as empty for read presentation and forms. | `readonly unknown[]` | - |
| `readPretty` | Renders the read-pretty view. | `boolean` | `undefined` |
| `emptyText` | Empty placeholder text in `readPretty` mode. | `string` | `'-'` |

### VerificationCode Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `separator` | `(index: number, character: string) => ReactNode` | Renders a custom separator after cell `index`, receiving the cell's current character. |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Customizes the `readPretty` presentation. |

### VerificationCode Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | First callback invoked with the updated code string. |
| `onChange` | `(value: string \| null) => void` | Invoked when the code string changes. |
| `onInput` | `(character: string, index: number, event: Event) => void` | Invoked on cell character input with the character, zero-based cell `index` and native event. |
| `onPaste` | `(value: string, event: ClipboardEvent) => void` | Invoked when pasted clipboard text is processed. |
| `onFinish` | `(value: string) => void` | Invoked once all `length` cells are filled and accepted (in controlled mode, fires after the owner accepts the update). |
| `onOpenChange` | `(open: boolean) => void` | Invoked when the deferred popup editor requests to open or close. |

### VerificationCode Methods

`ref` exposes `VerificationCodeInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the cell at zero-based `index`, or targets the first empty cell (falling back to the last cell) when omitted. |
| `blur` | `() => void` | Blurs the active cell or deferred popup editor. |
| `reset` | `() => void` | Clears and resets the verification code draft. |

## Types

```ts
import {
  VerificationCode,
  type VerificationCodeAlign,
  type VerificationCodeEmits,
  type VerificationCodeExpose,
  type VerificationCodeFormatter,
  type VerificationCodeInstance,
  type VerificationCodeProps,
  type VerificationCodeSeparator,
  type VerificationCodeSlots,
  type VerificationCodeType,
  type VerificationCodeVariant,
} from '@maple-design/ui-react'
```

```ts
export type VerificationCodeAlign = "start" | "center" | "end"
export type VerificationCodeVariant = InputProps["variant"]
export type VerificationCodeInstance = VerificationCodeExpose
export type VerificationCodeType = "digit" | "text" | "alphanumeric"
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-verification-code-cell-background-color` | `var(--mp-field-variant-outline-background-color)` | `background` |
| `--mp-verification-code-cell-border-color` | `var(--mp-field-variant-outline-border-color)` | `border`, `border-color` |
| `--mp-verification-code-cell-border-radius` | `var(--mp-field-border-radius)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--mp-verification-code-cell-border-width` | `var(--mp-field-border-width)` | `border`, `border-bottom`, `margin-inline-start`, `margin-left`, `min-height`, `padding-inline-start` |
| `--mp-verification-code-cell-height` | `initial` | `height` |
| `--mp-verification-code-cell-max-width` | `initial` | `flex` |
| `--mp-verification-code-gutter` | `var(--mp-sys-space-2)` | `gap` |
| `--mp-verification-code-input-font-size` | `initial` | `font-size` |
| `--mp-verification-code-input-text-color` | `var(--mp-field-control-text-color)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-verification-code-cell-background-color: var(--mp-field-variant-outline-background-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
