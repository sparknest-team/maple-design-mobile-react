## NumberKeyboard API

Import `NumberKeyboard`, `NumberKeyboardProps`, `NumberKeyboardInstance` and `numberKeyboardProps` from `@maple-design/ui-react/number-keyboard`, and load `@maple-design/ui-react/number-keyboard/style` for component styles.

### Props

Changing `defaultValue` or `defaultOpen` after initialization preserves the current draft and visibility; use `value` and `open` for subsequent external updates. Deleting an empty draft emits no edit events, and extra keys are accepted as a whole only when their full text fits within `maxLength`. Once closing begins, the keyboard ignores further input and repeated close requests until reopened.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `undefined` | Controlled input text. |
| `defaultValue` | `string` | `''` | Initial uncontrolled input text, read on initialization only. |
| `open` | `boolean` | `undefined` | Controlled visibility of the bottom keyboard popup. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility, read on initialization only. |
| `title` | `string` | - | Top bar title, also used to name the dialog surface. |
| `theme` | `'default' \| 'custom'` | `'default'` | Keyboard layout preset; `'custom'` adds a sidebar Done key. |
| `extraKey` | `string \| readonly string[]` | `''` | Extra key label or array of extra key labels. |
| `maxLength` | `number \| string` | `Infinity` | Maximum character count; an extra key is inserted only if its full string fits. |
| `randomKeyOrder` | `boolean` | `false` | Shuffles the `0–9` digit keys when rendered. |
| `showDeleteKey` | `boolean` | `true` | Shows or hides the delete key. |
| `deleteButtonText` | `string` | - | Text label shown on the delete key instead of the default backspace icon. |
| `closeButtonText` | `string` | - | Text label for the Done / close button. |
| `hideOnClickOutside` | `boolean` | `true` | Dismisses the keyboard when clicking outside its surface. |
| `overlay` | `boolean` | - | Renders a backdrop behind the bottom popup. |
| `overlayClass` | `string` | - | Custom class name for the backdrop. |
| `overlayStyle` | `CSSProperties` | - | Custom inline style for the backdrop. |
| `overlayClosable` | `boolean` | `true` | Closes the keyboard when clicking the backdrop. |
| `lockScroll` | `boolean` | `true` | Locks background scroll while the keyboard is open. |
| `escToClose` | `boolean` | `true` | Closes the keyboard when pressing Escape. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the bottom popup; pass `false` to render inline. |
| `safeArea` | `boolean` | `true` | Applies bottom safe-area inset padding. |

### Event Callbacks

An accepted key press invokes `onChange` first, followed by `onInput` or `onDelete`, and finally `onValueChange`. Closing invokes `onClose` followed by `onBlur`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(value: string) => void` | First callback invoked with the next value when an edit is accepted. |
| `onInput` | `(key: string) => void` | Fired with the inserted key text when a digit or extra key is accepted. |
| `onDelete` | `() => void` | Fired when deleting from a non-empty value. |
| `onValueChange` | `(value: string) => void` | Final callback invoked with the next value after `onInput` or `onDelete`. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the keyboard requests to open or close. |
| `onOpen` | `() => void` | Fired when the enter transition starts. |
| `onOpened` | `() => void` | Fired when the enter transition finishes. |
| `onClose` | `() => void` | Fired when closing starts, before `onBlur`. |
| `onBlur` | `() => void` | Fired after `onClose` when the keyboard is dismissed. |
| `onClosed` | `() => void` | Fired when the exit transition finishes. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Fired when an unconsumed Escape key reaches the top layer. |

### Ref

`ref` (typed as `NumberKeyboardInstance`) points to the keyboard root `HTMLDivElement`.
