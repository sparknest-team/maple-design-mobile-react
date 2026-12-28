## API

从 `@maple-design/ui-react/timeline` 导入 `Timeline`（含 `Timeline.Item`）、具名组件 `TimelineItem` 及类型 `TimelineProps`、`TimelineItemProps`、`TimelineInstance`、`TimelineItemInstance`，从 `@maple-design/ui-react/timeline/style` 导入样式。

### Timeline Props

`Timeline` 的 `ref`（类型 `TimelineInstance`）指向列表根 `HTMLDivElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `orientation` | 时间线主轴排列方向：纵向或横向。 | `'vertical' \| 'horizontal'` | `'vertical'` |
| `mode` | 节点内容相对于轴线的分布模式（单侧或交替两侧分布）。 | `'left' \| 'right' \| 'top' \| 'bottom' \| 'alternate'` | `'left'` |
| `reverse` | 是否反转节点的视觉展示顺序。 | `boolean` | `false` |
| `labelPosition` | 节点 `label` 标签与正文同侧展示或放置在轴线相对侧。 | `'same' \| 'relative'` | `'same'` |
| `pending` | 是否在末尾追加待处理节点，传入字符串时同时作为待处理节点的默认说明文案。 | `boolean \| string` | - |

### Timeline Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `Timeline.Item`（或 `TimelineItem`）时间线节点列表。 |
| `pendingContent` | `ReactNode` | 自定义 `pending` 待处理节点展示的内容。 |
| `dot` | `ReactNode` | 自定义 `pending` 待处理节点使用的图标，替换默认的等待加载图标。 |

### TimelineItem Props

`Timeline.Item`（同 `TimelineItem`）表示单个时间线事件节点，`ref`（类型 `TimelineItemInstance`）指向该节点根 `HTMLDivElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `dotColor` | 节点圆点自定义颜色（实心圆点作用于背景色，空心圆点作用于边框色）。 | `string` | - |
| `dotType` | 默认圆点形状：实心或空心。 | `'solid' \| 'hollow'` | `'solid'` |
| `lineColor` | 当前节点延伸连接线的自定义颜色。 | `string` | - |
| `lineType` | 当前节点延伸连接线的边框线型。 | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` |
| `contentPlacement` | 在父级 `mode="alternate"` 交替模式下单独覆盖当前节点内容所在侧（纵向用 `'left' \| 'right'`，横向用 `'top' \| 'bottom'`）。 | `'left' \| 'right' \| 'top' \| 'bottom'` | - |

### TimelineItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 时间线节点事件正文内容。 |
| `label` | `ReactNode` | 节点时间戳或简短说明标签。 |
| `dot` | `ReactNode` | 自定义当前节点轴线上的图标或标记节点。 |

## Types

```ts
import {
  TimelineItem,
  Timeline,
  type TimelineDotType,
  type TimelineInstance,
  type TimelineItemContentPlacement,
  type TimelineItemInstance,
  type TimelineItemProps,
  type TimelineItemSlots,
  type TimelineLabelPosition,
  type TimelineLineType,
  type TimelineMode,
  type TimelineProps,
  type TimelineSlots,
} from '@maple-design/ui-react'
```

```ts
export type TimelineItemContentPlacement = "left" | "right" | "top" | "bottom"
export type TimelineMode = TimelineItemContentPlacement | "alternate"
export type TimelineLabelPosition = "relative" | "same"
export type TimelineDotType = "hollow" | "solid"
export type TimelineLineType = "solid" | "dashed" | "dotted"
export type TimelineInstance = HTMLDivElement
export type TimelineItemInstance = HTMLDivElement
```

## 阅读方向与键盘交互

`Timeline` 继承外层容器的阅读方向，横向时间轴（`orientation="horizontal"`）的节点与连接线随 LTR / RTL 方向排列。`reverse` 独立控制视觉倒序展示，切换阅读方向不会改动节点数据顺序，也不会自动切换 `reverse`。

纵向布局下显式指定的 `mode="left"` / `mode="right"` 以及子项 `contentPlacement` 的物理侧别保持原意；`mode="alternate"` 继续在轴线两侧交替排列。时间标签（`label`）与自定义正文内容照常继承容器文本方向。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-timeline-alternate-horizontal-min-height` | `200px` | `min-height` |
| `--mp-timeline-content-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-timeline-dot-background-color` | `var(--mp-primary-6)` | `background-color`, `border`, `color` |
| `--mp-timeline-dot-background-color-hollow` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-timeline-dot-border-radius` | `50%` | `border-radius` |
| `--mp-timeline-dot-border-width-hollow` | `2px` | `border` |
| `--mp-timeline-dot-width` | `6px` | `bottom`, `height`, `inset-inline-start`, `left`, `margin-left`, `margin-top`, `padding-bottom`, `padding-left`, `padding-right`, `padding-top`, `top`, `width` |
| `--mp-timeline-content-font-size` | `var(--mp-font-size-md)` | `bottom`, `font-size`, `height`, `line-height`, `top` |
| `--mp-timeline-label-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-timeline-horizontal-dot-content-height` | `6px` | `height`, `line-height` |
| `--mp-timeline-horizontal-margin-content-spacing` | `16px` | `margin-bottom`, `margin-top`, `padding-bottom`, `padding-top` |
| `--mp-timeline-horizontal-margin-line-left` | `6px` | `inset-inline-start` |
| `--mp-timeline-horizontal-margin-line-right` | `4px` | `inset-inline-end` |
| `--mp-timeline-item-min-height` | `78px` | `min-height` |
| `--mp-timeline-label-relative-horizontal-margin` | `52px` | `margin-bottom`, `margin-top` |
| `--mp-timeline-label-relative-margin` | `100px` | `margin-left`, `margin-right` |
| `--mp-timeline-label-relative-max-width` | `100px` | `max-width` |
| `--mp-timeline-label-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-timeline-line-background-color` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-timeline-size-line-width` | `1px` | `border-left-width`, `border-top-width`, `height`, `width` |
| `--mp-timeline-vertical-margin-content-bottom` | `4px` | `margin-bottom` |
| `--mp-timeline-vertical-margin-content-left` | `16px` | `margin-left`, `margin-right`, `padding-left`, `padding-right` |
| `--mp-timeline-vertical-margin-line-bottom` | `4px` | `bottom` |
| `--mp-timeline-vertical-margin-line-top` | `4px` | `top` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-timeline-content-text-color: var(--mp-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
