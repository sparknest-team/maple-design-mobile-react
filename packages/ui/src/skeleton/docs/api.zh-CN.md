## API

从 `@maple-design/ui-react/skeleton` 导入 `Skeleton`（含 `Skeleton.Line`、`Skeleton.Shape`）、具名组件 `SkeletonLine`、`SkeletonShape` 及类型 `SkeletonProps`、`SkeletonLineProps`、`SkeletonShapeProps`、`SkeletonInstance`、`SkeletonLineInstance`、`SkeletonShapeInstance`，从 `@maple-design/ui-react/skeleton/style` 导入样式。

### Skeleton Props

`loading` 为 `false` 时渲染 `children`。全屏占位使用固定定位，系统启用减少动态效果时自动停用闪烁动画。`Skeleton` 的 `ref`（类型 `SkeletonInstance`）指向根 `HTMLDivElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `loading` | 是否处于加载中并展示骨架占位；为 `false` 时展示 `children`。 | `boolean` | `true` |
| `animation` | 是否启用骨架流光闪动效果。 | `boolean` | `true` |
| `avatar` | 是否显示前置头像占位块。 | `boolean` | `false` |
| `avatarSize` | 头像占位尺寸（支持像素数值或 CSS 长度）。 | `number \| string` | - |
| `card` | 是否显示顶部卡片区域占位块。 | `boolean` | `false` |
| `cardHeight` | 卡片占位高度（支持像素数值或 CSS 长度）。 | `number \| string` | - |
| `title` | 是否显示标题行占位块。 | `boolean` | `false` |
| `titleWidth` | 标题占位宽度（支持像素数值或 CSS 长度）。 | `number \| string` | - |
| `rows` | 正文段落占位行数（小数向下取整）。 | `number \| string` | `3` |
| `rowsWidth` | 按行依次指定各正文占位行的宽度（支持像素数值或 CSS 长度）。 | `(number \| string)[]` | `[]` |
| `fullscreen` | 加载时是否启用覆盖视口的全屏骨架层（优先级高于 `template`）。 | `boolean` | `false` |
| `fullscreenZIndex` | 全屏骨架层的 `z-index` 层级。 | `number \| string` | `100` |

### Skeleton Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 数据就绪（`loading={false}`）后展示的实际业务内容。 |
| `template` | `ReactNode` | 加载时替换默认骨架结构的自定义占位模板（通常由 `Skeleton.Line` 与 `Skeleton.Shape` 组合）。 |

### SkeletonLine Props

`SkeletonLine`（同 `Skeleton.Line`）用于组合自定义多行文本占位，`ref`（类型 `SkeletonLineInstance`）指向 `HTMLUListElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `rows` | 文本占位行数。 | `number` | `1` |
| `widths` | 各行宽度数组（支持像素数值或 CSS 长度）。 | `(number \| string)[]` | `[]` |
| `lineHeight` | 单行占位高度（px）。 | `number` | `20` |
| `lineSpacing` | 相邻占位行之间的垂直间距（px）。 | `number` | `15` |

### SkeletonShape Props

`SkeletonShape`（同 `Skeleton.Shape`）用于组合图形或头像占位，`ref`（类型 `SkeletonShapeInstance`）指向 `HTMLDivElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `shape` | 占位图形形状：方形或圆形。 | `'square' \| 'circle'` | `'square'` |
| `size` | 占位图形预设尺寸档位。 | `'sm' \| 'md' \| 'lg'` | `'md'` |

## Types

```ts
import {
  Skeleton,
  SkeletonLine,
  SkeletonShape,
  type SkeletonInstance,
  type SkeletonLineInstance,
  type SkeletonLineProps,
  type SkeletonProps,
  type SkeletonShapeInstance,
  type SkeletonShapeProps,
  type SkeletonShapeSize,
  type SkeletonShapeType,
  type SkeletonSize,
} from '@maple-design/ui-react'
```

```ts
export type SkeletonSize = number | string
export type SkeletonShapeSize = "sm" | "md" | "lg"
export type SkeletonShapeType = "square" | "circle"
export type SkeletonInstance = HTMLDivElement
export type SkeletonShapeInstance = HTMLDivElement
export type SkeletonLineInstance = HTMLUListElement
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-skeleton-animation-background-color` | `linear-gradient(90deg, transparent, var(--mp-sys-color-surface-default), transparent)` | `background` |
| `--mp-skeleton-animation-duration` | `1s` | `animation` |
| `--mp-skeleton-avatar-background-color` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-skeleton-avatar-border-radius` | `50%` | `border-radius` |
| `--mp-skeleton-avatar-margin-right` | `var(--mp-sys-space-6)` | `margin-inline-end` |
| `--mp-skeleton-avatar-size` | `34px` | `height`, `width` |
| `--mp-skeleton-card-background-color` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-skeleton-card-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-skeleton-card-height` | `160px` | `height` |
| `--mp-skeleton-card-margin-bottom` | `var(--mp-sys-space-6)` | `margin-bottom` |
| `--mp-skeleton-content-padding` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-skeleton-row-border-radius` | `10px` | `border-radius` |
| `--mp-skeleton-row-height` | `12px` | `height` |
| `--mp-skeleton-row-margin-top` | `10px` | `margin-top` |
| `--mp-skeleton-shape-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-skeleton-shape-size-lg` | `60px` | `height`, `width` |
| `--mp-skeleton-shape-size-md` | `48px` | `height`, `width` |
| `--mp-skeleton-shape-size-sm` | `36px` | `height`, `width` |
| `--mp-skeleton-title-background-color` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-skeleton-title-border-radius` | `10px` | `border-radius` |
| `--mp-skeleton-title-width` | `50%` | `width` |
| `--mp-skeleton-transition-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-skeleton-animation-background-color: linear-gradient(90deg, transparent, var(--mp-sys-color-surface-default), transparent);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
