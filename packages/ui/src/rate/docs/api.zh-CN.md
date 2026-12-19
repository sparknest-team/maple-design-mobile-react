## Rate API

从 `@maple-design/ui-react/rate` 导入 `Rate`、`RateProps` 和 `RateInstance`。样式入口为 `@maple-design/ui-react/rate/style`。可通过 `ariaLabel` 或原生 `aria-label` 为评分控件命名。

### 属性

连续操作时，非受控模式沿用即时更新的本地评分，受控模式使用父组件已接受的评分。弹层延迟编辑（`editMode="popup"`）中确认草稿后才发布正式值；取消弹层后，已排队的点击和按键事件会被丢弃。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number \| null` | `undefined` | 受控当前评分值。 |
| `defaultValue` | `number` | `0` | 非受控初始评分值。 |
| `count` | `number \| string` | `5` | 评分图标总数量。 |
| `allowHalf` | `boolean` | `false` | 是否允许 `0.5` 半星步进选择。 |
| `grading` | `boolean` | `false` | 是否开启五档表情分级模式。 |
| `clearable` | `boolean` | `false` | 再次点击当前相同分值（或弹层点击清空）时是否允许清空评分。 |
| `emptyValue` | `number \| null \| (() => number \| null)` | `undefined` | 清空操作提交的分值覆盖项。 |
| `emptyValues` | `readonly unknown[]` | - | 自定义判为空值的列表。 |
| `disabled` | `boolean` | `undefined` | 是否禁用评分交互。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `readOnly` | `boolean` | `undefined` | 是否设为只读展示，禁止修改分值。 |
| `ariaLabel` | `string` | - | 评分控件无障碍名称。 |
| `color` | `string \| Record<string, string>` | - | 激活图标颜色，支持单一颜色或按分值阈值分段映射的颜色对象。 |
| `emptyColor` | `string` | - | 未激活空态图标颜色。 |
| `disabledColor` | `string` | - | 禁用状态下激活图标颜色。 |
| `size` | `number \| string` | - | 单个评分图标尺寸。 |
| `gap` | `number \| string` | - | 相邻评分图标之间的间距。 |
| `ripple` | `boolean` | `true` | 点击评分项时是否显示水波纹反馈。 |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | 编辑方式：直接点选或移动端弹层草稿编辑。 |
| `open` | `boolean` | `undefined` | 弹层编辑模式下的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的非受控初始打开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 延迟编辑弹层挂载容器。 |
| `beforeCommit` | `FormBeforeFieldCommit` | - | 延迟编辑确认前执行的异步守卫，可返回布尔值、Promise 或调用 `done`，并通过 `context.signal` 处理取消。 |
| `readPretty` | `boolean` | `undefined` | 是否切换为纯阅读展示态。 |
| `emptyText` | `string` | - | 阅读态下空值的占位文案。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `string \| ComponentType` | 满分激活状态的图标名称或图标组件。 |
| `halfIcon` | `string \| ComponentType` | 半分激活状态的图标名称或图标组件。 |
| `emptyIcon` | `string \| ComponentType` | 未激活空态的图标名称或图标组件。 |
| `character` | `(state: { index: number; value: number; active: boolean }) => ReactNode` | 根据序号、当前分值与激活态自定义每个评分项的字符或节点内容。 |
| `renderRead` | `(value: number \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### 事件回调

分值变更时，`onValueChange` 先于 `onChange` 调用。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | 评分值请求更新时首先触发。 |
| `onChange` | `(value: number \| null) => void` | 评分值提交更新后触发，在 `onValueChange` 之后执行。 |
| `onHoverChange` | `(value: number \| null) => void` | 指针悬停预览分值变化或离开（恢复 `0`）时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层请求打开或关闭时触发。 |

### 实例方法

通过 `ref` 获取 `RateInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦评分控件或当前延迟编辑弹层。 |
| `blur` | `() => void` | 移出评分控件或延迟编辑弹层的焦点。 |
