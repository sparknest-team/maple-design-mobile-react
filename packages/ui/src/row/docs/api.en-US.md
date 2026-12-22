## API

Import `Row` along with `RowProps`, `RowGutter`, `RowAlign`, `RowJustify` and `RowInstance` from `@maple-design/ui-react/row`, and load its stylesheet from `@maple-design/ui-react/row/style`.

### Row Props

`Row` evaluates responsive gutters against its mounting document's viewport and applies half of the resolved gutter to each side of every `Col`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `gutter` | Finite nonnegative pixel spacing: a single number or breakpoint object configures horizontal gap only, while a `[horizontal, vertical]` tuple configures each axis independently. | `number \| Partial<Record<Breakpoint, number>> \| [number \| Partial<Record<Breakpoint, number>>, number \| Partial<Record<Breakpoint, number>>]` | `[16, 16]` |
| `justify` | Main-axis alignment. | `'start' \| 'center' \| 'end' \| 'space-around' \| 'space-between'` | `'start'` |
| `align` | Cross-axis alignment. | `'start' \| 'center' \| 'end' \| 'stretch'` | `'start'` |
| `wrap` | Allows columns to wrap onto multiple lines. | `boolean` | `true` |
| `div` | Renders this `Row` and its `Col` children as plain `div` elements without grid classes or gutter spacing (nested `Row` instances control their own layout). | `boolean` | `false` |

### Row Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Row children, typically `Col` elements. |

### Row Methods

`ref` (typed as `RowInstance`) points to the rendered `HTMLDivElement`.

## Types

```ts
import {
  Row,
  type RowAlign,
  type RowGutter,
  type RowInstance,
  type RowJustify,
  type RowProps,
} from '@maple-design/ui-react'
```

### RowGutter

Keys supported inside a responsive `gutter` object by minimum viewport width:

| Key | Type | Description |
| --- | --- | --- |
| `xs` | `number` | Pixel gap at viewport widths `>= 0px`. |
| `sm` | `number` | Pixel gap at viewport widths `>= 576px`. |
| `md` | `number` | Pixel gap at viewport widths `>= 768px`. |
| `lg` | `number` | Pixel gap at viewport widths `>= 992px`. |
| `xl` | `number` | Pixel gap at viewport widths `>= 1200px`. |
| `xxl` | `number` | Pixel gap at viewport widths `>= 1600px`. |

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
