## 空状态 API

从 `@maple-design/ui-react/empty` 导入 `Empty`，从 `@maple-design/ui-react/empty/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `description` | `string` | - | 空状态描述文本；未传且无 `children` 时使用当前组件库语言包的默认空态文案。 |
| `showDescription` | `boolean` | `true` | 是否显示描述区域。 |
| `imageUrl` | `string` | - | 空状态图片地址（传入自定义 `image` 节点时以 `image` 为准）。 |
| `alt` | `string` | `""` | `imageUrl` 图片的替代文本。 |
| `imageSize` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number \| string` | `"md"` | 图像区域尺寸，接受预设尺寸名、像素数字或 CSS 长度字符串。 |
| `showIcon` | `boolean` | `true` | 是否显示图像/图标区域。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `image` | `ReactNode` | 自定义图像或插画节点，优先级高于 `imageUrl` 与默认图标。 |
| `children` | `ReactNode` | 自定义富文本描述内容，优先级高于 `description`。 |
| `extra` | `ReactNode` | 底部后续操作区（如刷新列表、清除筛选按钮）；隐藏描述或图标时仍保持渲染可用。 |

### 实例引用

`ref`（类型 `EmptyInstance`）指向空状态根部原生 `HTMLDivElement`。
