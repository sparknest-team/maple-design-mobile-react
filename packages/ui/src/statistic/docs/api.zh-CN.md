## Statistic API

从 `@maple-design/ui-react/statistic` 导入 `Statistic`、`StatisticProps` 和 `StatisticInstance`。样式入口为 `@maple-design/ui-react/statistic/style`。

### 属性

数值增长动画开启后，将 `start` 设为 `false` 会暂停动画，重新设回 `true` 会从当前配置的起点重播；动画执行期间调整 `precision` 等小数格式会保留当前动画进度。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number \| string \| Date` | - | 展示的统计数值、文本或 `Date` 对象；未提供时使用 `children` 或 `placeholder`。 |
| `format` | `string` | `'HH:mm:ss'` | `value` 为 `Date` 对象时的日期时间格式化模板。 |
| `placeholder` | `string` | - | 未提供 `value` 与 `children` 时的空值占位文本。 |
| `precision` | `number` | `0` | 数值小数保留位数（`0–100` 的整数）。 |
| `showGroupSeparator` | `boolean` | `false` | 是否启用千分位数字分组分隔符。 |
| `separator` | `string` | - | 自定义数字分组分隔符（需同时开启 `showGroupSeparator` 生效）。 |
| `tabularNums` | `boolean` | `false` | 是否启用等宽数字排版（`tabular-nums`）。 |
| `animation` | `boolean` | `false` | 是否开启数值滚动过渡动画。 |
| `animationDuration` | `number` | `2000` | 数值动画持续毫秒数（有限非负数）。 |
| `valueFrom` | `number` | `undefined` | 数值动画的起始数值。 |
| `start` | `boolean` | `true` | 控制数值动画开始或暂停；从 `false` 切回 `true` 时从起点重播。 |
| `valueStyle` | `CSSProperties` | - | 应用于统计数值主体的内联样式。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 统计数值上方的标题内容。 |
| `prefix` | `ReactNode` | 统计数值前方的单位或图标节点。 |
| `suffix` | `ReactNode` | 统计数值后方的单位或趋势标记节点。 |
| `extra` | `ReactNode` | 附加说明或底部扩展内容。 |
| `children` | `ReactNode` | 未提供 `value` 时展示的自定义主体内容。 |

### 实例引用

通过 `ref`（类型 `StatisticInstance`）获取根节点 `HTMLDivElement`。
