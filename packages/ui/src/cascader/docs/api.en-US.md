## API

Import `Cascader`, `CascaderPanel` (or `Cascader.CascaderPanel`), and their types from `@maple-design/ui-react/cascader`. The component stylesheet is `@maple-design/ui-react/cascader/style`.

In a searchable `editMode="direct"` field, press `Enter` in the search box while the hierarchy is open to expand the active branch or select the active leaf, or press `ArrowDown` to move focus into the panel. Pressing `Escape` inside a direct panel returns focus to the field once closed (unless the close callback moves focus elsewhere; use `triggerProps.escToClose` and `triggerProps.restoreFocus` to disable `Escape` dismissal and focus restoration independently).

Disabling an ancestor native `fieldset` closes the direct menu (including menus portaled outside it), aborts remote root option requests, and discards pending `loadMore` results in both `direct` and `popup` modes. Calling `refresh()` while disabled by a `fieldset` does not start a request; controls inside the first `legend` remain interactive. **Clear search** in the popup resets the query, returns focus to the search box, preserves the selected path, and replaces any queued remote search with an empty query.

### Cascader Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selection (single value, path array, or array of values/paths; supports strings, numbers, or records keyed by `fieldNames.value`). | `CascaderModel \| null` | - |
| `defaultValue` | Initial uncontrolled value (`[]` when `multiple`, `undefined` when single `pathMode`, otherwise `""`). | `CascaderModel \| null` | `""` / `[]` |
| `options` | Nested option tree or a root loader `(query, { signal })`. Records support `label`, `value`, `children`, `disabled`, `isLeaf`, `render`, and `tagProps`. | `readonly CascaderOption[] \| CascaderOptionsLoader` | `[]` |
| `fieldNames` | Maps custom keys for `label`, `value`, `children`, `disabled`, `isLeaf`, `render`, and `tagProps`. | `CascaderFieldNames` | - |
| `pathMode` | Stores an array from root to target selection (or an array of paths when `multiple` is `true`). | `boolean` | `false` |
| `multiple` | Enables multiple selection. | `boolean` | `false` |
| `checkStrictly` | Treats parent branches and descendant items as independent selections. | `boolean` | `false` |
| `loadMore` | Lazily loads child branches: pass child options to `done(children)`, or call `done()` without arguments to finish waiting and allow retry. If a forward arrow key triggers loading and focus remains on that branch (or `Enter`/`Space` is pressed), focus moves to the first enabled child upon arrival. Synchronous exceptions report via the browser window and end waiting (children passed to `done` beforehand remain valid); replacing a node inside a reused `options` array discards stale results from the old node. | `(option: CascaderOptionInfo, done: (children?: CascaderOption[]) => void) => void` | - |
| `expandTrigger` | Interaction that expands a branch (`"hover"` applies only to content rendered inside the option). | `"click" \| "hover"` | `"click"` |
| `expandChild` | Automatically expands the child branch in the column panel. | `boolean` | `false` |
| `fallbackOption` | Supplies a fallback label or record for saved selections absent from the current option tree. | `boolean \| ((value: CascaderValue \| CascaderValue[]) => { value: unknown; label: string })` | `true` |
| `clearable` | Enables clearing. Multiple clearing retains disabled selected paths (including paths disabled during the clear callback), and the popup preserves any replacement draft written synchronously during a clear callback. | `boolean` | `false` |
| `emptyValue` | Value written when clearing; in direct mode, clearing is cancelled if `emptyValue` synchronously replaces the selection, disables the field, or unmounts it. | `FieldValue \| (() => FieldValue)` | - |
| `emptyValues` | Values treated as empty for read-pretty fallback text and required validation. | `readonly unknown[]` | - |

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `editMode` | Defaults to a mobile popup editor; pass `"direct"` for an anchored dropdown menu. | `"direct" \| "popup"` | `"popup"` |
| `needConfirm` | Requires explicit confirmation in deferred popup editing (defaults to `true` for multiple selection; consecutive edits always operate on the latest draft). | `boolean` | - |
| `beforeCommit` | Deferred commit guard receiving `{ value, previousValue }`, `done`, and `{ signal, event }` to accept or reject a draft. | `CommitGuard<FieldValue>` | - |
| `open` | Controlled open state of the menu or popup editor. Dismissed columns and search results ignore subsequent activation; keeping a controlled panel open preserves normal interaction. | `boolean` | - |
| `defaultOpen` | Initial open state in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Restricts pointer opening in `"direct"` mode to the trailing icon when set to `"icon"`. | `"field" \| "icon"` | `"field"` |
| `filterable` | Enables search filtering (enabled by default when `multiple` is `true`). | `boolean` | - |
| `inputValue` | Controlled search query string. | `string` | - |
| `defaultInputValue` | Initial uncontrolled search query string. | `string` | `""` |
| `searchDelay` | Debounce delay in milliseconds for search notifications and remote loaders (finite non-negative number; invalid values warn in development). | `number` | `500` |
| `searchFields` | Fields matched along each option path. In direct single-select search, arrow keys skip disabled results and `Enter` selects the latest highlighted path. | `readonly ("label" \| "value")[]` | `["label"]` |
| `caseSensitive` | Makes local search matching case-sensitive. | `boolean` | `false` |
| `filterOption` | Custom predicate used to match path options against `query`. | `(query: string, option: CascaderOption) => boolean` | - |
| `searchOptionOnlyLabel` | Displays only the matched candidate's own label in search results instead of the full breadcrumb path. | `boolean` | `false` |
| `formatLabel` | Formats the displayed field text from the raw selected option path. | `(path: CascaderOption[]) => string` | - |
| `triggerProps` | Placement and behavior props forwarded to the direct-mode `Trigger` (`CascaderTriggerOptions`). | `Partial<TriggerProps>` | - |
| `popupContainer` | Portal mount container; an explicit top-level value (including `false`) overrides `triggerProps.popupContainer`. | `string \| HTMLElement \| false` | - |
| `autoFitPopupWidth` | Matches the direct menu width to the field (`triggerProps.autoFitPopupWidth` overrides top-level). | `boolean` | `false` |
| `unmountOnClose` | Unmounts direct menu DOM on close (`triggerProps.unmountOnClose` overrides top-level). | `boolean` | `false` |
| `virtualListProps` | Virtual list configuration for long columns and search results. | `ListVirtualListProps<CascaderOptionInfo>` | - |
| `showTags` | Renders multiple selections as `Tag` pills. | `boolean` | `true` |
| `maxTagCount` | Maximum number of visible tags (`0` means unlimited; must be a non-negative integer or a development warning is emitted). | `number` | `0` |
| `tagNowrap` | Prevents selected tags from wrapping onto multiple lines. | `boolean` | `false` |
| `separator` | Separator string between path segments or plain-text labels. | `string` | `" / "` |
| `disabled` | Disables interaction. | `boolean` | - |
| `readOnly` | Makes the field read-only. | `boolean` | - |
| `readPretty` | Renders read-pretty display mode. | `boolean` | - |
| `emptyText` | Fallback text shown in `readPretty` mode when empty. | `string` | - |
| `placeholder` | Placeholder text when no option is selected. | `string` | - |
| `size` | Field size. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | Visual field variant. | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | Enables floating hint label styling. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Displays a loading indicator. | `boolean` | `false` |
| `loadingMode` | Loading indicator presentation mode. | `"default" \| "line"` | `"default"` |
| `textAlign` | Alignment of selected field text. | `"left" \| "center" \| "right"` | - |

### Cascader Slots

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

### Cascader Events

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

### Cascader Methods

Access `CascaderExpose` (`CascaderInstance`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Moves focus to the cascader field. |
| `blur` | `() => void` | Blurs the cascader field. |
| `refresh` | `() => Promise<void>` | Reloads remote root options asynchronously. |

### CascaderPanel Props

Use `CascaderPanel` or `Cascader.CascaderPanel` for standalone inline column rendering. Keyboard navigation in virtualized columns moves focus once the target option mounts; moving focus elsewhere or starting a pointer interaction cancels the pending focus transfer.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `options` | Nested cascader option tree. | `readonly CascaderOption[]` | `[]` |
| `value` | Controlled selection value. | `CascaderModel` | - |
| `defaultValue` | Initial selection value in uncontrolled mode. | `CascaderModel` | `""` / `[]` |
| `multiple` | Enables multiple selection. | `boolean` | `false` |
| `pathMode` | Reads and writes full root-to-target path arrays. | `boolean` | `false` |
| `checkStrictly` | Decouples parent and child selection states. | `boolean` | `false` |
| `expandTrigger` | Interaction that expands a branch. | `"click" \| "hover"` | `"click"` |
| `expandChild` | Automatically expands child branches in the column view. | `boolean` | `false` |
| `fieldNames` | Maps custom keys on option records. | `CascaderFieldNames` | - |
| `loadMore` | Lazy branch loader callback. | `(option: CascaderOptionInfo, done: (children?: CascaderOption[]) => void) => void` | - |
| `virtualListProps` | Virtual scrolling options for long columns. | `ListVirtualListProps<CascaderOptionInfo>` | - |

### CascaderPanel Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(data: CascaderOptionInfo) => ReactNode` | Custom renderer for each option row. |
| `empty` | `ReactNode` | Custom empty state node. |

### CascaderPanel Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: CascaderModel) => void` | Fired directly when the panel selection updates. |
| `onChange` | `(value: CascaderModel) => void` | Fired directly when the panel selection updates. |

### CascaderPanel Methods

`ref` forwards to the root native `HTMLDivElement` of `CascaderPanel`.

## Types

```ts
import {
  Cascader,
  CascaderPanel,
  type CascaderBaseValue,
  type CascaderEditMode,
  type CascaderEmits,
  type CascaderExpose,
  type CascaderFieldNames,
  type CascaderInstance,
  type CascaderLoader,
  type CascaderModel,
  type CascaderOption,
  type CascaderOptionInfo,
  type CascaderOptionsLoader,
  type CascaderPanelInstance,
  type CascaderPanelProps,
  type CascaderProps,
  type CascaderReadSlotProps,
  type CascaderSlots,
  type CascaderTriggerOptions,
  type CascaderValue,
} from '@maple-design/ui-react'
```

```ts
export type CascaderPanelInstance = HTMLDivElement
export type CascaderEditMode = NonNullable<CascaderProps["editMode"]>
export type CascaderValue = string | number | Record<string, unknown>
export type CascaderFieldNames = Partial<Record<"label"|"value"|"disabled"|"isLeaf"|"children"|"render"|"tagProps",string>>
export type CascaderLoader = (option: CascaderOption, done: Done) => void
export type CascaderOptionsLoader = OptionsLoader<CascaderOption>
export type CascaderModel = CascaderValue | Choice[]
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-cascader-checkbox-background-color-hover` | `var(--mp-sys-color-fill-default)` | `background-color` |
| `--mp-cascader-font-item-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-cascader-item-background-color-active` | `transparent` | `background`, `background-color` |
| `--mp-cascader-item-background-color-disabled` | `transparent` | `background-color` |
| `--mp-cascader-item-background-color-disabled-active` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-cascader-item-background-color-hover` | `var(--mp-sys-color-fill-subtle)` | `background`, `background-color` |
| `--mp-cascader-item-check-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-cascader-item-check-size` | `var(--mp-sys-font-size-md)` | `height`, `width` |
| `--mp-cascader-item-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-cascader-item-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-cascader-item-text-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-cascader-item-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-cascader-item-text-color-disabled-active` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-cascader-item-text-color-hover` | `var(--mp-cascader-item-text-color)` | `color` |
| `--mp-cascader-margin-checkbox-right` | `var(--mp-sys-space-4)` | `margin-inline-end` |
| `--mp-cascader-margin-item-icon-left` | `var(--mp-sys-space-5)` | `margin-inline-start` |
| `--mp-cascader-option-min-width` | `100px` | `min-width` |
| `--mp-cascader-padding-item-left` | `var(--mp-sys-space-5)` | `padding-inline-end`, `padding-inline-start` |
| `--mp-cascader-padding-item-right` | `var(--mp-sys-space-5)` | `margin-inline-end`, `padding-inline-end` |
| `--mp-cascader-panel-column-max-height` | `200px` | `max-height` |
| `--mp-cascader-panel-column-min-width` | `120px` | `min-width` |
| `--mp-cascader-popup-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-cascader-popup-box-shadow` | `0 4px 10px rgba(0, 0, 0, 0.1)` | `box-shadow` |
| `--mp-cascader-popup-border-color` | `var(--mp-sys-color-fill-default)` | `border`, `border-inline-end`, `border-top` |
| `--mp-cascader-popup-max-height` | `200px` | `height` |
| `--mp-cascader-popup-padding-vertical` | `var(--mp-sys-space-2)` | `padding`, `padding-block-end` |
| `--mp-cascader-size-item-height` | `36px` | `height`, `line-height` |
| `--mp-cascader-size-item-icon` | `12px` | `height`, `width` |
| `--mp-cascader-slide-margin` | `120px` | `margin-inline-start` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-cascader-font-item-size: var(--mp-sys-font-size-md);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
