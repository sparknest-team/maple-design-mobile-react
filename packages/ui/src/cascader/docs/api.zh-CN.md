## API

从 `@maple-design/ui-react/cascader` 导入 `Cascader`、`CascaderPanel`（或 `Cascader.CascaderPanel`）及对应类型。按需样式入口为 `@maple-design/ui-react/cascader/style`。

在直接编辑（`editMode="direct"`）的可搜索字段中，打开层级面板后可在搜索框按 `Enter` 展开当前分支或选择当前末级项，按 `↓` 可将焦点移入面板；在面板内按 `Esc` 关闭后焦点会返回字段（若关闭回调已将焦点移向其他控件则保留新焦点，可通过 `triggerProps.escToClose` 和 `triggerProps.restoreFocus` 分别关闭 `Esc` 关闭和焦点恢复）。

外层原生 `fieldset` 禁用时会立即关闭直输菜单（包括挂载在字段组外的弹层），并在直输和弹层编辑模式下同时中止远程根候选请求、丢弃尚未完成的 `loadMore` 结果；禁用期间调用 `refresh()` 不会发出请求，首个 `legend` 内的字段遵循原生例外仍可交互。弹层中的**清空搜索**操作会保留已选路径、将焦点交回搜索框，并在远程模式下以空查询替换排队中的搜索词。

### Cascader Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控选择值（单选值、路径数组或多选路径集合，支持字符串、数字或按值字段标识的对象）。 | `CascaderModel \| null` | - |
| `defaultValue` | 非受控初始选择值（多选默认为 `[]`，单选路径模式默认为 `undefined`，常规单选默认为 `""`）。 | `CascaderModel \| null` | `""` / `[]` |
| `options` | 树形选项数组，或接收 `(query, { signal })` 的根候选加载函数。选项支持 `label`、`value`、`children`、`disabled`、`isLeaf`、`render`、`tagProps`。 | `readonly CascaderOption[] \| CascaderOptionsLoader` | `[]` |
| `fieldNames` | 自定义选项对象中 `label`、`value`、`children`、`disabled`、`isLeaf`、`render`、`tagProps` 的键名映射。 | `CascaderFieldNames` | - |
| `pathMode` | 是否以从根到所选节点的完整路径数组形式读写模型值（多选时保存多条路径数组）。 | `boolean` | `false` |
| `multiple` | 是否开启多选模式。 | `boolean` | `false` |
| `checkStrictly` | 父子节点是否严格独立选择、不关联联动。 | `boolean` | `false` |
| `loadMore` | 动态加载下一级分支：成功时将子项传入 `done(children)`，调用无参 `done()` 结束等待并允许后续重试。方向键触发加载且加载完成时焦点仍停在该分支（或按过 `Enter`/空格）会自动移向首个可用子项；同步抛错通过所属浏览器窗口报告并停止等待（抛错前已传入 `done` 的子项仍有效）；复用 `options` 数组替换节点重渲染后会丢弃旧节点的返回结果。 | `(option: CascaderOptionInfo, done: (children?: CascaderOption[]) => void) => void` | - |
| `expandTrigger` | 展开下一级分支的交互方式（`"hover"` 仅由实际渲染在该选项内的内容触发）。 | `"click" \| "hover"` | `"click"` |
| `expandChild` | 在列面板中选中或展开分支时是否自动继续展开其子级分支。 | `boolean` | `false` |
| `fallbackOption` | 为当前选项树中缺失的已保存值提供回显标签或自定义回退项。 | `boolean \| ((value: CascaderValue \| CascaderValue[]) => { value: unknown; label: string })` | `true` |
| `clearable` | 是否显示清空按钮。多选清空会保留禁用的已选路径（含清空回调执行期间刚被禁用的路径）；弹层模式会保留清空回调内同步写入的新草稿。 | `boolean` | `false` |
| `emptyValue` | 清空操作写入的值；直输模式下若该函数同步替换选值、禁用或卸载字段，本次清空取消。 | `FieldValue \| (() => FieldValue)` | - |
| `emptyValues` | 视为“未选择空值”的值列表，用于阅读态空文案与表单必填校验。 | `readonly unknown[]` | - |

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `editMode` | 编辑交互模式：默认使用移动端弹出编辑器，设为 `"direct"` 使用锚定下拉面板。 | `"direct" \| "popup"` | `"popup"` |
| `needConfirm` | 延迟编辑时是否需要显式确认才提交（多选延迟编辑默认需要确认；连续选择与移除始终基于最新草稿）。 | `boolean` | - |
| `beforeCommit` | 延迟编辑提交前的守卫，接收 `{ value, previousValue }`、`done` 与 `{ signal, event }`，可允许或阻止保存草稿。 | `CommitGuard<FieldValue>` | - |
| `open` | 受控控制下拉面板或弹出编辑器的打开状态。关闭请求发出后旧列和搜索结果不再响应激活；若父组件保持受控打开，后续仍可正常交互。 | `boolean` | - |
| `defaultOpen` | 非受控初始打开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 直排模式下设为 `"icon"` 可将指针点击打开区域限制在右侧图标。 | `"field" \| "icon"` | `"field"` |
| `filterable` | 是否启用搜索过滤（多选默认可搜索）。 | `boolean` | - |
| `inputValue` | 受控搜索输入词。 | `string` | - |
| `defaultInputValue` | 非受控初始搜索输入词。 | `string` | `""` |
| `searchDelay` | 搜索通知与远程查询防抖延迟（毫秒，须为有限非负数，非法值在开发环境发出警告）。 | `number` | `500` |
| `searchFields` | 搜索时在路径节点上匹配的字段。直输单选搜索中，方向键跳过禁用项移动高亮，`Enter` 选中最后高亮的路径。 | `readonly ("label" \| "value")[]` | `["label"]` |
| `caseSensitive` | 本地搜索匹配是否区分大小写。 | `boolean` | `false` |
| `filterOption` | 自定义路径节点搜索匹配谓词。 | `(query: string, option: CascaderOption) => boolean` | - |
| `searchOptionOnlyLabel` | 搜索结果列表中是否仅展示命中的末级节点自身标签而非完整路径。 | `boolean` | `false` |
| `formatLabel` | 根据原始已选节点路径格式化字段回显文本。 | `(path: CascaderOption[]) => string` | - |
| `triggerProps` | 直排下拉菜单的 `Trigger` 定位与交互配置（可用 `CascaderTriggerOptions` 约束类型）。 | `Partial<TriggerProps>` | - |
| `popupContainer` | 弹层挂载容器；显式指定时（含 `false`）优先于 `triggerProps.popupContainer`。 | `string \| HTMLElement \| false` | - |
| `autoFitPopupWidth` | 直排下拉面板宽度是否跟随触发字段（`triggerProps.autoFitPopupWidth` 可覆盖）。 | `boolean` | `false` |
| `unmountOnClose` | 关闭后是否卸载直排弹层内容（`triggerProps.unmountOnClose` 可覆盖）。 | `boolean` | `false` |
| `virtualListProps` | 为长列及搜索列表启用虚拟滚动配置。 | `ListVirtualListProps<CascaderOptionInfo>` | - |
| `showTags` | 多选时是否以标签形式展示已选项。 | `boolean` | `true` |
| `maxTagCount` | 最多展示的多选标签数（非负整数，`0` 表示不限制，非法值在开发环境告警）。 | `number` | `0` |
| `tagNowrap` | 多选标签是否单行不换行展示。 | `boolean` | `false` |
| `separator` | 路径层级或文本展示的分隔符。 | `string` | `" / "` |
| `disabled` | 是否禁用字段。 | `boolean` | - |
| `readOnly` | 是否将字段设为只读。 | `boolean` | - |
| `readPretty` | 是否以阅读态渲染字段。 | `boolean` | - |
| `emptyText` | 阅读态下值为空时的占位文本。 | `string` | - |
| `placeholder` | 未选择时的占位提示语。 | `string` | - |
| `size` | 字段尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | 字段边框与底色变体。 | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | 是否使用浮动提示标签样式。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 是否显示加载状态。 | `boolean` | `false` |
| `loadingMode` | 加载指示器模式。 | `"default" \| "line"` | `"default"` |
| `textAlign` | 字段回显文本对齐方式。 | `"left" \| "center" \| "right"` | - |

### Cascader Slots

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

### Cascader Events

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

### Cascader Methods

通过 `ref` 获取 `CascaderExpose`（`CascaderInstance`）实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦当前级联字段控件。 |
| `blur` | `() => void` | 使当前级联字段控件失焦。 |
| `refresh` | `() => Promise<void>` | 异步重新触发远程根级选项加载。 |

### CascaderPanel Props

可通过具名导出的 `CascaderPanel` 或 `Cascader.CascaderPanel` 独立内嵌渲染级联列面板。虚拟列键盘导航会在目标选项挂载就绪后自动移动焦点；等待期间若焦点已移往其他控件或发生了新的指针交互，待执行的旧焦点移动会自动取消。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `options` | 级联树形选项数组。 | `readonly CascaderOption[]` | `[]` |
| `value` | 受控选择值。 | `CascaderModel` | - |
| `defaultValue` | 非受控初始选择值。 | `CascaderModel` | `""` / `[]` |
| `multiple` | 是否开启多选模式。 | `boolean` | `false` |
| `pathMode` | 是否以路径数组形式读写值。 | `boolean` | `false` |
| `checkStrictly` | 父子节点是否独立选择。 | `boolean` | `false` |
| `expandTrigger` | 分支展开触发方式。 | `"click" \| "hover"` | `"click"` |
| `expandChild` | 是否自动展开下一级子分支。 | `boolean` | `false` |
| `fieldNames` | 自定义选项字段映射。 | `CascaderFieldNames` | - |
| `loadMore` | 动态加载子级选项函数。 | `(option: CascaderOptionInfo, done: (children?: CascaderOption[]) => void) => void` | - |
| `virtualListProps` | 长列虚拟滚动配置。 | `ListVirtualListProps<CascaderOptionInfo>` | - |

### CascaderPanel Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderOption` | `(data: CascaderOptionInfo) => ReactNode` | 自定义单个选项节点渲染内容。 |
| `empty` | `ReactNode` | 无数据时的自定义空态内容。 |

### CascaderPanel Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: CascaderModel) => void` | 面板选择值更新时直接触发。 |
| `onChange` | `(value: CascaderModel) => void` | 面板选择值更新时直接触发。 |

### CascaderPanel Methods

`ref` 转发至 `CascaderPanel` 根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Cascader,
  CascaderPanel,
  type CascaderBaseValue,
  type CascaderEditMode,
  type CascaderEmits,
  type CascaderExpose,
  type CascaderFieldNames,
  type CascaderInstance,
  type CascaderLoader,
  type CascaderModel,
  type CascaderOption,
  type CascaderOptionInfo,
  type CascaderOptionsLoader,
  type CascaderPanelInstance,
  type CascaderPanelProps,
  type CascaderProps,
  type CascaderReadSlotProps,
  type CascaderSlots,
  type CascaderTriggerOptions,
  type CascaderValue,
} from '@maple-design/ui-react'
```

```ts
export type CascaderPanelInstance = HTMLDivElement
export type CascaderEditMode = NonNullable<CascaderProps["editMode"]>
export type CascaderValue = string | number | Record<string, unknown>
export type CascaderFieldNames = Partial<Record<"label"|"value"|"disabled"|"isLeaf"|"children"|"render"|"tagProps",string>>
export type CascaderLoader = (option: CascaderOption, done: Done) => void
export type CascaderOptionsLoader = OptionsLoader<CascaderOption>
export type CascaderModel = CascaderValue | Choice[]
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-cascader-checkbox-background-color-hover` | `var(--mp-sys-color-fill-default)` | `background-color` |
| `--mp-cascader-font-item-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-cascader-item-background-color-active` | `transparent` | `background`, `background-color` |
| `--mp-cascader-item-background-color-disabled` | `transparent` | `background-color` |
| `--mp-cascader-item-background-color-disabled-active` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-cascader-item-background-color-hover` | `var(--mp-sys-color-fill-subtle)` | `background`, `background-color` |
| `--mp-cascader-item-check-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-cascader-item-check-size` | `var(--mp-sys-font-size-md)` | `height`, `width` |
| `--mp-cascader-item-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-cascader-item-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-cascader-item-text-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-cascader-item-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-cascader-item-text-color-disabled-active` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-cascader-item-text-color-hover` | `var(--mp-cascader-item-text-color)` | `color` |
| `--mp-cascader-margin-checkbox-right` | `var(--mp-sys-space-4)` | `margin-inline-end` |
| `--mp-cascader-margin-item-icon-left` | `var(--mp-sys-space-5)` | `margin-inline-start` |
| `--mp-cascader-option-min-width` | `100px` | `min-width` |
| `--mp-cascader-padding-item-left` | `var(--mp-sys-space-5)` | `padding-inline-end`, `padding-inline-start` |
| `--mp-cascader-padding-item-right` | `var(--mp-sys-space-5)` | `margin-inline-end`, `padding-inline-end` |
| `--mp-cascader-panel-column-max-height` | `200px` | `max-height` |
| `--mp-cascader-panel-column-min-width` | `120px` | `min-width` |
| `--mp-cascader-popup-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-cascader-popup-box-shadow` | `0 4px 10px rgba(0, 0, 0, 0.1)` | `box-shadow` |
| `--mp-cascader-popup-border-color` | `var(--mp-sys-color-fill-default)` | `border`, `border-inline-end`, `border-top` |
| `--mp-cascader-popup-max-height` | `200px` | `height` |
| `--mp-cascader-popup-padding-vertical` | `var(--mp-sys-space-2)` | `padding`, `padding-block-end` |
| `--mp-cascader-size-item-height` | `36px` | `height`, `line-height` |
| `--mp-cascader-size-item-icon` | `12px` | `height`, `width` |
| `--mp-cascader-slide-margin` | `120px` | `margin-inline-start` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-cascader-font-item-size: var(--mp-sys-font-size-md);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
