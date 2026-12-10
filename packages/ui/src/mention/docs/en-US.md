# Mention

Use `@maple-design/ui-react/mention` for the field and `@maple-design/ui-react/mention/style` for its styles. Type a prefix, navigate enabled suggestions with the arrow keys, and press Enter to insert one. Multiline suggestions open at the prefix in the text.

| Props | Behavior |
| --- | --- |
| value, defaultValue, type | Supply a controlled string or null, or an initial value. The default is an empty single-line input. Use textarea for multiple lines. |
| prefix, split | A trigger string or array of triggers. The defaults are @ and a space separator. |
| options, minSearchLength, searchDelay | Supply options, nested groups or a loader accepting a query and an AbortSignal context. Both the minimum query length and remote debounce default to zero. |
| atomic, fallbackOption | Store each selected identity as a typed token. The field displays its label. A synchronous fallback resolves missing labels. |
| autoCommitSingle | Commit the sole enabled match while the input retains focus and the cursor remains at the end of its query. |
| clearable, emptyValue, loading, disabled, readOnly | Configure clearing, the cleared value, loading and interaction. |
| editMode, openTriggerTarget | Direct editing is the default. Choose popup editing to work with a draft. The field or its edit icon can open the editor. |
| open, defaultOpen, onOpenChange, popupContainer | Control the editor dialog and configure its mount location. |
| beforeCommit | Validate a draft before publishing. A rejected draft stays available. Cancel restores the committed model. |
| readPretty, emptyValues, emptyText | Display resolved labels in the reading view. Configure empty values and their replacement text. |

Use `onValueChange(value)` to accept a new model value. When supplied together, `onValueChange` runs before `onChange`. `onSearch(query, prefix)` reports a mention query. `onSelect(value)` reports the selected identity. `onLoadError(error)` receives a failed request. The input exposes `onClear`, `onFocus` and `onBlur`.

Use `renderOption(info)` for a suggestion, `renderRead({value,text})` for reading content and `renderClearIcon(scope)` for the clear action. Single-line inputs support `leading` and `suffix` decorations. Set an accessible name with aria-label or aria-labelledby and connect help text with aria-describedby.

The MentionInstance ref exposes `focus()`, `blur()` and asynchronous `refresh()`. Atomic editing preserves identities during copy, cut, paste, undo and redo, including when two people have the same label.

## Complete examples

- [Mention a teammate in an update](../example/demos/MentionDemo.en-US.tsx)

Changing the field to read-only aborts the current request. When editing resumes, the active query can load fresh results. [Read-only search example](../example/demos/ReadOnlySearch.en-US.tsx)

During editing, native `name`, `form`, `required`, `aria-invalid` and `aria-errormessage` apply to the underlying field. Mention manages the expansion state and IDs that link the suggestion list to the field. Call `preventDefault()` in `onKeyDown` to cancel suggestion handling for that keystroke. [Native form submission example](../example/demos/MentionForm.en-US.tsx)

Type `@al`, move focus to Retry search, then click. `refresh()` retries the last query while the suggestions stay closed. [Retry example](../example/demos/RefreshClosedSearch.en-US.tsx)

[API reference](api.en-US.md)
