五种变体分别是 `default`（实色）、`standard`（浅底加细描边）、`text`（文字）、`outline`（描边）和 `tonal`（浅底无描边）。当 `status` 和 `variant` 都是 `default` 时，按钮为黑底白字。

Button 的禁用配色按变体区分：彩色实心使用淡化状态背景；text/outline 保持透明背景并淡化状态文字；tonal 保留浅色背景。中性按钮使用中性禁用色。禁用时暂停 color/textColor 覆盖，关闭 hover/active 反馈和阴影。

两端使用同一份设计语义和示例，组件前缀、主题基础变量与注册入口各自保留。

## 基础示例

### 八种主题色

<demo src="../example/basic.zh-CN.tsx"></demo>

## 外观与状态

### 变体、状态与尺寸

选择变体和尺寸，同时对比八种状态色。实心适合主要操作，text 和 outline 适合次要操作；可切换卡片背景，对照透明按钮在不同背景上的表现。变体、尺寸和背景选项较少，使用按钮式 RadioGroup 直接展示；Form/FormItem 提供标准字段布局，Card 承载背景对照。

<demo src="../example/variants.zh-CN.tsx"></demo>

### 五档尺寸

同一平台的水平 Button 与 Input 默认按相同 size 对齐高度和字号。Cedar 高度为 24/28/32/36/44px，Maple 为 32/40/48/56/64px；按钮单侧内边距为 8/12/16/20/24px，图标与文字间距为 6px。堆叠按钮使用独立的内容高度规则。组件局部样式覆盖仍各自生效。

<demo src="../example/sizes.zh-CN.tsx"></demo>

### 禁用与链接拦截

<demo src="../example/disabled.zh-CN.tsx"></demo>

### 自定义颜色

<demo src="../example/custom-color.zh-CN.tsx"></demo>

## 图标与布局

### 图标与图文布局

继承最近的 `dir="ltr|rtl"`，支持运行时切换和局部覆盖。图标与内容按阅读顺序排列，stacked 仍由上到下排列，不整体镜像插槽图形。ButtonGroup 的横向排列、拼接边框与首尾圆角由组方向决定，子按钮可以单独设置文字方向；单个按钮保留完整圆角，纵向组保持上下顺序。使用原生 Tab、Enter、Space 操作，普通按钮组不额外接管左右键；禁用和加载规则保持不变。

使用内置图标，切换四种变体和五档尺寸，对比纯图标、横排图文、上下堆叠。堆叠按钮按内容撑高，上下至少保留 8px 内边距。纯图标只传 `icon`；`shape` 控制几何形状（默认跟随主题 `--mp-button-border-radius`，`pill` 为胶囊形，`circle` 为 `1:1` 正圆形，`rounded` 为常规圆角矩形），`stacked` 控制上下排列。

<demo src="../example/icons.zh-CN.tsx"></demo>

### 块级按钮

<demo src="../example/block.zh-CN.tsx"></demo>

## 按钮组

### 按钮组继承与覆盖

切换组尺寸和禁用状态，观察子按钮继承配置。子按钮可独立覆盖状态色，显式 `disabled={false}` 可覆盖组禁用。

<demo src="../example/group-inheritance.zh-CN.tsx"></demo>

### 按钮组布局

切换混合变体，让中间操作使用 text 外观，对照横向与纵向的接缝。

在水平和垂直排列中比较变体和尺寸。尺寸、变体与排列方向共同组成三个外观维度。

<demo src="../example/group-layout.zh-CN.tsx"></demo>

### 按钮组图文与加载

切换图文堆叠和排列方向，再启用第一个按钮的加载状态；其他操作仍可独立使用。竖向按钮组的横排图文按起始边对齐，避免文字长度不同导致图标错位。

<demo src="../example/group-content.zh-CN.tsx"></demo>

## 表单与事件

### 表单控件尺寸对照

切换五档 size 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度。Button 在这里固定使用 outline。DatePicker/TimePicker 是面板，此处使用带输入框的 Date/Time 字段。示例同时展示有值、可清空、标签删除与长标签多选；Select/Cascader 设置 `tagNowrap` 时保持同档高度，长标签文字省略、删除图标保留；标签行可横向滚动，清空按钮和箭头固定在外侧。被省略的标签正文支持悬停、键盘聚焦或点按查看完整文字，点外部或按 Esc 关闭，不改变选中值。可清空后恢复选中值重复比较。多行文本和允许换行的多选内容按内容撑高。

<demo src="../../field-decorator/example/demos/ControlSizes.zh-CN.tsx"></demo>

### 原生表单、焦点与触摸事件

<demo src="../example/form.zh-CN.tsx"></demo>

## 加载与操作反馈

### 加载动画、布局与尺寸

选择加载布局和指示器尺寸，对比五种动画。点击选择框箭头展开菜单，选择选项后收起。加载时按钮保留文案并阻止重复操作。

<demo src="../example/loading-gallery.zh-CN.tsx"></demo>

### 加载指示器样式

<demo src="../example/loading-appearance.zh-CN.tsx"></demo>

### 水波与阴影反馈

点击按钮观察水波，调整阴影等级比较层次感。关闭水波不会影响点击事件。

<demo src="../example/feedback.zh-CN.tsx"></demo>

### 受控加载与失败恢复

<demo src="../example/controlled-loading.zh-CN.tsx"></demo>
