## Popup API

Import `Popup`, `PopupProps`, `PopupInstance` and types `PopupBeforeClose`, `PopupCloseReason` from `@maple-design/ui-react/popup`. The stylesheet is `@maple-design/ui-react/popup/style`.

### Props

Name the popup dialog surface with `aria-label` or `aria-labelledby`, and add `data-popup-swipe-handle` to a header element to restrict where downward swipe gestures may start. After reopening, a backdrop click requires a pointer press that started during the current opening. When focus wraps from a modal edge into a named native radio group, it lands on the checked radio; with no selection, Tab lands on the first enabled radio and Shift+Tab on the last enabled radio. Setting `open={false}` on an open controlled popup invokes `beforeClose` with `reason: 'model'`; if denied, `onOpenChange(true)` asks the owner to restore visibility.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `undefined` | Controlled visibility of the popup. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `placement` | `'top' \| 'bottom' \| 'right' \| 'left' \| 'center'` | `'center'` | Edge or center placement of the popup surface. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target selector, element, or `false` for inline rendering. |
| `zIndex` | `number` | - | Overrides the computed stacking order. |
| `lockScroll` | `boolean` | `true` | Locks background scroll while open. |
| `unmountOnClose` | `boolean` | `false` | Removes popup content from the DOM after closing. |
| `overlay` | `boolean` | `true` | Renders a backdrop behind the popup. |
| `overlayClass` | `string` | - | Custom class name for the backdrop. |
| `overlayStyle` | `CSSProperties` | - | Custom inline style for the backdrop. |
| `overlayClosable` | `boolean` | `true` | Requests closure when clicking the backdrop. |
| `escToClose` | `boolean` | `true` | Requests closure when pressing Escape. |
| `closeOnRouteChange` | `boolean` | `false` | Requests closure of the top popup on route navigation events. |
| `swipeToClose` | `boolean` | `false` | Enables downward swipe-to-close on a bottom popup (`placement="bottom"`). |
| `swipeThreshold` | `number` | `40` | Minimum downward travel distance in pixels to trigger swipe closure. |
| `transition` | `string` | - | Custom CSS transition name for the popup surface. |
| `overlayAnimationName` | `string` | - | Custom animation name for the backdrop. |
| `unstyled` | `boolean` | `false` | Strips default surface background and corner styling. |
| `loading` | `boolean` | `false` | Pauses close requests while `true`. |
| `beforeClose` | `PopupBeforeClose` | - | Guard receiving `({ reason }, done, context)` where `reason` is `'overlay'`, `'escape'`, `'route'`, `'swipe'`, `'close'`, `'api'` or `'model'` and `context.event` holds the originating event. Return a boolean or Promise, or call `done`. |
| `safeAreaInsetTop` | `boolean` | `false` | Applies top safe-area inset padding. |
| `safeAreaInsetRight` | `boolean` | `false` | Applies right safe-area inset padding. |
| `safeAreaInsetBottom` | `boolean` | `false` | Applies bottom safe-area inset padding. |
| `safeAreaInsetLeft` | `boolean` | `false` | Applies left safe-area inset padding. |
| `dir` | `'ltr' \| 'rtl'` | - | Overrides the inherited reading direction. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { close: (reason?: PopupCloseReason, event?: Event) => Promise<boolean>; pending: boolean; isVisible: () => boolean }) => ReactNode)` | Popup body node or render function; `pending` reflects active `loading` or a running `beforeClose` guard, and `isVisible()` checks inside event handlers whether the popup is still open. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the popup requests a visibility change. |
| `onOpen` | `() => void` | Fired when the enter transition starts. |
| `onOpened` | `() => void` | Fired when the enter transition completes. |
| `onClose` | `() => void` | Fired when the exit transition starts. |
| `onClosed` | `() => void` | Fired when the exit transition completes. |
| `onClickOverlay` | `(event: MouseEvent) => void` | Receives the native `MouseEvent` when clicking the backdrop. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Invoked when an unconsumed Escape key reaches the top popup. |
| `onSwipeClose` | `(event: PointerEvent) => void` | Invoked after a downward swipe close passes guards and is accepted. |
| `onCloseError` | `(error: unknown, reason: PopupCloseReason) => void` | Receives errors thrown or rejected by `beforeClose` along with the close reason. |

### Instance Methods

`ref` exposes `PopupInstance`. In addition to the methods below, a saved instance exposes readonly boolean `pending` indicating whether `loading` is active or a close guard is running (`false` while inactive or unmounted).

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `(event?: Event) => Promise<boolean>` | Requests closure with reason `'api'`; resolves to `false` when hidden, unmounted, busy or denied by `beforeClose`. |
| `requestClose` | `(reason?: PopupCloseReason, event?: Event) => Promise<boolean>` | Requests closure with an explicit `PopupCloseReason` and resolves with whether closure succeeded. |
