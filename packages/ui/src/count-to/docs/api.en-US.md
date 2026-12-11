## CountTo API

Import `CountTo`, `CountToProps`, and `CountToInstance` from `@maple-design/ui-react/count-to`. The stylesheet is `@maple-design/ui-react/count-to/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `number \| string` | `0` | Starting numeric value (numbers and numeric strings are accepted). |
| `to` | `number \| string` | `0` | Target numeric value (numbers and numeric strings are accepted). |
| `duration` | `number \| string` | `2000` | Animation duration in milliseconds (numbers and numeric strings are accepted). |
| `precision` | `number \| string` | `0` | Display decimal precision; floors values and accepts negative precisions. |
| `autoStart` | `boolean` | `true` | Automatically starts playback on mount and after `reset()`. |
| `timingFunction` | `(progress: number) => number` | - | Custom easing function receiving normalized playback `progress` in `[0, 1]`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(scope: { value: number }) => ReactNode` | Custom render function receiving the precision-adjusted `value`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onEnd` | `() => void` | Fired when the counter reaches the target value. |

### Instance Methods

Access `CountToInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `start` | `() => void` | Starts or resumes counter playback. |
| `pause` | `() => void` | Pauses counter playback. |
| `reset` | `() => void` | Resets the value back to `from` and starts playback if `autoStart` is enabled. |
