## Cascader API

Import `Cascader`, `CascaderPanel` (or `Cascader.CascaderPanel`), and their types from `@maple-design/ui-react/cascader`. The component stylesheet is `@maple-design/ui-react/cascader/style`.

In a searchable `editMode="direct"` field, press `Enter` in the search box while the hierarchy is open to expand the active branch or select the active leaf, or press `ArrowDown` to move focus into the panel. Pressing `Escape` inside a direct panel returns focus to the field once closed (unless the close callback moves focus elsewhere; use `triggerProps.escToClose` and `triggerProps.restoreFocus` to disable `Escape` dismissal and focus restoration independently).

Disabling an ancestor native `fieldset` closes the direct menu (including menus portaled outside it), aborts remote root option requests, and discards pending `loadMore` results in both `direct` and `popup` modes. Calling `refresh()` while disabled by a `fieldset` does not start a request; controls inside the first `legend` remain interactive. **Clear search** in the popup resets the query, returns focus to the search box, preserves the selected path, and replaces any queued remote search with an empty query.

### Cascader Model and Option Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `CascaderModel \| null` | - | Controlled selection (single value, path array, or array of values/paths; supports strings, numbers, or records keyed by `fieldNames.value`). |
| `defaultValue` | `CascaderModel \| null` | `""` / `[]` | Initial uncontrolled value (`[]` when `multiple`, `undefined` when single `pathMode`, otherwise `""`). |
| `options` | `readonly CascaderOption[] \| CascaderOptionsLoader` | `[]` | Nested option tree or a root loader `(query, { signal })`. Records support `label`, `value`, `children`, `disabled`, `isLeaf`, `render`, and `tagProps`. |
| `fieldNames` | `CascaderFieldNames` | - | Maps custom keys for `label`, `value`, `children`, `disabled`, `isLeaf`, `render`, and `tagProps`. |
| `pathMode` | `boolean` | `false` | Stores an array from root to target selection (or an array of paths when `multiple` is `true`). |
| `multiple` | `boolean` | `false` | Enables multiple selection. |
| `checkStrictly` | `boolean` | `false` | Treats parent branches and descendant items as independent selections. |
| `loadMore` | `(option: CascaderOptionInfo, done: (children?: CascaderOption[]) => void) => void` | - | Lazily loads child branches: pass child options to `done(children)`, or call `done()` without arguments to finish waiting and allow retry. If a forward arrow key triggers loading and focus remains on that branch (or `Enter`/`Space` is pressed), focus moves to the first enabled child upon arrival. Synchronous exceptions report via the browser window and end waiting (children passed to `done` beforehand remain valid); replacing a node inside a reused `options` array discards stale results from the old node. |
| `expandTrigger` | `"click" \| "hover"` | `"click"` | Interaction that expands a branch (`"hover"` applies only to content rendered inside the option). |
| `expandChild` | `boolean` | `false` | Automatically expands the child branch in the column panel. |
| `fallbackOption` | `boolean \| ((value: CascaderValue \| CascaderValue[]) => { value: unknown; label: string })` | `true` | Supplies a fallback label or record for saved selections absent from the current option tree. |
| `clearable` | `boolean` | `false` | Enables clearing. Multiple clearing retains disabled selected paths (including paths disabled during the clear callback), and the popup preserves any replacement draft written synchronously during a clear callback. |
| `emptyValue` | `FieldValue \| (() => FieldValue)` | - | Value written when clearing; in direct mode, clearing is cancelled if `emptyValue` synchronously replaces the selection, disables the field, or unmounts it. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty for read-pretty fallback text and required validation. |

### Cascader Search, Popup, and Appearance Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `editMode` | `"direct" \| "popup"` | `"popup"` | Defaults to a mobile popup editor; pass `"direct"` for an anchored dropdown menu. |
| `needConfirm` | `boolean` | - | Requires explicit confirmation in deferred popup editing (defaults to `true` for multiple selection; consecutive edits always operate on the latest draft). |
| `beforeCommit` | `CommitGuard<FieldValue>` | - | Deferred commit guard receiving `{ value, previousValue }`, `done`, and `{ signal, event }` to accept or reject a draft. |
| `open` | `boolean` | - | Controlled open state of the menu or popup editor. Dismissed columns and search results ignore subsequent activation; keeping a controlled panel open preserves normal interaction. |
| `defaultOpen` | `boolean` | `false` | Initial open state in uncontrolled mode. |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | Restricts pointer opening in `"direct"` mode to the trailing icon when set to `"icon"`. |
| `filterable` | `boolean` | - | Enables search filtering (enabled by default when `multiple` is `true`). |
| `inputValue` | `string` | - | Controlled search query string. |
| `defaultInputValue` | `string` | `""` | Initial uncontrolled search query string. |
| `searchDelay` | `number` | `500` | Debounce delay in milliseconds for search notifications and remote loaders (finite non-negative number; invalid values warn in development). |
| `searchFields` | `readonly ("label" \| "value")[]` | `["label"]` | Fields matched along each option path. In direct single-select search, arrow keys skip disabled results and `Enter` selects the latest highlighted path. |
| `caseSensitive` | `boolean` | `false` | Makes local search matching case-sensitive. |
| `filterOption` | `(query: string, option: CascaderOption) => boolean` | - | Custom predicate used to match path options against `query`. |
| `searchOptionOnlyLabel` | `boolean` | `false` | Displays only the matched candidate's own label in search results instead of the full breadcrumb path. |
| `formatLabel` | `(path: CascaderOption[]) => string` | - | Formats the displayed field text from the raw selected option path. |
| `triggerProps` | `Partial<TriggerProps>` | - | Placement and behavior props forwarded to the direct-mode `Trigger` (`CascaderTriggerOptions`). |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container; an explicit top-level value (including `false`) overrides `triggerProps.popupContainer`. |
| `autoFitPopupWidth` | `boolean` | `false` | Matches the direct menu width to the field (`triggerProps.autoFitPopupWidth` overrides top-level). |
| `unmountOnClose` | `boolean` | `false` | Unmounts direct menu DOM on close (`triggerProps.unmountOnClose` overrides top-level). |
| `virtualListProps` | `ListVirtualListProps<CascaderOptionInfo>` | - | Virtual list configuration for long columns and search results. |
| `showTags` | `boolean` | `true` | Renders multiple selections as `Tag` pills. |
| `maxTagCount` | `number` | `0` | Maximum number of visible tags (`0` means unlimited; must be a non-negative integer or a development warning is emitted). |
| `tagNowrap` | `boolean` | `false` | Prevents selected tags from wrapping onto multiple lines. |
| `separator` | `string` | `" / "` | Separator string between path segments or plain-text labels. |
| `disabled` | `boolean` | - | Disables interaction. |
| `readOnly` | `boolean` | - | Makes the field read-only. |
| `readPretty` | `boolean` | - | Renders read-pretty display mode. |
| `emptyText` | `string` | - | Fallback text shown in `readPretty` mode when empty. |
| `placeholder` | `string` | - | Placeholder text when no option is selected. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Field size. |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | Visual field variant. |
| `hint` | `boolean` | `false` | Enables floating hint label styling. |
| `line` | `boolean` | `true` | Renders the bottom underline indicator. |
| `error` | `boolean` | - | Displays error styling. |
| `loading` | `boolean` | `false` | Displays a loading indicator. |
| `loadingMode` | `"default" \| "line"` | `"default"` | Loading indicator presentation mode. |
| `textAlign` | `"left" \| "center" \| "right"` | - | Alignment of selected field text. |
| `textColor` | `string` | - | Custom field text color. |
| `focusColor` | `string` | - | Accent color while focused. |
| `blurColor` | `string` | - | Border/line color while unfocused. |

### Cascader Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(data: CascaderOptionInfo) => ReactNode` | Custom renderer for an individual option item. |
| `empty` | `ReactNode` | Custom empty state rendered when no options or search results exist. |
| `renderRead` | `(scope: { value: FieldValue; text: string }) => ReactNode` | Custom renderer for `readPretty` mode. |
| `renderSelected` | `() => ReactNode` | Custom renderer for the selected summary inside the direct field. |
| `renderLabel` | `(item: CascaderTagItem) => ReactNode` | Custom renderer for each selected tag label. |
| `prefix` | `ReactNode` | Leading adornment inside the field. |
| `suffix` | `ReactNode` | Trailing adornment inside the field. |
| `loadingIcon` | `ReactNode` | Custom inline loading icon. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |
| `renderArrowIcon` | `(scope: { focus: boolean; menuOpen: boolean }) => ReactNode` | Custom dropdown arrow icon renderer. |
| `renderSearchIcon` | `() => ReactNode` | Custom search icon renderer. |

### Cascader Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: FieldValue) => void` | Fired when the committed value updates. In direct mode, if a selection callback closes and reopens the menu, the new menu stays open with its own search query. |
| `onChange` | `(value: FieldValue) => void` | Fired when the committed value updates. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the menu or popup editor requests a visibility change. |
| `onInputValueChange` | `(value: string) => void` | Fired when the search input text changes. |
| `onSearch` | `(value: string) => void` | Fired when a debounced search query is submitted. |
| `onLoadError` | `(error: unknown) => void` | Fired when a remote root `options` loader throws or rejects. |
| `onClear` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fired when the clear button is clicked. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLElement>) => void` | Fired on keydown. In direct search, if an `Enter` handler removes/disables the active result or reopens the menu, press `Enter` again to select from the updated results. |
| `onFocus` | `(event: FocusEvent<HTMLElement>) => void` | Fired when the field receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | Fired when the field loses focus. |

### Cascader Instance Methods

Access `CascaderExpose` (`CascaderInstance`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Moves focus to the cascader field. |
| `blur` | `() => void` | Blurs the cascader field. |
| `refresh` | `() => Promise<void>` | Reloads remote root options asynchronously. |

### CascaderPanel Props

Use `CascaderPanel` or `Cascader.CascaderPanel` for standalone inline column rendering. Keyboard navigation in virtualized columns moves focus once the target option mounts; moving focus elsewhere or starting a pointer interaction cancels the pending focus transfer.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `readonly CascaderOption[]` | `[]` | Nested cascader option tree. |
| `value` | `CascaderModel` | - | Controlled selection value. |
| `defaultValue` | `CascaderModel` | `""` / `[]` | Initial selection value in uncontrolled mode. |
| `multiple` | `boolean` | `false` | Enables multiple selection. |
| `pathMode` | `boolean` | `false` | Reads and writes full root-to-target path arrays. |
| `checkStrictly` | `boolean` | `false` | Decouples parent and child selection states. |
| `expandTrigger` | `"click" \| "hover"` | `"click"` | Interaction that expands a branch. |
| `expandChild` | `boolean` | `false` | Automatically expands child branches in the column view. |
| `fieldNames` | `CascaderFieldNames` | - | Maps custom keys on option records. |
| `loadMore` | `(option: CascaderOptionInfo, done: (children?: CascaderOption[]) => void) => void` | - | Lazy branch loader callback. |
| `virtualListProps` | `ListVirtualListProps<CascaderOptionInfo>` | - | Virtual scrolling options for long columns. |

### CascaderPanel Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(data: CascaderOptionInfo) => ReactNode` | Custom renderer for each option row. |
| `empty` | `ReactNode` | Custom empty state node. |

### CascaderPanel Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: CascaderModel) => void` | Fired directly when the panel selection updates. |
| `onChange` | `(value: CascaderModel) => void` | Fired directly when the panel selection updates. |

### CascaderPanel Ref

`ref` forwards to the root native `HTMLDivElement` of `CascaderPanel`.
