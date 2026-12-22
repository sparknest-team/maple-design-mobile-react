## API

从 `@maple-design/ui-react/search` 导入 `Search`、`SearchProps`、`SearchInstance` 及类型 `SearchField`、`SearchResult`。样式入口为 `@maple-design/ui-react/search/style`。`Search` 同时继承 `Input` 的常规输入与外观配置。

### Search Props

切换搜索字段（`field`）后，新的查询文本写入所选字段。`SearchResult` 包含 `modelField`、`modelValue`、`model` 和去重且修剪首尾空白后的 `recentSearches`。取消搜索、禁用或卸载组件会丢弃尚未交付的搜索请求；关闭历史面板或切换搜索字段后，旧历史列表上的操作也会被丢弃。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控查询文本。 | `string \| null` | `undefined` |
| `defaultValue` | 非受控初始查询文本。 | `string` | `''` |
| `fields` | 可切换的搜索范围字段列表（每项含 `value`、`label` 与可选 `placeholder`）。 | `readonly SearchField[]` | `[]` |
| `field` | 受控当前激活的搜索字段 `value`。 | `string` | `undefined` |
| `defaultField` | 非受控初始激活的搜索字段 `value`。 | `string` | - |
| `model` | 关联的多字段业务查询模型对象。 | `Record<string, unknown>` | - |
| `selectStyle` | 前置字段选择器下拉触发区的内联样式。 | `CSSProperties` | - |
| `recentSearches` | 最近搜索历史词条列表。 | `readonly string[]` | `[]` |
| `maxSearchHistoryCount` | 历史记录展示与结果整理的最大条数上限。 | `number` | `5` |
| `editMode` | 搜索历史与输入交互模式（原地展开或弹层模式）。 | `'direct' \| 'popup'` | `'direct'` |
| `shape` | 搜索框外框圆角形态。 | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `background` | 搜索栏外层容器背景色。 | `string` | - |
| `inputBackground` | 内部输入区域背景色。 | `string` | - |
| `label` | 搜索框前置文本标签，未设置 `ariaLabel` 时也可作为输入框无障碍名称回退。 | `string` | - |
| `placeholder` | 搜索输入框占位提示文本。 | `string` | - |
| `searchIcon` | 已注册的前置搜索图标名称。 | `string` | `'search'` |
| `showAction` | 是否显示右侧辅助操作按钮（取消或搜索文本操作）。 | `boolean` | `false` |
| `actionType` | 右侧默认辅助操作按钮的行为类型。 | `'cancel' \| 'search'` | `'cancel'` |
| `actionText` | 右侧辅助操作按钮的自定义文本。 | `string` | - |
| `searchButton` | 是否显示主搜索提交按钮。 | `boolean` | `false` |
| `buttonText` | 主搜索按钮文本。 | `string` | - |
| `buttonProps` | 透传给主搜索按钮的 `Button` 属性对象。 | `ButtonProps` | - |
| `clearable` | 是否允许一键清空输入内容。 | `boolean` | `true` |
| `emptyValue` | 清空时提交的值或工厂函数。 | `string \| null \| (() => string \| null)` | `undefined` |
| `emptyValues` | 字段自定义判空值列表。 | `readonly unknown[]` | - |
| `disabled` | 是否禁用搜索栏及操作按钮。 | `boolean` | `undefined` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 是否将搜索输入设为只读。 | `boolean` | `undefined` |
| `loading` | 是否显示加载态并标记 `aria-busy`。 | `boolean` | `false` |
| `readPretty` | 是否启用纯阅读态展示。 | `boolean` | `undefined` |
| `emptyText` | 纯阅读态下空值的占位文案。 | `string` | `'-'` |

### Search Slots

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

### Search Events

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

### Search Methods

通过 `ref` 获取 `SearchInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦搜索输入框；历史弹层处于打开状态时自动聚焦弹层内的输入框。 |
| `blur` | `() => void` | 使当前活动输入框（含正在执行关闭动画的弹层输入框）失去焦点。 |

## Types

```ts
import {
  Search,
  type SearchActionType,
  type SearchEditMode,
  type SearchEmits,
  type SearchExpose,
  type SearchField,
  type SearchInstance,
  type SearchProps,
  type SearchResult,
  type SearchShape,
  type SearchSlots,
} from '@maple-design/ui-react'
```

```ts
export type SearchEditMode = "direct" | "popup"
export type SearchActionType = "cancel" | "search"
export type SearchShape = ControlShape
```

### SearchField

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `label` | 字段显示名称；未配置多字段选择器时，外层 `label` 关联关键词输入框。 | `string` |
| `value` | 字段标识键名。 | `string` |
| `placeholder` | 当前字段激活时的输入占位符，优先于 `Search` 顶层的 `placeholder`。 | `string` |

### SearchResult

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `modelField` | 当前生效的搜索字段键名。 | `string \| undefined` |
| `modelValue` | 原始搜索关键词。 | `string \| null` |
| `model` | 当前字段查询模型对象。 | `Record<string, unknown> \| undefined` |
| `recentSearches` | 经修剪空白、去空、去重并截断后的下一份搜索历史列表。 | `string[]` |

输入事件约定：编辑键入时先触发 `onInput`，再触发 `onValueChange`（及绑定 `model` 时的 `onModelChange`）；失焦提交仅在值实际发生变化时触发 `onChange` 与 `onCommit`。点击清空依次触发 `onClear → onInput → onValueChange → onChange / onCommit`（各一次，并同步提议一次 `onModelChange`），不会自动执行 `onSearch`。按 `Enter` 会等待内部 `Input` 提交及受控状态回填完成后再生成 `SearchResult`；若父组件拒绝了修剪（trim）提议，`onSearch` 仍读取实际生效的受控值。

## 受控模型协议

关键词取值优先级为 `value` > `model[当前 field]` > 非受控 `defaultValue`。传入 `model` 且存在当前 `field` 时，缺失或为 `null` / `undefined` 的字段值显示为空字符串 `""`；同时受控绑定 `value`、`field` 与 `model` 时，请在父组件中保持三者一致。受控 `field` 优先于 `defaultField` 和 `fields` 首项，内部逻辑不会强制覆盖受控属性。

`model` **不会被原地修改**。每次逻辑更新都会通过 `onModelChange` 发出一份浅拷贝新对象：将 `fields` 中声明的其他字段置为 `undefined`，保留未在 `fields` 中声明的业务属性，并将新关键词写入当前字段。切换搜索字段仅产生一次 `onFieldChange → onValueChange("") → onModelChange → onChange("") → onCommit("")` 序列。父组件可以拒绝受控提议；按 `Enter`、点击搜索按钮或点击历史词条发起搜索时，组件都会在当轮状态更新完成后读取实际生效的 `field`、`value` 和 `model`。

搜索历史不会按当前输入过滤，也不会在组件内部持久化；`onSearch` 返回的 `recentSearches` 统一对关键词执行 `trim`、剔除空项、去重并按 `maxSearchHistoryCount` 截断。空关键词不会写入历史，非有限或负数的 `maxSearchHistoryCount` 按 `0` 处理。清空操作不触发 `onSearch`；取消操作提议空字符串 `""` 并触发 `onCancel`、`onChange` 与 `onCommit`，同样不提交搜索。

`disabled`、`readOnly`、`loading` 与 `readPretty` 会阻止搜索提交、取消、历史选择与字段切换操作；`disabled` 和 `readOnly` 未显式指定时可继承外层 `InputGroup`、`FormItem` 或 `Form`。组件卸载时会自动取消尚未交付的搜索提交。

### 平台差异

组件默认 `editMode="direct"`、`shape="default"`，默认圆角形态由平台 Token 控制（移动端 `--mp-search-field-border-radius` 默认 `var(--mp-sys-radius-pill)`），采用移动搜索栏布局与触控间距。内部 `Input` 支持 `xs` 至 `xl` 五档尺寸，外层搜索栏密度通过 `--mp-search-*` CSS 变量定制。

### Input 属性透传

顶层传入的原生 `id`、`name`、`form`、`tabIndex`、ARIA（`ariaLabel` / `aria-label`、`aria-hidden`、`aria-busy`）及其他输入属性会跟随当前活动编辑器转移归属。组件统一协调原地参考输入框与 `editMode="popup"` 历史弹层输入框的 `id`、`name`、`form`、`tabIndex`、`aria-hidden` 和 `aria-busy`，确保活动输入框与后台输入框不会争用原生表单身份或无障碍焦点。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-search-action-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-search-action-font-size` | `16px` | `font-size` |
| `--mp-search-action-spacing-inline-start` | `16px` | `margin-inline-start` |
| `--mp-search-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-search-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-search-field-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-search-field-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-search-field-size-min-height` | `36px` | `line-height`, `min-height` |
| `--mp-search-field-spacing-padding` | `0 12px` | `padding` |
| `--mp-search-history-item-border-color` | `var(--mp-sys-color-border-default)` | `border-bottom` |
| `--mp-search-history-item-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-search-history-item-size-min-height` | `44px` | `min-height` |
| `--mp-search-history-spacing-padding` | `8px 16px 24px` | `padding` |
| `--mp-search-icon-spacing` | `8px` | `margin-inline-end` |
| `--mp-search-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-search-label-font-size` | `16px` | `font-size` |
| `--mp-search-label-spacing-inline-end` | `10px` | `margin-inline-end` |
| `--mp-search-opacity-disabled` | `0.6` | `opacity` |
| `--mp-search-select-icon-size` | `18px` | `font-size` |
| `--mp-search-select-icon-spacing` | `2px` | `margin-inline-start` |
| `--mp-search-select-size-max-width` | `120px` | `max-width` |
| `--mp-search-select-size-min-width` | `96px` | `min-width` |
| `--mp-search-size-icon` | `20px` | `font-size` |
| `--mp-search-size-min-height` | `48px` | `min-height` |
| `--mp-search-spacing-padding` | `8px 16px` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-search-action-text-color: var(--mp-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
