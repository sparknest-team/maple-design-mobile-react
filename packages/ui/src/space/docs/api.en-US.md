## Space API

Import `Space` along with `SpaceProps`, `SpaceSize`, `SpaceDirection`, `SpaceAlign`, `SpaceJustify` and `SpaceInstance` from `@maple-design/ui-react/space`, and load its stylesheet from `@maple-design/ui-react/space/style`.

### Props

Native reading direction (LTR / RTL) determines how a horizontal row (`direction="row"`) starts.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string \| [number \| string, number \| string]` | `'md'` | Gap size: accepts a named preset, a pixel number, a CSS length, or a `[rowGap, columnGap]` pair. |
| `direction` | `'row' \| 'column'` | `'row'` | Main-axis arrangement direction. |
| `align` | `SpaceAlign` | `'center'` in rows, `'stretch'` in columns | Cross-axis alignment. |
| `justify` | `SpaceJustify` | `'flex-start'` | Main-axis alignment. |
| `wrap` | `boolean` | `false` | Allows items to wrap onto additional lines. |
| `block` | `boolean` | `true` | Fills available width as a block container; set `false` for inline layout. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped items rendered inside the container. |
| `split` | `ReactNode` | Separator node inserted between consecutive non-empty items (the last item has no trailing separator). |

### Ref

`ref` (typed as `SpaceInstance`) points to the outer wrapper `HTMLDivElement`.
