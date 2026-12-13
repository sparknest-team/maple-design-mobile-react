## InputTag API

从 `@maple-design/ui-react/input-tag` 导入 `InputTag`、`InputTagProps` 和 `InputTagInstance`。样式入口为 `@maple-design/ui-react/input-tag/style`。

禁用外层原生 `fieldset` 时会立即取消排队中与进行中的异步候选搜索，且旧候选不再允许选中。在候选列表中连续按方向键始终基于最新高亮项移动并跳过禁用项；候选列表关闭后，随后到达的 `Enter` 或点击不会误选旧候选。弹层编辑（`editMode="popup"`）中按键导航时候选列表自动滚动，展开候选期间也可直接确认已选标签；连续移除多个重复标签时按各自点击的出现位置精确移除；取消编辑弹层后会丢弃已排队的输入、粘贴、按键及选择、移除与清空操作。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `InputTagValue` | - | 受控标签值（支持字符串、数字或标签对象，多选模式下为数组）。 |
| `defaultValue` | `InputTagValue` | `[]` / `null` | 非受控初始标签值（`multiple` 为 `true` 时默认 `[]`，单选时默认 `null`）。 |
| `multiple` | `boolean` | `true` | 是否开启多标签数组模式。 |
| `inputValue` | `string` | - | 受控控制搜索或新建标签的当前输入文本。 |
| `defaultInputValue` | `string` | `""` | 非受控初始输入文本。 |
| `retainInputValue` | `boolean \| { create?: boolean; blur?: boolean }` | `false` | 控制创建标签后或失焦时是否保留当前输入文本。 |
| `uniqueValue` | `boolean` | `false` | 是否禁止添加重复值的标签。 |
| `maxTagCount` | `number` | - | 最多直接展示的标签数量（仅折叠视觉显示，不限制模型数组长度）。 |
| `tagNowrap` | `boolean` | `false` | 已选标签是否单行不换行展示。 |
| `options` | `readonly InputTagOption[] \| TagOptionsLoader` | - | 本地候选项数组，或接收 `(query, { signal })` 的异步候选加载函数。 |
| `minSearchLength` | `number` | `1` | 触发候选搜索所需的最小输入字符长度。 |
| `searchDelay` | `number` | `250` | 触发候选搜索的防抖延迟（毫秒）。 |
| `autoCommitSingle` | `boolean` | `false` | 搜索结果仅剩唯一可用候选项时是否自动选中提交。 |
| `fieldNames` | `InputTagFieldNames` | - | 映射候选对象中的自定义字段键名。 |
| `cachedOptions` | `ReadonlyMap<TagValue, TagData> \| readonly [TagValue, TagData][]` | - | 外部提供的已选标签元数据缓存，用于回显不在当前 `options` 中的标签。 |
| `fallbackOption` | `(value: TagValue) => TagData` | - | 未命中 `options` 与缓存时的回退标签构造器。 |
| `formatLabel` | `(data: TagData) => string` | - | 格式化已选标签纯文本的回调函数。 |
| `clearable` | `boolean` | `false` | 是否显示清空按钮。 |
| `emptyValue` | `InputTagValue \| (() => InputTagValue)` | - | 清空操作写入的值（支持函数计算）。 |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, ""]` | 判定为空值的集合。 |
| `editMode` | `"direct" \| "popup"` | `"direct"` | 编辑模式：`"direct"` 原地编辑，`"popup"` 弹层编辑草稿并在确认后发布。 |
| `open` | `boolean` | - | 受控控制弹层编辑器显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控弹层编辑器初始显隐状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 弹层编辑器挂载目标容器。 |
| `beforeCommit` | `CommitGuard<InputTagValue>` | - | 弹层提交守卫，接收 `{ value, previousValue }`、`done` 和取消 `signal`，支持同步返回、Promise 或调用 `done`。 |
| `readPretty` | `boolean` | - | 是否切换为只读阅读态展示。 |
| `emptyText` | `string` | `"-"` | 阅读态下无已选标签时的占位文案。 |
| `disabled` | `boolean` | - | 是否禁用组件。 |
| `readOnly` | `boolean` | - | 是否设为只读。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 字段尺寸。 |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | 字段外观变体。 |
| `hint` | `boolean` | `true` | 是否开启浮动提示标签。 |
| `error` | `boolean` | - | 是否呈现错误状态外观。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `loading` | `boolean` | `false` | 是否显示加载状态。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `(data: TagData) => ReactNode` | 自定义已选标签项内部渲染内容。 |
| `renderRead` | `(scope: { value: InputTagValue; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |
| `prefix` | `ReactNode` | 字段前置装饰内容。 |
| `suffix` | `ReactNode` | 字段后置装饰内容。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数，需透传 `scope.buttonProps`。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: InputTagValue) => void` | 已提交标签模型值变化时触发。 |
| `onChange` | `(value: InputTagValue, event: Event) => void` | 已提交标签模型值变化时触发，同时附带原生事件。 |
| `onInputValueChange` | `(text: string, event: Event) => void` | 搜索或新建输入文本变化时触发。 |
| `onPressEnter` | `(text: string, event: KeyboardEvent) => void` | 在输入框按下 `Enter` 确认输入时触发。 |
| `onRemove` | `(value: TagValue \| undefined, event: Event) => void` | 移除某个已选标签时触发。 |
| `onSelect` | `(value: TagValue, option: TagCandidate) => void` | 从候选列表中选中某项时触发。 |
| `onSearch` | `(query: string) => void` | 防抖后触发候选查询时调用。 |
| `onLoadError` | `(error: unknown) => void` | 异步 `options` 加载失败时触发。 |
| `onClear` | `(event: Event) => void` | 点击清空按钮时触发；若清空回调同步替换选值、锁定或卸载字段，当次清空取消。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 按键按下时触发；若候选列表在按键或确认回调内同步更新，同键候选使用最新记录，若原高亮项被移除，再按一次 `Enter` 可选择当前候选。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐请求变化时触发。 |

### 实例方法

通过 `ref` 获取 `InputTagInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦内部输入框；在延迟编辑弹层收起模式下会请求打开编辑器。 |
| `blur` | `() => void` | 使内部输入框失焦。 |
| `inputRef` | `readonly HTMLInputElement \| undefined` | 读取当前已挂载的原生 `<input>` 元素引用。 |
