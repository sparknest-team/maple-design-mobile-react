## AutoComplete API

Import `AutoComplete`, `AutoCompleteProps`, and `AutoCompleteInstance` from `@maple-design/ui-react/auto-complete`. The stylesheet entry is `@maple-design/ui-react/auto-complete/style`.

### Core and Candidate Props

Native form reset in `direct` mode restores the uncontrolled default value (or preserves a controlled `value`), closes the suggestion popup, and replaces in-flight remote queries without firing search or value callbacks.

Disabling an ancestor native `fieldset` immediately closes direct suggestions (including popups portaled outside the fieldset), cancels queued searches, and aborts pending remote candidate requests in both `direct` and `popup` editing. Calling `refresh()` while the `fieldset` is disabled does not start a request. Re-enable the `fieldset` and press an arrow key to reopen suggestions. Controls inside the first `legend` remain interactive per native HTML rules.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | Controlled input value. |
| `defaultValue` | `string` | `""` | Initial input value in uncontrolled mode. |
| `options` | `readonly AutoCompleteEntry[] \| OptionsLoader<AutoCompleteEntry>` | - | Local candidate array or an async/sync loader `(query, { signal }) => Promise<readonly AutoCompleteEntry[]> \| readonly AutoCompleteEntry[]`. |
| `fieldNames` | `AutoCompleteFieldNames` | - | Maps custom keys for `value`, `label`, `disabled`, and `render` on candidate objects. |
| `filterOption` | `boolean \| ((query: string, raw: AutoCompleteOptionData) => boolean)` | - | Enables/disables local filtering or supplies a custom predicate. Defaults to `true` for static arrays and `false` for loader functions. |
| `searchFields` | `readonly ("label" \| "value")[]` | `["label"]` | Candidate fields matched during local filtering. |
| `caseSensitive` | `boolean` | `false` | Whether local filtering is case-sensitive. |
| `searchDelay` | `number` | `250` | Debounce delay in milliseconds for `onSearch` and remote loading. |
| `shouldOpen` | `(text: string) => boolean` | `(text) => text.length > 0` | Determines whether suggestions may open for the current text. In direct mode, `Escape`, `Tab`, and focus loss close suggestions so subsequent keys or clicks cannot select dismissed items; arrow keys reopen the list. |

### Popup Editing and Appearance Props

`AutoComplete` also inherits standard field appearance, character-limit, loading, and accessibility props from `Input`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `editMode` | `"direct" \| "popup"` | `"direct"` | Editing mode (`"direct"` inline combobox or `"popup"` deferred mobile editor), inheriting from `Form` when omitted. |
| `open` | `boolean` | - | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor in uncontrolled mode. |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | Clickable area that opens the popup editor in `"popup"` mode. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the suggestion popup or popup editor. |
| `needConfirm` | `boolean` | - | Requires explicit confirmation before committing a candidate in deferred editing. Dismissing the editor discards trailing input, clear, and selection events from that session; reopening a remote editor resets the query and ignores stale draft responses. |
| `beforeCommit` | `CommitGuard<string \| null>` | - | Deferred commit guard returning a boolean or Promise, or calling `done`; check `context.signal` to cancel async work. |
| `triggerProps` | `TriggerProps` | - | Extra `Trigger` placement and popup options for direct-mode suggestions. |
| `virtualListProps` | `SelectMenuProps["virtualListProps"]` | - | Virtual scrolling configuration for the candidate list (such as `{ height, estimatedSize, buffer }`). |
| `disabled` | `boolean` | - | Disables the field (inherits from `Input.Group` / `Form` when omitted). |
| `readOnly` | `boolean` | - | Makes the field read-only (inherits from `Input.Group` / `Form` when omitted). |
| `readPretty` | `boolean` | - | Renders read-pretty presentation (inherits from `Form` when omitted). |
| `emptyText` | `string` | - | Fallback text displayed in `readPretty` mode when the value is empty. |
| `emptyValue` | `string \| null \| (() => string \| null)` | `""` | Value written when the field is cleared. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty for read-pretty display and required validation. |
| `clearable` | `boolean` | `false` | Shows a clear button when editable and non-empty. |
| `placeholder` | `string` | - | Placeholder text. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Field size. |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | Visual field variant. |
| `error` | `boolean` | - | Displays error styling. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `hint` | `boolean` | `false` | Enables floating hint label presentation. |
| `loading` | `boolean` | `false` | Displays a loading indicator. |
| `loadingMode` | `"default" \| "line"` | `"default"` | Loading indicator style (`"default"` inline icon or `"line"` bottom bar). |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | - | Maximum character limit. |
| `showWordLimit` | `boolean` | `false` | Displays the live character counter. |
| `wordLength` | `(value: string) => number` | - | Custom character-counting function. |
| `wordSlice` | `(value: string, maxLength: number) => string` | - | Custom string-slicing function paired with `wordLength`. |
| `enterKeyHint` | `InputHTMLAttributes<HTMLInputElement>["enterKeyHint"]` | - | Soft-keyboard Enter key label hint. |
| `ariaLabel` | `string` | - | Accessible name for the input (native `aria-label`, `aria-labelledby`, and `aria-describedby` are also forwarded). |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(option: AutoCompleteOptionInfo) => ReactNode` | Custom renderer for each candidate row. |
| `renderEmpty` | `() => ReactNode` | Custom renderer for the empty suggestion state. |
| `footer` | `ReactNode` | Custom footer content appended to the suggestion list. |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Custom renderer for `readPretty` presentation. |
| `prefix` | `ReactNode` | Leading adornment inside the input field. |
| `suffix` | `ReactNode` | Trailing adornment inside the input field. |
| `loadingIcon` | `ReactNode` | Custom inline loading indicator node. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; spread `scope.buttonProps` onto an accessible button. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Fired when the committed value updates. |
| `onChange` | `(value: string \| null, event: Event) => void` | Fired when the value updates, along with the originating event. |
| `onInput` | `(value: string, event: Event) => void` | Fired on live native text input before deferred commit. |
| `onCommit` | `(value: string \| null, event: Event) => void` | Fired when an edit or candidate selection is committed. |
| `onSelect` | `(value: string, option: AutoCompleteOptionInfo, event: Event) => void` | Fired when a candidate is selected, receiving its value, normalized info, and event. |
| `onSearch` | `(query: string, event: Event) => void` | Fired when a debounced search query runs. |
| `onLoadError` | `(error: unknown) => void` | Fired when a remote `options` loader throws or rejects. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests to open or close. |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | Fired when the clear button is activated. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Fired before the field processes a key press. If the callback replaces the highlighted suggestion under the same value, `Enter` uses the updated record; if the highlighted item disappears, press `Enter` again to choose the new highlight. During IME composition, `Enter` keeps native composition behavior. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the control receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the control loses focus. |
| `onDropdownScroll` | `(event: Event) => void` | Fired when the candidate list scrolls. |
| `onDropdownReachBottom` | `(event: Event) => void` | Fired when the candidate list scrolls to the bottom. |

### Instance Methods

Access `AutoCompleteInstance` via `ref`. Retained method references continue to target the active control after `editMode` changes.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Moves focus to the active input or popup trigger. |
| `blur` | `() => void` | Removes focus from the active input or popup trigger. |
| `refresh` | `() => Promise<void>` | Immediately reloads remote candidates with the latest query and replaces any queued debounced search (including when called inside `onSearch`). |
