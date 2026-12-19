## Countdown API

Import `Countdown`, `CountdownProps`, `CountdownInstance`, and `CountdownTimeData` from `@maple-design/ui-react/countdown`. The stylesheet is `@maple-design/ui-react/countdown/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `time` | `number \| string` | `0` | Remaining countdown duration in milliseconds (accepts numbers or numeric strings). |
| `format` | `string` | `"HH:mm:ss"` | Display pattern supporting `DD`, `HH`, `mm`, `ss`, and `S` / `SS` / `SSS`; omitted larger units roll over into the next smaller unit. |
| `autoStart` | `boolean` | `true` | Automatically starts playback on initialization and after `reset()`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(time: CountdownTimeData) => ReactNode` | Custom render function receiving `CountdownTimeData` (`{ days, hours, minutes, seconds, milliseconds }`). |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(time: CountdownTimeData) => void` | Fired as remaining time updates with the current `CountdownTimeData`. |
| `onEnd` | `() => void` | Fired when the countdown reaches zero. |

### Instance Methods

Access `CountdownInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `start` | `() => void` | Starts or resumes the countdown. |
| `pause` | `() => void` | Pauses the countdown. |
| `reset` | `() => void` | Resets to `time` and starts playback when `autoStart` is `true`. |
