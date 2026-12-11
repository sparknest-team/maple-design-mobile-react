## CountTo API

从 `@maple-design/ui-react/count-to` 导入 `CountTo`、`CountToProps` 和 `CountToInstance`。样式入口为 `@maple-design/ui-react/count-to/style`。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `from` | `number \| string` | `0` | 计数起始数值（支持数字或数值字符串）。 |
| `to` | `number \| string` | `0` | 计数目标数值（支持数字或数值字符串）。 |
| `duration` | `number \| string` | `2000` | 计数动画持续时长（单位 ms，支持数字或数值字符串）。 |
| `precision` | `number \| string` | `0` | 显示数值保留的小数精度；按向下取整（floor）处理，支持负精度。 |
| `autoStart` | `boolean` | `true` | 初始化及调用 `reset()` 后是否自动开始播放动画。 |
| `timingFunction` | `(progress: number) => number` | - | 自定义动画缓动函数，接收 `[0, 1]` 的播放进度。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(scope: { value: number }) => ReactNode` | 自定义数值渲染函数，接收已按 `precision` 处理精度后的当前 `value`。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onEnd` | `() => void` | 动画滚动到达目标数值后触发。 |

### 实例方法

通过 `ref` 获取 `CountToInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `start` | `() => void` | 开始或继续播放计数动画。 |
| `pause` | `() => void` | 暂停当前计数动画。 |
| `reset` | `() => void` | 将数值重置回 `from`，并根据当前 `autoStart` 配置决定是否立即重新播放。 |
