## 骨架屏 API

从 `@maple-design/ui-react/skeleton` 导入 `Skeleton`（含 `Skeleton.Line`、`Skeleton.Shape`）、具名组件 `SkeletonLine`、`SkeletonShape` 及类型 `SkeletonProps`、`SkeletonLineProps`、`SkeletonShapeProps`、`SkeletonInstance`、`SkeletonLineInstance`、`SkeletonShapeInstance`，从 `@maple-design/ui-react/skeleton/style` 导入样式。

### Skeleton 属性

`loading` 为 `false` 时渲染 `children`。全屏占位使用固定定位，系统启用减少动态效果时自动停用闪烁动画。`Skeleton` 的 `ref`（类型 `SkeletonInstance`）指向根 `HTMLDivElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `loading` | `boolean` | `true` | 是否处于加载中并展示骨架占位；为 `false` 时展示 `children`。 |
| `animation` | `boolean` | `true` | 是否启用骨架流光闪动效果。 |
| `avatar` | `boolean` | `false` | 是否显示前置头像占位块。 |
| `avatarSize` | `number \| string` | - | 头像占位尺寸（支持像素数值或 CSS 长度）。 |
| `card` | `boolean` | `false` | 是否显示顶部卡片区域占位块。 |
| `cardHeight` | `number \| string` | - | 卡片占位高度（支持像素数值或 CSS 长度）。 |
| `title` | `boolean` | `false` | 是否显示标题行占位块。 |
| `titleWidth` | `number \| string` | - | 标题占位宽度（支持像素数值或 CSS 长度）。 |
| `rows` | `number \| string` | `3` | 正文段落占位行数（小数向下取整）。 |
| `rowsWidth` | `(number \| string)[]` | `[]` | 按行依次指定各正文占位行的宽度（支持像素数值或 CSS 长度）。 |
| `fullscreen` | `boolean` | `false` | 加载时是否启用覆盖视口的全屏骨架层（优先级高于 `template`）。 |
| `fullscreenZIndex` | `number \| string` | `100` | 全屏骨架层的 `z-index` 层级。 |

### Skeleton 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 数据就绪（`loading={false}`）后展示的实际业务内容。 |
| `template` | `ReactNode` | 加载时替换默认骨架结构的自定义占位模板（通常由 `Skeleton.Line` 与 `Skeleton.Shape` 组合）。 |

### SkeletonLine 属性

`SkeletonLine`（同 `Skeleton.Line`）用于组合自定义多行文本占位，`ref`（类型 `SkeletonLineInstance`）指向 `HTMLUListElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `rows` | `number` | `1` | 文本占位行数。 |
| `widths` | `(number \| string)[]` | `[]` | 各行宽度数组（支持像素数值或 CSS 长度）。 |
| `lineHeight` | `number` | `20` | 单行占位高度（px）。 |
| `lineSpacing` | `number` | `15` | 相邻占位行之间的垂直间距（px）。 |

### SkeletonShape 属性

`SkeletonShape`（同 `Skeleton.Shape`）用于组合图形或头像占位，`ref`（类型 `SkeletonShapeInstance`）指向 `HTMLDivElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `shape` | `'square' \| 'circle'` | `'square'` | 占位图形形状：方形或圆形。 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 占位图形预设尺寸档位。 |
