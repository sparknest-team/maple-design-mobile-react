## PullRefresh API

从 `@maple-design/ui-react/pull-refresh` 导入 `PullRefresh` 及公开类型 `PullRefreshProps`、`PullRefreshStatus`、`PullRefreshInstance`。按需加载样式时导入 `@maple-design/ui-react/pull-refresh/style`。

### 属性

下拉手势仅跟踪起始触点，其他触点的结束或取消事件不影响当前手势；检测到多指移动时会取消下拉并释放滚动锁。React `Activity` 隐藏会取消尚未发送的刷新通知并释放手势持有的滚动锁，恢复显示后可通过新手势请求刷新；受控应用通过更新 `value` 标记异步刷新完成。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `boolean` | `undefined` | 受控加载刷新状态；设为 `false` 结束刷新。 |
| `defaultValue` | `boolean` | `false` | 非受控初始加载状态。 |
| `disabled` | `boolean` | `false` | 是否禁用下拉刷新手势。 |
| `target` | `string \| HTMLElement` | - | 指定监听滚动位置的容器选择器或元素；省略时查找最近的可滚动祖先，未找到则回退至所属 `Window`。 |
| `animationDuration` | `number \| string` | `300` | 顶部指示器回弹过渡动画时长（毫秒）。 |
| `successDuration` | `number \| string` | `2000` | 刷新完成后成功状态指示器停留时长（毫秒）。 |
| `bgColor` | `string` | - | 普通下拉与加载状态下指示器的背景颜色。 |
| `color` | `string` | - | 普通下拉与加载状态下指示器的前景图标颜色。 |
| `successBgColor` | `string` | - | 刷新成功状态下指示器的背景颜色。 |
| `successColor` | `string` | - | 刷新成功状态下指示器的前景图标颜色。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 包裹在下拉刷新容器内的页面或列表内容。 |

### 事件回调

有效下拉释放后，依次调用 `onValueChange(true)`、`onChange(true)`，最后触发 `onRefresh()`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(loading: boolean) => void` | 有效下拉触发加载或结束加载时首先调用。 |
| `onChange` | `(loading: boolean) => void` | 加载状态变化通知，在 `onValueChange` 之后、`onRefresh` 之前调用。 |
| `onRefresh` | `() => void` | 报告一次有效的下拉刷新请求；受控模式下应将 `value` 设为 `true` 接受刷新，任务完成后再设为 `false`。 |

### 实例引用

通过 `ref`（类型 `PullRefreshInstance`）获取根容器 `HTMLDivElement`。

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-pull-refresh-size` | 下拉刷新圆形指示器尺寸。 |
| `--mp-pull-refresh-icon-size` | 指示器内部图标尺寸。 |
| `--mp-pull-refresh-background-color` | 指示器默认背景色。 |
| `--mp-pull-refresh-color` | 普通下拉与加载态前景颜色。 |
| `--mp-pull-refresh-success-color` | 刷新成功态前景颜色。 |
