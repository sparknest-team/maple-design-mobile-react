## Mention API

Import `Mention`, `MentionProps`, and `MentionInstance` from `@maple-design/ui-react/mention`. The stylesheet is `@maple-design/ui-react/mention/style`.

Disabling an ancestor native `fieldset` dismisses suggestions and cancels queued or in-flight candidate requests in both `direct` and `popup` editing (entered text remains intact in direct editing); calling `refresh()` while disabled skips the request, and controls inside the first `legend` remain interactive. Pressing `Escape` dismisses suggestions while preserving the edited text, and keyboard or pointer activation can only commit a suggestion belonging to the active query. Inside the `"popup"` editor, suggestions render below the field and you can confirm the draft while suggestions are open; after cancelling the popup editor, queued text edits cannot update the draft or trigger searches, and trailing key or pointer events cannot select stale candidates.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | Controlled complete mention text. |
| `defaultValue` | `string` | `""` | Initial uncontrolled mention text. |
| `type` | `"input" \| "textarea"` | `"input"` | Underlying control element type (`"input"` single-line or `"textarea"` multiline). |
| `prefix` | `string \| string[]` | `"@"` | Trigger prefix string or array of trigger prefixes. |
| `split` | `string` | `" "` | Delimiter string inserted around mentions. |
| `atomic` | `boolean` | `false` | Inserts and edits mentions as indivisible atomic tokens. |
| `fallbackOption` | `(value: MentionTokenValue) => { label?: string } \| null \| undefined` | - | Resolves a fallback display label by token ID when `atomic` is enabled and no matching option label is available. |
| `options` | `readonly OptionEntry[] \| MentionOptionsLoader` | - | Static candidate array or an async/sync loader receiving `(query, { signal })`. |
| `minSearchLength` | `number` | `0` | Minimum query length after `prefix` required before searching (non-negative integer). |
| `searchDelay` | `number` | `0` | Debounce delay in milliseconds for candidate queries (finite non-negative number). |
| `autoCommitSingle` | `boolean` | `false` | Automatically inserts a single enabled result when the caret remains at the active query. |
| `editMode` | `"direct" \| "popup"` | `"direct"` | `"direct"` inline editing or `"popup"` deferred modal editing. |
| `open` | `boolean` | - | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor in uncontrolled mode. |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | Target area that opens the popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container for popups. |
| `beforeCommit` | `CommitGuard<string \| null>` | - | Deferred edit guard returning a boolean or Promise, or calling `done`; use `context.signal` to cancel async work. |
| `clearable` | `boolean` | `false` | Enables the clear button. |
| `emptyValue` | `string \| null \| (() => string \| null)` | - | Value written when clearing. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty. |
| `disabled` | `boolean` | - | Disables interaction. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Field size; inherits `InputGroup` or form size when omitted. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `error` | `boolean` | - | Explicit error state; inherits form validation state when omitted. |
| `readOnly` | `boolean` | - | Makes the field read-only. |
| `readPretty` | `boolean` | - | Switches to read-pretty display mode. |
| `emptyText` | `string` | - | Fallback text displayed in `readPretty` mode when empty. |
| `loading` | `boolean` | `false` | Displays loading feedback. |
| `placeholder` | `string` | - | Placeholder text. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(info: OptionInfo) => ReactNode` | Custom renderer for each candidate option row. |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Custom renderer for `readPretty` presentation. |
| `leading` | `ReactNode` | Leading adornment rendered before the text control. |
| `suffix` | `ReactNode` | Trailing adornment rendered after the text control. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Fired when the mention text updates or clears. |
| `onChange` | `(value: string \| null) => void` | Fired when the mention text updates or clears. |
| `onSearch` | `(text: string, prefix: string) => void` | Fired when a mention query triggers, receiving the query string and matched `prefix`. |
| `onSelect` | `(value: string \| number) => void` | Fired with the selected candidate value when a mention is inserted. |
| `onLoadError` | `(error: unknown) => void` | Fired when a candidate loader fails; any exception thrown or rejected Promise returned by `onLoadError` itself is reported separately so candidate requests can still retry. |
| `onClear` | `(event: Event) => void` | Fired when the field is cleared. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fired on keydown. If `Enter` synchronously updates suggestions, it uses the latest record for the original candidate; if that candidate disappears or the highlight moves to a different candidate, press `Enter` again to select from the updated list. During IME composition, `Enter` keeps native composition behavior. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fired when the control receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fired when the control loses focus. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests to open or close. |

### Instance Methods

Access `MentionInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the control (requesting the deferred popup editor to open if collapsed). |
| `blur` | `() => void` | Blurs the active control. |
| `refresh` | `() => Promise<void>` | Reloads remote candidates for the most recent query (including after suggestions have closed). |
