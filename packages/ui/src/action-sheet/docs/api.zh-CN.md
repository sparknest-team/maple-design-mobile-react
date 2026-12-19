## API

从 `@maple-design/ui-react/action-sheet` 导入命名组件 `ActionSheet` 及调用式服务 `showActionSheet`。按需加载样式时导入 `@maple-design/ui-react/action-sheet/style`。

### ActionSheet 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | - | 受控控制操作面板是否打开。 |
| `defaultOpen` | `boolean` | `false` | 非受控模式下的初始打开状态。 |
| `actions` | `readonly ActionSheetItem[]` | `[]` | 操作项列表。退出动画期间忽略选项点击。 |
| `closeOnClickAction` | `boolean` | `true` | 点击可用操作项并在 `onSelect` 回调执行后，若当前这次打开仍处于激活状态则请求关闭面板；若回调内主动关闭并重新打开面板，新的打开状态保持激活。 |
| `beforeClose` | `PopupBeforeClose` | - | 关闭前守卫，支持返回布尔值或 Promise，也可调用 `done` 回调同步或异步决定是否允许关闭。 |
| `swipeToClose` | `boolean` | `false` | 是否允许从标题区域向下滑动关闭面板。 |
| `swipeThreshold` | `number` | `40` | 下滑触发关闭的位移阈值（单位 px）。 |
| `overlay` | `boolean` | `true` | 是否显示背景遮罩。 |
| `overlayClass` | `string` | - | 背景遮罩的自定义类名。 |
| `overlayStyle` | `CSSProperties` | - | 背景遮罩的自定义行内样式。 |
| `overlayClosable` | `boolean` | `true` | 点击背景遮罩时是否请求关闭。 |
| `escToClose` | `boolean` | `true` | 按下 `Escape` 键时是否请求关闭。 |
| `lockScroll` | `boolean` | `true` | 打开期间是否锁定背景滚动。 |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | 弹层挂载容器，传入选择器、DOM 元素或 `false`（原地渲染）。 |
| `safeArea` | `boolean` | `false` | 是否应用底部及左右安全区内边距。 |

### ActionSheet 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 面板顶部标题内容。 |
| `children` | `ReactNode` | 自定义面板主体内容，传入时替换根据 `actions` 默认生成的操作列表。 |

### ActionSheet 事件回调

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

### ActionSheet 实例引用

`ref`（类型 `ActionSheetInstance`）转发至面板根部原生 `HTMLDivElement`。

### 命令式调用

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

### ActionSheetItem 数据结构

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string` | - | 操作项显示名称（必填）。 |
| `color` | `string` | - | 操作项文字颜色。 |
| `icon` | `string` | - | 操作项图标名称。 |
| `iconSize` | `string \| number` | - | 操作项图标尺寸。 |
| `namespace` | `string` | - | 图标命名空间。 |
| `className` | `string` | - | 操作项自定义类名。 |
| `disabled` | `boolean` | `false` | 是否禁用该操作项。 |

### 类型定义

| 类型 | 说明 |
| --- | --- |
| `ActionSheetProps` | `ActionSheet` 组件属性类型。 |
| `ActionSheetOptions` | 命令式调用选项类型。 |
| `ActionSheetActions` | 命令式调用返回结果类型（`ActionSheetItem \| "close"`）。 |
| `ActionSheetInstance` | 组件根元素引用类型（`HTMLDivElement`）。 |

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-action-sheet-background-color` | 面板背景色。 |
| `--mp-action-sheet-border-radius` | 面板圆角。 |
| `--mp-action-sheet-border-top` | 面板顶部边框。 |
| `--mp-action-sheet-title-color` | 标题文字颜色。 |
| `--mp-action-sheet-title-padding` | 标题内边距。 |
| `--mp-action-sheet-title-font-size` | 标题字号。 |
| `--mp-action-sheet-action-item-height` | 操作项高度。 |
| `--mp-action-sheet-action-item-padding` | 操作项内边距。 |
| `--mp-action-sheet-action-item-color` | 可用操作项文字颜色。 |
| `--mp-action-sheet-action-item-disabled-color` | 禁用操作项文字颜色。 |
| `--mp-action-sheet-icon-margin` | 操作项图标外边距。 |
| `--mp-action-sheet-icon-size` | 操作项图标尺寸。 |
