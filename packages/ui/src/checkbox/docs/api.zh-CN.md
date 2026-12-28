## API

从 `@maple-design/ui-react/checkbox` 导入 `Checkbox`、`CheckboxGroup`（或 `Checkbox.Group`）、`CheckboxValue`、`CheckboxInstance`、`CheckboxGroupInstance`。按需样式入口为 `@maple-design/ui-react/checkbox/style`。

原生表单重置时，非受控项静默恢复初始默认值而不触发选择回调，受控项保留当前受控值；若组内子复选框分属不同表单，重置某个表单仅恢复隶属该表单的选项。取消原生点击事件（`preventDefault`）后，原生输入的勾选和半选状态会在事件结束后自动回退同步至已提交的受控值；输入法组字（IME）期间，`Enter` 与空格键交由输入法处理。

### Checkbox Props

`Checkbox` 与 `CheckboxGroup` 均支持表单字段呈现与延迟弹层编辑属性（见下方“字段呈现与弹层编辑属性”）。原生输入属性（`name`、`form`、`required`、`aria-label`）透传至底层复选框 `<input>`；组内子项未提供 `name` 时继承 `CheckboxGroup` 的 `name`。当自定义控件替换了可见文本标签时，请通过 `ariaLabel` 或 `aria-label` 提供可访问名称。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `checked` | 独立使用时的受控模型：传布尔值表示勾选状态，传数组则根据勾选增删当前项的 `value`；位于 `CheckboxGroup` 内时由组统一管理（除非开启 `uninjectGroupContext`）。 | `boolean \| CheckboxValue[] \| null` | - |
| `defaultChecked` | 独立使用时的非受控初始模型。 | `boolean \| CheckboxValue[] \| null` | `false` |
| `value` | 当前复选框代表的选项标识值（用于数组模型或 `CheckboxGroup` 匹配）。 | `string \| number \| boolean` | - |
| `variant` | 复选框外观变体；分组设置优先 | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | 分段控件尺寸（`xs`–`xl`）；未设置时继承分组或表单 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | 选中态语义色彩状态；未设置时继承分组 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `indeterminate` | 是否呈现半选（混合）状态。 | `boolean` | `false` |
| `disabled` | 是否禁用复选框。 | `boolean` | - |
| `readOnly` | 是否设为只读（只读状态下原生输入仍可获得键盘焦点）。 | `boolean` | - |
| `uninjectGroupContext` | 挂载时脱离外层 `CheckboxGroup` 上下文，作为独立复选框自行管理状态。 | `boolean` | `false` |
| `iconSize` | 勾选状态图标尺寸。 | `number \| string` | - |
| `checkedColor` | 勾选/半选状态下的主题色。 | `string` | - |
| `uncheckedColor` | 未勾选状态下的边框/图标颜色。 | `string` | - |
| `ripple` | 是否开启点击水波纹反馈。 | `boolean` | `true` |
| `ariaLabel` | 底层复选输入的可访问名称（兼容原生 `aria-label`）。 | `string` | - |

### Checkbox Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean }) => ReactNode)` | 复选框文本标签内容，支持传入根据当前 `checked` 动态渲染的函数。 |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | 替换默认的可见复选框指示控件。 |
| `checkedIcon` | `ReactNode` | 自定义已勾选状态图标。 |
| `uncheckedIcon` | `ReactNode` | 自定义未勾选状态图标。 |
| `indeterminateIcon` | `ReactNode` | 自定义半选状态图标。 |
| `renderRead` | `(value: boolean \| CheckboxValue[] \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Checkbox Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean \| CheckboxValue[] \| null) => void` | 模型更新时触发（先于 `onChange` 执行）。 |
| `onChange` | `(checked: boolean \| CheckboxValue[] \| null, event?: Event) => void` | 模型更新时触发，存在触发该次变更的原生事件时一并传入。 |
| `onOpenChange` | `(open: boolean) => void` | `editMode="popup"` 时延迟编辑弹层开关状态请求变更时触发。 |

### Checkbox Methods

通过 `ref` 获取 `CheckboxInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `toggle` | `(checked?: boolean) => void` | 切换勾选状态，或显式传入目标布尔值。 |
| `focus` | `(options?: FocusOptions) => void` | 聚焦底层复选框输入控件。 |
| `blur` | `() => void` | 使底层复选框输入控件失焦。 |

### CheckboxGroup Props

`CheckboxGroup` 与 `Checkbox.Group` 指向同一组件，既可通过 `options` 配置生成选项，也可在 `children` 中组合 `Checkbox`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控已选值数组。 | `CheckboxValue[] \| null` | - |
| `defaultValue` | 非受控初始已选值数组。 | `CheckboxValue[]` | `[]` |
| `max` | 允许勾选的最大数量上限。 | `number` | - |
| `variant` | 复选框组外观变体 | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | 复选框组尺寸（`xs`–`xl`）；未设置时继承表单 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | 组内选中项继承的语义色彩状态 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `orientation` | 组内复选框的排列方向。 | `"horizontal" \| "vertical"` | `"horizontal"` |
| `block` | 是否撑满父容器宽度；分段外观水平排列时各选项等宽分布。 | `boolean` | `false` |
| `options` | 选项数组（支持基础值或选项对象），或接收空查询与 `{ signal }` 的远程加载函数。 | `readonly (CheckboxValue \| CheckboxOption)[] \| OptionsLoader` | - |
| `fieldNames` | 自定义选项对象中 `value`、`label`、`disabled`、`readonly`、`indeterminate` 的字段名映射。 | `ChoiceFieldNames` | - |
| `disabled` | 是否禁用整组复选框。 | `boolean` | - |
| `readOnly` | 是否将整组设为只读。 | `boolean` | - |
| `name` | 供组内未单独指定 `name` 的子复选框继承的表单字段名。 | `string` | - |
| `ariaLabel` | 复选框组的可访问名称。 | `string` | - |

以下属性在 `Checkbox` 与 `CheckboxGroup` 上通用：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `editMode` | 设为 `"popup"` 启用延迟编辑弹层：弹层打开期间连续操作基于最新草稿逐次累加，取消关闭弹层后已排队的点击与按键事件会被丢弃。 | `"direct" \| "popup"` | `"direct"` |
| `open` | 受控控制延迟编辑弹层显隐。 | `boolean` | - |
| `defaultOpen` | 非受控延迟编辑弹层初始显隐。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层挂载容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑确认提交前的同步/异步校验守卫。 | `CommitGuard<V>` | - |
| `clearable` | 是否支持清空字段值。 | `boolean` | `false` |
| `emptyValue` | 清空操作写入的值。 | `V \| (() => V)` | - |
| `emptyValues` | 判定为空值的列表。 | `readonly unknown[]` | - |
| `readPretty` | 是否以阅读态展示。 | `boolean` | - |
| `emptyText` | 阅读态下值为空时的占位文本。 | `string` | - |

### CheckboxGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式 `Checkbox` 子节点列表。 |
| `renderLabel` | `(state: { data: CheckboxOption; checked: boolean }) => ReactNode` | 使用 `options` 时自定义每项标签渲染。 |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | 统一自定义组内各复选框的可见控件。 |
| `renderRead` | `(value: CheckboxValue[] \| null, text: string) => ReactNode` | 自定义整组在 `readPretty` 阅读态下的展示内容。 |

### CheckboxGroup Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: CheckboxValue[] \| null) => void` | 组已选值数组变更时触发。 |
| `onChange` | `(value: CheckboxValue[] \| null, event?: Event) => void` | 组已选值数组变更时触发，附带原生事件（若有）。 |
| `onLoadError` | `(error: unknown) => void` | 远程 `options` 加载失败时触发。 |
| `onOpenChange` | `(open: boolean) => void` | `editMode="popup"` 时延迟编辑弹层开关状态请求变更时触发。 |

### CheckboxGroup Methods

通过 `ref` 获取 `CheckboxGroupInstance` 实例。批量操作遵守 `max` 上限，并保留处于禁用或只读状态的现有选中项；受控父组件可根据返回或回调中的建议数组决定是否采纳。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `checkAll` | `() => CheckboxValue[]` | 全选所有可交互选项，返回本次建议的新选中值数组。 |
| `inverseAll` | `() => CheckboxValue[]` | 反选所有可交互选项，返回本次建议的新选中值数组。 |

## Types

```ts
import {
  CheckboxGroup,
  Checkbox,
  type CheckboxExpose,
  type CheckboxGroupExpose,
  type CheckboxGroupInstance,
  type CheckboxGroupProps,
  type CheckboxGroupSlots,
  type CheckboxInstance,
  type CheckboxOption,
  type CheckboxProps,
  type CheckboxSlots,
  type CheckboxValue,
  type CheckboxVariant,
  type ChoiceFieldNames,
} from '@maple-design/ui-react'
```

```ts
export type CheckboxValue = string | number | boolean
export type CheckboxVariant = (typeof checkboxVariants)[number]
export type CheckboxInstance = CheckboxExpose
export type CheckboxGroupInstance = CheckboxGroupExpose
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-checkbox-action-padding` | `6px` | `padding` |
| `--mp-checkbox-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-checkbox-control-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-checkbox-control-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-checkbox-control-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-checkbox-control-color` | `var(--mp-sys-color-border-default)` | `border-color`, `color` |
| `--mp-checkbox-control-color-checked` | `var(--mp-sys-color-accent)` | `background`, `border-color`, `color` |
| `--mp-checkbox-control-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-checkbox-control-color-error` | `var(--mp-sys-color-content-danger)` | `border-color`, `box-shadow`, `color` |
| `--mp-checkbox-control-size` | `24px` | `height`, `width` |
| `--mp-checkbox-group-gap` | `0` | `gap` |
| `--mp-checkbox-label-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-checkbox-label-gap` | `0` | `margin-inline-start` |
| `--mp-checkbox-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-checkbox-label-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-checkbox-mark-color` | `var(--mp-sys-color-content-on-dark)` | `background-color`, `color` |
| `--mp-checkbox-outline-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-checkbox-segment-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-checkbox-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `background-color`, `color` |
| `--mp-checkbox-status-default-color` | `var(--mp-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `background-color`, `color` |
| `--mp-checkbox-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `background-color`, `color` |
| `--mp-checkbox-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `background-color`, `color` |
| `--mp-checkbox-status-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `background-color`, `color` |
| `--mp-checkbox-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `background-color`, `color` |
| `--mp-checkbox-status-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `background-color`, `color` |
| `--mp-checkbox-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-checkbox-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `background-color`, `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-checkbox-action-padding: 6px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 减少动态效果

内置 CSS 过渡遵循 `prefers-reduced-motion: reduce`。关闭过渡不改变最终显隐、选中／展开状态及事件语义；插槽内自定义动画由应用自行控制。
