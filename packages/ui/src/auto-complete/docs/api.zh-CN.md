## AutoComplete API

从 `@maple-design/ui-react/auto-complete` 导入 `AutoComplete`、`AutoCompleteProps` 和 `AutoCompleteInstance`。样式入口为 `@maple-design/ui-react/auto-complete/style`。

### 基础与候选属性

原生表单重置在直输编辑（`direct`）模式下会恢复非受控初始值（受控模式保留当前受控值）、关闭候选列表并替换旧的远程查询，且不触发搜索或值变更回调。

外层原生 `fieldset` 禁用时会立即关闭直输候选列表（包括挂载在字段组外的弹层），并在直输和弹层编辑模式下同时取消排队中的搜索、中止尚未完成的远程候选请求；`fieldset` 禁用期间调用 `refresh()` 不会发出请求。重新启用后可按方向键重新打开候选列表。位于首个 `legend` 内的控件遵循浏览器原生例外仍可交互。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | 受控输入值。 |
| `defaultValue` | `string` | `""` | 非受控初始输入值。 |
| `options` | `readonly AutoCompleteEntry[] \| OptionsLoader<AutoCompleteEntry>` | - | 本地候选数组，或接收 `(query, { signal })` 返回数组 / Promise 的远程加载函数。 |
| `fieldNames` | `AutoCompleteFieldNames` | - | 自定义候选对象中的 `value`、`label`、`disabled`、`render` 字段映射。 |
| `filterOption` | `boolean \| ((query: string, raw: AutoCompleteOptionData) => boolean)` | - | 是否启用本地过滤或传入自定义匹配函数；本地数据源默认过滤，远程加载函数默认不过滤。 |
| `searchFields` | `readonly ("label" \| "value")[]` | `["label"]` | 本地过滤匹配的字段列表。 |
| `caseSensitive` | `boolean` | `false` | 本地过滤是否区分大小写。 |
| `searchDelay` | `number` | `250` | 触发 `onSearch` 及远程加载的防抖延迟（毫秒）。 |
| `shouldOpen` | `(text: string) => boolean` | `(text) => text.length > 0` | 根据当前输入文本决定是否允许展示候选列表。直输模式下按 `Escape`、`Tab` 或移开焦点会关闭候选，关闭后的候选不会被随后到达的按键或点击误选中；按方向键可重新打开。 |

### 编辑弹层与外观属性

`AutoComplete` 同时继承 `Input` 的常规字段外观、字数限制、加载态与无障碍属性。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `editMode` | `"direct" \| "popup"` | `"direct"` | 编辑模式，支持原地直输或移动端全屏/弹层延迟编辑，也可继承外层 `Form` 配置。 |
| `open` | `boolean` | - | 受控控制延迟编辑弹层的打开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控延迟编辑弹层的初始打开状态。 |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | 弹层编辑模式下触发打开的区域。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 候选下拉层或编辑弹层的挂载容器。 |
| `needConfirm` | `boolean` | - | 延迟编辑时是否要求显式点击确认才提交候选。关闭编辑器时，来自该次编辑会话的后续输入、清空和候选选择事件会被丢弃；关闭后重新打开远程编辑器会重置初始查询，上一轮草稿的响应不会覆盖重开后的候选。 |
| `beforeCommit` | `CommitGuard<string \| null>` | - | 延迟编辑提交前的守卫，支持返回布尔值、Promise 或调用 `done`，可通过 `context.signal` 感知取消。 |
| `triggerProps` | `TriggerProps` | - | 透传给直输模式下拉候选 `Trigger` 的定位与弹层配置。 |
| `virtualListProps` | `SelectMenuProps["virtualListProps"]` | - | 候选列表虚拟滚动配置（如 `{ height, estimatedSize, buffer }`）。 |
| `disabled` | `boolean` | - | 是否禁用输入框（未显式传入时可继承 `Input.Group` / `Form`）。 |
| `readOnly` | `boolean` | - | 是否设为只读（未显式传入时可继承 `Input.Group` / `Form`）。 |
| `readPretty` | `boolean` | - | 是否启用阅读态展示（未显式传入时可继承 `Form`）。 |
| `emptyText` | `string` | - | 阅读态下值为空时的占位文本。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | `""` | 清空操作写入的值。 |
| `emptyValues` | `readonly unknown[]` | - | 视为“空值”的值集合，用于阅读态空文案与必填判断。 |
| `clearable` | `boolean` | `false` | 是否显示清空按钮。 |
| `placeholder` | `string` | - | 输入占位提示文本。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 输入框尺寸。 |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | 输入框视觉变体。 |
| `error` | `boolean` | - | 是否展示错误状态外观。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `hint` | `boolean` | `false` | 是否开启浮动占位提示样式。 |
| `loading` | `boolean` | `false` | 是否处于加载状态。 |
| `loadingMode` | `"default" \| "line"` | `"default"` | 加载指示器展示位置（行内图标或底部进度线）。 |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | - | 最大字符数限制。 |
| `showWordLimit` | `boolean` | `false` | 是否显示字数统计。 |
| `wordLength` | `(value: string) => number` | - | 自定义字符计数函数。 |
| `wordSlice` | `(value: string, maxLength: number) => string` | - | 自定义超长文本截断函数。 |
| `enterKeyHint` | `InputHTMLAttributes<HTMLInputElement>["enterKeyHint"]` | - | 移动端软键盘回车键动作提示。 |
| `ariaLabel` | `string` | - | 输入控件的可访问名称（也支持原生 `aria-label`、`aria-labelledby`、`aria-describedby`）。 |

### 渲染属性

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

### 事件回调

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

### 实例方法

通过 `ref` 获取 `AutoCompleteInstance` 实例。切换 `editMode` 后，之前保存的实例方法引用仍继续作用于当前活动控件。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦当前输入控件或弹层触发器。 |
| `blur` | `() => void` | 使当前输入控件或弹层触发器失焦。 |
| `refresh` | `() => Promise<void>` | 立即使用最新查询重新加载远程候选并替换排队中的防抖搜索（在 `onSearch` 回调内调用同样生效）。 |
