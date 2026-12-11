## 基础示例

### 基础用法

切换点击和右键触发，观察锚点与指针位置。

<demo src="../example/demos/TriggerDemo.zh-CN.tsx"></demo>

## 布局与排列

### 位置与箭头

控制指定方位和箭头，验证 RTL 下起点与末端。

<demo src="../example/demos/TriggerPlacement.zh-CN.tsx"></demo>

## 交互与控制

### 受控状态与偏移

决定是否接受关闭请求，并通过实例关闭弹层。

<demo src="../example/demos/TriggerControlled.zh-CN.tsx"></demo>

## 更多示例

### 监听触发元素尺寸

调整触发元素的宽度，弹层会跟随新的宽度，计数器会记录尺寸通知。

<demo src="../example/demos/TriggerReferenceResize.zh-CN.tsx"></demo>

### 移动弹层时保留输入焦点

聚焦「编辑备注」打开弹层，在输入框里编辑后按 Alt+↓ 切换挂载容器。草稿和焦点会保留，聚焦「离开编辑区」会关闭弹层。

<demo src="../example/demos/TriggerFocusMove.zh-CN.tsx"></demo>

### 更换锚点并聚焦

切换锚点后可在同一个事件处理函数内读取并聚焦新的元素。还原时，浮层重新使用原来的触发元素。

<demo src="../example/demos/TriggerRetarget.zh-CN.tsx"></demo>
