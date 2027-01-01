两端使用同一份实现和示例，组件前缀、主题基础变量与注册入口各自保留。

## 基础示例

### 基础用法

头像默认使用圆形、默认尺寸。没有图片时，可以通过子节点展示文字或图标；也可以直接传入图片。

<demo src="../example/demos/AvatarBasics.zh-CN.tsx"></demo>

## 外观与状态

### 尺寸与形状对比

先比较相同内容在各尺寸下的占位，再比较圆形和方形边界；图片适配与错误回退保持独立。

<details>
<summary>配置说明与使用限制</summary>

#### 尺寸

`size` 控制头像宽高：数字为 px，字符串为 CSS 长度（如 `3rem`）。未设置时使用默认尺寸 token。可同时用于文字头像和图片头像。

#### 形状

`shape` 支持圆形和方形。

</details>

<demo src="../example/demos/AvatarShapeSizes.zh-CN.tsx"></demo>

### 颜色与边框

使用 `color` 设置背景色，可传入主题色变量。`bordered` / `borderColor` 控制描边。

<demo src="../example/demos/AvatarColors.zh-CN.tsx"></demo>

### 头像可悬停

设置 `hoverable` 后，鼠标悬停时头像会放大，可单独使用，也可以用在头像组里。

<demo src="../example/demos/AvatarHoverFeedback.zh-CN.tsx"></demo>

## 布局与排列

### 头像组排列与溢出

比较横向和纵向头像组，观察最大数量、重叠顺序和溢出提示。

<details>
<summary>配置说明与使用限制</summary>

#### 头像组

`AvatarGroup` 会自动堆叠子头像。可以用 `bordered` 做出叠层描边，`maxCount` 将超出的头像收纳到 Popover，`maxStyle` 定制汇总头像，`zIndexAscend` 按顺序递增层级。`shape` / `size` / `offset` 会作用到组内全部子头像。

#### 纵向头像组

`vertical` 改为纵向堆叠，`offset` 控制重叠间距，数字为 px。

</details>

<demo src="../example/demos/AvatarGroupLayout.zh-CN.tsx"></demo>

## 内容与展示

### 文字自适应

默认会按头像宽度缩放过长文字。子节点文本更新后会重新测量；改回可容纳的短文本时恢复原始比例。将 `autoFixFontSize` 设为 `false` 后保持原始字号。

<demo src="../example/demos/AvatarAutoFit.zh-CN.tsx"></demo>

### 图片头像

使用 `imageUrl` 设置图片，并通过 `alt` 提供可访问的替代文本。也可以在子节点中放入图片组件展示自定义图像内容。

<demo src="../example/demos/AvatarImageSources.zh-CN.tsx"></demo>

### 图片填充

`objectFit` 控制图片在头像区域内的填充方式。

<demo src="../example/demos/ObjectFit.zh-CN.tsx"></demo>

### 加载与回退

`lazy` 开启懒加载，`loading` 指定加载中占位图。失败时可用 `error` 占位图，或使用 `errorContent` 自定义回退内容；私有对象存储动态签名头像还可配合 `resolveUrl` 实现无初始 `imageUrl` 按需解析（结合 `lazy` 视口观察）及 403 签名过期单次自动重签重试。

<demo src="../example/demos/ProfileImageFallbackDemo.zh-CN.tsx"></demo>

## 交互与控制

### 交互图标

使用 `triggerIcon` 添加交互入口。`triggerType` 支持独立按钮（`button`）和悬浮背景层（`overlay`）两种形式；点击会触发 `onClick`。

<demo src="../example/demos/AvatarDemo.zh-CN.tsx"></demo>
