在相邻子项之间设置间距，可按行或列排列。

## 基础示例

### 基本使用

<demo src="../example/demos/SpaceBasic.zh-CN.tsx"></demo>

## 外观与状态

### 间隙

给所有子项设置相同间距，用 `size={12}`。要分开设置行、列间距，用 `size={[8, 24]}`；切换排列方向后仍是行距 8px、列距 24px。

<demo src="../example/demos/SpaceSize.zh-CN.tsx"></demo>

### xs / sm / md / lg / xl

五档预设的默认行距 × 列距（px）为 xs 4×4、sm 8×6、md 12×8、lg 16×12、xl 24×16。

<demo src="../example/demos/SpacePresets.zh-CN.tsx"></demo>

## 布局与排列

### 垂直

<demo src="../example/demos/SpaceVertical.zh-CN.tsx"></demo>

### 主轴对齐方案对比

继承最近的 `dir="ltr|rtl"`。`direction="row"` 沿阅读顺序排列，`column` 保持从上到下；justify/align 的 flex-start、flex-end 跟随对应 flex 轴。`size=[rowGap, columnGap]` 始终分别表示行间距、列间距，不因 RTL 交换。换行与 `split` 分隔节点沿内容顺序排列，方向切换不反转数据或重建有稳定 key 的子节点。

比较靠右、居中和两端分布；保持相同内容数量时观察剩余空间如何分配。

<demo src="../example/demos/CrossAxisAlign.zh-CN.tsx"></demo>

### 显式换行

<demo src="../example/demos/SpaceWrap.zh-CN.tsx"></demo>

### 环绕

<demo src="../example/demos/SpaceAround.zh-CN.tsx"></demo>

### 布局与对齐

<demo src="../example/demos/SpaceLayout.zh-CN.tsx"></demo>

## 交互与控制

### 动态布局

切换方向、列间距和换行，添加/删除子项；行间距固定 8px，列间距在 8px/24px 间切换。方向不会交换两个 gap 的几何轴含义。窄容器内未换行时可横向滚动。

<demo src="../example/demos/SpaceInteractive.zh-CN.tsx"></demo>

## 分隔与换行

### 分隔换行与内容状态

输入草稿后切换换行、方向或顺序。分隔符跟随前一项，可出现在行尾，不会独占一行。

<demo src="../example/demos/SpaceDemo.zh-CN.tsx"></demo>
