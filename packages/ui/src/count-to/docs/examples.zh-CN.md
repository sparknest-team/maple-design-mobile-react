## 基础示例

### 基础用法

从零开始增加到目标数量。

<demo src="../example/demos/CountToBasic.zh-CN.tsx"></demo>

## 内容与展示

### 精度、时长与缓动

使用一组固定目标，比较精度、时长与不同曲线。

<demo src="../example/demos/CountToSettings.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义

用 render prop 为当前数值添加千位分隔符。

<demo src="../example/demos/CountToCustom.zh-CN.tsx"></demo>

## 交互与控制

### 手动控制

通过实例开始、暂停、继续或重置动画。

<demo src="../example/demos/CountToDemo.zh-CN.tsx"></demo>

## 数值与动画边界

### 科学计数与向下取整

切换精度，对照负数和科学计数输入的向下取整。

<demo src="../example/demos/CountToFloor.zh-CN.tsx"></demo>

### 零时长与重放

零时长在下一帧到达目标，重置后可再次执行。

<demo src="../example/demos/CountToZero.zh-CN.tsx"></demo>

### 切换缓动与重放

新曲线会在重置后生效，恢复已暂停的动画仍使用原曲线。

<demo src="../example/demos/CountToEasing.zh-CN.tsx"></demo>

## 补充示例

### 手动对比动画配置

<demo src="../example/demos/AnimationSettings.zh-CN.tsx"></demo>
