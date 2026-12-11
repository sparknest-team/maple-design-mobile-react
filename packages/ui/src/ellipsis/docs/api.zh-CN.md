## 省略 API

从 `@maple-design/ui-react/ellipsis` 导入 `Ellipsis`，从 `@maple-design/ui-react/ellipsis/style` 导入样式。

### 属性

提示气泡展示内容依次优先读取 `tooltipContent`、`tooltip.content`，最后回退为原始 `children`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `lineClamp` | `number \| string` | - | 最大显示行数（不小于 `1` 的有限数值）；省略时默认为单行文本截断省略。 |
| `expandTrigger` | `"click"` | - | 设为 `"click"` 时允许通过鼠标点击、键盘 `Enter` 或空格键切换展开与收起。 |
| `expand` | `boolean` | - | 受控控制文本是否完全展开。 |
| `defaultExpand` | `boolean` | `false` | 非受控模式下的初始展开状态。 |
| `tooltip` | `boolean \| Omit<TooltipProps, "children">` | `true` | 是否启用完整文本提示气泡，传入 `false` 关闭，或传入 `Tooltip` 配置对象。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 需要进行省略截断展示的文本或节点内容。 |
| `tooltipContent` | `ReactNode` | 自定义提示气泡中展示的内容，优先级高于 `tooltip.content` 与 `children`。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onExpandChange` | `(expanded: boolean) => void` | `expandTrigger="click"` 触发切换时调用，接收请求的目标展开状态。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击省略容器时触发；调用 `event.preventDefault()` 可阻止内置展开状态切换。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 按键按下时触发；调用 `event.preventDefault()` 可阻止 `Enter` 或空格触发的切换。 |

### 实例引用

`ref`（类型 `EllipsisInstance`）指向省略容器根部原生 `HTMLDivElement`。
