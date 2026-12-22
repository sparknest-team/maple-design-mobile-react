## API

从 `@maple-design/ui-react/popup` 导入 `Popup`、`PopupProps`、`PopupInstance` 及类型 `PopupBeforeClose`、`PopupCloseReason`。样式入口为 `@maple-design/ui-react/popup/style`。

### Popup Props

使用 `aria-label` 或 `aria-labelledby` 为弹层提供无障碍名称；将 `data-popup-swipe-handle` 属性加到头部节点可限定允许发起下拉关闭手势的区域。关闭后再打开时，只有本次打开期间在遮罩上按下的指针点击才会触发遮罩关闭。焦点从模态弹层边缘绕回原生同名单选组时，优先落在已选中项；无选中项时，Tab 落在第一个可用单选项，Shift+Tab 落在最后一个可用单选项。受控弹层在打开状态下被父组件设为 `open={false}` 时，也会执行 `reason: 'model'` 的 `beforeClose` 守卫；若守卫拒绝，`onOpenChange(true)` 会通知父级恢复可见状态。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控控制弹层可见状态。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始可见状态。 | `boolean` | `false` |
| `placement` | 弹层弹出方位。 | `'top' \| 'bottom' \| 'right' \| 'left' \| 'center'` | `'center'` |
| `popupContainer` | 挂载目标容器，支持选择器、元素或 `false`（原地渲染）。 | `string \| HTMLElement \| false` | - |
| `zIndex` | 覆盖弹层叠放层级。 | `number` | - |
| `lockScroll` | 打开期间是否锁定背景容器滚动。 | `boolean` | `true` |
| `unmountOnClose` | 关闭后是否卸载弹层内容。 | `boolean` | `false` |
| `overlay` | 是否渲染背景遮罩。 | `boolean` | `true` |
| `overlayClass` | 背景遮罩附加类名。 | `string` | - |
| `overlayStyle` | 背景遮罩内联样式。 | `CSSProperties` | - |
| `overlayClosable` | 点击遮罩时是否请求关闭弹层。 | `boolean` | `true` |
| `escToClose` | 按下 Escape 时是否请求关闭弹层。 | `boolean` | `true` |
| `closeOnRouteChange` | 路由变化时是否自动请求关闭顶层弹层。 | `boolean` | `false` |
| `swipeToClose` | 底部弹层（`placement="bottom"`）是否允许下拉手势关闭。 | `boolean` | `false` |
| `swipeThreshold` | 触发下拉手势关闭所需的最小滑动距离（px）。 | `number` | `40` |
| `transition` | 自定义弹层进出场过渡动画名称。 | `string` | - |
| `overlayAnimationName` | 自定义遮罩进出场动画名称。 | `string` | - |
| `unstyled` | 是否移除默认表面背景与圆角样式。 | `boolean` | `false` |
| `loading` | 为 `true` 时暂停处理关闭请求并展示加载阻塞态。 | `boolean` | `false` |
| `beforeClose` | 关闭前守卫，接收 `({ reason }, done, context)`；`reason` 可为 `'overlay'`、`'escape'`、`'route'`、`'swipe'`、`'close'`、`'api'` 或 `'model'`，`context.event` 携带原始触发事件。可返回布尔值、Promise 或调用 `done`。 | `PopupBeforeClose` | - |
| `safeAreaInsetTop` | 是否预留顶部安全区内边距。 | `boolean` | `false` |
| `safeAreaInsetRight` | 是否预留右侧安全区内边距。 | `boolean` | `false` |
| `safeAreaInsetBottom` | 是否预留底部安全区内边距。 | `boolean` | `false` |
| `safeAreaInsetLeft` | 是否预留左侧安全区内边距。 | `boolean` | `false` |
| `dir` | 覆盖弹层阅读方向。 | `'ltr' \| 'rtl'` | - |

### Popup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { close: (reason?: PopupCloseReason, event?: Event) => Promise<boolean>; pending: boolean; isVisible: () => boolean }) => ReactNode)` | 弹层内容或渲染函数；`pending` 涵盖 `loading` 与等待 `beforeClose` 守卫两种状态，事件处理函数中可调用 `isVisible()` 确认弹层此刻仍处于打开状态。 |

### Popup Events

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

### Popup Methods

通过 `ref` 获取 `PopupInstance`。除以下方法外，保存的实例还暴露只读布尔属性 `pending`，用于查询当前是否处于 `loading` 或等待关闭守卫状态（组件停用或卸载后返回 `false`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `(event?: Event) => Promise<boolean>` | 以 `'api'` 原因请求关闭弹层；已隐藏、已卸载、忙碌等待中或被守卫拒绝时解析为 `false`。 |
| `requestClose` | `(reason?: PopupCloseReason, event?: Event) => Promise<boolean>` | 按指定 `PopupCloseReason` 原因发起关闭请求并返回是否获准关闭。 |

## Types

```ts
import {
  Popup,
  type PopupBeforeClose,
  type PopupCloseReason,
  type PopupInstance,
  type PopupPlacement,
  type PopupProps,
} from '@maple-design/ui-react'
```

```ts
export type PopupPlacement = "top" | "bottom" | "right" | "left" | "center"
export type PopupCloseReason = "overlay" | "escape" | "route" | "swipe" | "close" | "api" | "model"
```

## 关闭守卫

仅做日志记录或校验副作用的同步 `beforeClose` 钩子应显式 `return true`；同步返回 `undefined` 表示仍在等待 `done` 回调。返回 `Promise<void>` 且未调用 `done` 的异步钩子会在 Promise 正常解析后放行。

`Popup` 关闭原因包括 `'overlay'`、`'escape'`、`'route'`、`'swipe'`、`'close'`、`'api'` 和 `'model'`。受控模式下拒绝外部传入的 `open={false}` 时，会触发 `onOpenChange(true)` 通知父组件恢复打开状态。直接卸载组件无法等待内部守卫钩子，程序化销毁前应先 `await popupRef.current?.requestClose()`（或 `close()`）。

可取消守卫钩子统一采用 `(payload, done, context)` 签名：对话框关闭类 payload 为 `{ action }`，字段变更与提交类为 `{ value, previousValue }`，`Popup` 为 `{ reason }`。`context` 提供取消信号 `signal` 与可选原始触发 `event`。钩子可返回 `boolean` 或 `Promise`，也可调用 `done()` / `done(false)`；同步 `void` 等待 `done`，解析完成的 `Promise<void>` 放行，最先完成的结果生效。等待期间组件自动管理加载与禁用态（通过 `children` 渲染函数和实例 `pending` 暴露），取消或卸载后旧结果自动失效，不向外暴露内部按钮引用。

### 异步操作反馈

`beforeClose` 等待期间（或 `loading` 为 `true` 时）弹层展示加载反馈并标记 `aria-busy="true"`；守卫拒绝或抛出异常后恢复交互（异常通过 `onCloseError` 回调传递），且等待期间的重复关闭触发不会再次启动同一操作。普通事件回调（如 `onClickOverlay`、`onKeyEscape`、`onOpenChange`）返回的 Promise 不参与加载态控制。

## CSS Variables

遮罩变量只压暗背景层；内容背景／文字组成 raised 表面的配色对，暗色主题继承同一语义。`unstyled` 同时关闭默认背景和文字颜色。可通过 `style` 在内容节点设置内容变量，通过 `overlayStyle` 设置遮罩变量；或在实际共同祖先设置 system 变量。Portal 不会从原调用位置继承普通 CSS 变量。Dialog 使用独立的遮罩变量，不受 Popup 组件变量影响。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-popup-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-popup-border-color` | `transparent` | `border` |
| `--mp-popup-border-radius` | `0px` | `border-radius` |
| `--mp-popup-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-popup-box-shadow` | `none` | `box-shadow` |
| `--mp-popup-content-background-color` | `var(--mp-sys-color-surface-raised)` | `background-color` |
| `--mp-popup-content-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-popup-overlay-background-color` | `var(--mp-sys-color-scrim)` | `background-color` |
| `--mp-popup-transition-duration` | `250ms` | `transition` |
| `--mp-popup-transition-timing-function` | `ease` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-popup-border-color: transparent;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
