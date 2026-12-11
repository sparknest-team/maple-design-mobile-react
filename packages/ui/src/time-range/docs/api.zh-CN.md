## TimeRange API

从 `@maple-design/ui-react/time-range` 导入 `TimeRange`（含 `TimeRange.Picker`）、`TimeRangePicker` 及类型 `TimeRangeProps`、`TimeRangePickerProps`、`TimeRangeInstance`、`TimeRangePickerInstance`、`TimeRangePickerActions`，从 `@maple-design/ui-react/time-range/style` 导入组件样式。

### TimeRange 属性

字段只要显式传入 `value` 属性即进入受控模式（即使值为 `undefined`）；非受控用法请省略 `value` 并设置 `defaultValue`。直输模式下，只读输入框仍可接收焦点，聚焦或点击输入端均保留面板原有的活动端点；若 `emptyValue` 工厂函数或 `onClear` 同步替换值、禁用字段或卸载组件，本次清空会被取消；原生 `fieldset` 禁用时会关闭直输时间面板并丢弃未提交草稿（首个 `legend` 内的控件遵循原生例外）；空间受限时直输弹层内部可滚动并保持底部操作区可见。取消弹层编辑会终止滚轮动画并丢弃尚未发布的选值。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `(TimeValue \| undefined)[] \| null \| undefined` | - | 受控起止时间范围二元组。 |
| `defaultValue` | `(TimeValue \| undefined)[]` | - | 非受控初始起止时间范围数组。 |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | 按逻辑部分或按起止端点组织范围滚轮选择。 |
| `showNextDay` | `boolean` | `false` | 跨日时间段（结束时间早于开始时间）是否显示次日标记。 |
| `separator` | `string` | `' ~ '` | 起止时间值之间的文本分隔符。 |
| `placeholder` | `string \| readonly string[]` | - | 起止输入端占位文案（可传字符串或起止二元数组）。 |
| `format` | `string` | `'HH:mm:ss'` | 时间展示与输出格式。 |
| `use12Hours` | `boolean` | `false` | 是否启用十二小时制（AM/PM）。 |
| `timeFields` | `readonly TimePickerField[]` | - | 显式配置面板可见的时间滚轮列。 |
| `step` | `TimeStep` | - | 配置时、分、秒各自的步长。 |
| `min` | `string` | - | 允许选择的最早时间（含端点）。 |
| `max` | `string` | - | 允许选择的最晚时间（含端点）。 |
| `disabledHours` | `TimeDisabledRules['disabledHours']` | - | 返回禁用小时列表的规则函数。 |
| `disabledMinutes` | `TimeDisabledRules['disabledMinutes']` | - | 返回禁用分钟列表的规则函数。 |
| `disabledSeconds` | `TimeDisabledRules['disabledSeconds']` | - | 返回禁用秒数列表的规则函数。 |
| `hideDisabledOptions` | `boolean` | `false` | 是否从滚轮中隐藏禁用选项。 |
| `showNowButton` | `boolean` | `true` | 面板底部是否显示“此刻”快捷操作。 |
| `editMode` | `'popup' \| 'direct'` | `'popup'` | 编辑模式：移动端弹层或直输下拉面板。 |
| `open` | `boolean` | `undefined` | 受控控制编辑面板显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始面板显隐状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 点击打开面板的区域：整个字段或仅尾部图标按钮。 |
| `inputEditable` | `boolean` | `false` | `editMode="direct"` 下是否允许在起止输入框内直接手输时间。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 挂载容器（优先级高于 `popupProps.popupContainer`，传 `false` 原位挂载）。 |
| `popupProps` | `TimePopupPresentationProps<Partial<TriggerProps>>` | - | 直输下拉浮层外观配置（可接收 `onOpen` 与 `onClose` 通知，开关状态设置在字段顶层）。 |
| `timeRangePickerProps` | `TimePanelPresentationProps<TimeRangePickerProps>` | - | 内嵌 `TimeRangePicker` 面板外观配置（模型、规则与事件由字段顶层提供）。 |
| `pickerProps` | `TimeWheelPresentationProps<PickerProps>` | - | 透传给底层滚轮 `Picker` 的外观参数。 |
| `beforeCommit` | `CommitGuard<TimeRangeModelValue>` | - | 显式保存前的异步守卫，接收 `({ value, previousValue }, done, { signal })`。 |
| `clearable` | `boolean` | `false` | 是否启用清空按钮。 |
| `emptyValue` | `TimeRangeModelValue \| (() => TimeRangeModelValue)` | `undefined` | 清空时写入的模型值或工厂函数。 |
| `emptyValues` | `readonly unknown[]` | `[undefined, null, '']` | 判定为空值的列表。 |
| `disabled` | `boolean` | `undefined` | 禁用字段编辑与弹层打开。 |
| `readOnly` | `boolean` | `undefined` | 设为只读状态。 |
| `readPretty` | `boolean` | `undefined` | 切换为格式化纯阅读内容。 |
| `emptyText` | `string` | `'-'` | 纯阅读态下空值的占位文案。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 直输字段及延迟编辑触发入口尺寸。 |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | 直输字段外观变体。 |
| `hint` | `boolean` | `false` | 直输字段是否启用浮动提示。 |
| `line` | `boolean` | `true` | `standard` 变体是否显示底线。 |
| `error` | `boolean` | `undefined` | 是否展示错误状态。 |
| `loading` | `boolean` | `false` | 显示加载反馈（编辑触发入口仍可打开）。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示器形态。 |
| `textColor` | `string` | - | 自定义字段文字颜色。 |
| `focusColor` | `string` | - | 自定义字段聚焦高亮色。 |
| `blurColor` | `string` | - | 自定义字段未聚焦颜色。 |

### TimeRange 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 字段前置内容节点。 |
| `suffix` | `ReactNode` | 字段后置内容节点。 |
| `renderSeparator` | `() => ReactNode` | 自定义起止输入端之间的分隔节点。 |
| `renderSelected` | `() => ReactNode` | 自定义字段内已选时间范围的展示内容。 |
| `renderSuffixIcon` | `(scope: TimeSuffixIconScope) => ReactNode` | 自定义尾部时间触发图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮图标。 |
| `renderRead` | `(scope: { value: TimeRangeModelValue; text: string }) => ReactNode` | 自定义 `readPretty` 纯阅读态展示内容。 |
| `renderExtra` | `() => ReactNode` | 自定义面板底部附加说明区。 |
| `renderActions` | `(actions: TimeRangePickerActions) => ReactNode` | 自定义面板底部操作区，可通过 `actions.canConfirm` 控制确认按钮禁用态。 |

### TimeRange 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: TimeRangeModelValue) => void` | 时间范围模型值提交更新时触发。 |
| `onChange` | `(value: TimeRangeModelValue, dates: (Date \| undefined)[] \| undefined) => void` | 已提交的时间范围发生变化时触发。 |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | 面板滚轮滚动产生草稿选择时触发。 |
| `onClear` | `() => void` | 执行清空操作时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 请求打开或关闭编辑器时触发。 |

### TimeRange 实例方法

通过 `ref` 获取 `TimeRangeInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定范围端点（`0` 对应开始端，`1` 对应结束端，默认为 `0`）。 |
| `blur` | `() => void` | 移出当前输入框或延迟编辑器的焦点。 |

### TimeRangePicker 属性

独立面板 `TimeRangePicker`（同 `TimeRange.Picker`）在传入 `value={undefined}` 时保持受控空模型状态。`ref`（类型 `TimeRangePickerInstance`）指向面板根 `HTMLDivElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `(TimeValue \| undefined)[]` | - | 受控起止时间范围数组。 |
| `defaultValue` | `(TimeValue \| undefined)[]` | - | 非受控初始起止时间范围数组。 |
| `disableConfirm` | `boolean` | `false` | 启用后有效范围选择立即提交；设为 `false` 提供显式确认步骤。 |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | 按逻辑部分或按起止端点组织范围滚轮选择。 |
| `showNextDay` | `boolean` | `false` | 跨日时间段显示次日标记。 |
| `format` | `string` | `'HH:mm:ss'` | 时间格式字符串。 |
| `use12Hours` | `boolean` | `false` | 是否启用十二小时制。 |
| `timeFields` | `readonly TimePickerField[]` | - | 配置可见滚轮列。 |
| `step` | `TimeStep` | - | 时、分、秒步长配置。 |
| `min` | `string` | - | 包含端点的最早可选时间。 |
| `max` | `string` | - | 包含端点的最晚可选时间。 |
| `disabledHours` | `TimeDisabledRules['disabledHours']` | - | 禁用小时规则函数。 |
| `disabledMinutes` | `TimeDisabledRules['disabledMinutes']` | - | 禁用分钟规则函数。 |
| `disabledSeconds` | `TimeDisabledRules['disabledSeconds']` | - | 禁用秒数规则函数。 |
| `hideDisabledOptions` | `boolean` | `false` | 是否从滚轮中隐藏禁用选项。 |
| `showNowButton` | `boolean` | `true` | 是否显示“此刻”快捷按钮。 |
| `disabled` | `boolean` | `false` | 是否禁用滚轮与操作按钮。 |
| `readOnly` | `boolean` | `false` | 是否将面板设为只读。 |
| `elevation` | `boolean \| number` | `false` | 独立面板卡片阴影层级。 |
| `pickerProps` | `TimeWheelPresentationProps<PickerProps>` | - | 底层滚轮外观配置。 |

### TimeRangePicker 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | 面板底部自定义附加内容。 |
| `renderActions` | `(actions: TimeRangePickerActions) => ReactNode` | 自定义底部操作区（`actions` 提供 `value`、`canConfirm`、`nowDisabled`、`selectNow()`、`confirm()`）。 |

### TimeRangePicker 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string[]) => void` | 已提交的时间范围模型更新时触发。 |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | 草稿滚轮选择变化时触发。 |
| `onChange` | `(value: string[], dates: Date[]) => void` | 已提交的时间范围值发生改变时触发。 |
| `onConfirm` | `(value: string[], dates: Date[]) => void` | 有效确认提交时触发。 |
