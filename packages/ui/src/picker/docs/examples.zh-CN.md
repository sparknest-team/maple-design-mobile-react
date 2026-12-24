提供了函数和组件两种调用方式。同时支持级联模式，可以处理多级联动。

## 基础示例

### 单列选择

列按阅读顺序排列，选中标记位于逻辑终点；上下键、滚轮、禁用项和数据顺序保持原有语义。

<demo src="../example/demos/SinglePicker.zh-CN.tsx"></demo>

## 选择模式与选项

### 多列选择

<demo src="../example/demos/MultiplePicker.zh-CN.tsx"></demo>

### 级联选择

<demo src="../example/demos/CascadePicker.zh-CN.tsx"></demo>

### 地区选择

<demo src="../example/demos/AreaPicker.zh-CN.tsx"></demo>

### 显示列数

<demo src="../example/demos/ColumnsCount.zh-CN.tsx"></demo>

### 显示文字与保存值

<demo src="../example/demos/ValueMapping.zh-CN.tsx"></demo>

## 交互与调用方式

### 禁用选择器

勾选时无法通过点击、触摸或键盘改变选择；解除禁用后继续使用原模型值。

<demo src="../example/demos/DisabledPicker.zh-CN.tsx"></demo>

### 双向绑定

<demo src="../example/demos/TwoWayBinding.zh-CN.tsx"></demo>

### 函数调用

函数调用的通知回调不控制任务完成。服务的选择或关闭结果独立于回调异常结算，关闭完成时仍会清理所属宿主。异常继续通过调用方或宿主错误通道传递；回调返回 Promise 不控制 loading 或关闭。

<demo src="../example/demos/FunctionCall.zh-CN.tsx"></demo>
