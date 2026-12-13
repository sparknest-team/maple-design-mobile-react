## API

从 `@maple-design/ui-react/date` 导入 `Date`、`DatePicker` 及其属性类型（`DateProps`、`DatePickerProps`、`DateInstance`），从 `@maple-design/ui-react/date/style` 导入组件样式。

字段只要显式传入 `value` 属性即进入受控模式（即使值为 `undefined`）；非受控用法需省略 `value` 并设置 `defaultValue`。启用 `showTime` 后，在日历或滚轮中仅更改日期时仍保留原有的时、分、秒与毫秒。

### Date 属性

直输模式下，外层原生 `fieldset` 禁用时会关闭日历弹层并丢弃日历或文本草稿；首个 `legend` 内的控件遵循浏览器原生例外。可通过静态方法 `Date.setPropsDefaults()` 配置 `Date` 字段及其内嵌日历的全局默认属性（如 `defaultPickerValue`、`showNowButton`），组件上直接传入的属性优先级更高。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | 受控日期值（支持 `Date`、时间戳、日期字符串或数组）。 |
| `defaultValue` | `DateSelection` | - | 非受控初始日期值。 |
| `type` | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` | 日期选择粒度。 |
| `showTime` | `boolean` | `false` | 是否同时选择具体时刻。 |
| `range` | `boolean` | `false` | 是否启用范围选择。 |
| `multiple` | `boolean` | `false` | 是否启用多日期选择。 |
| `format` | `string \| ((date: Date) => string)` | - | 显示与手输解析使用的日期格式。 |
| `valueFormat` | `string` | - | 输出模型值的序列化格式字符串。 |
| `timeZone` | `string` | - | IANA 时区标识：`Date` 对象与时间戳代表确定时刻，字符串按指定时区当地时间解释；夏令时跳过的不存在时间会被拒绝，重复出现的时间字符串取第一次出现时刻。 |
| `min` | `string \| number \| Date` | - | 允许选择的最早日期/时刻下界。 |
| `max` | `string \| number \| Date` | - | 允许选择的最晚日期/时刻上界。 |
| `disabledDate` | `(date: Date, endpoint?: 0 \| 1) => boolean` | - | 禁用特定日期的判断回调，接收当前端点。 |
| `disabledTime` | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - | 禁用特定时分秒的判断回调。 |
| `editMode` | `"direct" \| "popup"` | `"popup"` | 编辑模式：`"direct"` 原地输入加下拉面板，`"popup"` 移动端弹出编辑层。 |
| `panelType` | `"calendarPicker" \| "calendar" \| "picker"` | `"calendar"` | 内嵌选择面板呈现形式（日历或滚轮）。 |
| `interactiveMode` | `"page" \| "scroll" \| "line"` | `"page"` | 日精度日历交互视图：按月翻页（`"page"`）、连续滚动月份（`"scroll"`）或单周行（`"line"`），开启 `showTime` 时同样支持切换。 |
| `useVirtualScroll` | `boolean` | `true` | `"scroll"` 模式下是否启用月份列表虚拟滚动。 |
| `open` | `boolean` | - | 受控控制编辑面板或弹层的打开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始打开状态。 |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | 点击字段整体或仅点击右侧图标时打开面板。 |
| `inputEditable` | `boolean` | `true` | 直输模式下是否允许键盘手动输入日期文本。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 弹层挂载容器；顶层配置优先于 `popupProps`，传 `false` 在原位挂载。矮屏视口下直输弹层会自动滚动面板主体并保持底部操作按钮可见。 |
| `popupProps` | `DatePopupOptions` | - | 直输模式下下拉弹层的定位与外观配置（打开状态与回调请直接设置在字段上）。 |
| `datePickerProps` | `DatePickerOptions` | - | 透传给内嵌日历/滚轮面板的外观、滚轮列、快捷项或视口配置。 |
| `beforeCommit` | `CommitGuard<DateSelection>` | - | 显式确认保存前的守卫，接收 `{ value, previousValue }`、`done` 完成回调及含 `signal` 的上下文。 |
| `clearable` | `boolean` | `true` | 是否显示清空控件。 |
| `emptyValue` | `DateEmptyValue` | - | 清空操作写入的值；直输字段清空时，若空值工厂函数同步替换受控值、锁定端点或卸载字段，本次清空会取消。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的列表。 |
| `disabled` | `boolean \| boolean[]` | - | 是否禁用字段或指定端点。 |
| `readOnly` | `boolean` | - | 是否设为只读。 |
| `readPretty` | `boolean` | - | 是否切换为格式化的纯阅读展示态。 |
| `emptyText` | `string` | - | 阅读态下值为空时的占位文案。 |
| `placeholder` | `string` | - | 输入占位提示文本。 |
| `separator` | `string` | `", "` | 多选或范围文本展示时的分隔符。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 字段与延迟编辑触发器尺寸。 |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | 直输字段外观变体。 |
| `hint` | `boolean` | `false` | 直输字段是否启用浮动提示标签。 |
| `error` | `boolean` | - | 直输字段是否展示错误状态。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `loading` | `boolean` | `false` | 显示加载反馈（编辑入口仍可正常打开）。 |
| `loadingMode` | `"default" \| "line"` | `"default"` | 加载反馈样式。 |

### Date 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderSelected` | `() => ReactNode` | 自定义字段内已选日期展示内容。 |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | 自定义字段尾部日历/展开图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空图标控件，需透传 `scope.buttonProps`。 |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |
| `prefix` | `ReactNode` | 直输字段前置装饰内容。 |
| `suffix` | `ReactNode` | 直输字段后置装饰内容。 |

### Date 事件回调

取消弹层编辑后，随后到达的旧日期选择、快捷项和日历翻页事件会被丢弃。提交手输文本时，若在 `onSelect` 中同步替换受控值或卸载字段，旧草稿不会继续提交。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 已提交模型值变化时触发。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 已提交值发生变更时触发，同时提供解析后的 `Date` 对象与格式化字符串。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 面板内选择草稿变化或手输候选生效时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 编辑层请求展开或关闭时触发。 |
| `onClear` | `() => void` | 执行清空操作时触发。 |

### Date 实例方法

通过 `ref` 获取 `DateInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦字段输入或触发器；范围模式下 `0` 对应开始端，`1` 对应结束端。 |
| `blur` | `() => void` | 使当前字段失焦。 |

### DatePicker 属性

月历翻页、滚动月份与单周栏均支持键盘方向键跳过禁用日期移动焦点，`Home` 与 `End` 在当前行内移动焦点（仅移动焦点不会直接改选日期）。独立日历的全局默认属性可通过 `DatePicker.setPropsDefaults()` 设置。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | 受控日期值。 |
| `defaultValue` | `DateSelection` | - | 非受控初始日期值。 |
| `disableConfirm` | `boolean` | `true` | 为 `true` 时有效选择立即提交；设为 `false` 时显示确认按钮执行显式确认（若选择回调同步替换了受控值或动态切为显式确认，当次原提议不会立即提交）。 |
| `type` | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` | 日历选择粒度。 |
| `showTime` | `boolean` | `false` | 是否同时选择时刻。 |
| `format` | `string \| ((date: Date) => string)` | - | 显示格式化规则。 |
| `valueFormat` | `string` | - | 模型序列化格式字符串。 |
| `timeZone` | `string` | - | IANA 时区标识。 |
| `presentation` | `"calendarPicker" \| "calendar" \| "picker"` | `"calendarPicker"` | 选择器展示形态（日历结合滚轮、纯日历或纯滚轮）。 |
| `interactiveMode` | `"page" \| "scroll" \| "line"` | `"page"` | 日精度日历视图模式。 |
| `useVirtualScroll` | `boolean` | `true` | `"scroll"` 模式下是否启用虚拟滚动。 |
| `dateFields` | `readonly DatePickerField[]` | - | 滚轮视图可见的日期列集合。 |
| `timeFields` | `readonly TimePickerField[]` | - | 滚轮视图可见的时间列集合。 |
| `pickerProps` | `Partial<PickerProps>` | - | 透传给底层滚轮 `Picker` 的尺寸与列配置。 |
| `min` | `string \| number \| Date` | - | 最早可选日期/时刻。 |
| `max` | `string \| number \| Date` | - | 最晚可选日期/时刻。 |
| `disabledDate` | `(date: Date, endpoint?: 0 \| 1) => boolean` | - | 禁用特定日期回调。 |
| `disabledTime` | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - | 禁用特定时刻回调。 |
| `pickerValue` | `DateSelection` | - | 受控控制日历当前展示的视口月份/年份页。 |
| `defaultPickerValue` | `DateSelection` | - | 非受控日历初始视口日期（非受控模式下连续点击翻页箭头从最新视口继续前进）。 |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | 快捷日期选项列表。 |
| `shortcutsPosition` | `DateShortcutsPosition` | `"bottom"` | 快捷选项栏停靠位置。 |
| `previewShortcut` | `boolean` | `true` | 悬停或聚焦快捷项时是否预览目标日期。 |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | 每周起始星期（`0` 为周日，`1` 为周一）。 |
| `showCurrent` | `boolean` | `true` | 是否高亮标记“今天”等当前时间节点。 |
| `showNowButton` | `boolean` | `true` | 是否显示“此刻 / 今天”快捷跳转按钮。 |
| `disabled` | `boolean \| boolean[]` | - | 是否禁用面板交互。 |
| `readonly` | `boolean` | `false` | 是否将面板设为只读。 |
| `elevation` | `boolean \| number` | `false` | 面板阴影层级。 |

### DatePicker 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | 自定义面板底部附加说明区内容。 |
| `renderActions` | `(scope: DateActionScope) => ReactNode` | 自定义面板底部操作按钮区域。 |
| `renderDate` | `(cell: CalendarCell) => ReactNode` | 自定义日视图单元格内容。 |
| `renderMonth` | `(cell: CalendarCell) => ReactNode` | 自定义月视图单元格内容。 |
| `renderYear` | `(cell: CalendarCell) => ReactNode` | 自定义年视图单元格内容。 |

### DatePicker 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 模型值提交更新时触发。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 已提交值发生改变时触发。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 选择草稿变动时触发；若在回调内同步卸载选择器，尚未提交的选择会自动取消。 |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 有效确认提交完成时触发。 |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | 日历视口导航翻页时首先触发，传入拟展示的新视口值。 |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 日历视口切换时触发，提供视口日期对象与格式化文本。 |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | 成功激活某个有效快捷项时触发。 |

### DatePicker 实例引用

`ref` 转发至 `DatePicker` 根部原生 `HTMLDivElement`。
