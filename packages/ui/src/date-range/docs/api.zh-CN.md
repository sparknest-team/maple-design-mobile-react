## API

从 `@maple-design/ui-react/date-range` 导入 `DateRange`、`DateRangePicker` 及其属性类型（`DateRangeProps`、`DateRangePickerProps`、`DateRangeInstance`），从 `@maple-design/ui-react/date-range/style` 导入组件样式。

字段只要显式传入 `value` 属性就进入受控模式（即使值为 `undefined`）；非受控用法省略 `value` 并设置 `defaultValue`。

同时设置 `rangeGrouping="endpoint"` 和 `showTime` 时，未选日期的空端点只显示「选择开始」或「选择结束」，为当前端点选定日期后底部按钮才显示该端点的时间；在 `part` 模式下日历底部按钮显示起止时间（无可显示时间时显示「选择时间」），进入时间视图后底部按钮显示对应日期，点击可保留选值并返回日历。弹层模式下，若结束时间早于开始时间，底部操作区上方会显示提示，修正范围后即可确认。

编辑其中一个端点时，另一个未修改的 `Date` 或时间戳端点会完整保留其实际时刻、毫秒数以及夏令时结束重复小时内的原时区偏移（无论使用系统本地时区还是显式 `timeZone`）；在同一重复小时内调整时间同样保留该端点原偏移，再次点击端点当前日期也保留原时刻与毫秒；仅更改日期时保留已有的时分秒与毫秒，若新日期的对应当地时刻因夏令时跳变不存在，则本次选择不改动草稿。

### DateRange 属性

外层原生 `fieldset` 禁用时会关闭弹层编辑并将两个日期端点移出 `Tab` 顺序；直输模式下还会关闭日历并丢弃日历或文本草稿（首个 `legend` 内的控件遵循浏览器原生例外）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | 受控日期范围元组。 |
| `defaultValue` | `DateSelection` | - | 非受控初始日期范围元组。 |
| `rangeGrouping` | `"part" \| "endpoint"` | `"part"` | 按逻辑分区（日期与时间，`"part"`）或按起止端点（`"endpoint"`）组织范围选择流程。 |
| `exchangeTime` | `boolean` | - | 起止顺序颠倒自动交换时是否一并交换时间部分。 |
| `type` | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` | 日期范围选择粒度。 |
| `showTime` | `boolean` | `false` | 是否同时选择具体时刻。 |
| `format` | `string \| ((date: Date) => string)` | - | 显示与手输解析格式。 |
| `valueFormat` | `string` | - | 模型值序列化输出格式。 |
| `timeZone` | `string` | - | IANA 时区标识。 |
| `min` | `string \| number \| Date` | - | 允许选择的最早日期/时刻下界。 |
| `max` | `string \| number \| Date` | - | 允许选择的最晚日期/时刻上界。 |
| `disabledDate` | `(date: Date, endpoint?: 0 \| 1) => boolean` | - | 禁用特定日期回调，接收当前正在编辑的端点。 |
| `disabledTime` | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - | 禁用特定时刻回调，接收当前端点。 |
| `editMode` | `"direct" \| "popup"` | `"popup"` | 编辑模式（原地直输或弹出编辑层）。 |
| `panelType` | `"calendarPicker" \| "calendar" \| "picker"` | `"calendar"` | 内嵌范围面板呈现形式（日历或滚轮）。 |
| `open` | `boolean` | - | 受控控制编辑层显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始显隐状态。 |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | 点击字段整体或仅点击图标打开面板。 |
| `inputEditable` | `boolean` | `true` | 直输模式下是否允许手动输入文本。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 弹层挂载容器（顶层配置优先，传 `false` 原位挂载；矮屏视口下直输弹层自动滚动面板内容并保持操作按钮可见）。 |
| `popupProps` | `DateRangePopupOptions` | - | 直输模式下下拉弹层的定位与外观配置。 |
| `dateRangePickerProps` | `DateRangePickerOptions` | - | 透传给内嵌 `DateRangePicker` 的外观、滚轮、快捷项或视口配置。 |
| `datePickerProps` | `DateRangeCalendarOptions` | - | 内嵌日历视图外观附加配置。 |
| `beforeCommit` | `CommitGuard<DateSelection>` | - | 显式确认保存前的守卫，接收 `{ value, previousValue }`、`done` 与含取消 `signal` 的上下文。 |
| `clearable` | `boolean` | `true` | 是否显示清空入口。 |
| `emptyValue` | `DateEmptyValue` | - | 清空时写入的值；直输清空时若空值工厂同步替换受控值、锁定端点或卸载字段，本次清空取消。 |
| `emptyValues` | `readonly unknown[]` | - | 视为为空值的集合。 |
| `disabled` | `boolean \| boolean[]` | - | 禁用整个范围字段，或通过二元布尔数组分别禁用开始/结束端点。 |
| `readOnly` | `boolean` | - | 是否设为只读。 |
| `readPretty` | `boolean` | - | 是否渲染格式化的纯阅读展示内容。 |
| `emptyText` | `string` | - | 阅读态下值为空时的占位文本。 |
| `placeholder` | `string \| readonly string[]` | - | 统一占位提示或 `[开始占位, 结束占位]` 数组。 |
| `separator` | `string` | `" ~ "` | 起止日期之间的文本分隔符。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 字段与延迟编辑入口尺寸。 |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | 直输字段外观变体。 |
| `hint` | `boolean` | `false` | 直输字段浮动提示开关。 |
| `error` | `boolean` | - | 直输字段错误状态外观。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `loading` | `boolean` | `false` | 显示加载反馈（编辑入口仍可打开）。 |
| `loadingMode` | `"default" \| "line"` | `"default"` | 加载指示器模式。 |

### DateRange 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderSeparator` | `() => ReactNode` | 自定义起止端点之间的分隔节点，优先级高于 `separator`。 |
| `renderSelected` | `() => ReactNode` | 自定义字段内已选范围的展示内容。 |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | 自定义尾部日历/展开图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空图标按钮，需透传 `scope.buttonProps`。 |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态渲染。 |
| `prefix` | `ReactNode` | 直输字段前置装饰节点。 |
| `suffix` | `ReactNode` | 直输字段后置装饰节点。 |

### DateRange 事件回调

取消弹层编辑或禁用原生 `fieldset` 后，随后到达的旧日期选择、快捷项、日历翻页、端点切换及日期/时间视图切换事件都会被丢弃；提交手输值时若在 `onSelect` 内同步替换受控值或卸载字段，旧草稿不会继续提交。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 已提交范围模型值更新时触发。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 已提交范围值变化时触发。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 草稿端点选择变化时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 编辑层展开或关闭请求时触发。 |
| `onClear` | `() => void` | 清空范围字段时触发。 |

### DateRange 实例方法

通过 `ref` 获取 `DateRangeInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦范围字段端点（`0` 对应开始端，`1` 对应结束端）。 |
| `blur` | `() => void` | 使当前焦点端点失焦。 |

### DateRangePicker 属性

按 `part` 分组时，连续选择周或季度会依次填入同一份草稿的起止值（即使两次点击被 React 批处理合并到同一次更新）。半小时快选按当前活动端点精确到毫秒校验每个候选时刻。月历、滚动月份和周栏支持方向键跳过禁用日期移动焦点，`Home` 与 `End` 在当前行内移动焦点而不改选日期。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | 受控日期范围元组。 |
| `defaultValue` | `DateSelection` | - | 非受控初始日期范围元组。 |
| `rangeGrouping` | `"part" \| "endpoint"` | `"part"` | 范围选择分组方式。 |
| `exchangeTime` | `boolean` | - | 起止翻转时是否同步交换时间。 |
| `disableConfirm` | `boolean` | `true` | 有效范围完成时是否立即提交；设为 `false` 需显式确认（若选择回调同步替换受控值或切为显式确认，原提议不会立即提交）。 |
| `type` | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` | 选择粒度。 |
| `showTime` | `boolean` | `false` | 是否同时选择具体时刻。 |
| `format` | `string \| ((date: Date) => string)` | - | 显示格式化规则。 |
| `valueFormat` | `string` | - | 模型序列化格式字符串。 |
| `timeZone` | `string` | - | IANA 时区标识。 |
| `presentation` | `"calendarPicker" \| "calendar" \| "picker"` | `"calendarPicker"` | 独立范围面板呈现样式。 |
| `interactiveMode` | `"page" \| "scroll" \| "line"` | `"page"` | 日精度日历交互视图。 |
| `useVirtualScroll` | `boolean` | `true` | `"scroll"` 模式下是否开启虚拟化。 |
| `dateFields` | `readonly DatePickerField[]` | - | 滚轮可见日期列。 |
| `timeFields` | `readonly TimePickerField[]` | - | 滚轮可见时间列。 |
| `pickerProps` | `Partial<PickerProps>` | - | 底层滚轮 `Picker` 配置。 |
| `min` | `string \| number \| Date` | - | 最早可选边界（精确到毫秒）。 |
| `max` | `string \| number \| Date` | - | 最晚可选边界（精确到毫秒）。 |
| `disabledDate` | `(date: Date, endpoint?: 0 \| 1) => boolean` | - | 禁用日期判断回调。 |
| `disabledTime` | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - | 禁用时刻判断回调。 |
| `pickerValue` | `DateSelection` | - | 受控控制日历视口页面。 |
| `defaultPickerValue` | `DateSelection` | - | 非受控初始日历视口页面。 |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | 快捷范围项；函数型快捷值在每次点击时重新计算，无效结果保留当前预览与草稿，有效选择在需确认模式下等待确认。内置「今天」和「本周」从所配时区零点起算，「本周」遵循 `dayStartOfWeek`。 |
| `previewShortcut` | `boolean` | `true` | 是否支持快捷项范围预览。 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | 一周首日配置。 |
| `showCurrent` | `boolean` | `true` | 是否标记今天。 |
| `disabled` | `boolean \| boolean[]` | - | 禁用面板或指定端点。 |
| `readonly` | `boolean` | `false` | 是否设为只读。 |

### DateRangePicker 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | 自定义底部附加内容。 |
| `renderActions` | `(scope: DateActionScope) => ReactNode` | 自定义底部操作按钮区。 |

### DateRangePicker 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 已提交范围模型更新时触发。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 已提交范围值变化时触发。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 范围草稿选择变动时触发。 |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 有效范围确认提交时触发。 |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | 日历视口翻页时首先触发，报告拟展示视口日期。 |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 日历视口切换时触发，提供日期对象与显示文本。 |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | 成功激活某个有效快捷项时触发。 |

### DateRangePicker 实例引用

`ref` 转发至 `DateRangePicker` 根部原生 `HTMLDivElement`。
