## InputTag API

Import `InputTag`, `InputTagProps`, and `InputTagInstance` from `@maple-design/ui-react/input-tag`. The stylesheet is `@maple-design/ui-react/input-tag/style`.

Disabling an ancestor native `fieldset` cancels queued and in-flight candidate searches and prevents selecting stale candidates. Rapid arrow-key navigation advances from the latest highlight while skipping disabled items, and dismissed candidates ignore trailing `Enter` or pointer events. In `"popup"` mode, keyboard navigation scrolls the candidate list automatically, selected tags can be confirmed even while candidates remain open, consecutive removals remove the specific clicked tag occurrences, and cancelling the editor discards queued input, paste, key, selection, removal, and clear actions.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `InputTagValue` | - | Controlled tag model (strings, numbers, or tag objects; an array when `multiple` is `true`). |
| `defaultValue` | `InputTagValue` | `[]` / `null` | Initial uncontrolled value (`[]` when `multiple` is `true`, otherwise `null`). |
| `multiple` | `boolean` | `true` | Stores an array of tags when `true`. |
| `inputValue` | `string` | - | Controlled query/entry text. |
| `defaultInputValue` | `string` | `""` | Initial uncontrolled query/entry text. |
| `retainInputValue` | `boolean \| { create?: boolean; blur?: boolean }` | `false` | Retains input text after tag creation and/or blur. |
| `uniqueValue` | `boolean` | `false` | Prevents duplicate tag values. |
| `maxTagCount` | `number` | - | Maximum number of directly visible tags (collapses display only). |
| `tagNowrap` | `boolean` | `false` | Keeps selected tags on a single non-wrapping line. |
| `options` | `readonly InputTagOption[] \| TagOptionsLoader` | - | Static candidate options or an async loader receiving `(query, { signal })`. |
| `minSearchLength` | `number` | `1` | Minimum query length required to trigger candidate search. |
| `searchDelay` | `number` | `250` | Debounce delay in milliseconds for candidate searches. |
| `autoCommitSingle` | `boolean` | `false` | Automatically commits when search yields a single enabled candidate. |
| `fieldNames` | `InputTagFieldNames` | - | Maps custom keys on candidate option objects. |
| `cachedOptions` | `ReadonlyMap<TagValue, TagData> \| readonly [TagValue, TagData][]` | - | Cached option metadata used to resolve labels for values absent from `options`. |
| `fallbackOption` | `(value: TagValue) => TagData` | - | Fallback option builder for values missing from `options` and `cachedOptions`. |
| `formatLabel` | `(data: TagData) => string` | - | Formats plain-text labels from resolved `TagData`. |
| `clearable` | `boolean` | `false` | Enables the clear button. |
| `emptyValue` | `InputTagValue \| (() => InputTagValue)` | - | Value written when clearing (accepts a factory function). |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, ""]` | Values treated as empty. |
| `editMode` | `"direct" \| "popup"` | `"direct"` | `"direct"` edits in place; `"popup"` edits a draft in a popup and commits on confirmation. |
| `open` | `boolean` | - | Controlled visibility of the popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the popup editor in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container for the popup editor. |
| `beforeCommit` | `CommitGuard<InputTagValue>` | - | Deferred commit guard receiving `{ value, previousValue }`, `done`, and `{ signal, event }`. |
| `readPretty` | `boolean` | - | Switches to read-pretty presentation. |
| `emptyText` | `string` | `"-"` | Fallback text displayed in `readPretty` mode when empty. |
| `disabled` | `boolean` | - | Disables the field. |
| `readOnly` | `boolean` | - | Makes the field read-only. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Field size. |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | Visual field variant. |
| `hint` | `boolean` | `true` | Enables floating hint presentation. |
| `error` | `boolean` | - | Displays error styling. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `loading` | `boolean` | `false` | Displays loading feedback. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `(data: TagData) => ReactNode` | Custom renderer for each selected tag pill. |
| `renderRead` | `(scope: { value: InputTagValue; text: string }) => ReactNode` | Custom renderer for `readPretty` presentation. |
| `prefix` | `ReactNode` | Leading adornment inside the field. |
| `suffix` | `ReactNode` | Trailing adornment inside the field. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: InputTagValue) => void` | Fired when the committed tag value updates. |
| `onChange` | `(value: InputTagValue, event: Event) => void` | Fired when the committed tag value updates, along with the originating event. |
| `onInputValueChange` | `(text: string, event: Event) => void` | Fired when the entry/search input text changes. |
| `onPressEnter` | `(text: string, event: KeyboardEvent) => void` | Fired when `Enter` confirms entry text. |
| `onRemove` | `(value: TagValue \| undefined, event: Event) => void` | Fired when a tag is removed. |
| `onSelect` | `(value: TagValue, option: TagCandidate) => void` | Fired when a candidate option is selected. |
| `onSearch` | `(query: string) => void` | Fired when a debounced search query runs. |
| `onLoadError` | `(error: unknown) => void` | Fired when an async `options` loader fails. |
| `onClear` | `(event: Event) => void` | Fired when clearing; if the callback synchronously replaces the value, locks the field, or removes it, the pending clear is cancelled. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Fired on keydown; if suggestions update under the same key, the latest record is used, and if the active item disappears, pressing `Enter` again selects from the updated suggestions. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests to open or close. |

### Instance Methods

Access `InputTagInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the inner input, or requests opening the deferred popup editor when collapsed. |
| `blur` | `() => void` | Blurs the inner input. |
| `inputRef` | `readonly HTMLInputElement \| undefined` | Read-only getter returning the mounted native `<input>` element. |
