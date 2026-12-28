## API

从 `@maple-design/ui-react/card` 导入 `Card` 及相关类型，从 `@maple-design/ui-react/card/style` 导入样式。原生根 `div` 属性可与以下属性搭配使用。

### Card Props

在纵向布局（`direction="column"`）下，可通过 `floating` 受控展开浮层面板；当已挂载的 `Card` 移入同源 `iframe` 后，面板内的 `Escape` 键可立即生效关闭。为展开浮层命名时，自定义可见标题建议配合 `aria-labelledby`（或 `ariaLabelledby`）关联；无自定义 `header` 时也可直接使用纯文本 `title` 或 `aria-label`（或 `ariaLabel`）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `variant` | 卡片视觉外观变体。 | `"default" \| "outline" \| "tonal"` | `"outline"` |
| `size` | 卡片内容间距密度尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `direction` | 封面与正文的排列方向。 | `"column" \| "row" \| "row-reverse"` | `"column"` |
| `footerAlign` | 页脚内容的水平对齐方式，起止位置随阅读方向自动翻转。 | `"start" \| "center" \| "end"` | `"end"` |
| `hoverable` | 是否开启悬停交互视觉反馈。 | `boolean` | `false` |
| `ripple` | 是否开启点击水波纹反馈。 | `boolean` | `false` |
| `elevation` | `"default"` 变体下的阴影等级（`0`–`24`），传入 `true` 对应第 `1` 级。 | `boolean \| number` | `0` |
| `headingLevel` | 将 `title` 渲染为对应的原生标题标签（`<h1>`–`<h6>`）；省略时使用 `<span>`。 | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| `titleStyle` | 标题元素的自定义行内样式。 | `CSSProperties` | - |
| `topDivider` | 是否在正文上方显示分隔线。 | `boolean` | `false` |
| `bottomDivider` | 是否在正文下方（页脚上方）显示分隔线。 | `boolean` | `false` |
| `flush` | 取消正文区内边距（保留标题与页脚内边距），便于内部列表、单元格或表格贴边铺满。 | `boolean` | `false` |
| `imageSrc` | 内置封面图片地址（当传入 `cover` 时以 `cover` 为准）。 | `string` | - |
| `imageAlt` | 封面图片替代文本；信息性图片应提供描述文字，装饰性图片传空字符串 `""`。 | `string` | - |
| `imageFit` | 封面图片的填充适应模式。 | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"cover"` |
| `imageWidth` | 封面图片宽度。 | `string \| number` | - |
| `imageHeight` | 封面图片高度。 | `string \| number` | - |
| `floating` | 受控设置纵向卡片（`direction="column"`）的浮层展开状态。 | `boolean` | `false` |
| `floatingDuration` | 浮层展开与收起过渡时长（单位 ms）。 | `number` | `250` |
| `ariaLabel` | 展开浮层面板的可访问名称（兼容原生 `aria-label`）。 | `string` | - |
| `ariaLabelledby` | 关联展开浮层面板可见标题元素的 ID（兼容原生 `aria-labelledby`）。 | `string` | - |
| `closeButtonAriaLabel` | 默认浮层关闭按钮的可访问名称。 | `string` | - |

### Card Slots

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

### Card Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onFloatingChange` | `(value: boolean) => void` | 浮层请求收起时触发并传入 `false`，受控调用方据此同步更新 `floating` 状态。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 卡片 DOM 内部发生点击时触发；通过 Portal 渲染到外部容器的按钮保留各自的点击处理。 |

### Card Methods

`ref`（类型 `CardInstance`）指向卡片根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Card,
  type CardDirection,
  type CardFit,
  type CardFooterAlign,
  type CardHeadingLevel,
  type CardInstance,
  type CardProps,
  type CardSize,
  type CardVariant,
} from '@maple-design/ui-react'
```

```ts
export type CardVariant = (typeof cardVariants)[number]
export type CardSize = ComponentSize
export type CardHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
export type CardDirection = (typeof cardDirections)[number]
export type CardFooterAlign = "start" | "center" | "end"
export type CardFit = "fill" | "contain" | "cover" | "none" | "scale-down"
export type CardInstance = HTMLDivElement
```

## CSS Variables

普通背景、filled 背景和描边分别使用 `surface-default`、`surface-muted`、`border-default`；标题、正文和辅助文字分别使用 `content-primary`、`content-tertiary`、`content-secondary`。展开后的悬浮按钮使用 `content-primary`，深色关闭按钮上的文字和图标使用 `content-on-dark`。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-card-animation-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |
| `--mp-card-animation-easing` | `var(--mp-sys-motion-easing-standard)` | `transition-timing-function` |
| `--mp-card-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-card-border-color` | `var(--mp-sys-surface-card-border-color)` | `border` |
| `--mp-card-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-radius` |
| `--mp-card-border-width` | `var(--mp-sys-surface-card-border-width)` | `border` |
| `--mp-card-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-card-close-button-background-color` | `#212121` | `background-color` |
| `--mp-card-close-button-border-radius` | `50%` | `border-radius` |
| `--mp-card-close-button-icon-size` | `24px` | `font-size` |
| `--mp-card-close-button-size` | `56px` | `height`, `width` |
| `--mp-card-close-button-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-card-content-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-card-content-font-size` | `15px` | `font-size` |
| `--mp-card-content-margin` | `16px 0 0 0` | `margin` |
| `--mp-card-content-padding` | `0 16px` | `padding` |
| `--mp-card-content-row-margin` | `16px 0 0 0` | `margin` |
| `--mp-card-description-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-card-description-font-size` | `15px` | `font-size` |
| `--mp-card-description-margin` | `6px 0 0 0` | `margin` |
| `--mp-card-description-padding` | `0 16px` | `padding` |
| `--mp-card-filled-background-color` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-card-floating-buttons-bottom` | `16px` | `bottom` |
| `--mp-card-floating-buttons-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-card-floating-buttons-right` | `16px` | `inset-inline-end` |
| `--mp-card-footer-bottom` | `9px` | `bottom` |
| `--mp-card-footer-margin` | `16px 0 0 0` | `margin` |
| `--mp-card-footer-padding` | `0 16px` | `padding` |
| `--mp-card-footer-right` | `13px` | `inset-inline-end`, `inset-inline-start` |
| `--mp-card-heading-size-step` | `1px` | `font-size` |
| `--mp-card-hover-shadow` | `var(--mp-sys-shadow-sm)` | `box-shadow` |
| `--mp-card-image-height` | `200px` | `height` |
| `--mp-card-image-width` | `100%` | `width` |
| `--mp-card-line-height` | `22px` | `line-height` |
| `--mp-card-outline-color` | `var(--mp-card-border-color)` | `border` |
| `--mp-card-padding` | `0 0 15px 0` | `padding` |
| `--mp-card-row-height` | `140px` | `min-height` |
| `--mp-card-row-image-width` | `140px` | `width` |
| `--mp-card-row-line-height` | `1.5` | `line-height` |
| `--mp-card-size-lg-section-margin` | `20px 0 0` | `margin` |
| `--mp-card-size-lg-section-padding` | `0 20px` | `padding` |
| `--mp-card-size-lg-title-font-size` | `20px` | `font-size` |
| `--mp-card-size-sm-section-margin` | `12px 0 0` | `margin` |
| `--mp-card-size-sm-section-padding` | `0 12px` | `padding` |
| `--mp-card-size-sm-title-font-size` | `20px` | `font-size` |
| `--mp-card-size-xl-section-margin` | `24px 0 0` | `margin` |
| `--mp-card-size-xl-section-padding` | `0 24px` | `padding` |
| `--mp-card-size-xl-title-font-size` | `20px` | `font-size` |
| `--mp-card-size-xs-section-margin` | `8px 0 0` | `margin` |
| `--mp-card-size-xs-section-padding` | `0 8px` | `padding` |
| `--mp-card-size-xs-title-font-size` | `20px` | `font-size` |
| `--mp-card-subtitle-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-card-subtitle-font-size` | `15px` | `font-size` |
| `--mp-card-subtitle-margin` | `10px 0 0 0` | `margin` |
| `--mp-card-subtitle-padding` | `0 16px` | `padding` |
| `--mp-card-subtitle-row-margin` | `-8px 0 0 0` | `margin` |
| `--mp-card-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-card-title-font-size` | `20px` | `font-size` |
| `--mp-card-title-margin` | `16px 0 0 0` | `margin` |
| `--mp-card-title-padding` | `0 16px` | `padding` |
| `--mp-card-title-row-margin` | `16px 0 12px` | `margin` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-card-background-color: var(--mp-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 尺寸与动效

横向内容区的间距由 `--mp-card-content-row-margin` 控制。动效时长 `--mp-card-animation-duration` 默认为 `var(--mp-sys-motion-duration-slow)`，曲线 `--mp-card-animation-easing` 默认为 `var(--mp-sys-motion-easing-standard)`；启用减少动态效果时关闭 Card 的过渡。
