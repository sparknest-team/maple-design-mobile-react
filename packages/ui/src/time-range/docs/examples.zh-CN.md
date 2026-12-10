## 基础示例

### 基本使用

点击任一输入打开同屏双组滚轮。编辑只改草稿，确认后才提交。起止输入之间的焦点移动不触发整个字段的 blur。

<demo src="../example/demos/TimeRangeExample.zh-CN.tsx"></demo>

### 范围分组

`endpoint` 每次编辑选中的一端。`part` 将起止时间列并排显示。

<demo src="../example/demos/RangeGrouping.zh-CN.tsx"></demo>

## 外观与展示

### 字段外壳与配置边界

切换浮动提示、错误状态和边框，查看时间范围字段的外观变化。

<demo src="../example/demos/FieldAppearance.zh-CN.tsx"></demo>

### 范围格式与十二小时制

比较范围的分钟、秒与十二小时制显示，操作起止端点观察格式；跨日判断和值格式独立展示。

<demo src="../example/demos/RangeClockFormats.zh-CN.tsx"></demo>

### 滚轮可见字段

起止两端共用 `timeFields`。例如只显示时、分时，已有值中的秒会保留；要让输出也只到分钟，设置 `format="HH:mm"`。

<demo src="../example/demos/VisibleRangeWheels.zh-CN.tsx"></demo>

### 自定义分隔符

<demo src="../example/demos/Separator.zh-CN.tsx"></demo>

### 次日标记

当结束时间早于开始时间时，开启 `showNextDay` 会按次日处理并显示「次日」，保持起止顺序。

<demo src="../example/demos/OvernightRange.zh-CN.tsx"></demo>

## 值模型与选择规则

### 模型类型与固定文字

<demo src="../example/demos/TimeRangeModelFormats.zh-CN.tsx"></demo>

### 时分秒步长

对比分钟 15、秒钟 10 的步长。切换到 12 小时制后出现 AM/PM 列，确认值仍使用 24 小时制。

<demo src="../example/demos/RangeWheelSteps.zh-CN.tsx"></demo>

### 时间上下限

<demo src="../example/demos/TimeBounds.zh-CN.tsx"></demo>

### 滚轮约束与动态禁用

<demo src="../example/demos/DependentRangeChoices.zh-CN.tsx"></demo>

## 内容与展示

### 搭配 FormItem

<demo src="../example/demos/WithFormItem.zh-CN.tsx"></demo>

## 输入与状态控制

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。

<demo src="../example/demos/InteractionStates.zh-CN.tsx"></demo>

### 手输与面板选择

<demo src="../example/demos/TimeRangeTextEntry.zh-CN.tsx"></demo>

### 默认值与受控值

<demo src="../example/demos/TimeRangeDefaultState.zh-CN.tsx"></demo>

### 选择与提交

<demo src="../example/demos/SelectionEvents.zh-CN.tsx"></demo>

### 复制与编辑

<demo src="../example/demos/OpenTriggerTarget.zh-CN.tsx"></demo>

## TimeRangePicker {#time-range-picker}

### 基本使用

<demo src="../example/demos/PickerBasic.zh-CN.tsx"></demo>

### 纯面板确认与禁用选项

<demo src="../example/demos/TimeRangePanelDemo.zh-CN.tsx"></demo>

### 列滚轮含秒

<demo src="../example/demos/TimeRangeSeconds.zh-CN.tsx"></demo>

### 只读

<demo src="../example/demos/PickerReadonly.zh-CN.tsx"></demo>

### 次日标记

<demo src="../example/demos/PickerNextDay.zh-CN.tsx"></demo>

### 操作栏

<demo src="../example/demos/PickerActions.zh-CN.tsx"></demo>

## 更多示例

### 受控关闭被拒绝

<demo src="../example/demos/RejectedClose.zh-CN.tsx"></demo>

### 时间范围自动标签

<demo src="../example/demos/TimeRangeForm.zh-CN.tsx"></demo>

### 聚焦起止时间

<demo src="../example/demos/TimeRangeEndpointFocus.zh-CN.tsx"></demo>

### 表单与自定义分隔符

<demo src="../example/demos/DeliveryWindowForm.zh-CN.tsx"></demo>

### 跨日服务时段

<demo src="../example/demos/TimeRangeDemo.zh-CN.tsx"></demo>

### 面板配置速览

<demo src="../example/demos/TimeRangePickerOptions.zh-CN.tsx"></demo>
