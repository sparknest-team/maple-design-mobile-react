## SwipeCell API

Import `SwipeCell` along with `SwipeCellProps`, `SwipeCellSide`, `SwipeCellPosition`, `SwipeCellBeforeCloseArgs` and `SwipeCellInstance` from `@maple-design/ui-react/swipe-cell`. Load `@maple-design/ui-react/swipe-cell/style` for on-demand styles.

### Props

The touch contact that initiates a swipe owns its completion; ending or cancelling any other contact leaves the active swipe uninterrupted.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string \| number` | `''` | Cell identifier passed to `onOpen`, `onClose` and `beforeClose`. |
| `leftWidth` | `number \| string` | `'auto'` | Physical left action area width in pixels (number or numeric string), or `'auto'` to measure content. |
| `rightWidth` | `number \| string` | `'auto'` | Physical right action area width in pixels (number or numeric string), or `'auto'` to measure content. |
| `loading` | `boolean` | `false` | Suspends opening and closing while `true`. |
| `disabled` | `boolean` | `false` | Inhibits horizontal swipe gestures. |
| `stopPropagation` | `boolean` | `false` | Stops bubbling of handled horizontal touchmove events. |
| `beforeClose` | `(args: SwipeCellBeforeCloseArgs) => boolean \| void \| Promise<boolean \| void>` | - | Close guard receiving `{ name, position, event }`; return `false` or a Promise resolving to `false` to prevent closing. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Main cell body content. |
| `left` | `ReactNode` | Action area content revealed on the physical left side. |
| `right` | `ReactNode` | Action area content revealed on the physical right side. |

### Event Callbacks

`SwipeCellSide` is `'left' | 'right'`; `SwipeCellPosition` is `'left' | 'right' | 'cell' | 'outside'`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(position: SwipeCellPosition) => void` | Reports clicks on the main `'cell'` or a physical action side. |
| `onOpen` | `(args: { name: string \| number; position: SwipeCellSide }) => void` | Fired when an action side finishes opening. |
| `onClose` | `(args: { name: string \| number; position: SwipeCellPosition }) => void` | Fired after closing is permitted and completed, with the cell `name` and closing `position`. |
| `onGuardError` | `(error: unknown, position: SwipeCellPosition) => void` | Fired when `beforeClose` throws or rejects, reporting the error and close `position`. |

### Instance Methods

`ref` exposes `SwipeCellInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `(side: 'left' \| 'right') => void` | Programmatically opens the physical left or right action area. |
| `close` | `() => Promise<void>` | Requests closure through `beforeClose`. |

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-swipe-cell-background-color` | Cell surface background color. |
| `--mp-swipe-cell-transition` | Slide transition timing and duration. |
