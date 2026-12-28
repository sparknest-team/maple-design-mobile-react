## API

从 `@maple-design/ui-react/picker` 导入 `Picker`、`showPicker` 及公开类型 `PickerOptions`、`PickerResolvedData`、`PickerResolvedState`、`PickerProps`、`PickerInstance`、`PickerEmits`、`PickerSlots`、`PickerValue`、`PickerSelection`、`PickerColumns`、`PickerFieldNames`、`PickerColumnOption`。通过 `@maple-design/ui-react/picker/style` 加载滚轮和弹层样式。

### Picker Props

`PickerColumnOption` 原始选项支持 `text`、`value`（省略时回退使用该项文案）、`children`、`disabled`、`className` 与 `textClassName`。根元素传入的 `aria-describedby` 和 `aria-invalid` 也会应用到各滚轮列，并与外层 `Form.Item` 错误反馈合并。React `Activity` 重新显示选择器时，滚轮从当前受控值或上次已提交的非受控值恢复，恢复过程保持选值回调静默。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控滚轮值数组；传入新数组时同步候选值，保留同一数组引用时允许继续编辑本地候选值。 | `readonly PickerValue[]` | `undefined` |
| `defaultValue` | 非受控初始值数组。 | `readonly PickerValue[]` | `[]` |
| `columns` | 单列选项数组、多列独立选项二维数组，或 `cascade` 模式下的树形选项数组。 | `PickerColumns` | `[]` |
| `fieldNames` | 用 `label`（默认 `'text'`）、`value`、`children`、`disabled` 映射选项字段名。 | `PickerFieldNames` | - |
| `disabled` | 是否禁用滚轮滚动、选项点选与确认按钮。 | `boolean` | `false` |
| `selectedValues` | 使用勾选图标标记已保存的值；当前滚轮选中行通过 `aria-selected` 独立标识。 | `readonly PickerValue[]` | `[]` |
| `cascade` | 是否根据当前激活选项的子项自动级联推导后续列。 | `boolean` | `false` |
| `columnLabels` | 按列顺序提供各滚轮列的无障碍名称；省略时由标题和从 1 开始的列序号组成。 | `readonly string[]` | - |
| `optionHeight` | 单个滚轮选项行高度（默认 `44px`）。 | `number \| string` | `44` |
| `optionCount` | 单列滚轮可见行数。 | `number \| string` | `6` |
| `columnsCount` | 可见列数上限；省略时展示全部可用列。 | `number \| string` | - |
| `title` | 工具栏标题与默认弹层无障碍名称；省略时取当前语言包的选择器标题。 | `string` | - |
| `toolbar` | 是否渲染顶部确认/取消工具栏。 | `boolean` | `true` |
| `confirmButtonText` | 覆盖确认按钮的默认本地化文案。 | `string` | - |
| `cancelButtonText` | 覆盖取消按钮的默认本地化文案。 | `string` | - |
| `confirmButtonTextColor` | 指定内置确认按钮文字颜色。 | `string` | - |
| `cancelButtonTextColor` | 指定内置取消按钮文字颜色。 | `string` | - |
| `dynamic` | 设为 `true` 时在底部 `Popup` 弹层中展示选择器。 | `boolean` | `false` |
| `open` | `dynamic` 模式下弹层的受控打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | `dynamic` 模式下弹层的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 动态弹层挂载目标；传 `false` 时原位渲染。 | `string \| HTMLElement \| false` | - |
| `overlayClosable` | 动态模式下点击遮罩是否请求关闭弹层。 | `boolean` | `true` |
| `escToClose` | 动态模式下按 Escape 是否请求关闭弹层。 | `boolean` | `true` |
| `safeArea` | 动态模式下是否开启底部、左侧与右侧安全区内边距适配。 | `boolean` | `false` |

### Picker Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTitle` | `() => ReactNode` | 自定义顶部工具栏标题区内容。 |
| `renderConfirm` | `() => ReactNode` | 自定义顶部工具栏确认区内容；自定义按钮可调用 `PickerInstance.confirm()`。 |
| `renderCancel` | `() => ReactNode` | 自定义顶部工具栏取消区内容；自定义按钮可调用 `PickerInstance.cancel()`。 |

### Picker Events

`PickerSelection` 参数元组结构为 `[values: PickerValue[], indexes: number[], options: PickerColumnOption[]]`。声明式使用组件时，是否关闭弹层由调用方控制。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void` | 滚轮当前候选项变化时触发，先于 `onValueChange` 执行。 |
| `onValueChange` | `(values: PickerValue[]) => void` | 滚轮选择变化后触发，仅接收当前候选值数组。 |
| `onConfirm` | `(values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void` | 点击确认或调用实例 `confirm()` 时触发，携带当前滚轮候选项。 |
| `onCancel` | `(values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void` | 点击取消或调用实例 `cancel()` 时触发，携带当前滚轮候选项。 |
| `onOpenChange` | `(open: boolean) => void` | 动态弹层请求打开或关闭时触发。 |
| `onOpen` | `() => void` | 动态弹层开始打开过渡时触发。 |
| `onOpened` | `() => void` | 动态弹层打开过渡完成时触发。 |
| `onClose` | `() => void` | 动态弹层开始关闭过渡时触发。 |
| `onClosed` | `() => void` | 动态弹层关闭过渡完成时触发。 |
| `onClickOverlay` | `(event: MouseEvent) => void` | 点击动态弹层背景遮罩时触发，接收原生 `MouseEvent`。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 动态弹层收到 Escape 按键时触发，接收原生 `KeyboardEvent`。 |

### Picker Methods

通过 `ref` 获取 `PickerInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `confirm` | `() => void` | 立即停止正在进行的滚轮滚动，并以当前候选项触发确认。 |
| `cancel` | `() => void` | 立即停止正在进行的滚轮滚动，并以当前候选项触发取消。 |

### Picker Service

`Picker.Component` 与 `showPicker.Component` 均指向声明式组件入口。单次服务调用默认挂载到 `document.body`，确认和取消解析结果包含 `state`（`'confirm' | 'cancel'`）、`values`、`indexes` 与 `options`，遮罩关闭或被新调用替换时解析为 `{ state: 'close' }`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `showPicker` | `(options?: PickerOptions \| PickerColumns) => Promise<PickerResolvedData>` | 打开命令式底部选择器，再次调用会结束前一次实例。 |
| `Picker.open` | `(options?: PickerOptions \| PickerColumns) => Promise<PickerResolvedData>` | `showPicker` 的等价静态方法入口。 |
| `showPicker.close` | `() => void` | 请求关闭当前活动中的命令式选择器。 |
| `Picker.close` | `() => void` | `showPicker.close` 的等价静态方法入口。 |
| `Picker.setPropsDefaults` | `(defaults: Partial<PickerProps>) => void` | 配置组件实例与后续命令式调用共用的默认属性（同 `showPicker.setPropsDefaults`）。 |

## Types

```ts
import {
  showPicker,
  Picker,
  type PickerColumnOption,
  type PickerColumns,
  type PickerEmits,
  type PickerFieldNames,
  type PickerInstance,
  type PickerOptions,
  type PickerProps,
  type PickerResolvedData,
  type PickerResolvedState,
  type PickerSelection,
  type PickerSlots,
  type PickerValue,
} from '@maple-design/ui-react'
```

```ts
export type PickerValue = string | number
export type PickerColumns = readonly PickerColumnOption[] | readonly (readonly PickerColumnOption[])[]
export type PickerSelection = [values: PickerValue[], indexes: number[], options: PickerColumnOption[]]
export type PickerResolvedState = "confirm" | "cancel" | "close"
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-picker-background-color` | `var(--mp-sys-color-surface-page)` | `background`, `background-image` |
| `--mp-picker-mask-background-image` | `linear-gradient(180deg, color-mix(in srgb, var(--mp-picker-background-color) 90%, transparent), color-mix(in srgb, var(--mp-picker-background-color) 40%, transparent)), linear-gradient(0deg, color-mix(in srgb, var(--mp-picker-background-color) 90%, transparent), color-mix(in srgb, var(--mp-picker-background-color) 40%, transparent))` | `background-image` |
| `--mp-picker-option-text-color-active` | `var(--mp-picker-option-text-color)` | `color` |
| `--mp-picker-option-check-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-picker-option-check-right` | `12px` | `inset-inline-end` |
| `--mp-picker-option-check-size` | `18px` | `font-size` |
| `--mp-picker-option-disabled-opacity` | `0.5` | `opacity` |
| `--mp-picker-option-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-picker-option-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-picker-option-padding-horizontal` | `28px` | `padding` |
| `--mp-picker-option-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-picker-picked-border` | `1px solid var(--mp-sys-color-border-default)` | `border-bottom`, `border-top` |
| `--mp-picker-scroll-easing` | `cubic-bezier(0.23, 1, 0.68, 1)` | `transition-timing-function` |
| `--mp-picker-title-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-picker-title-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-picker-toolbar-height` | `44px` | `height` |
| `--mp-picker-toolbar-padding` | `0 4px` | `padding` |
| `--mp-picker-transition-duration` | `250ms` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-picker-background-color: var(--mp-sys-color-surface-page);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
