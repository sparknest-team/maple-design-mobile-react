五种变体分别是 `default`（实色）、`standard`（浅底加细描边）、`text`（文字）、`outline`（描边）和 `tonal`（浅底无描边）。

## 基础示例

### 基础用法

<demo src="../example/demos/AlertBasic.zh-CN.tsx"></demo>

### 介绍

警告信息组件会向用户显示简短的消息，但不会中断他们的使用。

## 外观与状态

### 外观配置对比

`standard`、`tonal` 和 `outline` 的标题和正文分别使用主、次文本色。实色变体使用浅色文字，`text` 变体使用状态色文字。状态图标和 `outline` 描边使用强调色。`standard` 与 `tonal` 沿用 Section 的浅底色。`content` 变量同时控制根容器继承色，关闭图标及未显式设色的操作内容跟随它。`color` 仅改背景，调用方须同时验证前景对比度。

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果。省略 `variant` 时使用 `standard`；`status` 可选值为 `info` / `success` / `warning` / `danger` / `default`，所有状态默认显示图标，可用 `showIcon={false}` 隐藏，或用 `icon` 自定义。

<demo src="../example/demos/AlertAppearanceDemo.zh-CN.tsx"></demo>

## 内容与展示

### 标题、对齐与通栏

比较标题层级、内容居中与通栏布局。通栏用于页面级提示；操作和关闭能力另见后续示例。

<demo src="../example/demos/AlertContent.zh-CN.tsx"></demo>

### 隐藏图标

<demo src="../example/demos/AlertWithoutIcon.zh-CN.tsx"></demo>

### 操作区

<demo src="../example/demos/AlertAction.zh-CN.tsx"></demo>

### 信息

<demo src="../example/demos/AlertMessage.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

<demo src="../example/demos/AlertIcon.zh-CN.tsx"></demo>

## 交互与控制

### 关闭入口与自定义图标

分别操作默认与自定义关闭入口，比较相同关闭能力的呈现方式。关闭按钮支持点击、Space 或 Enter 激活：`onClose` 只触发一次，`onClosed` 在离场动画完成后触发；示例保留实例到关闭结束以显示两种事件次数，重新打开使用新 `key` 重建该实例。

关闭入口的可访问名称使用通用语言词条 `common.close`，随当前 LocaleProvider 语言作用域响应式更新；`closeIcon` 仅替换图形。`elevation` 接受布尔值或数字（例如 `elevation={4}`）。

<demo src="../example/demos/AlertDismiss.zh-CN.tsx"></demo>
