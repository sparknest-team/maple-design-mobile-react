## API

从 `@maple-design/ui-react/col` 导入 `Col`，从 `@maple-design/ui-react/col/style` 导入样式。

### Col Props

位于 `Row` 内部的 `Col` 会根据外层行容器当前的 `gutter` 间距配置自动获得对应内边距。各响应式断点属性均接受列跨度数字或 `{ span, offset, order }` 描述对象，并由 CSS 媒体查询应用对应规则。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `span` | 在 24 列栅格中占用的列数；设为 `0` 时隐藏该列。 | `number` | `24` |
| `offset` | 栅格逻辑起点方向的间隔列数。 | `number` | - |
| `order` | Flex 布局下的视觉排列顺序（CSS `order`）。 | `number` | - |
| `flex` | 自定义弹性尺寸：数字表示弹性比例，也可传入 CSS 长度或 `flex` 简写字符串。 | `number \| string \| "initial" \| "auto" \| "none"` | - |
| `xs` | `< 576px` 视口响应式栅格配置。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `sm` | `>= 576px` 视口响应式栅格配置。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `md` | `>= 768px` 视口响应式栅格配置。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `lg` | `>= 992px` 视口响应式栅格配置。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `xl` | `>= 1200px` 视口响应式栅格配置。 | `number \| { span?: number; offset?: number; order?: number }` | - |
| `xxl` | `>= 1600px` 视口响应式栅格配置。 | `number \| { span?: number; offset?: number; order?: number }` | - |

### Col Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 栅格列内部渲染的内容。 |

### Col Methods

`ref`（类型 `ColInstance`）指向栅格列根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Col,
  type ColBreakpoint,
  type ColFlex,
  type ColInstance,
  type ColProps,
  type ColSizeDescriptor,
} from '@maple-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
