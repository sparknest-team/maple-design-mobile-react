## API

Import `Popup`, `PopupProps`, `PopupInstance` and types `PopupBeforeClose`, `PopupCloseReason` from `@maple-design/ui-react/popup`. The stylesheet is `@maple-design/ui-react/popup/style`.

### Popup Props

Name the popup dialog surface with `aria-label` or `aria-labelledby`, and add `data-popup-swipe-handle` to a header element to restrict where downward swipe gestures may start. After reopening, a backdrop click requires a pointer press that started during the current opening. When focus wraps from a modal edge into a named native radio group, it lands on the checked radio; with no selection, Tab lands on the first enabled radio and Shift+Tab on the last enabled radio. Setting `open={false}` on an open controlled popup invokes `beforeClose` with `reason: 'model'`; if denied, `onOpenChange(true)` asks the owner to restore visibility.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controlled visibility of the popup. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `placement` | Edge or center placement of the popup surface. | `'top' \| 'bottom' \| 'right' \| 'left' \| 'center'` | `'center'` |
| `popupContainer` | Mount target selector, element, or `false` for inline rendering. | `string \| HTMLElement \| false` | - |
| `zIndex` | Overrides the computed stacking order. | `number` | - |
| `lockScroll` | Locks background scroll while open. | `boolean` | `true` |
| `unmountOnClose` | Removes popup content from the DOM after closing. | `boolean` | `false` |
| `overlay` | Renders a backdrop behind the popup. | `boolean` | `true` |
| `overlayClass` | Custom class name for the backdrop. | `string` | - |
| `overlayStyle` | Custom inline style for the backdrop. | `CSSProperties` | - |
| `overlayClosable` | Requests closure when clicking the backdrop. | `boolean` | `true` |
| `escToClose` | Requests closure when pressing Escape. | `boolean` | `true` |
| `closeOnRouteChange` | Requests closure of the top popup on route navigation events. | `boolean` | `false` |
| `swipeToClose` | Enables downward swipe-to-close on a bottom popup (`placement="bottom"`). | `boolean` | `false` |
| `swipeThreshold` | Minimum downward travel distance in pixels to trigger swipe closure. | `number` | `40` |
| `transition` | Custom CSS transition name for the popup surface. | `string` | - |
| `overlayAnimationName` | Custom animation name for the backdrop. | `string` | - |
| `unstyled` | Strips default surface background and corner styling. | `boolean` | `false` |
| `loading` | Pauses close requests while `true`. | `boolean` | `false` |
| `beforeClose` | Guard receiving `({ reason }, done, context)` where `reason` is `'overlay'`, `'escape'`, `'route'`, `'swipe'`, `'close'`, `'api'` or `'model'` and `context.event` holds the originating event. Return a boolean or Promise, or call `done`. | `PopupBeforeClose` | - |
| `safeAreaInsetTop` | Applies top safe-area inset padding. | `boolean` | `false` |
| `safeAreaInsetRight` | Applies right safe-area inset padding. | `boolean` | `false` |
| `safeAreaInsetBottom` | Applies bottom safe-area inset padding. | `boolean` | `false` |
| `safeAreaInsetLeft` | Applies left safe-area inset padding. | `boolean` | `false` |
| `dir` | Overrides the inherited reading direction. | `'ltr' \| 'rtl'` | - |

### Popup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { close: (reason?: PopupCloseReason, event?: Event) => Promise<boolean>; pending: boolean; isVisible: () => boolean }) => ReactNode)` | Popup body node or render function; `pending` reflects active `loading` or a running `beforeClose` guard, and `isVisible()` checks inside event handlers whether the popup is still open. |

### Popup Events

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

### Popup Methods

`ref` exposes `PopupInstance`. In addition to the methods below, a saved instance exposes readonly boolean `pending` indicating whether `loading` is active or a close guard is running (`false` while inactive or unmounted).

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `(event?: Event) => Promise<boolean>` | Requests closure with reason `'api'`; resolves to `false` when hidden, unmounted, busy or denied by `beforeClose`. |
| `requestClose` | `(reason?: PopupCloseReason, event?: Event) => Promise<boolean>` | Requests closure with an explicit `PopupCloseReason` and resolves with whether closure succeeded. |

## Types

```ts
import {
  Popup,
  type PopupBeforeClose,
  type PopupCloseReason,
  type PopupInstance,
  type PopupPlacement,
  type PopupProps,
} from '@maple-design/ui-react'
```

```ts
export type PopupPlacement = "top" | "bottom" | "right" | "left" | "center"
export type PopupCloseReason = "overlay" | "escape" | "route" | "swipe" | "close" | "api" | "model"
```

## Close guards

Synchronous logging-only `beforeClose` hooks must explicitly `return true`; returning `undefined` synchronously means awaiting `done`. `Promise<void>` hooks that do not call `done` allow closing once their Promise resolves.

`Popup` close reasons are `'overlay'`, `'escape'`, `'route'`, `'swipe'`, `'close'`, `'api'`, and `'model'`. Rejecting an external `open={false}` in controlled mode invokes `onOpenChange(true)` to ask the owner to restore visibility. Direct component unmounting cannot await internal hooks; `await popupRef.current?.requestClose()` (or `close()`) first when teardown must respect `beforeClose`.

Cancellable guard hooks share the `(payload, done, context)` signature: dialog closure payloads carry `{ action }`, field change/commit payloads carry `{ value, previousValue }`, and `Popup` carries `{ reason }`. `context` supplies `signal` and the optional originating `event`. Return a `boolean` or `Promise`, or call `done()` / `done(false)`; synchronous `void` waits for `done`, `Promise<void>` allows the operation, and the first completion wins. Pending state manages loading and disabled states automatically (exposed via the `children` render prop and `ref.current.pending`), cancellation invalidates stale results, and internal button refs are not exposed.

### Async operation feedback

While `beforeClose` is pending (or `loading` is `true`), `Popup` renders loading feedback and sets `aria-busy="true"`. Rejection or thrown errors restore interaction (reporting errors through `onCloseError`), and repeated close triggers during a pending guard do not start duplicate runs. Promises returned from ordinary event callbacks (`onClickOverlay`, `onKeyEscape`, `onOpenChange`) do not participate in loading state.

## CSS Variables

Scrim variables dim only the background. Content background/text form a raised-surface color pair, with dark themes inheriting the same semantics. `unstyled` disables default background/text colors together. `style` sets content variables, `overlayStyle` sets scrim variables, or place system variables on an actual common ancestor. Content rendered through a Portal does not inherit ordinary CSS variables from the JSX call site. Dialog uses independent scrim variables unaffected by Popup variables.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-popup-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-popup-border-color` | `transparent` | `border` |
| `--mp-popup-border-radius` | `0px` | `border-radius` |
| `--mp-popup-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-popup-box-shadow` | `none` | `box-shadow` |
| `--mp-popup-content-background-color` | `var(--mp-sys-color-surface-raised)` | `background-color` |
| `--mp-popup-content-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-popup-overlay-background-color` | `var(--mp-sys-color-scrim)` | `background-color` |
| `--mp-popup-transition-duration` | `250ms` | `transition` |
| `--mp-popup-transition-timing-function` | `ease` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-popup-border-color: transparent;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
