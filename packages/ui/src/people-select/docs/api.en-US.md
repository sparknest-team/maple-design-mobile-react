## API

Import `PeopleSelect`, `PeopleSelectProps` and `PeopleSelectInstance` from `@maple-design/ui-react/people-select`. The stylesheet is `@maple-design/ui-react/people-select/style`. `PeopleSelect` also inherits `Select` field appearance, search and popup props (excluding `fieldNames` and `creatable`).

### PeopleSelect Props

Consecutive choices accumulate in uncontrolled mode, while the supplied `value` determines selection in controlled mode. Disabling an enclosing native `fieldset` cancels interactive directory searches; `refresh()` can still be called while disabled to refresh selected person labels.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled person ID (`string`) or array of IDs (`string[]`) in multiple mode. | `string \| string[] \| null` | `undefined` |
| `defaultValue` | Initial selected value in uncontrolled mode. | `string \| string[] \| null` | Single `''`, multiple `[]` |
| `multiple` | Enables selecting multiple people. | `boolean` | `false` |
| `emptyValue` | Value or factory used when clearing the selection. | `PeopleSelectValue \| (() => PeopleSelectValue)` | `undefined` |
| `emptyValues` | Values treated as unselected empty state, overriding `Form.Item` and `Form`. | `readonly unknown[]` | - |
| `options` | Array of person records (`value`, `label`, `avatar`, `mobile`, `disabled`) or an async `(query, { signal })` loader. | `readonly PeopleSelectOption[] \| PeopleSelectOptionsLoader` | `undefined` |
| `filterable` | Enables entering a search query. | `boolean` | `true` |
| `filterOption` | Controls local filtering; remote loaders filter their own results by default. | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | - |
| `caseSensitive` | Enables case-sensitive local matching. | `boolean` | `false` |
| `searchFields` | Fields matched during local search. | `readonly ('label' \| 'value')[]` | `['label']` |
| `searchDelay` | Debounce delay in milliseconds for search notifications and directory loaders. | `number` | `500` |
| `fallbackOption` | Fallback behavior when a selected ID is absent from the loaded directory; pass a callback to construct a fallback person record. | `boolean \| ((value: string) => PeopleSelectOption)` | `true` |
| `label` | Static fallback label for an unresolved single selection. | `string` | - |
| `defaultText` | Fallback placeholder text when empty in label or read mode. | `string` | `'-'` |
| `isLabel` | Renders the person display directly without an editable field control. | `boolean` | `false` |
| `showAvatar` | Displays each person's avatar image when available. | `boolean` | `true` |
| `showPhone` | Shows the phone call action button on person items. | `boolean` | `false` |
| `showChat` | Shows the chat action button on person items. | `boolean` | `false` |
| `call` | Application handler invoked when activating the phone action. | `(person: PeopleSelectOption) => void \| Promise<unknown>` | - |
| `chat` | Application handler invoked when activating the chat action. | `(person: PeopleSelectOption) => void \| Promise<unknown>` | - |
| `editMode` | Chooses between the mobile popup editor and anchored direct dropdown. | `'popup' \| 'direct'` | `'popup'` |
| `needConfirm` | Requires explicit confirmation before committing in popup mode. | `boolean` | - |
| `beforeCommit` | Deferred commit guard receiving `({ value, previousValue }, done, context)`; return a boolean or Promise, or call `done`, and observe `context.signal` for cancellation. | `FormBeforeFieldCommit` | - |
| `open` | Controlled visibility of the dropdown or popup editor. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Mount target for the dropdown or popup editor. | `string \| HTMLElement \| false` | - |
| `disabled` | Disables selection and contact actions. | `boolean` | `undefined` |
| `size` | Field size; inherits `InputGroup` or form size when omitted. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Makes the field read-only. | `boolean` | `undefined` |
| `readPretty` | Displays the read-pretty presentation. | `boolean` | `undefined` |
| `emptyText` | Empty placeholder text in read-pretty mode. | `string` | `'-'` |

### PeopleSelect Slots

In addition to the render props below, `PeopleSelect` supports `Select`'s `prefix`, `suffix`, `header`, `footer`, `loadingIcon`, `renderEmpty`, `renderTrigger`, `renderSelected`, `renderClearIcon`, `renderArrowIcon`, `renderSearchIcon` and declarative `children`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(person: PeopleSelectOption) => ReactNode` | Customizes each candidate person row. |
| `renderLabel` | `(person: PeopleSelectOption) => ReactNode` | Customizes each selected person label. |
| `renderActions` | `(scope: { person: PeopleSelectOption; disabled: boolean }) => ReactNode` | Customizes contact action controls rendered next to a person. |
| `renderRead` | `(scope: PeopleSelectReadSlotProps) => ReactNode` | Customizes read-pretty or `isLabel` rendering with `{ value, person, people, text }`. |

### PeopleSelect Events

`PeopleSelect` also forwards `Select` callbacks including `onInputValueChange`, `onRemove`, `onExceedLimit`, `onFocus`, `onBlur`, `onKeyDown`, `onDropdownScroll` and `onDropdownReachBottom`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: PeopleSelectValue) => void` | Fired with the updated value when selection commits. |
| `onChange` | `(value: PeopleSelectValue) => void` | Fired with the updated value on selection changes. |
| `onOpenChange` | `(open: boolean) => void` | Fired when dropdown or popup visibility changes. |
| `onSearch` | `(query: string) => void` | Fired after the search debounce delay. |
| `onClear` | `(event: SyntheticEvent) => void` | Fired when the user clears the selection. |
| `onLoadError` | `(error: unknown, source: 'options') => void` | Fired when the async directory loader rejects; the second argument is `'options'`. |
| `onActionError` | `(error: unknown, action: 'call' \| 'chat') => void` | Fired with the error and action type when `call` or `chat` throws or rejects. |

### PeopleSelect Methods

`ref` exposes `PeopleSelectInstance` (`SelectInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the active input or popup trigger. |
| `blur` | `() => void` | Blurs the active input or editor. |
| `refresh` | `() => Promise<void>` | Cancels pending searches and reloads the directory with an empty query; remains callable while disabled to update selected labels. |

## Types

```ts
import {
  PeopleSelect,
  type PeopleSelectAction,
  type PeopleSelectActionSlotProps,
  type PeopleSelectEmits,
  type PeopleSelectExpose,
  type PeopleSelectFallbackOption,
  type PeopleSelectInstance,
  type PeopleSelectOption,
  type PeopleSelectOptionsLoader,
  type PeopleSelectProps,
  type PeopleSelectReadSlotProps,
  type PeopleSelectRenderActions,
  type PeopleSelectSlots,
  type PeopleSelectValue,
} from '@maple-design/ui-react'
```

```ts
export type PeopleSelectValue = string | string[] | null
export type PeopleSelectOptionsLoader = OptionsLoader<PeopleSelectOption>
export type PeopleSelectAction = (person: PeopleSelectOption) => void | Promise<unknown>
export type PeopleSelectFallbackOption = boolean | ((value: string) => PeopleSelectOption)
export type PeopleSelectRenderActions = (scope: PeopleSelectActionSlotProps) => ReactNode
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-people-select-avatar-border-radius` | `50%` | `border-radius` |
| `--mp-people-select-avatar-size` | `24px` | `height`, `width` |
| `--mp-people-select-content-gap` | `8px` | `gap` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-people-select-avatar-size: 24px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
