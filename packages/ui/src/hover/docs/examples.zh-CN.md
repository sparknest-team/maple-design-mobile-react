## 基础示例

### 样式绑定

指针悬停在绑定元素上时进行样式绑定，离开元素时取消样式绑定。

<demo src="../example/demos/HoverStyleBinding.zh-CN.tsx"></demo>

## 交互与控制

### 函数绑定

指针悬停和离开时会触发函数，并携带当前的悬停状态。

<demo src="../example/demos/HoverFunctionBinding.zh-CN.tsx"></demo>

## 更多示例

### 悬停与焦点

分别用鼠标悬停和键盘聚焦，查看覆盖层的两种状态。

<demo src="../example/demos/HoverDemo.zh-CN.tsx"></demo>

### 更换悬浮目标

把指针移到预览上，通过按钮更换目标。悬浮状态会跟随当前预览。

<demo src="../example/demos/HoverLifecycle.zh-CN.tsx"></demo>

### 覆盖相关的 CSS 属性

悬停时同时应用 padding 和 paddingLeft。调整基础缩进后移开指针，预览会恢复为新的基础样式。

<demo src="../example/demos/HoverStyleOverrides.zh-CN.tsx"></demo>
