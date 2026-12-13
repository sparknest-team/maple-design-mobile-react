## Slider API

从 `@maple-design/ui-react/slider` 导入 `Slider`、`SliderProps` 和 `SliderInstance`。样式入口为 `@maple-design/ui-react/slider/style`。

### 属性

范围模式的两个滑块手柄不会交叉。未传入 `disabled`、`readOnly`、`error` 或 `readPretty` 时，滑块继承外层表单的对应状态；显式传入 `false` 可覆盖继承状态。原生 `fieldset` 禁用时，滑块手柄退出 Tab 键顺序，正在进行的拖动以最后提出的值立即结束（首个 `legend` 内的控件遵循原生例外保持可用）。弹层延迟编辑（`editMode="popup"`）打开后，连续操作会逐次基于最新草稿更新，确认后才发布正式值；取消弹层会结束正在拖动的手柄，并丢弃已排队的指针移动、步进和数字输入。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number \| [number, number] \| [] \| null` | `undefined` | 受控数值或上下界组成的双滑块范围数组。 |
| `defaultValue` | `number \| [number, number]` | `0` | 非受控初始数值或范围数组。 |
| `min` | `number \| string` | `0` | 可选范围最小值。 |
| `max` | `number \| string` | `100` | 可选范围最大值。 |
| `step` | `number \| string` | `1` | 步进间隔。 |
| `range` | `boolean` | `false` | 是否启用双滑块范围选择模式。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 滑块轨道方向。 |
| `showTicks` | `boolean` | `false` | 是否在轨道上显示步进刻度点。 |
| `marks` | `Record<number, string>` | - | 按数值位置显示自定义刻度标记文本。 |
| `showInput` | `boolean` | `false` | 是否显示可输入并提交数值的配套数字输入框。 |
| `showTooltip` | `boolean \| 'always'` | `true` | 数值气泡提示显示策略：`true` 在悬停/聚焦/拖动时显示，`'always'` 常驻显示，`false` 关闭。 |
| `formatTooltip` | `(value: number) => string \| number` | - | 格式化气泡提示中展示的数值文本。 |
| `ariaLabel` | `string \| [string, string]` | - | 滑块手柄无障碍名称（范围模式可传长度为 2 的数组分别命名起止滑块，也支持原生 `aria-label` 与 `aria-describedby`）。 |
| `disabled` | `boolean` | `undefined` | 是否禁用滑块操作。 |
| `readOnly` | `boolean` | `undefined` | 是否设为只读状态。 |
| `error` | `boolean` | `undefined` | 是否展示错误校验态。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `activeColor` | `string` | - | 已选中区间轨道颜色。 |
| `trackColor` | `string` | - | 未选中背景轨道颜色。 |
| `thumbColor` | `string` | - | 滑块手柄颜色。 |
| `labelColor` | `string` | - | 数值提示气泡背景颜色。 |
| `labelTextColor` | `string` | - | 数值提示气泡文字颜色。 |
| `trackHeight` | `number \| string` | - | 滑块轨道厚度。 |
| `thumbSize` | `number \| string` | - | 滑块手柄尺寸。 |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | 编辑方式：直接拖动或移动端弹层草稿编辑。 |
| `open` | `boolean` | `undefined` | 弹层编辑模式下的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的非受控初始打开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 延迟编辑弹层挂载容器。 |
| `beforeCommit` | `BeforeFieldCommit` | - | 延迟编辑确认前执行的守卫函数，可返回布尔值、Promise 或调用 `done`，并通过 `context.signal` 处理取消。 |
| `clearable` | `boolean` | `false` | 弹层编辑模式下是否显示清空操作。 |
| `emptyValue` | `SliderModelValue \| (() => SliderModelValue)` | `undefined` | 清空动作提交的值或工厂函数。 |
| `emptyValues` | `readonly unknown[]` | - | 自定义判为空值的列表。 |
| `readPretty` | `boolean` | `undefined` | 是否切换为纯阅读展示态。 |
| `emptyText` | `string` | - | 阅读态下空值的占位文案。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderButton` | `(scope: { currentValue: number; index: number }) => ReactNode` | 自定义滑块手柄节点内容，`index` 从 `0` 开始。 |
| `renderRead` | `(value: SliderModelValue, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: SliderModelValue) => void` | 模型值更新时首先触发。 |
| `onChange` | `(value: SliderModelValue) => void` | 模型值变更通知，接收更新后的单值或范围值。 |
| `onStart` | `() => void` | 指针按下或开始一次滑动交互时触发。 |
| `onEnd` | `(value: number \| [number, number]) => void` | 单次滑动交互结束时触发，接收该次交互最后提出的值。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层请求打开或关闭时触发。 |

### 实例方法

通过 `ref` 获取 `SliderInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定序号（从 `0` 开始，默认为 `0`）的滑块手柄；弹层模式下会请求打开并聚焦对应手柄。 |
| `blur` | `() => void` | 移出当前聚焦滑块手柄或弹层编辑器的焦点。 |
