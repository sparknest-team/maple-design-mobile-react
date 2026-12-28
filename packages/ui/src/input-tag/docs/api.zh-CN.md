## API

从 `@maple-design/ui-react/input-tag` 导入 `InputTag`、`InputTagProps` 和 `InputTagInstance`。样式入口为 `@maple-design/ui-react/input-tag/style`。

禁用外层原生 `fieldset` 时会立即取消排队中与进行中的异步候选搜索，且旧候选不再允许选中。在候选列表中连续按方向键始终基于最新高亮项移动并跳过禁用项；候选列表关闭后，随后到达的 `Enter` 或点击不会误选旧候选。弹层编辑（`editMode="popup"`）中按键导航时候选列表自动滚动，展开候选期间也可直接确认已选标签；连续移除多个重复标签时按各自点击的出现位置精确移除；取消编辑弹层后会丢弃已排队的输入、粘贴、按键及选择、移除与清空操作。

### InputTag Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控标签值（支持字符串、数字或标签对象，多选模式下为数组）。 | `InputTagValue` | - |
| `defaultValue` | 非受控初始标签值（`multiple` 为 `true` 时默认 `[]`，单选时默认 `null`）。 | `InputTagValue` | `[]` / `null` |
| `multiple` | 是否开启多标签数组模式。 | `boolean` | `true` |
| `inputValue` | 受控控制搜索或新建标签的当前输入文本。 | `string` | - |
| `defaultInputValue` | 非受控初始输入文本。 | `string` | `""` |
| `retainInputValue` | 控制创建标签后或失焦时是否保留当前输入文本。 | `boolean \| { create?: boolean; blur?: boolean }` | `false` |
| `uniqueValue` | 是否禁止添加重复值的标签。 | `boolean` | `false` |
| `maxTagCount` | 最多直接展示的标签数量（仅折叠视觉显示，不限制模型数组长度）。 | `number` | - |
| `tagNowrap` | 已选标签是否单行不换行展示。 | `boolean` | `false` |
| `options` | 本地候选项数组，或接收 `(query, { signal })` 的异步候选加载函数。 | `readonly InputTagOption[] \| TagOptionsLoader` | - |
| `minSearchLength` | 触发候选搜索所需的最小输入字符长度。 | `number` | `1` |
| `searchDelay` | 触发候选搜索的防抖延迟（毫秒）。 | `number` | `250` |
| `autoCommitSingle` | 搜索结果仅剩唯一可用候选项时是否自动选中提交。 | `boolean` | `false` |
| `fieldNames` | 映射候选对象中的自定义字段键名。 | `InputTagFieldNames` | - |
| `cachedOptions` | 外部提供的已选标签元数据缓存，用于回显不在当前 `options` 中的标签。 | `ReadonlyMap<TagValue, InputTagData> \| readonly [TagValue, InputTagData][]` | - |
| `fallbackOption` | 未命中 `options` 与缓存时的回退标签构造器。 | `(value: TagValue) => InputTagData` | - |
| `formatLabel` | 格式化已选标签纯文本的回调函数。 | `(data: InputTagData) => string` | - |
| `clearable` | 是否显示清空按钮。 | `boolean` | `false` |
| `emptyValue` | 清空操作写入的值（支持函数计算）。 | `InputTagValue \| (() => InputTagValue)` | - |
| `emptyValues` | 判定为空值的集合。 | `readonly unknown[]` | `[null, undefined, ""]` |
| `editMode` | 编辑模式：`"direct"` 原地编辑，`"popup"` 弹层编辑草稿并在确认后发布。 | `"direct" \| "popup"` | `"direct"` |
| `open` | 受控控制弹层编辑器显隐。 | `boolean` | - |
| `defaultOpen` | 非受控弹层编辑器初始显隐状态。 | `boolean` | `false` |
| `popupContainer` | 弹层编辑器挂载目标容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 弹层提交守卫，接收 `{ value, previousValue }`、`done` 和取消 `signal`，支持同步返回、Promise 或调用 `done`。 | `CommitGuard<InputTagValue>` | - |
| `readPretty` | 是否切换为只读阅读态展示。 | `boolean` | - |
| `emptyText` | 阅读态下无已选标签时的占位文案。 | `string` | `"-"` |
| `disabled` | 是否禁用组件。 | `boolean` | - |
| `readOnly` | 是否设为只读。 | `boolean` | - |
| `size` | 字段尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | 字段外观变体。 | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | 是否开启浮动提示标签。 | `boolean` | `true` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 是否显示加载状态。 | `boolean` | `false` |

### InputTag Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderLabel` | `(data: InputTagData) => ReactNode` | 自定义已选标签项内部渲染内容。 |
| `renderRead` | `(scope: { value: InputTagValue; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |
| `prefix` | `ReactNode` | 字段前置装饰内容。 |
| `suffix` | `ReactNode` | 字段后置装饰内容。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数，需透传 `scope.buttonProps`。 |

### InputTag Events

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

### InputTag Methods

通过 `ref` 获取 `InputTagInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦内部输入框；在延迟编辑弹层收起模式下会请求打开编辑器。 |
| `blur` | `() => void` | 使内部输入框失焦。 |
| `inputRef` | `readonly HTMLInputElement \| undefined` | 读取当前已挂载的原生 `<input>` 元素引用。 |

## Types

```ts
import {
  InputTag,
  type InputTagCandidate,
  type InputTagData,
  type InputTagEmits,
  type InputTagExpose,
  type InputTagFieldNames,
  type InputTagInstance,
  type InputTagItem,
  type InputTagOption,
  type InputTagOptionGroup,
  type InputTagOptionsLoader,
  type InputTagProps,
  type InputTagSlots,
  type InputTagValue,
} from '@maple-design/ui-react'
```

```ts
export type InputTagItem = TagValue | InputTagData
export type InputTagValue = InputTagItem | InputTagItem[] | null
export type InputTagOption = InputTagItem | InputTagOptionGroup
```

### InputTagData

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 标签唯一值。 | `string \| number` | - |
| `label` | 标签展示文本。 | `string` | - |
| `closable` | 是否允许移除该标签。 | `boolean` | `false` |
| `tagProps` | 透传给内部 `Tag` 组件的属性。 | `TagProps` | - |

## InputTag 外壳与内容职责

`InputTag` 的 `outline`、`filled`、`standard` 外壳外观消费 `FieldDecorator` 的 `--mp-field-*` 变量（`filled` 变体的默认、悬停和聚焦背景分别对应 `fill-1`、`fill-2`、`fill-3`），校验反馈文案由 `Form` / `FormItem` 统一承载。

内容排版密度、默认标签底色与禁用文字由 `--mp-input-tag-*` 变量控制，且禁用样式优先于聚焦样式。组件支持 `xs`、`sm`、`md`、`lg`、`xl` 五档尺寸（其中 `xl` 标签高度为 `32px`、输入字号为 `16px`、垂直内边距为 `4px`）。

旧版未被实际 CSS 消费的 33 项 `--mp-input-tag-*` 外壳变量（`size-{xs,sm,md,lg}-height`、`color-text-error`、`color-placeholder`、`color-icon-clear`、`color-icon-clear-bg-hover`、`color-border-{default,error,disabled}` 及其 `-hover` / `-focus`、`color-bg-{default,error}` 及其 `-hover` / `-focus`、`color-bg-disabled` 及 `-hover`、`color-shadow-{default,error}-focus`、`size-shadow-{default,error}-focus`、`border-radius`、`border-width`、`size-icon-clear`、`size-icon-clear-hover`）已移除且不设兼容别名。外壳背景请通过 `--mp-field-variant-{variant}-background` 定制，圆角使用 `--mp-field-border-radius`，占位文字使用 `--mp-field-placeholder-text-color`，清除图标使用 `--mp-field-clear-icon-color` 与 `--mp-field-clear-icon-size`。整体尺寸优先通过 `size` 属性设置，标签内容通过 `--mp-input-tag-*` 变量定制。

默认文字、禁用文字、标签底色与聚焦底色分别映射对应的系统语义色。禁用状态不会覆盖 `tagProps` 中显式指定的 `color` 或 `status`；自定义标签颜色时请确保文本对比度。父级 `disabled` / `readOnly` 优先于 `tagProps.closable` / `checkable`，处于 `loading` 状态或显式设为不可关闭的标签不会响应 `Backspace` 键删除。

### 编辑与确认

通过 `editMode` 配置编辑交互，未指定时按字段 > `FormItem` > `Form` 顺序继承，默认 `'direct'`，支持 `'direct' | 'popup'`。在 `editMode="popup"` 模式下，点击字段值触发区（或按 `Enter` / `F2`）会在弹层中打开编辑器并维护单份草稿；在弹层内增删或清空标签后，点击确认才会触发 `onValueChange` / `onChange` 提交新值，点击取消、按 `Escape`、表单重置或切换启用 `readPretty` 都会丢弃草稿并保留原已提交值。

`beforeCommit(payload, done, context)` 可拦截弹层保存；外层 `FormItem` 会先校验候选值，校验未通过时保持编辑弹层打开。`open`、`defaultOpen` 与 `onOpenChange` 控制弹层显隐，`renderRead={({ value, text }) => ...}` 用于自定义阅读态内容。

`readPretty` 是与 `readOnly`、`disabled` 同级的独立布尔属性，按字段 > `FormItem` > `Form` 优先级继承（显式传入 `false` 可覆盖父级 `true`，默认 `false`）。启用纯阅读态时不渲染编辑器。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-input-tag-default-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-input-tag-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-input-tag-padding-horizontal` | `4px` | `padding-inline-end`, `padding-inline-start` |
| `--mp-input-tag-size-lg-font-size` | `14px` | `font-size` |
| `--mp-input-tag-size-lg-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-lg-tag-height` | `28px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-size-md-font-size` | `14px` | `font-size` |
| `--mp-input-tag-size-md-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-md-tag-height` | `24px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-size-sm-font-size` | `14px` | `font-size` |
| `--mp-input-tag-size-sm-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-sm-tag-height` | `20px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-size-xl-font-size` | `16px` | `font-size` |
| `--mp-input-tag-size-xl-padding-vertical` | `4px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-xl-tag-height` | `32px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-size-xs-font-size` | `12px` | `font-size` |
| `--mp-input-tag-size-xs-padding-vertical` | `0px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-xs-tag-height` | `20px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-tag-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-input-tag-tag-background-color-disabled` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-input-tag-tag-background-color-focus` | `var(--mp-sys-color-state-hover)` | 组件样式 |
| `--mp-input-tag-tag-border-color` | `var(--mp-sys-color-fill-default)` | `border-color` |
| `--mp-input-tag-tag-border-color-disabled` | `var(--mp-sys-color-fill-default)` | `border-color` |
| `--mp-input-tag-tag-border-color-focus` | `var(--mp-sys-color-state-hover)` | 组件样式 |
| `--mp-input-tag-tag-font-size` | `12px` | `font-size` |
| `--mp-input-tag-tag-margin-right` | `4px` | `margin-inline-end` |
| `--mp-input-tag-tag-margin-vertical` | `2px` | `margin-bottom`, `margin-top`, `max-height` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-input-tag-default-text-color: var(--mp-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
