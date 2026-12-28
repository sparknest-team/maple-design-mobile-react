## API

从 `@maple-design/ui-react/message` 导入 `Message`，从 `@maple-design/ui-react/message/style` 导入样式。

### Message Service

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

### MessageHandle Methods

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `() => void` | 手动关闭当前这条服务提示。 |

### MessageComponent Props

通过 `open` 控制声明式组件显示。`open` 变为 `false` 后，退场过渡期间不会重复请求关闭；退场中的消息会从辅助技术中隐藏，内部操作在重新打开前不可触发。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 控制提示是否显示。 | `boolean` | `false` |
| `id` | 服务模式下用于定位和原地更新同一位置与容器内提示的标识。 | `string \| number` | - |
| `status` | 提示语义状态。 | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `variant` | 提示表面视觉变体。 | `MessageVariant` | `'default'` |
| `position` | 提示展示位置。 | `'top' \| 'center' \| 'bottom'` | `'top'` |
| `duration` | 自动关闭毫秒数，须为有限非负数；设为 `0` 时常驻。非法值会保持提示打开并在开发环境发出警告。 | `number` | `3000` |
| `pauseOnHover` | 指针悬停时暂停倒计时并保留剩余时间；切换挂载容器后若未悬停则继续计时。 | `boolean` | `false` |
| `resetOnUpdate` | 更新提示或调用 `restartTimer()` 时是否允许按完整时长重置倒计时。 | `boolean` | `false` |
| `loading` | 是否显示加载指示器。 | `boolean` | `false` |
| `showIcon` | 是否显示状态图标。 | `boolean` | `true` |
| `closable` | 是否显示关闭按钮。 | `boolean` | `false` |
| `closeButtonAriaLabel` | 关闭按钮的无障碍名称。 | `string` | `'Close message'` |
| `popupContainer` | 挂载容器，支持选择器或元素；声明式组件传 `false` 时就地渲染。 | `string \| HTMLElement \| false` | - |
| `overlay` | 是否显示背景遮罩。 | `boolean` | `false` |
| `overlayClass` | 背景遮罩自定义类名。 | `string` | - |
| `overlayStyle` | 背景遮罩自定义内联样式。 | `CSSProperties` | - |

### MessageComponent Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式组件的提示正文内容，优先级高于 `content`。 |
| `content` | `ReactNode \| (() => ReactNode)` | 提示正文内容或渲染函数。 |
| `icon` | `ReactNode \| (() => ReactNode)` | 自定义前置图标节点或渲染函数。 |
| `action` | `ReactNode \| (() => ReactNode)` | 提示右侧自定义操作区节点或渲染函数。 |

### MessageComponent Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 打开期间由关闭按钮或定时器请求关闭（传入 `false`）时触发。 |
| `onOpen` | `() => void` | 提示开始入场过渡时触发。 |
| `onOpened` | `() => void` | 提示入场过渡完成时触发。 |
| `onClose` | `() => void` | 声明式组件开始关闭过渡时触发；服务调用的 `MessageOptions.onClose` 接收 `(id: string \| number)`。 |
| `onClosed` | `() => void` | 声明式组件关闭过渡完成时触发；服务调用的 `MessageOptions.onClosed` 接收 `(id: string \| number)`。 |

### MessageComponent Methods

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `restartTimer` | `() => void` | 在提示处于打开状态且启用 `resetOnUpdate` 时，重新启动自动关闭倒计时。 |

## Types

```ts
import {
  MessageComponent,
  Message,
  type MessageConfig,
  type MessageContent,
  type MessageInstance,
  type MessageItem,
  type MessageMethod,
  type MessageOptions,
  type MessagePosition,
  type MessageProps,
  type MessageReturn,
  type MessageStatus,
  type MessageVariant,
} from '@maple-design/ui-react'
```

## CSS Variables

颜色命名为 `--mp-message-{variant}-{status}-{bg|content-color|icon-color|border-color|close-color}`。bg 控制面板底，content-color 控制正文与未单独设色的 action，icon-color 控制状态图标，border-color 控制边线，close-color 控制关闭按钮。自定义背景时需要同时验证三个前景。几何变量保留端侧密度，不要求两端强行同值。变量必须作用于实际 Portal 容器祖先。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-message-action-margin` | `0 8px` | `margin` |
| `--mp-message-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-message-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-message-border-width` | `var(--mp-sys-popup-border-width)` | 组件样式 |
| `--mp-message-box-shadow` | `var(--mp-sys-popup-shadow)` | `box-shadow` |
| `--mp-message-close-border-radius` | `50%` | `border-radius` |
| `--mp-message-close-margin-right` | `4px` | `margin-inline-end` |
| `--mp-message-close-size` | `32px` | `height`, `width` |
| `--mp-message-content-padding` | `14px 16px` | `padding` |
| `--mp-message-default-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-message-default-danger-border-color` | `transparent` | `border-color` |
| `--mp-message-default-danger-close-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-message-default-danger-content-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-message-default-danger-icon-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-message-default-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-message-default-default-border-color` | `transparent` | `border-color` |
| `--mp-message-default-default-close-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-message-default-default-content-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-message-default-default-icon-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-message-default-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-message-default-info-border-color` | `transparent` | `border-color` |
| `--mp-message-default-info-close-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-message-default-info-content-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-message-default-info-icon-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-message-default-primary-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-message-default-primary-border-color` | `transparent` | `border-color` |
| `--mp-message-default-primary-close-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-message-default-primary-content-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-message-default-primary-icon-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-message-default-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-message-default-success-border-color` | `transparent` | `border-color` |
| `--mp-message-default-success-close-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-message-default-success-content-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-message-default-success-icon-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-message-default-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-message-default-warning-border-color` | `transparent` | `border-color` |
| `--mp-message-default-warning-close-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-message-default-warning-content-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-message-default-warning-icon-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-message-focus-outline-offset` | `-4px` | 组件样式 |
| `--mp-message-focus-outline-width` | `2px` | 组件样式 |
| `--mp-message-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-message-icon-font-size` | `20px` | `font-size` |
| `--mp-message-icon-margin` | `0 8px` | `margin` |
| `--mp-message-margin` | `6px 24px` | `margin` |
| `--mp-message-text-danger-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-danger-border-color` | `transparent` | `border-color` |
| `--mp-message-text-danger-close-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-text-danger-content-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-text-danger-icon-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-text-default-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-default-border-color` | `transparent` | `border-color` |
| `--mp-message-text-default-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-text-default-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-text-default-icon-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-text-info-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-info-border-color` | `transparent` | `border-color` |
| `--mp-message-text-info-close-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-text-info-content-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-text-info-icon-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-text-primary-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-primary-border-color` | `transparent` | `border-color` |
| `--mp-message-text-primary-close-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-text-primary-content-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-text-primary-icon-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-text-success-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-success-border-color` | `transparent` | `border-color` |
| `--mp-message-text-success-close-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-text-success-content-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-text-success-icon-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-text-warning-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-warning-border-color` | `transparent` | `border-color` |
| `--mp-message-text-warning-close-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-text-warning-content-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-text-warning-icon-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-tonal-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-danger-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-danger-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-danger-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-danger-icon-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-tonal-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-message-tonal-default-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-default-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-default-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-default-icon-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-info-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-info-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-info-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-info-icon-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-tonal-primary-background-color` | `color-mix(in srgb, var(--mp-sys-color-action-primary) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-primary-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-primary-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-primary-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-primary-icon-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-tonal-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-success-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-success-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-success-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-success-icon-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-tonal-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-message-tonal-warning-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-warning-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-warning-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-warning-icon-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-transition-distance` | `-12px` | `transform` |
| `--mp-message-transition-duration` | `150ms` | `transition` |
| `--mp-message-transition-timing-function` | `var(--mp-cubic-bezier)` | `transition` |
| `--mp-message-viewport-padding` | `24px` | `max-width` |
| `--mp-message-width` | `256px` | `width` |
| `--mp-message-wrapper-margin-bottom` | `5%` | `bottom` |
| `--mp-message-wrapper-margin-top` | `5%` | `top` |
| `--mp-message-z-index` | `2000` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-message-border-radius: var(--mp-sys-popup-border-radius);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
