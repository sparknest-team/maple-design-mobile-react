## API

Import `CountTo`, `CountToProps`, and `CountToInstance` from `@maple-design/ui-react/count-to`. The stylesheet is `@maple-design/ui-react/count-to/style`.

### CountTo Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `from` | Starting numeric value (numbers and numeric strings are accepted). | `number \| string` | `0` |
| `to` | Target numeric value (numbers and numeric strings are accepted). | `number \| string` | `0` |
| `duration` | Animation duration in milliseconds (numbers and numeric strings are accepted). | `number \| string` | `2000` |
| `precision` | Display decimal precision; floors values and accepts negative precisions. | `number \| string` | `0` |
| `autoStart` | Automatically starts playback on mount and after `reset()`. | `boolean` | `true` |
| `timingFunction` | Custom easing function receiving normalized playback `progress` in `[0, 1]`. | `(progress: number) => number` | - |

### CountTo Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(scope: { value: number }) => ReactNode` | Custom render function receiving the precision-adjusted `value`. |

### CountTo Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onEnd` | `() => void` | Fired when the counter reaches the target value. |

### CountTo Methods

Access `CountToInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `start` | `() => void` | Starts or resumes counter playback. |
| `pause` | `() => void` | Pauses counter playback. |
| `reset` | `() => void` | Resets the value back to `from` and starts playback if `autoStart` is enabled. |

## Types

```ts
import {
  CountTo,
  type CountToEmits,
  type CountToExpose,
  type CountToInstance,
  type CountToProps,
  type CountToSlots,
} from '@maple-design/ui-react'
```

```ts
export type CountToInstance = CountToExpose
export type CountToEmits = {end: []}
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-count-to-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-count-to-text-font-size` | `var(--mp-font-size-lg)` | `font-size` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-count-to-text-color: var(--mp-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
