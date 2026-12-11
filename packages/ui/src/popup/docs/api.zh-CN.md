## Popup API

从 `@maple-design/ui-react/popup` 导入 `Popup`、`PopupProps`、`PopupInstance` 及类型 `PopupBeforeClose`、`PopupCloseReason`。样式入口为 `@maple-design/ui-react/popup/style`。

### 属性

使用 `aria-label` 或 `aria-labelledby` 为弹层提供无障碍名称；将 `data-popup-swipe-handle` 属性加到头部节点可限定允许发起下拉关闭手势的区域。关闭后再打开时，只有本次打开期间在遮罩上按下的指针点击才会触发遮罩关闭。焦点从模态弹层边缘绕回原生同名单选组时，优先落在已选中项；无选中项时，Tab 落在第一个可用单选项，Shift+Tab 落在最后一个可用单选项。受控弹层在打开状态下被父组件设为 `open={false}` 时，也会执行 `reason: 'model'` 的 `beforeClose` 守卫；若守卫拒绝，`onOpenChange(true)` 会通知父级恢复可见状态。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | `undefined` | 受控控制弹层可见状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始可见状态。 |
| `placement` | `'top' \| 'bottom' \| 'right' \| 'left' \| 'center'` | `'center'` | 弹层弹出方位。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 挂载目标容器，支持选择器、元素或 `false`（原地渲染）。 |
| `zIndex` | `number` | - | 覆盖弹层叠放层级。 |
| `lockScroll` | `boolean` | `true` | 打开期间是否锁定背景容器滚动。 |
| `unmountOnClose` | `boolean` | `false` | 关闭后是否卸载弹层内容。 |
| `overlay` | `boolean` | `true` | 是否渲染背景遮罩。 |
| `overlayClass` | `string` | - | 背景遮罩附加类名。 |
| `overlayStyle` | `CSSProperties` | - | 背景遮罩内联样式。 |
| `overlayClosable` | `boolean` | `true` | 点击遮罩时是否请求关闭弹层。 |
| `escToClose` | `boolean` | `true` | 按下 Escape 时是否请求关闭弹层。 |
| `closeOnRouteChange` | `boolean` | `false` | 路由变化时是否自动请求关闭顶层弹层。 |
| `swipeToClose` | `boolean` | `false` | 底部弹层（`placement="bottom"`）是否允许下拉手势关闭。 |
| `swipeThreshold` | `number` | `40` | 触发下拉手势关闭所需的最小滑动距离（px）。 |
| `transition` | `string` | - | 自定义弹层进出场过渡动画名称。 |
| `overlayAnimationName` | `string` | - | 自定义遮罩进出场动画名称。 |
| `unstyled` | `boolean` | `false` | 是否移除默认表面背景与圆角样式。 |
| `loading` | `boolean` | `false` | 为 `true` 时暂停处理关闭请求并展示加载阻塞态。 |
| `beforeClose` | `PopupBeforeClose` | - | 关闭前守卫，接收 `({ reason }, done, context)`；`reason` 可为 `'overlay'`、`'escape'`、`'route'`、`'swipe'`、`'close'`、`'api'` 或 `'model'`，`context.event` 携带原始触发事件。可返回布尔值、Promise 或调用 `done`。 |
| `safeAreaInsetTop` | `boolean` | `false` | 是否预留顶部安全区内边距。 |
| `safeAreaInsetRight` | `boolean` | `false` | 是否预留右侧安全区内边距。 |
| `safeAreaInsetBottom` | `boolean` | `false` | 是否预留底部安全区内边距。 |
| `safeAreaInsetLeft` | `boolean` | `false` | 是否预留左侧安全区内边距。 |
| `dir` | `'ltr' \| 'rtl'` | - | 覆盖弹层阅读方向。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { close: (reason?: PopupCloseReason, event?: Event) => Promise<boolean>; pending: boolean; isVisible: () => boolean }) => ReactNode)` | 弹层内容或渲染函数；`pending` 涵盖 `loading` 与等待 `beforeClose` 守卫两种状态，事件处理函数中可调用 `isVisible()` 确认弹层此刻仍处于打开状态。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 弹层请求更新打开或关闭状态时触发。 |
| `onOpen` | `() => void` | 打开过渡开始时触发。 |
| `onOpened` | `() => void` | 打开过渡结束时触发。 |
| `onClose` | `() => void` | 关闭过渡开始时触发。 |
| `onClosed` | `() => void` | 关闭过渡结束时触发。 |
| `onClickOverlay` | `(event: MouseEvent) => void` | 点击活动遮罩时触发，接收原生 `MouseEvent`。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 顶层弹层收到未处理的 Escape 按键时触发。 |
| `onSwipeClose` | `(event: PointerEvent) => void` | 下拉手势关闭经守卫放行并被接受后触发。 |
| `onCloseError` | `(error: unknown, reason: PopupCloseReason) => void` | `beforeClose` 守卫抛出异常或返回被拒绝的 Promise 时触发。 |

### 实例方法

通过 `ref` 获取 `PopupInstance`。除以下方法外，保存的实例还暴露只读布尔属性 `pending`，用于查询当前是否处于 `loading` 或等待关闭守卫状态（组件停用或卸载后返回 `false`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `(event?: Event) => Promise<boolean>` | 以 `'api'` 原因请求关闭弹层；已隐藏、已卸载、忙碌等待中或被守卫拒绝时解析为 `false`。 |
| `requestClose` | `(reason?: PopupCloseReason, event?: Event) => Promise<boolean>` | 按指定 `PopupCloseReason` 原因发起关闭请求并返回是否获准关闭。 |
