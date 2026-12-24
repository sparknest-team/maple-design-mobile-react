# Message

预览通知会显示在按钮旁，保存草稿会在页面顶部显示一条临时成功消息。

[函数调用示例](../example/demos/MessageBasicService.zh-CN.tsx)

设置 `loading` 显示加载图标，设置 `overlay` 阻挡消息后方的交互。普通组件和服务按 `duration` 计时，`Message.loading()` 省略时长时持续展示，可用返回的句柄关闭。外观可独立选择 `default`、`standard`、`text`、`outline` 或 `tonal`。

浮层消息的 `position` 可设为 `top`（默认）、`center` 或 `bottom`。`duration` 以毫秒计，默认 3000，设为 0 时需要手动关闭。声明式组件可通过 `popupContainer` 指定 CSS 选择器或 HTML 元素，设为 `false` 时在组件所在位置渲染。

通过 Portal 挂载的 `Message.Component` 会跟随调用位置最近的 `dir`。切换祖先的阅读方向会更新已打开的消息。需要单独指定消息方向时，可以传入 `dir="rtl"` 或 `dir="ltr"`。

浮动消息会随同一文档中已打开弹层的层级变化而调整。例如，打开高层级的对话框后调用 `Message.loading()`，消息仍显示在对话框上方。需要拦截消息后方的指针操作时，传入 `overlay: true`。

当服务消息的内容需要读取 React Context 时，可以在消息选项中通过 `contextWrapper` 传入提供 Context 的组件。该组件通过 `children` 接收消息。同一队列中的消息可以使用不同的 Provider；更新相同 ID 时会沿用原 Provider，也可以显式传入新的 Provider。

点击关闭按钮或到达自动关闭时间时，服务会调用当前消息的 `onOpenChange(false)`。如果相同 ID 的消息更新了回调，就会调用新的回调。关闭动画结束后，`onClosed` 会收到消息 ID。

消息服务在 `onClose` 或 `onClosed` 抛出异常或返回拒绝的 Promise 时仍会完成关闭。同队列的其他消息可继续使用，最后一条消息离场后会移除挂载容器。错误会上报到消息所在页面。

设置 `pauseOnHover: true` 后，指针进入消息会暂停自动关闭，移出后按剩余时长继续计时。通过 Portal 渲染在消息外部的操作区也属于消息之外。

公开的 `Message.Component` 将原生 `id`、`className`、`style`、`aria-*` 和 `onClick` 等 DOM 事件交给可见的 `role="alert"` 区域。原生属性更新会同步到该节点，内联与 Portal 用法一致。服务调用的 `id` 用于定位并更新队列中的消息。

[组件调用示例](../example/demos/MessageInline.zh-CN.tsx)

```ts
import { Message, type MessageProps, type MessageInstance } from "@maple-design/ui-react/message";
```

消息显示完成后开始业务通知。即使该通知仍在等待，关闭按钮仍可移除消息并完成关闭事件。服务会报告同步异常或被拒绝的回调 Promise。 [查看生命周期示例](#components/message)
