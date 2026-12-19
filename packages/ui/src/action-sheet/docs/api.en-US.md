## API

Import the named `ActionSheet` component and callable `showActionSheet` service from `@maple-design/ui-react/action-sheet`. Load `@maple-design/ui-react/action-sheet/style` for on-demand styles.

### ActionSheet Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | - | Controlled visibility of the action sheet. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `actions` | `readonly ActionSheetItem[]` | `[]` | Readonly list of action items. Action clicks during the exit animation are ignored. |
| `closeOnClickAction` | `boolean` | `true` | Requests closure after `onSelect` if the same opening remains active. If the callback closes and reopens the sheet, the new opening stays active. |
| `beforeClose` | `PopupBeforeClose` | - | Synchronous or asynchronous close guard returning a boolean or Promise, or invoking `done`. |
| `swipeToClose` | `boolean` | `false` | Allows closing the sheet with a downward swipe from the title area. |
| `swipeThreshold` | `number` | `40` | Downward swipe travel threshold in pixels required to close. |
| `overlay` | `boolean` | `true` | Whether to render the backdrop overlay. |
| `overlayClass` | `string` | - | Custom class name applied to the backdrop. |
| `overlayStyle` | `CSSProperties` | - | Inline styles applied to the backdrop. |
| `overlayClosable` | `boolean` | `true` | Whether clicking the backdrop requests closure. |
| `escToClose` | `boolean` | `true` | Whether pressing `Escape` requests closure. |
| `lockScroll` | `boolean` | `true` | Whether to lock background scrolling while open. |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | Portal mount target selector or element, or `false` to render in place. |
| `safeArea` | `boolean` | `false` | Applies safe-area insets to the bottom and horizontal sides. |

### ActionSheet Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content of the sheet. |
| `children` | `ReactNode` | Custom body content that replaces the generated action list. |

### ActionSheet Event Callbacks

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

### ActionSheet Ref

`ref` (`ActionSheetInstance`) forwards to the root native `HTMLDivElement`.

### Imperative API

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

### ActionSheetItem Fields

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | - | Action label text (required). |
| `color` | `string` | - | Text color of the action item. |
| `icon` | `string` | - | Icon name rendered before the label. |
| `iconSize` | `string \| number` | - | Size of the action icon. |
| `namespace` | `string` | - | Icon namespace. |
| `className` | `string` | - | Custom class name for the action button. |
| `disabled` | `boolean` | `false` | Disables the action item. |

### Types

| Type | Description |
| --- | --- |
| `ActionSheetProps` | Props interface for `ActionSheet`. |
| `ActionSheetOptions` | Options accepted by imperative service calls. |
| `ActionSheetActions` | Resolution union for service calls (`ActionSheetItem \| "close"`). |
| `ActionSheetInstance` | Root native `HTMLDivElement` ref type. |

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-action-sheet-background-color` | Sheet background color. |
| `--mp-action-sheet-border-radius` | Sheet corner radius. |
| `--mp-action-sheet-border-top` | Sheet top border. |
| `--mp-action-sheet-title-color` | Title text color. |
| `--mp-action-sheet-title-padding` | Title padding. |
| `--mp-action-sheet-title-font-size` | Title font size. |
| `--mp-action-sheet-action-item-height` | Action item height. |
| `--mp-action-sheet-action-item-padding` | Action item padding. |
| `--mp-action-sheet-action-item-color` | Enabled action text color. |
| `--mp-action-sheet-action-item-disabled-color` | Disabled action text color. |
| `--mp-action-sheet-icon-margin` | Action icon margin. |
| `--mp-action-sheet-icon-size` | Action icon size. |
