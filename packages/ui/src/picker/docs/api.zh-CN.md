## Picker API

从 `@maple-design/ui-react/picker` 导入 `Picker`、`showPicker` 及公开类型 `PickerOptions`、`PickerResolvedData`、`PickerResolvedState`、`PickerProps`、`PickerInstance`、`PickerEmits`、`PickerSlots`、`PickerValue`、`PickerSelection`、`PickerColumns`、`PickerFieldNames`、`PickerColumnOption`。通过 `@maple-design/ui-react/picker/style` 加载滚轮和弹层样式。

### Picker 属性

`PickerColumnOption` 原始选项支持 `text`、`value`（省略时回退使用该项文案）、`children`、`disabled`、`className` 与 `textClassName`。根元素传入的 `aria-describedby` 和 `aria-invalid` 也会应用到各滚轮列，并与外层 `Form.Item` 错误反馈合并。React `Activity` 重新显示选择器时，滚轮从当前受控值或上次已提交的非受控值恢复，恢复过程保持选值回调静默。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `readonly PickerValue[]` | `undefined` | 受控滚轮值数组；传入新数组时同步候选值，保留同一数组引用时允许继续编辑本地候选值。 |
| `defaultValue` | `readonly PickerValue[]` | `[]` | 非受控初始值数组。 |
| `columns` | `PickerColumns` | `[]` | 单列选项数组、多列独立选项二维数组，或 `cascade` 模式下的树形选项数组。 |
| `fieldNames` | `PickerFieldNames` | - | 用 `label`（默认 `'text'`）、`value`、`children`、`disabled` 映射选项字段名。 |
| `disabled` | `boolean` | `false` | 是否禁用滚轮滚动、选项点选与确认按钮。 |
| `selectedValues` | `readonly PickerValue[]` | `[]` | 使用勾选图标标记已保存的值；当前滚轮选中行通过 `aria-selected` 独立标识。 |
| `cascade` | `boolean` | `false` | 是否根据当前激活选项的子项自动级联推导后续列。 |
| `columnLabels` | `readonly string[]` | - | 按列顺序提供各滚轮列的无障碍名称；省略时由标题和从 1 开始的列序号组成。 |
| `optionHeight` | `number \| string` | `44` | 单个滚轮选项行高度（默认 `44px`）。 |
| `optionCount` | `number \| string` | `6` | 单列滚轮可见行数。 |
| `columnsCount` | `number \| string` | - | 可见列数上限；省略时展示全部可用列。 |
| `title` | `string` | - | 工具栏标题与默认弹层无障碍名称；省略时取当前语言包的选择器标题。 |
| `toolbar` | `boolean` | `true` | 是否渲染顶部确认/取消工具栏。 |
| `confirmButtonText` | `string` | - | 覆盖确认按钮的默认本地化文案。 |
| `cancelButtonText` | `string` | - | 覆盖取消按钮的默认本地化文案。 |
| `confirmButtonTextColor` | `string` | - | 指定内置确认按钮文字颜色。 |
| `cancelButtonTextColor` | `string` | - | 指定内置取消按钮文字颜色。 |
| `dynamic` | `boolean` | `false` | 设为 `true` 时在底部 `Popup` 弹层中展示选择器。 |
| `open` | `boolean` | `undefined` | `dynamic` 模式下弹层的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | `dynamic` 模式下弹层的非受控初始打开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 动态弹层挂载目标；传 `false` 时原位渲染。 |
| `overlayClosable` | `boolean` | `true` | 动态模式下点击遮罩是否请求关闭弹层。 |
| `escToClose` | `boolean` | `true` | 动态模式下按 Escape 是否请求关闭弹层。 |
| `safeArea` | `boolean` | `false` | 动态模式下是否开启底部、左侧与右侧安全区内边距适配。 |

### Picker 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTitle` | `() => ReactNode` | 自定义顶部工具栏标题区内容。 |
| `renderConfirm` | `() => ReactNode` | 自定义顶部工具栏确认区内容；自定义按钮可调用 `PickerInstance.confirm()`。 |
| `renderCancel` | `() => ReactNode` | 自定义顶部工具栏取消区内容；自定义按钮可调用 `PickerInstance.cancel()`。 |

### Picker 事件回调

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

### Picker 实例方法

通过 `ref` 获取 `PickerInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `confirm` | `() => void` | 立即停止正在进行的滚轮滚动，并以当前候选项触发确认。 |
| `cancel` | `() => void` | 立即停止正在进行的滚轮滚动，并以当前候选项触发取消。 |

### 命令式调用方法

`Picker.Component` 与 `showPicker.Component` 均指向声明式组件入口。单次服务调用默认挂载到 `document.body`，确认和取消解析结果包含 `state`（`'confirm' | 'cancel'`）、`values`、`indexes` 与 `options`，遮罩关闭或被新调用替换时解析为 `{ state: 'close' }`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `showPicker` | `(options?: PickerOptions \| PickerColumns) => Promise<PickerResolvedData>` | 打开命令式底部选择器，再次调用会结束前一次实例。 |
| `Picker.open` | `(options?: PickerOptions \| PickerColumns) => Promise<PickerResolvedData>` | `showPicker` 的等价静态方法入口。 |
| `showPicker.close` | `() => void` | 请求关闭当前活动中的命令式选择器。 |
| `Picker.close` | `() => void` | `showPicker.close` 的等价静态方法入口。 |
| `Picker.setPropsDefaults` | `(defaults: Partial<PickerProps>) => void` | 配置组件实例与后续命令式调用共用的默认属性（同 `showPicker.setPropsDefaults`）。 |

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-picker-background-color` | 选择器面板背景色。 |
| `--mp-picker-mask-background-image` | 滚轮上下渐变遮罩背景图。 |
| `--mp-picker-toolbar-height` | 顶部工具栏高度。 |
| `--mp-picker-toolbar-padding` | 顶部工具栏内边距。 |
| `--mp-picker-title-font-size` | 工具栏标题字号。 |
| `--mp-picker-title-text-color` | 工具栏标题文字颜色。 |
| `--mp-picker-picked-border` | 中间选中行上下分隔边框样式。 |
| `--mp-picker-option-font-size` | 滚轮选项字号。 |
| `--mp-picker-option-padding-horizontal` | 滚轮选项水平内边距。 |
| `--mp-picker-option-text-color` | 普通未激活选项文字颜色。 |
| `--mp-picker-option-active-text-color` | 当前滚轮中心选中项文字颜色。 |
| `--mp-picker-option-disabled-text-color` | 禁用选项文字颜色。 |
| `--mp-picker-option-disabled-opacity` | 禁用选项不透明度。 |
| `--mp-picker-option-check-size` | `selectedValues` 勾选图标尺寸。 |
| `--mp-picker-option-check-color` | `selectedValues` 勾选图标颜色。 |
| `--mp-picker-option-check-right` | `selectedValues` 勾选图标距行内末端的偏移。 |
| `--mp-picker-transition-duration` | 滚轮吸附动画过渡时长。 |
| `--mp-picker-scroll-easing` | 滚轮惯性滚动缓动曲线。 |
