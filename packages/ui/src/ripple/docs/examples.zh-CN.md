元素点击时生成一个水波扩散的效果。

## 基础示例

### 基本使用

支持触摸、鼠标主键和宿主 Enter / Space。鼠标水波从按下位置扩散，松开或窗口失焦时结束；忽略非主键及触摸产生的兼容鼠标事件。键盘水波从中心扩散，建议为交互宿主提供完整的键盘与无障碍语义。

<demo src="../example/demos/RippleBasic.zh-CN.tsx"></demo>

## 外观与状态

### 自定义颜色

<demo src="../example/demos/RippleCustomColor.zh-CN.tsx"></demo>

### 禁用状态

<demo src="../example/demos/RippleDisabled.zh-CN.tsx"></demo>

## 内容与展示

### 长时长动效 Token

重复释放不重复排队；禁用或卸载会清理所属定时器与直接子波纹，不误删嵌套实例。Enter / Space 在本宿主触发，仅对应 keyup 或 blur 结束；普通 div 必须自行提供交互语义、键盘能力和可访问名称，`MpRipple` 与 `useRippleRef` 本身不提供这些。

<demo src="../example/demos/RippleMotionToken.zh-CN.tsx"></demo>

### 样式引入

配置自动按需解析时会自动引入 `@maple-design/ui-react/ripple/style`。未使用自动解析插件、直接引入 `Ripple` 或 `useRippleRef` 时，请在应用入口显式引入该样式。运行时代码不直接导入 CSS，以支持服务端包导入。卸载和禁用会取消待执行动画；每个实例独立维护键盘状态。
