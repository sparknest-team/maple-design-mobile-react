## 分隔线 API

从 `@maple-design/ui-react/divider` 导入 `Divider`，从 `@maple-design/ui-react/divider/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | 分隔线延展方向（横向或纵向）。 |
| `description` | `string` | - | 分隔线内嵌的纯文本说明；传入非空 `children` 时以 `children` 为准。 |
| `textAlign` | `"start" \| "center" \| "end"` | `"center"` | 内嵌文字或内容沿分隔线的位置对齐方式。 |
| `inset` | `DividerSize` | - | 沿分隔线延伸方向起止两端的内缩距离，接受尺寸预设（`xs`–`xl`）、数字、CSS 长度或 `[起点, 终点]` 二元组。 |
| `spacing` | `DividerSize` | `"md"` | 分隔线垂直两侧的外边距，接受尺寸预设（`xs`–`xl`）、数字、CSS 长度或 `[前侧, 后侧]` 二元组。 |
| `type` | `"solid" \| "dashed" \| "dotted" \| "double"` | `"solid"` | 线条描边线型。 |
| `hairline` | `boolean` | `false` | 是否启用主题细线（hairline）宽度；开启时忽略自定义 `thickness`。 |
| `thickness` | `number` | - | 自定义线条粗细（单位 px，需为不小于 `1` 的有限数值，未开启 `hairline` 时生效）。 |
| `color` | `string` | - | 自定义分隔线颜色。 |
| `opacity` | `number` | - | 分隔线不透明度（`0`–`1`）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义分隔线内嵌内容，优先级高于 `description`。 |

### 实例引用

`ref`（类型 `DividerInstance`）指向分隔线根部原生 `HTMLDivElement`。
