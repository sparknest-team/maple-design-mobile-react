## Textarea API

从 `@maple-design/ui-react/textarea` 导入 `Textarea`、`TextareaProps`、`TextareaHandle` 和 `TextareaInstance`。样式入口为 `@maple-design/ui-react/textarea/style`。可使用 `ariaLabel` 或原生 `aria-label`、`aria-describedby` 为输入区命名和描述。

### 属性

原生表单重置会丢弃正在进行中的输入法组字内容。直输模式下，若自定义 `wordLength`、`wordSlice`、`emptyValue` 计算函数或 `onClear` 同步替换选值、锁定或卸载文本域，当前编辑或清空操作会自动取消。弹层编辑（`editMode="popup"`）取消时会丢弃旧排队文本事件和未完成的输入法组字；输入法组字期间切换到 `disabled` 或 `readOnly` 也会丢弃未提交文本并保留已接受的值。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | `undefined` | 受控多行文本值。 |
| `defaultValue` | `string` | `''` | 非受控初始文本值。 |
| `rows` | `number \| string` | - | 原生多行行数（接收正整数或对应数字字符串）。 |
| `autoSize` | `boolean \| { minRows?: number; maxRows?: number }` | `false` | 开启随内容自适应高度，可通过对象限定 `minRows` 与 `maxRows`。 |
| `resize` | `boolean` | `false` | 是否允许用户拖拽文本域右下角进行原生纵向调整尺寸。 |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | `0` | 最大字符长度限制；对象配置开启 `errorOnly` 时保留超出上限的文本并展示错误反馈。 |
| `showWordLimit` | `boolean` | `false` | 是否在右下角显示字数统计。 |
| `wordLength` | `(value: string) => number` | - | 自定义字符长度计量函数。 |
| `wordSlice` | `(value: string, maxLength: number) => string` | - | 自定义超出长度上限时的裁剪函数。 |
| `modelModifiers` | `{ trim?: boolean; lazy?: boolean }` | - | 文本模型修饰符处理规则。 |
| `clearable` | `boolean` | `false` | 是否显示一键清空按钮。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | `undefined` | 清空后写入的模型值或计算函数。 |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | 判定为空值的集合。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 字段尺寸档位。 |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | 字段边框与背景外观变体。 |
| `placeholder` | `string` | - | 输入占位提示文本。 |
| `hint` | `boolean` | `false` | 是否开启浮动提示动效。 |
| `line` | `boolean` | `true` | `standard` 变体是否显示底线。 |
| `textColor` | `string` | - | 自定义输入文字颜色。 |
| `focusColor` | `string` | - | 自定义聚焦边框/底线颜色。 |
| `blurColor` | `string` | - | 自定义失焦边框/底线颜色。 |
| `ariaLabel` | `string` | - | 文本域无障碍标签名称。 |
| `disabled` | `boolean` | `undefined` | 是否禁用文本域。 |
| `readOnly` | `boolean` | `undefined` | 是否设为只读。 |
| `error` | `boolean` | `undefined` | 是否展示错误状态。 |
| `loading` | `boolean` | `false` | 是否显示加载指示器。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示样式。 |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | 编辑模式：原地直输或在移动端弹层中编辑草稿并确认提交。 |
| `open` | `boolean` | `undefined` | 弹层编辑模式下的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的非受控初始打开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 延迟编辑弹层的挂载容器。 |
| `beforeCommit` | `BeforeFieldCommit<string \| null>` | - | 提交守卫，接收 `({ value, previousValue }, done, { signal })`；可同步返回布尔值、返回 Promise 或调用 `done` 决定是否放行。 |
| `readPretty` | `boolean` | `undefined` | 是否启用纯阅读展示态。 |
| `emptyText` | `string` | `'-'` | 阅读态下空值的占位文案。 |
| `instanceRef` | `Ref<TextareaHandle>` | - | 绑定组件控制句柄（提供 `textareaRef` 及 `focus`、`select`、`blur` 方法）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 字段前置内容节点。 |
| `suffix` | `ReactNode` | 字段后置内容节点。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮内容。 |
| `renderRead` | `(value: string \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 文本值请求更新时触发，接收更新后的值。 |
| `onChange` | `(value: string \| null, event: SyntheticEvent<HTMLElement>) => void` | 文本值变化时触发，接收组件值与合成事件。 |
| `onCommit` | `(value: string \| null, event: SyntheticEvent<HTMLElement>) => void` | 编辑提交完成时触发，接收组件值与合成事件。 |
| `onInput` | `(event: FormEvent<HTMLTextAreaElement>) => void` | 原生多行 `<textarea>` 输入事件对应的 React 回调。 |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | 点击清空按钮时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 弹层编辑模式请求打开或关闭时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLTextAreaElement>) => void` | 文本域获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLTextAreaElement>) => void` | 文本域失去焦点时触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLTextAreaElement>) => void` | 文本域键盘按下时触发。 |

### 实例方法

组件 `ref`（类型 `TextareaInstance`）直接指向底层原生 `HTMLTextAreaElement`。通过 `instanceRef` 属性可获取封装句柄 `TextareaHandle`（同时包含只读属性 `textareaRef: HTMLTextAreaElement | null`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦原生文本域；弹层编辑未打开时会先请求打开编辑器再聚焦。 |
| `select` | `() => void` | 全选文本域内容；弹层编辑未打开时会先请求打开编辑器再全选。 |
| `blur` | `() => void` | 移出当前文本域焦点并清理挂起的延迟聚焦操作。 |
