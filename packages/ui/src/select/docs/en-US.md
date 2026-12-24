# Select

[API reference](./api.en-US.md)

[Examples by section](./examples.en-US.md)

`emptyValues` defines the model values that count as unselected. Required validation in Form.Item uses the field's list when provided. [Field empty-value overrides](../example/demos/SelectEmptyValues.en-US.tsx)

Import `Select`, `Option`, `Optgroup` and `selectProps` from `@maple-design/ui-react/select`. Import `@maple-design/ui-react/select/style` for the field and menu styles.

The standalone field opens a mobile picker by default. With `editMode="direct"`, users select from an anchored list. Single selection starts with an empty string. Multiple selection starts with an empty array and enables filtering by default. [Complete example](../example/demos/SelectChildOptions.en-US.tsx)

## Configuring direct selection

Set `openTriggerTarget="icon"` to open the menu by clicking the arrow. Users can also focus the combobox and open the list with the keyboard. Set `clearable={false}` to hide the clear action.

Use `scrollbar={{ type: "track", outerClass: "port-list" }}` to reserve space for the scrollbar and style its wrapper. The default scrollbar overlays the ordinary list. Pass `scrollbar={false}` for native scrolling. A virtualized list manages its own viewport.

`Select.setPropsDefaults({ editMode: "direct", size: "sm" })` configures defaults at the application entry point. Explicit field props take precedence. Pass `{ editMode: undefined, size: undefined }` to restore the original defaults.

Use `Select.Option` with `icon` and `suffix` to display extra content beside the option label. Use `renderLabel` on `Select.OptGroup` to customize the group heading. Keep the option label as plain text for filtering and the selected field value.

With `defaultValue`, switching between direct editing, a popup and read mode preserves the last committed selection. If the selected record is missing from the current options, the field retains its last known label when fallback options are enabled.

In direct mode, use `renderClearIcon` to customize the clear action. Spread `buttonProps` onto the button to keep its accessible name and clear behavior. Disabled selections are retained.

Use `renderArrowIcon({ focus, menuOpen })` for the direct field trigger and `renderSearchIcon()` for the open searchable field. The trigger keeps its accessible name and keyboard behavior.

Use `renderSelected()` to replace the entire selected region, including multiple tags. Typing a single-select search temporarily hides the summary. Clearing the selection restores the empty field. [Selection summary example](../example/demos/SelectPresentationSlots.en-US.tsx)

In direct mode, `loadingIcon` customizes the busy field indicator. With `loadingMode="line"`, the field shows the loading line and keeps its menu trigger. [Loading indicator example](../example/demos/LoadingIndicator.en-US.tsx)

Use `renderTrigger({ buttonProps, value, text, open })` to replace the direct-edit field with a button. Spread `buttonProps` onto the button to anchor the menu and keep keyboard navigation. The button opens the list without a text search field. [Custom trigger example](../example/demos/SelectPresentationSlots.en-US.tsx)

With `openTriggerTarget="icon"`, you can type a search term while the list is closed. Opening the list applies the term and starts any remote search.

Set `filterable={{ retainInputValue: true }}` to restore the search term when reopening either a menu or a popup. By default the query resets once the editor closes. [Search matching example](../example/demos/SelectSearchMatching.en-US.tsx)

## Instance focus and remote option refresh

`focus()` focuses the input in direct mode, the reference when the popup is closed, and the editor when it is open. `blur()` removes focus from the current field. `refresh()` retries the remote options. A `fallbackOption` can keep the selected ID readable during a request failure. [Open the bilingual example](#components/select)

Closing the options cancels a queued search. `refresh()` retries the last query that was sent. While the options stay open, refreshing leaves a queued user search on its existing schedule. [Open the bilingual cancellation example](#components/select)

## Searching with an input method

Both editing modes wait for IME confirmation before updating the query. Enter and Escape remain with the input method during composition. In direct mode, closing the panel, switching to read-only, or replacing the controlled query discards unfinished composition. [Open the bilingual example](#components/select)
