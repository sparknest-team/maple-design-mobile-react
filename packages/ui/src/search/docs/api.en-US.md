## Search API

Import `Search`, `SearchProps`, `SearchInstance` and types `SearchField`, `SearchResult` from `@maple-design/ui-react/search`. The stylesheet is `@maple-design/ui-react/search/style`. `Search` also inherits standard text-editing and decorator props from `Input`.

### Props

After switching the active search `field`, subsequent queries apply to the newly selected field. `SearchResult` contains `modelField`, `modelValue`, `model` and a trimmed, deduplicated `recentSearches` list. Cancelling, disabling or unmounting the component discards pending search requests, and closing history or changing search fields discards interactions with the previous history list.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | `undefined` | Controlled search query string. |
| `defaultValue` | `string` | `''` | Initial search query in uncontrolled mode. |
| `fields` | `readonly SearchField[]` | `[]` | Searchable field definitions (`value`, `label` and optional `placeholder`). |
| `field` | `string` | `undefined` | Controlled active field `value`. |
| `defaultField` | `string` | - | Initial active field `value` in uncontrolled mode. |
| `model` | `Record<string, unknown>` | - | Multi-field query model record updated alongside `field` and `value`. |
| `selectStyle` | `CSSProperties` | - | Inline styles applied to the leading field selector. |
| `recentSearches` | `readonly string[]` | `[]` | Recent search history entries. |
| `maxSearchHistoryCount` | `number` | `5` | Maximum number of history entries retained and displayed. |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | Inline or popup history editing mode. |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | Outer corner shape of the search field. |
| `background` | `string` | - | Background color of the outer search bar wrapper. |
| `inputBackground` | `string` | - | Background color of the inner input surface. |
| `label` | `string` | - | Leading plain-text label; also serves as a fallback `aria-label` when `ariaLabel` is omitted. |
| `placeholder` | `string` | - | Input placeholder text. |
| `searchIcon` | `string` | `'search'` | Registered icon name for the leading search icon. |
| `showAction` | `boolean` | `false` | Displays the trailing action control. |
| `actionType` | `'cancel' \| 'search'` | `'cancel'` | Built-in behavior of the trailing action control. |
| `actionText` | `string` | - | Custom label text for the trailing action control. |
| `searchButton` | `boolean` | `false` | Displays a dedicated primary search button. |
| `buttonText` | `string` | - | Text label for the primary search button. |
| `buttonProps` | `ButtonProps` | - | Additional `Button` props forwarded to the primary search button. |
| `clearable` | `boolean` | `true` | Shows the clear button when non-empty. |
| `emptyValue` | `string \| null \| (() => string \| null)` | `undefined` | Value or factory published on clear. |
| `emptyValues` | `readonly unknown[]` | - | Custom values treated as empty. |
| `disabled` | `boolean` | `undefined` | Disables the search input and action controls. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `readOnly` | `boolean` | `undefined` | Makes the search input read-only. |
| `loading` | `boolean` | `false` | Shows loading feedback and sets `aria-busy` on the input. |
| `readPretty` | `boolean` | `undefined` | Renders the read-pretty presentation. |
| `emptyText` | `string` | `'-'` | Empty placeholder text in read-pretty mode. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | Customizes the leading label region. |
| `prefix` | `ReactNode` | Custom prefix content inside the input field. |
| `suffix` | `ReactNode` | Custom suffix content inside the input field. |
| `action` | `ReactNode` | Custom trailing action node replacing the default action button. |
| `buttonIcon` | `ReactNode` | Custom icon node inside the primary search button. |
| `buttonContent` | `ReactNode` | Custom body content inside the primary search button. |
| `loadingIcon` | `ReactNode` | Custom loading indicator node. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer. |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Customizes the `readPretty` presentation. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Fired with the proposed query value. |
| `onFieldChange` | `(field: string) => void` | Fired when the active searchable field changes. |
| `onModelChange` | `(model: Record<string, unknown>) => void` | Fired when the multi-field query model updates. |
| `onInput` | `(value: string, event: Event) => void` | Fired on immediate text input. |
| `onChange` | `(value: string \| null, event: Event) => void` | Fired when the query value commits a change. |
| `onCommit` | `(value: string \| null, event: Event) => void` | Fired when an edit commits. |
| `onSearch` | `(result: SearchResult, event: Event) => void` | Fired after the update commits with a `SearchResult` built from the accepted value and originating event. |
| `onCancel` | `(event: Event) => void` | Fired when the cancel control or popup cancellation runs. |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | Fired when the clear button is activated. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the search input gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fired when the search input loses focus. |

### Instance Methods

`ref` exposes `SearchInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the input, targeting the popup input while the history popup is open. |
| `blur` | `() => void` | Blurs the active input (including a popup input during its closing transition). |
