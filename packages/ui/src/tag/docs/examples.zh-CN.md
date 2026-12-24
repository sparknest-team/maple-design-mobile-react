标签用于标记、分类与筛选。API 与 Cedar Design Web (PC) 的 Tag 对齐，默认圆角跟随主题 `--mp-tag-border-radius`，可通过 `shape` 局部切换胶囊或常规圆角。

## 基础示例

### 主题色标签

通过 `status` 设置主题色，可选值与 Button 一致：`default` `primary` `secondary` `tertiary` `info` `success` `warning` `danger`。

<demo src="../example/demos/TagBasicLabels.zh-CN.tsx"></demo>

## 外观与状态

### 标签形状

通过 `shape="pill"` 开启胶囊形，或通过 `shape="rounded"` 指定常规圆角矩形；省略时跟随当前主题的 `--mp-tag-border-radius`。

<demo src="../example/demos/TagRound.zh-CN.tsx"></demo>

### 自定义颜色

通过 `color` 与 `textColor` 设置自定义颜色（覆盖 status）。`variant="outline"` 时 `color` 作为边框色。

预设色 outline 保持透明；loading 不触发预设填充 hover。暗色背景消费 bg/bg-hover 变量，实例覆盖同样生效。预设 icon-color 与 text-color 分开。未选中预设保持中性，但自定义 color 属性仍生效。预设／自定义色不保证任意背景上的对比度。

<demo src="../example/demos/TagCustomColors.zh-CN.tsx"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 标签尺寸

通过 `size` 设置尺寸，可选值 `xs` `sm` `md` `lg` `xl`。

#### 描边标签

通过 `variant="outline"` 切换为描边风格。

#### 外观组合

适用于短标签与分类标记。调整变体、状态、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="../example/demos/TagAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 可选中标签

通过 `checkable` 使标签可点击切换选中，配合 `value` 与 `onValueChange`。

<demo src="../example/demos/TagControlledCheck.zh-CN.tsx"></demo>

### 带图标

通过 `icon` 自定义前缀图标，`closeIcon` 自定义关闭图标。

<demo src="../example/demos/TagIcons.zh-CN.tsx"></demo>

## 交互与控制

### 可关闭标签

关闭按钮支持 Space / Enter，关闭不会同时触发选中。可选中标签支持 Space / Enter；受控 checked 由父级决定是否接受，未传时由组件保存状态。loading 阻止选中动作。

通过 `closable` 显示关闭按钮，配合 `show` / `onShowChange` 或自行维护列表。

show / value 为受控值时由调用方更新。隐藏时保留淡出效果，className / style 作用于实际标签；移动端触控尺寸可通过 CSS 变量定制。

<demo src="../example/demos/TagDemo.zh-CN.tsx"></demo>

### 加载中标签

通过 `loading` 显示加载状态。

<demo src="../example/demos/TagBusyControl.zh-CN.tsx"></demo>
