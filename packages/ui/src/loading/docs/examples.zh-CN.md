## 基础示例

### 基础用法

<demo src="../example/demos/LoadingBasic.zh-CN.tsx"></demo>

### 介绍

加载组件，用于数据加载时执行动画。

## 外观与状态

### 加载图形、尺寸与颜色

对比相同加载状态的图形、尺寸和颜色；容器遮罩与覆盖层用法保持独立。

加载覆盖层的遮罩会阻止点击默认行为和冒泡，点击遮罩不会触发 Card 或父级的普通点击事件；关闭加载后恢复正常点击。遮罩不会禁用底层控件的键盘操作，如需完全禁止操作，请同时设置控件的 `disabled`。

<demo src="../example/demos/LoadingAppearance.zh-CN.tsx"></demo>

## 布局与排列

### 包裹内容

内容覆盖层类名：`.mp-loading__content-overlay`。加载中修改 `fullscreen` 会在宿主与所属文档的 `body` 之间迁移遮罩，宿主内容保持原位；多个全屏实例按数量持有滚动锁。

<demo src="../example/demos/LoadingDemo.zh-CN.tsx"></demo>

## 内容与展示

### 加载指令

两个 `LoadingOverlay` 示例（对应 Vue 的 `v-mp-loading` 指令）分别维护加载状态，控件与宿主卡片通过 `Space direction="column"` 纵向排列；关闭一个不会影响另一个遮罩。

`LoadingOverlay` 通过 `host` 挂载到现有容器并支持 `loading`、`tip`、`type`、`size`、`radius`、`color`、`hideIcon`、`fullscreen`、`background` 等与 `Loading` 一致的选项。包裹模式通过将子节点设为 `opacity: 0.38` 展示加载状态，而 `LoadingOverlay` 不改变宿主 DOM 结构，在宿主内渲染内置指示器与半透明背景遮罩。

<demo src="../example/demos/OverlayDemo.zh-CN.tsx"></demo>
