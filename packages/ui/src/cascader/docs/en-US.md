# Cascader

[API reference](./api.en-US.md)

Use `Cascader` to choose a delivery region and then a site. With `pathMode`, `onChange` receives an array containing both values. Multiple selection requires confirmation by default. Render `CascaderPanel` to keep the options visible.

[Complete delivery region example](../example/demos/CascaderDemo.en-US.tsx)

The second field searches as you type. Press Arrow Down to highlight a matching site, then Enter to select its full path. The third field starts with two delivery stops. Use the remove button on a tag to remove just that stop.

## Large option columns

Set `virtualListProps={{ height: 240, estimatedSize: 32, fixedSize: true }}` on `Cascader` to render a window of rows in each hierarchy column. Use fixed sizing when all options have the same height. Up and Down Arrow move focus through enabled options, including options outside the current window.

Set `hint` to show a floating hint in direct mode. A visible Form.Item label supplies the field label.

## Field and panel defaults

The package root and the `/cascader` entry export `cascaderProps` and `cascaderPanelProps`. Call `Cascader.setPropsDefaults({ editMode: "direct", size: "sm" })` to configure fields. Standalone panels use their own configuration, for example `CascaderPanel.setPropsDefaults({ pathMode: true })`. An explicit prop overrides the configured value. Pass `undefined` for that key to reset it.

With no initial selection, single selection defaults to an empty string, single path selection to `undefined`, and multiple selection to a fresh empty array.

Use `renderOption` to customize a column option. It receives the normalized option, including its raw record and full path. Search results show the formatted path by default. Set `searchOptionOnlyLabel` to use the option renderer for search results too. A custom button inside a search result can open details while preserving the current selection. Click the result text or its checkbox to select the option.

Use `onFocus` and `onBlur` to observe the field control. `onKeyDown` runs before keyboard navigation on the field and in the option panel. Call `event.preventDefault()` to cancel opening or choosing an option for that keypress.

The mobile popup shows one level at a time. Select an earlier level at the top to revisit its options. With a parent option focused, press Right Arrow to open its children. Press Left Arrow to return to the parent.

In direct mode, pass content to `prefix`, `suffix`, or `loadingIcon`. To customize the clear button, spread the `buttonProps` supplied by `renderClearIcon` onto your button to retain its accessible name and clear behavior.

In direct mode, `renderLabel(item)` customizes each committed label and `renderSelected()` replaces the whole selection. A single searchable field hides the selected label while you type. The trigger uses `renderArrowIcon({ focus, menuOpen })` and switches to `renderSearchIcon()` while a searchable panel is open.

Opening the editor displays the column containing the selected leaf. Browsing another branch preserves the committed value. If an option gains children, the field uses `fallbackOption` to display its previously selected path. Enable `checkStrictly` to allow parent nodes as selections.

## Asynchronous options

A committed path can arrive before its options. Loading the device tree resolves its labels using the custom field names. For lazy branches, call `done(children)` to add children or `done()` to allow another request. Replacing the options invalidates callbacks from the previous tree.

[Device tree and editing modes](../example/demos/async-devices.en-US.tsx)

[Lazy loading, retries and stale callbacks](../example/demos/load-more.en-US.tsx)

[Open a cascader menu from a custom button](../example/demos/CascaderInlineMenu.en-US.tsx)

## Search with an input method

The search value and remote request are published after composition ends. [View the complete example](../example/demos/SearchComposition.en-US.tsx)
