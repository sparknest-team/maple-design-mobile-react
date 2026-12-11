## 无限滚动 API

从 `@maple-design/ui-react/infinite-scroll` 导入 `InfiniteScroll`、`InfiniteScrollProps` 和 `InfiniteScrollInstance`，从 `@maple-design/ui-react/infinite-scroll/style` 导入样式。

### 属性

每次触发加载或重试时，组件先通过 `onStatusChange` 报告 `"loading"`；若在该回调内同步将组件设为 `disabled` 或卸载组件，当次加载会自动取消。异步请求结束后由调用方根据结果更新下一阶段 `status`（如 `"idle"`、`"error"` 或 `"finished"`）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `"idle" \| "loading" \| "error" \| "finished"` | `"idle"` | 当前加载状态。 |
| `target` | `string \| HTMLElement` | - | 指定监听的滚动容器元素或 CSS 选择器；组件重渲染时滚动监听器会自动跟随选择器最新匹配到的元素。 |
| `bottomOffset` | `number \| string` | `0` | 距离滚动容器底部触发加载的阈值距离（单位 px）。 |
| `immediate` | `boolean` | `true` | 挂载后是否立即检查一次初始滚动位置并在未满屏时触发加载。 |
| `disabled` | `boolean` | `false` | 是否暂停触底加载与失败重试。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 列表主体内容。 |
| `loading` | `ReactNode` | `status="loading"` 时的自定义底部加载指示内容。 |
| `finished` | `ReactNode` | `status="finished"` 时的自定义底部已加载完毕提示内容。 |
| `error` | `ReactNode \| ((retry: () => void) => ReactNode)` | `status="error"` 时的自定义底部失败提示；传入渲染函数时接收 `retry` 重试方法。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onStatusChange` | `(value: "idle" \| "loading" \| "error" \| "finished") => void` | 组件发起加载或重试切换至 `"loading"` 时触发。 |
| `onLoad` | `() => void` | 滚动触底（或初始未满屏）且处于 `"idle"` 状态时触发，用于请求下一页数据。 |
| `onRetry` | `() => void` | 在 `"error"` 状态下点击错误提示或调用实例 `retry()` 时触发，用于重试失败请求。 |

### 实例方法

通过 `ref` 获取 `InfiniteScrollInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `check` | `() => void` | 手动立即检查当前滚动位置是否满足触底加载条件。 |
| `retry` | `() => void` | 在 `"error"` 状态下程序化发起一次重试请求。 |
