## API

Import `Search`, `SearchProps`, `SearchInstance` and types `SearchField`, `SearchResult` from `@maple-design/ui-react/search`. The stylesheet is `@maple-design/ui-react/search/style`. `Search` also inherits standard text-editing and decorator props from `Input`.

### Search Props

After switching the active search `field`, subsequent queries apply to the newly selected field. `SearchResult` contains `modelField`, `modelValue`, `model` and a trimmed, deduplicated `recentSearches` list. Cancelling, disabling or unmounting the component discards pending search requests, and closing history or changing search fields discards interactions with the previous history list.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled search query string. | `string \| null` | `undefined` |
| `defaultValue` | Initial search query in uncontrolled mode. | `string` | `''` |
| `fields` | Searchable field definitions (`value`, `label` and optional `placeholder`). | `readonly SearchField[]` | `[]` |
| `field` | Controlled active field `value`. | `string` | `undefined` |
| `defaultField` | Initial active field `value` in uncontrolled mode. | `string` | - |
| `model` | Multi-field query model record updated alongside `field` and `value`. | `Record<string, unknown>` | - |
| `selectStyle` | Inline styles applied to the leading field selector. | `CSSProperties` | - |
| `recentSearches` | Recent search history entries. | `readonly string[]` | `[]` |
| `maxSearchHistoryCount` | Maximum number of history entries retained and displayed. | `number` | `5` |
| `editMode` | Inline or popup history editing mode. | `'direct' \| 'popup'` | `'direct'` |
| `shape` | Outer corner shape of the search field. | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `background` | Background color of the outer search bar wrapper. | `string` | - |
| `inputBackground` | Background color of the inner input surface. | `string` | - |
| `label` | Leading plain-text label; also serves as a fallback `aria-label` when `ariaLabel` is omitted. | `string` | - |
| `placeholder` | Input placeholder text. | `string` | - |
| `searchIcon` | Registered icon name for the leading search icon. | `string` | `'search'` |
| `showAction` | Displays the trailing action control. | `boolean` | `false` |
| `actionType` | Built-in behavior of the trailing action control. | `'cancel' \| 'search'` | `'cancel'` |
| `actionText` | Custom label text for the trailing action control. | `string` | - |
| `searchButton` | Displays a dedicated primary search button. | `boolean` | `false` |
| `buttonText` | Text label for the primary search button. | `string` | - |
| `buttonProps` | Additional `Button` props forwarded to the primary search button. | `ButtonProps` | - |
| `clearable` | Shows the clear button when non-empty. | `boolean` | `true` |
| `emptyValue` | Value or factory published on clear. | `string \| null \| (() => string \| null)` | `undefined` |
| `emptyValues` | Custom values treated as empty. | `readonly unknown[]` | - |
| `disabled` | Disables the search input and action controls. | `boolean` | `undefined` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Makes the search input read-only. | `boolean` | `undefined` |
| `loading` | Shows loading feedback and sets `aria-busy` on the input. | `boolean` | `false` |
| `readPretty` | Renders the read-pretty presentation. | `boolean` | `undefined` |
| `emptyText` | Empty placeholder text in read-pretty mode. | `string` | `'-'` |

### Search Slots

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

### Search Events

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

### Search Methods

`ref` exposes `SearchInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the input, targeting the popup input while the history popup is open. |
| `blur` | `() => void` | Blurs the active input (including a popup input during its closing transition). |

## Types

```ts
import {
  Search,
  type SearchActionType,
  type SearchEditMode,
  type SearchEmits,
  type SearchExpose,
  type SearchField,
  type SearchInstance,
  type SearchProps,
  type SearchResult,
  type SearchShape,
  type SearchSlots,
} from '@maple-design/ui-react'
```

```ts
export type SearchEditMode = "direct" | "popup"
export type SearchActionType = "cancel" | "search"
export type SearchShape = ControlShape
```

### SearchField

| Prop | Description | Type |
| --- | --- | --- |
| `label` | Display label; when `fields` is unused, the outer `label` associates with the keyword input. | `string` |
| `value` | Field identifier key. | `string` |
| `placeholder` | Placeholder used while this field is active; overrides `Search`'s top-level `placeholder`. | `string` |

### SearchResult

| Prop | Description | Type |
| --- | --- | --- |
| `modelField` | Active search field key. | `string \| undefined` |
| `modelValue` | Raw search keyword. | `string \| null` |
| `model` | Current field model object. | `Record<string, unknown> \| undefined` |
| `recentSearches` | Trimmed, non-empty, deduplicated, and capped next search history list. | `string[]` |

Input callback contract: typing fires `onInput` before `onValueChange` (and `onModelChange` when `model` is provided); committing on blur fires `onChange` and `onCommit` only when the value actually changed. Clicking clear fires `onClear → onInput → onValueChange → onChange / onCommit` once (proposing `onModelChange` once) without triggering `onSearch`. Pressing `Enter` waits for `Input` commit and controlled-prop reconciliation before building `SearchResult`; if the parent rejects a trim proposal, `onSearch` still uses the actual controlled value.

## Controlled-model protocol

Keyword resolution precedence is `value` > `model[field]` > uncontrolled `defaultValue`. When `model` and an active `field` are present, missing or `null` / `undefined` entries render as `""`; keep simultaneously controlled `value`, `field`, and `model` consistent in parent state. Controlled `field` takes precedence over `defaultField` and the first entry in `fields`, and internal state never forcibly overrides controlled props.

`model` is **never mutated in place**. Every logical update calls `onModelChange` with a new shallow-copied object that clears other declared `fields` keys to `undefined`, preserves undeclared properties, and writes the updated keyword to the active `field`. Switching fields emits a single `onFieldChange → onValueChange("") → onModelChange → onChange("") → onCommit("")` sequence. Parents may reject controlled proposals; `Enter`, search button clicks, and history selections wait for the committed render cycle and read the actually accepted `field`, `value`, and `model`.

Search history is neither filtered by current input text nor persisted internally. `recentSearches` in `onSearch` trims entries, drops empty strings, deduplicates, and slices to `maxSearchHistoryCount`. Blank keywords are not added, and non-finite or negative `maxSearchHistoryCount` values are treated as `0`. Clearing does not trigger `onSearch`; clicking cancel proposes `""` and fires `onCancel`, `onChange`, and `onCommit` without submitting a search.

`disabled`, `readOnly`, `loading`, and `readPretty` block search submission, cancel, history selection, and field switching; `disabled` and `readOnly` inherit from `InputGroup`, `FormItem`, or `Form` when unset. Unmounting cancels any pending scheduled search submission.

### Platform differences

`Search` defaults to `editMode="direct"` and `shape="default"`, with default geometry driven by platform tokens (`--mp-search-field-border-radius` defaults to `var(--mp-sys-radius-pill)` on mobile) alongside mobile search-bar spacing. The inner `Input` supports all five sizes (`xs`–`xl`), while outer bar density is controlled via `--mp-search-*` CSS variables.

### Forwarded Input props

Top-level native `id`, `name`, `form`, `tabIndex`, ARIA (`ariaLabel` / `aria-label`, `aria-hidden`, `aria-busy`), and other `InputProps` attributes follow active editor ownership. `Search` coordinates `id`, `name`, `form`, `tabIndex`, `aria-hidden`, and `aria-busy` across the inline reference input and the `editMode="popup"` history input so active and background inputs never compete for native form identity or focus.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-search-action-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-search-action-font-size` | `16px` | `font-size` |
| `--mp-search-action-spacing-inline-start` | `16px` | `margin-inline-start` |
| `--mp-search-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-search-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-search-field-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-search-field-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-search-field-size-min-height` | `36px` | `line-height`, `min-height` |
| `--mp-search-field-spacing-padding` | `0 12px` | `padding` |
| `--mp-search-history-item-border-color` | `var(--mp-sys-color-border-default)` | `border-bottom` |
| `--mp-search-history-item-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-search-history-item-size-min-height` | `44px` | `min-height` |
| `--mp-search-history-spacing-padding` | `8px 16px 24px` | `padding` |
| `--mp-search-icon-spacing` | `8px` | `margin-inline-end` |
| `--mp-search-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-search-label-font-size` | `16px` | `font-size` |
| `--mp-search-label-spacing-inline-end` | `10px` | `margin-inline-end` |
| `--mp-search-opacity-disabled` | `0.6` | `opacity` |
| `--mp-search-select-icon-size` | `18px` | `font-size` |
| `--mp-search-select-icon-spacing` | `2px` | `margin-inline-start` |
| `--mp-search-select-size-max-width` | `120px` | `max-width` |
| `--mp-search-select-size-min-width` | `96px` | `min-width` |
| `--mp-search-icon-size` | `20px` | `font-size` |
| `--mp-search-size-min-height` | `48px` | `min-height` |
| `--mp-search-spacing-padding` | `8px 16px` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-search-action-text-color: var(--mp-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
