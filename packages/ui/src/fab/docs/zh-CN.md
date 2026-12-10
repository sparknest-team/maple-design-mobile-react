# 浮动操作按钮

默认按钮位于右下角，点击后向上展示操作项。用 `position` 设置按钮所在的角落，用 `placement` 设置操作项展开的方向。传入 `drag` 可启用触摸拖动，也可以指定移动轴、吸附方向和边界。

[可直接复制的受控示例](../example/demos/FabControlled.zh-CN.tsx)

使用 `open` 和 `onOpenChange` 控制菜单，或用 `defaultOpen` 设置初始状态。没有操作项时，按钮只触发 `onClick`。点击操作项后可以在业务处理函数中关闭受控菜单。

默认触发器支持 Enter 和空格。Tab 可进入菜单中的按钮，Escape 关闭菜单并把焦点还给先前聚焦的触发器。`aria-label` 和 `aria-labelledby` 用于命名触发器。用 `renderTrigger` 自定义触发器时，把收到的 `triggerProps` 展开到实际可操作的元素上。
