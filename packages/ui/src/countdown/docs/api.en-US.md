## API

Import `Countdown`, `CountdownProps`, `CountdownInstance`, and `CountdownTimeData` from `@maple-design/ui-react/countdown`. The stylesheet is `@maple-design/ui-react/countdown/style`.

### Countdown Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `time` | Remaining countdown duration in milliseconds (accepts numbers or numeric strings). | `number \| string` | `0` |
| `format` | Display pattern supporting `DD`, `HH`, `mm`, `ss`, and `S` / `SS` / `SSS`; omitted larger units roll over into the next smaller unit. | `string` | `"HH:mm:ss"` |
| `autoStart` | Automatically starts playback on initialization and after `reset()`. | `boolean` | `true` |

### Countdown Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(time: CountdownTimeData) => ReactNode` | Custom render function receiving `CountdownTimeData` (`{ days, hours, minutes, seconds, milliseconds }`). |

### Countdown Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(time: CountdownTimeData) => void` | Fired as remaining time updates with the current `CountdownTimeData`. |
| `onEnd` | `() => void` | Fired when the countdown reaches zero. |

### Countdown Methods

Access `CountdownInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `start` | `() => void` | Starts or resumes the countdown. |
| `pause` | `() => void` | Pauses the countdown. |
| `reset` | `() => void` | Resets to `time` and starts playback when `autoStart` is `true`. |

## Types

```ts
import {
  Countdown,
  type CountdownEmits,
  type CountdownExpose,
  type CountdownInstance,
  type CountdownProps,
  type CountdownSlots,
  type CountdownTimeData,
} from '@maple-design/ui-react'
```

```ts
export type CountdownInstance = CountdownExpose
export type CountdownEmits = {change:[time:CountdownTimeData]
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-countdown-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-countdown-text-font-size` | `var(--mp-font-size-lg)` | `font-size` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-countdown-text-color: var(--mp-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
