# Floating panel

Pass the available heights in pixels through `anchors`. On release the panel settles at the nearest height. The default stops are 100px and 60% of the owner window's height.

[Complete controlled example](../example/demos/FloatingPanelDemo.en-US.tsx)

Drag the handle up to 300px and back down to 100px. The [consecutive gestures example](../example/demos/FloatingPanelConsecutiveGestures.en-US.tsx) shows both settled heights.

Set `defaultValue` for the initial uncontrolled height. With `value`, the parent controls the height and can accept a proposal in `onValueChange`. Releasing at a different stop calls `onValueChange`, `onChange`, and `onHeightChange` in that order with the proposed height. Canceling the gesture discards the draft.

Drag the header or the content. When fully expanded, the content can scroll. Pull down from the top of the content to collapse the panel. Set `contentDraggable={false}` to restrict dragging to the header. Use `header` to replace the handle and `safeArea` to reserve the side and bottom safe-area insets.

The default portal destination is the owner document's body. Pass `popupContainer={false}` to render inline, or provide a selector or element to choose another destination.

The panel inherits reading direction from where it is declared and follows changes to the surrounding `dir` after it is portaled. Set `dir` on the panel to override the inherited direction.
