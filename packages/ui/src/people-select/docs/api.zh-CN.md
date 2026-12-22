## API

从 `@maple-design/ui-react/people-select` 导入 `PeopleSelect`、`PeopleSelectProps` 和 `PeopleSelectInstance`。样式入口为 `@maple-design/ui-react/people-select/style`。`PeopleSelect` 继承 `Select` 的通用字段外观、搜索与弹层能力（不含 `fieldNames` 与 `creatable`）。

### PeopleSelect Props

非受控模式下连续选择会累积已选人员；受控模式下以传入的 `value` 为准。原生 `fieldset` 禁用时会取消交互触发的人员目录搜索，禁用期间仍可调用实例 `refresh()` 更新已选人员标签。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控人员标识（单选为字符串，多选为字符串数组）。 | `string \| string[] \| null` | `undefined` |
| `defaultValue` | 非受控初始选中人员标识。 | `string \| string[] \| null` | 单选 `''`，多选 `[]` |
| `multiple` | 是否开启人员多选。 | `boolean` | `false` |
| `emptyValue` | 清空操作提交的覆盖值或工厂函数。 | `PeopleSelectValue \| (() => PeopleSelectValue)` | `undefined` |
| `emptyValues` | 判定为未选空值的列表，优先级高于外层 `Form.Item` 与 `Form`。 | `readonly unknown[]` | - |
| `options` | 人员记录数组（含 `value`、`label`、`avatar`、`mobile`、`disabled`）或接收 `(query, { signal })` 的异步加载函数。 | `readonly PeopleSelectOption[] \| PeopleSelectOptionsLoader` | `undefined` |
| `filterable` | 是否允许输入关键字搜索人员。 | `boolean` | `true` |
| `filterOption` | 控制本地候选过滤；使用远程加载函数时默认由数据源自行过滤。 | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | - |
| `caseSensitive` | 本地过滤是否区分大小写。 | `boolean` | `false` |
| `searchFields` | 本地搜索匹配的字段列表。 | `readonly ('label' \| 'value')[]` | `['label']` |
| `searchDelay` | 搜索通知与远程目录请求的防抖毫秒数。 | `number` | `500` |
| `fallbackOption` | 目录缺少已选人员 ID 时的回显策略，可传入函数提供完整回退人员对象。 | `boolean \| ((value: string) => PeopleSelectOption)` | `true` |
| `label` | 单选未命中目录时的静态回退标签文本。 | `string` | - |
| `defaultText` | 只读或标签态无选中人员时的默认占位文本。 | `string` | `'-'` |
| `isLabel` | 是否仅以人员名片/标签模式展示，不渲染编辑输入框。 | `boolean` | `false` |
| `showAvatar` | 是否在人员项中显示头像。 | `boolean` | `true` |
| `showPhone` | 是否在人员展示项旁显示拨号操作按钮。 | `boolean` | `false` |
| `showChat` | 是否在人员展示项旁显示发起聊天操作按钮。 | `boolean` | `false` |
| `call` | 点击拨号按钮时调用的业务实现函数。 | `(person: PeopleSelectOption) => void \| Promise<unknown>` | - |
| `chat` | 点击聊天按钮时调用的业务实现函数。 | `(person: PeopleSelectOption) => void \| Promise<unknown>` | - |
| `editMode` | 编辑交互模式：移动端弹层或直接下拉菜单。 | `'popup' \| 'direct'` | `'popup'` |
| `needConfirm` | 弹层编辑模式下是否需要点击确认才提交选择。 | `boolean` | - |
| `beforeCommit` | 延迟编辑提交前的异步守卫，接收 `({ value, previousValue }, done, context)`，可返回布尔值、Promise 或调用 `done`，并通过 `context.signal` 监听取消。 | `FormBeforeFieldCommit` | - |
| `open` | 受控控制下拉或编辑弹层的打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 下拉或弹层挂载目标容器。 | `string \| HTMLElement \| false` | - |
| `disabled` | 是否禁用人员选择及内置联系操作。 | `boolean` | `undefined` |
| `size` | 字段尺寸；省略时继承 `InputGroup` 或表单尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 字段表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 是否设为只读状态。 | `boolean` | `undefined` |
| `readPretty` | 是否启用纯阅读展示态。 | `boolean` | `undefined` |
| `emptyText` | 阅读态下空值的占位文案。 | `string` | `'-'` |

### PeopleSelect Slots

除下列专属渲染属性外，还支持 `Select` 的 `prefix`、`suffix`、`header`、`footer`、`loadingIcon`、`renderEmpty`、`renderTrigger`、`renderSelected`、`renderClearIcon`、`renderArrowIcon`、`renderSearchIcon` 与声明式 `children`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(person: PeopleSelectOption) => ReactNode` | 自定义候选人员行内容。 |
| `renderLabel` | `(person: PeopleSelectOption) => ReactNode` | 自定义已选人员标签内容。 |
| `renderActions` | `(scope: { person: PeopleSelectOption; disabled: boolean }) => ReactNode` | 自定义人员名片右侧联系操作区内容。 |
| `renderRead` | `(scope: PeopleSelectReadSlotProps) => ReactNode` | 自定义阅读态或 `isLabel` 展示内容，接收 `{ value, person, people, text }`。 |

### PeopleSelect Events

除下列主要回调外，还支持继承自 `Select` 的 `onInputValueChange`、`onRemove`、`onExceedLimit`、`onFocus`、`onBlur`、`onKeyDown`、`onDropdownScroll` 与 `onDropdownReachBottom`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: PeopleSelectValue) => void` | 已选人员值提交更新时触发。 |
| `onChange` | `(value: PeopleSelectValue) => void` | 已选人员值变化时触发，接收更新后的值。 |
| `onOpenChange` | `(open: boolean) => void` | 菜单或弹层展开状态变化时触发。 |
| `onSearch` | `(query: string) => void` | 搜索词防抖生效时触发。 |
| `onClear` | `(event: SyntheticEvent) => void` | 清空已选人员时触发。 |
| `onLoadError` | `(error: unknown, source: 'options') => void` | 异步人员目录加载失败时触发，第二个参数固定为 `'options'`。 |
| `onActionError` | `(error: unknown, action: 'call' \| 'chat') => void` | `call` 或 `chat` 异步动作抛出异常时触发，携带错误与动作类型。 |

### PeopleSelect Methods

通过 `ref` 获取 `PeopleSelectInstance`（同 `SelectInstance`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦输入字段或弹层触发入口。 |
| `blur` | `() => void` | 移出当前字段或编辑器的焦点。 |
| `refresh` | `() => Promise<void>` | 取消等待执行的搜索并使用空查询重新加载人员目录；字段禁用期间仍可调用以刷新已选标签。 |

## Types

```ts
import {
  PeopleSelect,
  type PeopleSelectAction,
  type PeopleSelectActionSlotProps,
  type PeopleSelectEmits,
  type PeopleSelectExpose,
  type PeopleSelectFallbackOption,
  type PeopleSelectInstance,
  type PeopleSelectOption,
  type PeopleSelectOptionsLoader,
  type PeopleSelectProps,
  type PeopleSelectReadSlotProps,
  type PeopleSelectRenderActions,
  type PeopleSelectSlots,
  type PeopleSelectValue,
} from '@maple-design/ui-react'
```

```ts
export type PeopleSelectValue = string | string[] | null
export type PeopleSelectOptionsLoader = OptionsLoader<PeopleSelectOption>
export type PeopleSelectAction = (person: PeopleSelectOption) => void | Promise<unknown>
export type PeopleSelectFallbackOption = boolean | ((value: string) => PeopleSelectOption)
export type PeopleSelectRenderActions = (scope: PeopleSelectActionSlotProps) => ReactNode
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-people-select-avatar-border-radius` | `50%` | `border-radius` |
| `--mp-people-select-avatar-size` | `24px` | `height`, `width` |
| `--mp-people-select-content-gap` | `8px` | `gap` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-people-select-avatar-size: 24px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
