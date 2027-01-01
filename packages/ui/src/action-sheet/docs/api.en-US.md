## API

Import the named `ActionSheet` component and callable `showActionSheet` service from `@maple-design/ui-react/action-sheet`. Load `@maple-design/ui-react/action-sheet/style` for on-demand styles.

### ActionSheet Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controlled visibility of the action sheet. | `boolean` | - |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `actions` | Readonly list of action items. Action clicks during the exit animation are ignored. | `readonly ActionSheetItem[]` | `[]` |
| `closeOnClickAction` | Requests closure after `onSelect` if the same opening remains active. If the callback closes and reopens the sheet, the new opening stays active. | `boolean` | `true` |
| `beforeClose` | Synchronous or asynchronous close guard returning a boolean or Promise, or invoking `done`. | `PopupProps['beforeClose']` | - |
| `swipeToClose` | Allows closing the sheet with a downward swipe from the title area. | `boolean` | `false` |
| `swipeThreshold` | Downward swipe travel threshold in pixels required to close. | `number` | `40` |
| `overlay` | Whether to render the backdrop overlay. | `boolean` | `true` |
| `overlayClass` | Custom class name applied to the backdrop. | `string` | - |
| `overlayStyle` | Inline styles applied to the backdrop. | `CSSProperties` | - |
| `overlayClosable` | Whether clicking the backdrop requests closure. | `boolean` | `true` |
| `escToClose` | Whether pressing `Escape` requests closure. | `boolean` | `true` |
| `lockScroll` | Whether to lock background scrolling while open. | `boolean` | `true` |
| `popupContainer` | Portal mount target selector or element, or `false` to render in place. | `string \| HTMLElement \| false` | `"body"` |
| `safeArea` | Applies safe-area insets to the bottom and horizontal sides. | `boolean` | `false` |

### ActionSheet Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content of the sheet. |
| `children` | `ReactNode` | Custom body content that replaces the generated action list. |

### ActionSheet Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the sheet requests a visibility change. |
| `onSelect` | `(action: ActionSheetItem) => void` | Fired with the original enabled `ActionSheetItem` when an action is activated. |
| `onCloseError` | `(error: unknown, reason: PopupCloseReason) => void` | Fired when `beforeClose` throws or rejects. |
| `onOpen` | `() => void` | Fired when the opening transition starts. |
| `onOpened` | `() => void` | Fired when the opening transition finishes. |
| `onClose` | `() => void` | Fired when the closing transition starts. |
| `onClosed` | `() => void` | Fired when the closing transition finishes. |
| `onClickOverlay` | `(event: MouseEvent) => void` | Fired when the backdrop is clicked. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Fired when the `Escape` key is pressed. |

### ActionSheet Methods

`ref` (`ActionSheetInstance`) forwards to the root native `HTMLDivElement`.

### ActionSheet Service

`showActionSheet` and the static helpers on `ActionSheet` share the same service singleton. Opening a new service sheet disposes any previous service instance.

| Method | Signature | Description |
| --- | --- | --- |
| `showActionSheet` | `(options?: ActionSheetOptions) => Promise<ActionSheetActions \| void>` | Opens a service-managed sheet in `document.body`. Resolves with the chosen `ActionSheetItem` or `"close"`, or without a value in non-DOM environments. |
| `ActionSheet.open` | `(options?: ActionSheetOptions) => Promise<ActionSheetActions \| void>` | Alias of `showActionSheet(options)`. |
| `showActionSheet.close` | `() => void` | Requests closure of the currently active service sheet. |
| `ActionSheet.close` | `() => void` | Alias of `showActionSheet.close()`. |
| `showActionSheet.setDefaultOptions` | `(options: ActionSheetOptions) => void` | Sets default options applied to subsequent imperative calls. |
| `ActionSheet.setDefaultOptions` | `(options: ActionSheetOptions) => void` | Alias of `showActionSheet.setDefaultOptions(options)`. |
| `showActionSheet.resetDefaultOptions` | `() => void` | Clears default options set for imperative calls. |
| `ActionSheet.resetDefaultOptions` | `() => void` | Alias of `showActionSheet.resetDefaultOptions()`. |
| `ActionSheet.Component` | `typeof ActionSheetComponent` | Declarative component entry exposed by the service (same as `showActionSheet.Component`). |

## Types

```ts
import {
  showActionSheet,
  ActionSheet,
  type ActionSheetActions,
  type ActionSheetInstance,
  type ActionSheetItem,
  type ActionSheetOptions,
  type ActionSheetProps,
} from '@maple-design/ui-react'
```

### ActionSheetItem

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Action label text (required). | `string` | - |
| `color` | Text color of the action item. | `string` | - |
| `icon` | Icon name rendered before the label. | `string` | - |
| `iconSize` | Size of the action icon. | `string \| number` | - |
| `namespace` | Icon namespace. | `string` | - |
| `className` | Custom class name for the action button. | `string` | - |
| `disabled` | Disables the action item. | `boolean` | `false` |

| Type | Description |
| --- | --- |
| `ActionSheetProps` | Props interface for `ActionSheet`. |
| `ActionSheetOptions` | Options accepted by imperative service calls. |
| `ActionSheetActions` | Resolution union for service calls (`ActionSheetItem \| "close"`). |
| `ActionSheetInstance` | Root native `HTMLDivElement` ref type. |

## Close guards

The guard signature is `beforeClose({ reason }, done, { signal, event })`.

Return `true` / `false` or `Promise<boolean>`; a normally resolved `async` `void` result allows closing. In callback style, call `done()` to allow or `done(false)` to reject; a synchronous `void` return waits for `done` (which may be invoked asynchronously). When both a return value and `done` are used, the first completion wins. Pending close requests are deduplicated; thrown errors or rejected Promises keep the sheet open, restore the header cancel button's temporary disabled state, and report via `onCloseError`. The third `context` argument supplies `signal` and the optional originating `event`. Completing closure, unmounting, or replacing `beforeClose` invalidates stale results.

Synchronous logging-only hooks must explicitly `return true`; returning `undefined` synchronously means awaiting `done`. `Promise<void>` hooks that do not call `done` allow closing once their Promise resolves.

`Popup` close reasons are `'overlay'`, `'escape'`, `'route'`, `'swipe'`, `'close'`, `'api'`, and `'model'`. Rejecting an external `open={false}` in controlled mode invokes `onOpenChange(true)` so the owner can restore visibility. `ActionSheet` forwards its `ref` to the root `HTMLDivElement` and does not expose `requestClose()`; use an existing guarded close entry (controlled `open`, the header cancel button, or service `close()`), as unmounting the component directly does not wait for internal hooks.

Notification callbacks passed to imperative service calls (`showActionSheet` / `ActionSheet.open`) do not control task completion. Service selection and close Promises settle independently of callback errors, and `onClosed` completion always unmounts and removes the owned host element. Thrown callback exceptions propagate normally, and Promises returned from notification callbacks do not control loading state or block closing.

`ActionSheet.close()` (and `showActionSheet.close()`) requests closure through `beforeClose`; a veto retains the active service owner so closure can be requested again. A new `showActionSheet()` or `ActionSheet.open()` call replaces the previous singleton immediately: it disposes the previous host and resolves its Promise with `'close'` without awaiting the old `beforeClose` guard or synthesizing lifecycle callbacks.

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-action-sheet-action-item-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-action-sheet-action-item-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-action-sheet-action-item-height` | `48px` | `height`, `max-height` |
| `--mp-action-sheet-action-item-padding` | `0 18px` | `padding` |
| `--mp-action-sheet-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-action-sheet-background-color` | `var(--mp-sys-color-surface-overlay)` | `background` |
| `--mp-action-sheet-border-color` | `var(--mp-sys-popup-border-color)` | `border-top` |
| `--mp-action-sheet-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-action-sheet-border-top` | `none` | Component styling |
| `--mp-action-sheet-border-width` | `var(--mp-sys-popup-border-width)` | `border-top` |
| `--mp-action-sheet-box-shadow` | `var(--mp-sys-shadow-lg)` | `box-shadow` |
| `--mp-action-sheet-icon-margin` | `0 20px 0 0` | `margin` |
| `--mp-action-sheet-icon-size` | `24px` | `font-size`, `height`, `width` |
| `--mp-action-sheet-title-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-action-sheet-title-font-size` | `14px` | `font-size` |
| `--mp-action-sheet-title-padding` | `10px 16px` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-action-sheet-action-item-color: var(--mp-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
