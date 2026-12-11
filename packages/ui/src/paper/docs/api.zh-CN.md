## Paper API

从 `@maple-design/ui-react/paper` 导入 `Paper`、`PaperProps`、`PaperInstance`，从 `@maple-design/ui-react/paper/style` 导入样式。`Paper` 用原生 `div` 承载表面内容并透传其余根节点属性。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `bordered` | `boolean` | `false` | 是否显示边框，与阴影设置相互独立。 |
| `elevation` | `boolean \| number` | `false` | 阴影层级：`false` 关闭阴影，`true` 对应第 `2` 级，数字四舍五入后限制在 `0–24` 级。 |
| `width` | `number \| string` | - | 表面宽度；非负数字或纯数字字符串按 `px` 处理，也支持其他 CSS 长度与表达式，可用行内 `style` 覆盖。 |
| `height` | `number \| string` | - | 表面高度；非负数字或纯数字字符串按 `px` 处理，也支持其他 CSS 长度与表达式，可用行内 `style` 覆盖。 |
| `radius` | `number \| string` | - | 圆角大小；非负数字或纯数字字符串按 `px` 处理，也支持其他 CSS 长度与表达式，优先级高于 `round`。 |
| `round` | `boolean` | `false` | 将圆角设为 `50%`（等宽等高时呈圆形）；显式设置的 `radius` 优先。 |
| `inline` | `boolean` | `false` | 是否切换为 `inline-flex` 行内表面布局。 |
| `ripple` | `boolean` | `false` | 是否启用点击水波纹视觉反馈；不会自动赋予按钮键盘语义。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 放置在表面内的内容；需要键盘可访问操作时，请在内部使用原生 `<button>`。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 表面自身或其 DOM 后代被点击时触发，接收 React 鼠标事件。 |

### 实例引用

通过 `ref`（类型 `PaperInstance`）获取根节点 `HTMLDivElement`。
