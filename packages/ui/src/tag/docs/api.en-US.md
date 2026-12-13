## Tag API

Import `Tag`, `TagProps` and `TagInstance` from `@maple-design/ui-react/tag`, and load its stylesheet from `@maple-design/ui-react/tag/style`.

### Props

While `loading` is `true`, `Tag` blocks `checkable` toggling and removes the close control.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Tag size scale. |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Semantic color status. |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` | Surface appearance variant (`default` solid filled, `tonal` soft translucent). |
| `color` | `TagColor \| string` | - | Named palette color (such as `'blue'` or `'brand'`) or custom CSS color string. |
| `textColor` | `string` | - | Custom text color override. |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | Outer corner shape of the tag. |
| `nowrap` | `boolean` | `false` | Keeps label text on a single line with ellipsis truncation. |
| `checkable` | `boolean` | `false` | Enables checkbox-like selection toggling (`role="checkbox"`). |
| `value` | `boolean` | `undefined` | Controlled checked state when `checkable` is enabled. |
| `defaultValue` | `boolean` | `true` | Initial checked state in uncontrolled `checkable` mode. |
| `closable` | `boolean` | `false` | Renders a separate trailing close control. |
| `closeButtonAriaLabel` | `string` | - | Accessible name for the close control. |
| `show` | `boolean` | `undefined` | Controlled tag visibility. |
| `defaultShow` | `boolean` | `true` | Initial tag visibility in uncontrolled mode. |
| `loading` | `boolean` | `false` | Marks an operation as pending, blocking selection and hiding the close control. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Tag label content. |
| `icon` | `ReactNode` | Leading icon node. |
| `closeIcon` | `ReactNode` | Custom icon rendered inside the close control. |

### Event Callbacks

Toggling a `checkable` tag invokes `onValueChange`, `onChange` and `onCheck` in that order.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean) => void` | First callback invoked with the proposed checked state. |
| `onChange` | `(checked: boolean) => void` | Invoked after `onValueChange` with the proposed checked state. |
| `onCheck` | `(checked: boolean, event: MouseEvent<HTMLSpanElement>) => void` | Invoked after `onChange` with the proposed checked state and activation event. |
| `onShowChange` | `(visible: boolean) => void` | Receives `false` when the close control requests dismissal. |
| `onClose` | `(event: MouseEvent<HTMLSpanElement>) => void` | Receives the activation event when the close control is clicked. |

### Ref

`ref` (typed as `TagInstance`) points to the root `HTMLSpanElement`.
