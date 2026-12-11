## Grid API

Import `Grid` and `GridItem` (or `Grid.Item`) from `@maple-design/ui-react/grid`, and its stylesheet from `@maple-design/ui-react/grid/style`.

### Grid Props

`ResponsiveValue` objects accept breakpoint keys `xs` (`>= 0px`), `sm` (`>= 576px`), `md` (`>= 768px`), `lg` (`>= 992px`), `xl` (`>= 1200px`), and `xxl` (`>= 1600px`). `Grid` observes the viewport width of the document in which it is mounted and selects the highest matching breakpoint with a defined value.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cols` | `number \| Partial<Record<Breakpoint, number>>` | `24` | Number of grid columns (number or responsive breakpoint map). |
| `colGap` | `number \| Partial<Record<Breakpoint, number>>` | `0` | Horizontal column gap in pixels (number or responsive breakpoint map). |
| `rowGap` | `number \| Partial<Record<Breakpoint, number>>` | `0` | Vertical row gap in pixels (number or responsive breakpoint map). |
| `collapsed` | `boolean` | `false` | Collapses visible items in display order to `collapsedRows`, reserving space for `suffix` items. |
| `collapsedRows` | `number` | `1` | Maximum number of visible rows when `collapsed` is `true`. |

### Grid Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Grid.Item` children. |

### Grid Ref

`ref` (`GridInstance`) forwards to the grid container's root native `HTMLDivElement`.

### Grid.Item Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `span` | `number \| Partial<Record<Breakpoint, number>>` | `1` | Column span occupied by the item (number or responsive map); a span of `0` hides the item. |
| `offset` | `number \| Partial<Record<Breakpoint, number>>` | `0` | Leading column offset (number or responsive map). |
| `suffix` | `boolean` | `false` | Anchors the item to the trailing end of the row and reserves its space when `collapsed` is active. |

### Grid.Item Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { overflow: boolean }) => ReactNode)` | Item content or render function receiving `{ overflow }` indicating whether any sibling items were hidden by collapsing. |

### Grid.Item Ref

`ref` (`GridItemInstance`) forwards to the item's root native `HTMLDivElement`.
