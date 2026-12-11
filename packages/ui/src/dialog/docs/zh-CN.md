# Dialog

面板打开时会获得焦点。如果在入场动画期间焦点回到打开面板的按钮，面板会在 `onOpened` 前重新获得焦点。若已聚焦面板内的控件或页面上的其他控件，该控件会保留焦点。

确认后会显示归档结果，按 Escape 可回到打开对话框的按钮。

[归档草稿](../example/demos/DialogDemo.zh-CN.tsx)

对话框挂载到外部容器时仍跟随声明位置的阅读方向。可通过原生 `dir` 属性指定方向。[外部容器的阅读方向示例](../example/demos/PortalDirection.zh-CN.tsx)

回调形式的 `beforeClose` 会等待 `done()` 允许关闭，或 `done(false)` 拒绝关闭。React Activity 隐藏弹窗或组件卸载时，可用 `context.signal` 取消等待中的工作。恢复显示后，用户可以重新确认。从 dialog 子入口可导入 `DialogBeforeClose`、`BeforeHookContext` 和 `BeforeHookDone`。

## 关闭守卫与服务通知

使用 `beforeClose` 的 Promise 或 `done` 控制关闭。服务通知同步抛错或返回拒绝的 Promise 时，错误会报告给窗口，所选操作仍会完成并清理弹层。 [打开中英文预览](#components/dialog)

## 命令式挂载容器

`popupContainer` 支持选择器或元素。设置为 `false` 可在服务自己的宿主内原地渲染，非法或不存在的选择器回退到 `body`。调用 `handle.update({ popupContainer })` 可移动当前对话框并保留内部草稿。关闭完成后会清理弹层和服务宿主。 [查看双语示例](#components/dialog)

查看[完整中英文示例](examples.zh-CN.md)，包括函数式弹窗、内容布局、拖动和异步关闭。

[API 参考](api.zh-CN.md)
