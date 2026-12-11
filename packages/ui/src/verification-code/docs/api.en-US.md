## VerificationCode API

Import `VerificationCode`, `VerificationCodeProps` and `VerificationCodeInstance` from `@maple-design/ui-react/verification-code`. The stylesheet is `@maple-design/ui-react/verification-code/style`.

### Props

Always use strings to preserve leading zeros. Every native cell input declares `autocomplete="off"`, and naming the group with `ariaLabel` or native `aria-label` / `aria-describedby` automatically includes the cell position in each cell's accessible label. Dismissing the deferred popup editor (`editMode="popup"`) also discards any queued input or paste events from that editor.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | `undefined` | Controlled code string. |
| `defaultValue` | `string` | `''` | Initial code string in uncontrolled mode. |
| `length` | `number` | `6` | Number of character cells (positive integer). |
| `type` | `'digit' \| 'text' \| 'alphanumeric'` | `'digit'` | Allowed character set. |
| `formatter` | `(character: string, index: number) => string` | - | Formats each character before writing to cell `index`. |
| `masked` | `boolean` | `false` | Masks entered characters visually. |
| `maskSymbol` | `string` | `'•'` | Mask symbol displayed when `masked` is `true`. |
| `gutter` | `number \| string` | - | Gap between adjacent cells. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Alignment of the cell group. |
| `autoFocus` | `boolean` | `false` | Automatically focuses on mount. |
| `allowPaste` | `boolean` | `true` | Allows pasting character sequences from the clipboard. |
| `pasteTransform` | `(text: string) => string` | - | Transforms pasted clipboard text before filling cells. |
| `ariaLabel` | `string` | - | Accessible name for the verification code group. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Cell size scale. |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | Cell border and surface variant. |
| `textColor` | `string` | - | Custom cell character color. |
| `focusColor` | `string` | - | Custom accent color on the focused cell. |
| `blurColor` | `string` | - | Custom border color on unfocused cells. |
| `disabled` | `boolean` | `undefined` | Disables all cells. |
| `readOnly` | `boolean` | `undefined` | Makes all cells read-only. |
| `error` | `boolean` | `undefined` | Applies error state styling. |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | Edits in place (`'direct'`) or edits a draft inside a popup (`'popup'`) published on confirmation. |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount container for the deferred popup editor. |
| `beforeCommit` | `BeforeFieldCommit<string \| null>` | - | Commit guard receiving `({ value, previousValue }, done, { signal })`; return a boolean or Promise, or call `done`. |
| `clearable` | `boolean` | `false` | Enables the clear action inside popup editing. |
| `emptyValue` | `string \| null \| (() => string \| null)` | `undefined` | Value or factory written when cleared in popup editing. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty for read presentation and forms. |
| `readPretty` | `boolean` | `undefined` | Renders the read-pretty view. |
| `emptyText` | `string` | `'-'` | Empty placeholder text in `readPretty` mode. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `separator` | `(index: number, character: string) => ReactNode` | Renders a custom separator after cell `index`, receiving the cell's current character. |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Customizes the `readPretty` presentation. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | First callback invoked with the updated code string. |
| `onChange` | `(value: string \| null) => void` | Invoked when the code string changes. |
| `onInput` | `(character: string, index: number, event: Event) => void` | Invoked on cell character input with the character, zero-based cell `index` and native event. |
| `onPaste` | `(value: string, event: ClipboardEvent) => void` | Invoked when pasted clipboard text is processed. |
| `onFinish` | `(value: string) => void` | Invoked once all `length` cells are filled and accepted (in controlled mode, fires after the owner accepts the update). |
| `onOpenChange` | `(open: boolean) => void` | Invoked when the deferred popup editor requests to open or close. |

### Instance Methods

`ref` exposes `VerificationCodeInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the cell at zero-based `index`, or targets the first empty cell (falling back to the last cell) when omitted. |
| `blur` | `() => void` | Blurs the active cell or deferred popup editor. |
| `reset` | `() => void` | Clears and resets the verification code draft. |
