## Message API

Import `Message` from `@maple-design/ui-react/message` and its stylesheet from `@maple-design/ui-react/message/style`.

### Imperative Service Methods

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

### Service Handle Instance Methods

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `() => void` | Dismisses the message created by the service call. |

### Message.Component Props

Control the declarative component with `open`. Once `open` becomes `false`, the exit animation does not issue duplicate close requests; a leaving message is hidden from assistive technology and its inline actions stay inactive until it reopens.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Controls whether the message is visible. |
| `id` | `string \| number` | - | Identifier used by service calls to update an existing message in the same container and position. |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Semantic status of the message. |
| `variant` | `MessageVariant` | `'default'` | Visual surface variant. |
| `position` | `'top' \| 'center' \| 'bottom'` | `'top'` | Placement slot on screen. |
| `duration` | `number` | `3000` | Finite nonnegative auto-close duration in milliseconds; `0` stays open. Invalid values leave the message open and emit a development warning. |
| `pauseOnHover` | `boolean` | `false` | Pauses the countdown on pointer hover while preserving remaining time; moving to a new container resumes timing if no longer hovered. |
| `resetOnUpdate` | `boolean` | `false` | Allows updates and `restartTimer()` calls to reset the countdown while open. |
| `loading` | `boolean` | `false` | Displays a loading spinner in place of the status icon. |
| `showIcon` | `boolean` | `true` | Shows or hides the leading status icon. |
| `closable` | `boolean` | `false` | Displays an inline close button. |
| `closeButtonAriaLabel` | `string` | `'Close message'` | Accessible label for the close button. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target selector or element; pass `false` on `Message.Component` to render inline. |
| `overlay` | `boolean` | `false` | Renders an optional backdrop behind the message. |
| `overlayClass` | `string` | - | Custom class name for the optional backdrop. |
| `overlayStyle` | `CSSProperties` | - | Custom inline style for the optional backdrop. |

### Message.Component Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative message body content; takes precedence over `content`. |
| `content` | `ReactNode \| (() => ReactNode)` | Message body content or render function. |
| `icon` | `ReactNode \| (() => ReactNode)` | Custom leading icon node or render function. |
| `action` | `ReactNode \| (() => ReactNode)` | Trailing action control node or render function. |

### Message.Component Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired with `false` when the close button or timer requests dismissal while open. |
| `onOpen` | `() => void` | Fired when the enter transition begins. |
| `onOpened` | `() => void` | Fired when the enter transition finishes. |
| `onClose` | `() => void` | Fired when closing starts (`MessageOptions.onClose` in service calls receives `(id: string \| number)`). |
| `onClosed` | `() => void` | Fired when closing finishes (`MessageOptions.onClosed` in service calls receives `(id: string \| number)`). |

### Message.Component Instance Methods

| Method | Signature | Description |
| --- | --- | --- |
| `restartTimer` | `() => void` | Resets the countdown timer when the component is open with `resetOnUpdate` enabled. |
