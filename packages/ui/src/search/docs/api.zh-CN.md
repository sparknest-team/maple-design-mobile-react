## Search API

从 `@maple-design/ui-react/search` 导入 `Search`、`SearchProps`、`SearchInstance` 及类型 `SearchField`、`SearchResult`。样式入口为 `@maple-design/ui-react/search/style`。`Search` 同时继承 `Input` 的常规输入与外观配置。

### 属性

切换搜索字段（`field`）后，新的查询文本写入所选字段。`SearchResult` 包含 `modelField`、`modelValue`、`model` 和去重且修剪首尾空白后的 `recentSearches`。取消搜索、禁用或卸载组件会丢弃尚未交付的搜索请求；关闭历史面板或切换搜索字段后，旧历史列表上的操作也会被丢弃。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | `undefined` | 受控查询文本。 |
| `defaultValue` | `string` | `''` | 非受控初始查询文本。 |
| `fields` | `readonly SearchField[]` | `[]` | 可切换的搜索范围字段列表（每项含 `value`、`label` 与可选 `placeholder`）。 |
| `field` | `string` | `undefined` | 受控当前激活的搜索字段 `value`。 |
| `defaultField` | `string` | - | 非受控初始激活的搜索字段 `value`。 |
| `model` | `Record<string, unknown>` | - | 关联的多字段业务查询模型对象。 |
| `selectStyle` | `CSSProperties` | - | 前置字段选择器下拉触发区的内联样式。 |
| `recentSearches` | `readonly string[]` | `[]` | 最近搜索历史词条列表。 |
| `maxSearchHistoryCount` | `number` | `5` | 历史记录展示与结果整理的最大条数上限。 |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | 搜索历史与输入交互模式（原地展开或弹层模式）。 |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | 搜索框外框圆角形态。 |
| `background` | `string` | - | 搜索栏外层容器背景色。 |
| `inputBackground` | `string` | - | 内部输入区域背景色。 |
| `label` | `string` | - | 搜索框前置文本标签，未设置 `ariaLabel` 时也可作为输入框无障碍名称回退。 |
| `placeholder` | `string` | - | 搜索输入框占位提示文本。 |
| `searchIcon` | `string` | `'search'` | 已注册的前置搜索图标名称。 |
| `showAction` | `boolean` | `false` | 是否显示右侧辅助操作按钮（取消或搜索文本操作）。 |
| `actionType` | `'cancel' \| 'search'` | `'cancel'` | 右侧默认辅助操作按钮的行为类型。 |
| `actionText` | `string` | - | 右侧辅助操作按钮的自定义文本。 |
| `searchButton` | `boolean` | `false` | 是否显示主搜索提交按钮。 |
| `buttonText` | `string` | - | 主搜索按钮文本。 |
| `buttonProps` | `ButtonProps` | - | 透传给主搜索按钮的 `Button` 属性对象。 |
| `clearable` | `boolean` | `true` | 是否允许一键清空输入内容。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | `undefined` | 清空时提交的值或工厂函数。 |
| `emptyValues` | `readonly unknown[]` | - | 字段自定义判空值列表。 |
| `disabled` | `boolean` | `undefined` | 是否禁用搜索栏及操作按钮。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `readOnly` | `boolean` | `undefined` | 是否将搜索输入设为只读。 |
| `loading` | `boolean` | `false` | 是否显示加载态并标记 `aria-busy`。 |
| `readPretty` | `boolean` | `undefined` | 是否启用纯阅读态展示。 |
| `emptyText` | `string` | `'-'` | 纯阅读态下空值的占位文案。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `() => ReactNode` | 自定义搜索框前置标签区域内容。 |
| `prefix` | `ReactNode` | 输入框内部前置自定义节点。 |
| `suffix` | `ReactNode` | 输入框内部后置自定义节点。 |
| `action` | `ReactNode` | 自定义右侧辅助操作区内容（配合 `showAction` 替换默认按钮）。 |
| `buttonIcon` | `ReactNode` | 主搜索按钮内的自定义图标节点。 |
| `buttonContent` | `ReactNode` | 主搜索按钮内的完整自定义内容。 |
| `loadingIcon` | `ReactNode` | 自定义加载态指示图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮内容。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 查询文本请求更新时触发，接收建议的新值。 |
| `onFieldChange` | `(field: string) => void` | 切换搜索范围字段时触发。 |
| `onModelChange` | `(model: Record<string, unknown>) => void` | 关联业务模型对象更新时触发。 |
| `onInput` | `(value: string, event: Event) => void` | 用户键入文本时实时触发。 |
| `onChange` | `(value: string \| null, event: Event) => void` | 查询值提交变化时触发。 |
| `onCommit` | `(value: string \| null, event: Event) => void` | 编辑确认提交时触发。 |
| `onSearch` | `(result: SearchResult, event: Event) => void` | 本次更新提交完成后触发，接收基于当前已接受值生成的 `SearchResult` 与原始事件。 |
| `onCancel` | `(event: Event) => void` | 点击取消操作或取消历史弹层时触发。 |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | 点击清空按钮时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 搜索输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 搜索输入框失去焦点时触发。 |

### 实例方法

通过 `ref` 获取 `SearchInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦搜索输入框；历史弹层处于打开状态时自动聚焦弹层内的输入框。 |
| `blur` | `() => void` | 使当前活动输入框（含正在执行关闭动画的弹层输入框）失去焦点。 |
