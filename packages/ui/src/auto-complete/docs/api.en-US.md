## API

Import `AutoComplete`, `AutoCompleteProps`, and `AutoCompleteInstance` from `@maple-design/ui-react/auto-complete`. The stylesheet entry is `@maple-design/ui-react/auto-complete/style`.

### AutoComplete Props

Native form reset in `direct` mode restores the uncontrolled default value (or preserves a controlled `value`), closes the suggestion popup, and replaces in-flight remote queries without firing search or value callbacks.

Disabling an ancestor native `fieldset` immediately closes direct suggestions (including popups portaled outside the fieldset), cancels queued searches, and aborts pending remote candidate requests in both `direct` and `popup` editing. Calling `refresh()` while the `fieldset` is disabled does not start a request. Re-enable the `fieldset` and press an arrow key to reopen suggestions. Controls inside the first `legend` remain interactive per native HTML rules.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled input value. | `string \| null` | - |
| `defaultValue` | Initial input value in uncontrolled mode. | `string` | `""` |
| `options` | Local candidate array or an async/sync loader `(query, { signal }) => Promise<readonly AutoCompleteEntry[]> \| readonly AutoCompleteEntry[]`. | `readonly AutoCompleteEntry[] \| OptionsLoader<AutoCompleteEntry>` | - |
| `fieldNames` | Maps custom keys for `value`, `label`, `disabled`, and `render` on candidate objects. | `AutoCompleteFieldNames` | - |
| `filterOption` | Enables/disables local filtering or supplies a custom predicate. Defaults to `true` for static arrays and `false` for loader functions. | `boolean \| ((query: string, raw: AutoCompleteOptionData) => boolean)` | - |
| `searchFields` | Candidate fields matched during local filtering. | `readonly ("label" \| "value")[]` | `["label"]` |
| `caseSensitive` | Whether local filtering is case-sensitive. | `boolean` | `false` |
| `searchDelay` | Debounce delay in milliseconds for `onSearch` and remote loading. | `number` | `250` |
| `shouldOpen` | Determines whether suggestions may open for the current text. In direct mode, `Escape`, `Tab`, and focus loss close suggestions so subsequent keys or clicks cannot select dismissed items; arrow keys reopen the list. | `(text: string) => boolean` | `(text) => text.length > 0` |

`AutoComplete` also inherits standard field appearance, character-limit, loading, and accessibility props from `Input`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `editMode` | Editing mode (`"direct"` inline combobox or `"popup"` deferred mobile editor), inheriting from `Form` when omitted. | `"direct" \| "popup"` | `"direct"` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | - |
| `defaultOpen` | Initial visibility of the deferred popup editor in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Clickable area that opens the popup editor in `"popup"` mode. | `"field" \| "icon"` | `"field"` |
| `popupContainer` | Mount target for the suggestion popup or popup editor. | `string \| HTMLElement \| false` | - |
| `needConfirm` | Requires explicit confirmation before committing a candidate in deferred editing. Dismissing the editor discards trailing input, clear, and selection events from that session; reopening a remote editor resets the query and ignores stale draft responses. | `boolean` | - |
| `beforeCommit` | Deferred commit guard returning a boolean or Promise, or calling `done`; check `context.signal` to cancel async work. | `CommitGuard<string \| null>` | - |
| `triggerProps` | Extra `Trigger` placement and popup options for direct-mode suggestions. | `TriggerProps` | - |
| `virtualListProps` | Virtual scrolling configuration for the candidate list (such as `{ height, estimatedSize, buffer }`). | `SelectMenuProps["virtualListProps"]` | - |
| `disabled` | Disables the field (inherits from `Input.Group` / `Form` when omitted). | `boolean` | - |
| `readOnly` | Makes the field read-only (inherits from `Input.Group` / `Form` when omitted). | `boolean` | - |
| `readPretty` | Renders read-pretty presentation (inherits from `Form` when omitted). | `boolean` | - |
| `emptyText` | Fallback text displayed in `readPretty` mode when the value is empty. | `string` | - |
| `emptyValue` | Value written when the field is cleared. | `string \| null \| (() => string \| null)` | `""` |
| `emptyValues` | Values treated as empty for read-pretty display and required validation. | `readonly unknown[]` | - |
| `clearable` | Shows a clear button when editable and non-empty. | `boolean` | `false` |
| `placeholder` | Placeholder text. | `string` | - |
| `size` | Field size. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | Visual field variant. | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `hint` | Enables floating hint label presentation. | `boolean` | `false` |
| `loading` | Displays a loading indicator. | `boolean` | `false` |
| `loadingMode` | Loading indicator style (`"default"` inline icon or `"line"` bottom bar). | `"default" \| "line"` | `"default"` |
| `maxLength` | Maximum character limit. | `number \| { length: number; errorOnly?: boolean }` | - |
| `showWordLimit` | Displays the live character counter. | `boolean` | `false` |
| `wordLength` | Custom character-counting function. | `(value: string) => number` | - |
| `wordSlice` | Custom string-slicing function paired with `wordLength`. | `(value: string, maxLength: number) => string` | - |
| `enterKeyHint` | Soft-keyboard Enter key label hint. | `InputHTMLAttributes<HTMLInputElement>["enterKeyHint"]` | - |
| `ariaLabel` | Accessible name for the input (native `aria-label`, `aria-labelledby`, and `aria-describedby` are also forwarded). | `string` | - |

### AutoComplete Slots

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

### AutoComplete Events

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

### AutoComplete Methods

Access `AutoCompleteInstance` via `ref`. Retained method references continue to target the active control after `editMode` changes.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Moves focus to the active input or popup trigger. |
| `blur` | `() => void` | Removes focus from the active input or popup trigger. |
| `refresh` | `() => Promise<void>` | Immediately reloads remote candidates with the latest query and replaces any queued debounced search (including when called inside `onSearch`). |

## Types

```ts
import {
  AutoComplete,
  type AutoCompleteEmits,
  type AutoCompleteEntry,
  type AutoCompleteExpose,
  type AutoCompleteFieldNames,
  type AutoCompleteFilterOption,
  type AutoCompleteGroup,
  type AutoCompleteInstance,
  type AutoCompleteOption,
  type AutoCompleteOptionData,
  type AutoCompleteOptionInfo,
  type AutoCompleteProps,
  type AutoCompleteSlots,
  type AutoCompleteTriggerOptions,
} from '@maple-design/ui-react'
```

```ts
export type AutoCompleteOption = string | number | AutoCompleteOptionData
export type AutoCompleteEntry = AutoCompleteOption | AutoCompleteGroup
export type AutoCompleteFilterOption = boolean | ((query: string, raw: AutoCompleteOptionData) => boolean)
export type AutoCompleteFieldNames = SelectFieldNames
export type AutoCompleteTriggerOptions = SelectTriggerOptions
```

Both the root package entry and the component subentry export `AutoCompleteEmits`, `AutoCompleteSlots`, and `AutoCompleteExpose` alongside `AutoCompleteProps` and `AutoCompleteInstance`. Access `focus()`, `blur()`, and `refresh()` through `ref`.

`caseSensitive` only makes built-in local filtering case-sensitive: `ap` matches `Apple` when `false`, and does not match when `true`. It neither requires choosing a candidate nor validates the input value. A custom `filterOption` predicate takes precedence; setting `filterOption={false}` disables local filtering and makes `caseSensitive` inactive.

## Loading options through a function prop

Pass `(query, { signal }) => ...` directly to `options` to load remote suggestions. `options` continues to accept static arrays, and an explicit array (including `[]`) takes precedence. The component manages loading state, stale-result isolation, and `AbortSignal` cancellation internally; `onLoadError` reports failures, and the `ref` instance method `refresh()` retries the latest query. A loader function may accept only `query` and omit the second argument.

`AutoComplete` text input always supports searching; `filterOption` controls only local candidate matching and never dispatches network requests. Function `options` loaders disable secondary local filtering by default, whereas array `options` enable local matching by default, so most callers do not need to set `filterOption`.

```tsx
import { useState } from 'react'
import { AutoComplete } from '@maple-design/ui-react'

export function RemoteAutoComplete() {
  const [text, setText] = useState<string | null>('')
  return <AutoComplete value={text} onValueChange={setText} options={loadSuggestions} />
}
```

`emptyValue` accepts explicit `null` (or `() => null`), publishing `null` unchanged when cleared; omitting it preserves the default `""`. The UI renders `null` as blank without converting ordinary empty-string typing into `null`. In confirmation popup mode (`editMode="popup"` with `needConfirm`), clearing updates the draft first and commits upon confirmation; without confirmation, clearing commits immediately.

Public `focus()` and `blur()` methods are callable from initial mount. In deferred mode (`editMode="popup"`), `focus()` opens an editable deferred editor and focuses its input once ready; `disabled`, `readOnly`, disabled `<fieldset>` ancestors, and `readPretty` fields do not open. `blur()` only blurs the currently focused target without reopening the popup. Stored method handles never bind a stale editor; closing the popup, switching `editMode`, or unmounting cancels queued focus requests.

`refresh()` can retry the component-owned asynchronous `options` loader before the deferred editor opens, following the same `AbortSignal`, loading, and `onLoadError` protocol without opening the editor; static arrays do not trigger extra requests.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-auto-complete-option-background-color-default` | `var(--mp-select-popup-option-background-color)` | `background-color` |
| `--mp-auto-complete-option-background-color-disabled` | `var(--mp-select-popup-option-background-color-disabled)` | `background-color` |
| `--mp-auto-complete-option-background-color-hover` | `var(--mp-select-popup-option-background-color-hover)` | `background-color` |
| `--mp-auto-complete-option-background-color-selected` | `var(--mp-select-popup-option-background-color-selected)` | `background-color` |
| `--mp-auto-complete-option-font-weight-selected` | `var(--mp-select-popup-option-font-weight-selected)` | `font-weight` |
| `--mp-auto-complete-option-height` | `var(--mp-select-popup-option-height)` | `line-height` |
| `--mp-auto-complete-option-padding-horizontal` | `var(--mp-select-popup-option-padding-horizontal)` | `padding-inline` |
| `--mp-auto-complete-option-text-color-default` | `var(--mp-select-popup-option-text-color)` | `color` |
| `--mp-auto-complete-option-text-color-disabled` | `var(--mp-select-popup-option-text-color-disabled)` | `color` |
| `--mp-auto-complete-option-text-color-hover` | `var(--mp-select-popup-option-text-color-hover)` | `color` |
| `--mp-auto-complete-option-text-color-selected` | `var(--mp-select-popup-option-text-color-selected)` | `color` |
| `--mp-auto-complete-popup-background-color` | `var(--mp-select-popup-background-color)` | `background-color` |
| `--mp-auto-complete-popup-border-color` | `var(--mp-select-popup-border-color)` | `border` |
| `--mp-auto-complete-popup-border-radius` | `var(--mp-select-popup-border-radius)` | `border-radius` |
| `--mp-auto-complete-popup-box-shadow` | `var(--mp-select-popup-box-shadow)` | `box-shadow` |
| `--mp-auto-complete-popup-font-size` | `var(--mp-select-popup-font-size)` | `font-size` |
| `--mp-auto-complete-popup-max-height` | `var(--mp-select-popup-max-height)` | `max-height` |
| `--mp-auto-complete-popup-padding-vertical` | `var(--mp-select-popup-padding-vertical)` | `padding-block` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-auto-complete-option-padding-horizontal: var(--mp-select-popup-option-padding-horizontal);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
