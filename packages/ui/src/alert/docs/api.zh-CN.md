## 警告提示 API

从 `@maple-design/ui-react/alert` 导入 `Alert`，从 `@maple-design/ui-react/alert/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `"info" \| "success" \| "warning" \| "danger" \| "default"` | `"info"` | 语义状态类型。 |
| `variant` | `"standard" \| "default" \| "text" \| "outline" \| "tonal"` | `"standard"` | 表面视觉变体。 |
| `message` | `string` | - | 提示正文文本；传入 `children` 时以 `children` 为准。 |
| `showIcon` | `boolean` | `true` | 是否显示状态图标。 |
| `closable` | `boolean` | `false` | 是否显示关闭控件；关闭控件支持键盘 `Enter` 和空格键激活。 |
| `banner` | `boolean` | `false` | 是否启用顶部通栏公告布局。 |
| `center` | `boolean` | `false` | 是否将内容居中对齐。 |
| `color` | `string` | - | 自定义背景色。 |
| `elevation` | `boolean \| number` | `false` | 投影层级，传入 `true` 时使用默认投影等级，数字指定具体等级。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 警告提示标题内容。 |
| `children` | `ReactNode` | 自定义提示主体内容，优先级高于 `message`。 |
| `icon` | `ReactNode` | 自定义状态图标，覆盖默认状态图标。 |
| `action` | `ReactNode` | 右侧自定义操作区内容。 |
| `closeIcon` | `ReactNode` | 自定义关闭按钮图标内容。 |

### 事件回调

关闭后组件卸载自身；如需再次展示，请重新挂载新的 `Alert`。无过渡动画时离场立即完成。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击或键盘激活关闭按钮开始离场时调用一次。 |
| `onClosed` | `() => void` | 离场动画结束且组件移除后调用。 |

### 实例引用

`ref`（类型 `AlertInstance`）在 `Alert` 挂载期间指向其根部原生 `HTMLDivElement`；关闭卸载后变为 `null`。
