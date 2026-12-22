## API

Import the named `Drag` component and its types from `@maple-design/ui-react/drag`. Load `@maple-design/ui-react/drag/style` for on-demand styles.

Changing `popupContainer` ends any active gesture while keeping mounted child state intact. When moved into another document, `Drag` automatically tracks resize events on the new window and clamps any dragged offset to the new bounds. Saved instance methods pause while hidden by React `Activity` and resume once visible again. Use native `style` for the caller-defined initial location and `dir` for reading direction.

### Drag Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `axis` | Physical touch-drag axis (retains physical orientation in RTL). | `"x" \| "y" \| "xy"` | `"xy"` |
| `attraction` | Snaps an already dragged control to the nearest boundary along `x`, `y`, or both axes on release (including after a tap); before the first drag and after `reset()`, the control stays at its caller-defined location. Omit to disable snapping. | `"x" \| "y" \| "xy"` | - |
| `boundary` | Physical `top`, `bottom`, `left`, and `right` boundary insets supporting numeric pixels and `px`, `rem`, `vw`, `vh`, `vmin`, or `vmax` lengths. | `DragBoundary` | `{ top: 0, bottom: 0, left: 0, right: 0 }` |
| `disabled` | Disables touch dragging while preserving ordinary clicks. | `boolean` | `false` |
| `zIndex` | Stack level (`z-index`) of the draggable wrapper. | `number \| string` | `90` |
| `popupContainer` | Portal target selector or element; pass `false` to position relative to the nearest positioned ancestor. | `string \| HTMLElement \| false` | `"body"` |

### Drag Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the draggable container. |

### Drag Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired on ordinary clicks; a drag gesture that began on the control suppresses its own trailing synthesized click. |

### Drag Methods

Access `DragInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `reset` | `() => void` | Clears the drag translation and restores the caller-defined position while keeping children mounted. |
| `resize` | `() => void` | Remeasures the host container and clamps any dragged position to the current bounds. |

## Types

```ts
import {
  Drag,
  type DragAttraction,
  type DragAxis,
  type DragBoundary,
  type DragInstance,
  type DragProps,
} from '@maple-design/ui-react'
```

| Type | Description |
| --- | --- |
| `DragProps` | Public props interface for `Drag`. |
| `DragInstance` | Instance handle interface exposed via `ref`. |
| `DragAxis` | Drag axis union (`"x" \| "y" \| "xy"`). |
| `DragAttraction` | Boundary snapping axis union (`"x" \| "y" \| "xy"`). |
| `DragBoundary` | Physical boundary insets configuration object. |

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
