## API

通过 `@maple-design/ui-react/loading-bar` 导入 `LoadingBar` 及类型，并加载 `@maple-design/ui-react/loading-bar/style` 使用组件样式。

再次调用 `start()` 重新启动时会取消上一轮尚未执行的定时器；在完成等待或淡出阶段重复调用 `finish()` 会保持原定的关闭时间表不变。进度条在从 DOM 移除前会完整等待宽度与透明度的实际计算过渡时长及过渡延迟结束。

### 命令式方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `LoadingBar.start` | `() => void` | 在应用视口顶部挂载并启动进度条；再次调用会取消旧轮次并开启新一轮进度。 |
| `LoadingBar.finish` | `() => void` | 将当前进度推进至完成状态并在过渡结束后淡出移除。 |
| `LoadingBar.error` | `() => void` | 以错误状态颜色填满进度条并自动淡出收尾。 |
| `LoadingBar.setDefaultOptions` | `(options: LoadingBarOptions) => void` | 配置服务全局默认选项（见下方 `LoadingBarOptions`）。 |
| `LoadingBar.resetDefaultOptions` | `() => void` | 还原服务的全局默认选项。 |

### LoadingBarOptions 配置项

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `color` | `string` | - | 正常加载状态下的进度条颜色。 |
| `errorColor` | `string` | - | 错误状态下的进度条颜色。 |
| `height` | `number \| string` | - | 进度条高度（数字按像素处理）。 |
| `top` | `number \| string` | - | 进度条距离视口顶部的偏移量（数字按像素处理）。 |
| `finishDelay` | `number` | - | 完成或报错满格后开始淡出前等待的毫秒数。 |

### 类型定义

| 类型 | 说明 |
| --- | --- |
| `LoadingBarOptions` | `LoadingBar.setDefaultOptions` 接收的服务配置类型。 |
| `LoadingBarInstance` | `LoadingBar` 命令式服务方法对象类型。 |
