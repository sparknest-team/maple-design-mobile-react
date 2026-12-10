## 行 API

从 `@maple-design/ui-react/row` 导入 `Row` 及类型 `RowProps`、`RowGutter`、`RowAlign`、`RowJustify`、`RowInstance`，从 `@maple-design/ui-react/row/style` 导入样式。

### 属性

`Row` 根据实际挂载文档的视口计算响应式间距，并为每个子 `Col` 对应两侧各分配一半间距。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `gutter` | `number \| Partial<Record<Breakpoint, number>> \| [number \| Partial<Record<Breakpoint, number>>, number \| Partial<Record<Breakpoint, number>>]` | `[16, 16]` | 栅格间距（非负有限像素值）：传单一数值或响应式对象仅设置水平间距，传 `[水平, 垂直]` 二元组可为两轴分别设置数值或断点对象。 |
| `justify` | `'start' \| 'center' \| 'end' \| 'space-around' \| 'space-between'` | `'start'` | 主轴水平对齐方式。 |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'start'` | 交叉轴垂直对齐方式。 |
| `wrap` | `boolean` | `true` | 是否允许内部列自动换行。 |
| `div` | `boolean` | `false` | 启用后将当前 `Row` 及其直接 `Col` 子项切换为普通 `div` 渲染，不应用栅格类名与间距（嵌套子 `Row` 独立控制自身布局）。 |

### 响应式间距断点字段

在 `gutter` 的响应式断点对象中可按视口最小宽度配置间距：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `xs` | `number` | 视口宽度 `>= 0px` 时的像素间距。 |
| `sm` | `number` | 视口宽度 `>= 576px` 时的像素间距。 |
| `md` | `number` | 视口宽度 `>= 768px` 时的像素间距。 |
| `lg` | `number` | 视口宽度 `>= 992px` 时的像素间距。 |
| `xl` | `number` | 视口宽度 `>= 1200px` 时的像素间距。 |
| `xxl` | `number` | 视口宽度 `>= 1600px` 时的像素间距。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 栅格行子内容，通常放置 `Col` 组件。 |

### 实例引用

通过 `ref`（类型 `RowInstance`）获取行容器 `HTMLDivElement`。
