# SwipeCell 滑动单元格

用 `left` 和 `right` 提供两侧操作。宽度默认按内容测量，也可用 `leftWidth` 和 `rightWidth` 指定像素。左右始终是物理方向。实例的 `open(side)` 和 `close()` 可连接到键盘可用的外部按钮。

`beforeClose({ name, position, event })` 可返回布尔值或 Promise。返回 false 时保持展开。失败时触发 `onGuardError`，操作可重试。等待期间增加忙碌反馈。业务可通过 `loading` 暂停关闭和切换，并按需禁用自定义操作按钮。

隐藏的一侧不可聚焦。若关闭时焦点位于操作区，会尝试将焦点还给展开时的元素。需要 Escape 时，在外层添加键盘处理并调用实例的 `close()`。
