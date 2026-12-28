## API

从 `@maple-design/ui-react/select` 导入 `Select`（含 `Select.Option`、`Select.OptGroup`）、具名子组件 `Option`、`Optgroup` 及 `SelectProps`、`SelectInstance`、`SelectTriggerOptions`、`OptionProps`、`OptgroupProps` 类型。按需加载样式时导入 `@maple-design/ui-react/select/style`。

### Select Props

单选弹层即时提交时，提交守卫允许清空后会保存空值，必填字段会在弹层关闭后显示校验提示。原生 `fieldset` 禁用时会关闭直输 `Select` 的菜单（即使菜单挂载在字段组外），首个 `legend` 内的 `Select` 仍可操作；直输和弹层编辑都会取消排队中的查询并中止尚未完成的选项请求，字段组禁用期间调用 `refresh()` 不会发出请求。直输模式下，组合框和自定义触发器接收传入的 `aria-activedescendant`：JavaScript 调用方可传 `null` 清除该属性并保留与列表的关联，省略该属性或传入 `undefined` 时恢复跟踪内置列表中的活动选项。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控选中值（数字与字符串保留各自标识，对象按 `fieldNames.value` 指定的键匹配）。 | `SelectValue` | `undefined` |
| `defaultValue` | 非受控初始选中值。 | `SelectValue` | 单选 `''`，多选 `[]` |
| `multiple` | 是否启用多选模式（多选使用数组值且默认开启搜索过滤）。 | `boolean` | `false` |
| `editMode` | 编辑交互方式：默认使用移动端 `'popup'` 选择弹层，设为 `'direct'` 打开锚定下拉列表。 | `'popup' \| 'direct'` | `'popup'` |
| `needConfirm` | 弹层延迟编辑模式下是否需点击确认才提交；清空后新增选项时根据最新草稿检查选择上限。 | `boolean` | 单选 `false`，多选 `true` |
| `beforeCommit` | 提交前异步守卫，接收 `({ value, previousValue }, done, { signal, event })`（`event` 为发起提交的选项激活、清空或确认事件）；可返回布尔值、Promise 或调用 `done`，未通过时保留已提交的值。 | `FormBeforeFieldCommit<SelectValue>` | - |
| `open` | 受控控制下拉列表或弹层编辑器显隐；直接编辑时关闭请求会立即停止旧候选响应，若父组件保持受控列表打开则后续仍可正常选择。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始展开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 指针点击展开区域：整个字段或仅右侧图标按钮。 | `'field' \| 'icon'` | `'field'` |
| `disabled` | 禁用字段交互（未指定时继承外层分组与表单）。 | `boolean` | `undefined` |
| `readOnly` | 设为只读状态（未指定时继承外层分组与表单）。 | `boolean` | `undefined` |
| `readPretty` | 启用纯阅读态展示。 | `boolean` | `undefined` |
| `emptyText` | 纯阅读态下空值的占位文案。 | `string` | `'-'` |
| `clearable` | 是否允许清除已选值；多选清除时保留禁用的已选项（包括清空回调执行期间被动态禁用的项），弹层清空回调同步更新草稿时保留新草稿。 | `boolean` | `true` |
| `emptyValue` | 指定清空后的输出值或工厂函数；直输模式下若工厂函数同步替换选值、锁定或卸载字段则取消本次清除；多选的无效标量清除值回退为 `[]` 并在开发环境发出提示。 | `SelectEmptyValue` | `undefined` |
| `emptyValues` | 指定判定为未选中的空值列表。 | `readonly unknown[]` | - |

可搜索的弹层提供**清空搜索**按钮：清空后焦点回到搜索框并保留已选值；远程加载时，空查询会替换等待发送的搜索词。列表更新后，若当前高亮项被移除或禁用，首个可用选项会自动高亮并滚入视口；若当前高亮项仍可用，`Select` 会保留该高亮并在用户手动操作列表前确保它可见。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `options` | 基础值、选项对象（含 `value`、`label`、`disabled`、`tagProps`、`render(selected)`）或分组（`isGroup: true`、`label`、`options`）数组；也可传接收 `(query, { signal })` 并返回数组或 Promise 的加载函数。 | `readonly SelectOption[] \| SelectOptionsLoader` | `undefined` |
| `fieldNames` | 将 `value`、`label`、`disabled`、`tagProps`、`render` 映射到业务选项对象的键名。 | `SelectFieldNames` | - |
| `filterable` | 是否开启搜索；多选选中或关闭编辑器时默认清空搜索词，传入 `{ retainInputValue: true }` 可保留搜索词（单选关闭时仍展示所选项标签）。 | `boolean \| { retainInputValue?: boolean }` | 单选 `false`，多选 `true` |
| `inputValue` | 受控搜索词文本。 | `string` | `undefined` |
| `defaultInputValue` | 非受控初始搜索词文本。 | `string` | `''` |
| `filterOption` | 本地候选过滤开关或自定义断言函数。 | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | 静态数组 `true`，加载函数 `false` |
| `caseSensitive` | 内置本地过滤是否区分大小写。 | `boolean` | `false` |
| `searchFields` | 内置本地搜索匹配的字段列表（加入 `'value'` 可同时匹配选项值）。 | `readonly ('label' \| 'value')[]` | `['label']` |
| `searchDelay` | 搜索通知与加载查询的防抖毫秒数（须为有限非负数，非法值在开发环境发出警告）。 | `number` | `500` |
| `creatable` | 是否允许根据当前搜索词创建自定义选项。 | `boolean` | `false` |
| `fallbackOption` | 当前选项列表缺少已选值时保留上次标签，也可传入函数返回完整回退选项记录。 | `boolean \| ((value: SelectOptionValue) => SelectOptionData)` | `true` |
| `showExtraOptions` | 是否在候选菜单列表中展示创建项与回退项。 | `boolean` | `true` |
| `formatLabel` | 自定义已选项的纯文本格式化函数。 | `(data: SelectOptionData) => string` | - |
| `limit` | 多选最大可选数量（非负整数，`0` 表示不限制，非法值在开发环境发出警告）。 | `number` | `0` |
| `showTags` | 多选已选项是否以 `Tag` 标签渲染；设为 `false` 时以分隔文本展示。 | `boolean` | `true` |
| `maxTagCount` | 最多可见的多选标签数量（非负整数，`0` 表示不限制，非法值在开发环境发出警告）。 | `number` | `0` |
| `tagNowrap` | 多选标签是否强制单行横向滚动展示。 | `boolean` | `false` |
| `separator` | `showTags={false}` 或纯文本摘要中的多选分隔符。 | `string` | `','` |
| `defaultActiveFirstOption` | 打开列表且无已选高亮项时是否默认高亮首个可用候选项。 | `boolean` | `true` |
| `virtualListProps` | 选项菜单虚拟滚动列表配置。 | `ListVirtualListProps<OptionEntry>` | - |
| `scrollbar` | 普通选项列表的滚动条配置（传 `false` 使用原生滚动）。 | `boolean \| ListScrollbarProps` | `true` |
| `showHeaderOnEmpty` | 候选结果为空时是否仍保留菜单 `header`。 | `boolean` | `false` |
| `showFooterOnEmpty` | 候选结果为空时是否仍保留菜单 `footer`。 | `boolean` | `false` |
| `triggerProps` | 直排下拉菜单的 `Trigger` 配置（显隐与禁用由 `Select` 管理）。 | `SelectTriggerOptions \| Partial<TriggerProps>` | - |
| `popupContainer` | 挂载容器；顶层显式传入的 `popupContainer`（含 `false`）优先于 `triggerProps.popupContainer`。 | `string \| HTMLElement \| false` | - |
| `autoFitPopupWidth` | 直排下拉菜单是否与字段等宽（`triggerProps.autoFitPopupWidth` 优先于顶层值）。 | `boolean` | `true` |
| `unmountOnClose` | 关闭直排菜单后是否销毁内容（`triggerProps.unmountOnClose` 优先于顶层值）。 | `boolean` | `false` |
| `size` | 字段尺寸档位。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 字段边框与底色变体。 | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `placeholder` | 未选择时的占位提示文案。 | `string` | - |
| `hint` | 是否启用浮动标签提示动画。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `textAlign` | 字段内容文本物理对齐方式。 | `'left' \| 'center' \| 'right'` | - |
| `loading` | 是否处于加载中（暂停选择、清空、标签移除与确认）。 | `boolean` | `false` |
| `loadingMode` | 加载反馈样式：旋转图标或底部加载线。 | `'default' \| 'line'` | `'default'` |

### Select Slots

候选项内部通过 `Portal` 渲染到选项列表外部的交互内容会保留各自焦点，点击时不会触发候选项选中。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明 `Select.Option`（`Option`）与 `Select.OptGroup`（`Optgroup`）子项。 |
| `prefix` | `ReactNode` | 字段前置内容节点。 |
| `suffix` | `ReactNode` | 字段后置内容节点。 |
| `loadingIcon` | `ReactNode` | 自定义字段加载态图标。 |
| `header` | `ReactNode` | 选项列表顶部页头内容。 |
| `footer` | `ReactNode` | 选项列表底部页脚内容。 |
| `renderEmpty` | `() => ReactNode` | 无匹配候选项时的空状态渲染函数。 |
| `renderOption` | `(option: SelectOptionData) => ReactNode` | 自定义候选项行内容。 |
| `renderLabel` | `(data: SelectOptionData) => ReactNode` | 自定义单个已选项的标签展示内容。 |
| `renderSelected` | `() => ReactNode` | 替换整个已选展示区域（含多选标签区域）。 |
| `renderTrigger` | `(scope: { value: SelectValue; text: string; open: boolean; buttonProps: ButtonHTMLAttributes<HTMLButtonElement> & { ref: Ref<HTMLButtonElement> } }) => ReactNode` | 自定义直排模式的触发按钮；需将 `buttonProps` 展开到自定义按钮上以保留菜单关联与键盘导航。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义直排模式的清空按钮，需展开 `scope` 提供的 `buttonProps`。 |
| `renderArrowIcon` | `(scope: { focus: boolean; menuOpen: boolean }) => ReactNode` | 自定义直排模式的下拉箭头图标。 |
| `renderSearchIcon` | `() => ReactNode` | 自定义可搜索菜单展开时的搜索图标。 |
| `renderRead` | `(scope: { value: SelectValue; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Select Events

方向键按当前高亮继续移动并跳过禁用项；连续按键时 Enter 确认最新高亮项。若 `onKeyDown` 在同一按键下同步替换了高亮项内容，Enter 提交替换后的选项值；若 `onKeyDown` 移除了当前高亮项，则需再次按 Enter 才会确认新的高亮项。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: SelectValue) => void` | 选择值提交后触发；直排模式下若选择回调关闭并重新打开列表，新列表保持打开并沿用其搜索词。 |
| `onChange` | `(value: SelectValue, event: Event) => void` | 选择值提交后触发，同时携带触发本次提交的事件对象。 |
| `onOpenChange` | `(open: boolean) => void` | 菜单或弹层展开状态请求变化时触发。 |
| `onInputValueChange` | `(query: string) => void` | 搜索词输入实时变化时触发。 |
| `onSearch` | `(query: string) => void` | 防抖后的搜索词生效时触发。 |
| `onLoadError` | `(error: unknown) => void` | 异步 `options` 加载函数抛出错误时触发。 |
| `onClear` | `(event: Event) => void` | 用户触发清空操作时调用。 |
| `onRemove` | `(value: SelectOptionValue \| undefined) => void` | 多选移除单个已选项时调用。 |
| `onExceedLimit` | `(value: SelectOptionValue \| undefined, event: Event) => void` | 多选尝试新增选项但已达 `limit` 上限时调用。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 字段获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 字段失去焦点时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 字段键盘按下事件回调。 |
| `onDropdownScroll` | `(event: Event) => void` | 选项列表滚动时触发。 |
| `onDropdownReachBottom` | `(event: Event) => void` | 选项列表滚动触底时触发。 |

### Select Methods

通过 `ref` 获取 `SelectInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 直排模式聚焦输入框或触发按钮；弹层模式关闭时聚焦触发入口，打开时聚焦弹层编辑器。 |
| `blur` | `() => void` | 移出当前字段或弹层编辑器的焦点。 |
| `refresh` | `() => Promise<void>` | 重新加载由函数提供的远程选项（外层原生 `fieldset` 禁用期间不发起请求）。 |

### SelectOption Props

声明式 `Select.Option`（或具名导出的 `Option`）用于声明单个候选项；行仍按 JSX 声明顺序展示，而数字 `index` 可跨分组指定键盘上下键导航顺序。`ref`（类型 `OptionInstance`）指向 `HTMLLIElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 选项值；省略时回退取 `label` 或子节点纯文本。 | `SelectOptionValue` | `undefined` |
| `label` | 用于搜索过滤与选中后回显的纯文本标签。 | `string` | - |
| `disabled` | 是否禁用该选项（禁止选择与多选标签移除）。 | `boolean` | `false` |
| `tagProps` | 该项在多选已选区域渲染为 `Tag` 时的附加属性。 | `SelectOptionTagProps` | - |
| `index` | 显式指定键盘导航排序序号（支持跨 `OptGroup` 排序）。 | `number` | - |

### SelectOption Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { selected: boolean }) => ReactNode)` | 自定义选项主体内容或基于选中态渲染的函数。 |
| `icon` | `ReactNode` | 选项前置图标节点。 |
| `suffix` | `ReactNode` | 选项尾部附加节点。 |

### SelectOptGroup Props

声明式 `Select.OptGroup`（或具名导出的 `Optgroup`）用于组织分组选项。`ref`（类型 `OptgroupInstance`）指向 `HTMLLIElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `label` | 分组纯文本标题。 | `string` | - |

### SelectOptGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | 自定义分组标题节点内容。 |
| `children` | `ReactNode` | 分组下包含的 `Select.Option` 子组件列表。 |

## Types

```ts
import {
  Select,
  Option,
  Optgroup,
  type OptgroupInstance,
  type OptgroupProps,
  type OptionInstance,
  type OptionProps,
  type OptionSearchField,
  type SelectEditMode,
  type SelectEmits,
  type SelectEmptyValue,
  type SelectExpose,
  type SelectFieldNames,
  type SelectFilterOption,
  type SelectInstance,
  type SelectOption,
  type SelectOptionData,
  type SelectOptionGroup,
  type SelectOptionsLoader,
  type SelectOptionTagProps,
  type SelectProps,
  type SelectSlots,
  type SelectTriggerOptions,
} from '@maple-design/ui-react'
```

```ts
export type SelectEditMode = "direct" | "popup"
export type OptionInstance = HTMLLIElement
export type OptgroupInstance = HTMLLIElement
export type SelectEmptyValue = SelectValue | (() => SelectValue)
export type OptionSearchField = "label" | "value"
export type SelectOptionTagProps = TagProps
export type SelectOption = string | number | boolean | SelectOptionData | SelectOptionGroup
export type SelectFieldNames = Partial<Record<"value" | "label" | "disabled" | "tagProps" | "render", string>>
export type SelectFilterOption = boolean | ((query: string, option: SelectOptionData) => boolean)
export type SelectOptionsLoader = OptionsLoader<SelectOption>
```

根入口与 `select` 子入口同时导出 `SelectEmits`、`SelectSlots`、`SelectExpose` 及 `SelectEditMode`，与 `SelectProps`、`SelectInstance` 配套。可通过 `ref` 实例调用 `focus()`、`blur()` 和 `refresh()`。

## 函数属性加载候选

直接将 `(query, { signal }) => ...` 传给 `options` 即可加载远程候选。`options` 同时继续接受静态数组，显式传入数组（含 `[]`）优先。组件内部管理加载态、过期结果隔离与 `AbortSignal` 请求取消；失败时通过 `onLoadError` 通知，并可通过 `ref` 实例的 `refresh()` 重试。业务加载函数可仅接收 `query` 并忽略第二个参数。

`filterable` 控制是否允许输入搜索词；`filterOption` 仅控制本地候选匹配，从不发起远程请求。传入 `options` 加载函数时默认不再二次本地过滤远程结果；仅传静态数组（或声明式 `Select.Option`）时默认启用本地匹配，常规业务无需设置 `filterOption`。

```tsx
import { useState } from 'react'
import { Select } from '@maple-design/ui-react'

export function RemoteSelect() {
  const [value, setValue] = useState<string | null>(null)
  return <Select value={value} onValueChange={setValue} options={loadOptions} filterable />
}
```

`emptyValue` 可显式设为 `null`（或 `() => null`），清空时原样提交 `null`；省略时保留默认空值（单选 `""`，多选 `[]`）。界面将 `null` 显示为空，不会把普通搜索输入的空字符串自动转换成 `null`。在需确认的延迟编辑弹层（`editMode="popup"` 且 `needConfirm` 为真）中，清空先更新草稿并在点击确认后提交；无需确认时清空直接提交。多选 `emptyValue` 支持数组、`null` / `undefined` 以及 `emptyValues` 识别的空值，不接受其他标量；工厂函数仅在发生实际清空且无禁用保留项时执行，非法返回值在开发环境给出警告并回退为 `[]`，不会写入非法标量。

`beforeCommit` 等可取消守卫统一采用 `(payload, done, context)` 签名：关闭类 payload 为 `{ action }`，字段切换与提交类为 `{ value, previousValue }`，`Popup` 为 `{ reason }`。`context` 提供 `signal` 与可选原始 `event`。可返回 `boolean` / `Promise`，或调用 `done()` / `done(false)`；同步 `void` 等待 `done`，解析完成的 `Promise<void>` 放行，最先完成的结果生效。等待期间自动管理加载与禁用态，取消后旧结果失效，不暴露内部按钮引用。

`focus()` 在 `editMode="direct"` 模式下聚焦原生输入框或触发按钮；在 `editMode="popup"` 延迟编辑模式下，未打开时聚焦触发入口而不自动打开弹层，已打开时聚焦当前弹层编辑器。`blur()` 使当前输入框、触发器或弹层编辑器失焦，不会重新打开弹层或模拟选择。

公开实例类型 `SelectInstance` / `SelectExpose` 与 `PeopleSelectInstance` / `PeopleSelectExpose` 对齐相同实例方法（`PeopleSelectExpose` 亦可从根入口与 `people-select` 子入口导入）。`refresh()` 返回 `Promise<void>`，在 `options` 为函数时按既有协议重新加载候选，不代表表单保存或业务提交完成。业务附加数据可通过对象类型的 `value` 或 `options` 条目传递。

### 加载期间的选择动作

手动传入 `loading` 或当前异步候选请求处于加载中时，选择字段会保留既有值，并暂停新选项选中、清空与多选标签移除；被阻止的操作不会触发业务变更回调，也不会更新值。此时搜索框仍允许继续键入查询词，且不会隐式改写 `disabled` / `readOnly`；如需同时禁止搜索输入，请单独设置 `disabled` 或 `readOnly`。

延迟编辑弹层在此期间禁用清空与确认按钮，但仍允许取消或关闭弹层。待手动 `loading` 与当前异步请求全部结束后，交互按常规规则恢复并继续尊重禁用选项。`Input`、`AutoComplete` 等自由文本字段在 `loading` 期间仍允许文本编辑与清空，不套用选择字段的暂停规则。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-select-popup-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-select-popup-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-select-popup-border-color` | `var(--mp-sys-popup-border-color)` | `border`, `border-bottom`, `border-top` |
| `--mp-select-popup-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-select-popup-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-select-popup-box-shadow` | `var(--mp-sys-popup-shadow)` | `box-shadow` |
| `--mp-select-popup-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-select-popup-group-title-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-select-popup-group-title-height` | `20px` | `line-height` |
| `--mp-select-popup-group-title-padding-horizontal` | `var(--mp-select-popup-option-padding-horizontal)` | `padding` |
| `--mp-select-popup-group-title-padding-top` | `var(--mp-sys-space-4)` | `margin-top` |
| `--mp-select-popup-group-title-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-select-popup-loading-min-height` | `50px` | `min-height` |
| `--mp-select-popup-max-height` | `200px` | `max-height` |
| `--mp-select-popup-option-background-color` | `transparent` | `background-color` |
| `--mp-select-popup-option-background-color-disabled` | `transparent` | `background-color` |
| `--mp-select-popup-option-background-color-hover` | `var(--mp-sys-option-background-color-hover)` | `background-color` |
| `--mp-select-popup-option-background-color-selected` | `var(--mp-sys-option-background-color-selected)` | `background`, `background-color` |
| `--mp-select-popup-option-background-color-selected-hover` | `var(--mp-sys-option-background-color-selected)` | `background`, `background-color` |
| `--mp-select-popup-option-border-radius` | `var(--mp-sys-option-border-radius)` | `border-radius` |
| `--mp-select-popup-option-check-color` | `var(--mp-sys-color-content-accent)` | `color` |
| `--mp-select-popup-option-check-gap` | `var(--mp-sys-space-4)` | `margin-inline-start` |
| `--mp-select-popup-option-check-size` | `var(--mp-sys-font-size-md)` | `height`, `width` |
| `--mp-select-popup-option-font-weight-selected` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-select-popup-option-height` | `36px` | `line-height` |
| `--mp-select-popup-option-icon-margin-right` | `var(--mp-sys-space-4)` | `margin-inline-end` |
| `--mp-select-popup-option-padding-horizontal` | `var(--mp-sys-space-4)` | `padding`, `padding-inline` |
| `--mp-select-popup-option-suffix-icon-margin-left` | `var(--mp-sys-space-5)` | `margin-inline-start` |
| `--mp-select-popup-option-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-select-popup-option-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-select-popup-option-text-color-hover` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-select-popup-option-text-color-selected` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-select-popup-padding-horizontal` | `0` | `padding-inline` |
| `--mp-select-popup-padding-vertical` | `var(--mp-sys-space-2)` | `padding`, `padding-block`, `padding-block-end`, `padding-block-start` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-select-popup-border-color: var(--mp-sys-popup-border-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
