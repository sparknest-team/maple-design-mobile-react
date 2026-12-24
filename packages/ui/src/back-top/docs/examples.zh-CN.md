滚动页面或指定容器的回顶按钮，支持原生键盘操作。

## 基础示例

### 基础用法

<demo src="../example/demos/BackTopDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义位置

<demo src="../example/demos/BackTopPosition.zh-CN.tsx"></demo>

## 交互与控制

### 切换滚动容器

<demo src="../example/demos/BackTopSwitch.zh-CN.tsx"></demo>

### 自定义内容与事件

<demo src="../example/demos/BackTopContent.zh-CN.tsx"></demo>

示例使用独立局部容器，避免多个卡片争用页面回顶按钮。不传 `targetContainer` 时监听页面，不自动查找滚动祖先。无效或未匹配的选择器会隐藏按钮；异步容器使用返回元素的函数。`popupContainer` 只控制按钮挂载位置，不改变滚动目标。

## 生命周期与边界

### 调度生命周期

`duration` 必须是有限非负毫秒数；0 立即回顶。`easing` 内置值包括 `linear`、`quartOut`、`easeInOutCubic`，也支持输入 0–1 进度的自定义函数。滚动动画期间切换目标或使用 React `Activity` 停用组件都会取消旧动画，之前保留的实例命令在停用期间不会恢复旧动画。

<demo src="../example/demos/BackTopLifecycle.zh-CN.tsx"></demo>
