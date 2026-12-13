## Checkbox API

从 `@maple-design/ui-react/checkbox` 导入 `Checkbox`、`CheckboxGroup`（或 `Checkbox.Group`）、`CheckboxValue`、`CheckboxInstance`、`CheckboxGroupInstance`。按需样式入口为 `@maple-design/ui-react/checkbox/style`。

原生表单重置时，非受控项静默恢复初始默认值而不触发选择回调，受控项保留当前受控值；若组内子复选框分属不同表单，重置某个表单仅恢复隶属该表单的选项。取消原生点击事件（`preventDefault`）后，原生输入的勾选和半选状态会在事件结束后自动回退同步至已提交的受控值；输入法组字（IME）期间，`Enter` 与空格键交由输入法处理。

### Checkbox 属性

`Checkbox` 与 `CheckboxGroup` 均支持表单字段呈现与延迟弹层编辑属性（见下方“字段呈现与弹层编辑属性”）。原生输入属性（`name`、`form`、`required`、`aria-label`）透传至底层复选框 `<input>`；组内子项未提供 `name` 时继承 `CheckboxGroup` 的 `name`。当自定义控件替换了可见文本标签时，请通过 `ariaLabel` 或 `aria-label` 提供可访问名称。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `checked` | `boolean \| CheckboxValue[] \| null` | - | 独立使用时的受控模型：传布尔值表示勾选状态，传数组则根据勾选增删当前项的 `value`；位于 `CheckboxGroup` 内时由组统一管理（除非开启 `uninjectGroupContext`）。 |
| `defaultChecked` | `boolean \| CheckboxValue[] \| null` | `false` | 独立使用时的非受控初始模型。 |
| `value` | `string \| number \| boolean` | - | 当前复选框代表的选项标识值（用于数组模型或 `CheckboxGroup` 匹配）。 |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | 复选框外观变体；分组设置优先 |
| `size` | `ComponentSize` | `undefined` | 分段控件尺寸（`xs`–`xl`）；未设置时继承分组或表单 |
| `status` | `SemanticStatus` | `undefined` | 选中态语义色彩状态；未设置时继承分组 |
| `indeterminate` | `boolean` | `false` | 是否呈现半选（混合）状态。 |
| `disabled` | `boolean` | - | 是否禁用复选框。 |
| `readOnly` | `boolean` | - | 是否设为只读（只读状态下原生输入仍可获得键盘焦点）。 |
| `error` | `boolean` | - | 是否呈现错误状态外观。 |
| `uninjectGroupContext` | `boolean` | `false` | 挂载时脱离外层 `CheckboxGroup` 上下文，作为独立复选框自行管理状态。 |
| `iconSize` | `number \| string` | - | 勾选状态图标尺寸。 |
| `checkedColor` | `string` | - | 勾选/半选状态下的主题色。 |
| `uncheckedColor` | `string` | - | 未勾选状态下的边框/图标颜色。 |
| `ripple` | `boolean` | `true` | 是否开启点击水波纹反馈。 |
| `ariaLabel` | `string` | - | 底层复选输入的可访问名称（兼容原生 `aria-label`）。 |

### Checkbox 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean }) => ReactNode)` | 复选框文本标签内容，支持传入根据当前 `checked` 动态渲染的函数。 |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | 替换默认的可见复选框指示控件。 |
| `checkedIcon` | `ReactNode` | 自定义已勾选状态图标。 |
| `uncheckedIcon` | `ReactNode` | 自定义未勾选状态图标。 |
| `indeterminateIcon` | `ReactNode` | 自定义半选状态图标。 |
| `renderRead` | `(value: boolean \| CheckboxValue[] \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Checkbox 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean \| CheckboxValue[] \| null) => void` | 模型更新时触发（先于 `onChange` 执行）。 |
| `onChange` | `(checked: boolean \| CheckboxValue[] \| null, event?: Event) => void` | 模型更新时触发，存在触发该次变更的原生事件时一并传入。 |
| `onOpenChange` | `(open: boolean) => void` | `editMode="popup"` 时延迟编辑弹层开关状态请求变更时触发。 |

### Checkbox 实例方法

通过 `ref` 获取 `CheckboxInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `toggle` | `(checked?: boolean) => void` | 切换勾选状态，或显式传入目标布尔值。 |
| `focus` | `(options?: FocusOptions) => void` | 聚焦底层复选框输入控件。 |
| `blur` | `() => void` | 使底层复选框输入控件失焦。 |

### CheckboxGroup 属性

`CheckboxGroup` 与 `Checkbox.Group` 指向同一组件，既可通过 `options` 配置生成选项，也可在 `children` 中组合 `Checkbox`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `CheckboxValue[] \| null` | - | 受控已选值数组。 |
| `defaultValue` | `CheckboxValue[]` | `[]` | 非受控初始已选值数组。 |
| `max` | `number` | - | 允许勾选的最大数量上限。 |
| `variant` | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` | 复选框组外观变体 |
| `size` | `ComponentSize` | `undefined` | 复选框组尺寸（`xs`–`xl`）；未设置时继承表单 |
| `status` | `SemanticStatus` | `undefined` | 组内选中项继承的语义色彩状态 |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | 组内复选框的排列方向。 |
| `block` | `boolean` | `false` | 是否撑满父容器宽度；分段外观水平排列时各选项等宽分布。 |
| `options` | `readonly (CheckboxValue \| CheckboxOption)[] \| OptionsLoader` | - | 选项数组（支持基础值或选项对象），或接收空查询与 `{ signal }` 的远程加载函数。 |
| `fieldNames` | `ChoiceFieldNames` | - | 自定义选项对象中 `value`、`label`、`disabled`、`readonly`、`indeterminate` 的字段名映射。 |
| `disabled` | `boolean` | - | 是否禁用整组复选框。 |
| `readOnly` | `boolean` | - | 是否将整组设为只读。 |
| `error` | `boolean` | - | 是否显示错误状态。 |
| `name` | `string` | - | 供组内未单独指定 `name` 的子复选框继承的表单字段名。 |
| `ariaLabel` | `string` | - | 复选框组的可访问名称。 |

### CheckboxGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式 `Checkbox` 子节点列表。 |
| `renderLabel` | `(state: { data: CheckboxOption; checked: boolean }) => ReactNode` | 使用 `options` 时自定义每项标签渲染。 |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | 统一自定义组内各复选框的可见控件。 |
| `renderRead` | `(value: CheckboxValue[] \| null, text: string) => ReactNode` | 自定义整组在 `readPretty` 阅读态下的展示内容。 |

### CheckboxGroup 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: CheckboxValue[] \| null) => void` | 组已选值数组变更时触发。 |
| `onChange` | `(value: CheckboxValue[] \| null, event?: Event) => void` | 组已选值数组变更时触发，附带原生事件（若有）。 |
| `onLoadError` | `(error: unknown) => void` | 远程 `options` 加载失败时触发。 |
| `onOpenChange` | `(open: boolean) => void` | `editMode="popup"` 时延迟编辑弹层开关状态请求变更时触发。 |

### CheckboxGroup 实例方法

通过 `ref` 获取 `CheckboxGroupInstance` 实例。批量操作遵守 `max` 上限，并保留处于禁用或只读状态的现有选中项；受控父组件可根据返回或回调中的建议数组决定是否采纳。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `checkAll` | `() => CheckboxValue[]` | 全选所有可交互选项，返回本次建议的新选中值数组。 |
| `inverseAll` | `() => CheckboxValue[]` | 反选所有可交互选项，返回本次建议的新选中值数组。 |

### 字段呈现与弹层编辑属性

以下属性在 `Checkbox` 与 `CheckboxGroup` 上通用：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `editMode` | `"direct" \| "popup"` | `"direct"` | 设为 `"popup"` 启用延迟编辑弹层：弹层打开期间连续操作基于最新草稿逐次累加，取消关闭弹层后已排队的点击与按键事件会被丢弃。 |
| `open` | `boolean` | - | 受控控制延迟编辑弹层显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控延迟编辑弹层初始显隐。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 延迟编辑弹层挂载容器。 |
| `beforeCommit` | `CommitGuard<V>` | - | 延迟编辑确认提交前的同步/异步校验守卫。 |
| `clearable` | `boolean` | `false` | 是否支持清空字段值。 |
| `emptyValue` | `V \| (() => V)` | - | 清空操作写入的值。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的列表。 |
| `readPretty` | `boolean` | - | 是否以阅读态展示。 |
| `emptyText` | `string` | - | 阅读态下值为空时的占位文本。 |
