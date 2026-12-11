# SwipeCell

Use `left` and `right` for the two action areas. Width defaults to content measurement. Use `leftWidth` and `rightWidth` to specify pixels. Left and right are physical sides. Connect `open(side)` and `close()` to external keyboard-accessible buttons.

The `beforeClose({ name, position, event })` guard accepts a boolean or a promise. Returning false keeps the actions open. A failure emits `onGuardError` and allows a retry. The cell displays busy feedback while waiting. Use `loading` to suspend closing and switching, and disable custom action buttons as needed.

Hidden actions cannot receive focus. If focus is in the action area when it closes, the cell tries to restore focus to the opener. To support Escape, handle the key in a surrounding element and call `close()`.
