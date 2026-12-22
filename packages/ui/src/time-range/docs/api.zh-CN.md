## API

从 `@maple-design/ui-react/time-range` 导入 `TimeRange`（含 `TimeRange.Picker`）、`TimeRangePicker` 及类型 `TimeRangeProps`、`TimeRangePickerProps`、`TimeRangeInstance`、`TimeRangePickerInstance`、`TimeRangePickerActions`，从 `@maple-design/ui-react/time-range/style` 导入组件样式。

### TimeRange Props

字段只要显式传入 `value` 属性即进入受控模式（即使值为 `undefined`）；非受控用法请省略 `value` 并设置 `defaultValue`。直输模式下，只读输入框仍可接收焦点，聚焦或点击输入端均保留面板原有的活动端点；若 `emptyValue` 工厂函数或 `onClear` 同步替换值、禁用字段或卸载组件，本次清空会被取消；原生 `fieldset` 禁用时会关闭直输时间面板并丢弃未提交草稿（首个 `legend` 内的控件遵循原生例外）；空间受限时直输弹层内部可滚动并保持底部操作区可见。取消弹层编辑会终止滚轮动画并丢弃尚未发布的选值。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控起止时间范围二元组。 | `(TimeValue \| undefined)[] \| null \| undefined` | - |
| `defaultValue` | 非受控初始起止时间范围数组。 | `(TimeValue \| undefined)[]` | - |
| `rangeGrouping` | 按逻辑部分或按起止端点组织范围滚轮选择。 | `'part' \| 'endpoint'` | `'part'` |
| `showNextDay` | 跨日时间段（结束时间早于开始时间）是否显示次日标记。 | `boolean` | `false` |
| `separator` | 起止时间值之间的文本分隔符。 | `string` | `' ~ '` |
| `placeholder` | 起止输入端占位文案（可传字符串或起止二元数组）。 | `string \| readonly string[]` | - |
| `format` | 时间展示与输出格式。 | `string` | `'HH:mm:ss'` |
| `use12Hours` | 是否启用十二小时制（AM/PM）。 | `boolean` | `false` |
| `timeFields` | 显式配置面板可见的时间滚轮列。 | `readonly TimePickerField[]` | - |
| `step` | 配置时、分、秒各自的步长。 | `TimeStep` | - |
| `min` | 允许选择的最早时间（含端点）。 | `string` | - |
| `max` | 允许选择的最晚时间（含端点）。 | `string` | - |
| `disabledHours` | 返回禁用小时列表的规则函数。 | `TimeDisabledRules['disabledHours']` | - |
| `disabledMinutes` | 返回禁用分钟列表的规则函数。 | `TimeDisabledRules['disabledMinutes']` | - |
| `disabledSeconds` | 返回禁用秒数列表的规则函数。 | `TimeDisabledRules['disabledSeconds']` | - |
| `hideDisabledOptions` | 是否从滚轮中隐藏禁用选项。 | `boolean` | `false` |
| `showNowButton` | 面板底部是否显示“此刻”快捷操作。 | `boolean` | `true` |
| `editMode` | 编辑模式：移动端弹层或直输下拉面板。 | `'popup' \| 'direct'` | `'popup'` |
| `open` | 受控控制编辑面板显隐。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始面板显隐状态。 | `boolean` | `false` |
| `openTriggerTarget` | 点击打开面板的区域：整个字段或仅尾部图标按钮。 | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | `editMode="direct"` 下是否允许在起止输入框内直接手输时间。 | `boolean` | `false` |
| `popupContainer` | 挂载容器（优先级高于 `popupProps.popupContainer`，传 `false` 原位挂载）。 | `string \| HTMLElement \| false` | - |
| `popupProps` | 直输下拉浮层外观配置（可接收 `onOpen` 与 `onClose` 通知，开关状态设置在字段顶层）。 | `TimePopupPresentationProps<Partial<TriggerProps>>` | - |
| `timeRangePickerProps` | 内嵌 `TimeRangePicker` 面板外观配置（模型、规则与事件由字段顶层提供）。 | `TimePanelPresentationProps<TimeRangePickerProps>` | - |
| `pickerProps` | 透传给底层滚轮 `Picker` 的外观参数。 | `TimeWheelPresentationProps<PickerProps>` | - |
| `beforeCommit` | 显式保存前的异步守卫，接收 `({ value, previousValue }, done, { signal })`。 | `CommitGuard<TimeRangeModelValue>` | - |
| `clearable` | 是否启用清空按钮。 | `boolean` | `false` |
| `emptyValue` | 清空时写入的模型值或工厂函数。 | `TimeRangeModelValue \| (() => TimeRangeModelValue)` | `undefined` |
| `emptyValues` | 判定为空值的列表。 | `readonly unknown[]` | `[undefined, null, '']` |
| `disabled` | 禁用字段编辑与弹层打开。 | `boolean` | `undefined` |
| `readOnly` | 设为只读状态。 | `boolean` | `undefined` |
| `readPretty` | 切换为格式化纯阅读内容。 | `boolean` | `undefined` |
| `emptyText` | 纯阅读态下空值的占位文案。 | `string` | `'-'` |
| `size` | 直输字段及延迟编辑触发入口尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 直输字段外观变体。 | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `hint` | 直输字段是否启用浮动提示。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 显示加载反馈（编辑触发入口仍可打开）。 | `boolean` | `false` |
| `loadingMode` | 加载指示器形态。 | `'default' \| 'line'` | `'default'` |

### TimeRange Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 字段前置内容节点。 |
| `suffix` | `ReactNode` | 字段后置内容节点。 |
| `renderSeparator` | `() => ReactNode` | 自定义起止输入端之间的分隔节点。 |
| `renderSelected` | `() => ReactNode` | 自定义字段内已选时间范围的展示内容。 |
| `renderSuffixIcon` | `(scope: TimeSuffixIconSlotProps) => ReactNode` | 自定义尾部时间触发图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮图标。 |
| `renderRead` | `(scope: { value: TimeRangeModelValue; text: string }) => ReactNode` | 自定义 `readPretty` 纯阅读态展示内容。 |
| `renderExtra` | `() => ReactNode` | 自定义面板底部附加说明区。 |
| `renderActions` | `(actions: TimeRangePickerActions) => ReactNode` | 自定义面板底部操作区，可通过 `actions.canConfirm` 控制确认按钮禁用态。 |

### TimeRange Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: TimeRangeModelValue) => void` | 时间范围模型值提交更新时触发。 |
| `onChange` | `(value: TimeRangeModelValue, dates: (Date \| undefined)[] \| undefined) => void` | 已提交的时间范围发生变化时触发。 |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | 面板滚轮滚动产生草稿选择时触发。 |
| `onClear` | `() => void` | 执行清空操作时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 请求打开或关闭编辑器时触发。 |

### TimeRange Methods

通过 `ref` 获取 `TimeRangeInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定范围端点（`0` 对应开始端，`1` 对应结束端，默认为 `0`）。 |
| `blur` | `() => void` | 移出当前输入框或延迟编辑器的焦点。 |

### TimeRangePicker Props

独立面板 `TimeRangePicker`（同 `TimeRange.Picker`）在传入 `value={undefined}` 时保持受控空模型状态。`ref`（类型 `TimeRangePickerInstance`）指向面板根 `HTMLDivElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控起止时间范围数组。 | `(TimeValue \| undefined)[]` | - |
| `defaultValue` | 非受控初始起止时间范围数组。 | `(TimeValue \| undefined)[]` | - |
| `disableConfirm` | 启用后有效范围选择立即提交；设为 `false` 提供显式确认步骤。 | `boolean` | `false` |
| `rangeGrouping` | 按逻辑部分或按起止端点组织范围滚轮选择。 | `'part' \| 'endpoint'` | `'part'` |
| `showNextDay` | 跨日时间段显示次日标记。 | `boolean` | `false` |
| `format` | 时间格式字符串。 | `string` | `'HH:mm:ss'` |
| `use12Hours` | 是否启用十二小时制。 | `boolean` | `false` |
| `timeFields` | 配置可见滚轮列。 | `readonly TimePickerField[]` | - |
| `step` | 时、分、秒步长配置。 | `TimeStep` | - |
| `min` | 包含端点的最早可选时间。 | `string` | - |
| `max` | 包含端点的最晚可选时间。 | `string` | - |
| `disabledHours` | 禁用小时规则函数。 | `TimeDisabledRules['disabledHours']` | - |
| `disabledMinutes` | 禁用分钟规则函数。 | `TimeDisabledRules['disabledMinutes']` | - |
| `disabledSeconds` | 禁用秒数规则函数。 | `TimeDisabledRules['disabledSeconds']` | - |
| `hideDisabledOptions` | 是否从滚轮中隐藏禁用选项。 | `boolean` | `false` |
| `showNowButton` | 是否显示“此刻”快捷按钮。 | `boolean` | `true` |
| `disabled` | 是否禁用滚轮与操作按钮。 | `boolean` | `false` |
| `readOnly` | 是否将面板设为只读。 | `boolean` | `false` |
| `elevation` | 独立面板卡片阴影层级。 | `boolean \| number` | `false` |
| `pickerProps` | 底层滚轮外观配置。 | `TimeWheelPresentationProps<PickerProps>` | - |

### TimeRangePicker Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | 面板底部自定义附加内容。 |
| `renderActions` | `(actions: TimeRangePickerActions) => ReactNode` | 自定义底部操作区（`actions` 提供 `value`、`canConfirm`、`nowDisabled`、`selectNow()`、`confirm()`）。 |

### TimeRangePicker Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string[]) => void` | 已提交的时间范围模型更新时触发。 |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | 草稿滚轮选择变化时触发。 |
| `onChange` | `(value: string[], dates: Date[]) => void` | 已提交的时间范围值发生改变时触发。 |
| `onConfirm` | `(value: string[], dates: Date[]) => void` | 有效确认提交时触发。 |

## Types

```ts
import {
  TimeRange,
  TimeRangePicker,
  type TimePickerField,
  type TimeRangeActionsSlotProps,
  type TimeRangeEditMode,
  type TimeRangeEmits,
  type TimeRangeExpose,
  type TimeRangeInstance,
  type TimeRangeModelValue,
  type TimeRangePickerActions,
  type TimeRangePickerEmits,
  type TimeRangePickerInstance,
  type TimeRangePickerProps,
  type TimeRangePickerSlots,
  type TimeRangeProps,
  type TimeRangeReadSlotProps,
  type TimeRangeSlots,
} from '@maple-design/ui-react'
```

```ts
export type TimeRangePickerInstance = HTMLDivElement
export type TimeRangeReadSlotProps = Parameters<NonNullable<TimeRangeProps["renderRead"]>>[0]
export type TimeRangeActionsSlotProps = Parameters<NonNullable<TimeRangeProps["renderActions"]>>[0]
export type TimeRangeEditMode = NonNullable<TimeRangeProps["editMode"]>
export type TimeRangeModelValue = (TimeValue | undefined)[] | null | undefined
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-time-range-picker-background-color` | `var(--mp-sys-color-surface-overlay)` | `background`, `background-image` |
| `--mp-time-range-picker-border-radius` | `var(--mp-time-picker-border-radius, 4px)` | `border-radius` |
| `--mp-time-range-picker-column-label-height` | `var(--mp-internal-temporal-panel-column-label-height)` | `height` |
| `--mp-time-range-picker-next-day-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-time-range-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-time-range-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-time-range-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-time-range-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-time-range-picker-background-color: var(--mp-sys-color-surface-overlay);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
