## Overlay API

从 `@maple-design/ui-react/overlay` 导入 `Overlay`、`OverlayProps`、`OverlayInstance`。按需加载样式时导入 `@maple-design/ui-react/overlay/style`。`Overlay` 渲染遮罩和上方的内容；需要初始焦点、焦点限制或对话框无障碍名称时，请使用 `Dialog` 或由内容自行提供这些行为。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | `undefined` | 受控控制遮罩层是否显示。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始显示状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 挂载容器，支持选择器或元素，默认挂载到所属文档的 `body`；传 `false` 时原地渲染，初始打开的浮层会出现在服务端渲染 HTML 中。 |
| `lockScroll` | `boolean` | `true` | 挂载容器（原地渲染时为所属文档的 `body`）在离场过渡结束前保持滚动锁定。 |
| `unmountOnClose` | `boolean` | `true` | 关闭过渡结束后是否卸载内容；设为 `false` 可在关闭后保留内容 DOM。 |
| `overlayClosable` | `boolean` | `true` | 指针从当前遮罩按下并在遮罩上完成点击时，是否同时通过 `onOpenChange(false)` 请求关闭。 |
| `escToClose` | `boolean` | `true` | 顶层浮层收到尚未处理的 Escape 按键时，是否同时请求关闭。 |
| `zIndex` | `number` | - | 覆盖自动计算的遮罩叠放层级。 |
| `dir` | `'ltr' \| 'rtl'` | - | 覆盖继承的阅读方向。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 放置在遮罩层上方的自定义内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 点击遮罩或按 Escape 请求关闭时收到 `false`。 |
| `onClick` | `(event: MouseEvent) => void` | 指针从活动遮罩按下并在遮罩上点击时触发，接收原生 `MouseEvent`。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 顶层浮层收到尚未处理的 Escape 按键时触发。 |
| `onOpen` | `() => void` | 入场过渡开始时触发。 |
| `onOpened` | `() => void` | 入场过渡结束时触发。 |
| `onClose` | `() => void` | 离场过渡开始时触发。 |
| `onClosed` | `() => void` | 离场过渡结束时触发。 |

### 实例方法

通过 `ref` 获取 `OverlayInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前浮层是否位于顶层，或校验指定事件是否归属当前浮层。 |
