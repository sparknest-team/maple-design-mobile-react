## 基础示例

### 日期范围

<demo src="../example/demos/DateRangeBasicUsage.zh-CN.tsx"></demo>

### 日期时间范围

<demo src="../example/demos/DateRangeDateTimeField.zh-CN.tsx"></demo>

### 使用格式化的值

`format` 决定字段的显示格式，`valueFormat` 决定保存的字符串。月日滚轮可以隐藏年份，使用 `YYYY-MM-DD` 仍能保留原年份。`MM-DD` 模型按当前年份解析，适合同一年内的范围。跨年或指定某年的 2 月 29 日时，保留 `YYYY-MM-DD`。

<demo src="../example/demos/DateRangeStringModels.zh-CN.tsx"></demo>

### 月份范围

<demo src="../example/demos/DateRangeMonth.zh-CN.tsx"></demo>

### 年份范围

<demo src="../example/demos/DateRangeYear.zh-CN.tsx"></demo>

### 季度范围

<demo src="../example/demos/QuarterRange.zh-CN.tsx"></demo>

### 周范围

<demo src="../example/demos/DateRangeWeek.zh-CN.tsx"></demo>

## 范围分组与规则

### 日期时间范围分组

<demo src="../example/demos/DateRangeExample.zh-CN.tsx"></demo>

### 范围分组

<demo src="../example/demos/DateRangeGrouping.zh-CN.tsx"></demo>

### 日期范围限制

<demo src="../example/demos/DateRangeLimits.zh-CN.tsx"></demo>

## 外观与日期展示

### 外观组合

<demo src="../example/demos/DateRangeAppearanceComparison.zh-CN.tsx"></demo>

### 自定义日期范围分隔符

<demo src="../example/demos/DateRangeSeparator.zh-CN.tsx"></demo>

### 选择类型总览

<demo src="../example/demos/DateRangeTypes.zh-CN.tsx"></demo>

## 值模型与输入

### 手输与面板选择

<demo src="../example/demos/DateRangeTextEntry.zh-CN.tsx"></demo>

## 内容与展示

### 跨月、夏令时与端点锁定

<demo src="../example/demos/DateRangeZonedField.zh-CN.tsx"></demo>

### 日历模式

<demo src="../example/demos/DateRangeCalendarMode.zh-CN.tsx"></demo>

### 搭配 FormItem

<demo src="../example/demos/DateRangeWithFormItem.zh-CN.tsx"></demo>

## 交互与字段配置

### 交互状态对比

<demo src="../example/demos/DateRangeInteractionStates.zh-CN.tsx"></demo>

### 受控关闭被拒绝

<demo src="../example/demos/RejectedClose.zh-CN.tsx"></demo>

### 快捷选项与受控日历视口

<demo src="../example/demos/DateRangeFieldTools.zh-CN.tsx"></demo>

### 字段与嵌入式面板

<demo src="../example/demos/DateRangeEntryBoundary.zh-CN.tsx"></demo>

### 受控弹层位置

<demo src="../example/demos/PopupPlacement.zh-CN.tsx"></demo>

### 面板打开区域

<demo src="../example/demos/OpenTriggerTarget.zh-CN.tsx"></demo>

### 清空日期范围

<demo src="../example/demos/DateRangeReferenceClear.zh-CN.tsx"></demo>

## DateRangePicker {#date-range-picker}

### 独立面板

<demo src="../example/demos/DateRangePickerBasic.zh-CN.tsx"></demo>

### 端点锁定

<demo src="../example/demos/DateRangePickerEndpointLock.zh-CN.tsx"></demo>

### 响应式日期面板

<demo src="../../date/example/demos/ResponsiveDatePanels.zh-CN.tsx"></demo>

### 只读

<demo src="../example/demos/DateRangePickerReadOnly.zh-CN.tsx"></demo>

### 日历模式

<demo src="../example/demos/DateRangePickerCalendar.zh-CN.tsx"></demo>

### 日期时间范围

<demo src="../example/demos/DateRangePickerDateTime.zh-CN.tsx"></demo>

### 年 / 月范围

<demo src="../example/demos/DateRangePickerType.zh-CN.tsx"></demo>

## 更多示例

### 自定义已选日期

<demo src="../example/demos/DateRangeSelectedSummary.zh-CN.tsx"></demo>

### 自定义打开与清空按钮

<demo src="../example/demos/DateRangeFieldIcons.zh-CN.tsx"></demo>

### 锁定范围端点

<demo src="../example/demos/DateRangeEndpointLocks.zh-CN.tsx"></demo>

### 打开起始或结束日期

<demo src="../example/demos/DateRangeEndpointEntry.zh-CN.tsx"></demo>

### 日期文本输入

<demo src="../../date/example/demos/DateTextEntry.zh-CN.tsx"></demo>

### 日期时间范围面板示例

<demo src="../example/demos/DateRangePickerExample.zh-CN.tsx"></demo>

### 面板配置

<demo src="../example/demos/DateRangePickerOptions.zh-CN.tsx"></demo>

### 今日标记与范围选择

<demo src="../../date/example/demos/DateCurrentRange.zh-CN.tsx"></demo>

### 半小时快捷时间

<demo src="../example/demos/QuickTimeChoices.zh-CN.tsx"></demo>

### 单日期与范围面板快捷选项

<demo src="../../date/example/demos/DatePanelTools.zh-CN.tsx"></demo>

### 范围顺序与快捷选择

先选中结束端，试选早于开始日期的一天。弹层编辑的提示显示在底部操作区上方，直接编辑与独立面板的提示显示在日期和时间切换按钮旁。改成有效日期或选择快捷范围后，再确认保存。

<demo src="../example/demos/DateRangeOrderReview.zh-CN.tsx"></demo>

### 跨夏令时的日期范围

<demo src="../example/demos/DateRangeTimeZones.zh-CN.tsx"></demo>

### 编辑回拨后第二次出现的时间

重新选择开始日期可保留精确时间戳。编辑时间时，最小值排除了第一次出现的 01:30。

<demo src="../example/demos/DateRangeRepeatedHour.zh-CN.tsx"></demo>
