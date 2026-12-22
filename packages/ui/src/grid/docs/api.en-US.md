## API

Import `Grid` and `GridItem` (or `Grid.Item`) from `@maple-design/ui-react/grid`, and its stylesheet from `@maple-design/ui-react/grid/style`.

### Grid Props

`ResponsiveValue` objects accept breakpoint keys `xs` (`>= 0px`), `sm` (`>= 576px`), `md` (`>= 768px`), `lg` (`>= 992px`), `xl` (`>= 1200px`), and `xxl` (`>= 1600px`). `Grid` observes the viewport width of the document in which it is mounted and selects the highest matching breakpoint with a defined value.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `cols` | Number of grid columns (number or responsive breakpoint map). | `number \| Partial<Record<Breakpoint, number>>` | `24` |
| `colGap` | Horizontal column gap in pixels (number or responsive breakpoint map). | `number \| Partial<Record<Breakpoint, number>>` | `0` |
| `rowGap` | Vertical row gap in pixels (number or responsive breakpoint map). | `number \| Partial<Record<Breakpoint, number>>` | `0` |
| `collapsed` | Collapses visible items in display order to `collapsedRows`, reserving space for `suffix` items. | `boolean` | `false` |
| `collapsedRows` | Maximum number of visible rows when `collapsed` is `true`. | `number` | `1` |

### Grid Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Grid.Item` children. |

### Grid Methods

`ref` (`GridInstance`) forwards to the grid container's root native `HTMLDivElement`.

### GridItem Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `span` | Column span occupied by the item (number or responsive map); a span of `0` hides the item. | `number \| Partial<Record<Breakpoint, number>>` | `1` |
| `offset` | Leading column offset (number or responsive map). | `number \| Partial<Record<Breakpoint, number>>` | `0` |
| `suffix` | Anchors the item to the trailing end of the row and reserves its space when `collapsed` is active. | `boolean` | `false` |

### GridItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { overflow: boolean }) => ReactNode)` | Item content or render function receiving `{ overflow }` indicating whether any sibling items were hidden by collapsing. |

### GridItem Methods

`ref` (`GridItemInstance`) forwards to the item's root native `HTMLDivElement`.

## Types

```ts
import {
  GridItem,
  Grid,
  type GridInstance,
  type GridItemData,
  type GridItemInstance,
  type GridItemProps,
  type GridProps,
  type ResponsiveValue,
} from '@maple-design/ui-react'
```

```ts
export type GridInstance = HTMLDivElement
export type GridItemInstance = HTMLDivElement
export type ResponsiveValue = Partial<Record<Breakpoint, number>>
```

Import `Row` and `Col` from `@maple-design/ui-react` or their respective subentries; use `Grid.Item` (or `GridItem`) for children of `Grid`.

## Numeric values and collapse budgeting

Numeric inputs must be finite (`Number.isFinite`). Finite values follow the standard normalization rules: `cols` rounds down with a minimum of `1`; `collapsedRows` rounds down with a minimum of `1`; negative `colGap`, `rowGap`, and `offset` values clamp to `0`; nonpositive `span` values hide the item. Non-finite or malformed inputs fall back to each prop's default: `cols = 24`, `collapsedRows = 1`, `span = 1`, and gaps/`offset = 0`. Responsive objects accept only the six breakpoints (`xs`, `sm`, `md`, `lg`, `xl`, `xxl`) and keep valid finite fields, treating `undefined` as omitted; development builds emit runtime prop validation warnings for invalid inputs.

Collapse budgeting (`collapsed` with `collapsedRows`) follows actual DOM order. `suffix` items may appear first, in the middle, or last, and budgeting never reorders content nodes. A suffix item anchors to the logical end of its row, so subsequent ordinary items may wrap to the next row. Ordinary items keep the longest fitting continuous prefix while every `suffix` item remains visible; if `suffix` items alone exceed `collapsedRows`, keeping them visible takes precedence over capping total rows. Visual grid placement does not alter DOM order, keyboard focus order, or assistive technology reading order.

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
