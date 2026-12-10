## Alert API

Import `Alert` from `@maple-design/ui-react/alert` and its stylesheet from `@maple-design/ui-react/alert/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"info" \| "success" \| "warning" \| "danger" \| "default"` | `"info"` | Semantic alert status. |
| `variant` | `"standard" \| "default" \| "text" \| "outline" \| "tonal"` | `"standard"` | Surface visual variant. |
| `message` | `string` | - | Plain-text message body; `children` takes precedence when provided. |
| `showIcon` | `boolean` | `true` | Whether to show the status icon. |
| `closable` | `boolean` | `false` | Enables the close control, which also responds to `Enter` and `Space`. |
| `banner` | `boolean` | `false` | Applies full-width banner styling. |
| `center` | `boolean` | `false` | Centers the alert content. |
| `color` | `string` | - | Custom background color. |
| `elevation` | `boolean \| number` | `false` | Shadow elevation; `true` uses the default elevation level and a number specifies an explicit level. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Optional title content above the message body. |
| `children` | `ReactNode` | Custom message body content, taking precedence over `message`. |
| `icon` | `ReactNode` | Custom status icon replacing the built-in status icon. |
| `action` | `ReactNode` | Optional action area rendered beside the body. |
| `closeIcon` | `ReactNode` | Custom icon rendered inside the close control. |

### Event Callbacks

Once dismissed, `Alert` unmounts itself; mount a new `Alert` to display it again. When motion is disabled or absent, dismissal completes immediately.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired once when dismissal starts from the close control. |
| `onClosed` | `() => void` | Fired after the leave transition finishes and the alert is removed. |

### Ref

`ref` (`AlertInstance`) points to the root native `HTMLDivElement` while the alert remains mounted.
