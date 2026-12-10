## Overlay API

Import `Overlay`, `OverlayProps` and `OverlayInstance` from `@maple-design/ui-react/overlay`, and load `@maple-design/ui-react/overlay/style` for styles. `Overlay` renders a backdrop and its content; for modal behavior such as initial focus, focus trapping and accessible dialog naming, use `Dialog` or provide those behaviors in the content.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `undefined` | Controls overlay visibility. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Accepts a selector or element and defaults to the owning document's `body`. Pass `false` to render inline and include an initially open overlay in server-rendered HTML. |
| `lockScroll` | `boolean` | `true` | Locks scrolling on the mounting container (or the owning document's `body` when inline) through the exit transition. |
| `unmountOnClose` | `boolean` | `true` | Unmounts content after closing; set `false` to retain content DOM after dismissal. |
| `overlayClosable` | `boolean` | `true` | Requests closure when a pointer click begins and ends on the active backdrop. |
| `escToClose` | `boolean` | `true` | Requests closure when an unconsumed Escape key reaches the top layer. |
| `zIndex` | `number` | - | Overrides the computed stacking level. |
| `dir` | `'ltr' \| 'rtl'` | - | Overrides the inherited reading direction. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered above the backdrop. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Receives `false` when backdrop clicks or Escape request dismissal. |
| `onClick` | `(event: MouseEvent) => void` | Receives the native `MouseEvent` when a pointer click begins on the active backdrop. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Invoked when an unconsumed Escape key reaches the top layer. |
| `onOpen` | `() => void` | Fired when the enter transition begins. |
| `onOpened` | `() => void` | Fired when the enter transition finishes. |
| `onClose` | `() => void` | Fired when the exit transition begins. |
| `onClosed` | `() => void` | Fired when the exit transition finishes. |

### Instance Methods

`ref` exposes `OverlayInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `isTopLayer` | `(event?: Event) => boolean` | Checks whether this overlay is the top layer and whether an optional event belongs to it. |
