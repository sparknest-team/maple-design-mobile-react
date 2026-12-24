用于补充说明按钮、图标或被截断的文字。默认同时响应鼠标悬停和键盘聚焦；需要承载可操作内容时使用 Popover。

## 基础示例

### 基本使用

<demo src="../example/demos/TooltipDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 尺寸

只实现 `md` 和 `xs` 两档，默认 `md`。

#### 外观组合

适用于悬浮时的补充说明。调整状态、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="../example/demos/TooltipAppearance.zh-CN.tsx"></demo>

## 布局与排列

### 位置、偏移与触发

<demo src="../example/demos/TooltipPlacement.zh-CN.tsx"></demo>

<demo src="../example/demos/TooltipOffset.zh-CN.tsx"></demo>

<demo src="../example/demos/TooltipTriggers.zh-CN.tsx"></demo>

## 内容与展示

### 内容、主题与颜色

<demo src="../example/demos/TooltipContent.zh-CN.tsx"></demo>

使用 Portal 挂载弹层时，变量需放在实际 popup 的作用域中（例如通过 `popupStyle`）；触发按钮上的变量不会自动继承到浮层。

<demo src="../example/demos/TooltipCustomColors.zh-CN.tsx"></demo>

### 事件与禁用

<demo src="../example/demos/TooltipEvents.zh-CN.tsx"></demo>

<demo src="../example/demos/TooltipDisabled.zh-CN.tsx"></demo>
