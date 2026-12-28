## API

Import `Select` (with `Select.Option` and `Select.OptGroup`), named exports `Option` and `Optgroup`, and types `SelectProps`, `SelectInstance`, `SelectTriggerOptions`, `OptionProps`, `OptgroupProps` from `@maple-design/ui-react/select`. Import `@maple-design/ui-react/select/style` when loading styles on demand.

### Select Props

In a single-select popup with immediate commit, clearing saves the empty value when `beforeCommit` allows it, and a required field displays its validation error after the popup closes. A disabled native `fieldset` closes an open direct `Select` menu (even when portaled outside the fieldset), while a `Select` inside the first `legend` remains interactive; in both direct and popup editing, fieldset disabling cancels queued searches, aborts in-flight option requests, and makes `refresh()` a no-op while disabled. In direct mode, the combobox and custom trigger respect a supplied `aria-activedescendant`: pass `null` from JavaScript to omit the attribute while preserving the listbox relationship, or omit / pass `undefined` to track the built-in listbox's active option.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selected value (numbers and strings keep distinct identities; objects match by `fieldNames.value`). | `SelectValue` | `undefined` |
| `defaultValue` | Initial value in uncontrolled mode. | `SelectValue` | Single `''`, multiple `[]` |
| `multiple` | Enables array-based multiple selection and turns on `filterable` by default. | `boolean` | `false` |
| `editMode` | Defaults to the mobile `'popup'` editor; pass `'direct'` for an anchored dropdown menu. | `'popup' \| 'direct'` | `'popup'` |
| `needConfirm` | Controls whether popup editing stages a draft until confirmation; adding options after clearing checks `limit` against the latest draft. | `boolean` | Single `false`, multiple `true` |
| `beforeCommit` | Commit guard receiving `({ value, previousValue }, done, { signal, event })` where `event` is the originating option activation, clear or confirm event; return a boolean or Promise, or call `done`. Rejection preserves the previously committed value. | `FormBeforeFieldCommit<SelectValue>` | - |
| `open` | Controlled visibility of the menu or popup editor; dismissing in direct mode immediately stops activation of old options, while keeping a controlled menu open allows subsequent selections normally. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Pointer opening region: the whole field or only the trailing icon button. | `'field' \| 'icon'` | `'field'` |
| `disabled` | Disables field interaction (inherits group/form state when omitted). | `boolean` | `undefined` |
| `readOnly` | Makes the field read-only (inherits group/form state when omitted). | `boolean` | `undefined` |
| `readPretty` | Renders the read-pretty view. | `boolean` | `undefined` |
| `emptyText` | Placeholder text for empty values in `readPretty` mode. | `string` | `'-'` |
| `clearable` | Allows clearing; multiple clear preserves disabled selected items (including items disabled synchronously during `onClear`), and popup clear preserves a replacement draft written synchronously during `onClear`. | `boolean` | `true` |
| `emptyValue` | Value or factory returned on clear; in direct mode, synchronously replacing the selection, locking or unmounting the field inside the factory cancels the clear. In multiple mode, invalid scalar clear values fall back to `[]` with a development warning. | `SelectEmptyValue` | `undefined` |
| `emptyValues` | Values treated as unselected empty state. | `readonly unknown[]` | - |

In a searchable popup, **Clear search** clears the query, returns focus to the search input and preserves selected values; with a remote loader, the empty query replaces any pending search. When an options update removes or disables the currently highlighted option, `Select` highlights the first enabled option and scrolls it into view; if the highlighted option stays enabled, `Select` preserves and reveals it until the user interacts with the list.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `options` | Array of primitives, option records (`value`, `label`, `disabled`, `tagProps`, `render(selected)`) or groups (`isGroup: true`, `label`, `options`), or a `(query, { signal })` loader returning an array or Promise. | `readonly SelectOption[] \| SelectOptionsLoader` | `undefined` |
| `fieldNames` | Maps `value`, `label`, `disabled`, `tagProps` and `render` to keys in your option records. | `SelectFieldNames` | - |
| `filterable` | Enables search filtering; pass `{ retainInputValue: true }` to retain the query across selections and reopenings while still displaying the chosen label in single mode. | `boolean \| { retainInputValue?: boolean }` | Single `false`, multiple `true` |
| `inputValue` | Controlled search query text. | `string` | `undefined` |
| `defaultInputValue` | Initial uncontrolled search query text. | `string` | `''` |
| `filterOption` | Enables local filtering or supplies a custom matching predicate. | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | `true` for static arrays, `false` for loaders |
| `caseSensitive` | Enables case-sensitive built-in local filtering. | `boolean` | `false` |
| `searchFields` | Option fields checked during built-in local filtering (add `'value'` to match values). | `readonly ('label' \| 'value')[]` | `['label']` |
| `searchDelay` | Finite nonnegative debounce delay in milliseconds for `onSearch` and remote loader queries (invalid values warn in development). | `number` | `500` |
| `creatable` | Offers a synthetic option created from the active search query. | `boolean` | `false` |
| `fallbackOption` | Preserves labels for selected values missing from current options, or builds a fallback option record via callback. | `boolean \| ((value: SelectOptionValue) => SelectOptionData)` | `true` |
| `showExtraOptions` | Controls whether created and fallback options appear in the dropdown list. | `boolean` | `true` |
| `formatLabel` | Formats selected option records as plain text. | `(data: SelectOptionData) => string` | - |
| `limit` | Maximum number of selections in multiple mode (nonnegative integer; `0` means unlimited; invalid values warn in development). | `number` | `0` |
| `showTags` | Displays multiple selections as `Tag` chips, or as separated text when `false`. | `boolean` | `true` |
| `maxTagCount` | Maximum number of visible tags before collapsing into a count chip (nonnegative integer; `0` means unlimited; invalid values warn in development). | `number` | `0` |
| `tagNowrap` | Keeps multiple tags on a single horizontally scrollable row. | `boolean` | `false` |
| `separator` | Text separator used when `showTags={false}` or formatting text summaries. | `string` | `','` |
| `defaultActiveFirstOption` | Highlights the first enabled option on open when no active selection is highlighted. | `boolean` | `true` |
| `virtualListProps` | Virtual list configuration for large option menus. | `ListVirtualListProps<OptionEntry>` | - |
| `scrollbar` | Customizes the ordinary list scrollbar, or pass `false` for native scrolling. | `boolean \| ListScrollbarProps` | `true` |
| `showHeaderOnEmpty` | Keeps `header` visible when the filtered option list is empty. | `boolean` | `false` |
| `showFooterOnEmpty` | Keeps `footer` visible when the filtered option list is empty. | `boolean` | `false` |
| `triggerProps` | Nested `Trigger` settings for the anchored direct menu (`Select` owns visibility and disabled state). | `SelectTriggerOptions \| Partial<TriggerProps>` | - |
| `popupContainer` | Mount container; a defined top-level `popupContainer` (including `false`) takes precedence over `triggerProps.popupContainer`. | `string \| HTMLElement \| false` | - |
| `autoFitPopupWidth` | Matches direct menu width to the field (`triggerProps.autoFitPopupWidth` overrides top-level). | `boolean` | `true` |
| `unmountOnClose` | Unmounts direct menu content when closed (`triggerProps.unmountOnClose` overrides top-level). | `boolean` | `false` |
| `size` | Field size scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Field decorator visual variant. | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `placeholder` | Placeholder text shown when unselected. | `string` | - |
| `hint` | Enables the floating placeholder hint. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `textAlign` | Physical text alignment inside the field. | `'left' \| 'center' \| 'right'` | - |
| `loading` | Shows loading state and pauses selection, clearing, tag removal and confirmation. | `boolean` | `false` |
| `loadingMode` | Chooses between a spinner icon and a bottom progress line. | `'default' \| 'line'` | `'default'` |

### Select Slots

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

### Select Events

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

### Select Methods

`ref` exposes `SelectInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the direct input/trigger, the closed popup reference, or the open popup editor. |
| `blur` | `() => void` | Blurs the active field or popup editor. |
| `refresh` | `() => Promise<void>` | Reloads remote options from a function `options` source (no-op while disabled by a native `fieldset`). |

### SelectOption Props

Declarative `Select.Option` (also exported as `Option`) rows render in declaration order, while numeric `index` values order keyboard navigation across options and groups. `ref` (typed as `OptionInstance`) points to `HTMLLIElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Option value; falls back to `label` or plain text extracted from `children`. | `SelectOptionValue` | `undefined` |
| `label` | Plain-text label used for search matching and selected field display. | `string` | - |
| `disabled` | Disables selecting or removing this option. | `boolean` | `false` |
| `tagProps` | Props forwarded to the `Tag` chip when selected in multiple mode. | `SelectOptionTagProps` | - |
| `index` | Explicit numeric order for keyboard navigation, including across groups. | `number` | - |

### SelectOption Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { selected: boolean }) => ReactNode)` | Custom option row content or render function receiving `{ selected }`. |
| `icon` | `ReactNode` | Leading option icon node. |
| `suffix` | `ReactNode` | Trailing option suffix node. |

### SelectOptGroup Props

Declarative `Select.OptGroup` (also exported as `Optgroup`) groups related options. `ref` (typed as `OptgroupInstance`) points to `HTMLLIElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `label` | Plain-text group heading. | `string` | - |

### SelectOptGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | Custom renderer for the group heading. |
| `children` | `ReactNode` | `Select.Option` children inside the group. |

## Types

```ts
import {
  Select,
  Option,
  Optgroup,
  type OptgroupInstance,
  type OptgroupProps,
  type OptionInstance,
  type OptionProps,
  type OptionSearchField,
  type SelectEditMode,
  type SelectEmits,
  type SelectEmptyValue,
  type SelectExpose,
  type SelectFieldNames,
  type SelectFilterOption,
  type SelectInstance,
  type SelectOption,
  type SelectOptionData,
  type SelectOptionGroup,
  type SelectOptionsLoader,
  type SelectOptionTagProps,
  type SelectProps,
  type SelectSlots,
  type SelectTriggerOptions,
} from '@maple-design/ui-react'
```

```ts
export type SelectEditMode = "direct" | "popup"
export type OptionInstance = HTMLLIElement
export type OptgroupInstance = HTMLLIElement
export type SelectEmptyValue = SelectValue | (() => SelectValue)
export type OptionSearchField = "label" | "value"
export type SelectOptionTagProps = TagProps
export type SelectOption = string | number | boolean | SelectOptionData | SelectOptionGroup
export type SelectFieldNames = Partial<Record<"value" | "label" | "disabled" | "tagProps" | "render", string>>
export type SelectFilterOption = boolean | ((query: string, option: SelectOptionData) => boolean)
export type SelectOptionsLoader = OptionsLoader<SelectOption>
```

Both the root package entry and the `select` subentry export `SelectEmits`, `SelectSlots`, `SelectExpose`, and `SelectEditMode` alongside `SelectProps` and `SelectInstance`. Access `focus()`, `blur()`, and `refresh()` through `ref`.

## Loading options through a function prop

Pass `(query, { signal }) => ...` directly to `options` to load remote candidates. `options` still accepts static arrays, and an explicit array (including `[]`) takes precedence. `Select` manages loading state, stale-result isolation, and `AbortSignal` cancellation internally; `onLoadError` reports failures, and the `ref` instance method `refresh()` retries. A loader function may accept only `query` and omit the second argument.

`filterable` enables entering a search query, while `filterOption` controls only local candidate matching and never sends network requests. With an `options` loader function, secondary local filtering of remote results is disabled by default; with a static array (or declarative `Select.Option` children), local matching is enabled by default, so most callers do not need `filterOption`.

```tsx
import { useState } from 'react'
import { Select } from '@maple-design/ui-react'

export function RemoteSelect() {
  const [value, setValue] = useState<string | null>(null)
  return <Select value={value} onValueChange={setValue} options={loadOptions} filterable />
}
```

`emptyValue` accepts explicit `null` (or `() => null`), publishing `null` unchanged on clear; omitting it preserves the default empty value (`""` for single select, `[]` for `multiple`). The UI displays `null` as blank without converting ordinary empty search text into `null`. In confirmation popup mode (`editMode="popup"` with `needConfirm`), clearing updates the draft first and commits upon confirmation; without confirmation, clearing commits directly. In `multiple` mode, `emptyValue` supports arrays, `null` / `undefined`, and values listed in `emptyValues`, rejecting other scalars; factory functions run only on an actual clear with no retained disabled selections, and invalid results emit a development warning and fall back to `[]`.

Cancellable hooks such as `beforeCommit` share the `(payload, done, context)` signature: dialog closure payloads carry `{ action }`, change/commit payloads carry `{ value, previousValue }`, and `Popup` carries `{ reason }`. `context` supplies `signal` and the optional originating `event`. Return a `boolean` or `Promise`, or call `done()` / `done(false)`; synchronous `void` waits for `done`, `Promise<void>` allows the operation, and the first completion wins. Pending state manages loading and disabled states automatically, cancellation invalidates stale results, and internal button refs are not exposed.

In `editMode="direct"`, `focus()` targets the native input or trigger button; in `editMode="popup"`, it focuses the trigger reference without opening when closed, and targets the active popup editor when open. `blur()` blurs the current input, trigger, or popup editor without reopening or simulating selection.

`SelectInstance` / `SelectExpose` and `PeopleSelectInstance` / `PeopleSelectExpose` expose the same instance methods (`PeopleSelectExpose` is exported from both the root entry and the `people-select` subentry). `refresh()` returns `Promise<void>` and reloads function-based `options` using the standard loader protocol; it does not represent form save or business action completion. Pass extra business records via object `value` or `options` entries.

### Selection actions during loading

While `loading` is `true` or an `options` loader request is in flight, `Select` preserves existing values and pauses selecting options, clearing, and removing tags; blocked actions neither fire change callbacks nor commit new values. The search input remains editable and `disabled` / `readOnly` are unchanged; set `disabled` or `readOnly` explicitly if searching should also be prevented.

In `editMode="popup"`, clear and confirm actions are disabled while loading, whereas cancel and close remain available. Normal selection resumes once both the `loading` prop and the active request finish, still respecting disabled options. Free-text fields such as `Input` and `AutoComplete` continue to allow text editing and clearing while `loading`.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-select-popup-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-select-popup-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-select-popup-border-color` | `var(--mp-sys-popup-border-color)` | `border`, `border-bottom`, `border-top` |
| `--mp-select-popup-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-select-popup-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-select-popup-box-shadow` | `var(--mp-sys-popup-shadow)` | `box-shadow` |
| `--mp-select-popup-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-select-popup-group-title-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-select-popup-group-title-height` | `20px` | `line-height` |
| `--mp-select-popup-group-title-padding-horizontal` | `var(--mp-select-popup-option-padding-horizontal)` | `padding` |
| `--mp-select-popup-group-title-padding-top` | `var(--mp-sys-space-4)` | `margin-top` |
| `--mp-select-popup-group-title-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-select-popup-loading-min-height` | `50px` | `min-height` |
| `--mp-select-popup-max-height` | `200px` | `max-height` |
| `--mp-select-popup-option-background-color` | `transparent` | `background-color` |
| `--mp-select-popup-option-background-color-disabled` | `transparent` | `background-color` |
| `--mp-select-popup-option-background-color-hover` | `var(--mp-sys-option-background-color-hover)` | `background-color` |
| `--mp-select-popup-option-background-color-selected` | `var(--mp-sys-option-background-color-selected)` | `background`, `background-color` |
| `--mp-select-popup-option-background-color-selected-hover` | `var(--mp-sys-option-background-color-selected)` | `background`, `background-color` |
| `--mp-select-popup-option-border-radius` | `var(--mp-sys-option-border-radius)` | `border-radius` |
| `--mp-select-popup-option-check-color` | `var(--mp-sys-color-content-accent)` | `color` |
| `--mp-select-popup-option-check-gap` | `var(--mp-sys-space-4)` | `margin-inline-start` |
| `--mp-select-popup-option-check-size` | `var(--mp-sys-font-size-md)` | `height`, `width` |
| `--mp-select-popup-option-font-weight-selected` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-select-popup-option-height` | `36px` | `line-height` |
| `--mp-select-popup-option-icon-margin-right` | `var(--mp-sys-space-4)` | `margin-inline-end` |
| `--mp-select-popup-option-padding-horizontal` | `var(--mp-sys-space-4)` | `padding`, `padding-inline` |
| `--mp-select-popup-option-suffix-icon-margin-left` | `var(--mp-sys-space-5)` | `margin-inline-start` |
| `--mp-select-popup-option-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-select-popup-option-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-select-popup-option-text-color-hover` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-select-popup-option-text-color-selected` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-select-popup-padding-horizontal` | `0` | `padding-inline` |
| `--mp-select-popup-padding-vertical` | `var(--mp-sys-space-2)` | `padding`, `padding-block`, `padding-block-end`, `padding-block-start` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-select-popup-border-color: var(--mp-sys-popup-border-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
