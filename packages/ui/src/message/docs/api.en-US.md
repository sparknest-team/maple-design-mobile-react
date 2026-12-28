## API

Import `Message` from `@maple-design/ui-react/message` and its stylesheet from `@maple-design/ui-react/message/style`.

### Message Service

Service calls accept a `MessageOptions` object or a message string and mount into the owning document `body` by default. Reusing an `id` in the same container and `position` updates the existing message in place; `MessageOptions` also accepts `contextWrapper` to wrap rendered content in custom providers.

| Method | Signature | Description |
| --- | --- | --- |
| `Message` | `(options?: MessageOptions \| string) => MessageReturn` | Shows a message with the given configuration and returns a handle with `close()`. |
| `Message.primary` | `(options?: MessageOptions \| string) => MessageReturn` | Shows a message with `status="primary"`. |
| `Message.info` | `(options?: MessageOptions \| string) => MessageReturn` | Shows a message with `status="info"`. |
| `Message.success` | `(options?: MessageOptions \| string) => MessageReturn` | Shows a message with `status="success"`. |
| `Message.warning` | `(options?: MessageOptions \| string) => MessageReturn` | Shows a message with `status="warning"`. |
| `Message.error` | `(options?: MessageOptions \| string) => MessageReturn` | Shows a message with `status="danger"`. |
| `Message.loading` | `(options?: MessageOptions \| string) => MessageReturn` | Shows a loading message; defaults to persistent (`duration: 0`) when omitted. |
| `Message.clear` | `(position?: MessagePosition) => void` | Closes active messages for one position (`'top'`, `'center'`, `'bottom'`) or all positions. |
| `Message.setDefaultOptions` | `(options: MessageOptions) => void` | Sets default options for subsequent imperative service calls. |
| `Message.resetDefaultOptions` | `() => void` | Resets default options for imperative service calls. |

### MessageHandle Methods

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `() => void` | Dismisses the message created by the service call. |

### MessageComponent Props

Control the declarative component with `open`. Once `open` becomes `false`, the exit animation does not issue duplicate close requests; a leaving message is hidden from assistive technology and its inline actions stay inactive until it reopens.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controls whether the message is visible. | `boolean` | `false` |
| `id` | Identifier used by service calls to update an existing message in the same container and position. | `string \| number` | - |
| `status` | Semantic status of the message. | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `variant` | Visual surface variant. | `MessageVariant` | `'default'` |
| `position` | Placement slot on screen. | `'top' \| 'center' \| 'bottom'` | `'top'` |
| `duration` | Finite nonnegative auto-close duration in milliseconds; `0` stays open. Invalid values leave the message open and emit a development warning. | `number` | `3000` |
| `pauseOnHover` | Pauses the countdown on pointer hover while preserving remaining time; moving to a new container resumes timing if no longer hovered. | `boolean` | `false` |
| `resetOnUpdate` | Allows updates and `restartTimer()` calls to reset the countdown while open. | `boolean` | `false` |
| `loading` | Displays a loading spinner in place of the status icon. | `boolean` | `false` |
| `showIcon` | Shows or hides the leading status icon. | `boolean` | `true` |
| `closable` | Displays an inline close button. | `boolean` | `false` |
| `closeButtonAriaLabel` | Accessible label for the close button. | `string` | `'Close message'` |
| `popupContainer` | Mount target selector or element; pass `false` on `Message.Component` to render inline. | `string \| HTMLElement \| false` | - |
| `overlay` | Renders an optional backdrop behind the message. | `boolean` | `false` |
| `overlayClass` | Custom class name for the optional backdrop. | `string` | - |
| `overlayStyle` | Custom inline style for the optional backdrop. | `CSSProperties` | - |

### MessageComponent Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative message body content; takes precedence over `content`. |
| `content` | `ReactNode \| (() => ReactNode)` | Message body content or render function. |
| `icon` | `ReactNode \| (() => ReactNode)` | Custom leading icon node or render function. |
| `action` | `ReactNode \| (() => ReactNode)` | Trailing action control node or render function. |

### MessageComponent Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired with `false` when the close button or timer requests dismissal while open. |
| `onOpen` | `() => void` | Fired when the enter transition begins. |
| `onOpened` | `() => void` | Fired when the enter transition finishes. |
| `onClose` | `() => void` | Fired when closing starts (`MessageOptions.onClose` in service calls receives `(id: string \| number)`). |
| `onClosed` | `() => void` | Fired when closing finishes (`MessageOptions.onClosed` in service calls receives `(id: string \| number)`). |

### MessageComponent Methods

| Method | Signature | Description |
| --- | --- | --- |
| `restartTimer` | `() => void` | Resets the countdown timer when the component is open with `resetOnUpdate` enabled. |

## Types

```ts
import {
  MessageComponent,
  Message,
  type MessageConfig,
  type MessageContent,
  type MessageInstance,
  type MessageItem,
  type MessageMethod,
  type MessageOptions,
  type MessagePosition,
  type MessageProps,
  type MessageReturn,
  type MessageStatus,
  type MessageVariant,
} from '@maple-design/ui-react'
```

## CSS Variables

Colors use `--mp-message-{variant}-{status}-{bg|content-color|icon-color|border-color|close-color}`. bg sets the panel; content-color sets body/actions without separate styling; icon-color sets status icons; border-color sets borders; close-color sets close buttons. Custom backgrounds require checking all three foregrounds. Geometry retains platform density. Variables must affect actual Portal-container ancestors.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-message-action-margin` | `0 8px` | `margin` |
| `--mp-message-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-message-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-message-border-width` | `var(--mp-sys-popup-border-width)` | Component styling |
| `--mp-message-box-shadow` | `var(--mp-sys-popup-shadow)` | `box-shadow` |
| `--mp-message-close-border-radius` | `50%` | `border-radius` |
| `--mp-message-close-margin-right` | `4px` | `margin-inline-end` |
| `--mp-message-close-size` | `32px` | `height`, `width` |
| `--mp-message-content-padding` | `14px 16px` | `padding` |
| `--mp-message-default-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-message-default-danger-border-color` | `transparent` | `border-color` |
| `--mp-message-default-danger-close-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-message-default-danger-content-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-message-default-danger-icon-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-message-default-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-message-default-default-border-color` | `transparent` | `border-color` |
| `--mp-message-default-default-close-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-message-default-default-content-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-message-default-default-icon-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-message-default-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-message-default-info-border-color` | `transparent` | `border-color` |
| `--mp-message-default-info-close-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-message-default-info-content-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-message-default-info-icon-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-message-default-primary-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-message-default-primary-border-color` | `transparent` | `border-color` |
| `--mp-message-default-primary-close-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-message-default-primary-content-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-message-default-primary-icon-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-message-default-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-message-default-success-border-color` | `transparent` | `border-color` |
| `--mp-message-default-success-close-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-message-default-success-content-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-message-default-success-icon-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-message-default-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-message-default-warning-border-color` | `transparent` | `border-color` |
| `--mp-message-default-warning-close-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-message-default-warning-content-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-message-default-warning-icon-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-message-focus-outline-offset` | `-4px` | Component styling |
| `--mp-message-focus-outline-width` | `2px` | Component styling |
| `--mp-message-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-message-icon-font-size` | `20px` | `font-size` |
| `--mp-message-icon-margin` | `0 8px` | `margin` |
| `--mp-message-margin` | `6px 24px` | `margin` |
| `--mp-message-text-danger-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-danger-border-color` | `transparent` | `border-color` |
| `--mp-message-text-danger-close-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-text-danger-content-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-text-danger-icon-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-text-default-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-default-border-color` | `transparent` | `border-color` |
| `--mp-message-text-default-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-text-default-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-text-default-icon-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-text-info-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-info-border-color` | `transparent` | `border-color` |
| `--mp-message-text-info-close-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-text-info-content-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-text-info-icon-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-text-primary-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-primary-border-color` | `transparent` | `border-color` |
| `--mp-message-text-primary-close-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-text-primary-content-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-text-primary-icon-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-text-success-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-success-border-color` | `transparent` | `border-color` |
| `--mp-message-text-success-close-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-text-success-content-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-text-success-icon-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-text-warning-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-warning-border-color` | `transparent` | `border-color` |
| `--mp-message-text-warning-close-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-text-warning-content-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-text-warning-icon-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-tonal-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-danger-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-danger-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-danger-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-danger-icon-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-tonal-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-message-tonal-default-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-default-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-default-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-default-icon-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-info-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-info-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-info-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-info-icon-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-tonal-primary-background-color` | `color-mix(in srgb, var(--mp-sys-color-action-primary) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-primary-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-primary-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-primary-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-primary-icon-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-tonal-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-success-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-success-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-success-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-success-icon-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-tonal-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-warning-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-warning-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-warning-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-warning-icon-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-transition-distance` | `-12px` | `transform` |
| `--mp-message-transition-duration` | `150ms` | `transition` |
| `--mp-message-transition-timing-function` | `var(--mp-cubic-bezier)` | `transition` |
| `--mp-message-viewport-padding` | `24px` | `max-width` |
| `--mp-message-width` | `256px` | `width` |
| `--mp-message-wrapper-margin-bottom` | `5%` | `bottom` |
| `--mp-message-wrapper-margin-top` | `5%` | `top` |
| `--mp-message-z-index` | `2000` | `z-index` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-message-border-radius: var(--mp-sys-popup-border-radius);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
