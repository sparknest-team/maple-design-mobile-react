## 徽标 API

从 `@maple-design/ui-react/badge` 导入 `Badge`，从 `@maple-design/ui-react/badge/style` 导入样式。

### 属性

省略 `content` 时默认展示圆点角标；未提供 `children` 且未提供 `description` 时，单独使用的角标自动采用行内（`inline`）布局。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `string \| number` | - | 角标展示的数值或文本；省略时默认渲染为圆点。 |
| `dot` | `boolean` | `false` | 是否强制以圆点样式展示角标。 |
| `max` | `number` | `99` | 数字角标的封顶上限，超出时显示为 `{max}+`；设为 `0` 时不限制上限。 |
| `show` | `boolean` | `true` | 控制角标整体是否显示。 |
| `showZero` | `boolean` | `false` | 当 `content` 为数字 `0` 时是否仍然显示角标。 |
| `description` | `string` | - | 未传入 `children` 时作为被包裹宿主的说明文本。 |
| `mode` | `"floating" \| "inline"` | `"floating"` | 布局模式（悬浮在宿主角落或与宿主行内并排）；无宿主内容时固定为行内。 |
| `position` | `"top-right" \| "top-left" \| "bottom-right" \| "bottom-left" \| "left" \| "right"` | `"top-right"` | 悬浮模式（`floating`）下角标的停靠方位。 |
| `inlinePosition` | `"start" \| "end"` | `"end"` | 行内模式（`inline`）下角标相对于宿主文本的排列方位。 |
| `offsetX` | `number` | `0` | 悬浮模式下角标的水平偏移量（单位 px）。 |
| `offsetY` | `number` | `0` | 角标的垂直偏移量（单位 px）。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 角标尺寸。 |
| `status` | `"info" \| "success" \| "warning" \| "danger" \| "default"` | `"danger"` | 角标语义颜色状态。 |
| `variant` | `"default" \| "outline" \| "tonal"` | `"default"` | 角标外观变体（实心填充、描边或浅底半透明）。 |
| `color` | `string` | - | 自定义角标背景色（`outline` 变体下为边框与默认文字色，`tonal` 变体下自动派生半透明浅底与文字色）。 |
| `textColor` | `string` | - | 自定义角标内部文字颜色。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `badgeContent` | `ReactNode` | 自定义角标指示器节点，传入时替代默认数值或圆点内容。 |
| `children` | `ReactNode` | 角标依附的主体宿主元素，优先级高于 `description`。 |

### 实例引用

`ref`（类型 `BadgeInstance`）指向徽标外层原生 `HTMLSpanElement`。
