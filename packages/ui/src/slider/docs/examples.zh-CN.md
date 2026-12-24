在有限数值范围内选择单值或区间。

在原生 `dir="auto"` 或 `<bdi>` 作用域中，文本方向变化后，滑块的位置和左右键会随之更新。

水平滑块会跟随开放 ShadowRoot 中插槽的阅读方向，重新分配插槽后也会更新。滑块直接挂载在封闭 ShadowRoot 内时，会跟随根内祖先的方向。如果滑块从外部传入该根，且方向由内部插槽设置，请在传入该插槽的元素上同步设置原生 `dir`，使滑块位置和左右键保持一致。

## 基础示例

### 基础用法

<demo src="../example/demos/SliderDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 布局与排列

### 垂直

父容器提供 300px 高度。上移增大、下移减小；范围两端仍不能交叉。没有独立 reverse 属性。

<demo src="../example/demos/SliderVerticalDemo.zh-CN.tsx"></demo>

## 内容与展示

### 触控提示与定制

<demo src="../example/demos/SharedHandles.zh-CN.tsx"></demo>

### 几何尺寸

<demo src="../example/demos/TrackHeight.zh-CN.tsx"></demo>

### 颜色

<demo src="../example/demos/TrackColors.zh-CN.tsx"></demo>

### 滑块按钮与数值标签

拖动滑块对比自定义按钮和数值标签；步长、双滑块与键盘模型保留独立场景。

<demo src="../example/demos/ThumbLabels.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于连续区间内的数值调整。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

编辑方式依次取字段、FormItem、Form 的 `editMode`，默认 `direct`。弹出编辑时，确认保存草稿，取消保留原值。

需要校验保存操作时使用 `beforeCommit`。校验失败会保留编辑状态。

`emptyValue` 可显式设为 `null`（或 `() => null`），清空时原样提交 null；省略时保留组件原默认值。界面把 null 显示为空，不会把普通输入的空字符串自动转成 null。支持弹出编辑的字段中，清空先修改草稿，确认后提交，取消则保留原值。

<demo src="../example/demos/InteractionStates.zh-CN.tsx"></demo>

### 刻度、标记和数字输入

数字输入遵守滑块步长和上下界；范围的两个端点不能互相越过。

<demo src="../example/demos/KeyboardInputs.zh-CN.tsx"></demo>

### 步长

<demo src="../example/demos/StepSize.zh-CN.tsx"></demo>

### 受控与非交叉范围

范围示例接受模型更新；固定值滑块仅记录提议、不接受更新。只读和禁用滑块保持原值。

<demo src="../example/demos/ControlledRange.zh-CN.tsx"></demo>

### 范围

<demo src="../example/demos/TwoThumbs.zh-CN.tsx"></demo>

### 自定义边界

<demo src="../example/demos/Bounds.zh-CN.tsx"></demo>

### 指针交互的取消收尾

每次有效指针 `onStart` 都有一次 `onEnd`，包括被禁用、只读、边界/步长/方向/范围模式变化、丢失捕获、所属窗口失焦、`Activity` 停用或卸载所取消的情况。`onEnd` 携带该次手势最后的提案；未提出变更时携带开始值，切换范围模式不转换旧手势的载荷形状。取消只结束交互，不撤销此前的 `onChange`，不额外制造模型更新；是否接受提案仍由父级控制。迟到的 pointerup/move 不会让同一手势重复结束，普通通知返回的 Promise 不被等待。

公共 focus/blur 从首次挂载即可调用。focus 会打开可编辑的延迟编辑器，等待其就绪后定位；禁用、只读或纯阅读时不因此打开。blur 只失焦当前目标，不重新打开。保存的方法不会绑定旧编辑器，关闭、切换模式、停用或卸载会取消排队调用。

步长按 min 的十进制网格对齐，保留精确端点和范围约束；支持可表示的小数及科学计数法。公开模型仍是 Number，小于当前数值可分辨间隔的增量无法表达；`formatTooltip` 仅改变显示。数值输入失焦按自身正常提交与校验流程执行，Slider 不额外制造一次数值提交。

<demo src="../example/demos/InteractionSession.zh-CN.tsx"></demo>
