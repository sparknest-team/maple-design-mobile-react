通用卡片容器，支持标题、副标题、封面、分割线、操作页脚与浮动展开面板。

## 基础示例

### 基础用法与副标题

需要在卡片上显示加载遮罩时，可外层包裹 `Loading` 组件。

<demo src="../example/demos/CardBasics.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于信息分组和内容层次。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="../example/demos/CardAppearanceLab.zh-CN.tsx"></demo>

### 卡片尺寸与标题层级

尺寸控制布局间距，标题层级可选 `h1` 到 `h6`，Card 默认使用普通文本标题。预览会显示当前组合，以及标题和说明各自的字号与上方间距。关闭「显示描述」会收起描述及其上方间距。关闭「显示正文」后，子内容为空，正文容器和它的间距会一起移除。标题与下方说明同属卡片头部。从 `xs` 到 `xl`，两者间距依次为 2、4、6、8、10px。

<demo src="../example/demos/CardSizeAndHeadings.zh-CN.tsx"></demo>

### 悬浮样式

<demo src="../example/demos/CardHoverable.zh-CN.tsx"></demo>

## 布局与排列

### 图片与三种布局

标题、内容和操作沿阅读顺序排列，默认浮动操作位于阅读终点，不镜像图片或自定义插槽。

<demo src="../example/demos/CardCoverLayout.zh-CN.tsx"></demo>

### 组合 Tabs 与嵌套卡片

开启 `swipeable` 后，在内容区左右触摸滑动可切换标签。表格区域通过 `data-tabs-no-swipe` 保留横向滚动；请在表格外滑动切换。

外层 Card 承载报告，Tabs 切换分析维度，内层 Section 组织各组内容。产业链面板用更深一级的 Section 标题区分上下游，宽表格在自己的容器内横向滚动。

<demo src="../example/demos/CardNestedTabs.zh-CN.tsx"></demo>

## 内容与展示

### 长标题与提示

<demo src="../example/demos/CardLongTitle.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义标题区域

<demo src="../example/demos/CardCustomHeader.zh-CN.tsx"></demo>

### 内容插槽

<demo src="../example/demos/CardContentSlots.zh-CN.tsx"></demo>

## 交互与控制

### 水波与点击事件

<demo src="../example/demos/CardRippleClick.zh-CN.tsx"></demo>

### 浮动展开与关闭

<demo src="../example/demos/CardDemo.zh-CN.tsx"></demo>

## 生命周期与边界

### Floating scheduler lifecycle / 浮起调度生命周期

<demo src="../example/demos/CardFloatingLifecycle.zh-CN.tsx"></demo>
