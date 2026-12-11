## ProgressGroup API

从 `@maple-design/ui-react/progress-group` 导入 `ProgressGroup`、`ProgressGroupProps`、`ProgressGroupItem` 和 `ProgressGroupInstance`。样式入口为 `@maple-design/ui-react/progress-group/style`。

### 属性

可通过 `ariaLabel`、`aria-label` 或 `aria-labelledby` 为进度组提供无障碍名称，各可见分段使用对应数据项的 `label`。`ProgressGroupItem` 支持 `label`、`value`、`color`、`icon`、`slot`、`class` 和 `tip`；逐段绘制在容量 `max` 内裁切，而图例与说明保留每项原始逻辑值。悬停或聚焦可见分段时可显示提示框，按 Escape 可关闭提示框。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `readonly ProgressGroupItem[]` | `[]` | 分段数据项列表。 |
| `max` | `number` | `100` | 进度组总容量上限。 |
| `mode` | `'line' \| 'circle'` | `'line'` | 展示形态：条形分段或圆环分段。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | `line` 模式下的排列方向。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 条形分段厚度与图例尺寸档位。 |
| `circleSize` | `number \| string` | `120` | `circle` 模式下的圆环外径尺寸。 |
| `strokeWidth` | `number` | `8` | `circle` 模式下的圆环描边宽度。 |
| `color` | `string` | - | 进度组默认颜色；单个分段的 `item.color` 优先。 |
| `showText` | `boolean` | `false` | 是否显示汇总总量文本。 |
| `tooltip` | `boolean` | `true` | 悬停或键盘聚焦可见分段时是否展示浮动提示。 |
| `ariaLabel` | `string` | - | 进度组根容器的无障碍标签文本。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderText` | `(scope: { percent: number; value: number; max: number }) => ReactNode` | 自定义总量文本内容，其中汇总展示的 `percent` 上限封顶为 `100`。 |
| `renderTooltip` | `(scope: { item: VisibleSegment; index: number; percent: number }) => ReactNode` | 自定义分段浮动提示内容，其中 `item` 同时包含绘制占比 `displayPercent` 与偏移 `offset`。 |
| `slots` | `Readonly<Record<string, ((scope: { item: NormalizedItem; index: number; percent: number }) => ReactNode) \| undefined>>` | 自定义整个图例项或其 `leading`、`label`、`trailing` 局部区域；默认键名为 `'item'`，也可通过数据项 `item.slot` 指定自定义键名。 |

### 实例引用

通过 `ref`（类型 `ProgressGroupInstance`）获取进度组根节点 `HTMLDivElement`。
