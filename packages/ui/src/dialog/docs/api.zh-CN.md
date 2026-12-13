## Dialog API

从 `@maple-design/ui-react/dialog` 导入 `Dialog`、`DialogProps` 和 `DialogInstance`。样式入口为 `@maple-design/ui-react/dialog/style`。

焦点从弹层边缘循环绕回原生同名 `radio` 单选组时，优先落在当前已选中项；若无选中项，`Tab` 落在第一个可用选项，`Shift+Tab` 落在最后一个可用选项。非受控对话框接受关闭后，退出过渡动画期间后续事件可继续交由底层页面处理；受控对话框在 `open` 仍为 `true` 时继续拦截并处理事件。在可见标题无法提供可访问名称时，请通过根元素原生 `aria-label` 或 `aria-labelledby` 为对话框命名。

### Dialog 可见性与挂载属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | - | 受控控制对话框显隐状态（在 `onOpenChange` 中更新）。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始显隐状态。 |
| `popupContainer` | `HTMLElement \| string \| false` | `"body"` | 挂载目标容器，支持选择器、DOM 元素或 `false`（原地渲染）。 |
| `zIndex` | `number` | - | 弹层堆叠层级。 |
| `lockScroll` | `boolean` | `true` | 打开期间是否锁定背景滚动。 |
| `unmountOnClose` | `boolean` | `false` | 关闭过渡结束后是否卸载对话框内容。 |
| `overlay` | `boolean` | `true` | 是否显示背景遮罩。 |
| `overlayClass` | `string` | - | 背景遮罩自定义类名。 |
| `overlayStyle` | `CSSProperties` | - | 背景遮罩自定义行内样式。 |
| `overlayClosable` | `boolean` | `true` | 点击遮罩是否请求关闭；关闭后再重新打开时，仅当次打开后在遮罩上按下的指针事件才会触发点击关闭。 |
| `escToClose` | `boolean` | `true` | 按下 `Escape` 键是否请求关闭。 |
| `closeOnRouteChange` | `boolean` | `false` | 路由变化时是否自动请求关闭。 |
| `overlayAnimationName` | `string` | `"mp-fade"` | 遮罩层过渡动画类名前缀。 |
| `dialogAnimationName` | `string` | `"mp-pop-center"` | 对话框面板过渡动画类名前缀（`onOpened` 与 `onClosed` 均等待面板最长的生效过渡结束）。 |
| `beforeClose` | `DialogBeforeClose` | - | 拦截 `confirm`、`cancel` 或 `close` 动作的关闭守卫，支持返回布尔值、Promise 或调用 `done`，可通过 `context.signal` 处理取消。 |

### Dialog 外观与按钮属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `"info" \| "success" \| "warning" \| "danger"` | - | 标题语义状态与状态图标。 |
| `simple` | `boolean` | `false` | 是否启用简洁紧凑布局呈现。 |
| `width` | `number \| string` | - | 对话框宽度。 |
| `top` | `number \| string` | - | 非居中模式下距离视口顶部的偏移距离。 |
| `alignCenter` | `boolean` | `true` | 是否在视口内垂直水平居中展示。 |
| `fullscreen` | `boolean` | `false` | 是否全屏铺满展示。 |
| `draggable` | `boolean` | `false` | 是否允许拖拽标题栏移动面板。 |
| `hideTitle` | `boolean` | `false` | 是否隐藏头部标题区域。 |
| `titleAlign` | `"start" \| "center"` | `"center"` | 标题文本对齐方式。 |
| `messageAlign` | `"left" \| "center" \| "right"` | `"left"` | 提示消息文本对齐方式。 |
| `closable` | `boolean` | `true` | 是否显示右上角关闭图标按钮。 |
| `closeButtonAriaLabel` | `string` | `"Close dialog"` | 右上角纯图标关闭按钮的无障碍可访问名称。 |
| `topDivider` | `boolean` | `false` | 是否在标题与正文之间显示分隔线。 |
| `bottomDivider` | `boolean` | `false` | 是否在正文与底栏之间显示分隔线。 |
| `confirmButton` | `boolean` | `true` | 默认底栏是否显示确认按钮。 |
| `cancelButton` | `boolean` | `true` | 默认底栏是否显示取消按钮。 |
| `confirmButtonText` | `string` | - | 确认按钮文本。 |
| `cancelButtonText` | `string` | - | 取消按钮文本。 |
| `confirmButtonProps` | `ButtonProps` | - | 透传给确认按钮的 `Button` 属性。 |
| `cancelButtonProps` | `ButtonProps` | - | 透传给取消按钮的 `Button` 属性。 |
| `confirmButtonDisabled` | `boolean` | `false` | 是否禁用确认按钮。 |
| `cancelButtonDisabled` | `boolean` | `false` | 是否禁用取消按钮。 |
| `confirmButtonLoading` | `boolean` | `false` | 确认按钮是否显示加载状态。 |
| `cancelButtonLoading` | `boolean` | `false` | 取消按钮是否显示加载状态。 |
| `dialogClass` | `string` | - | 对话框面板容器自定义类名。 |
| `dialogStyle` | `CSSProperties` | - | 对话框面板容器自定义行内样式。 |
| `bodyClass` | `string` | - | 对话框正文区域自定义类名。 |
| `bodyStyle` | `CSSProperties` | - | 对话框正文区域自定义行内样式。 |

### Dialog 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 对话框头部标题内容。 |
| `message` | `ReactNode` | 提示消息内容。 |
| `children` | `ReactNode` | 对话框主体自定义子节点。 |
| `footer` | `boolean \| ((actions: DialogInstance) => ReactNode)` | 控制默认底栏显隐（默认 `true`），或传入渲染函数自定义底栏；回调接收的 `{ confirm, cancel, close }` 动作均会经过 `beforeClose` 守卫。 |

### Dialog 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 对话框请求更新显隐状态时触发。 |
| `onConfirm` | `(event: Event) => void` | 确认操作获 `beforeClose` 守卫放行后、请求关闭前触发；若回调内主动关闭并重新打开弹层，新打开的弹层保持可见。 |
| `onCancel` | `(event: Event) => void` | 取消操作获 `beforeClose` 守卫放行后、请求关闭前触发；若回调内主动关闭并重新打开弹层，新打开的弹层保持可见。 |
| `onGuardError` | `(error: unknown, action: "confirm" \| "cancel" \| "close") => void` | `beforeClose` 守卫抛出异常或拒绝时触发。 |
| `onOpen` | `() => void` | 打开过渡开始时触发。 |
| `onOpened` | `() => void` | 面板打开过渡结束时触发。 |
| `onClose` | `() => void` | 关闭过渡开始时触发。 |
| `onClosed` | `() => void` | 面板关闭过渡结束时触发。 |
| `onClickOverlay` | `(event: Event) => void` | 点击背景遮罩时触发。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 按下 `Escape` 键时触发。 |

### Dialog 实例方法

通过 `ref` 获取 `DialogInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | 程序化触发确认流程（经过 `beforeClose` 守卫）。 |
| `cancel` | `(event?: Event) => void` | 程序化触发取消流程（经过 `beforeClose` 守卫）。 |
| `close` | `() => void` | 直接关闭当前对话框（不经过守卫）。 |

### 命令式函数调用

静态调用方法均接收消息字符串或 `DialogConfig` 对象，返回同时携带 `{ close, update }` 控制句柄的 Promise，在动作确定时解析为 `"confirm"`、`"cancel"` 或 `"close"`（如需等待离场动画完全结束请监听 `onClosed`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Dialog.open` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开通用函数式对话框。 |
| `Dialog.confirm` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开带确认与取消按钮的确认对话框。 |
| `Dialog.alert` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开单按钮提醒对话框。 |
| `Dialog.info` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开信息状态对话框。 |
| `Dialog.success` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开成功状态对话框。 |
| `Dialog.warning` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开警告状态对话框。 |
| `Dialog.error` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开错误状态对话框。 |
| `Dialog.close` | `() => void` | 关闭最近打开的函数式服务对话框。 |
| `Dialog.setDefaultOptions` | `(options: DialogConfig) => void` | 设置后续函数式弹窗的全局默认选项。 |
| `Dialog.resetDefaultOptions` | `() => void` | 清除函数式弹窗全局默认选项。 |
| `handle.update` | `(config: DialogUpdateConfig) => void` | 动态更新指定函数式弹窗实例的配置与文案。 |
| `handle.close` | `() => void` | 直接关闭指定的函数式弹窗实例。 |
