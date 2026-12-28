## API

Import `Slider`, `SliderProps` and `SliderInstance` from `@maple-design/ui-react/slider`. The stylesheet is `@maple-design/ui-react/slider/style`.

### Slider Props

Range thumbs never cross each other. When `disabled`, `readOnly`, `status` or `readPretty` is omitted, `Slider` inherits that state from an enclosing `Form`, and passing explicit overrides replaces it. A disabled native `fieldset` removes thumbs from the tab order and ends any active drag at its last proposed value (controls inside the first `legend` follow the native HTML exception). In deferred popup editing (`editMode="popup"`), consecutive interactions in an open editor each build on the latest draft until confirmation publishes the value, while cancelling ends any active drag and discards queued pointer movements, steps and numeric edits.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled numeric value or `[min, max]` range tuple. | `number \| [number, number] \| [] \| null` | `undefined` |
| `defaultValue` | Initial value or range tuple in uncontrolled mode. | `number \| [number, number]` | `0` |
| `min` | Lower bound of the slider range. | `number \| string` | `0` |
| `max` | Upper bound of the slider range. | `number \| string` | `100` |
| `step` | Stepping interval. | `number \| string` | `1` |
| `range` | Enables dual-thumb range selection. | `boolean` | `false` |
| `orientation` | Track orientation. | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `showTicks` | Renders step tick marks along the track. | `boolean` | `false` |
| `marks` | Custom labeled marks keyed by numeric position. | `Record<number, string>` | - |
| `showInput` | Displays companion number input fields that commit values. | `boolean` | `false` |
| `showTooltip` | Tooltip visibility: `true` shows on hover/focus/drag, `'always'` keeps visible, `false` hides tooltips. | `boolean \| 'always'` | `true` |
| `formatTooltip` | Formats numeric values shown inside thumb tooltips. | `(value: number) => string \| number` | - |
| `ariaLabel` | Accessible thumb name (pass a two-string tuple in `range` mode to name each thumb individually; `aria-label` and `aria-describedby` are also supported). | `string \| [string, string]` | - |
| `disabled` | Disables slider interaction. | `boolean` | `undefined` |
| `readOnly` | Makes the slider read-only. | `boolean` | `undefined` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `activeColor` | Fill color of the active track segment. | `string` | - |
| `trackColor` | Background color of the inactive track. | `string` | - |
| `thumbColor` | Color of the slider thumb(s). | `string` | - |
| `labelColor` | Tooltip background color. | `string` | - |
| `labelTextColor` | Tooltip text color. | `string` | - |
| `trackHeight` | Track thickness. | `number \| string` | - |
| `thumbSize` | Thumb diameter / size. | `number \| string` | - |
| `editMode` | Direct inline or deferred popup draft editing mode. | `'direct' \| 'popup'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility of the deferred popup editor. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Guard run before confirming a deferred edit; return a boolean or Promise, or call `done`, and observe `context.signal` for cancellation. | `FormBeforeFieldCommit` | - |
| `clearable` | Enables the clear action in popup editing. | `boolean` | `false` |
| `emptyValue` | Value or factory published when cleared. | `SliderModelValue \| (() => SliderModelValue)` | `undefined` |
| `emptyValues` | Custom values treated as empty. | `readonly unknown[]` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | `undefined` |
| `emptyText` | Empty placeholder text in read-pretty mode. | `string` | - |

### Slider Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderButton` | `(scope: { currentValue: number; index: number }) => ReactNode` | Customizes thumb content for the zero-based thumb `index`. |
| `renderRead` | `(value: SliderModelValue, text: string) => ReactNode` | Customizes the `readPretty` view. |

### Slider Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: SliderModelValue) => void` | First callback invoked with the updated model value. |
| `onChange` | `(value: SliderModelValue) => void` | Invoked when the slider value or range updates. |
| `onStart` | `() => void` | Invoked when a drag or pointer interaction begins. |
| `onEnd` | `(value: number \| [number, number]) => void` | Invoked when an interaction finishes, receiving the last value proposed by that interaction. |
| `onOpenChange` | `(open: boolean) => void` | Invoked when the deferred popup editor requests a visibility change. |

### Slider Methods

`ref` exposes `SliderInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the thumb at the zero-based `index` (defaults to `0`), requesting to open the popup editor first when in popup mode. |
| `blur` | `() => void` | Blurs the active thumb or deferred popup editor. |

## Types

```ts
import {
  Slider,
  type SliderEmits,
  type SliderExpose,
  type SliderInstance,
  type SliderModelValue,
  type SliderOrientation,
  type SliderProps,
  type SliderSlots,
  type SliderTooltipFormatter,
  type SliderTooltipVisibility,
  type SliderValue,
} from '@maple-design/ui-react'
```

```ts
export type SliderOrientation = NonNullable<SliderTrackProps["orientation"]>
export type SliderTooltipFormatter = NonNullable<SliderTrackProps["formatTooltip"]>
export type SliderTooltipVisibility = NonNullable<SliderTrackProps["showTooltip"]>
export type SliderModelValue = SliderValue | [] | null
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-slider-color-active` | `var(--mp-sys-color-accent)` | `background` |
| `--mp-slider-control-height` | `var(--mp-sys-control-height-md)` | `height`, `min-height`, `padding-bottom`, `padding-inline-end`, `width` |
| `--mp-slider-color-disabled` | `var(--mp-sys-color-content-disabled)` | `background`, `border-color` |
| `--mp-slider-error-color` | `var(--mp-sys-color-content-danger)` | Component styling |
| `--mp-slider-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-slider-gap` | `var(--mp-sys-space-4)` | `bottom`, `gap`, `left`, `padding` |
| `--mp-slider-input-width` | `80px` | `width` |
| `--mp-slider-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-slider-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color` |
| `--mp-slider-status-default-color` | `var(--mp-sys-color-content-primary)` | `background`, `border-color` |
| `--mp-slider-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color` |
| `--mp-slider-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color` |
| `--mp-slider-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border-color` |
| `--mp-slider-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color` |
| `--mp-slider-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `background`, `border-color` |
| `--mp-slider-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color` |
| `--mp-slider-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-slider-thumb-border-color` | `var(--mp-sys-color-accent)` | `border` |
| `--mp-slider-thumb-border-width` | `2px` | `border` |
| `--mp-slider-thumb-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-slider-thumb-size` | `16px` | `height`, `width` |
| `--mp-slider-tooltip-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background` |
| `--mp-slider-tooltip-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-slider-track-color` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-slider-track-height` | `4px` | `height`, `width` |
| `--mp-slider-transition-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-slider-color-active: var(--mp-sys-color-accent);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
