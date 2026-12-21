## 步骤条 API

从 `@maple-design/ui-react/steps` 导入 `Steps`（含 `Steps.Step`）、具名组件 `Step` 及类型 `StepsProps`、`StepProps`、`StepsInstance`、`StepInstance`，从 `@maple-design/ui-react/steps/style` 导入样式。

### Steps 属性

步骤序号从 `1` 开始。开启 `changeable` 后，方向键在未禁用的可用步骤之间移动焦点，Home 和 End 分别跳至首个与末尾可用步骤，按 Enter 或空格选中当前聚焦的步骤。`Steps` 的 `ref`（类型 `StepsInstance`）指向根容器 `HTMLDivElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | `undefined` | 受控当前激活步骤序号（从 `1` 开始）。 |
| `defaultValue` | `number` | `1` | 非受控初始步骤序号（从 `1` 开始）。 |
| `type` | `'default' \| 'arrow' \| 'dot' \| 'navigation'` | `'default'` | 步骤条视觉形态；`'arrow'` 与 `'navigation'` 始终保持横向布局。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 步骤排列方向（`'default'` 与 `'dot'` 支持纵向）。 |
| `contentPlacement` | `'right' \| 'bottom'` | `'bottom'` | 步骤标题与描述相对于图标节点的摆放方位（纵向、箭头及导航模式固定为 `'right'`）。 |
| `size` | `'sm' \| 'md'` | `'md'` | 步骤条紧凑或常规尺寸。 |
| `status` | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` | 当前激活步骤的状态（前后步骤自动推导为 `'finish'` 与 `'wait'`，也可在子项单独覆盖）。 |
| `showLine` | `boolean` | `true` | 是否显示相邻步骤之间的连接线。 |
| `changeable` | `boolean` | `false` | 是否允许点击或通过键盘激活切换步骤。 |

### Steps 渲染属性

渲染函数形式的插槽属性均接收 `StepScope`（`{ index, status, active, disabled }`）。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `Steps.Step`（或 `Step`）子步骤列表。 |
| `finishIcon` | `ReactNode \| ((scope: { index: number; status: StepStatus; active: boolean; disabled: boolean }) => ReactNode)` | 自定义已完成步骤（`status="finish"`）的图标。 |
| `errorIcon` | `ReactNode \| ((scope: { index: number; status: StepStatus; active: boolean; disabled: boolean }) => ReactNode)` | 自定义错误步骤（`status="error"`）的图标。 |

### Steps 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(current: number) => void` | 用户切换步骤时首先触发，接收新的步骤序号。 |
| `onChange` | `(current: number, previous: number, event: Event) => void` | 用户切换步骤时在 `onValueChange` 之后触发，携带新步骤、原步骤及触发事件。 |

### Step 属性

声明式 `Steps.Step`（或 `Step`）表示单个步骤项，`ref`（类型 `StepInstance`）指向该步骤根 `HTMLDivElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `'wait' \| 'process' \| 'finish' \| 'error'` | - | 显式覆盖当前步骤由父级推导出的状态。 |
| `disabled` | `boolean` | `false` | `changeable` 模式下禁用该步骤的选择与键盘聚焦。 |

### Step 渲染属性

所有渲染函数参数均为 `{ index: number; status: StepStatus; active: boolean; disabled: boolean }`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤主标题内容。 |
| `description` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤辅助说明内容。 |
| `children` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤附加正文内容。 |
| `icon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 替换步骤圆圈内的图标内容。 |
| `node` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 完全替换整个步骤指示器节点。 |
