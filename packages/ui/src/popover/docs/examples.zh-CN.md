点击触发元素后展示结构化内容。Popover 可以包含按钮、表单和其他交互元素；纯文字说明使用 Tooltip。

## 基础示例

### 基本使用

<demo src="../example/demos/PopoverBasics.zh-CN.tsx"></demo>

## 内容与展示

### 位置、偏移与宽度

自定义弹层主题时，把变量设在弹层实际挂载的容器上。

依次触发浮层，对比锚点方向、偏移与触发器宽度适配。关闭当前浮层后比较下一种配置。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。内容默认对齐阅读起点，弹层继承来源方向；逻辑 start/end 对齐随方向变化，显式 left/right 方位保持物理语义。

<demo src="../example/demos/PopoverPositioning.zh-CN.tsx"></demo>

### 触发方式、受控状态与事件

<demo src="../example/demos/PopoverTriggers.zh-CN.tsx"></demo>

<demo src="../example/demos/PopoverControlled.zh-CN.tsx"></demo>

<demo src="../example/demos/PopoverEvents.zh-CN.tsx"></demo>

<demo src="../example/demos/PopoverDisabled.zh-CN.tsx"></demo>

## 交互与控制

### 交互内容与状态保留

开启 `hideEmpty` 时，无标题且正文为空白文本则隐藏面板，不修改 `open` 状态；标题或正文出现后自动显示。组件节点视为有内容。

<demo src="../example/demos/QuickNote.zh-CN.tsx"></demo>
