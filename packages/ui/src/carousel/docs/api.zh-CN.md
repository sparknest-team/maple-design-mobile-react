## API

从 `@maple-design/ui-react/carousel` 导入 `Carousel` 与 `CarouselItem`（或使用 `Carousel.Item`），从 `@maple-design/ui-react/carousel/style` 导入样式。

### Carousel Props

使用 `Carousel.Item` 声明各个轮播项，页码从 `1` 开始计数。当当前文档或包含 Shadow DOM 宿主在内的外层容器隐藏时，`autoPlay` 会自动暂停，并在恢复可见后重新开始新一轮计时；运行时布局参数发生变化会自动取消正在进行的手势拖动。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控当前激活页码（从 `1` 开始）。 | `number` | - |
| `defaultValue` | 非受控初始激活页码（从 `1` 开始）。 | `number` | `1` |
| `loop` | 是否开启首尾循环衔接轮播。 | `boolean` | `true` |
| `autoPlay` | 自动播放配置：可传布尔值、毫秒间隔数字，或包含 `interval` 与 `hoverToPause` 的配置对象。 | `boolean \| number \| { interval?: number; hoverToPause?: boolean }` | `false` |
| `orientation` | 轮播滑动轴向。 | `"horizontal" \| "vertical"` | `"horizontal"` |
| `height` | 轮播容器高度。 | `string \| number` | - |
| `slidesPerView` | 单屏同时可见的轮播项数量，或设为 `"auto"` 按子项自身尺寸排布。 | `number \| "auto"` | `1` |
| `spaceBetween` | 相邻轮播项之间的间距。 | `string \| number` | `0` |
| `centeredSlides` | 是否将当前激活的轮播项居中对齐。 | `boolean` | `false` |
| `effect` | 切换过渡视觉效果。 | `"slide" \| "fade" \| "card"` | `"slide"` |
| `moveSpeed` | 切换过渡动画持续时长（单位 ms）。 | `number` | - |
| `transitionTimingFunction` | 切换过渡 CSS 缓动函数。 | `string` | - |
| `touchable` | 是否允许触屏滑动切换。 | `boolean` | `true` |
| `draggable` | 是否允许鼠标拖拽切换。 | `boolean` | `false` |
| `mousewheel` | 是否允许鼠标滚轮切换。 | `boolean` | `false` |
| `keyboard` | 是否允许键盘方向键切换。 | `boolean` | `false` |
| `showArrow` | 前后导航箭头的展示时机。 | `"always" \| "hover" \| "never"` | `"always"` |
| `arrowClass` | 导航箭头控件的自定义类名。 | `string` | - |
| `previousButtonAriaLabel` | “上一页”箭头按钮的无障碍名称。 | `string` | - |
| `nextButtonAriaLabel` | “下一页”箭头按钮的无障碍名称。 | `string` | - |
| `indicator` | 是否显示分页指示器。 | `boolean` | `true` |
| `indicatorType` | 指示器外观形状。 | `"dot" \| "line" \| "slider"` | `"dot"` |
| `indicatorPosition` | 指示器摆放位置。 | `"bottom" \| "top" \| "left" \| "right" \| "outer"` | `"bottom"` |
| `indicatorClass` | 指示器容器自定义类名。 | `string` | - |
| `indicatorColor` | 指示器自定义颜色。 | `string` | - |
| `trigger` | 指示器项切换触发方式。 | `"click" \| "hover"` | `"click"` |

### Carousel Slots

`CarouselSlotProps` 包含实例导航方法（`next`、`prev`、`to`、`resize`）以及当前状态 `{ slideNumber, length, hovering }`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 轮播列表内容，由一组 `Carousel.Item` 组成。 |
| `renderPrev` | `(scope: CarouselSlotProps) => ReactNode` | 自定义“上一页”切换控件。 |
| `renderNext` | `(scope: CarouselSlotProps) => ReactNode` | 自定义“下一页”切换控件。 |
| `renderIndicator` | `(scope: CarouselSlotProps) => ReactNode` | 自定义分页指示器区域内容。 |

### Carousel Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | 激活页码变化时触发，接收从 `1` 开始的新页码。 |
| `onChange` | `(slideNumber: number, previousSlideNumber: number, isManual: boolean) => void` | 页码切换时触发，依次接收新页码、上一页码及是否由用户交互手动触发。 |

### Carousel Methods

通过 `ref` 获取 `CarouselInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `next` | `(options?: CarouselToOptions) => void` | 切换到下一页。 |
| `prev` | `(options?: CarouselToOptions) => void` | 切换到上一页。 |
| `to` | `(slideNumber: number, options?: CarouselToOptions) => void` | 跳转到指定页码（`slideNumber` 从 `1` 开始）。 |
| `resize` | `() => void` | 容器尺寸变动后手动重新测量并更新轮播布局。 |

### CarouselItem Props

`Carousel.Item`（`CarouselItem`）接收原生 `HTMLDivElement` 属性并通过 `children` 渲染单页内容；当轮播项处于非可见屏时会自动标记 `aria-hidden` 与 `inert` 并将内部焦点安全移交回轮播宿主。`ref`（类型 `CarouselItemInstance`）指向该轮播项根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Carousel,
  CarouselItem,
  type CarouselArrowType,
  type CarouselAutoPlayConfig,
  type CarouselChangeData,
  type CarouselEffect,
  type CarouselEmits,
  type CarouselExpose,
  type CarouselIndicatorPosition,
  type CarouselIndicatorType,
  type CarouselInstance,
  type CarouselItemInstance,
  type CarouselItemProps,
  type CarouselItemSlots,
  type CarouselOrientation,
  type CarouselProps,
  type CarouselSlotProps,
  type CarouselSlots,
  type CarouselToOptions,
  type CarouselTriggerEvent,
} from '@maple-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-carousel-arrow-background-color` | `rgb(0 0 0 / 35%)` | `background` |
| `--mp-carousel-arrow-background-color-hover` | `rgb(0 0 0 / 55%)` | `background` |
| `--mp-carousel-arrow-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-carousel-arrow-disabled-opacity` | `0.4` | `opacity` |
| `--mp-carousel-arrow-font-size` | `var(--mp-sys-font-size-xl)` | `font-size` |
| `--mp-carousel-arrow-margin` | `var(--mp-sys-space-4)` | `bottom`, `left`, `right`, `top` |
| `--mp-carousel-arrow-size` | `var(--mp-sys-control-height-md)` | `height`, `width` |
| `--mp-carousel-card-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-carousel-card-opacity` | `0.6` | `opacity` |
| `--mp-carousel-card-scale` | `0.85` | `transform` |
| `--mp-carousel-fade-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-carousel-color-focus` | `var(--mp-sys-color-action-primary)` | 组件样式 |
| `--mp-carousel-focus-offset` | `2px` | 组件样式 |
| `--mp-carousel-focus-width` | `2px` | 组件样式 |
| `--mp-carousel-indicator-color-active` | `var(--mp-sys-color-content-on-dark)` | `background` |
| `--mp-carousel-indicator-color-default` | `rgb(255 255 255 / 35%)` | `background` |
| `--mp-carousel-indicator-dot-size` | `8px` | `height`, `width` |
| `--mp-carousel-indicator-gap` | `var(--mp-sys-space-3)` | `gap` |
| `--mp-carousel-indicator-line-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-carousel-indicator-line-height` | `3px` | `height` |
| `--mp-carousel-indicator-line-width` | `20px` | `width` |
| `--mp-carousel-indicator-outer-margin-bottom` | `var(--mp-sys-space-8)` | `padding-bottom` |
| `--mp-carousel-indicator-position` | `var(--mp-sys-space-4)` | `bottom`, `left`, `right`, `top` |
| `--mp-carousel-navigation-z-index` | `10` | `z-index` |
| `--mp-carousel-transition-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-carousel-transition-timing-function` | `ease` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-carousel-arrow-background-color: rgb(0 0 0 / 35%);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
