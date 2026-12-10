# Floating action button

The button starts in the bottom-right corner and opens its actions above it. Use `position` to choose a corner and `placement` to choose the direction of the actions. Enable touch dragging with `drag`, optionally supplying an axis, attraction direction, and boundary.

[Complete controlled example](../example/demos/FabControlled.en-US.tsx)

Control the menu with `open` and `onOpenChange`, or set its initial state with `defaultOpen`. Without actions the button only invokes `onClick`. An action can close a controlled menu in its own event handler.

The default trigger supports Enter and Space. Tab moves to the action buttons. Escape closes the menu and returns focus to the previously focused trigger. Name the trigger with `aria-label` or `aria-labelledby`. A custom `renderTrigger` should spread the supplied `triggerProps` onto its interactive element.
