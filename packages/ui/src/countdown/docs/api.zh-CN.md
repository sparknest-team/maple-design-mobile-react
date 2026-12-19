## Countdown API

从 `@maple-design/ui-react/countdown` 导入 `Countdown`、`CountdownProps`、`CountdownInstance` 和 `CountdownTimeData`。样式入口为 `@maple-design/ui-react/countdown/style`。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `time` | `number \| string` | `0` | 倒计时总剩余时长（单位毫秒，支持数字或数值字符串）。 |
| `format` | `string` | `"HH:mm:ss"` | 显示格式模板，支持 `DD`、`HH`、`mm`、`ss` 以及毫秒 `S`、`SS`、`SSS`；省略较大单位时，其数值自动折算并累加到下一个更小单位。 |
| `autoStart` | `boolean` | `true` | 初始化及调用 `reset()` 后是否自动启动倒计时。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(time: CountdownTimeData) => ReactNode` | 自定义倒计时渲染函数，`time` 包含 `{ days, hours, minutes, seconds, milliseconds }`。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(time: CountdownTimeData) => void` | 剩余时间刷新变化时触发，接收拆分后的 `CountdownTimeData`。 |
| `onEnd` | `() => void` | 倒计时归零结束时触发。 |

### 实例方法

通过 `ref` 获取 `CountdownInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `start` | `() => void` | 启动或恢复倒计时。 |
| `pause` | `() => void` | 暂停倒计时。 |
| `reset` | `() => void` | 重置为当前 `time` 值，并根据 `autoStart` 决定是否立即启动。 |
