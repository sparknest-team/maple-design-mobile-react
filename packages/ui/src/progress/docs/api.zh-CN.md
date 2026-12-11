## Progress API

从 `@maple-design/ui-react/progress` 导入 `Progress`、`ProgressProps` 和 `ProgressInstance`。样式入口为 `@maple-design/ui-react/progress/style`。请通过原生 `aria-label` 或 `aria-labelledby` 为进度条提供无障碍名称。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `percent` | `number \| string` | `0` | 当前进度百分比，接收数字或纯数值字符串并规范化到 `0–100`；非法值按 `0` 处理。 |
| `mode` | `'line' \| 'circle'` | `'line'` | 进度条形态：线形条或环形。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string` | - | 预设尺寸或自定义 CSS 长度；自定义尺寸在 `line` 模式下控制线条厚度，在 `circle` 模式下控制圆环直径。 |
| `strokeWidth` | `number \| string` | - | 显式覆盖进度线条或圆环描边厚度。 |
| `steps` | `number` | `0` | 线形进度条分段数量；大于 `0` 时按分段块渲染。 |
| `animation` | `boolean` | `false` | 是否开启确定进度的扫光动效。 |
| `indeterminate` | `boolean` | `false` | 是否启用不确定进度循环动画；开启后不对外报告当前具体百分比值。 |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 语义状态配色；确定进度达到 `100` 且 `status` 为 `'default'` 时自动展示成功态样式。 |
| `rotate` | `number` | `0` | 环形进度条起点的附加旋转角度（度）。 |
| `color` | `string \| Record<string, string>` | - | 前景进度条颜色，支持单一颜色值或渐变色标对象。 |
| `track` | `boolean` | `true` | 是否显示底层背景轨道。 |
| `trackColor` | `string` | - | 背景轨道自定义颜色。 |
| `bufferColor` | `string \| Record<string, string>` | - | 线形模式的缓冲层颜色，支持纯色或渐变色标对象。 |
| `showText` | `boolean` | `true` | 是否显示进度文字或状态标签区域。 |
| `textClass` | `string` | - | 进度文本容器的附加类名。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `text` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | 自定义进度标签节点或渲染函数，回调接收规范化后的 `percent`（`0–100`）。 |
| `children` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | 自定义进度文本或中心内容，渲染函数同样接收规范化后的 `{ percent }`。 |

### 实例引用

通过 `ref`（类型 `ProgressInstance`）获取进度条根节点 `HTMLDivElement`。
