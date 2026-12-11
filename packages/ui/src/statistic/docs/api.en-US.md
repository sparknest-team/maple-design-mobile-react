## Statistic API

Import `Statistic`, `StatisticProps` and `StatisticInstance` from `@maple-design/ui-react/statistic`. The stylesheet is `@maple-design/ui-react/statistic/style`.

### Props

When `animation` is enabled, setting `start` to `false` pauses the transition and setting it back to `true` replays from the configured origin; updating `precision` or decimal formatting retains the current animation progress.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| string \| Date` | - | Numeric, string or `Date` statistic value; falls back to `children` or `placeholder` when omitted. |
| `format` | `string` | `'HH:mm:ss'` | Formatting pattern applied when `value` is a `Date`. |
| `placeholder` | `string` | - | Fallback text displayed when neither `value` nor `children` is provided. |
| `precision` | `number` | `0` | Number of fractional digits (`0–100` integer). |
| `showGroupSeparator` | `boolean` | `false` | Enables digit grouping separators. |
| `separator` | `string` | - | Custom digit grouping separator string (effective when `showGroupSeparator` is `true`). |
| `tabularNums` | `boolean` | `false` | Enables `tabular-nums` monospaced numeral alignment. |
| `animation` | `boolean` | `false` | Enables animated numeric transitions. |
| `animationDuration` | `number` | `2000` | Animation duration in finite nonnegative milliseconds. |
| `valueFrom` | `number` | `undefined` | Starting value of the numeric animation. |
| `start` | `boolean` | `true` | Controls whether the numeric animation runs; toggling back to `true` replays from the origin. |
| `valueStyle` | `CSSProperties` | - | Inline CSS styles applied to the value element. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Title rendered above the statistic value. |
| `prefix` | `ReactNode` | Leading unit or icon node rendered before the value. |
| `suffix` | `ReactNode` | Trailing unit or indicator node rendered after the value. |
| `extra` | `ReactNode` | Supplementary content rendered alongside the statistic. |
| `children` | `ReactNode` | Custom value body used when `value` is omitted. |

### Ref

`ref` (typed as `StatisticInstance`) points to the root `HTMLDivElement`.
