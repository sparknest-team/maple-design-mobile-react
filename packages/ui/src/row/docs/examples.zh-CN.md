24 栏 Flex 栅格。Row 管理间距与对齐，Col 管理列宽、偏移、排序与响应式配置。需要 CSS Grid 折叠与后缀时使用 Grid。

> **布局怎么选**
>
> - Grid + GridItem：适合表单分栏、卡片网格，需要统一列宽、跨列、响应式列数或折叠行与后缀时使用。
> - Row + Col：适合 24 栏 Flex 布局，需要水平/垂直对齐、控制换行、固定宽度与自适应宽度组合，或响应式排序时使用。Row 控制整行，Col 控制列宽、偏移和排序。
> - Space：适合按钮、标签、文字等简单排列，只需要间距、方向和对齐时使用；更自由的宽度分配可使用原生 Flex。

默认水平与垂直间距均为 16px（`gutter=[16, 16]`）。显式传入数值或响应式对象仅设置水平间距；需要双向间距时使用二元数组，`gutter=0` 可关闭间距。

## 基础示例

### 24 栏基础布局

<demo src="../example/demos/RowBasic.zh-CN.tsx"></demo>

## 布局与排列

### 双向间距与响应式间距

Row 的响应式 gutter 通过 JavaScript matchMedia 计算，SSR 使用 xs，挂载后同步视口。Col 的断点由 CSS 媒体查询实现，SSR 已输出所有配置类，不依赖挂载后测量。断点依据视口：xs 为基础，sm ≥576、md ≥768、lg ≥992、xl ≥1200、xxl ≥1600px；仅覆盖已配置字段。offset 从逻辑行内起点偏移，RTL 自动镜像。order 只改变视觉顺序，不改变 DOM、键盘或辅助技术阅读顺序。

span、offset 及断点中的对应字段接受 0–24 整数；span=0 隐藏，offset=24 偏移整行。order 接受有限整数，支持负数和大于 24 的排序值，最终按浏览器 CSS order 规则计算。gutter 接受有限非负数、六断点对象或恰好两个成员的 [水平, 垂直] 数组。开发环境诊断未知断点、无效数值及枚举；无效 span 回退 24，无效 offset/order 忽略，断点对象保留有效字段，无效 gutter 分量按 0 处理。

<demo src="../example/demos/RowGutters.zh-CN.tsx"></demo>

### 水平与垂直对齐

<demo src="../example/demos/RowAlignment.zh-CN.tsx"></demo>

### 换行与普通容器模式

<demo src="../example/demos/RowColDemo.zh-CN.tsx"></demo>

### 嵌套与间距隔离

<demo src="../example/demos/RowNested.zh-CN.tsx"></demo>

### 布局与对齐

适用于 Row。调整交叉轴对齐、主轴分配，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

<demo src="../example/demos/RowLayout.zh-CN.tsx"></demo>
