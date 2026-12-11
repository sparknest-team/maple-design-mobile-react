## Progress API

Import `Progress`, `ProgressProps` and `ProgressInstance` from `@maple-design/ui-react/progress`. The stylesheet is `@maple-design/ui-react/progress/style`. Supply `aria-label` or `aria-labelledby` to give the `progressbar` element an accessible name.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `percent` | `number \| string` | `0` | Accepts a number or numeric string and normalizes it to `0–100`; invalid values fall back to `0`. |
| `mode` | `'line' \| 'circle'` | `'line'` | Indicator presentation mode. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string` | - | Size preset or custom CSS length; custom sizes control bar thickness in `line` mode and ring diameter in `circle` mode. |
| `strokeWidth` | `number \| string` | - | Explicitly overrides bar or ring stroke thickness. |
| `steps` | `number` | `0` | Number of discrete segments in `line` mode when greater than `0`. |
| `animation` | `boolean` | `false` | Enables active sheen animation on determinate progress. |
| `indeterminate` | `boolean` | `false` | Enables indeterminate looping progress and omits a numeric `aria-valuenow` percentage. |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Semantic status; a determinate value of `100` in `'default'` status automatically uses the success presentation. |
| `rotate` | `number` | `0` | Starting angle rotation in degrees for `circle` mode. |
| `color` | `string \| Record<string, string>` | - | Foreground fill color or gradient stop map. |
| `track` | `boolean` | `true` | Shows or hides the background track. |
| `trackColor` | `string` | - | Custom background track color. |
| `bufferColor` | `string \| Record<string, string>` | - | Line-mode buffer layer color or gradient stop map. |
| `showText` | `boolean` | `true` | Shows or hides the progress label area. |
| `textClass` | `string` | - | Additional class name applied to the label element. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `text` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | Custom label node or render function receiving the normalized `percent` (`0–100`). |
| `children` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | Custom label or center content; a render function receives the normalized `{ percent }`. |

### Ref

`ref` (typed as `ProgressInstance`) points to the root `HTMLDivElement`.
