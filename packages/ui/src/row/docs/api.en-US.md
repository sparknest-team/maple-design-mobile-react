## Row API

Import `Row` along with `RowProps`, `RowGutter`, `RowAlign`, `RowJustify` and `RowInstance` from `@maple-design/ui-react/row`, and load its stylesheet from `@maple-design/ui-react/row/style`.

### Props

`Row` evaluates responsive gutters against its mounting document's viewport and applies half of the resolved gutter to each side of every `Col`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `gutter` | `number \| Partial<Record<Breakpoint, number>> \| [number \| Partial<Record<Breakpoint, number>>, number \| Partial<Record<Breakpoint, number>>]` | `[16, 16]` | Finite nonnegative pixel spacing: a single number or breakpoint object configures horizontal gap only, while a `[horizontal, vertical]` tuple configures each axis independently. |
| `justify` | `'start' \| 'center' \| 'end' \| 'space-around' \| 'space-between'` | `'start'` | Main-axis alignment. |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'start'` | Cross-axis alignment. |
| `wrap` | `boolean` | `true` | Allows columns to wrap onto multiple lines. |
| `div` | `boolean` | `false` | Renders this `Row` and its `Col` children as plain `div` elements without grid classes or gutter spacing (nested `Row` instances control their own layout). |

### Responsive Gutter Breakpoint Keys

Keys supported inside a responsive `gutter` object by minimum viewport width:

| Key | Type | Description |
| --- | --- | --- |
| `xs` | `number` | Pixel gap at viewport widths `>= 0px`. |
| `sm` | `number` | Pixel gap at viewport widths `>= 576px`. |
| `md` | `number` | Pixel gap at viewport widths `>= 768px`. |
| `lg` | `number` | Pixel gap at viewport widths `>= 992px`. |
| `xl` | `number` | Pixel gap at viewport widths `>= 1200px`. |
| `xxl` | `number` | Pixel gap at viewport widths `>= 1600px`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Row children, typically `Col` elements. |

### Ref

`ref` (typed as `RowInstance`) points to the rendered `HTMLDivElement`.
