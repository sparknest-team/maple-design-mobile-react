## Select API

Import `Select` (with `Select.Option` and `Select.OptGroup`), named exports `Option` and `Optgroup`, and types `SelectProps`, `SelectInstance`, `SelectTriggerOptions`, `OptionProps`, `OptgroupProps` from `@maple-design/ui-react/select`. Import `@maple-design/ui-react/select/style` when loading styles on demand.

### Select Value and Editing Props

In a single-select popup with immediate commit, clearing saves the empty value when `beforeCommit` allows it, and a required field displays its validation error after the popup closes. A disabled native `fieldset` closes an open direct `Select` menu (even when portaled outside the fieldset), while a `Select` inside the first `legend` remains interactive; in both direct and popup editing, fieldset disabling cancels queued searches, aborts in-flight option requests, and makes `refresh()` a no-op while disabled. In direct mode, the combobox and custom trigger respect a supplied `aria-activedescendant`: pass `null` from JavaScript to omit the attribute while preserving the listbox relationship, or omit / pass `undefined` to track the built-in listbox's active option.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SelectValue` | `undefined` | Controlled selected value (numbers and strings keep distinct identities; objects match by `fieldNames.value`). |
| `defaultValue` | `SelectValue` | Single `''`, multiple `[]` | Initial value in uncontrolled mode. |
| `multiple` | `boolean` | `false` | Enables array-based multiple selection and turns on `filterable` by default. |
| `editMode` | `'popup' \| 'direct'` | `'popup'` | Defaults to the mobile `'popup'` editor; pass `'direct'` for an anchored dropdown menu. |
| `needConfirm` | `boolean` | Single `false`, multiple `true` | Controls whether popup editing stages a draft until confirmation; adding options after clearing checks `limit` against the latest draft. |
| `beforeCommit` | `BeforeFieldCommit<SelectValue>` | - | Commit guard receiving `({ value, previousValue }, done, { signal, event })` where `event` is the originating option activation, clear or confirm event; return a boolean or Promise, or call `done`. Rejection preserves the previously committed value. |
| `open` | `boolean` | `undefined` | Controlled visibility of the menu or popup editor; dismissing in direct mode immediately stops activation of old options, while keeping a controlled menu open allows subsequent selections normally. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Pointer opening region: the whole field or only the trailing icon button. |
| `disabled` | `boolean` | `undefined` | Disables field interaction (inherits group/form state when omitted). |
| `readOnly` | `boolean` | `undefined` | Makes the field read-only (inherits group/form state when omitted). |
| `readPretty` | `boolean` | `undefined` | Renders the read-pretty view. |
| `emptyText` | `string` | `'-'` | Placeholder text for empty values in `readPretty` mode. |
| `clearable` | `boolean` | `true` | Allows clearing; multiple clear preserves disabled selected items (including items disabled synchronously during `onClear`), and popup clear preserves a replacement draft written synchronously during `onClear`. |
| `emptyValue` | `SelectEmptyValue` | `undefined` | Value or factory returned on clear; in direct mode, synchronously replacing the selection, locking or unmounting the field inside the factory cancels the clear. In multiple mode, invalid scalar clear values fall back to `[]` with a development warning. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as unselected empty state. |

### Select Options, Search and Popup Props

In a searchable popup, **Clear search** clears the query, returns focus to the search input and preserves selected values; with a remote loader, the empty query replaces any pending search. When an options update removes or disables the currently highlighted option, `Select` highlights the first enabled option and scrolls it into view; if the highlighted option stays enabled, `Select` preserves and reveals it until the user interacts with the list.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `readonly SelectOption[] \| SelectOptionsLoader` | `undefined` | Array of primitives, option records (`value`, `label`, `disabled`, `tagProps`, `render(selected)`) or groups (`isGroup: true`, `label`, `options`), or a `(query, { signal })` loader returning an array or Promise. |
| `fieldNames` | `SelectFieldNames` | - | Maps `value`, `label`, `disabled`, `tagProps` and `render` to keys in your option records. |
| `filterable` | `boolean \| { retainInputValue?: boolean }` | Single `false`, multiple `true` | Enables search filtering; pass `{ retainInputValue: true }` to retain the query across selections and reopenings while still displaying the chosen label in single mode. |
| `inputValue` | `string` | `undefined` | Controlled search query text. |
| `defaultInputValue` | `string` | `''` | Initial uncontrolled search query text. |
| `filterOption` | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | `true` for static arrays, `false` for loaders | Enables local filtering or supplies a custom matching predicate. |
| `caseSensitive` | `boolean` | `false` | Enables case-sensitive built-in local filtering. |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | Option fields checked during built-in local filtering (add `'value'` to match values). |
| `searchDelay` | `number` | `500` | Finite nonnegative debounce delay in milliseconds for `onSearch` and remote loader queries (invalid values warn in development). |
| `creatable` | `boolean` | `false` | Offers a synthetic option created from the active search query. |
| `fallbackOption` | `boolean \| ((value: SelectOptionValue) => SelectOptionData)` | `true` | Preserves labels for selected values missing from current options, or builds a fallback option record via callback. |
| `showExtraOptions` | `boolean` | `true` | Controls whether created and fallback options appear in the dropdown list. |
| `formatLabel` | `(data: SelectOptionData) => string` | - | Formats selected option records as plain text. |
| `limit` | `number` | `0` | Maximum number of selections in multiple mode (nonnegative integer; `0` means unlimited; invalid values warn in development). |
| `showTags` | `boolean` | `true` | Displays multiple selections as `Tag` chips, or as separated text when `false`. |
| `maxTagCount` | `number` | `0` | Maximum number of visible tags before collapsing into a count chip (nonnegative integer; `0` means unlimited; invalid values warn in development). |
| `tagNowrap` | `boolean` | `false` | Keeps multiple tags on a single horizontally scrollable row. |
| `separator` | `string` | `','` | Text separator used when `showTags={false}` or formatting text summaries. |
| `defaultActiveFirstOption` | `boolean` | `true` | Highlights the first enabled option on open when no active selection is highlighted. |
| `virtualListProps` | `ListVirtualListProps<OptionEntry>` | - | Virtual list configuration for large option menus. |
| `scrollbar` | `boolean \| ListScrollbarProps` | `true` | Customizes the ordinary list scrollbar, or pass `false` for native scrolling. |
| `showHeaderOnEmpty` | `boolean` | `false` | Keeps `header` visible when the filtered option list is empty. |
| `showFooterOnEmpty` | `boolean` | `false` | Keeps `footer` visible when the filtered option list is empty. |
| `triggerProps` | `SelectTriggerOptions \| Partial<TriggerProps>` | - | Nested `Trigger` settings for the anchored direct menu (`Select` owns visibility and disabled state). |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount container; a defined top-level `popupContainer` (including `false`) takes precedence over `triggerProps.popupContainer`. |
| `autoFitPopupWidth` | `boolean` | `true` | Matches direct menu width to the field (`triggerProps.autoFitPopupWidth` overrides top-level). |
| `unmountOnClose` | `boolean` | `false` | Unmounts direct menu content when closed (`triggerProps.unmountOnClose` overrides top-level). |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Field size scale. |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | Field decorator visual variant. |
| `placeholder` | `string` | - | Placeholder text shown when unselected. |
| `hint` | `boolean` | `false` | Enables the floating placeholder hint. |
| `line` | `boolean` | `true` | Shows the bottom underline in the `'standard'` variant. |
| `error` | `boolean` | `undefined` | Applies error styling. |
| `textAlign` | `'left' \| 'center' \| 'right'` | - | Physical text alignment inside the field. |
| `textColor` | `string` | - | Custom field text color. |
| `focusColor` | `string` | - | Custom accent color when focused. |
| `blurColor` | `string` | - | Custom border or underline color when unfocused. |
| `loading` | `boolean` | `false` | Shows loading state and pauses selection, clearing, tag removal and confirmation. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Chooses between a spinner icon and a bottom progress line. |

### Select Render Props

Interactive actions rendered through a `Portal` outside the option list keep their own focus and do not trigger option selection.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Select.Option` (`Option`) and `Select.OptGroup` (`Optgroup`) elements. |
| `prefix` | `ReactNode` | Leading field content. |
| `suffix` | `ReactNode` | Trailing field content. |
| `loadingIcon` | `ReactNode` | Custom loading spinner icon in direct mode. |
| `header` | `ReactNode` | Custom header rendered above the option list. |
| `footer` | `ReactNode` | Custom footer rendered below the option list. |
| `renderEmpty` | `() => ReactNode` | Custom empty state renderer when no options match. |
| `renderOption` | `(option: SelectOptionData) => ReactNode` | Customizes each option row. |
| `renderLabel` | `(data: SelectOptionData) => ReactNode` | Customizes individual selected labels or tag content. |
| `renderSelected` | `() => ReactNode` | Replaces the entire selected value display region, including multiple tags. |
| `renderTrigger` | `(scope: { value: SelectValue; text: string; open: boolean; buttonProps: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> } }) => ReactNode` | Replaces the direct field with a custom trigger button; spread `buttonProps` onto the button to preserve ARIA linkage and keyboard navigation. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Customizes the direct clear control; spread `buttonProps` from `scope` onto your button. |
| `renderArrowIcon` | `(scope: { focus: boolean; menuOpen: boolean }) => ReactNode` | Customizes the dropdown arrow icon in direct mode. |
| `renderSearchIcon` | `() => ReactNode` | Customizes the icon displayed while a searchable direct menu is open. |
| `renderRead` | `(scope: { value: SelectValue; text: string }) => ReactNode` | Customizes the `readPretty` view. |

### Select Event Callbacks

Arrow keys advance from the latest highlighted option while skipping disabled items, and Enter confirms the latest highlight across rapid key presses. If `onKeyDown` synchronously replaces the highlighted option under the same key, Enter commits the new option value; if `onKeyDown` removes the highlighted key, a subsequent Enter press is required to confirm the new highlight.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: SelectValue) => void` | Receives the committed selection; in direct mode, if a selection callback closes and reopens the menu, the new menu stays open with its own search query. |
| `onChange` | `(value: SelectValue, event: Event) => void` | Receives the committed selection along with the originating event. |
| `onOpenChange` | `(open: boolean) => void` | Fired when menu or popup visibility changes are requested. |
| `onInputValueChange` | `(query: string) => void` | Fired immediately whenever the search input text changes. |
| `onSearch` | `(query: string) => void` | Fired after the `searchDelay` debounce interval. |
| `onLoadError` | `(error: unknown) => void` | Fired when an async `options` loader throws or rejects. |
| `onClear` | `(event: Event) => void` | Fired when the user activates the clear control. |
| `onRemove` | `(value: SelectOptionValue \| undefined) => void` | Fired when an individual selected option is removed in multiple mode. |
| `onExceedLimit` | `(value: SelectOptionValue \| undefined, event: Event) => void` | Fired when choosing an option is blocked by `limit`. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the field gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the field loses focus. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Fired on field keydown events. |
| `onDropdownScroll` | `(event: Event) => void` | Fired when the option list scrolls. |
| `onDropdownReachBottom` | `(event: Event) => void` | Fired when the option list scrolls to the bottom. |

### Select Instance Methods

`ref` exposes `SelectInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the direct input/trigger, the closed popup reference, or the open popup editor. |
| `blur` | `() => void` | Blurs the active field or popup editor. |
| `refresh` | `() => Promise<void>` | Reloads remote options from a function `options` source (no-op while disabled by a native `fieldset`). |

### Select.Option Props

Declarative `Select.Option` (also exported as `Option`) rows render in declaration order, while numeric `index` values order keyboard navigation across options and groups. `ref` (typed as `OptionInstance`) points to `HTMLLIElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SelectOptionValue` | `undefined` | Option value; falls back to `label` or plain text extracted from `children`. |
| `label` | `string` | - | Plain-text label used for search matching and selected field display. |
| `disabled` | `boolean` | `false` | Disables selecting or removing this option. |
| `tagProps` | `SelectOptionTagProps` | - | Props forwarded to the `Tag` chip when selected in multiple mode. |
| `index` | `number` | - | Explicit numeric order for keyboard navigation, including across groups. |

### Select.Option Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { selected: boolean }) => ReactNode)` | Custom option row content or render function receiving `{ selected }`. |
| `icon` | `ReactNode` | Leading option icon node. |
| `suffix` | `ReactNode` | Trailing option suffix node. |

### Select.OptGroup Props

Declarative `Select.OptGroup` (also exported as `Optgroup`) groups related options. `ref` (typed as `OptgroupInstance`) points to `HTMLLIElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | - | Plain-text group heading. |

### Select.OptGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | Custom renderer for the group heading. |
| `children` | `ReactNode` | `Select.Option` children inside the group. |
