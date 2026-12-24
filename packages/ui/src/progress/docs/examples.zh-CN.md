展示确定或不确定任务的进度。

## 基础示例

### 基础用法

<demo src="../example/demos/ProgressBasicLine.zh-CN.tsx"></demo>

## 外观与状态

### 进度尺寸与状态

在相同进度范围内比较尺寸和状态色；环形、分段和不确定进度保留独立模型。

线性进度从阅读起点增长，活动与不确定进度动画沿阅读方向运动。百分比、数值和圆环角度不反转，减少动态效果的设置仍生效。

<demo src="../example/demos/ProgressSizesAndStates.zh-CN.tsx"></demo>

## 内容与展示

### 环形进度

环形确定进度的 `success`/`danger` 默认显示完成/失败图标（包括 `xs`）；`text` 属性可覆盖，ARIA 数值始终保留。

<demo src="../example/demos/ProgressDemo.zh-CN.tsx"></demo>

### 分段进度

<demo src="../example/demos/ProgressSteps.zh-CN.tsx"></demo>

### 不确定进度与动画

<demo src="../example/demos/ProgressLoop.zh-CN.tsx"></demo>

### 渐变、起点、隐藏轨道与文本

<demo src="../example/demos/ProgressCustomColors.zh-CN.tsx"></demo>

### 更多样式与不确定进度

<demo src="../example/demos/ProgressLineStyles.zh-CN.tsx"></demo>

<demo src="../example/demos/ProgressIndeterminateLine.zh-CN.tsx"></demo>
