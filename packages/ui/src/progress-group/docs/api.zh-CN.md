## API

从 `@maple-design/ui-react/progress-group` 导入 `ProgressGroup`、`ProgressGroupProps`、`ProgressGroupItem` 和 `ProgressGroupInstance`。样式入口为 `@maple-design/ui-react/progress-group/style`。

### ProgressGroup Props

可通过 `ariaLabel`、`aria-label` 或 `aria-labelledby` 为进度组提供无障碍名称，各可见分段使用对应数据项的 `label`。`ProgressGroupItem` 支持 `label`、`value`、`color`、`icon`、`slot`、`class` 和 `tip`；逐段绘制在容量 `max` 内裁切，而图例与说明保留每项原始逻辑值。悬停或聚焦可见分段时可显示提示框，按 Escape 可关闭提示框。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `items` | 分段数据项列表。 | `readonly ProgressGroupItem[]` | `[]` |
| `max` | 进度组总容量上限。 | `number` | `100` |
| `mode` | 展示形态：条形分段或圆环分段。 | `'line' \| 'circle'` | `'line'` |
| `orientation` | `line` 模式下的排列方向。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `size` | 条形分段厚度与图例尺寸档位。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `circleSize` | `circle` 模式下的圆环外径尺寸。 | `number \| string` | `120` |
| `strokeWidth` | `circle` 模式下的圆环描边宽度。 | `number` | `8` |
| `color` | 进度组默认颜色；单个分段的 `item.color` 优先。 | `string` | - |
| `showText` | 是否显示汇总总量文本。 | `boolean` | `false` |
| `tooltip` | 悬停或键盘聚焦可见分段时是否展示浮动提示。 | `boolean` | `true` |
| `ariaLabel` | 进度组根容器的无障碍标签文本。 | `string` | - |

### ProgressGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderText` | `(scope: { percent: number; value: number; max: number }) => ReactNode` | 自定义总量文本内容，其中汇总展示的 `percent` 上限封顶为 `100`。 |
| `renderTooltip` | `(scope: { item: VisibleSegment; index: number; percent: number }) => ReactNode` | 自定义分段浮动提示内容，其中 `item` 同时包含绘制占比 `displayPercent` 与偏移 `offset`。 |
| `slots` | `Readonly<Record<string, ((scope: { item: NormalizedItem; index: number; percent: number }) => ReactNode) \| undefined>>` | 自定义整个图例项或其 `leading`、`label`、`trailing` 局部区域；默认键名为 `'item'`，也可通过数据项 `item.slot` 指定自定义键名。 |

### ProgressGroup Methods

通过 `ref`（类型 `ProgressGroupInstance`）获取进度组根节点 `HTMLDivElement`。

## Types

```ts
import {
  ProgressGroup,
  type ProgressGroupInstance,
  type ProgressGroupItem,
  type ProgressGroupMode,
  type ProgressGroupOrientation,
  type ProgressGroupProps,
} from '@maple-design/ui-react'
```

```ts
export type ProgressGroupMode = "line" | "circle"
export type ProgressGroupOrientation = "horizontal" | "vertical"
export type ProgressGroupInstance = HTMLDivElement
```

## CSS Variables

图形标记默认使用 system content-brand。颜色优先级：item.color → 组件 color → 默认值。自定义颜色需自行验证对比度；几何 Token 保留平台差异。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-progress-group-dot-size` | `var(--mp-sys-space-4)` | `height`, `width` |
| `--mp-progress-group-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-progress-group-gap` | `var(--mp-sys-space-3)` | `gap` |
| `--mp-progress-group-item-gap` | `var(--mp-sys-space-2)` | `gap` |
| `--mp-progress-group-muted-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-progress-group-border-radius` | `9999px` | `border-radius`, `clip-path` |
| `--mp-progress-group-size-lg-thickness` | `12px` | `height`, `width` |
| `--mp-progress-group-size-md-thickness` | `8px` | `height`, `width` |
| `--mp-progress-group-size-sm-thickness` | `4px` | `height`, `width` |
| `--mp-progress-group-size-xl-thickness` | `16px` | `height`, `width` |
| `--mp-progress-group-size-xs-thickness` | `2px` | `height`, `width` |
| `--mp-progress-group-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-progress-group-text-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-progress-group-tooltip-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background` |
| `--mp-progress-group-tooltip-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-progress-group-tooltip-duration` | `var(--mp-sys-motion-duration-fast)` | `animation` |
| `--mp-progress-group-tooltip-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-progress-group-tooltip-line-height` | `1.4` | `line-height` |
| `--mp-progress-group-tooltip-max-width` | `240px` | `max-width` |
| `--mp-progress-group-tooltip-offset` | `var(--mp-sys-space-4)` | `bottom`, `height`, `inset-inline-start`, `width` |
| `--mp-progress-group-tooltip-padding` | `5px var(--mp-sys-space-4)` | `padding` |
| `--mp-progress-group-tooltip-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-progress-group-track-color` | `var(--mp-sys-color-state-hover)` | `background`, `stroke` |
| `--mp-progress-group-transition-duration` | `var(--mp-sys-motion-duration-standard)` | `animation`, `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-progress-group-dot-size: var(--mp-sys-space-4);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
