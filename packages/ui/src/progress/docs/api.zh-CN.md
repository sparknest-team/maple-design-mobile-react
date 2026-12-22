## API

从 `@maple-design/ui-react/progress` 导入 `Progress`、`ProgressProps` 和 `ProgressInstance`。样式入口为 `@maple-design/ui-react/progress/style`。请通过原生 `aria-label` 或 `aria-labelledby` 为进度条提供无障碍名称。

### Progress Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `percent` | 当前进度百分比，接收数字或纯数值字符串并规范化到 `0–100`；非法值按 `0` 处理。 | `number \| string` | `0` |
| `mode` | 进度条形态：线形条或环形。 | `'line' \| 'circle'` | `'line'` |
| `size` | 预设尺寸或自定义 CSS 长度；自定义尺寸在 `line` 模式下控制线条厚度，在 `circle` 模式下控制圆环直径。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string` | - |
| `strokeWidth` | 显式覆盖进度线条或圆环描边厚度。 | `number \| string` | - |
| `steps` | 线形进度条分段数量；大于 `0` 时按分段块渲染。 | `number` | `0` |
| `animation` | 是否开启确定进度的扫光动效。 | `boolean` | `false` |
| `indeterminate` | 是否启用不确定进度循环动画；开启后不对外报告当前具体百分比值。 | `boolean` | `false` |
| `status` | 语义状态配色；确定进度达到 `100` 且 `status` 为 `'default'` 时自动展示成功态样式。 | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `rotate` | 环形进度条起点的附加旋转角度（度）。 | `number` | `0` |
| `color` | 前景进度条颜色，支持单一颜色值或渐变色标对象。 | `string \| Record<string, string>` | - |
| `track` | 是否显示底层背景轨道。 | `boolean` | `true` |
| `trackColor` | 背景轨道自定义颜色。 | `string` | - |
| `bufferColor` | 线形模式的缓冲层颜色，支持纯色或渐变色标对象。 | `string \| Record<string, string>` | - |
| `showText` | 是否显示进度文字或状态标签区域。 | `boolean` | `true` |
| `textClass` | 进度文本容器的附加类名。 | `string` | - |

### Progress Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `text` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | 自定义进度标签节点或渲染函数，回调接收规范化后的 `percent`（`0–100`）。 |
| `children` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | 自定义进度文本或中心内容，渲染函数同样接收规范化后的 `{ percent }`。 |

### Progress Methods

通过 `ref`（类型 `ProgressInstance`）获取进度条根节点 `HTMLDivElement`。

## Types

```ts
import {
  Progress,
  type ProgressColor,
  type ProgressInstance,
  type ProgressMode,
  type ProgressProps,
  type ProgressSize,
  type ProgressStatus,
} from '@maple-design/ui-react'
```

```ts
export type ProgressMode = "line" | "circle"
export type ProgressStatus = SemanticStatus
export type ProgressColor = string | Record<string, string>
export type ProgressInstance = HTMLDivElement
```

## CSS Variables

环形 `stroke-width` 按组件实际 CSS 上下文解析，例如 `1em`、`calc()`、`var()` 和百分比；百分比相对于环形直径。字体、变量或尺寸变化时重新计算，描边最大为直径的 99%。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-progress-animation-duration` | `1.5s` | `animation`, `animation-delay` |
| `--mp-progress-danger-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-progress-default-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-progress-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-progress-info-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-progress-line-border-radius` | `9999px` | `border-radius` |
| `--mp-progress-primary-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-progress-secondary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-progress-steps-gap` | `var(--mp-sys-space-2)` | `gap` |
| `--mp-progress-success-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-progress-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-progress-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-progress-text-gap` | `var(--mp-sys-space-4)` | `gap` |
| `--mp-progress-track-color` | `var(--mp-sys-color-state-hover)` | `background`, `stroke` |
| `--mp-progress-transition-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-progress-warning-color` | `var(--mp-sys-color-content-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-progress-danger-color: var(--mp-sys-color-content-danger);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
