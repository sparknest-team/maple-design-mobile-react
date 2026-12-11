## Select API

从 `@maple-design/ui-react/select` 导入 `Select`（含 `Select.Option`、`Select.OptGroup`）、具名子组件 `Option`、`Optgroup` 及 `SelectProps`、`SelectInstance`、`SelectTriggerOptions`、`OptionProps`、`OptgroupProps` 类型。按需加载样式时导入 `@maple-design/ui-react/select/style`。

### Select 值与编辑属性

单选弹层即时提交时，提交守卫允许清空后会保存空值，必填字段会在弹层关闭后显示校验提示。原生 `fieldset` 禁用时会关闭直输 `Select` 的菜单（即使菜单挂载在字段组外），首个 `legend` 内的 `Select` 仍可操作；直输和弹层编辑都会取消排队中的查询并中止尚未完成的选项请求，字段组禁用期间调用 `refresh()` 不会发出请求。直输模式下，组合框和自定义触发器接收传入的 `aria-activedescendant`：JavaScript 调用方可传 `null` 清除该属性并保留与列表的关联，省略该属性或传入 `undefined` 时恢复跟踪内置列表中的活动选项。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `SelectValue` | `undefined` | 受控选中值（数字与字符串保留各自标识，对象按 `fieldNames.value` 指定的键匹配）。 |
| `defaultValue` | `SelectValue` | 单选 `''`，多选 `[]` | 非受控初始选中值。 |
| `multiple` | `boolean` | `false` | 是否启用多选模式（多选使用数组值且默认开启搜索过滤）。 |
| `editMode` | `'popup' \| 'direct'` | `'popup'` | 编辑交互方式：默认使用移动端 `'popup'` 选择弹层，设为 `'direct'` 打开锚定下拉列表。 |
| `needConfirm` | `boolean` | 单选 `false`，多选 `true` | 弹层延迟编辑模式下是否需点击确认才提交；清空后新增选项时根据最新草稿检查选择上限。 |
| `beforeCommit` | `BeforeFieldCommit<SelectValue>` | - | 提交前异步守卫，接收 `({ value, previousValue }, done, { signal, event })`（`event` 为发起提交的选项激活、清空或确认事件）；可返回布尔值、Promise 或调用 `done`，未通过时保留已提交的值。 |
| `open` | `boolean` | `undefined` | 受控控制下拉列表或弹层编辑器显隐；直接编辑时关闭请求会立即停止旧候选响应，若父组件保持受控列表打开则后续仍可正常选择。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始展开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 指针点击展开区域：整个字段或仅右侧图标按钮。 |
| `disabled` | `boolean` | `undefined` | 禁用字段交互（未指定时继承外层分组与表单）。 |
| `readOnly` | `boolean` | `undefined` | 设为只读状态（未指定时继承外层分组与表单）。 |
| `readPretty` | `boolean` | `undefined` | 启用纯阅读态展示。 |
| `emptyText` | `string` | `'-'` | 纯阅读态下空值的占位文案。 |
| `clearable` | `boolean` | `true` | 是否允许清除已选值；多选清除时保留禁用的已选项（包括清空回调执行期间被动态禁用的项），弹层清空回调同步更新草稿时保留新草稿。 |
| `emptyValue` | `SelectEmptyValue` | `undefined` | 指定清空后的输出值或工厂函数；直输模式下若工厂函数同步替换选值、锁定或卸载字段则取消本次清除；多选的无效标量清除值回退为 `[]` 并在开发环境发出提示。 |
| `emptyValues` | `readonly unknown[]` | - | 指定判定为未选中的空值列表。 |

### Select 选项、搜索与弹层属性

可搜索的弹层提供**清空搜索**按钮：清空后焦点回到搜索框并保留已选值；远程加载时，空查询会替换等待发送的搜索词。列表更新后，若当前高亮项被移除或禁用，首个可用选项会自动高亮并滚入视口；若当前高亮项仍可用，`Select` 会保留该高亮并在用户手动操作列表前确保它可见。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `options` | `readonly SelectOption[] \| SelectOptionsLoader` | `undefined` | 基础值、选项对象（含 `value`、`label`、`disabled`、`tagProps`、`render(selected)`）或分组（`isGroup: true`、`label`、`options`）数组；也可传接收 `(query, { signal })` 并返回数组或 Promise 的加载函数。 |
| `fieldNames` | `SelectFieldNames` | - | 将 `value`、`label`、`disabled`、`tagProps`、`render` 映射到业务选项对象的键名。 |
| `filterable` | `boolean \| { retainInputValue?: boolean }` | 单选 `false`，多选 `true` | 是否开启搜索；多选选中或关闭编辑器时默认清空搜索词，传入 `{ retainInputValue: true }` 可保留搜索词（单选关闭时仍展示所选项标签）。 |
| `inputValue` | `string` | `undefined` | 受控搜索词文本。 |
| `defaultInputValue` | `string` | `''` | 非受控初始搜索词文本。 |
| `filterOption` | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | 静态数组 `true`，加载函数 `false` | 本地候选过滤开关或自定义断言函数。 |
| `caseSensitive` | `boolean` | `false` | 内置本地过滤是否区分大小写。 |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | 内置本地搜索匹配的字段列表（加入 `'value'` 可同时匹配选项值）。 |
| `searchDelay` | `number` | `500` | 搜索通知与加载查询的防抖毫秒数（须为有限非负数，非法值在开发环境发出警告）。 |
| `creatable` | `boolean` | `false` | 是否允许根据当前搜索词创建自定义选项。 |
| `fallbackOption` | `boolean \| ((value: SelectOptionValue) => SelectOptionData)` | `true` | 当前选项列表缺少已选值时保留上次标签，也可传入函数返回完整回退选项记录。 |
| `showExtraOptions` | `boolean` | `true` | 是否在候选菜单列表中展示创建项与回退项。 |
| `formatLabel` | `(data: SelectOptionData) => string` | - | 自定义已选项的纯文本格式化函数。 |
| `limit` | `number` | `0` | 多选最大可选数量（非负整数，`0` 表示不限制，非法值在开发环境发出警告）。 |
| `showTags` | `boolean` | `true` | 多选已选项是否以 `Tag` 标签渲染；设为 `false` 时以分隔文本展示。 |
| `maxTagCount` | `number` | `0` | 最多可见的多选标签数量（非负整数，`0` 表示不限制，非法值在开发环境发出警告）。 |
| `tagNowrap` | `boolean` | `false` | 多选标签是否强制单行横向滚动展示。 |
| `separator` | `string` | `','` | `showTags={false}` 或纯文本摘要中的多选分隔符。 |
| `defaultActiveFirstOption` | `boolean` | `true` | 打开列表且无已选高亮项时是否默认高亮首个可用候选项。 |
| `virtualListProps` | `ListVirtualListProps<OptionEntry>` | - | 选项菜单虚拟滚动列表配置。 |
| `scrollbar` | `boolean \| ListScrollbarProps` | `true` | 普通选项列表的滚动条配置（传 `false` 使用原生滚动）。 |
| `showHeaderOnEmpty` | `boolean` | `false` | 候选结果为空时是否仍保留菜单 `header`。 |
| `showFooterOnEmpty` | `boolean` | `false` | 候选结果为空时是否仍保留菜单 `footer`。 |
| `triggerProps` | `SelectTriggerOptions \| Partial<TriggerProps>` | - | 直排下拉菜单的 `Trigger` 配置（显隐与禁用由 `Select` 管理）。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 挂载容器；顶层显式传入的 `popupContainer`（含 `false`）优先于 `triggerProps.popupContainer`。 |
| `autoFitPopupWidth` | `boolean` | `true` | 直排下拉菜单是否与字段等宽（`triggerProps.autoFitPopupWidth` 优先于顶层值）。 |
| `unmountOnClose` | `boolean` | `false` | 关闭直排菜单后是否销毁内容（`triggerProps.unmountOnClose` 优先于顶层值）。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 字段尺寸档位。 |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | 字段边框与底色变体。 |
| `placeholder` | `string` | - | 未选择时的占位提示文案。 |
| `hint` | `boolean` | `false` | 是否启用浮动标签提示动画。 |
| `line` | `boolean` | `true` | `standard` 变体下是否显示底部线条。 |
| `error` | `boolean` | `undefined` | 是否展示错误校验态。 |
| `textAlign` | `'left' \| 'center' \| 'right'` | - | 字段内容文本物理对齐方式。 |
| `textColor` | `string` | - | 自定义字段文字颜色。 |
| `focusColor` | `string` | - | 自定义字段聚焦高亮色。 |
| `blurColor` | `string` | - | 自定义字段未聚焦边框或线条颜色。 |
| `loading` | `boolean` | `false` | 是否处于加载中（暂停选择、清空、标签移除与确认）。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载反馈样式：旋转图标或底部加载线。 |

### Select 渲染属性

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

### Select 事件回调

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

### Select 实例方法

通过 `ref` 获取 `SelectInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 直排模式聚焦输入框或触发按钮；弹层模式关闭时聚焦触发入口，打开时聚焦弹层编辑器。 |
| `blur` | `() => void` | 移出当前字段或弹层编辑器的焦点。 |
| `refresh` | `() => Promise<void>` | 重新加载由函数提供的远程选项（外层原生 `fieldset` 禁用期间不发起请求）。 |

### Select.Option 属性

声明式 `Select.Option`（或具名导出的 `Option`）用于声明单个候选项；行仍按 JSX 声明顺序展示，而数字 `index` 可跨分组指定键盘上下键导航顺序。`ref`（类型 `OptionInstance`）指向 `HTMLLIElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `SelectOptionValue` | `undefined` | 选项值；省略时回退取 `label` 或子节点纯文本。 |
| `label` | `string` | - | 用于搜索过滤与选中后回显的纯文本标签。 |
| `disabled` | `boolean` | `false` | 是否禁用该选项（禁止选择与多选标签移除）。 |
| `tagProps` | `SelectOptionTagProps` | - | 该项在多选已选区域渲染为 `Tag` 时的附加属性。 |
| `index` | `number` | - | 显式指定键盘导航排序序号（支持跨 `OptGroup` 排序）。 |

### Select.Option 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { selected: boolean }) => ReactNode)` | 自定义选项主体内容或基于选中态渲染的函数。 |
| `icon` | `ReactNode` | 选项前置图标节点。 |
| `suffix` | `ReactNode` | 选项尾部附加节点。 |

### Select.OptGroup 属性

声明式 `Select.OptGroup`（或具名导出的 `Optgroup`）用于组织分组选项。`ref`（类型 `OptgroupInstance`）指向 `HTMLLIElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | - | 分组纯文本标题。 |

### Select.OptGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | 自定义分组标题节点内容。 |
| `children` | `ReactNode` | 分组下包含的 `Select.Option` 子组件列表。 |
