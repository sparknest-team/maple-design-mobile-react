## 基础示例

### 基础用法

切换加载状态，查看占位和业务内容。

<demo src="../example/demos/SkeletonBasic.zh-CN.tsx"></demo>

## 内容与展示

### 骨架内容形态对比

对比标题、头像、卡片和多行占位。

<demo src="../example/demos/SkeletonShapes.zh-CN.tsx"></demo>

### 动画

可关掉动画。系统开启减少动态效果时，内置占位仍显示。

<demo src="../example/demos/SkeletonAnimation.zh-CN.tsx"></demo>

### 全屏模式

加载状态由示例控制，两秒后恢复。全屏占位使用固定定位，有 transform 的祖先可能限制覆盖范围。

<demo src="../example/demos/SkeletonFullscreen.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义模板

通过 Skeleton.Shape 和 Skeleton.Line 组合自己的占位。

<demo src="../example/demos/SkeletonDemo.zh-CN.tsx"></demo>
