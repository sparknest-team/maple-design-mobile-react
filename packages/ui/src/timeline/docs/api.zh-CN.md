## 时间线 API

从 `@maple-design/ui-react/timeline` 导入 `Timeline`（含 `Timeline.Item`）、具名组件 `TimelineItem` 及类型 `TimelineProps`、`TimelineItemProps`、`TimelineInstance`、`TimelineItemInstance`，从 `@maple-design/ui-react/timeline/style` 导入样式。

### Timeline 属性

`Timeline` 的 `ref`（类型 `TimelineInstance`）指向列表根 `HTMLDivElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | 时间线主轴排列方向：纵向或横向。 |
| `mode` | `'left' \| 'right' \| 'top' \| 'bottom' \| 'alternate'` | `'left'` | 节点内容相对于轴线的分布模式（单侧或交替两侧分布）。 |
| `reverse` | `boolean` | `false` | 是否反转节点的视觉展示顺序。 |
| `labelPosition` | `'same' \| 'relative'` | `'same'` | 节点 `label` 标签与正文同侧展示或放置在轴线相对侧。 |
| `pending` | `boolean \| string` | - | 是否在末尾追加待处理节点，传入字符串时同时作为待处理节点的默认说明文案。 |

### Timeline 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `Timeline.Item`（或 `TimelineItem`）时间线节点列表。 |
| `pendingContent` | `ReactNode` | 自定义 `pending` 待处理节点展示的内容。 |
| `dot` | `ReactNode` | 自定义 `pending` 待处理节点使用的图标，替换默认的等待加载图标。 |

### TimelineItem 属性

`Timeline.Item`（同 `TimelineItem`）表示单个时间线事件节点，`ref`（类型 `TimelineItemInstance`）指向该节点根 `HTMLDivElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `dotColor` | `string` | - | 节点圆点自定义颜色（实心圆点作用于背景色，空心圆点作用于边框色）。 |
| `dotType` | `'solid' \| 'hollow'` | `'solid'` | 默认圆点形状：实心或空心。 |
| `lineColor` | `string` | - | 当前节点延伸连接线的自定义颜色。 |
| `lineType` | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` | 当前节点延伸连接线的边框线型。 |
| `contentPlacement` | `'left' \| 'right' \| 'top' \| 'bottom'` | - | 在父级 `mode="alternate"` 交替模式下单独覆盖当前节点内容所在侧（纵向用 `'left' \| 'right'`，横向用 `'top' \| 'bottom'`）。 |

### TimelineItem 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 时间线节点事件正文内容。 |
| `label` | `ReactNode` | 节点时间戳或简短说明标签。 |
| `dot` | `ReactNode` | 自定义当前节点轴线上的图标或标记节点。 |
