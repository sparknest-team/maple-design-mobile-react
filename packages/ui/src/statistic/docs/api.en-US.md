## API

Import `Statistic`, `StatisticProps` and `StatisticInstance` from `@maple-design/ui-react/statistic`. The stylesheet is `@maple-design/ui-react/statistic/style`.

### Statistic Props

When `animation` is enabled, setting `start` to `false` pauses the transition and setting it back to `true` replays from the configured origin; updating `precision` or decimal formatting retains the current animation progress.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Numeric, string or `Date` statistic value; falls back to `children` or `placeholder` when omitted. | `number \| string \| Date` | - |
| `format` | Formatting pattern applied when `value` is a `Date`. | `string` | `'HH:mm:ss'` |
| `placeholder` | Fallback text displayed when neither `value` nor `children` is provided. | `string` | - |
| `precision` | Number of fractional digits (`0–100` integer). | `number` | `0` |
| `showGroupSeparator` | Enables digit grouping separators. | `boolean` | `false` |
| `separator` | Custom digit grouping separator string (effective when `showGroupSeparator` is `true`). | `string` | - |
| `tabularNums` | Enables `tabular-nums` monospaced numeral alignment. | `boolean` | `false` |
| `animation` | Enables animated numeric transitions. | `boolean` | `false` |
| `animationDuration` | Animation duration in finite nonnegative milliseconds. | `number` | `2000` |
| `valueFrom` | Starting value of the numeric animation. | `number` | `undefined` |
| `start` | Controls whether the numeric animation runs; toggling back to `true` replays from the origin. | `boolean` | `true` |
| `valueStyle` | Inline CSS styles applied to the value element. | `CSSProperties` | - |

### Statistic Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Title rendered above the statistic value. |
| `prefix` | `ReactNode` | Leading unit or icon node rendered before the value. |
| `suffix` | `ReactNode` | Trailing unit or indicator node rendered after the value. |
| `extra` | `ReactNode` | Supplementary content rendered alongside the statistic. |
| `children` | `ReactNode` | Custom value body used when `value` is omitted. |

### Statistic Methods

`ref` (typed as `StatisticInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  Statistic,
  type StatisticInstance,
  type StatisticProps,
  type StatisticSlots,
} from '@maple-design/ui-react'
```

```ts
export type StatisticInstance = HTMLDivElement
```

## CSS Variables

Customize these CSS variables through [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-statistic-decimal-font-size` | `inherit` | `font-size` |
| `--mp-statistic-extra-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-statistic-extra-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-statistic-extra-margin-top` | `8px` | `margin-top` |
| `--mp-statistic-prefix-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-statistic-prefix-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-statistic-prefix-spacing` | `4px` | `margin-inline-end` |
| `--mp-statistic-suffix-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-statistic-suffix-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-statistic-suffix-spacing` | `4px` | `margin-inline-start` |
| `--mp-statistic-title-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-statistic-title-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-statistic-title-margin-bottom` | `8px` | `margin-bottom` |
| `--mp-statistic-value-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-statistic-value-font-size` | `28px` | `font-size` |
| `--mp-statistic-value-font-weight` | `500` | `font-weight` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-statistic-decimal-font-size: inherit;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
