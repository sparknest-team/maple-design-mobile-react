## 基础示例

### 单列选择

<demo src="../example/demos/ChooseDeliverySlot.zh-CN.tsx"></demo>

## 选择模式与选项

### 多列选择

<demo src="../example/demos/IndependentDeliveryColumns.zh-CN.tsx"></demo>

### 级联选择

<demo src="../example/demos/CascadingDepots.zh-CN.tsx"></demo>

### 地区选择

<demo src="../example/demos/DeliveryRegionDemo.zh-CN.tsx"></demo>

### 显示列数

<demo src="../example/demos/VisibleDeliveryColumns.zh-CN.tsx"></demo>

### 显示文字与保存值

<demo src="../example/demos/SavedDeliveryCodes.zh-CN.tsx"></demo>

## 交互与调用方式

### 禁用选择器

<demo src="../example/demos/DisabledDeliveryWheel.zh-CN.tsx"></demo>

### 双向绑定

<demo src="../example/demos/BindDeliveryTime.zh-CN.tsx"></demo>

### 函数调用

<demo src="../example/demos/OpenDeliveryPicker.zh-CN.tsx"></demo>

### 配送时段联动

<demo src="../example/demos/PickerDemo.zh-CN.tsx"></demo>

### 受控弹层与自定义工具栏

滚动时间轮可修改候选值。点击保存前，勾标仍显示上次保存的时段。放弃修改或按 Escape 会保留已保存值。

<demo src="../example/demos/ConfirmDeliverySlot.zh-CN.tsx"></demo>

### 恢复已保存的选项

将滚轮切换到加急配送，隐藏后再显示选择器。已保存的标准配送会重新成为滚轮选中项，选值请求次数保持原值。示例使用 React 19.2 的 Activity。

<demo src="../example/demos/RestoreDeliveryPicker.zh-CN.tsx"></demo>
