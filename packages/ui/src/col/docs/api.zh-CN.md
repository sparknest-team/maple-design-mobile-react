## 列 API

从 `@maple-design/ui-react/col` 导入 `Col`，从 `@maple-design/ui-react/col/style` 导入样式。

### 属性

位于 `Row` 内部的 `Col` 会根据外层行容器当前的 `gutter` 间距配置自动获得对应内边距。各响应式断点属性均接受列跨度数字或 `{ span, offset, order }` 描述对象，并由 CSS 媒体查询应用对应规则。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `span` | `number` | `24` | 在 24 列栅格中占用的列数；设为 `0` 时隐藏该列。 |
| `offset` | `number` | - | 栅格逻辑起点方向的间隔列数。 |
| `order` | `number` | - | Flex 布局下的视觉排列顺序（CSS `order`）。 |
| `flex` | `number \| string \| "initial" \| "auto" \| "none"` | - | 自定义弹性尺寸：数字表示弹性比例，也可传入 CSS 长度或 `flex` 简写字符串。 |
| `xs` | `number \| { span?: number; offset?: number; order?: number }` | - | `< 576px` 视口响应式栅格配置。 |
| `sm` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 576px` 视口响应式栅格配置。 |
| `md` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 768px` 视口响应式栅格配置。 |
| `lg` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 992px` 视口响应式栅格配置。 |
| `xl` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 1200px` 视口响应式栅格配置。 |
| `xxl` | `number \| { span?: number; offset?: number; order?: number }` | - | `>= 1600px` 视口响应式栅格配置。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 栅格列内部渲染的内容。 |

### 实例引用

`ref`（类型 `ColInstance`）指向栅格列根部原生 `HTMLDivElement`。
