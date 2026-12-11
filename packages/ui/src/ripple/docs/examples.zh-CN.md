## 基础示例

### 基本使用

支持触摸、鼠标主键和宿主 Enter / Space。鼠标水波从按下位置扩散，松开或窗口失焦时结束；忽略非主键及触摸产生的兼容鼠标事件。键盘水波从中心扩散，建议使用原生按钮承载交互。

<demo src="../example/demos/RippleBasic.zh-CN.tsx"></demo>

## 外观与状态

### 自定义颜色

<demo src="../example/demos/RippleCustomColor.zh-CN.tsx"></demo>

### 禁用状态

<demo src="../example/demos/RippleDisabled.zh-CN.tsx"></demo>

## 内容与展示

### 长时长动效 Token

重复释放不重复排队；禁用或卸载会清理所属定时器与直接子波纹，不误删嵌套实例。Enter / Space 在本宿主触发，仅对应 keyup 或 blur 结束；普通 div 必须自行提供交互语义、键盘能力和可访问名称，MpRipple 与 useRippleRef 本身不提供这些。

<demo src="../example/demos/RippleMotionToken.zh-CN.tsx"></demo>

## 更多示例

### 水波与原生激活

启停水波后继续操作按钮，或比较两种水波速度。

<demo src="../example/demos/RippleDemo.zh-CN.tsx"></demo>
