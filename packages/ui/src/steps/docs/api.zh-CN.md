## API

从 `@maple-design/ui-react/steps` 导入 `Steps`（含 `Steps.Step`）、具名组件 `Step` 及类型 `StepsProps`、`StepProps`、`StepsInstance`、`StepInstance`，从 `@maple-design/ui-react/steps/style` 导入样式。

### Steps Props

步骤序号从 `1` 开始。开启 `changeable` 后，方向键在未禁用的可用步骤之间移动焦点，Home 和 End 分别跳至首个与末尾可用步骤，按 Enter 或空格选中当前聚焦的步骤。`Steps` 的 `ref`（类型 `StepsInstance`）指向根容器 `HTMLDivElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `modelValue` | 受控当前激活步骤序号（从 `1` 开始）。 | `number` | `undefined` |
| `defaultValue` | 非受控初始步骤序号（从 `1` 开始）。 | `number` | `1` |
| `type` | 步骤条视觉形态；`'arrow'` 与 `'navigation'` 始终保持横向布局。 | `'default' \| 'arrow' \| 'dot' \| 'navigation'` | `'default'` |
| `orientation` | 步骤排列方向（`'default'` 与 `'dot'` 支持纵向）。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `contentPlacement` | 步骤标题与描述相对于图标节点的摆放方位（纵向、箭头及导航模式固定为 `'right'`）。 | `'right' \| 'bottom'` | `'bottom'` |
| `size` | 步骤条紧凑或常规尺寸。 | `'sm' \| 'md'` | `'md'` |
| `status` | 当前激活步骤的状态（前后步骤自动推导为 `'finish'` 与 `'wait'`，也可在子项单独覆盖）。 | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` |
| `showLine` | 是否显示相邻步骤之间的连接线。 | `boolean` | `true` |
| `changeable` | 是否允许点击或通过键盘激活切换步骤。 | `boolean` | `false` |

### Steps Slots

渲染函数形式的插槽属性均接收 `StepScope`（`{ index, status, active, disabled }`）。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `Steps.Step`（或 `Step`）子步骤列表。 |
| `finishIcon` | `ReactNode \| ((scope: { index: number; status: StepStatus; active: boolean; disabled: boolean }) => ReactNode)` | 自定义已完成步骤（`status="finish"`）的图标。 |
| `errorIcon` | `ReactNode \| ((scope: { index: number; status: StepStatus; active: boolean; disabled: boolean }) => ReactNode)` | 自定义错误步骤（`status="error"`）的图标。 |

### Steps Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(current: number) => void` | 用户切换步骤时首先触发，接收新的步骤序号。 |
| `onChange` | `(current: number, previous: number, event: Event) => void` | 用户切换步骤时在 `onValueChange` 之后触发，携带新步骤、原步骤及触发事件。 |

### Step Props

声明式 `Steps.Step`（或 `Step`）表示单个步骤项，`ref`（类型 `StepInstance`）指向该步骤根 `HTMLDivElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 显式覆盖当前步骤由父级推导出的状态。 | `'wait' \| 'process' \| 'finish' \| 'error'` | - |
| `disabled` | `changeable` 模式下禁用该步骤的选择与键盘聚焦。 | `boolean` | `false` |

### Step Slots

所有渲染函数参数均为 `{ index: number; status: StepStatus; active: boolean; disabled: boolean }`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤主标题内容。 |
| `description` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤辅助说明内容。 |
| `children` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤附加正文内容。 |
| `icon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 替换步骤圆圈内的图标内容。 |
| `node` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 完全替换整个步骤指示器节点。 |

## Types

```ts
import {
  Step,
  Steps,
  type StepInstance,
  type StepProps,
  type StepsContentPlacement,
  type StepsInstance,
  type StepsProps,
  type StepsSize,
  type StepStatus,
  type StepsType,
} from '@maple-design/ui-react'
```

```ts
export type StepsType = "default" | "arrow" | "dot" | "navigation"
export type StepStatus = "wait" | "process" | "finish" | "error"
export type StepsSize = "sm" | "md"
export type StepsContentPlacement = "right" | "bottom"
export type StepsInstance = HTMLDivElement
export type StepInstance = HTMLDivElement
```

## 阅读方向与键盘交互

`Steps` 继承最近的 `dir="ltr"` 或 `dir="rtl"`（含原生容器属性与 `LocaleProvider`），并支持运行时动态切换。横向步骤条的节点、连接线及 `type="arrow"` 方向箭头随当前阅读方向排列，纵向步骤条始终从上到下排列；步骤序号、进度值及自定义图标内容保持原有含义。

开启 `changeable` 后，横向模式下 `ArrowLeft` / `ArrowRight` 按当前阅读方向移动焦点，纵向模式下使用 `ArrowUp` / `ArrowDown`；`Home` / `End` 分别跳至首个与最后一个可用步骤，自动跳过 `disabled` 禁用步骤。按 `Enter` 或 `Space` 提交确认当前聚焦步骤（触发 `onValueChange` / `onChange`）；仅移动键盘焦点或切换阅读方向不会更改当前激活步骤。

## CSS Variables

以下变量均可通过 ThemeProvider 或 CSS 覆盖。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-steps-arrow-item-background-color-error` | `var(--mp-sys-color-content-danger)` | `background-color`, `border-inline-start` |
| `--mp-steps-arrow-item-background-color-finish` | `var(--mp-sys-color-state-selected)` | `background-color`, `border-inline-start` |
| `--mp-steps-arrow-item-background-color-process` | `var(--mp-sys-color-action-primary)` | `background-color`, `border-inline-start` |
| `--mp-steps-arrow-item-background-color-wait` | `var(--mp-sys-color-surface-muted)` | `background-color`, `border-inline-start` |
| `--mp-steps-arrow-item-description-color-error` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-arrow-item-description-color-finish` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-arrow-item-description-color-process` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-arrow-item-description-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-arrow-item-description-margin-top` | `0` | `margin-top` |
| `--mp-steps-arrow-item-gap` | `4px` | `margin-inline-end` |
| `--mp-steps-arrow-item-title-color-error` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-arrow-item-title-color-finish` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-arrow-item-title-color-process` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-arrow-item-title-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-arrow-item-title-font-weight-active` | `500` | `font-weight` |
| `--mp-steps-arrow-size-md-title-padding-left` | `16px` | `padding-inline-start` |
| `--mp-steps-arrow-size-sm-title-padding-left` | `20px` | `padding-inline-start` |
| `--mp-steps-changeable-hover-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-steps-circle-horizontal-item-description-margin-top` | `2px` | `margin-top` |
| `--mp-steps-circle-item-background-color-error` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-steps-circle-item-background-color-finish` | `var(--mp-sys-color-state-selected)` | `background-color` |
| `--mp-steps-circle-item-background-color-process` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-circle-item-background-color-wait` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-steps-circle-item-border-color-error` | `transparent` | `border` |
| `--mp-steps-circle-item-border-color-finish` | `transparent` | `border` |
| `--mp-steps-circle-item-border-color-process` | `transparent` | `border` |
| `--mp-steps-circle-item-border-color-wait` | `transparent` | `border` |
| `--mp-steps-circle-item-description-color-error` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-description-color-finish` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-description-color-process` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-description-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-icon-border-radius` | `50%` | `border-radius` |
| `--mp-steps-circle-item-icon-gap` | `12px` | `inset-inline-start`, `margin-inline-end`, `padding-inline-end` |
| `--mp-steps-circle-item-icon-text-color-error` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-circle-item-icon-text-color-finish` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-steps-circle-item-icon-text-color-process` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-circle-item-icon-text-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-tail-color-error` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-steps-circle-item-tail-color-process` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-circle-item-tail-color-wait` | `var(--mp-sys-color-border-default)` | `background-color` |
| `--mp-steps-circle-item-tail-size` | `1px` | `height`, `inset-inline-start`, `top`, `width` |
| `--mp-steps-circle-item-title-color-error` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-circle-item-title-color-finish` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-circle-item-title-color-process` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-circle-item-title-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-title-font-weight-active` | `500` | `font-weight` |
| `--mp-steps-circle-tail-hack-width` | `5000px` | `width` |
| `--mp-steps-circle-vertical-item-description-margin-top` | `2px` | `margin-top` |
| `--mp-steps-circle-vertical-tail-padding-extra` | `6px` | `padding` |
| `--mp-steps-direction-horizontal-description-width` | `140px` | `max-width` |
| `--mp-steps-dot-horizontal-item-description-margin-top` | `4px` | `margin-top` |
| `--mp-steps-dot-horizontal-item-title-margin-top` | `4px` | `margin-top` |
| `--mp-steps-dot-item-background-color-error` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-steps-dot-item-background-color-finish` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-dot-item-background-color-process` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-dot-item-background-color-wait` | `var(--mp-sys-color-content-secondary)` | `background-color` |
| `--mp-steps-dot-item-border-color-error` | `var(--mp-sys-color-content-danger)` | `border-color` |
| `--mp-steps-dot-item-border-color-finish` | `var(--mp-sys-color-action-primary)` | `border-color` |
| `--mp-steps-dot-item-border-color-process` | `var(--mp-sys-color-action-primary)` | `border-color` |
| `--mp-steps-dot-item-border-color-wait` | `var(--mp-sys-color-content-secondary)` | `border-color` |
| `--mp-steps-dot-item-description-color-error` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-description-color-finish` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-description-color-process` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-description-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-icon-border-radius` | `50%` | `border-radius` |
| `--mp-steps-dot-item-icon-gap` | `4px` | `inset-inline-start`, `margin-inline-end`, `padding-top` |
| `--mp-steps-dot-item-icon-margin-left` | `calc((var(--mp-steps-label-vertical-content-width) - var(--mp-steps-dot-item-icon-size)) / 2)` | `inset-inline-start`, `margin-inline-start` |
| `--mp-steps-dot-item-icon-size` | `8px` | `height`, `inset-inline-start`, `margin-inline-end`, `margin-inline-start`, `margin-top`, `padding-top`, `top`, `width` |
| `--mp-steps-dot-item-icon-size-active` | `10px` | `height`, `margin-inline-start`, `margin-top`, `width` |
| `--mp-steps-dot-item-tail-color-error` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-steps-dot-item-tail-color-process` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-dot-item-tail-color-wait` | `var(--mp-sys-color-border-default)` | `background-color` |
| `--mp-steps-dot-item-tail-size` | `1px` | `height`, `top` |
| `--mp-steps-dot-item-title-color-error` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-dot-item-title-color-finish` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-dot-item-title-color-process` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-dot-item-title-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-title-font-weight-active` | `500` | `font-weight` |
| `--mp-steps-dot-vertical-item-description-margin-top` | `4px` | `margin-top` |
| `--mp-steps-dot-vertical-item-dot-margin-top` | `8px` | `margin-top` |
| `--mp-steps-dot-vertical-item-dot-margin-top-active` | `calc(var(--mp-steps-dot-vertical-item-dot-margin-top) - (var(--mp-steps-dot-item-icon-size-active) - var(--mp-steps-dot-item-icon-size)))` | `margin-top` |
| `--mp-steps-dot-vertical-item-icon-margin-right` | `16px` | `margin-inline-end` |
| `--mp-steps-dot-vertical-tail-padding-bottom` | `2px` | `padding-bottom` |
| `--mp-steps-dot-vertical-tail-padding-top-extra` | `4px` | `padding-top` |
| `--mp-steps-label-vertical-content-width` | `100%` | `inset-inline-start`, `margin-inline-start` |
| `--mp-steps-navigation-arrow-color` | `var(--mp-sys-color-content-secondary)` | `border` |
| `--mp-steps-navigation-arrow-line-width` | `2px` | `border` |
| `--mp-steps-navigation-arrow-right` | `30px` | `inset-inline-end` |
| `--mp-steps-navigation-arrow-size` | `6px` | `height`, `width` |
| `--mp-steps-navigation-arrow-spacing-right` | `10px` | `padding-inline-end` |
| `--mp-steps-navigation-arrow-top` | `10px` | `top` |
| `--mp-steps-navigation-content-margin-bottom` | `20px` | `margin-bottom` |
| `--mp-steps-navigation-description-padding-right` | `20px` | `padding-inline-end` |
| `--mp-steps-navigation-ink-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-navigation-ink-height` | `2px` | `height` |
| `--mp-steps-navigation-ink-spacing-left` | `0` | `inset-inline-start` |
| `--mp-steps-navigation-ink-spacing-right` | `30px` | `inset-inline-end` |
| `--mp-steps-navigation-margin-right` | `32px` | `margin-inline-end` |
| `--mp-steps-navigation-padding-left` | `20px` | `padding-inline-start` |
| `--mp-steps-node-font-weight` | `500` | `font-weight` |
| `--mp-steps-size-md` | `28px` | `height`, `inset-inline-start`, `line-height`, `margin-inline-start`, `margin-top`, `padding`, `padding-inline-end`, `top`, `width` |
| `--mp-steps-size-md-arrow` | `72px` | `border-bottom`, `border-inline-start`, `border-top`, `height`, `inset-inline-end`, `padding-inline-start` |
| `--mp-steps-size-md-description-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-steps-size-md-icon-font-size` | `16px` | `font-size` |
| `--mp-steps-size-md-item-icon-margin-left` | `calc((var(--mp-steps-label-vertical-content-width) - var(--mp-steps-size-md)) / 2)` | `inset-inline-start`, `margin-inline-start` |
| `--mp-steps-size-md-title-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-steps-size-sm` | `24px` | `height`, `inset-inline-start`, `line-height`, `margin-inline-start`, `padding`, `padding-inline-end`, `top`, `width` |
| `--mp-steps-size-sm-arrow` | `40px` | `border-bottom`, `border-inline-start`, `border-top`, `height`, `inset-inline-end`, `padding-inline-start` |
| `--mp-steps-size-sm-description-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-steps-size-sm-icon-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-steps-size-sm-item-icon-margin-left` | `calc((var(--mp-steps-label-vertical-content-width) - var(--mp-steps-size-sm)) / 2)` | `inset-inline-start`, `margin-inline-start` |
| `--mp-steps-size-sm-title-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-steps-transition-duration-1` | `0.1s` | `transition` |
| `--mp-steps-transition-timing-function-linear` | `cubic-bezier(0, 0, 1, 1)` | `transition` |
| `--mp-steps-vertical-item-min-height` | `90px` | `min-height` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-steps-arrow-item-description-color-error: var(--mp-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
