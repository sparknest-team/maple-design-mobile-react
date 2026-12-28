## API

Import `NumberKeyboard`, `NumberKeyboardProps`, `NumberKeyboardInstance` and `numberKeyboardProps` from `@maple-design/ui-react/number-keyboard`, and load `@maple-design/ui-react/number-keyboard/style` for component styles.

### NumberKeyboard Props

Changing `defaultValue` or `defaultOpen` after initialization preserves the current draft and visibility; use `value` and `open` for subsequent external updates. Deleting an empty draft emits no edit events, and extra keys are accepted as a whole only when their full text fits within `maxLength`. Once closing begins, the keyboard ignores further input and repeated close requests until reopened.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled input text. | `string` | `undefined` |
| `defaultValue` | Initial uncontrolled input text, read on initialization only. | `string` | `''` |
| `open` | Controlled visibility of the bottom keyboard popup. | `boolean` | `undefined` |
| `defaultOpen` | Initial uncontrolled visibility, read on initialization only. | `boolean` | `false` |
| `title` | Top bar title, also used to name the dialog surface. | `string` | - |
| `theme` | Keyboard layout preset; `'custom'` adds a sidebar Done key. | `'default' \| 'custom'` | `'default'` |
| `extraKey` | Extra key label or array of extra key labels. | `string \| readonly string[]` | `''` |
| `maxLength` | Maximum character count; an extra key is inserted only if its full string fits. | `number \| string` | `Infinity` |
| `randomKeyOrder` | Shuffles the `0–9` digit keys when rendered. | `boolean` | `false` |
| `showDeleteKey` | Shows or hides the delete key. | `boolean` | `true` |
| `deleteButtonText` | Text label shown on the delete key instead of the default backspace icon. | `string` | - |
| `closeButtonText` | Text label for the Done / close button. | `string` | - |
| `hideOnClickOutside` | Dismisses the keyboard when clicking outside its surface. | `boolean` | `true` |
| `overlay` | Renders a backdrop behind the bottom popup. | `boolean` | - |
| `overlayClass` | Custom class name for the backdrop. | `string` | - |
| `overlayStyle` | Custom inline style for the backdrop. | `CSSProperties` | - |
| `overlayClosable` | Closes the keyboard when clicking the backdrop. | `boolean` | `true` |
| `lockScroll` | Locks background scroll while the keyboard is open. | `boolean` | `true` |
| `escToClose` | Closes the keyboard when pressing Escape. | `boolean` | `true` |
| `popupContainer` | Mount target for the bottom popup; pass `false` to render inline. | `string \| HTMLElement \| false` | - |
| `safeArea` | Applies bottom safe-area inset padding. | `boolean` | `true` |

### NumberKeyboard Events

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

### NumberKeyboard Methods

`ref` (typed as `NumberKeyboardInstance`) points to the keyboard root `HTMLDivElement`.

## Types

```ts
import {
  NumberKeyboard,
  type NumberKeyboardInstance,
  type NumberKeyboardProps,
  type NumberKeyboardTheme,
} from '@maple-design/ui-react'
```

```ts
export type NumberKeyboardTheme = "default" | "custom"
export type NumberKeyboardInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-number-keyboard-background-color` | `var(--mp-sys-color-surface-page)` | `background` |
| `--mp-number-keyboard-close-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-number-keyboard-close-font-size` | `var(--mp-font-size-lg, 16px)` | `font-size` |
| `--mp-number-keyboard-delete-icon-size` | `22px` | `font-size` |
| `--mp-number-keyboard-header-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-number-keyboard-header-font-size` | `var(--mp-font-size-md, 14px)` | `font-size` |
| `--mp-number-keyboard-header-height` | `34px` | `height` |
| `--mp-number-keyboard-key-color-active` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-number-keyboard-key-background-color` | `var(--mp-sys-color-fill-default)` | `background` |
| `--mp-number-keyboard-key-border-color` | `transparent` | `border` |
| `--mp-number-keyboard-key-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-number-keyboard-key-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-number-keyboard-key-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-number-keyboard-key-font-size` | `22px` | `font-size` |
| `--mp-number-keyboard-key-gap` | `6px` | `gap` |
| `--mp-number-keyboard-key-height` | `48px` | `height`, `min-height` |
| `--mp-number-keyboard-padding` | `6px` | `padding` |
| `--mp-number-keyboard-sidebar-width` | `25%` | `width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-number-keyboard-background-color: var(--mp-sys-color-surface-page);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
