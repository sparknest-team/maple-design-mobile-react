## API

Import `LoadingBar` and its types from `@maple-design/ui-react/loading-bar`, and load `@maple-design/ui-react/loading-bar/style` for component styles.

Calling `start()` again cancels timers from the previous run. Calling `finish()` repeatedly while completion or fade-out is already pending preserves the original closing schedule. Before removing its DOM node, the bar waits for computed width and opacity transitions (including transition delays) to finish.

### Imperative Methods

| Method | Signature | Description |
| --- | --- | --- |
| `LoadingBar.start` | `() => void` | Starts the progress bar at the top of the viewport; calling again begins a fresh run. |
| `LoadingBar.finish` | `() => void` | Completes the current progress bar run and fades it out. |
| `LoadingBar.error` | `() => void` | Displays the bar in its error color and completes/fades out automatically. |
| `LoadingBar.setDefaultOptions` | `(options: LoadingBarOptions) => void` | Configures service-wide default options (see `LoadingBarOptions` below). |
| `LoadingBar.resetDefaultOptions` | `() => void` | Resets service options back to library defaults. |

### LoadingBarOptions Fields

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Progress bar color during normal runs. |
| `errorColor` | `string` | - | Progress bar color in the error state. |
| `height` | `number \| string` | - | Bar thickness/height (numbers resolve to pixels). |
| `top` | `number \| string` | - | Offset from the top of the viewport (numbers resolve to pixels). |
| `finishDelay` | `number` | - | Delay in milliseconds before fading out once completed. |

### Types

| Type | Description |
| --- | --- |
| `LoadingBarOptions` | Configuration object accepted by `LoadingBar.setDefaultOptions`. |
| `LoadingBarInstance` | Public type of the `LoadingBar` service object. |
