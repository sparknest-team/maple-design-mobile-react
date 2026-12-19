## NoticeBar API

从 `@maple-design/ui-react/notice-bar` 导入 `NoticeBar` 及公开类型 `NoticeBarProps`、`NoticeBarStatus`、`NoticeBarVariant`、`NoticeBarInstance`。按需加载样式时导入 `@maple-design/ui-react/notice-bar/style`。

### 属性

系统启用“减少动态效果”（`prefers-reduced-motion`）时会自动禁用跑马灯滚动动画。通知关闭后若需再次展示，可重新挂载组件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | - | 通知纯文本内容；同时传入 `children` 时以 `children` 优先。 |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'warning'` | 语义状态色。 |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` | 表面视觉外观变体。 |
| `color` | `string` | - | 覆盖通知栏文字与图标颜色。 |
| `background` | `string` | - | 覆盖通知栏背景颜色。 |
| `closable` | `boolean` | `false` | 是否显示尾部内置关闭按钮；传入自定义 `action` 时以 `action` 优先。 |
| `scrollable` | `boolean` | `false` | 是否开启横向跑马灯滚动。 |
| `paused` | `boolean` | `false` | 是否在当前位置暂停滚动动画。 |
| `speed` | `number \| string` | `50` | 跑马灯滚动速度，单位为像素每秒（px/s）。 |
| `delay` | `number \| string` | `1` | 跑马灯启动延迟时间，单位为秒（s）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义通知正文内容，优先级高于 `text`。 |
| `icon` | `ReactNode` | 已注册的图标名称或自定义 React 节点；默认 `'info-circle'`，传空字符串 `''` 隐藏前置图标。 |
| `action` | `ReactNode` | 自定义尾部操作区内容，优先级高于 `mode="closeable"` 的内置关闭按钮。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击内置关闭按钮关闭通知时触发。 |
| `onReplay` | `() => void` | 每轮跑马灯滚动动画周期结束并重播时触发。 |

### 实例引用

通过 `ref`（类型 `NoticeBarInstance`）获取通知栏根节点 `HTMLDivElement`。

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-notice-bar-height` | 通知栏整体高度。 |
| `--mp-notice-bar-padding` | 通知栏内边距。 |
| `--mp-notice-bar-font-size` | 通知文本字号。 |
| `--mp-notice-bar-icon-size` | 前置与关闭图标尺寸。 |
| `--mp-notice-bar-icon-margin` | LTR 阅读方向下前置图标间距。 |
| `--mp-notice-bar-icon-margin-rtl` | RTL 阅读方向下前置图标间距。 |
| `--mp-notice-bar-close-margin` | LTR 阅读方向下关闭按钮或操作区间距。 |
| `--mp-notice-bar-close-margin-rtl` | RTL 阅读方向下关闭按钮或操作区间距。 |
| `--mp-notice-bar-info-color` | `info` 状态的文字颜色。 |
| `--mp-notice-bar-info-background-color` | `info` 状态的背景颜色。 |
| `--mp-notice-bar-success-color` | `success` 状态的文字颜色。 |
| `--mp-notice-bar-success-background-color` | `success` 状态的背景颜色。 |
| `--mp-notice-bar-warning-color` | `warning` 状态的文字颜色。 |
| `--mp-notice-bar-warning-background-color` | `warning` 状态的背景颜色。 |
| `--mp-notice-bar-danger-color` | `danger` 状态的文字颜色。 |
| `--mp-notice-bar-danger-background-color` | `danger` 状态的背景颜色。 |
