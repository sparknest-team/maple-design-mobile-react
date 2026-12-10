## API

通过 `@maple-design/ui-react/form-details` 导入 `FormDetails`、`FormDetailsProps` 和 `FormDetailsInstance`。加载 `@maple-design/ui-react/form-details/style` 使用组件样式。

正在执行离场过渡动画的内容会立即向辅助技术隐藏，且可交互的辅助内容在退场期间自动置为 `inert` 不可操作；当所有内容清空并完成退出过渡后，根 DOM 节点会自动卸载移除。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `errorMessage` | `string` | `""` | 错误反馈消息文本，渲染时自动带有无障碍 `alert` 播报语义。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `extraMessage` | `ReactNode` | 附加辅助提示内容；当同时传入 `children` 时以 `children` 为准。 |
| `children` | `ReactNode` | 自定义附加辅助提示内容，优先级高于 `extraMessage`。 |

### 实例引用

`ref`（类型 `FormDetailsInstance`）在根节点挂载期间指向原生 `HTMLDivElement`；内容清空并完成退场卸载后为 `null`。
