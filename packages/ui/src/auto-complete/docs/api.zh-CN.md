## API

从 `@maple-design/ui-react/auto-complete` 导入 `AutoComplete`、`AutoCompleteProps` 和 `AutoCompleteInstance`。样式入口为 `@maple-design/ui-react/auto-complete/style`。

### AutoComplete Props

原生表单重置在直输编辑（`direct`）模式下会恢复非受控初始值（受控模式保留当前受控值）、关闭候选列表并替换旧的远程查询，且不触发搜索或值变更回调。

外层原生 `fieldset` 禁用时会立即关闭直输候选列表（包括挂载在字段组外的弹层），并在直输和弹层编辑模式下同时取消排队中的搜索、中止尚未完成的远程候选请求；`fieldset` 禁用期间调用 `refresh()` 不会发出请求。重新启用后可按方向键重新打开候选列表。位于首个 `legend` 内的控件遵循浏览器原生例外仍可交互。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控输入值。 | `string \| null` | - |
| `defaultValue` | 非受控初始输入值。 | `string` | `""` |
| `options` | 本地候选数组，或接收 `(query, { signal })` 返回数组 / Promise 的远程加载函数。 | `readonly AutoCompleteEntry[] \| OptionsLoader<AutoCompleteEntry>` | - |
| `fieldNames` | 自定义候选对象中的 `value`、`label`、`disabled`、`render` 字段映射。 | `AutoCompleteFieldNames` | - |
| `filterOption` | 是否启用本地过滤或传入自定义匹配函数；本地数据源默认过滤，远程加载函数默认不过滤。 | `boolean \| ((query: string, raw: AutoCompleteOptionData) => boolean)` | - |
| `searchFields` | 本地过滤匹配的字段列表。 | `readonly ("label" \| "value")[]` | `["label"]` |
| `caseSensitive` | 本地过滤是否区分大小写。 | `boolean` | `false` |
| `searchDelay` | 触发 `onSearch` 及远程加载的防抖延迟（毫秒）。 | `number` | `250` |
| `shouldOpen` | 根据当前输入文本决定是否允许展示候选列表。直输模式下按 `Escape`、`Tab` 或移开焦点会关闭候选，关闭后的候选不会被随后到达的按键或点击误选中；按方向键可重新打开。 | `(text: string) => boolean` | `(text) => text.length > 0` |

`AutoComplete` 同时继承 `Input` 的常规字段外观、字数限制、加载态与无障碍属性。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `editMode` | 编辑模式，支持原地直输或移动端全屏/弹层延迟编辑，也可继承外层 `Form` 配置。 | `"direct" \| "popup"` | `"direct"` |
| `open` | 受控控制延迟编辑弹层的打开状态。 | `boolean` | - |
| `defaultOpen` | 非受控延迟编辑弹层的初始打开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 弹层编辑模式下触发打开的区域。 | `"field" \| "icon"` | `"field"` |
| `popupContainer` | 候选下拉层或编辑弹层的挂载容器。 | `string \| HTMLElement \| false` | - |
| `needConfirm` | 延迟编辑时是否要求显式点击确认才提交候选。关闭编辑器时，来自该次编辑会话的后续输入、清空和候选选择事件会被丢弃；关闭后重新打开远程编辑器会重置初始查询，上一轮草稿的响应不会覆盖重开后的候选。 | `boolean` | - |
| `beforeCommit` | 延迟编辑提交前的守卫，支持返回布尔值、Promise 或调用 `done`，可通过 `context.signal` 感知取消。 | `CommitGuard<string \| null>` | - |
| `triggerProps` | 透传给直输模式下拉候选 `Trigger` 的定位与弹层配置。 | `TriggerProps` | - |
| `virtualListProps` | 候选列表虚拟滚动配置（如 `{ height, estimatedSize, buffer }`）。 | `SelectMenuProps["virtualListProps"]` | - |
| `disabled` | 是否禁用输入框（未显式传入时可继承 `Input.Group` / `Form`）。 | `boolean` | - |
| `readOnly` | 是否设为只读（未显式传入时可继承 `Input.Group` / `Form`）。 | `boolean` | - |
| `readPretty` | 是否启用阅读态展示（未显式传入时可继承 `Form`）。 | `boolean` | - |
| `emptyText` | 阅读态下值为空时的占位文本。 | `string` | - |
| `emptyValue` | 清空操作写入的值。 | `string \| null \| (() => string \| null)` | `""` |
| `emptyValues` | 视为“空值”的值集合，用于阅读态空文案与必填判断。 | `readonly unknown[]` | - |
| `clearable` | 是否显示清空按钮。 | `boolean` | `false` |
| `placeholder` | 输入占位提示文本。 | `string` | - |
| `size` | 输入框尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | 输入框视觉变体。 | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `hint` | 是否开启浮动占位提示样式。 | `boolean` | `false` |
| `loading` | 是否处于加载状态。 | `boolean` | `false` |
| `loadingMode` | 加载指示器展示位置（行内图标或底部进度线）。 | `"default" \| "line"` | `"default"` |
| `maxLength` | 最大字符数限制。 | `number \| { length: number; errorOnly?: boolean }` | - |
| `showWordLimit` | 是否显示字数统计。 | `boolean` | `false` |
| `wordLength` | 自定义字符计数函数。 | `(value: string) => number` | - |
| `wordSlice` | 自定义超长文本截断函数。 | `(value: string, maxLength: number) => string` | - |
| `enterKeyHint` | 移动端软键盘回车键动作提示。 | `InputHTMLAttributes<HTMLInputElement>["enterKeyHint"]` | - |
| `ariaLabel` | 输入控件的可访问名称（也支持原生 `aria-label`、`aria-labelledby`、`aria-describedby`）。 | `string` | - |

### AutoComplete Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(option: AutoCompleteOptionInfo) => ReactNode` | 自定义单个候选行渲染内容。 |
| `renderEmpty` | `() => ReactNode` | 自定义无匹配候选时的空状态内容。 |
| `footer` | `ReactNode` | 候选下拉列表底部附加内容。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |
| `prefix` | `ReactNode` | 输入框前置内容。 |
| `suffix` | `ReactNode` | 输入框后置内容。 |
| `loadingIcon` | `ReactNode` | 自定义行内加载图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮，需将 `scope.buttonProps` 绑定到可访问按钮上。 |

### AutoComplete Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 字段已提交的值更新时触发。 |
| `onChange` | `(value: string \| null, event: Event) => void` | 字段值更新时触发，附带触发事件。 |
| `onInput` | `(value: string, event: Event) => void` | 原生输入文本实时变化时触发。 |
| `onCommit` | `(value: string \| null, event: Event) => void` | 输入确认或延迟编辑提交完成时触发。 |
| `onSelect` | `(value: string, option: AutoCompleteOptionInfo, event: Event) => void` | 选中某个候选项时触发，接收选值、候选信息及触发事件。 |
| `onSearch` | `(query: string, event: Event) => void` | 搜索词防抖后触发查询时调用。 |
| `onLoadError` | `(error: unknown) => void` | 远程候选加载函数抛出异常或拒绝时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开或关闭请求时触发。 |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | 点击清空按钮清空内容时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 字段内部处理按键前触发。若回调同步替换了相同值下的高亮候选记录，`Enter` 会使用最新记录；若原高亮候选被移除，需再次按 `Enter` 选择新的高亮项；输入法组词（IME）期间，`Enter` 保留原生组词确认行为。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框失去焦点时触发。 |
| `onDropdownScroll` | `(event: Event) => void` | 候选列表滚动时触发。 |
| `onDropdownReachBottom` | `(event: Event) => void` | 候选列表滚动触底时触发。 |

### AutoComplete Methods

通过 `ref` 获取 `AutoCompleteInstance` 实例。切换 `editMode` 后，之前保存的实例方法引用仍继续作用于当前活动控件。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦当前输入控件或弹层触发器。 |
| `blur` | `() => void` | 使当前输入控件或弹层触发器失焦。 |
| `refresh` | `() => Promise<void>` | 立即使用最新查询重新加载远程候选并替换排队中的防抖搜索（在 `onSearch` 回调内调用同样生效）。 |

## Types

```ts
import {
  AutoComplete,
  type AutoCompleteEmits,
  type AutoCompleteEntry,
  type AutoCompleteExpose,
  type AutoCompleteFieldNames,
  type AutoCompleteFilterOption,
  type AutoCompleteGroup,
  type AutoCompleteInstance,
  type AutoCompleteOption,
  type AutoCompleteOptionData,
  type AutoCompleteOptionInfo,
  type AutoCompleteProps,
  type AutoCompleteSlots,
  type AutoCompleteTriggerOptions,
} from '@maple-design/ui-react'
```

```ts
export type AutoCompleteOption = string | number | AutoCompleteOptionData
export type AutoCompleteEntry = AutoCompleteOption | AutoCompleteGroup
export type AutoCompleteFilterOption = boolean | ((query: string, raw: AutoCompleteOptionData) => boolean)
export type AutoCompleteFieldNames = SelectFieldNames
export type AutoCompleteTriggerOptions = SelectTriggerOptions
```

根入口与组件子入口同时导出 `AutoCompleteEmits`、`AutoCompleteSlots`、`AutoCompleteExpose`，与 `AutoCompleteProps`、`AutoCompleteInstance` 配套。可通过 `ref` 实例调用 `focus()`、`blur()` 和 `refresh()`。

`caseSensitive` 仅使内置本地过滤区分大小写：默认 `false` 时输入 `ap` 可匹配 `Apple`，设为 `true` 时不匹配。它不强制要求必须从候选列表中选择，也不校验输入值。自定义 `filterOption` 函数优先于该属性；`filterOption={false}` 关闭本地过滤后，`caseSensitive` 不再参与匹配。

## 函数属性加载候选

直接将 `(query, { signal }) => ...` 传给 `options` 即可加载远程候选。`options` 同时继续支持静态数组，显式传入数组（含空数组 `[]`）优先。组件内部自动管理加载态、过期响应隔离与 `AbortSignal` 请求取消；加载失败通过 `onLoadError` 通知，并可通过 `ref` 实例的 `refresh()` 重试。加载函数可仅接收 `query` 并忽略第二个参数。

`AutoComplete` 的文本输入始终可搜索；`filterOption` 仅控制本地候选匹配，不负责发起远程请求。传入 `options` 加载函数时默认不再对返回结果做二次本地过滤；传入静态数组时默认启用本地匹配，常规业务无需显式配置 `filterOption`。

```tsx
import { useState } from 'react'
import { AutoComplete } from '@maple-design/ui-react'

export function RemoteAutoComplete() {
  const [text, setText] = useState<string | null>('')
  return <AutoComplete value={text} onValueChange={setText} options={loadSuggestions} />
}
```

`emptyValue` 可显式设为 `null`（或 `() => null`），清空时原样提交 `null`；省略时保留默认空字符串 `""`。界面将 `null` 渲染为空输入，但不会把普通键入删空后的空字符串自动转换为 `null`。在需确认的延迟编辑弹层（`editMode="popup"` 且 `needConfirm` 为真）中，清空先更新草稿并在点击确认后提交；无需确认时清空直接提交。

公开的 `focus()` 与 `blur()` 方法自首次挂载起即可调用。在延迟编辑模式（`editMode="popup"`）下，`focus()` 会打开可编辑的延迟编辑器并在面板就绪后定位输入焦点；处于 `disabled`、`readOnly`、外层 `fieldset` 禁用或 `readPretty` 状态时不会因此打开。`blur()` 仅使当前聚焦目标失焦，不会重新打开弹层。已保存的实例方法引用不会绑定过期编辑器，关闭弹层、切换 `editMode` 或卸载组件都会取消排队的聚焦请求。

`refresh()` 可在延迟编辑器尚未打开时重试组件自有的异步 `options` 数据源，沿用相同的 `AbortSignal`、加载状态与 `onLoadError` 协议且不会自动打开编辑器；静态数组不会产生额外请求。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-auto-complete-option-background-color-default` | `var(--mp-select-popup-option-background-color)` | `background-color` |
| `--mp-auto-complete-option-background-color-disabled` | `var(--mp-select-popup-option-background-color-disabled)` | `background-color` |
| `--mp-auto-complete-option-background-color-hover` | `var(--mp-select-popup-option-background-color-hover)` | `background-color` |
| `--mp-auto-complete-option-background-color-selected` | `var(--mp-select-popup-option-background-color-selected)` | `background-color` |
| `--mp-auto-complete-option-font-weight-selected` | `var(--mp-select-popup-option-font-weight-selected)` | `font-weight` |
| `--mp-auto-complete-option-height` | `var(--mp-select-popup-option-height)` | `line-height` |
| `--mp-auto-complete-option-padding-horizontal` | `var(--mp-select-popup-option-padding-horizontal)` | `padding-inline` |
| `--mp-auto-complete-option-text-color-default` | `var(--mp-select-popup-option-text-color)` | `color` |
| `--mp-auto-complete-option-text-color-disabled` | `var(--mp-select-popup-option-text-color-disabled)` | `color` |
| `--mp-auto-complete-option-text-color-hover` | `var(--mp-select-popup-option-text-color-hover)` | `color` |
| `--mp-auto-complete-option-text-color-selected` | `var(--mp-select-popup-option-text-color-selected)` | `color` |
| `--mp-auto-complete-popup-background-color` | `var(--mp-select-popup-background-color)` | `background-color` |
| `--mp-auto-complete-popup-border-color` | `var(--mp-select-popup-border-color)` | `border` |
| `--mp-auto-complete-popup-border-radius` | `var(--mp-select-popup-border-radius)` | `border-radius` |
| `--mp-auto-complete-popup-box-shadow` | `var(--mp-select-popup-box-shadow)` | `box-shadow` |
| `--mp-auto-complete-popup-font-size` | `var(--mp-select-popup-font-size)` | `font-size` |
| `--mp-auto-complete-popup-max-height` | `var(--mp-select-popup-max-height)` | `max-height` |
| `--mp-auto-complete-popup-padding-vertical` | `var(--mp-select-popup-padding-vertical)` | `padding-block` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-auto-complete-option-padding-horizontal: var(--mp-select-popup-option-padding-horizontal);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
