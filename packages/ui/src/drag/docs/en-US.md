# Drag

Move the content with a finger. The default allows both axes. Set `axis="x"` or `axis="y"` to constrain movement. Set `attraction` to `"x"`, `"y"`, or `"xy"` to snap to the nearest edge on release.

[Complete example](../example/demos/DragDemo.en-US.tsx)

Set `popupContainer={false}` for local positioning and give the containing element `position: relative` to define the drag area. Alternatively, pass a selector or an element as the portal destination. The default destination is the owner document's body. Each boundary inset accepts a pixel number or a length in px, rem, vw, vh, vmin, or vmax.

Drag content follows the reading direction at its source and updates when that direction changes, including when mounted in an external container. Set the native `dir` attribute on `Drag` to specify a direction. [External container direction example](../example/demos/PortalDirection.en-US.tsx)

Call `resize()` through the ref to measure and constrain the position after a layout change. Call `reset()` to cancel the gesture and restore the original positioning styles. The `disabled` prop disables dragging. Ordinary clicks can still invoke `onClick`.
