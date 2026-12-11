## 全局提示 API

从 `@maple-design/ui-react/message` 导入 `Message`，从 `@maple-design/ui-react/message/style` 导入样式。

### 命令式服务方法

服务调用接受配置对象 `MessageOptions` 或字符串内容，默认挂载至所属文档的 `body`。在同一挂载容器和 `position` 下复用相同的 `id` 会原地更新该条提示；配置项还支持 `contextWrapper` 包装上下文。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Message` | `(options?: MessageOptions \| string) => MessageReturn` | 按传入配置发出全局提示，返回带 `close()` 的控制句柄。 |
| `Message.primary` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status="primary"` 的主题色提示。 |
| `Message.info` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status="info"` 的信息提示。 |
| `Message.success` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status="success"` 的成功提示。 |
| `Message.warning` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status="warning"` 的警告提示。 |
| `Message.error` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status="danger"` 的错误提示。 |
| `Message.loading` | `(options?: MessageOptions \| string) => MessageReturn` | 发出加载态提示，`duration` 未指定时默认常驻（`0`）。 |
| `Message.clear` | `(position?: MessagePosition) => void` | 关闭指定位置（`'top'`、`'center'`、`'bottom'`）或所有位置的提示。 |
| `Message.setDefaultOptions` | `(options: MessageOptions) => void` | 为后续命令式服务调用设置默认配置。 |
| `Message.resetDefaultOptions` | `() => void` | 重置命令式服务调用的默认配置。 |

### 服务返回句柄实例方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `() => void` | 手动关闭当前这条服务提示。 |

### Message.Component 属性

通过 `open` 控制声明式组件显示。`open` 变为 `false` 后，退场过渡期间不会重复请求关闭；退场中的消息会从辅助技术中隐藏，内部操作在重新打开前不可触发。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | 控制提示是否显示。 |
| `id` | `string \| number` | - | 服务模式下用于定位和原地更新同一位置与容器内提示的标识。 |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 提示语义状态。 |
| `variant` | `MessageVariant` | `'default'` | 提示表面视觉变体。 |
| `position` | `'top' \| 'center' \| 'bottom'` | `'top'` | 提示展示位置。 |
| `duration` | `number` | `3000` | 自动关闭毫秒数，须为有限非负数；设为 `0` 时常驻。非法值会保持提示打开并在开发环境发出警告。 |
| `pauseOnHover` | `boolean` | `false` | 指针悬停时暂停倒计时并保留剩余时间；切换挂载容器后若未悬停则继续计时。 |
| `resetOnUpdate` | `boolean` | `false` | 更新提示或调用 `restartTimer()` 时是否允许按完整时长重置倒计时。 |
| `loading` | `boolean` | `false` | 是否显示加载指示器。 |
| `showIcon` | `boolean` | `true` | 是否显示状态图标。 |
| `closable` | `boolean` | `false` | 是否显示关闭按钮。 |
| `closeButtonAriaLabel` | `string` | `'Close message'` | 关闭按钮的无障碍名称。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 挂载容器，支持选择器或元素；声明式组件传 `false` 时就地渲染。 |
| `overlay` | `boolean` | `false` | 是否显示背景遮罩。 |
| `overlayClass` | `string` | - | 背景遮罩自定义类名。 |
| `overlayStyle` | `CSSProperties` | - | 背景遮罩自定义内联样式。 |

### Message.Component 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式组件的提示正文内容，优先级高于 `content`。 |
| `content` | `ReactNode \| (() => ReactNode)` | 提示正文内容或渲染函数。 |
| `icon` | `ReactNode \| (() => ReactNode)` | 自定义前置图标节点或渲染函数。 |
| `action` | `ReactNode \| (() => ReactNode)` | 提示右侧自定义操作区节点或渲染函数。 |

### Message.Component 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 打开期间由关闭按钮或定时器请求关闭（传入 `false`）时触发。 |
| `onOpen` | `() => void` | 提示开始入场过渡时触发。 |
| `onOpened` | `() => void` | 提示入场过渡完成时触发。 |
| `onClose` | `() => void` | 声明式组件开始关闭过渡时触发；服务调用的 `MessageOptions.onClose` 接收 `(id: string \| number)`。 |
| `onClosed` | `() => void` | 声明式组件关闭过渡完成时触发；服务调用的 `MessageOptions.onClosed` 接收 `(id: string \| number)`。 |

### Message.Component 实例方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `restartTimer` | `() => void` | 在提示处于打开状态且启用 `resetOnUpdate` 时，重新启动自动关闭倒计时。 |
