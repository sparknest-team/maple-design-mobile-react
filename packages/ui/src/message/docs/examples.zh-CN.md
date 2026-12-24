`duration` 控制展示时长，`0` 表示常驻；只有有限正数会自动关闭。鼠标悬停时保留剩余时长，停用或卸载取消旧计时。用于展示轻量级、非模态的全局反馈，不锁定滚动，也不阻断页面操作。

## 基础示例

### 函数调用

`duration` 按毫秒计，`0` 表示常驻。使用相同 `id` 更新消息会重新计时；`Message.clear(position)` 可以清除指定位置的消息。

<demo src="../example/demos/MessageBasicService.zh-CN.tsx"></demo>

## 外观与状态

### 消息状态

状态统一为 `default / primary / info / success / warning / danger`。函数方法使用 `error`，组件状态使用标准语义 `danger`；普通提示直接调用 `Message(...)`，不提供 `normal` 别名。

<demo src="../example/demos/MessageStatuses.zh-CN.tsx"></demo>

### 视觉变体

五种变体分别是 `default`（实色）、`standard`（浅底加细描边）、`text`（文字）、`outline`（描边）和 `tonal`（浅底无描边）。`onClose` / `onClosed` 通知回调抛错不会保留已关闭项目或空管理器宿主，资源清理独立于通知回调执行。

<demo src="../example/demos/MessageVariants.zh-CN.tsx"></demo>

### 外观组合

勾选「显示加载图标」后可按秒设置展示时长，示例默认 3 秒，输入 0 表示常驻，并换算为毫秒传入 `duration`。普通消息和加载提示都可单独开启遮罩；遮罩不透明度从 0（全透明）到 1（完全不透明），示例预设为 0.6。

适用于操作结果的即时反馈。调整变体、状态，用相同数据观察变化；内容保持一致，便于比较不同设置的实际效果。

<demo src="../example/demos/MessageAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 组件调用

声明式组件支持受控 `open`、三种位置、操作区、自定义图标和可关闭按钮。

`Message.Component` 的 `id`、`className`、`style`、`aria-*` 和原生 DOM 事件透传到实际 `role="alert"` 消息区域。内联与 Portal 模式使用同一规则，`dir` 继承最近的 `dir="ltr|rtl"` 并支持运行时切换与局部覆盖；函数服务的 `id` 仍是更新同一消息的业务标识，不等同于组件的原生 DOM `id`。

<demo src="../example/demos/MessageInline.zh-CN.tsx"></demo>
