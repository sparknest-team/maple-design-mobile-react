# 日期范围选择器

- [日期文本输入](../../date/example/demos/DateTextEntry.zh-CN.tsx)
- [今日标记与范围选择](../../date/example/demos/DateCurrentRange.zh-CN.tsx)
- [响应式日期面板](../../date/example/demos/ResponsiveDatePanels.zh-CN.tsx)

[半小时快捷时间](../example/demos/QuickTimeChoices.zh-CN.tsx)

[季度范围](../example/demos/QuarterRange.zh-CN.tsx)

[日期范围限制](../example/demos/DateRangeLimits.zh-CN.tsx)

[受控关闭被拒绝](../example/demos/RejectedClose.zh-CN.tsx)

[快捷选项与受控日历视口](../example/demos/DateRangeFieldTools.zh-CN.tsx)

### 日期时间范围分组

按起止分组时，选择顶部的日期即可查看该端点的时间。按日期和时间分组时，底部按钮显示两个时间。点击时间可打开滚轮，再点击同一按钮上的日期可返回日历。

[日期时间范围分组](../example/demos/DateRangeExample.zh-CN.tsx)

在 `rangeGrouping="endpoint"` 模式中，下划线标示正在编辑的一端。无障碍描述区分开始和结束。

受控字段和独立面板可用 `onValueChange(value)` 更新选值；需要解析后的日期和显示文本时使用 `onChange(value, dates, texts)`。同时提供两个回调时，选值更新先触发。

按端点编辑时，受控值可以用 `[null, null]` 表示两个空日期。开启确认后，只选一端会保留草稿，选齐并确认后才会触发 `onChange`。

`DateRangePicker` 默认按日期和时间分组（`rangeGrouping="part"`）。即使设置了 `presentation="picker"`，日期页也会保留日历。空范围从第一次选择开始建立草稿，选齐起止日期后才能确认。

「此刻」默认显示。点击它会更新正在编辑的开始或结束日期，并保留另一端的草稿。点击「确认」后才会提交整个范围。传入 `showNowButton={false}` 可隐藏「此刻」。

在直接编辑模式下，`openTriggerTarget="icon"` 将鼠标打开面板的区域限定为触发图标。键盘用户仍可在输入框中按向下方向键打开面板。默认的 `"field"` 模式也支持选中文字进行复制。 [完整打开区域示例](../example/demos/OpenTriggerTarget.zh-CN.tsx)

[受控弹层位置](../example/demos/PopupPlacement.zh-CN.tsx)

滚轮字段按传入顺序显示。请传入非空列表，每个字段名只写一次。例如，`timeFields={["minute", "hour"]}` 会将分钟列排在小时列前面。模型格式包含秒时，编辑这两列会保留当前选值中的秒。 日期滚轮的年、月、日顺序可通过 `dateFields` 设置。

若要通过滚轮分别编辑两个端点，请同时设置 `rangeGrouping="endpoint"`、`presentation="picker"`。启用 `showTime` 时，日期旁的半小时快选只调整当前端点，详细时间页按 `timeFields` 显示时间列。

在日历中分别编辑起止日期时，只高亮当前端点。切换端点会移动高亮，并保留已编辑的草稿。

使用 `rangeGrouping="endpoint"` 时，面板顶部显示起止端点及各自的值。开启 `showTime` 后，点击底部的时间可打开滚轮，再点击同一按钮上的当前日期或起止日期可返回日历。打开快捷选择后仍可切换端点，切换会返回之前的日期或时间视图。选中快捷项会返回日期视图，点击确认后才提交。

分别编辑起止日期时，空端点只显示“选择开始”或“选择结束”。启用时间后，底部按钮显示当前端点的时间，时间列包含秒时也会显示秒。切换显示精度会保留已选时间。

[配送与预约时段示例](../../date/example/demos/DatePickerDemo.zh-CN.tsx)

可用 `DateRangeEmits` 声明清空、打开等字段事件，用 `DateRangePickerEmits` 声明独立面板的确认等事件。变更回调依次接收选中值、解析后的日期和格式化文本。

弹窗编辑时，实例的 `focus()` 会打开编辑器并将焦点移入面板。`blur()` 会移出焦点，面板保持打开，草稿可继续编辑。

有值时，开始日期和结束日期都可以打开弹窗。用 Enter、空格或下方向键打开，按 Escape 后焦点回到原来的端点。端点分组默认先编辑开始日期，在面板内选择结束日期即可切换。只读端点仍可聚焦，禁用端点会跳过。清空操作位于弹窗内，确认后才更改字段值。

按端点分组时，可用 `--mp-date-range-picker-summary-touch-height` 调整起止摘要按钮的最小高度，用 `--mp-date-range-picker-summary-active-background-color` 指定当前端点的背景色。

按端点编辑日期和时间时，`--mp-date-range-picker-quick-time-width` 控制日历旁半小时时间栏的宽度。滚轮列标题可通过 `--mp-date-range-picker-column-label-height`、`--mp-date-range-picker-column-label-font-size` 和 `--mp-date-range-picker-column-label-color` 定制。

自定义操作区可使用 `.mp-date-range__toolbar` 和 `.mp-date-range__title`。通过 `--mp-date-range-toolbar-height`、`--mp-date-range-toolbar-padding`、`--mp-date-range-title-text-color` 和 `--mp-date-range-title-font-size` 控制其尺寸和文字样式。

## 自定义分隔符

`separator` 设置文本分隔符并用于阅读态。两端点都显示时，`renderSeparator` 可返回自定义内容。[自定义日期范围分隔符](../example/demos/DateRangeSeparator.zh-CN.tsx)

## DateRangePicker

[面板配置与交互示例](../example/demos/DateRangePickerOptions.zh-CN.tsx)

[单日期与范围面板快捷选项](../../date/example/demos/DatePanelTools.zh-CN.tsx)

[独立面板示例](../example/demos/DateRangePickerExample.zh-CN.tsx)

日期范围快捷项须保留所有锁定端点。在面板配置示例中锁定开始日期并打开快捷选择，仍可延长结束日期。点击确认后才提交新范围。

## 从字段清空

弹层模式下，字段内的清空按钮会打开空草稿。取消保留原范围，确认并通过 `beforeCommit` 后才发布配置的 `emptyValue`。

[查看完整示例](../example/demos/DateRangeReferenceClear.zh-CN.tsx)

[尺寸与外观对照](../example/demos/DateRangeAppearanceComparison.zh-CN.tsx)

[端点锁定与面板关闭示例](../example/demos/DateRangeEndpointLocks.zh-CN.tsx)

## 自定义字段按钮

直接编辑时，`renderSuffixIcon` 接收 `focus` 和 `popupOpen`，返回原生打开按钮中的内容。`renderClearIcon` 提供 `buttonProps`，也可调用 `clear(event)`。[自定义打开与清空按钮](../example/demos/DateRangeFieldIcons.zh-CN.tsx) 弹层的字段清空按钮也支持自定义，确认后才保存空范围。

## 自定义已选内容

`renderSelected` 可在直接编辑时替换字段默认输入框。实例的 `focus()` 会聚焦已有名称的日历按钮。按 Enter 打开面板。[自定义已选内容](../example/demos/DateRangeSelectedSummary.zh-CN.tsx) 弹层字段也支持自定义已选内容。

## 从指定端点打开

弹层会从触发的开始或结束日期进入编辑。也可以调用 `focus(1)` 直接进入结束端；结束端禁用时进入可编辑的开始端。[完整示例](../example/demos/DateRangeEndpointEntry.zh-CN.tsx)
