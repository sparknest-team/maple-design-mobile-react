按照时间顺序或倒序规则的展示信息内容。

## 基础示例

### 基础用法

基本使用

<demo src="../example/demos/TimelineDemo.zh-CN.tsx"></demo>

## 外观与状态

### 自定义轴线样式

自定义轴线的示例。

<demo src="../example/demos/LineTypes.zh-CN.tsx"></demo>

## 布局与排列

### 时间线方向与标签

比较排列方向、顺序与标签位置；待完成状态和自定义节点不与布局混合。

<details>
<summary>配置说明与使用限制</summary>

#### 纵向时间轴

竖直方向的时间轴。

#### 横向时间轴

可以通过 `orientation` 设置展示横向时间轴。

#### 标签文本位置

通过 `labelPosition` 可以设置标签文本的位置。

</details>

<demo src="../example/demos/Layout.zh-CN.tsx"></demo>

## 内容与展示

### 幽灵节点

当任务状态正在发生，还在记录过程中，可用幽灵节点来表示当前的时间节点，通过 `dot` 属性定制其轴点。

<demo src="../example/demos/Pending.zh-CN.tsx"></demo>

### 时间轴展示类型

设置 `mode="alternate"` 时将会交替展示内容。可通过 `Timeline.Item` 的 `contentPlacement` 设置正文所在侧。

<demo src="../example/demos/Modes.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义节点内容

自定义节点内容。

<demo src="../example/demos/Icons.zh-CN.tsx"></demo>

### 自定义节点

可以通过属性 `dotColor`、`dotType` 设置节点的颜色以及节点类型。同时可通过 `dot` 直接传入自定义节点。

<demo src="../example/demos/Dots.zh-CN.tsx"></demo>

### 自定义标签

可以通过 `label` 属性传入节点自定义标签。

<demo src="../example/demos/Labels.zh-CN.tsx"></demo>
