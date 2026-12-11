# NavMenu filter bar

[API reference](./api.en-US.md)

Import NavMenu from `@maple-design/ui-react/nav-menu` and its styles from `@maple-design/ui-react/nav-menu/style`. Each `NavMenu.Item` represents one filter entry. You can also import `NavMenuItem` directly.

Pass options to each entry. An ordinary option has a unique string or numeric `key`, a display `label`, and optional `children`. Selecting a leaf displays its label on the trigger. Map business fields with `fieldNames`. Control the selection with `value` and `onChange`, and the panel with `open` and `onOpenChange`.

Selecting a named entry notifies the root through `onActiveItemChange`. Switching panels preserves the active selection. The root supports `activeItem`, `defaultActiveItem` and ref methods `setActiveItem`, `close` and `resize`. Entry refs expose `select`, `close` and `setOpen`.

Use Left and Right to move between enabled entries and Down to open the options. Navigate options with the arrow keys, Home and End. Escape closes the panel. Set `hideOnSelect={false}` to keep the panel open after selecting. Use `renderContent` for custom content with access to the current value, selected option and the select and close methods.

## Initial panels and server rendering

If several entries specify `defaultOpen`, the first enabled entry with panel content opens on the initial render. A default-open entry added later can take over. Set `popupContainer={false}` to include the expanded panel in server-rendered HTML. Hydration preserves the inline panel's input element, draft and focus. With an external portal, the client links the trigger through `aria-controls` when it mounts the panel.

With `unmountOnClose`, panel content unmounts after the closing transition finishes. Reopening during that transition preserves the current input draft. Controlled entries request closure through `onOpenChange(false)` and close when the owner updates `open`.

Use `renderIcon` for the entry icon. Option renderers `renderOptionLabel`, `renderOptionIcon` and `renderOptionExtra` receive the original `option`, nesting `level`, selection state `active` and expansion state `expanded`. An expanded parent and a selected leaf can have distinct presentations.

Each named entry must have a unique `name` within its NavMenu. The number `0`, the string `"0"` and the empty string are distinct names. Multiple unnamed entries can coexist. Two entries can exchange names in the same state update.

## Complete examples

- [Order filters](../example/demos/NavMenuDemo.en-US.tsx)
