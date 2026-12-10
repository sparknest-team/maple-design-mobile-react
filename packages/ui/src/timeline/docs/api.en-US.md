## Timeline API

Import `Timeline` (with `Timeline.Item`), named export `TimelineItem`, and types `TimelineProps`, `TimelineItemProps`, `TimelineInstance`, `TimelineItemInstance` from `@maple-design/ui-react/timeline`, and load its stylesheet from `@maple-design/ui-react/timeline/style`.

### Timeline Props

`Timeline`'s `ref` (typed as `TimelineInstance`) points to the root list `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Main-axis orientation of the timeline. |
| `mode` | `'left' \| 'right' \| 'top' \| 'bottom' \| 'alternate'` | `'left'` | Places item content on one side of the axis or alternates sides. |
| `reverse` | `boolean` | `false` | Visually reverses the display order of timeline items. |
| `labelPosition` | `'same' \| 'relative'` | `'same'` | Places item `label` content on the same side as body content or across the axis. |
| `pending` | `boolean \| string` | - | Appends a trailing pending item, optionally supplying its text string. |

### Timeline Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Timeline.Item` (or `TimelineItem`) elements. |
| `pendingContent` | `ReactNode` | Custom body content for the trailing `pending` item. |
| `dot` | `ReactNode` | Custom indicator replacing the default spinner dot on the `pending` item. |

### TimelineItem Props

`Timeline.Item` (`TimelineItem`) represents one event along the timeline. Its `ref` (typed as `TimelineItemInstance`) points to the item `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dotColor` | `string` | - | Custom dot color (sets background on `'solid'` dots and border color on `'hollow'` dots). |
| `dotType` | `'solid' \| 'hollow'` | `'solid'` | Built-in dot indicator style. |
| `lineColor` | `string` | - | Custom color for the connecting line segment. |
| `lineType` | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` | Border line style for the connecting line segment. |
| `contentPlacement` | `'left' \| 'right' \| 'top' \| 'bottom'` | - | Overrides the content side for this item in `mode="alternate"` (`'left' \| 'right'` when vertical, `'top' \| 'bottom'` when horizontal). |

### TimelineItem Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Event body content. |
| `label` | `ReactNode` | Timestamp or concise item label. |
| `dot` | `ReactNode` | Custom dot or icon node placed on the axis. |
