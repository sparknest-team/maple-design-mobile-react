## API

Import `FloatingPanel`, `FloatingPanelProps`, and `FloatingPanelInstance` from `@maple-design/ui-react/floating-panel`. Load `@maple-design/ui-react/floating-panel/style` for styles.

### Props

In uncontrolled mode, each subsequent drag gesture starts from the snap height settled by the previous gesture.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | - | Controlled panel height in pixels. |
| `defaultValue` | `number` | `100` | Initial panel height in pixels in uncontrolled mode. |
| `anchors` | `readonly number[]` | - | Snap anchor heights in pixels. |
| `duration` | `number \| string` | `300` | Snap rebound animation duration in milliseconds. |
| `contentDraggable` | `boolean` | `true` | Allows drag gestures to start inside the scrollable content body as well as the header bar. |
| `elevation` | `boolean \| number` | `true` | Shadow elevation level. |
| `safeArea` | `boolean` | `false` | Applies bottom safe-area padding. |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | Portal mount target, or `false` to render in place. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `header` | `ReactNode` | Custom header content rendered in the drag handle bar. |
| `children` | `ReactNode` | Panel body content. |

### Event Callbacks

When the settled snap height changes, callbacks fire in the order `onValueChange` -> `onChange` -> `onHeightChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(height: number) => void` | Fired when the settled snap height changes. |
| `onChange` | `(height: number) => void` | Fired when the settled snap height changes. |
| `onHeightChange` | `(height: number) => void` | Fired when the settled snap height changes. |

### Ref

`ref` (`FloatingPanelInstance`) forwards to the panel root native `HTMLDivElement`.
