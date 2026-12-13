## Dialog API

Import `Dialog`, `DialogProps`, and `DialogInstance` from `@maple-design/ui-react/dialog`. The stylesheet is `@maple-design/ui-react/dialog/style`.

When focus wraps from a modal boundary into a named native `radio` group, it lands on the checked radio; when none is checked, `Tab` lands on the first available radio and `Shift+Tab` on the last available radio. Once an uncontrolled dialog accepts closure, subsequent events pass through to the page even while the exit animation runs, whereas a controlled dialog continues handling events while `open` remains `true`. Name the dialog via native `aria-label` or `aria-labelledby` whenever a visible title cannot supply its accessible name.

### Dialog Visibility and Mounting Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | - | Controlled visibility state (update from `onOpenChange`). |
| `defaultOpen` | `boolean` | `false` | Initial visibility state in uncontrolled mode. |
| `popupContainer` | `HTMLElement \| string \| false` | `"body"` | Portal mount target (CSS selector, element, or `false` for inline rendering). |
| `zIndex` | `number` | - | Stack order (`z-index`). |
| `lockScroll` | `boolean` | `true` | Locks background page scrolling while open. |
| `unmountOnClose` | `boolean` | `false` | Unmounts dialog DOM after the closing transition completes. |
| `overlay` | `boolean` | `true` | Renders the backdrop overlay. |
| `overlayClass` | `string` | - | Custom class name applied to the backdrop. |
| `overlayStyle` | `CSSProperties` | - | Inline styles applied to the backdrop. |
| `overlayClosable` | `boolean` | `true` | Requests closure on backdrop clicks; after reopening, requires a press initiated during the current opening. |
| `escToClose` | `boolean` | `true` | Requests closure when `Escape` is pressed. |
| `closeOnRouteChange` | `boolean` | `false` | Requests closure automatically on route navigation. |
| `overlayAnimationName` | `string` | `"mp-fade"` | Transition class prefix for the backdrop. |
| `dialogAnimationName` | `string` | `"mp-pop-center"` | Transition class prefix for the dialog panel (`onOpened` and `onClosed` wait for the longest effective panel transition). |
| `beforeClose` | `DialogBeforeClose` | - | Guard intercepting `confirm`, `cancel`, or `close`; return a boolean or Promise, or call `done`, using `context.signal` for cancellation. |

### Dialog Content and Button Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"info" \| "success" \| "warning" \| "danger"` | - | Semantic status and title icon preset. |
| `simple` | `boolean` | `false` | Enables compact presentation. |
| `width` | `number \| string` | - | Dialog panel width. |
| `top` | `number \| string` | - | Vertical top offset when `alignCenter` is `false`. |
| `alignCenter` | `boolean` | `true` | Centers the dialog vertically and horizontally in the viewport. |
| `fullscreen` | `boolean` | `false` | Expands the dialog to fullscreen. |
| `draggable` | `boolean` | `false` | Allows dragging the dialog by its header. |
| `hideTitle` | `boolean` | `false` | Hides the header title bar. |
| `titleAlign` | `"start" \| "center"` | `"center"` | Alignment of the header title. |
| `messageAlign` | `"left" \| "center" \| "right"` | `"left"` | Alignment of the message text. |
| `closable` | `boolean` | `true` | Shows the header close icon button. |
| `closeButtonAriaLabel` | `string` | `"Close dialog"` | Accessible label for the icon-only close button. |
| `topDivider` | `boolean` | `false` | Renders a divider below the header. |
| `bottomDivider` | `boolean` | `false` | Renders a divider above the footer. |
| `confirmButton` | `boolean` | `true` | Shows the confirm button in the default footer. |
| `cancelButton` | `boolean` | `true` | Shows the cancel button in the default footer. |
| `confirmButtonText` | `string` | - | Custom label for the confirm button. |
| `cancelButtonText` | `string` | - | Custom label for the cancel button. |
| `confirmButtonProps` | `ButtonProps` | - | Extra `Button` props forwarded to the confirm button. |
| `cancelButtonProps` | `ButtonProps` | - | Extra `Button` props forwarded to the cancel button. |
| `confirmButtonDisabled` | `boolean` | `false` | Disables the confirm button. |
| `cancelButtonDisabled` | `boolean` | `false` | Disables the cancel button. |
| `confirmButtonLoading` | `boolean` | `false` | Displays a loading spinner on the confirm button. |
| `cancelButtonLoading` | `boolean` | `false` | Displays a loading spinner on the cancel button. |
| `dialogClass` | `string` | - | Custom class name for the dialog panel surface. |
| `dialogStyle` | `CSSProperties` | - | Inline styles for the dialog panel surface. |
| `bodyClass` | `string` | - | Custom class name for the dialog body container. |
| `bodyStyle` | `CSSProperties` | - | Inline styles for the dialog body container. |

### Dialog Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content. |
| `message` | `ReactNode` | Prompt message content. |
| `children` | `ReactNode` | Custom body content. |
| `footer` | `boolean \| ((actions: DialogInstance) => ReactNode)` | Shows/hides the default footer (default `true`) or renders a custom footer receiving guarded `{ confirm, cancel, close }` actions. |

### Dialog Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the dialog requests a visibility change. |
| `onConfirm` | `(event: Event) => void` | Fired after `beforeClose` approves confirmation and before closure is requested; if the callback closes and reopens the dialog, the new opening stays visible. |
| `onCancel` | `(event: Event) => void` | Fired after `beforeClose` approves cancellation and before closure is requested; if the callback closes and reopens the dialog, the new opening stays visible. |
| `onGuardError` | `(error: unknown, action: "confirm" \| "cancel" \| "close") => void` | Fired when `beforeClose` throws or rejects. |
| `onOpen` | `() => void` | Fired when the opening transition starts. |
| `onOpened` | `() => void` | Fired when the panel's opening transition completes. |
| `onClose` | `() => void` | Fired when the closing transition starts. |
| `onClosed` | `() => void` | Fired when the panel's closing transition completes. |
| `onClickOverlay` | `(event: Event) => void` | Fired when the backdrop overlay is clicked. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Fired when the `Escape` key is pressed. |

### Dialog Instance Methods

Access `DialogInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | Triggers confirmation through `beforeClose`. |
| `cancel` | `(event?: Event) => void` | Triggers cancellation through `beforeClose`. |
| `close` | `() => void` | Closes the dialog immediately without running `beforeClose`. |

### Programmatic Service API

Each service launcher accepts a message string or `DialogConfig` and returns a Promise augmented with `{ close, update }` that resolves to `"confirm"`, `"cancel"`, or `"close"` once the action is committed (use `onClosed` to wait for the exit transition).

| Method | Signature | Description |
| --- | --- | --- |
| `Dialog.open` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a service-managed dialog. |
| `Dialog.confirm` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a confirmation dialog with confirm and cancel actions. |
| `Dialog.alert` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a single-action alert dialog. |
| `Dialog.info` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens an info status dialog. |
| `Dialog.success` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a success status dialog. |
| `Dialog.warning` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens a warning status dialog. |
| `Dialog.error` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | Opens an error status dialog. |
| `Dialog.close` | `() => void` | Closes the most recently opened service dialog. |
| `Dialog.setDefaultOptions` | `(options: DialogConfig) => void` | Sets default options for subsequent service calls. |
| `Dialog.resetDefaultOptions` | `() => void` | Clears default options for service calls. |
| `handle.update` | `(config: DialogUpdateConfig) => void` | Updates options and text on a specific active service handle. |
| `handle.close` | `() => void` | Closes a specific active service handle immediately. |
