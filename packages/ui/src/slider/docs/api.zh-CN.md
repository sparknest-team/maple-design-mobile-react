## API

从 `@maple-design/ui-react/slider` 导入 `Slider`、`SliderProps` 和 `SliderInstance`。样式入口为 `@maple-design/ui-react/slider/style`。

### Slider Props

范围模式的两个滑块手柄不会交叉。未传入 `disabled`、`readOnly`、`status` 或 `readPretty` 时，滑块继承外层表单的对应状态；显式传入覆盖值可替换继承状态。原生 `fieldset` 禁用时，滑块手柄退出 Tab 键顺序，正在进行的拖动以最后提出的值立即结束（首个 `legend` 内的控件遵循原生例外保持可用）。弹层延迟编辑（`editMode="popup"`）打开后，连续操作会逐次基于最新草稿更新，确认后才发布正式值；取消弹层会结束正在拖动的手柄，并丢弃已排队的指针移动、步进和数字输入。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控数值或上下界组成的双滑块范围数组。 | `number \| [number, number] \| [] \| null` | `undefined` |
| `defaultValue` | 非受控初始数值或范围数组。 | `number \| [number, number]` | `0` |
| `min` | 可选范围最小值。 | `number \| string` | `0` |
| `max` | 可选范围最大值。 | `number \| string` | `100` |
| `step` | 步进间隔。 | `number \| string` | `1` |
| `range` | 是否启用双滑块范围选择模式。 | `boolean` | `false` |
| `orientation` | 滑块轨道方向。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `showTicks` | 是否在轨道上显示步进刻度点。 | `boolean` | `false` |
| `marks` | 按数值位置显示自定义刻度标记文本。 | `Record<number, string>` | - |
| `showInput` | 是否显示可输入并提交数值的配套数字输入框。 | `boolean` | `false` |
| `showTooltip` | 数值气泡提示显示策略：`true` 在悬停/聚焦/拖动时显示，`'always'` 常驻显示，`false` 关闭。 | `boolean \| 'always'` | `true` |
| `formatTooltip` | 格式化气泡提示中展示的数值文本。 | `(value: number) => string \| number` | - |
| `ariaLabel` | 滑块手柄无障碍名称（范围模式可传长度为 2 的数组分别命名起止滑块，也支持原生 `aria-label` 与 `aria-describedby`）。 | `string \| [string, string]` | - |
| `disabled` | 是否禁用滑块操作。 | `boolean` | `undefined` |
| `readOnly` | 是否设为只读状态。 | `boolean` | `undefined` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `activeColor` | 已选中区间轨道颜色。 | `string` | - |
| `trackColor` | 未选中背景轨道颜色。 | `string` | - |
| `thumbColor` | 滑块手柄颜色。 | `string` | - |
| `labelColor` | 数值提示气泡背景颜色。 | `string` | - |
| `labelTextColor` | 数值提示气泡文字颜色。 | `string` | - |
| `trackHeight` | 滑块轨道厚度。 | `number \| string` | - |
| `thumbSize` | 滑块手柄尺寸。 | `number \| string` | - |
| `editMode` | 编辑方式：直接拖动或移动端弹层草稿编辑。 | `'direct' \| 'popup'` | `'direct'` |
| `open` | 弹层编辑模式下的受控打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 弹层编辑模式下的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层挂载容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑确认前执行的守卫函数，可返回布尔值、Promise 或调用 `done`，并通过 `context.signal` 处理取消。 | `FormBeforeFieldCommit` | - |
| `clearable` | 弹层编辑模式下是否显示清空操作。 | `boolean` | `false` |
| `emptyValue` | 清空动作提交的值或工厂函数。 | `SliderModelValue \| (() => SliderModelValue)` | `undefined` |
| `emptyValues` | 自定义判为空值的列表。 | `readonly unknown[]` | - |
| `readPretty` | 是否切换为纯阅读展示态。 | `boolean` | `undefined` |
| `emptyText` | 阅读态下空值的占位文案。 | `string` | - |

### Slider Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderButton` | `(scope: { currentValue: number; index: number }) => ReactNode` | 自定义滑块手柄节点内容，`index` 从 `0` 开始。 |
| `renderRead` | `(value: SliderModelValue, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Slider Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: SliderModelValue) => void` | 模型值更新时首先触发。 |
| `onChange` | `(value: SliderModelValue) => void` | 模型值变更通知，接收更新后的单值或范围值。 |
| `onStart` | `() => void` | 指针按下或开始一次滑动交互时触发。 |
| `onEnd` | `(value: number \| [number, number]) => void` | 单次滑动交互结束时触发，接收该次交互最后提出的值。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层请求打开或关闭时触发。 |

### Slider Methods

通过 `ref` 获取 `SliderInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定序号（从 `0` 开始，默认为 `0`）的滑块手柄；弹层模式下会请求打开并聚焦对应手柄。 |
| `blur` | `() => void` | 移出当前聚焦滑块手柄或弹层编辑器的焦点。 |

## Types

```ts
import {
  Slider,
  type SliderEmits,
  type SliderExpose,
  type SliderInstance,
  type SliderModelValue,
  type SliderOrientation,
  type SliderProps,
  type SliderSlots,
  type SliderTooltipFormatter,
  type SliderTooltipVisibility,
  type SliderValue,
} from '@maple-design/ui-react'
```

```ts
export type SliderOrientation = NonNullable<SliderTrackProps["orientation"]>
export type SliderTooltipFormatter = NonNullable<SliderTrackProps["formatTooltip"]>
export type SliderTooltipVisibility = NonNullable<SliderTrackProps["showTooltip"]>
export type SliderModelValue = SliderValue | [] | null
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-slider-color-active` | `var(--mp-sys-color-accent)` | `background` |
| `--mp-slider-control-height` | `var(--mp-sys-control-height-md)` | `height`, `min-height`, `padding-bottom`, `padding-inline-end`, `width` |
| `--mp-slider-color-disabled` | `var(--mp-sys-color-content-disabled)` | `background`, `border-color` |
| `--mp-slider-error-color` | `var(--mp-sys-color-content-danger)` | 组件样式 |
| `--mp-slider-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-slider-gap` | `var(--mp-sys-space-4)` | `bottom`, `gap`, `left`, `padding` |
| `--mp-slider-input-width` | `80px` | `width` |
| `--mp-slider-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-slider-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color` |
| `--mp-slider-status-default-color` | `var(--mp-sys-color-content-primary)` | `background`, `border-color` |
| `--mp-slider-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color` |
| `--mp-slider-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color` |
| `--mp-slider-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border-color` |
| `--mp-slider-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color` |
| `--mp-slider-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `background`, `border-color` |
| `--mp-slider-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color` |
| `--mp-slider-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-slider-thumb-border-color` | `var(--mp-sys-color-accent)` | `border` |
| `--mp-slider-thumb-border-width` | `2px` | `border` |
| `--mp-slider-thumb-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-slider-thumb-size` | `16px` | `height`, `width` |
| `--mp-slider-tooltip-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background` |
| `--mp-slider-tooltip-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-slider-track-color` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-slider-track-height` | `4px` | `height`, `width` |
| `--mp-slider-transition-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-slider-color-active: var(--mp-sys-color-accent);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
