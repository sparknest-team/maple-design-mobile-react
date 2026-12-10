## 基础示例

### 基本使用

<demo src="../example/demos/TimeExample.zh-CN.tsx"></demo>

## 外观与展示

### 表单控件尺寸对照

<demo src="../../field-decorator/example/demos/ControlSizes.zh-CN.tsx"></demo>

### 字段外壳与配置边界

切换浮动提示、错误状态和边框，查看时间字段的外观变化。

<demo src="../example/demos/FieldAppearance.zh-CN.tsx"></demo>

### 时间格式与十二小时制

比较分钟、秒和十二小时显示；注意午夜 12 AM 与中午 12 PM 的区别。

<demo src="../example/demos/FormatComparison.zh-CN.tsx"></demo>

### 滚轮可见字段

切换时分的顺序，或仅显示秒。使用 `format="HH:mm:ss"` 时，修改可见列会保留隐藏列的值。

<demo src="../example/demos/WheelVisibleFields.zh-CN.tsx"></demo>

### AM / PM

<demo src="../example/demos/AmPmFormats.zh-CN.tsx"></demo>

## 值模型与选择规则

### 模型类型与固定文字

Date 对象和毫秒时间戳按本地时间显示。编辑后按 Enter，查看提交到模型中的格式化字符串。

<demo src="../example/demos/TimeModelFormats.zh-CN.tsx"></demo>

### 时分秒步长

<demo src="../example/demos/DynamicTimeSteps.zh-CN.tsx"></demo>

### 时间上下限

<demo src="../example/demos/TimeBounds.zh-CN.tsx"></demo>

### 滚轮约束与动态禁用

<demo src="../example/demos/WheelLimits.zh-CN.tsx"></demo>

## 输入与状态控制

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。

<demo src="../example/demos/InteractionStates.zh-CN.tsx"></demo>

### 手输与面板选择

<demo src="../example/demos/TimeTextEntry.zh-CN.tsx"></demo>

### 默认值与受控值

<demo src="../example/demos/TimeFieldDefaultState.zh-CN.tsx"></demo>

### 选择与提交

<demo src="../example/demos/SelectionEvents.zh-CN.tsx"></demo>

### 多个独立字段

依次打开各字段，按 Escape 放弃尚未确认的草稿。每个字段各自保留已保存的值。在备注框按 Enter 不会打开时间面板。

<demo src="../example/demos/IndependentTimeFields.zh-CN.tsx"></demo>

### 搭配 FormItem

<demo src="../example/demos/WithFormItem.zh-CN.tsx"></demo>

### 复制与编辑

<demo src="../example/demos/OpenTriggerTarget.zh-CN.tsx"></demo>

## TimePicker {#time-picker}

### 基本使用

<demo src="../example/demos/PickerBasic.zh-CN.tsx"></demo>

### 纯面板确认与禁用选项

<demo src="../example/demos/TimePanelDemo.zh-CN.tsx"></demo>

### 只读

<demo src="../example/demos/PickerReadonly.zh-CN.tsx"></demo>

### 24 小时格式

使用 `format="HH:mm"` 选择时和分。

<demo src="../example/demos/PickerHour24.zh-CN.tsx"></demo>

### 显示秒

使用 `format="HH:mm:ss"` 显示秒。

<demo src="../example/demos/PickerSeconds.zh-CN.tsx"></demo>

### 时间限制

通过 `min`、`max` 与三个禁用回调共同控制可选时间。

<demo src="../example/demos/PickerLimit.zh-CN.tsx"></demo>

### 操作栏

<demo src="../example/demos/PickerActions.zh-CN.tsx"></demo>

## 更多示例

### 延迟编辑入口的尺寸与加载

<demo src="../example/demos/EditorTriggerAppearance.zh-CN.tsx"></demo>

### 直接编辑下的滚轮列切换

<demo src="../example/demos/VisibleTimeWheels.zh-CN.tsx"></demo>

### 必填时间与自定义空值

<demo src="../example/demos/RequiredTime.zh-CN.tsx"></demo>

### 受控关闭被拒绝

<demo src="../example/demos/RejectedClose.zh-CN.tsx"></demo>

### 取件时间

<demo src="../example/demos/TimeDemo.zh-CN.tsx"></demo>

### 显式保存守卫

<demo src="../example/demos/SaveGuard.zh-CN.tsx"></demo>

### 面板配置速览

<demo src="../example/demos/TimePickerOptions.zh-CN.tsx"></demo>
