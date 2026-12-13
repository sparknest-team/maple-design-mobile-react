## Radio API

从 `@maple-design/ui-react/radio` 导入 `Radio`、`RadioGroup`（与 `Radio.Group` 指向同一组件）、`RadioValue`、`RadioInstance`、`RadioGroupInstance`。按需样式入口为 `@maple-design/ui-react/radio/style`。

### Radio 属性

原生表单重置时，非受控项恢复初始值，受控项保留父级已接受的值；当组内选项分属不同表单时，保留另一个表单当前已选中的选项，且重置过程不触发选择回调。原生输入属性（如 `name`、`form`、`required`、`aria-label`）透传至底层单选 `<input>`，未指定 `name` 的子项自动继承外层分组的 `name`；无可见标签文本时请提供 `ariaLabel` 或 `aria-label`。弹层延迟编辑（`editMode="popup"`）打开后，连续操作会逐次基于最新草稿更新，取消弹层会丢弃已排队的点击与按键事件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `RadioValue \| null` | `undefined` | 独立单选框的受控模型值；与 `value` 相等时呈选中状态。 |
| `defaultValue` | `RadioValue \| null` | `null` | 独立单选框的非受控初始模型值。 |
| `value` | `RadioValue` | `true` | 当前单选框代表的选项值（支持 `string \| number \| boolean`）。 |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | 外观变体：普通单选图标、胶囊分段（capsule）、围合分段（enclosed）或紧贴线框按钮（outline）。 |
| `size` | `ComponentSize` | `undefined` | 分段控件尺寸（`xs`–`xl`）；未设置时继承分组或表单 |
| `status` | `SemanticStatus` | `undefined` | 选中态语义色彩状态；未设置时继承分组 |
| `disabled` | `boolean` | `undefined` | 是否禁用控件交互。 |
| `readOnly` | `boolean` | `undefined` | 是否只读；只读控件仍可获得焦点但保持原有选中状态。 |
| `error` | `boolean` | `undefined` | 是否展示校验错误态外观。 |
| `name` | `string` | - | 原生单选输入框 `name` 属性；省略时继承外层 `RadioGroup` 的 `name`。 |
| `ariaLabel` | `string` | - | 无障碍标签文本。 |
| `iconSize` | `number \| string` | - | 普通单选外观下的图标尺寸。 |
| `checkedColor` | `string` | - | 选中态图标颜色。 |
| `uncheckedColor` | `string` | - | 未选中态图标颜色。 |
| `ripple` | `boolean` | `true` | 是否启用点击水波纹反馈。 |
| `uninjectGroupContext` | `boolean` | `false` | 挂载时设为 `true` 可脱离外层 `RadioGroup` 上下文独立管理状态。 |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | 编辑模式；设为 `'popup'` 时启用移动端弹层延迟编辑。 |
| `open` | `boolean` | `undefined` | 弹层编辑模式下的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的非受控初始打开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 延迟编辑弹层的挂载容器。 |
| `beforeCommit` | `BeforeFieldCommit` | - | 延迟编辑提交前的校验守卫。 |
| `clearable` | `boolean` | `false` | 弹层编辑或字段模式下是否允许清空已选值。 |
| `emptyValue` | `RadioValue \| null \| (() => RadioValue \| null)` | `undefined` | 清空时提交的空值。 |
| `emptyValues` | `readonly unknown[]` | - | 字段自定义判空值列表。 |
| `readPretty` | `boolean` | `undefined` | 是否切换为纯阅读展示态。 |
| `emptyText` | `string` | - | 纯阅读态下空值的占位文本。 |

### Radio 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean; disabled: boolean }) => ReactNode)` | 单选标签内容或根据选中与禁用状态返回节点的渲染函数。 |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | 完全自定义单选指示器控件内容。 |
| `checkedIcon` | `ReactNode` | 仅替换选中状态的图标节点。 |
| `uncheckedIcon` | `ReactNode` | 仅替换未选中状态的图标节点。 |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Radio 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | 模型值更新时触发，先于 `onChange` 调用。 |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | 选中状态提交变更时触发，在 `onValueChange` 之后调用并附带可用原生事件。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐请求变化时触发。 |
| `onClick` | `(event: MouseEvent<HTMLInputElement>) => void` | 原生单选输入框点击回调。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 原生单选输入框聚焦回调。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 原生单选输入框失焦回调。 |

### Radio 实例方法

通过 `ref` 获取 `RadioInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `() => void` | 以编程方式选中该单选框（受禁用和只读状态约束）。 |
| `focus` | `(options?: FocusOptions) => void` | 聚焦底层单选输入框或当前活动的弹层编辑器。 |
| `blur` | `() => void` | 移出底层单选输入框或弹层编辑器的焦点。 |

### RadioGroup 属性

方向键、Home 和 End 可在组内导航，左右方向键自动遵循当前阅读方向（LTR / RTL）。输入法组字（IME composing）期间跳过单选激活与组内方向键导航；方向键导航会自动跳过被原生禁用 `fieldset` 禁用的单选项，而首个 `legend` 中可用的单选控件仍正常参与导航。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `RadioValue \| null` | `undefined` | 单选框组的受控选中值。 |
| `defaultValue` | `RadioValue \| null` | `null` | 单选框组的非受控初始选中值。 |
| `options` | `ChoiceOptions` | - | 支持基础值数组、选项对象数组，或接收 `('', { signal })` 的异步选项加载函数。 |
| `fieldNames` | `ChoiceFieldNames` | - | 将 `value`、`label`、`disabled`、`readonly` 映射为业务选项字段名。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 组内单选项排列方向。 |
| `block` | `boolean` | `false` | 是否撑满父容器宽度；分段外观水平排列时各选项等宽分布。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 组内按钮或单选项尺寸。 |
| `status` | `SemanticStatus` | `undefined` | 组内选中项继承的语义色彩状态 |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | 组内统一外观变体。 |
| `name` | `string` | - | 组内所有未显式覆盖 `name` 的原生单选输入共享的名称。 |
| `disabled` | `boolean` | `undefined` | 是否禁用整组单选框。 |
| `readOnly` | `boolean` | `undefined` | 是否将整组设为只读。 |
| `error` | `boolean` | `undefined` | 是否将整组标记为错误状态。 |
| `ariaLabel` | `string` | - | 单选组的无障碍名称。 |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | 分组编辑模式（直排或移动端弹层延迟编辑）。 |
| `open` | `boolean` | `undefined` | 弹层编辑模式下的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的非受控初始打开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 延迟编辑弹层的挂载容器。 |
| `beforeCommit` | `BeforeFieldCommit` | - | 延迟编辑确认前的校验守卫。 |
| `clearable` | `boolean` | `false` | 是否允许清除已选值。 |
| `emptyValue` | `RadioValue \| null \| (() => RadioValue \| null)` | `undefined` | 清除操作提交的空值。 |
| `emptyValues` | `readonly unknown[]` | - | 自定义判空值列表。 |
| `readPretty` | `boolean` | `undefined` | 是否启用纯阅读展示态。 |
| `emptyText` | `string` | - | 阅读态下无选中值时的占位文本。 |

### RadioGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式 `Radio` 子组件列表。 |
| `renderLabel` | `(state: { data: RadioOption; checked: boolean }) => ReactNode` | 使用 `options` 渲染时自定义每个选项的标签内容。 |
| `renderRadio` | `(state: { checked: boolean; disabled: boolean }) => ReactNode` | 统一自定义组内各单选项的指示器内容。 |
| `renderRead` | `(value: RadioValue \| null, text: string) => ReactNode` | 自定义分组 `readPretty` 阅读态内容。 |

### RadioGroup 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: RadioValue \| null) => void` | 组选中值更新时首先触发。 |
| `onChange` | `(value: RadioValue \| null, event?: Event) => void` | 组选中值变更通知，在 `onValueChange` 之后触发并携带可用原生事件。 |
| `onLoadError` | `(reason: unknown) => void` | 异步 `options` 加载函数失败时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐状态变化时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 组容器按键回调；调用 `event.preventDefault()` 可阻止内置方向键、Home 和 End 导航。 |

### RadioGroup 实例引用

直排模式下，`RadioGroup` 的 `ref`（类型 `RadioGroupInstance`）指向分组根元素 `HTMLDivElement`。
