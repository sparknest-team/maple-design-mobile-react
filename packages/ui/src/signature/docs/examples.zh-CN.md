基于 `Canvas` 的签名组件。

## 基础示例

### 基本使用

通过组件方法 `confirm` 获取画布的 `data url`，画布为空时会获取到 `空字符串`。

<demo src="../example/demos/SignatureBasic.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义样式

可以通过 `strokeStyle`、`lineWidth` 自定义签名的样式，`strokeStyle` 默认是 `currentColor`，会继承文字颜色，所以也可以通过 `css color` 来设置颜色。

<demo src="../example/demos/SignatureCustom.zh-CN.tsx"></demo>

## 书写会话

### 书写会话取消

一笔由发起时的单个 touch identifier 持有；额外触点不重开当前笔画，其他触点的 move/end 以及早于本次 start 的事件不能接管它。原生 `touchcancel`、重置、`Activity` 停用、卸载、所属窗口失焦、所属文档隐藏，以及原有尺寸重置都会让活动会话结束一次；正常抬手同样只发一次 `onEnd`，没有活动笔画时清理不制造事件。取消或再次激活后，旧触点继续移动不能恢复书写，必须重新 `touchstart`。

`onEnd` 表示交互结束，包含取消，不代表自动保存或校验任务。取消保留已绘制内容；显式重置会先清空画布再通知 `onEnd`。普通事件回调返回的 Promise 不被等待。示例在 `onStart` 通知中由业务安排重置/停用，并在会话结束后清理计时器，不通过伪造浏览器取消事件展示功能。

<demo src="../example/demos/SignatureLifecycle.zh-CN.tsx"></demo>
