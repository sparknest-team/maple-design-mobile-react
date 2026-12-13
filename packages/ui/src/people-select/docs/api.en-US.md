## PeopleSelect API

Import `PeopleSelect`, `PeopleSelectProps` and `PeopleSelectInstance` from `@maple-design/ui-react/people-select`. The stylesheet is `@maple-design/ui-react/people-select/style`. `PeopleSelect` also inherits `Select` field appearance, search and popup props (excluding `fieldNames` and `creatable`).

### Props

Consecutive choices accumulate in uncontrolled mode, while the supplied `value` determines selection in controlled mode. Disabling an enclosing native `fieldset` cancels interactive directory searches; `refresh()` can still be called while disabled to refresh selected person labels.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| string[] \| null` | `undefined` | Controlled person ID (`string`) or array of IDs (`string[]`) in multiple mode. |
| `defaultValue` | `string \| string[] \| null` | Single `''`, multiple `[]` | Initial selected value in uncontrolled mode. |
| `multiple` | `boolean` | `false` | Enables selecting multiple people. |
| `emptyValue` | `PeopleSelectValue \| (() => PeopleSelectValue)` | `undefined` | Value or factory used when clearing the selection. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as unselected empty state, overriding `Form.Item` and `Form`. |
| `options` | `readonly PeopleSelectOption[] \| PeopleSelectOptionsLoader` | `undefined` | Array of person records (`value`, `label`, `avatar`, `mobile`, `disabled`) or an async `(query, { signal })` loader. |
| `filterable` | `boolean` | `true` | Enables entering a search query. |
| `filterOption` | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | - | Controls local filtering; remote loaders filter their own results by default. |
| `caseSensitive` | `boolean` | `false` | Enables case-sensitive local matching. |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | Fields matched during local search. |
| `searchDelay` | `number` | `500` | Debounce delay in milliseconds for search notifications and directory loaders. |
| `fallbackOption` | `boolean \| ((value: string) => PeopleSelectOption)` | `true` | Fallback behavior when a selected ID is absent from the loaded directory; pass a callback to construct a fallback person record. |
| `label` | `string` | - | Static fallback label for an unresolved single selection. |
| `defaultText` | `string` | `'-'` | Fallback placeholder text when empty in label or read mode. |
| `isLabel` | `boolean` | `false` | Renders the person display directly without an editable field control. |
| `showAvatar` | `boolean` | `true` | Displays each person's avatar image when available. |
| `showPhone` | `boolean` | `false` | Shows the phone call action button on person items. |
| `showChat` | `boolean` | `false` | Shows the chat action button on person items. |
| `call` | `(person: PeopleSelectOption) => void \| Promise<unknown>` | - | Application handler invoked when activating the phone action. |
| `chat` | `(person: PeopleSelectOption) => void \| Promise<unknown>` | - | Application handler invoked when activating the chat action. |
| `editMode` | `'popup' \| 'direct'` | `'popup'` | Chooses between the mobile popup editor and anchored direct dropdown. |
| `needConfirm` | `boolean` | - | Requires explicit confirmation before committing in popup mode. |
| `beforeCommit` | `BeforeFieldCommit` | - | Deferred commit guard receiving `({ value, previousValue }, done, context)`; return a boolean or Promise, or call `done`, and observe `context.signal` for cancellation. |
| `open` | `boolean` | `undefined` | Controlled visibility of the dropdown or popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the dropdown or popup editor. |
| `disabled` | `boolean` | `undefined` | Disables selection and contact actions. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Field size; inherits `InputGroup` or form size when omitted. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `error` | `boolean` | `undefined` | Explicit error state; inherits form validation state when omitted. |
| `readOnly` | `boolean` | `undefined` | Makes the field read-only. |
| `readPretty` | `boolean` | `undefined` | Displays the read-pretty presentation. |
| `emptyText` | `string` | `'-'` | Empty placeholder text in read-pretty mode. |

### Render Props

In addition to the render props below, `PeopleSelect` supports `Select`'s `prefix`, `suffix`, `header`, `footer`, `loadingIcon`, `renderEmpty`, `renderTrigger`, `renderSelected`, `renderClearIcon`, `renderArrowIcon`, `renderSearchIcon` and declarative `children`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(person: PeopleSelectOption) => ReactNode` | Customizes each candidate person row. |
| `renderLabel` | `(person: PeopleSelectOption) => ReactNode` | Customizes each selected person label. |
| `renderActions` | `(scope: { person: PeopleSelectOption; disabled: boolean }) => ReactNode` | Customizes contact action controls rendered next to a person. |
| `renderRead` | `(scope: PeopleSelectReadScope) => ReactNode` | Customizes read-pretty or `isLabel` rendering with `{ value, person, people, text }`. |

### Event Callbacks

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

### Instance Methods

`ref` exposes `PeopleSelectInstance` (`SelectInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the active input or popup trigger. |
| `blur` | `() => void` | Blurs the active input or editor. |
| `refresh` | `() => Promise<void>` | Cancels pending searches and reloads the directory with an empty query; remains callable while disabled to update selected labels. |
