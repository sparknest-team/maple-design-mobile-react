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

## Types

```ts
import {
  LoadingBar,
  type LoadingBarInstance,
  type LoadingBarOptions,
  type LoadingBarProps,
} from '@maple-design/ui-react'
```

### LoadingBarOptions

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `color` | Progress bar color during normal runs. | `string` | - |
| `errorColor` | Progress bar color in the error state. | `string` | - |
| `height` | Bar thickness/height (numbers resolve to pixels). | `number \| string` | - |
| `top` | Offset from the top of the viewport (numbers resolve to pixels). | `number \| string` | - |
| `finishDelay` | Delay in milliseconds before fading out once completed. | `number` | - |

| Type | Description |
| --- | --- |
| `LoadingBarOptions` | Configuration object accepted by `LoadingBar.setDefaultOptions`. |
| `LoadingBarInstance` | Public type of the `LoadingBar` service object. |

## CSS Variables

Ordinary/error progress bars use readable content-brand/content-danger rather than action/status fills, keeping thin lines visible on ordinary surfaces. color/errorColor override defaults. Recheck custom background/color contrast. Height remains 3px.

Motion variables control width/opacity/background-color; reduce disables transitions. Finishing waits max(300ms, computed width duration+delay) before hiding, then max(250ms, opacity duration+delay) before unmounting. Long overrides are not truncated at 250ms; explicit zero retains cleanup floors. 200ms display/progress ticks are scheduling policy, not CSS tokens. Timing is sampled after DOM updates at each phase, without guaranteeing arbitrary mid-wait CSS changes/custom animations.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-loading-bar-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-loading-bar-error-color` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-loading-bar-height` | `3px` | `height` |
| `--mp-loading-bar-transition-duration` | `250ms` | `transition` |
| `--mp-loading-bar-transition-timing-function` | `ease` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-loading-bar-color: var(--mp-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
