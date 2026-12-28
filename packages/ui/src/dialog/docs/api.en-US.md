## API

Import `Dialog`, `DialogProps`, and `DialogInstance` from `@maple-design/ui-react/dialog`. The stylesheet is `@maple-design/ui-react/dialog/style`.

When focus wraps from a modal boundary into a named native `radio` group, it lands on the checked radio; when none is checked, `Tab` lands on the first available radio and `Shift+Tab` on the last available radio. Once an uncontrolled dialog accepts closure, subsequent events pass through to the page even while the exit animation runs, whereas a controlled dialog continues handling events while `open` remains `true`. Name the dialog via native `aria-label` or `aria-labelledby` whenever a visible title cannot supply its accessible name.

### Dialog Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controlled visibility state (update from `onOpenChange`). | `boolean` | - |
| `defaultOpen` | Initial visibility state in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Portal mount target (CSS selector, element, or `false` for inline rendering). | `HTMLElement \| string \| false` | `"body"` |
| `zIndex` | Stack order (`z-index`). | `number` | - |
| `lockScroll` | Locks background page scrolling while open. | `boolean` | `true` |
| `unmountOnClose` | Unmounts dialog DOM after the closing transition completes. | `boolean` | `false` |
| `overlay` | Renders the backdrop overlay. | `boolean` | `true` |
| `overlayClass` | Custom class name applied to the backdrop. | `string` | - |
| `overlayStyle` | Inline styles applied to the backdrop. | `CSSProperties` | - |
| `overlayClosable` | Requests closure on backdrop clicks; after reopening, requires a press initiated during the current opening. | `boolean` | `true` |
| `escToClose` | Requests closure when `Escape` is pressed. | `boolean` | `true` |
| `closeOnRouteChange` | Requests closure automatically on route navigation. | `boolean` | `false` |
| `overlayAnimationName` | Transition class prefix for the backdrop. | `string` | `"mp-fade"` |
| `dialogAnimationName` | Transition class prefix for the dialog panel (`onOpened` and `onClosed` wait for the longest effective panel transition). | `string` | `"mp-pop-center"` |
| `beforeClose` | Guard intercepting `confirm`, `cancel`, or `close`; return a boolean or Promise, or call `done`, using `context.signal` for cancellation. | `DialogBeforeClose` | - |

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Semantic status and title icon preset. | `"info" \| "success" \| "warning" \| "danger"` | - |
| `simple` | Enables compact presentation. | `boolean` | `false` |
| `width` | Dialog panel width. | `number \| string` | - |
| `top` | Vertical top offset when `alignCenter` is `false`. | `number \| string` | - |
| `alignCenter` | Centers the dialog vertically and horizontally in the viewport. | `boolean` | `true` |
| `fullscreen` | Expands the dialog to fullscreen. | `boolean` | `false` |
| `draggable` | Allows dragging the dialog by its header. | `boolean` | `false` |
| `hideTitle` | Hides the header title bar. | `boolean` | `false` |
| `titleAlign` | Alignment of the header title. | `"start" \| "center"` | `"center"` |
| `messageAlign` | Alignment of the message text. | `"left" \| "center" \| "right"` | `"left"` |
| `closable` | Shows the header close icon button. | `boolean` | `true` |
| `closeButtonAriaLabel` | Accessible label for the icon-only close button. | `string` | `"Close dialog"` |
| `topDivider` | Renders a divider below the header. | `boolean` | `false` |
| `bottomDivider` | Renders a divider above the footer. | `boolean` | `false` |
| `flush` | Removes body padding in standard mode while preserving header and footer insets. | `boolean` | `false` |
| `confirmButton` | Shows the confirm button in the default footer. | `boolean` | `true` |
| `cancelButton` | Shows the cancel button in the default footer. | `boolean` | `true` |
| `confirmButtonText` | Custom label for the confirm button. | `string` | - |
| `cancelButtonText` | Custom label for the cancel button. | `string` | - |
| `confirmButtonProps` | Extra `Button` props forwarded to the confirm button. | `ButtonProps` | - |
| `cancelButtonProps` | Extra `Button` props forwarded to the cancel button. | `ButtonProps` | - |
| `confirmButtonDisabled` | Disables the confirm button. | `boolean` | `false` |
| `cancelButtonDisabled` | Disables the cancel button. | `boolean` | `false` |
| `confirmButtonLoading` | Displays a loading spinner on the confirm button. | `boolean` | `false` |
| `cancelButtonLoading` | Displays a loading spinner on the cancel button. | `boolean` | `false` |
| `dialogClass` | Custom class name for the dialog panel surface. | `string` | - |
| `dialogStyle` | Inline styles for the dialog panel surface. | `CSSProperties` | - |
| `bodyClass` | Custom class name for the dialog body container. | `string` | - |
| `bodyStyle` | Inline styles for the dialog body container. | `CSSProperties` | - |

### Dialog Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content. |
| `message` | `ReactNode` | Prompt message content. |
| `children` | `ReactNode` | Custom body content. |
| `footer` | `boolean \| ((actions: DialogInstance) => ReactNode)` | Shows/hides the default footer (default `true`) or renders a custom footer receiving guarded `{ confirm, cancel, close }` actions. |

### Dialog Events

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

### Dialog Methods

Access `DialogInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | Triggers confirmation through `beforeClose`. |
| `cancel` | `(event?: Event) => void` | Triggers cancellation through `beforeClose`. |
| `close` | `() => void` | Closes the dialog immediately without running `beforeClose`. |

### Dialog Service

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

## Types

```ts
import {
  DialogComponent,
  Dialog,
  type DialogAction,
  type DialogBeforeClose,
  type DialogBeforeHookContext,
  type DialogBeforeHookDone,
  type DialogConfig,
  type DialogInstance,
  type DialogMessageAlign,
  type DialogMethod,
  type DialogProps,
  type DialogRenderContent,
  type DialogReturn,
  type DialogService,
  type DialogStatus,
  type DialogTitleAlign,
  type DialogUpdateConfig,
} from '@maple-design/ui-react'
```

## CSS Variables

Normal and simple modes grow with their content up to `90dvh`, falling back to `90vh` when unsupported. Beyond this height, only the body scrolls; the title and actions remain visible. Override the limit with `--mp-dialog-max-height` or `dialogStyle.maxHeight`; fullscreen mode uses the full viewport height. A custom footer also stays inside the non-scrolling actions container.

Variables use `--mp-`, e.g. `--mp-dialog-width`, `--mp-dialog-background-color`, `--mp-dialog-border-radius`, `--mp-dialog-simple-width`, `--mp-dialog-fullscreen-width` and `--mp-dialog-close-button-color`.

Color semantics match Cedar: `--mp-dialog-background-color` uses `surface-raised`; `--mp-dialog-overlay-background-color` controls scrim; titles/body use primary content and close controls secondary content. `--mp-dialog-status-{info|success|warning|danger}-color` uses readable content-info/success/warning/danger, not status fill. Business themes should override component variables; shared themes override system variables. Mobile borderless geometry/layout remain independent.

The backdrop consumes `sys-color-scrim` through the Dialog component variable. Dialog uses its own backdrop variables. Set a per-instance backdrop variable via `overlayStyle`; a variable on the panel (`dialogStyle`) does not inherit to its sibling backdrop. Explicit `overlayStyle.backgroundColor` wins. Content rendered through a Portal needs variables on its actual DOM ancestors. Dark themes inherit the same semantic colors; geometry remains platform-specific. Status icons use readable content colors.

Variables are grouped by purpose: background/overlay-background for panel/scrim; border-* for panel/divider borders; title-* for title typography; content-* for body typography; actions-* for actions; close-button-* for the close button; status-* for semantic icons; simple-*/fullscreen-* for mode dimensions; animation-* for enter/leave motion. width/margin-top control ordinary panel layout. Internal drag/position variables are not public customization points.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-dialog-actions-button-gap` | `var(--mp-sys-space-3)` | `margin-inline-start` |
| `--mp-dialog-actions-padding` | `0 12px 12px` | `padding` |
| `--mp-dialog-animation-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |
| `--mp-dialog-animation-easing` | `var(--mp-sys-motion-easing-standard)` | `transition` |
| `--mp-dialog-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-dialog-background-color` | `var(--mp-sys-color-surface-raised)` | `background` |
| `--mp-dialog-border-color` | `var(--mp-sys-popup-border-color)` | `border` |
| `--mp-dialog-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-dialog-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-dialog-box-shadow` | `var(--mp-sys-shadow-lg)` | `box-shadow` |
| `--mp-dialog-close-button-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-dialog-close-button-font-size` | `20px` | `font-size` |
| `--mp-dialog-close-button-inset-inline-end` | `0` | `margin-inline-end` |
| `--mp-dialog-close-button-size` | `40px` | `height`, `width` |
| `--mp-dialog-content-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-dialog-content-line-height` | `24px` | `line-height` |
| `--mp-dialog-content-padding` | `12px 20px` | `padding` |
| `--mp-dialog-content-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-dialog-divider-color` | `var(--mp-sys-color-border-default)` | `border-bottom` |
| `--mp-dialog-divider-width` | `1px` | `border-bottom` |
| `--mp-dialog-fullscreen-height` | `100vh`<br>`100dvh` | `height` |
| `--mp-dialog-fullscreen-width` | `100vw` | `width` |
| `--mp-dialog-margin-top` | `0` | `margin-top` |
| `--mp-dialog-max-height` | `90vh`<br>`80dvh` | `max-height` |
| `--mp-dialog-overlay-background-color` | `var(--mp-sys-color-scrim)` | `background-color` |
| `--mp-dialog-simple-actions-gap` | `0` | `margin-top` |
| `--mp-dialog-simple-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-dialog-simple-content-gap` | `0` | `margin-top` |
| `--mp-dialog-simple-padding` | `20px` | `padding` |
| `--mp-dialog-simple-width` | `280px` | `width` |
| `--mp-dialog-status-danger-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-dialog-status-icon-gap` | `var(--mp-sys-space-3)` | `margin-inline-end` |
| `--mp-dialog-status-icon-size` | `18px` | `font-size` |
| `--mp-dialog-status-info-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-dialog-status-success-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-dialog-status-warning-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-dialog-title-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-dialog-title-font-weight` | `var(--mp-sys-font-weight-regular)` | `font-weight` |
| `--mp-dialog-title-justify` | `space-between` | `justify-content` |
| `--mp-dialog-title-min-height` | `0` | `min-height` |
| `--mp-dialog-title-padding` | `20px 20px 0` | `padding` |
| `--mp-dialog-title-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-dialog-width` | `280px` | `width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-dialog-actions-button-gap: var(--mp-sys-space-3);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
