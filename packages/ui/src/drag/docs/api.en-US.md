## API

Import the named `Drag` component and its types from `@maple-design/ui-react/drag`. Load `@maple-design/ui-react/drag/style` for on-demand styles.

Changing `popupContainer` ends any active gesture while keeping mounted child state intact. When moved into another document, `Drag` automatically tracks resize events on the new window and clamps any dragged offset to the new bounds. Saved instance methods pause while hidden by React `Activity` and resume once visible again. Use native `style` for the caller-defined initial location and `dir` for reading direction.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `axis` | `"x" \| "y" \| "xy"` | `"xy"` | Physical touch-drag axis (retains physical orientation in RTL). |
| `attraction` | `"x" \| "y" \| "xy"` | - | Snaps an already dragged control to the nearest boundary along `x`, `y`, or both axes on release (including after a tap); before the first drag and after `reset()`, the control stays at its caller-defined location. Omit to disable snapping. |
| `boundary` | `DragBoundary` | `{ top: 0, bottom: 0, left: 0, right: 0 }` | Physical `top`, `bottom`, `left`, and `right` boundary insets supporting numeric pixels and `px`, `rem`, `vw`, `vh`, `vmin`, or `vmax` lengths. |
| `disabled` | `boolean` | `false` | Disables touch dragging while preserving ordinary clicks. |
| `zIndex` | `number \| string` | `90` | Stack level (`z-index`) of the draggable wrapper. |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | Portal target selector or element; pass `false` to position relative to the nearest positioned ancestor. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the draggable container. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired on ordinary clicks; a drag gesture that began on the control suppresses its own trailing synthesized click. |

### Instance Methods

Access `DragInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `reset` | `() => void` | Clears the drag translation and restores the caller-defined position while keeping children mounted. |
| `resize` | `() => void` | Remeasures the host container and clamps any dragged position to the current bounds. |

### Types

| Type | Description |
| --- | --- |
| `DragProps` | Public props interface for `Drag`. |
| `DragInstance` | Instance handle interface exposed via `ref`. |
| `DragAxis` | Drag axis union (`"x" \| "y" \| "xy"`). |
| `DragAttraction` | Boundary snapping axis union (`"x" \| "y" \| "xy"`). |
| `DragBoundary` | Physical boundary insets configuration object. |
