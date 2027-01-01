## API

从 `@maple-design/ui-react/action-sheet` 导入命名组件 `ActionSheet` 及调用式服务 `showActionSheet`。按需加载样式时导入 `@maple-design/ui-react/action-sheet/style`。

### ActionSheet Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控控制操作面板是否打开。 | `boolean` | - |
| `defaultOpen` | 非受控模式下的初始打开状态。 | `boolean` | `false` |
| `actions` | 操作项列表。退出动画期间忽略选项点击。 | `readonly ActionSheetItem[]` | `[]` |
| `closeOnClickAction` | 点击可用操作项并在 `onSelect` 回调执行后，若当前这次打开仍处于激活状态则请求关闭面板；若回调内主动关闭并重新打开面板，新的打开状态保持激活。 | `boolean` | `true` |
| `beforeClose` | 关闭前守卫，支持返回布尔值或 Promise，也可调用 `done` 回调同步或异步决定是否允许关闭。 | `PopupProps['beforeClose']` | - |
| `swipeToClose` | 是否允许从标题区域向下滑动关闭面板。 | `boolean` | `false` |
| `swipeThreshold` | 下滑触发关闭的位移阈值（单位 px）。 | `number` | `40` |
| `overlay` | 是否显示背景遮罩。 | `boolean` | `true` |
| `overlayClass` | 背景遮罩的自定义类名。 | `string` | - |
| `overlayStyle` | 背景遮罩的自定义行内样式。 | `CSSProperties` | - |
| `overlayClosable` | 点击背景遮罩时是否请求关闭。 | `boolean` | `true` |
| `escToClose` | 按下 `Escape` 键时是否请求关闭。 | `boolean` | `true` |
| `lockScroll` | 打开期间是否锁定背景滚动。 | `boolean` | `true` |
| `popupContainer` | 弹层挂载容器，传入选择器、DOM 元素或 `false`（原地渲染）。 | `string \| HTMLElement \| false` | `"body"` |
| `safeArea` | 是否应用底部及左右安全区内边距。 | `boolean` | `false` |

### ActionSheet Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 面板顶部标题内容。 |
| `children` | `ReactNode` | 自定义面板主体内容，传入时替换根据 `actions` 默认生成的操作列表。 |

### ActionSheet Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 面板开关状态请求变更时触发。 |
| `onSelect` | `(action: ActionSheetItem) => void` | 点击未禁用的操作项时触发，传入原始的 `ActionSheetItem` 对象。 |
| `onCloseError` | `(error: unknown, reason: PopupCloseReason) => void` | `beforeClose` 守卫抛出异常或返回拒绝的 Promise 时触发。 |
| `onOpen` | `() => void` | 打开过渡开始时触发。 |
| `onOpened` | `() => void` | 打开过渡结束时触发。 |
| `onClose` | `() => void` | 关闭过渡开始时触发。 |
| `onClosed` | `() => void` | 关闭过渡结束时触发。 |
| `onClickOverlay` | `(event: MouseEvent) => void` | 点击背景遮罩时触发。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 按下 `Escape` 键时触发。 |

### ActionSheet Methods

`ref`（类型 `ActionSheetInstance`）转发至面板根部原生 `HTMLDivElement`。

### ActionSheet Service

`showActionSheet` 与静态方法 `ActionSheet.*` 指向同一套单例服务入口。打开新面板时会自动清理上一个服务实例。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `showActionSheet` | `(options?: ActionSheetOptions) => Promise<ActionSheetActions \| void>` | 在 `document.body` 中打开由服务管理的操作面板。Promise 解析为所选 `ActionSheetItem` 或字符串 `"close"`；在无 DOM 环境中直接解析为空值。 |
| `ActionSheet.open` | `(options?: ActionSheetOptions) => Promise<ActionSheetActions \| void>` | 同 `showActionSheet(options)`。 |
| `showActionSheet.close` | `() => void` | 请求关闭当前活动的调用式面板。 |
| `ActionSheet.close` | `() => void` | 同 `showActionSheet.close()`。 |
| `showActionSheet.setDefaultOptions` | `(options: ActionSheetOptions) => void` | 设置后续命令式调用使用的默认选项。 |
| `ActionSheet.setDefaultOptions` | `(options: ActionSheetOptions) => void` | 同 `showActionSheet.setDefaultOptions(options)`。 |
| `showActionSheet.resetDefaultOptions` | `() => void` | 清除已设置的命令式默认选项。 |
| `ActionSheet.resetDefaultOptions` | `() => void` | 同 `showActionSheet.resetDefaultOptions()`。 |
| `ActionSheet.Component` | `typeof ActionSheetComponent` | 服务暴露的声明式组件入口（同 `showActionSheet.Component`）。 |

## Types

```ts
import {
  showActionSheet,
  ActionSheet,
  type ActionSheetActions,
  type ActionSheetInstance,
  type ActionSheetItem,
  type ActionSheetOptions,
  type ActionSheetProps,
} from '@maple-design/ui-react'
```

### ActionSheetItem

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 操作项显示名称（必填）。 | `string` | - |
| `color` | 操作项文字颜色。 | `string` | - |
| `icon` | 操作项图标名称。 | `string` | - |
| `iconSize` | 操作项图标尺寸。 | `string \| number` | - |
| `namespace` | 图标命名空间。 | `string` | - |
| `className` | 操作项自定义类名。 | `string` | - |
| `disabled` | 是否禁用该操作项。 | `boolean` | `false` |

| 类型 | 说明 |
| --- | --- |
| `ActionSheetProps` | `ActionSheet` 组件属性类型。 |
| `ActionSheetOptions` | 命令式调用选项类型。 |
| `ActionSheetActions` | 命令式调用返回结果类型（`ActionSheetItem \| "close"`）。 |
| `ActionSheetInstance` | 组件根元素引用类型（`HTMLDivElement`）。 |

## 关闭守卫

守卫签名为 `beforeClose({ reason }, done, { signal, event })`。

可返回 `true` / `false` 或 `Promise<boolean>`；`async` 函数正常完成且返回 `void` 时放行。回调方式使用 `done()` 放行、`done(false)` 拒绝；同步返回 `void` 时等待 `done`，支持异步调用。返回值和 `done` 同时使用时，最先完成的结果生效。等待期间忽略重复关闭请求；抛出异常或拒绝会保留弹层、恢复头部取消按钮的临时禁用态并通过 `onCloseError` 通知。`signal` 和可选原始 `event` 由第三个 `context` 参数提供。关闭完成、组件卸载或替换 `beforeClose` 会使旧守卫结果失效。

仅做记录或校验副作用的同步钩子应显式 `return true`；同步返回 `undefined` 表示仍在等待 `done` 回调。返回 `Promise<void>` 且未调用 `done` 的异步钩子会在 Promise 解析完成后放行。

`Popup` 关闭原因包括 `'overlay'`、`'escape'`、`'route'`、`'swipe'`、`'close'`、`'api'` 和 `'model'`。受控模式下拒绝外部传入的 `open={false}` 时，会触发 `onOpenChange(true)` 请求父组件恢复打开状态。`ActionSheet` 的 `ref` 转发至根部 `HTMLDivElement`，未公开 `requestClose()`；需要受守卫控制的关闭时请通过受控 `open`、头部取消按钮或服务 `close()` 触发，直接卸载组件不会等待内部钩子。

命令式服务（`showActionSheet` / `ActionSheet.open`）中的事件回调仅用于通知，不控制任务完成。服务返回的选择或关闭 Promise 独立于回调异常结算，关闭过渡结束（`onClosed`）时始终卸载并移除所属宿主节点。回调抛出的异常照常向调用栈传播，回调返回的 Promise 不会控制加载状态或阻塞关闭。

`ActionSheet.close()`（及 `showActionSheet.close()`）发起遵循 `beforeClose` 的关闭请求；若被守卫拒绝，当前服务实例保留所有权，后续可再次请求关闭。再次调用 `showActionSheet()` 或 `ActionSheet.open()` 会替换旧单例：直接销毁旧宿主并将旧 Promise 结算为 `'close'`，不等待旧实例的 `beforeClose` 守卫，也不补发生命周期回调。

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-action-sheet-action-item-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-action-sheet-action-item-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-action-sheet-action-item-height` | `48px` | `height`, `max-height` |
| `--mp-action-sheet-action-item-padding` | `0 18px` | `padding` |
| `--mp-action-sheet-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-action-sheet-background-color` | `var(--mp-sys-color-surface-overlay)` | `background` |
| `--mp-action-sheet-border-color` | `var(--mp-sys-popup-border-color)` | `border-top` |
| `--mp-action-sheet-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-action-sheet-border-top` | `none` | 组件样式 |
| `--mp-action-sheet-border-width` | `var(--mp-sys-popup-border-width)` | `border-top` |
| `--mp-action-sheet-box-shadow` | `var(--mp-sys-shadow-lg)` | `box-shadow` |
| `--mp-action-sheet-icon-margin` | `0 20px 0 0` | `margin` |
| `--mp-action-sheet-icon-size` | `24px` | `font-size`, `height`, `width` |
| `--mp-action-sheet-title-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-action-sheet-title-font-size` | `14px` | `font-size` |
| `--mp-action-sheet-title-padding` | `10px 16px` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-action-sheet-action-item-color: var(--mp-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
