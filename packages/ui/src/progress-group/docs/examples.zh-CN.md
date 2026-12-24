将多个数值展示为同一条进度轨中的分段，并提供对应图例。

## 基础示例

### 基础用法

<demo src="../example/demos/ProgressGroupBasic.zh-CN.tsx"></demo>

## 外观与状态

### 进度组尺寸与颜色

比较同类分段数据的尺寸和颜色覆盖；方向、环形布局、总量溢出与键盘操作另行展示。

<demo src="../example/demos/ProgressGroupSizesColors.zh-CN.tsx"></demo>

## 布局与排列

### 排列方向

横向分段、高亮与提示使用同一逻辑起点；垂直进度仍从上到下，圆环保持原有角度与数据顺序。

内置动效遵循 `prefers-reduced-motion: reduce`。线形厚度同时适用于横向和纵向布局；环形尺寸通过属性配置。

`orientation` 只控制线形布局，圆环的图例排列不随它变化。圆环 `strokeWidth` 是 100×100 SVG 坐标中的数值，不是 CSS 长度。提供 `renderText` 时，即使 `showText=false` 也会显示该内容。设置 `item.slot` 后使用 `slots` 中该前缀及其 `-leading`、`-label`、`-trailing` 渲染函数；未提供的动态插槽使用内置内容，不回退到通用 `item-*` 插槽。

提示支持鼠标移入和停留，离开后恢复焦点对应的提示；Escape 可关闭。提示内容用于说明，请勿放入可交互表单控件。

<demo src="../example/demos/ProgressGroupDirection.zh-CN.tsx"></demo>

## 内容与展示

### 环形分段进度

<demo src="../example/demos/ProgressGroupCircular.zh-CN.tsx"></demo>

## 交互与控制

### 超额数据与键盘提示

示例按钮由父级更新 `max`、`items` 和 `tooltip`，同步驱动线形与环形；它们不是组件内置的编辑事件。可切换容量 100/200、清空/恢复数据、关闭/开启提示。关闭提示后分段不再进入 Tab 顺序，清空后不保留提示。鼠标悬浮优先于键盘焦点，离开悬浮段后回到焦点段提示。

<demo src="../example/demos/ProgressGroupDemo.zh-CN.tsx"></demo>

线形与环形按数据顺序累计裁剪到 `max`；图例和提示仍保留每项原始占比。例如 70+50 时第二段实际显示 30%，图例仍为 50%。非有限值和负数归零，非法 `max` 回退 100。Tab 聚焦可见分段展示提示，Escape 关闭；鼠标离开不会关闭仍处于焦点的提示。用 `aria-label` 为整个分组命名。

`size` 五档均实现，仅影响线形厚度（2/4/8/12/16px）；环形用 `circleSize`（支持数字或 CSS 长度）和 `strokeWidth`。累计文本开关为 `showText`，自定义渲染属性为 `renderText`。

### 自定义内容

<demo src="../example/demos/ProgressGroupContent.zh-CN.tsx"></demo>
