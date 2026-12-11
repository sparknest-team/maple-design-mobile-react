## Section API

Import `Section`, `SectionProps` and `SectionInstance` from `@maple-design/ui-react/section`, and load its stylesheet from `@maple-design/ui-react/section/style`.

### Props

`Section` automatically wires its heading and description to the `<section>` landmark's accessible name (`aria-labelledby`) and description (`aria-describedby`). When placed inside an inline `Form`, children inside `Section` retain the inline field layout.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | - | Root DOM `id`, also used to derive heading and description element IDs. |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `4` | Semantic HTML heading level (`h1` through `h6`). |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Spacing and typography size scale. |
| `variant` | `'heading-line' \| 'plain' \| 'tonal' \| 'outline'` | `'heading-line'` | Visual surface and header divider variant. |
| `status` | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - | Semantic accent status for the section and marker. |
| `showMarker` | `boolean` | `false` | Displays an accent marker bar. |
| `markerPlacement` | `'title' \| 'section'` | `'title'` | Places the marker beside the heading or along the full section edge. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Section heading content. |
| `description` | `ReactNode` | Supporting description rendered beneath the heading. |
| `extra` | `ReactNode` | Optional trailing actions on the heading row. |
| `children` | `ReactNode` | Main body content of the section. |

### Ref

`ref` (typed as `SectionInstance`) points to the native `<section>` `HTMLElement`.
