## 轮播 API

从 `@maple-design/ui-react/carousel` 导入 `Carousel` 与 `CarouselItem`（或使用 `Carousel.Item`），从 `@maple-design/ui-react/carousel/style` 导入样式。

### Carousel 属性

使用 `Carousel.Item` 声明各个轮播项，页码从 `1` 开始计数。当当前文档或包含 Shadow DOM 宿主在内的外层容器隐藏时，`autoPlay` 会自动暂停，并在恢复可见后重新开始新一轮计时；运行时布局参数发生变化会自动取消正在进行的手势拖动。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number` | - | 受控当前激活页码（从 `1` 开始）。 |
| `defaultValue` | `number` | `1` | 非受控初始激活页码（从 `1` 开始）。 |
| `loop` | `boolean` | `true` | 是否开启首尾循环衔接轮播。 |
| `autoPlay` | `boolean \| number \| { interval?: number; hoverToPause?: boolean }` | `false` | 自动播放配置：可传布尔值、毫秒间隔数字，或包含 `interval` 与 `hoverToPause` 的配置对象。 |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | 轮播滑动轴向。 |
| `height` | `string \| number` | - | 轮播容器高度。 |
| `slidesPerView` | `number \| "auto"` | `1` | 单屏同时可见的轮播项数量，或设为 `"auto"` 按子项自身尺寸排布。 |
| `spaceBetween` | `string \| number` | `0` | 相邻轮播项之间的间距。 |
| `centeredSlides` | `boolean` | `false` | 是否将当前激活的轮播项居中对齐。 |
| `effect` | `"slide" \| "fade" \| "card"` | `"slide"` | 切换过渡视觉效果。 |
| `moveSpeed` | `number` | - | 切换过渡动画持续时长（单位 ms）。 |
| `transitionTimingFunction` | `string` | - | 切换过渡 CSS 缓动函数。 |
| `touchable` | `boolean` | `true` | 是否允许触屏滑动切换。 |
| `draggable` | `boolean` | `false` | 是否允许鼠标拖拽切换。 |
| `mousewheel` | `boolean` | `false` | 是否允许鼠标滚轮切换。 |
| `keyboard` | `boolean` | `false` | 是否允许键盘方向键切换。 |
| `showArrow` | `"always" \| "hover" \| "never"` | `"always"` | 前后导航箭头的展示时机。 |
| `arrowClass` | `string` | - | 导航箭头控件的自定义类名。 |
| `previousButtonAriaLabel` | `string` | - | “上一页”箭头按钮的无障碍名称。 |
| `nextButtonAriaLabel` | `string` | - | “下一页”箭头按钮的无障碍名称。 |
| `indicator` | `boolean` | `true` | 是否显示分页指示器。 |
| `indicatorType` | `"dot" \| "line" \| "slider"` | `"dot"` | 指示器外观形状。 |
| `indicatorPosition` | `"bottom" \| "top" \| "left" \| "right" \| "outer"` | `"bottom"` | 指示器摆放位置。 |
| `indicatorClass` | `string` | - | 指示器容器自定义类名。 |
| `indicatorColor` | `string` | - | 指示器自定义颜色。 |
| `trigger` | `"click" \| "hover"` | `"click"` | 指示器项切换触发方式。 |

### Carousel 渲染属性

`CarouselSlotProps` 包含实例导航方法（`next`、`prev`、`to`、`resize`）以及当前状态 `{ slideNumber, length, hovering }`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 轮播列表内容，由一组 `Carousel.Item` 组成。 |
| `renderPrev` | `(scope: CarouselSlotProps) => ReactNode` | 自定义“上一页”切换控件。 |
| `renderNext` | `(scope: CarouselSlotProps) => ReactNode` | 自定义“下一页”切换控件。 |
| `renderIndicator` | `(scope: CarouselSlotProps) => ReactNode` | 自定义分页指示器区域内容。 |

### Carousel 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | 激活页码变化时触发，接收从 `1` 开始的新页码。 |
| `onChange` | `(slideNumber: number, previousSlideNumber: number, isManual: boolean) => void` | 页码切换时触发，依次接收新页码、上一页码及是否由用户交互手动触发。 |

### Carousel 实例方法

通过 `ref` 获取 `CarouselInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `next` | `(options?: CarouselToOptions) => void` | 切换到下一页。 |
| `prev` | `(options?: CarouselToOptions) => void` | 切换到上一页。 |
| `to` | `(slideNumber: number, options?: CarouselToOptions) => void` | 跳转到指定页码（`slideNumber` 从 `1` 开始）。 |
| `resize` | `() => void` | 容器尺寸变动后手动重新测量并更新轮播布局。 |

### Carousel.Item 属性与引用

`Carousel.Item`（`CarouselItem`）接收原生 `HTMLDivElement` 属性并通过 `children` 渲染单页内容；当轮播项处于非可见屏时会自动标记 `aria-hidden` 与 `inert` 并将内部焦点安全移交回轮播宿主。`ref`（类型 `CarouselItemInstance`）指向该轮播项根部原生 `HTMLDivElement`。
