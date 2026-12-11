## 基础示例

### 基本使用

在虚线框内拖动按钮。

<demo src="../example/demos/DragDemo.zh-CN.tsx"></demo>

## 外观与状态

### 禁用

禁用按钮会停留在原位。

<demo src="../example/demos/DragDisabled.zh-CN.tsx"></demo>

## 方向与拖动范围

### 拖拽方向

按钮只允许水平拖动。

<demo src="../example/demos/DragAxis.zh-CN.tsx"></demo>

### 拖拽区域

松手后按钮吸附到离边缘 24px 的位置。

<demo src="../example/demos/DragBoundary.zh-CN.tsx"></demo>

### 外部挂载与阅读方向

外部容器沿用源位置的阅读方向。切换方向时备注保留。

<demo src="../example/demos/PortalDirection.zh-CN.tsx"></demo>

### 切换挂载容器

编辑备注并拖动标签。切换容器后可以继续拖动或重置位置，备注会保留在同一个输入框中。

<demo src="../example/demos/DragContainer.zh-CN.tsx"></demo>

## 内容与展示

### 吸附方向

分别拖动两个按钮，松手后观察水平和竖直吸附。

<demo src="../example/demos/DragAttraction.zh-CN.tsx"></demo>

### 重置位置

拖动按钮，再点击重置恢复初始位置。

<demo src="../example/demos/DragReset.zh-CN.tsx"></demo>
