## API

从 `@maple-design/ui-react/field-decorator` 导入 `FieldDecorator` 及相关类型，从 `@maple-design/ui-react/field-decorator/style` 导入样式。

`FieldDecorator` 为作为 `children` 传入的表单子控件提供统一的外壳边框、浮动提示标签、加载指示器及前后装饰节点；当前字段状态由子控件或外层表单传入。组合型控件可自行负责无障碍名称（例如 `Date` 将浮动标签仅作为视觉提示，由内部输入控件承载原生可访问名称与说明）；通用样式可通过 `--mp-field-*` CSS 变量定制，输入光标（caret）样式请直接设置在原生输入控件上。

### FieldDecorator Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `tag` | 外壳根元素渲染标签。 | `"div" \| "span"` | `"div"` |
| `title` | 根元素原生悬浮提示文本（`title` 属性）。 | `string` | - |
| `id` | 将相同 `id` 同时传给原生子控件，使可见浮动标签与该子控件建立关联。 | `string` | - |
| `placeholder` | 浮动标签或占位提示文本。 | `string` | - |
| `hint` | 是否开启浮动提示标签模式。 | `boolean` | `false` |
| `hintCenter` | 未上浮时是否将提示标签垂直居中；多行输入字段建议设为 `false`。 | `boolean` | `true` |
| `value` | 用于判断浮动标签上浮与清空按钮显隐的当前字段值；数字 `0` 和布尔 `false` 视为有值，空数组 `[]`、空字符串 `""` 和 `null` / `undefined` 视为无值。 | `unknown` | - |
| `focused` | 子控件当前是否处于聚焦态（聚焦时浮动标签自动上浮）。 | `boolean` | `false` |
| `composing` | 子控件当前是否处于输入法组合输入态（组合期间浮动标签保持上浮）。 | `boolean` | `false` |
| `size` | 字段外壳尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | 字段外壳边框与背景变体。 | `"outline" \| "filled" \| "standard"` | `"outline"` |
| `disabled` | 是否呈现禁用态外观（原生控件自身的 `disabled` 与无障碍说明需设在实际控件上）。 | `boolean` | `false` |
| `readOnly` | 是否呈现只读态外观。 | `boolean` | `false` |
| `status` | 语义色彩状态；控制外框、底线、填充与聚焦光环色 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `clearable` | 字段可编辑且有值时是否显示清空按钮。 | `boolean` | `false` |
| `loading` | 外壳是否处于加载忙碌状态（与子控件是否禁用相互独立）。 | `boolean` | `false` |
| `loadingMode` | 加载提示样式：`"default"` 显示行内图标指示器，`"line"` 在控件底部显示进度线。 | `"default" \| "line"` | `"default"` |
| `cursor` | 自定义字段外壳鼠标指针样式。 | `CSSProperties["cursor"]` | - |

### FieldDecorator Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 被包裹的原生或复合表单控件。 |
| `prefix` | `ReactNode` | 控件前置装饰内容。 |
| `suffix` | `ReactNode` | 控件后置装饰内容。 |
| `loadingIcon` | `ReactNode` | `loadingMode="default"` 时的自定义加载图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数；将 `scope.buttonProps` 展开到自定义按钮上可保留无障碍名称、焦点保持及点击清空行为。 |

### FieldDecorator Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | 点击清空按钮时触发，通知调用方清空字段值。 |

### FieldDecorator Methods

`ref`（类型 `FieldDecoratorInstance`）指向外壳根部原生 `HTMLElement`（`HTMLDivElement` 或 `HTMLSpanElement`）。

## Types

```ts
import {
  FieldDecorator,
  type FieldDecoratorInstance,
  type FieldDecoratorLoadingMode,
  type FieldDecoratorLoadingProps,
  type FieldDecoratorOpenTriggerTarget,
  type FieldDecoratorProps,
  type FieldDecoratorSize,
  type FieldDecoratorVariant,
} from '@maple-design/ui-react'
```

```ts
export type FieldDecoratorLoadingMode = (typeof fieldLoadingModes)[number]
export type FieldDecoratorVariant = NonNullable<InputProps["variant"]>
export type FieldDecoratorSize = NonNullable<InputProps["size"]>
export type FieldDecoratorInstance = HTMLElement
export type FieldDecoratorOpenTriggerTarget = "field" | "icon"
```

## 键盘焦点

`variant="outline"` 通过边框、`variant="filled"` 通过填充背景、`variant="standard"` 通过底部分隔线反馈焦点状态。清空按钮、密码显隐切换按钮和数字步进按钮各自保留独立的键盘焦点指示。`readOnly` 只读状态仍允许聚焦，而 `disabled` 禁用态与错误状态（如 `status="danger"`）的色彩优先级高于普通聚焦色。

通过 `--mp-field-caret-color` 统一设置 `Input`、`InputNumber` 与 `Textarea` 的输入光标颜色（默认 `currentColor`，不会改变正文文字颜色）；各输入组件也可通过自身的 caret-color 变量独立覆盖。聚焦色与错误色同时作用于对应的浮动提示标签和外框边线。

### 共享字段加载

`loading` 控制共享字段加载反馈；`loadingMode` 支持 `'default'`（行内旋转指示器）和 `'line'`（底部不定进度线），默认 `'default'`。加载态渲染统一由 `FieldDecorator` 承载，不会隐式改写子控件的 `disabled` 或 `readOnly` 状态；如需在加载期间禁止编辑，请单独设置 `disabled` 或 `readOnly`。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-field-blur-color` | `var(--mp-sys-color-content-tertiary)` | `border-bottom`, `color` |
| `--mp-field-border-radius` | `var(--mp-sys-control-border-radius)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--mp-field-border-width` | `var(--mp-sys-control-border-width)` | `border`, `border-bottom`, `margin-inline-start`, `margin-left`, `min-height`, `padding-inline-start` |
| `--mp-field-box-shadow` | `none` | `box-shadow` |
| `--mp-field-caret-color` | `currentColor` | `caret-color` |
| `--mp-field-clear-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-field-clear-icon-size` | `var(--mp-field-icon-size)` | `font-size` |
| `--mp-field-clear-padding` | `4px` | `padding` |
| `--mp-field-clear-border-radius` | `50%` | `border-radius` |
| `--mp-field-clear-visibility` | `visible` | `visibility` |
| `--mp-field-content-gap` | `8px` | `gap`, `padding-inline-end`, `padding-inline-start` |
| `--mp-field-content-padding-vertical` | `8px` | `padding`, `top` |
| `--mp-field-control-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-field-control-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `-webkit-text-fill-color`, `color` |
| `--mp-field-error-color` | `var(--mp-sys-color-status-danger)` | `border-bottom-color`, `border-color`, `color` |
| `--mp-field-color-focus` | `var(--mp-sys-color-accent)` | `border-bottom-color`, `color` |
| `--mp-field-hint-duration` | `0.2s` | `transition` |
| `--mp-field-hint-scale` | `0.75` | `font-size`, `top`, `transform` |
| `--mp-field-hint-space` | `4px` | `padding`, `padding-inline-start` |
| `--mp-field-icon-size` | `20px` | `font-size` |
| `--mp-field-line-height` | `1.5` | `line-height`, `top` |
| `--mp-field-loading-color` | `var(--mp-field-color-focus)` | `color` |
| `--mp-field-loading-duration` | `1s` | `animation` |
| `--mp-field-loading-line-size` | `2px` | `height` |
| `--mp-field-padding-horizontal` | `16px` | `inset-inline-start`, `margin-inline-end`, `margin-inline-start`, `max-width`, `padding`, `padding-inline-end`, `padding-inline-start`, `width` |
| `--mp-field-placeholder-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-field-prefix-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-field-size-lg-font-size` | `16px` | `font-size` |
| `--mp-field-size-lg-height` | `var(--mp-sys-control-height-lg)` | `flex`, `height`, `min-height` |
| `--mp-field-size-md-font-size` | `16px` | `font-size` |
| `--mp-field-size-md-height` | `var(--mp-sys-control-height-sm)` | `flex`, `height`, `min-height` |
| `--mp-field-size-sm-font-size` | `14px` | `font-size` |
| `--mp-field-size-sm-height` | `calc(var(--mp-sys-control-height-xs) - 4px)` | `flex`, `height`, `min-height` |
| `--mp-field-size-xl-font-size` | `18px` | `font-size` |
| `--mp-field-size-xl-height` | `calc(var(--mp-sys-control-height-xl) + 4px)` | `flex`, `height`, `min-height` |
| `--mp-field-size-xs-font-size` | `12px` | `font-size` |
| `--mp-field-size-xs-height` | `calc(var(--mp-sys-control-height-xs) - 12px)` | `flex`, `height`, `min-height` |
| `--mp-field-status-danger-background-color` | `var(--mp-field-variant-filled-background-color-error)` | `background` |
| `--mp-field-status-danger-color` | `var(--mp-field-error-color)` | `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-info-background-color` | `color-mix(in srgb, var(--mp-field-status-info-color) 12%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-primary-background-color` | `color-mix(in srgb, var(--mp-field-status-primary-color) 12%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-secondary-background-color` | `color-mix(in srgb, var(--mp-field-status-secondary-color) 10%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-success-background-color` | `color-mix(in srgb, var(--mp-field-status-success-color) 12%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-tertiary-background-color` | `color-mix(in srgb, var(--mp-field-status-tertiary-color) 10%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-status-warning-background-color` | `color-mix(in srgb, var(--mp-field-status-warning-color) 12%, var(--mp-field-variant-filled-background-color))` | `background` |
| `--mp-field-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--mp-field-suffix-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-field-variant-filled-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-field-variant-filled-background-color-disabled` | `var(--mp-sys-color-fill-subtle)` | `background` |
| `--mp-field-variant-filled-background-color-error` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-tonal-mix), var(--mp-sys-color-surface-default))` | `background` |
| `--mp-field-variant-filled-background-color-focus` | `var(--mp-sys-color-fill-default)` | `background` |
| `--mp-field-variant-filled-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-field-variant-outline-background-color` | `transparent` | `background` |
| `--mp-field-variant-outline-border-color` | `var(--mp-sys-color-border-default)` | `border`, `border-color` |
| `--mp-field-variant-outline-border-color-disabled` | `var(--mp-sys-color-border-subtle)` | `border-color` |
| `--mp-field-variant-outline-border-color-error` | `var(--mp-sys-color-status-danger)` | 组件样式 |
| `--mp-field-variant-outline-border-color-focus` | `var(--mp-sys-color-accent)` | `border-color` |
| `--mp-field-variant-outline-border-color-hover` | `color-mix(in srgb, var(--mp-field-variant-outline-border-color) 80%, var(--mp-sys-color-border-strong))` | `border-color` |
| `--mp-field-variant-standard-line-color` | `var(--mp-field-blur-color)` | `border-bottom` |
| `--mp-field-variant-standard-line-color-disabled` | `var(--mp-sys-color-border-subtle)` | `border-bottom-color` |
| `--mp-field-variant-standard-line-color-error` | `var(--mp-field-error-color)` | 组件样式 |
| `--mp-field-variant-standard-line-color-focus` | `var(--mp-field-color-focus)` | `border-bottom-color` |
| `--mp-field-variant-standard-line-size` | `1px` | `border-bottom` |
| `--mp-field-variant-standard-line-size-focus` | `2px` | `border-bottom-width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-field-blur-color: var(--mp-sys-color-content-tertiary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->


### 错误与禁用边框

以下后缀分别加上 `--c-field-` / `--mp-field-`：`variant-outline-border-color-error` 控制 outline 错误边框；`variant-standard-line-color-error` 控制 standard 错误底线；`variant-standard-line-color-disabled` 控制 standard 禁用底线，默认引用 system border-subtle。禁用优先于错误、hover 和 focus。三个入口均支持局部覆盖；错误提示文字仍由 `field-error-color` 管理。
