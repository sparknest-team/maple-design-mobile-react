## Cascader API

从 `@maple-design/ui-react/cascader` 导入 `Cascader`、`CascaderPanel`（或 `Cascader.CascaderPanel`）及对应类型。按需样式入口为 `@maple-design/ui-react/cascader/style`。

在直接编辑（`editMode="direct"`）的可搜索字段中，打开层级面板后可在搜索框按 `Enter` 展开当前分支或选择当前末级项，按 `↓` 可将焦点移入面板；在面板内按 `Esc` 关闭后焦点会返回字段（若关闭回调已将焦点移向其他控件则保留新焦点，可通过 `triggerProps.escToClose` 和 `triggerProps.restoreFocus` 分别关闭 `Esc` 关闭和焦点恢复）。

外层原生 `fieldset` 禁用时会立即关闭直输菜单（包括挂载在字段组外的弹层），并在直输和弹层编辑模式下同时中止远程根候选请求、丢弃尚未完成的 `loadMore` 结果；禁用期间调用 `refresh()` 不会发出请求，首个 `legend` 内的字段遵循原生例外仍可交互。弹层中的**清空搜索**操作会保留已选路径、将焦点交回搜索框，并在远程模式下以空查询替换排队中的搜索词。

### Cascader 数据与选择属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `CascaderModel \| null` | - | 受控选择值（单选值、路径数组或多选路径集合，支持字符串、数字或按值字段标识的对象）。 |
| `defaultValue` | `CascaderModel \| null` | `""` / `[]` | 非受控初始选择值（多选默认为 `[]`，单选路径模式默认为 `undefined`，常规单选默认为 `""`）。 |
| `options` | `readonly CascaderOption[] \| CascaderOptionsLoader` | `[]` | 树形选项数组，或接收 `(query, { signal })` 的根候选加载函数。选项支持 `label`、`value`、`children`、`disabled`、`isLeaf`、`render`、`tagProps`。 |
| `fieldNames` | `CascaderFieldNames` | - | 自定义选项对象中 `label`、`value`、`children`、`disabled`、`isLeaf`、`render`、`tagProps` 的键名映射。 |
| `pathMode` | `boolean` | `false` | 是否以从根到所选节点的完整路径数组形式读写模型值（多选时保存多条路径数组）。 |
| `multiple` | `boolean` | `false` | 是否开启多选模式。 |
| `checkStrictly` | `boolean` | `false` | 父子节点是否严格独立选择、不关联联动。 |
| `loadMore` | `(option: CascaderOptionInfo, done: (children?: CascaderOption[]) => void) => void` | - | 动态加载下一级分支：成功时将子项传入 `done(children)`，调用无参 `done()` 结束等待并允许后续重试。方向键触发加载且加载完成时焦点仍停在该分支（或按过 `Enter`/空格）会自动移向首个可用子项；同步抛错通过所属浏览器窗口报告并停止等待（抛错前已传入 `done` 的子项仍有效）；复用 `options` 数组替换节点重渲染后会丢弃旧节点的返回结果。 |
| `expandTrigger` | `"click" \| "hover"` | `"click"` | 展开下一级分支的交互方式（`"hover"` 仅由实际渲染在该选项内的内容触发）。 |
| `expandChild` | `boolean` | `false` | 在列面板中选中或展开分支时是否自动继续展开其子级分支。 |
| `fallbackOption` | `boolean \| ((value: CascaderValue \| CascaderValue[]) => { value: unknown; label: string })` | `true` | 为当前选项树中缺失的已保存值提供回显标签或自定义回退项。 |
| `clearable` | `boolean` | `false` | 是否显示清空按钮。多选清空会保留禁用的已选路径（含清空回调执行期间刚被禁用的路径）；弹层模式会保留清空回调内同步写入的新草稿。 |
| `emptyValue` | `FieldValue \| (() => FieldValue)` | - | 清空操作写入的值；直输模式下若该函数同步替换选值、禁用或卸载字段，本次清空取消。 |
| `emptyValues` | `readonly unknown[]` | - | 视为“未选择空值”的值列表，用于阅读态空文案与表单必填校验。 |

### Cascader 搜索、弹层与外观属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `editMode` | `"direct" \| "popup"` | `"popup"` | 编辑交互模式：默认使用移动端弹出编辑器，设为 `"direct"` 使用锚定下拉面板。 |
| `needConfirm` | `boolean` | - | 延迟编辑时是否需要显式确认才提交（多选延迟编辑默认需要确认；连续选择与移除始终基于最新草稿）。 |
| `beforeCommit` | `CommitGuard<FieldValue>` | - | 延迟编辑提交前的守卫，接收 `{ value, previousValue }`、`done` 与 `{ signal, event }`，可允许或阻止保存草稿。 |
| `open` | `boolean` | - | 受控控制下拉面板或弹出编辑器的打开状态。关闭请求发出后旧列和搜索结果不再响应激活；若父组件保持受控打开，后续仍可正常交互。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始打开状态。 |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | 直排模式下设为 `"icon"` 可将指针点击打开区域限制在右侧图标。 |
| `filterable` | `boolean` | - | 是否启用搜索过滤（多选默认可搜索）。 |
| `inputValue` | `string` | - | 受控搜索输入词。 |
| `defaultInputValue` | `string` | `""` | 非受控初始搜索输入词。 |
| `searchDelay` | `number` | `500` | 搜索通知与远程查询防抖延迟（毫秒，须为有限非负数，非法值在开发环境发出警告）。 |
| `searchFields` | `readonly ("label" \| "value")[]` | `["label"]` | 搜索时在路径节点上匹配的字段。直输单选搜索中，方向键跳过禁用项移动高亮，`Enter` 选中最后高亮的路径。 |
| `caseSensitive` | `boolean` | `false` | 本地搜索匹配是否区分大小写。 |
| `filterOption` | `(query: string, option: CascaderOption) => boolean` | - | 自定义路径节点搜索匹配谓词。 |
| `searchOptionOnlyLabel` | `boolean` | `false` | 搜索结果列表中是否仅展示命中的末级节点自身标签而非完整路径。 |
| `formatLabel` | `(path: CascaderOption[]) => string` | - | 根据原始已选节点路径格式化字段回显文本。 |
| `triggerProps` | `Partial<TriggerProps>` | - | 直排下拉菜单的 `Trigger` 定位与交互配置（可用 `CascaderTriggerOptions` 约束类型）。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 弹层挂载容器；显式指定时（含 `false`）优先于 `triggerProps.popupContainer`。 |
| `autoFitPopupWidth` | `boolean` | `false` | 直排下拉面板宽度是否跟随触发字段（`triggerProps.autoFitPopupWidth` 可覆盖）。 |
| `unmountOnClose` | `boolean` | `false` | 关闭后是否卸载直排弹层内容（`triggerProps.unmountOnClose` 可覆盖）。 |
| `virtualListProps` | `ListVirtualListProps<CascaderOptionInfo>` | - | 为长列及搜索列表启用虚拟滚动配置。 |
| `showTags` | `boolean` | `true` | 多选时是否以标签形式展示已选项。 |
| `maxTagCount` | `number` | `0` | 最多展示的多选标签数（非负整数，`0` 表示不限制，非法值在开发环境告警）。 |
| `tagNowrap` | `boolean` | `false` | 多选标签是否单行不换行展示。 |
| `separator` | `string` | `" / "` | 路径层级或文本展示的分隔符。 |
| `disabled` | `boolean` | - | 是否禁用字段。 |
| `readOnly` | `boolean` | - | 是否将字段设为只读。 |
| `readPretty` | `boolean` | - | 是否以阅读态渲染字段。 |
| `emptyText` | `string` | - | 阅读态下值为空时的占位文本。 |
| `placeholder` | `string` | - | 未选择时的占位提示语。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 字段尺寸。 |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | 字段边框与底色变体。 |
| `hint` | `boolean` | `false` | 是否使用浮动提示标签样式。 |
| `line` | `boolean` | `true` | 是否展示底部指示线。 |
| `error` | `boolean` | - | 是否显示错误状态外观。 |
| `loading` | `boolean` | `false` | 是否显示加载状态。 |
| `loadingMode` | `"default" \| "line"` | `"default"` | 加载指示器模式。 |
| `textAlign` | `"left" \| "center" \| "right"` | - | 字段回显文本对齐方式。 |
| `textColor` | `string` | - | 字段文字颜色。 |
| `focusColor` | `string` | - | 聚焦态主题颜色。 |
| `blurColor` | `string` | - | 失焦态边框/指示颜色。 |

### Cascader 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(data: CascaderOptionInfo) => ReactNode` | 自定义面板中单个级联选项的渲染内容。 |
| `empty` | `ReactNode` | 无可选项或无搜索结果时的自定义空状态节点。 |
| `renderRead` | `(scope: { value: FieldValue; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |
| `renderSelected` | `() => ReactNode` | 自定义直排字段内部已选值区域的渲染。 |
| `renderLabel` | `(item: CascaderTagItem) => ReactNode` | 自定义多选标签项内部内容。 |
| `prefix` | `ReactNode` | 字段前置装饰节点。 |
| `suffix` | `ReactNode` | 字段后置装饰节点。 |
| `loadingIcon` | `ReactNode` | 自定义行内加载图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数，需透传 `scope.buttonProps`。 |
| `renderArrowIcon` | `(scope: { focus: boolean; menuOpen: boolean }) => ReactNode` | 自定义下拉箭头图标。 |
| `renderSearchIcon` | `() => ReactNode` | 自定义搜索状态图标。 |

### Cascader 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: FieldValue) => void` | 已提交的选择值变更时触发。直接编辑模式下，若选择回调内主动关闭并重新打开列表，新打开的列表保持展开并保留当次搜索词。 |
| `onChange` | `(value: FieldValue) => void` | 已提交的选择值变更时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 面板或弹出编辑器打开状态请求变更时触发。 |
| `onInputValueChange` | `(value: string) => void` | 搜索框输入文本实时变化时触发。 |
| `onSearch` | `(value: string) => void` | 防抖后的搜索词提交查询时触发。 |
| `onLoadError` | `(error: unknown) => void` | 远程根候选加载函数抛出异常或拒绝时触发。 |
| `onClear` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击清空按钮时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLElement>) => void` | 按键按下时触发。直输搜索中若 `Enter` 回调移除/禁用了当前高亮项或重新打开了菜单，再次按 `Enter` 可从当前结果中选择。 |
| `onFocus` | `(event: FocusEvent<HTMLElement>) => void` | 字段获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | 字段失去焦点时触发。 |

### Cascader 实例方法

通过 `ref` 获取 `CascaderExpose`（`CascaderInstance`）实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦当前级联字段控件。 |
| `blur` | `() => void` | 使当前级联字段控件失焦。 |
| `refresh` | `() => Promise<void>` | 异步重新触发远程根级选项加载。 |

### CascaderPanel 属性

可通过具名导出的 `CascaderPanel` 或 `Cascader.CascaderPanel` 独立内嵌渲染级联列面板。虚拟列键盘导航会在目标选项挂载就绪后自动移动焦点；等待期间若焦点已移往其他控件或发生了新的指针交互，待执行的旧焦点移动会自动取消。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `options` | `readonly CascaderOption[]` | `[]` | 级联树形选项数组。 |
| `value` | `CascaderModel` | - | 受控选择值。 |
| `defaultValue` | `CascaderModel` | `""` / `[]` | 非受控初始选择值。 |
| `multiple` | `boolean` | `false` | 是否开启多选模式。 |
| `pathMode` | `boolean` | `false` | 是否以路径数组形式读写值。 |
| `checkStrictly` | `boolean` | `false` | 父子节点是否独立选择。 |
| `expandTrigger` | `"click" \| "hover"` | `"click"` | 分支展开触发方式。 |
| `expandChild` | `boolean` | `false` | 是否自动展开下一级子分支。 |
| `fieldNames` | `CascaderFieldNames` | - | 自定义选项字段映射。 |
| `loadMore` | `(option: CascaderOptionInfo, done: (children?: CascaderOption[]) => void) => void` | - | 动态加载子级选项函数。 |
| `virtualListProps` | `ListVirtualListProps<CascaderOptionInfo>` | - | 长列虚拟滚动配置。 |

### CascaderPanel 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(data: CascaderOptionInfo) => ReactNode` | 自定义单个选项节点渲染内容。 |
| `empty` | `ReactNode` | 无数据时的自定义空态内容。 |

### CascaderPanel 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: CascaderModel) => void` | 面板选择值更新时直接触发。 |
| `onChange` | `(value: CascaderModel) => void` | 面板选择值更新时直接触发。 |

### CascaderPanel 实例引用

`ref` 转发至 `CascaderPanel` 根部原生 `HTMLDivElement`。
