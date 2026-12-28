## API

从 `@maple-design/ui-react/dialog` 导入 `Dialog`、`DialogProps` 和 `DialogInstance`。样式入口为 `@maple-design/ui-react/dialog/style`。

焦点从弹层边缘循环绕回原生同名 `radio` 单选组时，优先落在当前已选中项；若无选中项，`Tab` 落在第一个可用选项，`Shift+Tab` 落在最后一个可用选项。非受控对话框接受关闭后，退出过渡动画期间后续事件可继续交由底层页面处理；受控对话框在 `open` 仍为 `true` 时继续拦截并处理事件。在可见标题无法提供可访问名称时，请通过根元素原生 `aria-label` 或 `aria-labelledby` 为对话框命名。

### Dialog Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控控制对话框显隐状态（在 `onOpenChange` 中更新）。 | `boolean` | - |
| `defaultOpen` | 非受控初始显隐状态。 | `boolean` | `false` |
| `popupContainer` | 挂载目标容器，支持选择器、DOM 元素或 `false`（原地渲染）。 | `HTMLElement \| string \| false` | `"body"` |
| `zIndex` | 弹层堆叠层级。 | `number` | - |
| `lockScroll` | 打开期间是否锁定背景滚动。 | `boolean` | `true` |
| `unmountOnClose` | 关闭过渡结束后是否卸载对话框内容。 | `boolean` | `false` |
| `overlay` | 是否显示背景遮罩。 | `boolean` | `true` |
| `overlayClass` | 背景遮罩自定义类名。 | `string` | - |
| `overlayStyle` | 背景遮罩自定义行内样式。 | `CSSProperties` | - |
| `overlayClosable` | 点击遮罩是否请求关闭；关闭后再重新打开时，仅当次打开后在遮罩上按下的指针事件才会触发点击关闭。 | `boolean` | `true` |
| `escToClose` | 按下 `Escape` 键是否请求关闭。 | `boolean` | `true` |
| `closeOnRouteChange` | 路由变化时是否自动请求关闭。 | `boolean` | `false` |
| `overlayAnimationName` | 遮罩层过渡动画类名前缀。 | `string` | `"mp-fade"` |
| `dialogAnimationName` | 对话框面板过渡动画类名前缀（`onOpened` 与 `onClosed` 均等待面板最长的生效过渡结束）。 | `string` | `"mp-pop-center"` |
| `beforeClose` | 拦截 `confirm`、`cancel` 或 `close` 动作的关闭守卫，支持返回布尔值、Promise 或调用 `done`，可通过 `context.signal` 处理取消。 | `DialogBeforeClose` | - |

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 标题语义状态与状态图标。 | `"info" \| "success" \| "warning" \| "danger"` | - |
| `simple` | 是否启用简洁紧凑布局呈现。 | `boolean` | `false` |
| `width` | 对话框宽度。 | `number \| string` | - |
| `top` | 非居中模式下距离视口顶部的偏移距离。 | `number \| string` | - |
| `alignCenter` | 是否在视口内垂直水平居中展示。 | `boolean` | `true` |
| `fullscreen` | 是否全屏铺满展示。 | `boolean` | `false` |
| `draggable` | 是否允许拖拽标题栏移动面板。 | `boolean` | `false` |
| `hideTitle` | 是否隐藏头部标题区域。 | `boolean` | `false` |
| `titleAlign` | 标题文本对齐方式。 | `"start" \| "center"` | `"center"` |
| `messageAlign` | 提示消息文本对齐方式。 | `"left" \| "center" \| "right"` | `"left"` |
| `closable` | 是否显示右上角关闭图标按钮。 | `boolean` | `true` |
| `closeButtonAriaLabel` | 右上角纯图标关闭按钮的无障碍可访问名称。 | `string` | `"Close dialog"` |
| `topDivider` | 是否在标题与正文之间显示分隔线。 | `boolean` | `false` |
| `bottomDivider` | 是否在正文与底栏之间显示分隔线。 | `boolean` | `false` |
| `flush` | 常规模式下取消正文区域内边距（保留标题与底栏内边距）。 | `boolean` | `false` |
| `confirmButton` | 默认底栏是否显示确认按钮。 | `boolean` | `true` |
| `cancelButton` | 默认底栏是否显示取消按钮。 | `boolean` | `true` |
| `confirmButtonText` | 确认按钮文本。 | `string` | - |
| `cancelButtonText` | 取消按钮文本。 | `string` | - |
| `confirmButtonProps` | 透传给确认按钮的 `Button` 属性。 | `ButtonProps` | - |
| `cancelButtonProps` | 透传给取消按钮的 `Button` 属性。 | `ButtonProps` | - |
| `confirmButtonDisabled` | 是否禁用确认按钮。 | `boolean` | `false` |
| `cancelButtonDisabled` | 是否禁用取消按钮。 | `boolean` | `false` |
| `confirmButtonLoading` | 确认按钮是否显示加载状态。 | `boolean` | `false` |
| `cancelButtonLoading` | 取消按钮是否显示加载状态。 | `boolean` | `false` |
| `dialogClass` | 对话框面板容器自定义类名。 | `string` | - |
| `dialogStyle` | 对话框面板容器自定义行内样式。 | `CSSProperties` | - |
| `bodyClass` | 对话框正文区域自定义类名。 | `string` | - |
| `bodyStyle` | 对话框正文区域自定义行内样式。 | `CSSProperties` | - |

### Dialog Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 对话框头部标题内容。 |
| `message` | `ReactNode` | 提示消息内容。 |
| `children` | `ReactNode` | 对话框主体自定义子节点。 |
| `footer` | `boolean \| ((actions: DialogInstance) => ReactNode)` | 控制默认底栏显隐（默认 `true`），或传入渲染函数自定义底栏；回调接收的 `{ confirm, cancel, close }` 动作均会经过 `beforeClose` 守卫。 |

### Dialog Events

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

### Dialog Methods

通过 `ref` 获取 `DialogInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | 程序化触发确认流程（经过 `beforeClose` 守卫）。 |
| `cancel` | `(event?: Event) => void` | 程序化触发取消流程（经过 `beforeClose` 守卫）。 |
| `close` | `() => void` | 直接关闭当前对话框（不经过守卫）。 |

### Dialog Service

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

## Types

```ts
import {
  DialogComponent,
  Dialog,
  type DialogAction,
  type DialogBeforeClose,
  type DialogBeforeHookContext,
  type DialogBeforeHookDone,
  type DialogConfig,
  type DialogInstance,
  type DialogMessageAlign,
  type DialogMethod,
  type DialogProps,
  type DialogRenderContent,
  type DialogReturn,
  type DialogService,
  type DialogStatus,
  type DialogTitleAlign,
  type DialogUpdateConfig,
} from '@maple-design/ui-react'
```

## CSS Variables

普通和简洁模式随内容自然撑开，最大高度为 `90dvh`（不支持时回退 `90vh`）。超出时仅正文滚动，标题和操作区保持可见。通过 `--mp-dialog-max-height` 或 `dialogStyle.maxHeight` 覆盖；全屏模式使用完整视口高度。自定义 footer 同样放在不滚动的操作区容器中。

变量均以 `--mp-` 开头，例如 `--mp-dialog-width`、`--mp-dialog-background-color`、`--mp-dialog-border-radius`、`--mp-dialog-simple-width`、`--mp-dialog-fullscreen-width` 和 `--mp-dialog-close-button-color`。

与 Cedar 一致的颜色语义：`--mp-dialog-background-color` 使用浮层背景（`surface-raised`），`--mp-dialog-overlay-background-color` 控制遮罩，标题与正文使用主要内容色，关闭按钮使用次要内容色；`--mp-dialog-status-{info|success|warning|danger}-color` 对应可读状态内容色（content-info/success/warning/danger），不是状态填充色。业务主题优先覆盖组件变量，跨组件主题覆盖对应 system 变量。移动端无边框、尺寸与布局差异保持独立。

遮罩通过 Dialog 组件变量消费 `sys-color-scrim`；Dialog 的遮罩颜色由自身变量控制。实例遮罩变量可放在 `overlayStyle` 上；放在面板 `dialogStyle` 上的变量不会继承给兄弟遮罩节点。显式 `overlayStyle.backgroundColor` 优先。Portal 场景需要在实际 DOM 祖先作用域设置变量。暗色主题继承同一套颜色语义；几何保留平台差异。状态图标使用可读的 content 状态色。

变量按用途分组：background／overlay-background 是面板与遮罩；border-* 是面板或分隔线边框；title-* 是标题排版；content-* 是正文排版；actions-* 是操作区；close-button-* 是关闭按钮；status-* 是语义图标；simple-*／fullscreen-* 是对应模式的尺寸；animation-* 是入退场动效。width／margin-top 控制常规面板布局。内部拖动与定位变量不构成公开定制入口。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-dialog-actions-button-gap` | `var(--mp-sys-space-3)` | `margin-inline-start` |
| `--mp-dialog-actions-padding` | `0 12px 12px` | `padding` |
| `--mp-dialog-animation-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |
| `--mp-dialog-animation-easing` | `var(--mp-sys-motion-easing-standard)` | `transition` |
| `--mp-dialog-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-dialog-background-color` | `var(--mp-sys-color-surface-raised)` | `background` |
| `--mp-dialog-border-color` | `var(--mp-sys-popup-border-color)` | `border` |
| `--mp-dialog-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-dialog-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-dialog-box-shadow` | `var(--mp-sys-shadow-lg)` | `box-shadow` |
| `--mp-dialog-close-button-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-dialog-close-button-font-size` | `20px` | `font-size` |
| `--mp-dialog-close-button-inset-inline-end` | `0` | `margin-inline-end` |
| `--mp-dialog-close-button-size` | `40px` | `height`, `width` |
| `--mp-dialog-content-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-dialog-content-line-height` | `24px` | `line-height` |
| `--mp-dialog-content-padding` | `12px 20px` | `padding` |
| `--mp-dialog-content-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-dialog-divider-color` | `var(--mp-sys-color-border-default)` | `border-bottom` |
| `--mp-dialog-divider-width` | `1px` | `border-bottom` |
| `--mp-dialog-fullscreen-height` | `100vh`<br>`100dvh` | `height` |
| `--mp-dialog-fullscreen-width` | `100vw` | `width` |
| `--mp-dialog-margin-top` | `0` | `margin-top` |
| `--mp-dialog-max-height` | `90vh`<br>`80dvh` | `max-height` |
| `--mp-dialog-overlay-background-color` | `var(--mp-sys-color-scrim)` | `background-color` |
| `--mp-dialog-simple-actions-gap` | `0` | `margin-top` |
| `--mp-dialog-simple-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-dialog-simple-content-gap` | `0` | `margin-top` |
| `--mp-dialog-simple-padding` | `20px` | `padding` |
| `--mp-dialog-simple-width` | `280px` | `width` |
| `--mp-dialog-status-danger-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-dialog-status-icon-gap` | `var(--mp-sys-space-3)` | `margin-inline-end` |
| `--mp-dialog-status-icon-size` | `18px` | `font-size` |
| `--mp-dialog-status-info-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-dialog-status-success-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-dialog-status-warning-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-dialog-title-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-dialog-title-font-weight` | `var(--mp-sys-font-weight-regular)` | `font-weight` |
| `--mp-dialog-title-justify` | `space-between` | `justify-content` |
| `--mp-dialog-title-min-height` | `0` | `min-height` |
| `--mp-dialog-title-padding` | `20px 20px 0` | `padding` |
| `--mp-dialog-title-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-dialog-width` | `280px` | `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-dialog-actions-button-gap: var(--mp-sys-space-3);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
