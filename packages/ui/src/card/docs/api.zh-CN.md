## Card API

从 `@maple-design/ui-react/card` 导入 `Card` 及相关类型，从 `@maple-design/ui-react/card/style` 导入样式。原生根 `div` 属性可与以下属性搭配使用。

### 属性

在纵向布局（`direction="column"`）下，可通过 `floating` 受控展开浮层面板；当已挂载的 `Card` 移入同源 `iframe` 后，面板内的 `Escape` 键可立即生效关闭。为展开浮层命名时，自定义可见标题建议配合 `aria-labelledby`（或 `ariaLabelledby`）关联；无自定义 `header` 时也可直接使用纯文本 `title` 或 `aria-label`（或 `ariaLabel`）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "tonal"` | `"outline"` | 卡片视觉外观变体。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 卡片内容间距密度尺寸。 |
| `direction` | `"column" \| "row" \| "row-reverse"` | `"column"` | 封面与正文的排列方向。 |
| `footerAlign` | `"start" \| "center" \| "end"` | `"end"` | 页脚内容的水平对齐方式，起止位置随阅读方向自动翻转。 |
| `hoverable` | `boolean` | `false` | 是否开启悬停交互视觉反馈。 |
| `ripple` | `boolean` | `false` | 是否开启点击水波纹反馈。 |
| `elevation` | `boolean \| number` | `0` | `"default"` 变体下的阴影等级（`0`–`24`），传入 `true` 对应第 `1` 级。 |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 将 `title` 渲染为对应的原生标题标签（`<h1>`–`<h6>`）；省略时使用 `<span>`。 |
| `titleStyle` | `CSSProperties` | - | 标题元素的自定义行内样式。 |
| `topDivider` | `boolean` | `false` | 是否在正文上方显示分隔线。 |
| `bottomDivider` | `boolean` | `false` | 是否在正文下方（页脚上方）显示分隔线。 |
| `imageSrc` | `string` | - | 内置封面图片地址（当传入 `cover` 时以 `cover` 为准）。 |
| `imageAlt` | `string` | - | 封面图片替代文本；信息性图片应提供描述文字，装饰性图片传空字符串 `""`。 |
| `imageFit` | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"cover"` | 封面图片的填充适应模式。 |
| `imageWidth` | `string \| number` | - | 封面图片宽度。 |
| `imageHeight` | `string \| number` | - | 封面图片高度。 |
| `floating` | `boolean` | `false` | 受控设置纵向卡片（`direction="column"`）的浮层展开状态。 |
| `floatingDuration` | `number` | `250` | 浮层展开与收起过渡时长（单位 ms）。 |
| `ariaLabel` | `string` | - | 展开浮层面板的可访问名称（兼容原生 `aria-label`）。 |
| `ariaLabelledby` | `string` | - | 关联展开浮层面板可见标题元素的 ID（兼容原生 `aria-labelledby`）。 |
| `closeButtonAriaLabel` | `string` | - | 默认浮层关闭按钮的可访问名称。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 标题区主标题内容。 |
| `subtitle` | `ReactNode` | 标题区副标题内容。 |
| `description` | `ReactNode` | 标题区辅助描述内容。 |
| `titleAction` | `ReactNode` | 标题区尾部的操作节点。 |
| `header` | `ReactNode` | 自定义整个头部区域，传入时替换默认标题区结构。 |
| `cover` | `ReactNode` | 自定义封面节点，优先级高于 `imageSrc`。 |
| `children` | `ReactNode` | 卡片主体正文内容。 |
| `footer` | `ReactNode` | 卡片底部页脚内容。 |
| `floatingContent` | `ReactNode` | 浮层展开状态下额外渲染的扩展内容。 |
| `closeButton` | `ReactNode \| ((close: () => void) => ReactNode)` | 自定义浮层关闭控件；传入渲染函数时接收 `close()` 关闭操作。保存该 `close` 引用后调用仍指向最新回调，当 `Card` 被 React `Activity` 隐藏或卸载时自动暂停响应。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onFloatingChange` | `(value: boolean) => void` | 浮层请求收起时触发并传入 `false`，受控调用方据此同步更新 `floating` 状态。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 卡片 DOM 内部发生点击时触发；通过 Portal 渲染到外部容器的按钮保留各自的点击处理。 |

### 实例引用

`ref`（类型 `CardInstance`）指向卡片根部原生 `HTMLDivElement`。
