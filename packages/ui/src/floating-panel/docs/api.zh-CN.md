## API

通过 `@maple-design/ui-react/floating-panel` 导入 `FloatingPanel`、`FloatingPanelProps` 和 `FloatingPanelInstance`。加载 `@maple-design/ui-react/floating-panel/style` 使用组件样式。

### 属性

非受控模式下，下一次拖拽手势会从上一次手势松手停靠后的高度继续开始。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number` | - | 受控控制浮动面板当前高度（单位 px）。 |
| `defaultValue` | `number` | `100` | 非受控模式下的初始面板高度（单位 px）。 |
| `anchors` | `readonly number[]` | - | 可吸附停靠的高度锚点数组（单位 px）。 |
| `duration` | `number \| string` | `300` | 松手吸附回弹动画时长（单位 ms）。 |
| `contentDraggable` | `boolean` | `true` | 是否允许从面板正文内容区发起拖拽（关闭后仅能拖动头部拖拽条）。 |
| `elevation` | `boolean \| number` | `true` | 面板阴影层级。 |
| `safeArea` | `boolean` | `false` | 是否适配底部安全区内边距。 |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | Portal 挂载目标容器，传 `false` 在原位挂载。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `header` | `ReactNode` | 自定义面板顶部拖拽栏区域内容。 |
| `children` | `ReactNode` | 面板可滚动主体内容。 |

### 事件回调

停靠高度发生变化时，依次按 `onValueChange`、`onChange`、`onHeightChange` 的顺序触发通知。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(height: number) => void` | 停靠高度变化时触发。 |
| `onChange` | `(height: number) => void` | 停靠高度变化时触发。 |
| `onHeightChange` | `(height: number) => void` | 停靠高度变化时触发。 |

### 实例引用

`ref`（类型 `FloatingPanelInstance`）指向浮动面板根部原生 `HTMLDivElement`。
