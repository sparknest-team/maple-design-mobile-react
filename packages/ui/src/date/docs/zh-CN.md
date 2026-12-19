# 日期选择器

- [日期文本输入](../example/demos/DateTextEntry.zh-CN.tsx)
- [今日标记与范围选择](../example/demos/DateCurrentRange.zh-CN.tsx)
- [响应式日期面板](../example/demos/ResponsiveDatePanels.zh-CN.tsx)

通过 `valueFormat="timestamp"` 保存毫秒时间戳，或通过 `valueFormat="Date"` 保存日期对象。用 `emptyValues` 指定代表空值的模型值。[日期模型格式](../example/demos/DateModelFormats.zh-CN.tsx)

字段按显示语言呈现月份名称。模型值保留指定格式，`valueFormat` 中的月份名称使用英文。[显示语言与日期模型](../example/demos/DateLocaleIsolation.zh-CN.tsx)

[日期选择边界](../example/demos/DateSelectionLimits.zh-CN.tsx)

[受控关闭被拒绝](../example/demos/RejectedClose.zh-CN.tsx)

[快捷选项与受控日历视口](../example/demos/DateFieldTools.zh-CN.tsx)

[字段示例](../example/demos/DateExample.zh-CN.tsx)

受控字段和独立面板可用 `onValueChange(value)` 更新选值；需要解析后的日期和显示文本时使用 `onChange(value, dates, texts)`。同时提供两个回调时，选值更新先触发。

单日期面板 `DatePicker` 支持日历与滚轮。设置 `showTime` 后，日期旁会显示半小时快选。通过 `timeFields={["hour", "minute"]}` 可以改为按小时、分钟调整。设置 `disableConfirm={false}` 时，选择操作更新草稿，点击确认才触发 `onChange`。

单日期面板中，点击「此刻」会暂存当天日期。即使普通日期选中即提交，「此刻」仍需点击「确认」才触发 `onChange`。多选模式会隐藏「此刻」，单选模式可通过 `showNowButton={false}` 隐藏。

在直接编辑模式下，`openTriggerTarget="icon"` 将鼠标打开面板的区域限定为触发图标。键盘用户仍可在输入框中按向下方向键打开面板。默认的 `"field"` 模式也支持选中文字进行复制。 [完整打开区域示例](../example/demos/OpenTriggerTarget.zh-CN.tsx)

[受控弹层位置](../example/demos/PopupPlacement.zh-CN.tsx)

滚轮字段按传入顺序显示。请传入非空列表，每个字段名只写一次。例如，`timeFields={["minute", "hour"]}` 会将分钟列排在小时列前面。模型格式包含秒时，编辑这两列会保留当前选值中的秒。 日期滚轮的年、月、日顺序可通过 `dateFields` 设置。

页脚显示当前草稿。使用页脚按钮可在日期和时间编辑之间切换，切换视图不会确认选值。时间字段不含秒时，页脚只显示小时和分钟。

使用 `<DatePicker range presentation="picker" />` 时，用户在日历中依次选择起止日期。空范围需要选齐两个端点才能确认。若要用滚轮单独编辑起点或终点，请使用 `DateRangePicker` 的 `rangeGrouping="endpoint"` 和 `presentation="picker"`。

按默认分组编辑周范围或季度范围时，第一次选择会开始一段新草稿。`onSelect` 值的第二项为 `undefined`，直到选定另一端。设置 `disableConfirm={false}` 后，选齐两端并确认才会提交。

[配送日期与取件时间示例](../example/demos/DatePickerDemo.zh-CN.tsx)

可用 `DateEmits` 声明清空、打开等字段事件，用 `DatePickerEmits` 声明独立面板的确认等事件。变更回调依次接收选中值、解析后的日期和格式化文本。

弹窗编辑时，实例的 `focus()` 会打开编辑器并将焦点移入面板。`blur()` 会移出焦点，面板保持打开，草稿可继续编辑。

可以用 `--mp-date-picker-title-height` 和 `--mp-date-picker-title-padding` 调整日历摘要标题的最小高度和内边距。范围摘要使用 `--mp-date-picker-title-date-range-font-size`，单值和多选摘要使用 `--mp-date-picker-title-date-font-size`。

日期浮层使用 `--mp-date-picker-popover-max-height` 限制高度。内容超出时可滚动日期区域，底部操作仍可点击。独立日期面板的首选宽度可通过 `--mp-date-picker-panel-preferred-width` 设置。

在分页日历中依次选择范围的起止值时，选定起点后，可用鼠标移到另一个日期、月份或年份预览区间。移出网格会清除预览，点击终点才会完成选择。可用 `--mp-date-picker-range-preview-background-color` 与 `--mp-date-picker-range-preview-outline` 分别设置预览底色和端点轮廓。

自定义操作区可使用 `.mp-date__toolbar` 和 `.mp-date__title`。通过 `--mp-date-toolbar-height`、`--mp-date-toolbar-padding`、`--mp-date-title-text-color` 和 `--mp-date-title-font-size` 控制其尺寸和文字样式。

## DatePicker

在翻页日历中，`--mp-day-picker-head-item-padding` 控制星期标题的内边距，`--mp-day-picker-content-item-padding` 控制日期单元格的内边距。月、年网格的单元格宽度决定每行列数，按钮最大宽度限制实际可点击区域。例如，设置 `--mp-month-picker-item-width: 25%` 可以每行显示四个月份。

日历用圆点标出今天，选中今天后仍会显示。可以用 `--mp-date-calendar-today-color` 设置圆点颜色，或用 `showCurrent={false}` 隐藏圆点。

通过 `pickerValue` 控制滚动日历时，在 `onPickerValueChange` 中更新它即可接受翻月。保留原值，日历会回到原来的月份。

分页日历的月份标题和星期缩写使用当前 LocaleProvider 的词典。设置 `dayStartOfWeek={1}` 时，星期一排在第一列。切换语言会更新标题与表头，并保留当前月份和选值。

[面板配置与交互示例](../example/demos/DatePickerOptions.zh-CN.tsx)

[单日期与范围面板快捷选项](../example/demos/DatePanelTools.zh-CN.tsx)

[独立面板示例](../example/demos/DatePickerExample.zh-CN.tsx)

## 自定义字段按钮

直接编辑时，`renderSuffixIcon` 接收 `focus` 和 `popupOpen`，返回原生打开按钮中的内容。`renderClearIcon` 提供 `buttonProps`，也可调用 `clear(event)`。[自定义打开与清空按钮](../example/demos/DateFieldIcons.zh-CN.tsx)

## 自定义已选内容

`renderSelected` 可在直接编辑时替换字段默认输入框。实例的 `focus()` 会聚焦已有名称的日历按钮。按 Enter 打开面板。[自定义已选内容](../example/demos/DateSelectedSummary.zh-CN.tsx)
