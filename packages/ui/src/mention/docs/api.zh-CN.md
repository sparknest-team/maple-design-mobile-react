## Mention API

从 `@maple-design/ui-react/mention` 导入 `Mention`、`MentionProps` 和 `MentionInstance`。样式入口为 `@maple-design/ui-react/mention/style`。

外层原生 `fieldset` 禁用时会关闭直输和弹层候选，并取消排队或正在执行的异步候选请求（直输模式下保留已输入文本）；禁用期间调用 `refresh()` 不会发出请求，首个 `legend` 内的字段遵循原生例外仍可交互。按 `Escape` 关闭候选列表时保留当前已编辑文本，且后续键盘或指针操作仅允许提交隶属当前查询的候选项。在弹层编辑（`editMode="popup"`）中，候选列表展示在输入框下方，候选展开期间可直接确认保存草稿；取消弹层编辑后，已排队的文本操作不会触发搜索或改写草稿，紧随其后的按键或点击也不会选中旧候选。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | 受控提及完整文本值。 |
| `defaultValue` | `string` | `""` | 非受控初始提及文本值。 |
| `type` | `"input" \| "textarea"` | `"input"` | 底层文本控件形态（单行输入框或多行文本域）。 |
| `prefix` | `string \| string[]` | `"@"` | 触发提及查询的前缀字符或前缀字符数组。 |
| `split` | `string` | `" "` | 提及词与后续文本之间的分隔符。 |
| `atomic` | `boolean` | `false` | 是否将提及项作为不可局部拆分的原子标记（atomic token）插入与编辑。 |
| `fallbackOption` | `(value: MentionTokenValue) => { label?: string } \| null \| undefined` | - | `atomic` 模式下当某标识对应的候选标签不在当前选项或缓存中时，按原始标识提供回退显示名称。 |
| `options` | `readonly OptionEntry[] \| MentionOptionsLoader` | - | 本地候选数组，或接收 `(query, { signal })` 的异步候选加载函数。 |
| `minSearchLength` | `number` | `0` | 触发候选查询所需的最小输入字符长度（非负整数）。 |
| `searchDelay` | `number` | `0` | 触发候选查询的防抖延迟（毫秒，有限非负数）。 |
| `autoCommitSingle` | `boolean` | `false` | 当查询仅剩唯一可用候选且光标仍处在该次查询位置时是否自动插入。 |
| `editMode` | `"direct" \| "popup"` | `"direct"` | 编辑模式：原地直输或弹出延迟编辑层。 |
| `open` | `boolean` | - | 受控控制延迟编辑弹层显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控延迟编辑弹层初始显隐。 |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | 弹层编辑触发打开的点击目标区域。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 弹层挂载目标容器。 |
| `beforeCommit` | `CommitGuard<string \| null>` | - | 延迟编辑提交守卫，可返回布尔值、Promise 或调用 `done`，通过 `context.signal` 取消异步工作。 |
| `clearable` | `boolean` | `false` | 是否显示清空按钮。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | - | 清空操作写入的值。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的列表。 |
| `disabled` | `boolean` | - | 是否禁用字段。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 字段尺寸；省略时继承 `InputGroup` 或表单尺寸。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 字段表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `error` | `boolean` | - | 是否显式呈现错误状态；省略时继承表单校验状态。 |
| `readOnly` | `boolean` | - | 是否设为只读。 |
| `readPretty` | `boolean` | - | 是否启用只读阅读态展示。 |
| `emptyText` | `string` | - | 阅读态下值为空时的占位文本。 |
| `loading` | `boolean` | `false` | 是否显示加载状态。 |
| `placeholder` | `string` | - | 输入占位提示文本。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(info: OptionInfo) => ReactNode` | 自定义单个提及候选行的渲染内容。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |
| `leading` | `ReactNode` | 字段前置装饰内容。 |
| `suffix` | `ReactNode` | 字段后置装饰内容。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数，需透传 `scope.buttonProps`。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 提及文本更新或清空后触发。 |
| `onChange` | `(value: string \| null) => void` | 提及文本更新或清空后触发。 |
| `onSearch` | `(text: string, prefix: string) => void` | 触发提及查询时调用，传入当前查询词与命中的前缀符。 |
| `onSelect` | `(value: string \| number) => void` | 选中并插入某个提及候选项时触发，接收候选值。 |
| `onLoadError` | `(error: unknown) => void` | 远程候选加载失败时触发；若 `onLoadError` 自身抛错或返回被拒绝的 Promise，该异常会与候选请求分离独立报告，候选请求仍可继续重试。 |
| `onClear` | `(event: Event) => void` | 点击清空按钮清空文本时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | 按键按下时触发。按 `Enter` 时若回调同步更新了候选列表，会读取原高亮候选项的最新记录；若原候选被移除或更新后高亮变为另一项，需再次按 `Enter` 才会从新列表选中；输入法组词（IME）期间，`Enter` 保留原生组词确认行为。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | 输入控件获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | 输入控件失去焦点时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐请求变化时触发。 |

### 实例方法

通过 `ref` 获取 `MentionInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦输入控件（延迟编辑弹层收起时会请求打开编辑器）。 |
| `blur` | `() => void` | 使当前输入控件失焦。 |
| `refresh` | `() => Promise<void>` | 重新加载最近一次提及查询的远程候选（候选列表已关闭后同样可调用重试）。 |
