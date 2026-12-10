# AutoComplete

Use `onValueChange(value)` to update a controlled value. During direct editing it runs before `onChange`. In the popup editor the parent receives the value when the edit is accepted.

Enter free text or choose a suggestion. Import the component and its types from `@maple-design/ui-react/auto-complete` and its styles from `@maple-design/ui-react/auto-complete/style`.

## Values and suggestions

| Prop | Behavior |
| --- | --- |
| `value`, `defaultValue` | A controlled value is a string or null. Uncontrolled text starts as an empty string by default. |
| `options` | Supply strings, numbers, records, nested `{ isGroup: true, label, options }` groups, or a loader returning an array of suggestions. |
| `fieldNames` | Map the value, label, disabled and render fields. Give each suggestion a unique value. Selecting a number produces a string. |
| `filterOption`, `searchFields`, `caseSensitive` | Local options match labels case-insensitively by default. Choose fields such as `["label", "value"]`, disable filtering, or supply a predicate receiving the query and raw record. Remote results are displayed as supplied by default. |
| `shouldOpen` | Decide whether the current text allows suggestions. The default requires nonempty text. Pass `() => true` to show available suggestions on focus in an empty field. |
| `searchDelay` | Remote input queries wait 250 milliseconds by default. The loader receives the query and a context with an AbortSignal. A new query supersedes older requests. |
| `virtualListProps` | Configure virtual rendering, for example `{ height: 200, estimatedSize: 32, buffer: 4 }`. |
| `popupContainer`, `triggerProps` | Configure the suggestion popup container and placement. The component manages popup visibility. |

## Input and editing

| Prop | Behavior |
| --- | --- |
| `editMode`, `openTriggerTarget` | The default popup mode opens a mobile editor. Use direct mode to type in the field. Choose the field or its edit icon as the trigger. |
| `open`, `defaultOpen`, `onOpenChange` | Control or observe the editor dialog. |
| `needConfirm`, `beforeCommit` | By default, selecting a suggestion submits it immediately and typing custom text reveals a confirmation button. Set needConfirm to confirm candidate selections too. A rejected commit guard leaves the draft available for retry. |
| `readPretty`, `emptyValues`, `emptyText` | Show a reading view with configurable empty values and fallback text. |
| `clearable`, `emptyValue` | Show the clear action and specify the cleared value or its factory. |
| `disabled`, `readOnly`, `error`, `loading`, `loadingMode` | Configure interactivity, error state and loading appearance. Read-only text can receive focus and be copied. |
| `variant`, `size`, `line`, `hint`, `placeholder` | Configure the appearance, dimensions, border and prompt. |
| `textColor`, `focusColor`, `blurColor` | Set the text color and prompt colors for focused and unfocused states. |
| `maxLength`, `wordLength`, `wordSlice`, `showWordLimit` | Typing and selection use the same length rules. Supply a custom counter and truncation function, or use `{ length, errorOnly: true }` to flag excess length. |
| `enterKeyHint`, `ariaLabel`, `name` | Set the mobile keyboard action hint, accessible name and native input attributes. Native aria-label, aria-labelledby and aria-describedby are supported. |

## Callbacks and rendering

- `onInput(text, event)` reports processed input. `onChange(value, event)` proposes the next model value. `onSearch(query, event)` reports typed queries. Clearing invokes `onClear`.
- With `modelModifiers={{ trim: true }}`, onInput preserves typed spaces and the model update and search use trimmed text.
- `onSelect(value, option, event)` receives the length-limited text, candidate information and native event. The candidate includes a string value, label, disabled state and the raw record. `onCommit(value, event)` reports a commit.
- `onLoadError` receives loader failures. `onDropdownScroll` and `onDropdownReachBottom` receive scroll events. `onFocus`, `onBlur` and `onKeyDown` receive React input events.
- Customize candidate content, empty state and footer with `renderOption(option)`, `renderEmpty()` and `footer`. Use `prefix`, `suffix` and `renderClearIcon(scope)` for input decoration. Use `renderRead({ value, text })` for the reading view.

## Keyboard and instance methods

Arrow keys navigate enabled suggestions. Enter selects, Tab moves focus, and Escape closes suggestions or cancels the editor draft. An AutoCompleteInstance ref exposes `focus()`, `blur()` and `refresh()`. Refresh reloads the most recent query and returns a promise.

## Complete examples

- [Destination suggestions](../example/demos/AutoCompleteDemo.en-US.tsx)

## Required fields and empty values

Set `emptyValues` to list the model values that count as empty. Form.Item applies the field configuration when checking required values and preserves the original model.

[View the complete example](../example/demos/AssignmentFieldEmptyPolicy.en-US.tsx)

Type `al` and click Retry search before the debounce expires. `refresh()` immediately requests the query you just typed and cancels its scheduled request. [Retry example](../example/demos/RefreshPendingSearch.en-US.tsx)

[API reference](api.en-US.md)
