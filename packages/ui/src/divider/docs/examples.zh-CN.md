用于分隔列表或布局中的内容区域。

## 基础示例

### 基础用法

用于分隔相邻的内容区域。

<demo src="../example/demos/DividerBasic.zh-CN.tsx"></demo>

## 布局与排列

### 垂直分割线

竖线文字的起点和终点分别是上、下；读屏软件通过 `aria-orientation` 识别分割方向。

设置 `orientation="vertical"`；父容器使用 flex 并提供可用高度。文字沿竖直方向排列。

<demo src="../example/demos/DividerVertical.zh-CN.tsx"></demo>

## 内容与展示

### 带文字

通过 `description` 添加文字，`textAlign` 控制起点、居中和终点位置。切换 RTL 可观察逻辑起止方向。

<demo src="../example/demos/DividerText.zh-CN.tsx"></demo>

### 线条尺寸、样式与颜色

让横线上方留 12px、下方留 24px，用 `spacing={[12, 24]}`。要让线条两端分别缩进 8px 和 32px，用 `inset={[8, 32]}`。切换到竖线时，缩进仍沿线条方向。

<demo src="../example/demos/DividerLine.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义内容

自定义子节点优先于 `description`，自定义内容的留白由调用方设置。

<demo src="../example/demos/DividerCustom.zh-CN.tsx"></demo>

## 交互与控制

### 动态属性

切换方向、自定义文字、透明度和细线，观察属性更新及恢复。

<demo src="../example/demos/DividerAppearance.zh-CN.tsx"></demo>

## 内容与布局

### 内容占位与最小线宽

带文字、换行描述和自定义子节点内容均正常占位，包括 `spacing={0}` 时；后续正文不会被文字覆盖。

<demo src="../example/demos/DividerContentFlow.zh-CN.tsx"></demo>
