## Divider API

Import `Divider` from `@maple-design/ui-react/divider` and its stylesheet from `@maple-design/ui-react/divider/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Axis orientation of the divider. |
| `description` | `string` | - | Plain-text label rendered inside the divider; non-empty `children` takes precedence. |
| `textAlign` | `"start" \| "center" \| "end"` | `"center"` | Alignment of inline label content along the divider. |
| `inset` | `DividerSize` | - | Inset along the line axis; accepts a size preset (`xs`–`xl`), numeric/CSS length, or `[start, end]` pair. |
| `spacing` | `DividerSize` | `"md"` | Margin spacing perpendicular to the line; accepts a size preset (`xs`–`xl`), numeric/CSS length, or `[start, end]` pair. |
| `type` | `"solid" \| "dashed" \| "dotted" \| "double"` | `"solid"` | Stroke line style. |
| `hairline` | `boolean` | `false` | Uses the theme's hairline width instead of `thickness`. |
| `thickness` | `number` | - | Custom stroke thickness in pixels (`>= 1` when `hairline` is `false`). |
| `color` | `string` | - | Custom line color. |
| `opacity` | `number` | - | Opacity of the divider (`0`–`1`). |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom inline label content taking precedence over `description`. |

### Ref

`ref` (`DividerInstance`) forwards to the root native `HTMLDivElement`.
