徽标用于展示通知数量、状态圆点或短标记，与 Cedar 保持一致的场景、参数与交互。

## 基础示例

### 基础用法

徽标默认使用红色背景和白色文字。

<demo src="../example/demos/BadgeBasic.zh-CN.tsx"></demo>

## 外观与状态

### 状态和颜色

bg-color 兜底和 danger 填充均使用红色背景与白色文字：浅色主题为 danger 第 7 阶，暗色主题为第 4 阶。中性固定浅灰与 secondary/tertiary 灰阶是有意的组件配色；border-color 隔离环可按宿主表面覆盖。自定义 color/textColor 由调用方保证对比度。

<demo src="../example/demos/BadgeColors.zh-CN.tsx"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于通知数量和标记。调整变体、状态、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="../example/demos/BadgeAppearance.zh-CN.tsx"></demo>

## 布局与排列

### 位置与偏移

<demo src="../example/demos/BadgePositions.zh-CN.tsx"></demo>

## 内容与展示

### 内联与独立展示

<demo src="../example/demos/BadgeInline.zh-CN.tsx"></demo>

### 小圆点

<demo src="../example/demos/BadgeDot.zh-CN.tsx"></demo>

### 最大值与零值

<demo src="../example/demos/BadgeDemo.zh-CN.tsx"></demo>

### 显示与隐藏

<demo src="../example/demos/BadgeVisibility.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义内容

<demo src="../example/demos/BadgeCustom.zh-CN.tsx"></demo>
