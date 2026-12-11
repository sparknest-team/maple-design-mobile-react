## API

Import `Input`, `InputPassword` (or `Input.Password`), `InputGroup` (or `Input.Group`), `InputGroupLabel` (or `Input.GroupLabel`), and their types from `@maple-design/ui-react/input`. Import `@maple-design/ui-react/input/style` for styles.

A native form reset discards pending IME composition text. While an ancestor native `fieldset` disables the input, late composition results cannot overwrite the value, and any open deferred popup editor closes immediately, discards its draft, and cancels pending commits (controls inside the first `legend` follow the native HTML exception). Native metadata (`name`, `id`, `aria-*`, `data-*`) forwards to the `<input>`, whereas `className` and `style` target the outer wrapper; loading or a pending commit sets `aria-busy`.

### Input Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | Controlled model value; omit for uncontrolled usage. |
| `defaultValue` | `string` | `""` | Initial value in uncontrolled mode. |
| `type` | `"text" \| "password" \| "number" \| "tel" \| "email"` | `"text"` | Native input type (`"number"` still publishes a string text model). |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Field size (the nearest configured value takes precedence). |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | Visual variant (the nearest configured value takes precedence). |
| `disabled` | `boolean` | - | Resolves from `Input`, `Input.Group`, `Form.Item`, then `Form`; enabling `disabled` mid-composition clears uncommitted IME text while preserving the accepted value. |
| `readOnly` | `boolean` | - | Read-only inputs remain focusable; resolves from `Input`, `Input.Group`, `Form.Item`, then `Form`, and discards uncommitted IME text if toggled mid-composition. |
| `error` | `boolean` | - | Displays error presentation. |
| `hint` | `boolean` | `false` | Enables floating hint label styling. |
| `line` | `boolean` | `true` | Shows the bottom focus line. |
| `placeholder` | `string` | - | Native input placeholder text. |
| `autoFocus` | `boolean` | `false` | Requests initial focus on mount. |
| `enterKeyHint` | `InputHTMLAttributes<HTMLInputElement>["enterKeyHint"]` | - | Soft-keyboard Enter key label hint. |
| `ariaLabel` | `string` | - | Accessible name for the input element. |
| `textColor` | `string` | - | Custom text color. |
| `focusColor` | `string` | - | Field accent color while focused. |
| `blurColor` | `string` | - | Field border/line color while unfocused. |
| `clearable` | `boolean` | `false` | Shows a clear button when editable and non-empty. |
| `emptyValue` | `string \| null \| (() => string \| null)` | `""` | Value written when clearing. |
| `emptyValues` | `readonly unknown[]` | - | Overrides the inherited empty-value list for read-pretty display and required validation. |
| `emptyText` | `string` | - | Fallback text shown in `readPretty` mode when empty. |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | - | Positive character limit; pass `{ length, errorOnly: true }` to flag overflow without truncating. |
| `showWordLimit` | `boolean` | `false` | Displays the live character counter. |
| `wordLength` | `(value: string) => number` | - | Custom unit counter; a direct edit is discarded if this callback synchronously replaces the value, locks the input, or unmounts it. |
| `wordSlice` | `(value: string, maxLength: number) => string` | - | Custom truncation helper paired with `wordLength`; a direct edit is discarded if it synchronously replaces the value, locks the input, or unmounts it. |
| `modelModifiers` | `{ trim?: boolean }` | - | Pass `{ trim: true }` to trim leading and trailing whitespace consistently on model updates and commits. |
| `loading` | `boolean` | `false` | Shows loading feedback while keeping the input editable. |
| `loadingMode` | `"default" \| "line"` | `"default"` | Loading presentation (`"default"` inline spinner or `"line"` bottom bar). |
| `editMode` | `"direct" \| "popup"` | `"direct"` | `"direct"` edits in place; `"popup"` opens a deferred popup editor on tap. |
| `open` | `boolean` | - | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal container for the deferred popup editor (`false` renders locally). |
| `beforeCommit` | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | - | Approves or rejects a deferred draft via return value or `done(allowed)`, with `context.signal` for cancellation. |
| `readPretty` | `boolean` | - | Renders read-pretty presentation instead of the editor. |
| `instanceRef` | `Ref<InputHandle>` | - | Imperative `InputHandle` reference (see **Input Instance Methods** below). |

### Input Render Props

Use native `<label>` elements or ARIA attributes whenever `prefix` or `suffix` content names or describes the input.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading content rendered before the native input. |
| `suffix` | `ReactNode` | Trailing content rendered after the native input. |
| `loadingIcon` | `ReactNode` | Custom inline loading indicator node. |
| `renderClearIcon` | `(scope: { clear: (event: MouseEvent<HTMLButtonElement>) => void; buttonProps: ButtonHTMLAttributes<HTMLButtonElement> }) => ReactNode` | Custom clear button renderer; spread `buttonProps` onto an accessible button. |
| `renderRead` | `(value: string \| null) => ReactNode` | Custom renderer for `readPretty` presentation. |

### Input Event Callbacks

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

### Input Instance Methods

`ref` (`InputInstance`) forwards directly to the native `HTMLInputElement`. Pass `instanceRef` to access `InputHandle` commands (which also work while a deferred popup editor is collapsed):

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the input (requesting the deferred editor to open first if collapsed). |
| `blur` | `() => void` | Blurs the active input. |
| `select` | `() => void` | Selects all text inside the input. |
| `inputRef` | `readonly HTMLInputElement \| null` | Read-only getter returning the mounted native `<input>` element. |

### InputPassword Props

`InputPassword` (`Input.Password`) accepts all `Input` props, render props, callbacks, and `ref` / `instanceRef` except `type` (which it manages internally). Its visibility toggle button honors native disabled `fieldset` rules, including the first-`legend` exception.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visibility` | `boolean` | - | Controlled plain-text password visibility. |
| `defaultVisibility` | `boolean` | `false` | Initial password visibility in uncontrolled mode. |
| `visibilityToggle` | `boolean` | `true` | Shows or hides the password visibility toggle button. |

### InputPassword Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onVisibilityChange` | `(visible: boolean) => void` | Fired first when the toggle button requests a visibility change. |
| `onVisibilityUpdate` | `(visible: boolean) => void` | Fired immediately after `onVisibilityChange` with the same requested visibility. |

### InputGroup and InputGroupLabel

`InputGroup` (`Input.Group`) groups adjacent controls (`ref` forwards to the root `HTMLDivElement`). `InputGroupLabel` (`Input.GroupLabel`) renders group label content (`ref` forwards to `HTMLSpanElement`; pair with `<label>` or ARIA attributes when naming an input).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - | Default size inherited by grouped controls unless overridden. |
| `variant` | `"filled" \| "outline" \| "standard"` | - | Default visual variant inherited by grouped controls unless overridden. |
| `disabled` | `boolean` | - | Default disabled state inherited by grouped controls unless overridden. |
| `readOnly` | `boolean` | - | Default read-only state inherited by grouped controls unless overridden. |
| `hint` | `boolean` | - | Default floating-hint setting inherited by grouped controls unless overridden. |

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-input-caret-color` | Overrides the `Input` caret color; defaults to `--mp-field-caret-color` (`currentColor`). |
