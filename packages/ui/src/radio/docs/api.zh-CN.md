## API

从 `@maple-design/ui-react/radio` 导入 `Radio`、`RadioGroup`（与 `Radio.Group` 指向同一组件）、`RadioValue`、`RadioInstance`、`RadioGroupInstance`。按需样式入口为 `@maple-design/ui-react/radio/style`。

### Radio Props

原生表单重置时，非受控项恢复初始值，受控项保留父级已接受的值；当组内选项分属不同表单时，保留另一个表单当前已选中的选项，且重置过程不触发选择回调。原生输入属性（如 `name`、`form`、`required`、`aria-label`）透传至底层单选 `<input>`，未指定 `name` 的子项自动继承外层分组的 `name`；无可见标签文本时请提供 `ariaLabel` 或 `aria-label`。弹层延迟编辑（`editMode="popup"`）打开后，连续操作会逐次基于最新草稿更新，取消弹层会丢弃已排队的点击与按键事件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `modelValue` | 独立单选框的受控模型值；与 `value` 相等时呈选中状态。 | `RadioValue \| null` | `undefined` |
| `defaultValue` | 独立单选框的非受控初始模型值。 | `RadioValue \| null` | `null` |
| `value` | 当前单选框代表的选项值（支持 `string \| number \| boolean`）。 | `RadioValue` | `true` |
| `variant` | 外观变体：普通单选图标、胶囊分段（capsule）、围合分段（enclosed）或紧贴线框按钮（outline）。 | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | 分段控件尺寸（`xs`–`xl`）；未设置时继承分组或表单 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | 选中态语义色彩状态；未设置时继承分组 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `disabled` | 是否禁用控件交互。 | `boolean` | `undefined` |
| `readOnly` | 是否只读；只读控件仍可获得焦点但保持原有选中状态。 | `boolean` | `undefined` |
| `name` | 原生单选输入框 `name` 属性；省略时继承外层 `RadioGroup` 的 `name`。 | `string` | - |
| `ariaLabel` | 无障碍标签文本。 | `string` | - |
| `iconSize` | 普通单选外观下的图标尺寸。 | `number \| string` | - |
| `checkedColor` | 选中态图标颜色。 | `string` | - |
| `uncheckedColor` | 未选中态图标颜色。 | `string` | - |
| `ripple` | 是否启用点击水波纹反馈。 | `boolean` | `true` |
| `uninjectGroupContext` | 挂载时设为 `true` 可脱离外层 `RadioGroup` 上下文独立管理状态。 | `boolean` | `false` |
| `editMode` | 编辑模式；设为 `'popup'` 时启用移动端弹层延迟编辑。 | `'direct' \| 'popup'` | `'direct'` |
| `open` | 弹层编辑模式下的受控打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 弹层编辑模式下的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑提交前的校验守卫。 | `FormBeforeFieldCommit` | - |
| `clearable` | 弹层编辑或字段模式下是否允许清空已选值。 | `boolean` | `false` |
| `emptyValue` | 清空时提交的空值。 | `RadioValue \| null \| (() => RadioValue \| null)` | `undefined` |
| `emptyValues` | 字段自定义判空值列表。 | `readonly unknown[]` | - |
| `readPretty` | 是否切换为纯阅读展示态。 | `boolean` | `undefined` |
| `emptyText` | 纯阅读态下空值的占位文本。 | `string` | - |

### Radio Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean; disabled: boolean }) => ReactNode)` | 单选标签内容或根据选中与禁用状态返回节点的渲染函数。 |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | 完全自定义单选指示器控件内容。 |
| `checkedIcon` | `ReactNode` | 仅替换选中状态的图标节点。 |
| `uncheckedIcon` | `ReactNode` | 仅替换未选中状态的图标节点。 |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Radio Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | 模型值更新时触发，先于 `onChange` 调用。 |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | 选中状态提交变更时触发，在 `onValueChange` 之后调用并附带可用原生事件。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐请求变化时触发。 |
| `onClick` | `(event: MouseEvent<HTMLInputElement>) => void` | 原生单选输入框点击回调。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 原生单选输入框聚焦回调。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 原生单选输入框失焦回调。 |

### Radio Methods

通过 `ref` 获取 `RadioInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `() => void` | 以编程方式选中该单选框（受禁用和只读状态约束）。 |
| `focus` | `(options?: FocusOptions) => void` | 聚焦底层单选输入框或当前活动的弹层编辑器。 |
| `blur` | `() => void` | 移出底层单选输入框或弹层编辑器的焦点。 |

### RadioGroup Props

方向键、Home 和 End 可在组内导航，左右方向键自动遵循当前阅读方向（LTR / RTL）。输入法组字（IME composing）期间跳过单选激活与组内方向键导航；方向键导航会自动跳过被原生禁用 `fieldset` 禁用的单选项，而首个 `legend` 中可用的单选控件仍正常参与导航。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 单选框组的受控选中值。 | `RadioValue \| null` | `undefined` |
| `defaultValue` | 单选框组的非受控初始选中值。 | `RadioValue \| null` | `null` |
| `options` | 支持基础值数组、选项对象数组，或接收 `('', { signal })` 的异步选项加载函数。 | `ChoiceOptions` | - |
| `fieldNames` | 将 `value`、`label`、`disabled`、`readonly` 映射为业务选项字段名。 | `ChoiceFieldNames` | - |
| `orientation` | 组内单选项排列方向。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `block` | 是否撑满父容器宽度；分段外观水平排列时各选项等宽分布。 | `boolean` | `false` |
| `size` | 组内按钮或单选项尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `status` | 组内选中项继承的语义色彩状态 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `variant` | 组内统一外观变体。 | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `name` | 组内所有未显式覆盖 `name` 的原生单选输入共享的名称。 | `string` | - |
| `disabled` | 是否禁用整组单选框。 | `boolean` | `undefined` |
| `readOnly` | 是否将整组设为只读。 | `boolean` | `undefined` |
| `ariaLabel` | 单选组的无障碍名称。 | `string` | - |
| `editMode` | 分组编辑模式（直排或移动端弹层延迟编辑）。 | `'direct' \| 'popup'` | `'direct'` |
| `open` | 弹层编辑模式下的受控打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 弹层编辑模式下的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑确认前的校验守卫。 | `FormBeforeFieldCommit` | - |
| `clearable` | 是否允许清除已选值。 | `boolean` | `false` |
| `emptyValue` | 清除操作提交的空值。 | `RadioValue \| null \| (() => RadioValue \| null)` | `undefined` |
| `emptyValues` | 自定义判空值列表。 | `readonly unknown[]` | - |
| `readPretty` | 是否启用纯阅读展示态。 | `boolean` | `undefined` |
| `emptyText` | 阅读态下无选中值时的占位文本。 | `string` | - |

### RadioGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式 `Radio` 子组件列表。 |
| `renderLabel` | `(state: { data: RadioOption; checked: boolean }) => ReactNode` | 使用 `options` 渲染时自定义每个选项的标签内容。 |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | 统一自定义组内各单选项的指示器内容。 |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | 自定义分组 `readPretty` 阅读态内容。 |

### RadioGroup Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | 组选中值更新时首先触发。 |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | 组选中值变更通知，在 `onValueChange` 之后触发并携带可用原生事件。 |
| `onLoadError` | `(reason: unknown) => void` | 异步 `options` 加载函数失败时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐状态变化时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 组容器按键回调；调用 `event.preventDefault()` 可阻止内置方向键、Home 和 End 导航。 |

### RadioGroup Methods

直排模式下，`RadioGroup` 的 `ref`（类型 `RadioGroupInstance`）指向分组根元素 `HTMLDivElement`。

## Types

```ts
import {
  RadioGroup,
  Radio,
  type RadioEmits,
  type RadioExpose,
  type RadioGroupEmits,
  type RadioGroupInstance,
  type RadioGroupProps,
  type RadioGroupSlots,
  type RadioInstance,
  type RadioOption,
  type RadioProps,
  type RadioSlots,
  type RadioValue,
  type RadioVariant,
} from '@maple-design/ui-react'
```

```ts
export type RadioValue = string | number | boolean
export type RadioVariant = (typeof radioVariants)[number]
export type RadioInstance = RadioExpose
export type RadioGroupInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-radio-action-padding` | `6px` | `padding` |
| `--mp-radio-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-radio-control-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-radio-control-border-width` | `2px` | `border` |
| `--mp-radio-control-color` | `var(--mp-sys-color-border-default)` | `border-color`, `color` |
| `--mp-radio-control-color-checked` | `var(--mp-sys-color-accent)` | `background`, `border-color`, `color` |
| `--mp-radio-control-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-radio-control-color-error` | `var(--mp-sys-color-content-danger)` | `border-color`, `box-shadow`, `color` |
| `--mp-radio-control-size` | `24px` | `font-size`, `height`, `width` |
| `--mp-radio-group-gap` | `0` | `gap` |
| `--mp-radio-label-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-radio-label-gap` | `0` | `margin-inline-start` |
| `--mp-radio-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-radio-label-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-radio-outline-border-radius` | `var(--mp-sys-control-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--mp-radio-segment-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-radio-status-danger-background-color` | `var(--mp-radio-status-danger-color)` | `background` |
| `--mp-radio-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-radio-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-radio-status-default-background-color` | `var(--mp-radio-status-default-color)` | `background` |
| `--mp-radio-status-default-color` | `var(--mp-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--mp-radio-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-radio-status-info-background-color` | `var(--mp-radio-status-info-color)` | `background` |
| `--mp-radio-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-radio-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-radio-status-primary-background-color` | `var(--mp-radio-status-primary-color)` | `background` |
| `--mp-radio-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-radio-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-radio-status-secondary-background-color` | `var(--mp-radio-status-secondary-color)` | `background` |
| `--mp-radio-status-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--mp-radio-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-radio-status-success-background-color` | `var(--mp-radio-status-success-color)` | `background` |
| `--mp-radio-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-radio-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-radio-status-tertiary-background-color` | `var(--mp-radio-status-tertiary-color)` | `background` |
| `--mp-radio-status-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--mp-radio-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-radio-status-warning-background-color` | `var(--mp-radio-status-warning-color)` | `background` |
| `--mp-radio-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-radio-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-radio-action-padding: 6px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
