## API

从 `@maple-design/ui-react/textarea` 导入 `Textarea`、`TextareaProps`、`TextareaHandle` 和 `TextareaInstance`。样式入口为 `@maple-design/ui-react/textarea/style`。可使用 `ariaLabel` 或原生 `aria-label`、`aria-describedby` 为输入区命名和描述。

### Textarea Props

原生表单重置会丢弃正在进行中的输入法组字内容。直输模式下，若自定义 `wordLength`、`wordSlice`、`emptyValue` 计算函数或 `onClear` 同步替换选值、锁定或卸载文本域，当前编辑或清空操作会自动取消。弹层编辑（`editMode="popup"`）取消时会丢弃旧排队文本事件和未完成的输入法组字；输入法组字期间切换到 `disabled` 或 `readOnly` 也会丢弃未提交文本并保留已接受的值。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控多行文本值。 | `string \| null` | `undefined` |
| `defaultValue` | 非受控初始文本值。 | `string` | `''` |
| `rows` | 原生多行行数（接收正整数或对应数字字符串）。 | `number \| string` | - |
| `autoSize` | 开启随内容自适应高度，可通过对象限定 `minRows` 与 `maxRows`。 | `boolean \| { minRows?: number; maxRows?: number }` | `false` |
| `resize` | 是否允许用户拖拽文本域右下角进行原生纵向调整尺寸。 | `boolean` | `false` |
| `maxLength` | 最大字符长度限制；对象配置开启 `errorOnly` 时保留超出上限的文本并展示错误反馈。 | `number \| { length: number; errorOnly?: boolean }` | `0` |
| `showWordLimit` | 是否在右下角显示字数统计。 | `boolean` | `false` |
| `wordLength` | 自定义字符长度计量函数。 | `(value: string) => number` | - |
| `wordSlice` | 自定义超出长度上限时的裁剪函数。 | `(value: string, maxLength: number) => string` | - |
| `modelModifiers` | 文本模型修饰符处理规则。 | `{ trim?: boolean; lazy?: boolean }` | - |
| `clearable` | 是否显示一键清空按钮。 | `boolean` | `false` |
| `emptyValue` | 清空后写入的模型值或计算函数。 | `string \| null \| (() => string \| null)` | `undefined` |
| `emptyValues` | 判定为空值的集合。 | `readonly unknown[]` | `[null, undefined, '']` |
| `size` | 字段尺寸档位。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 字段边框与背景外观变体。 | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `placeholder` | 输入占位提示文本。 | `string` | - |
| `hint` | 是否开启浮动提示动效。 | `boolean` | `false` |
| `ariaLabel` | 文本域无障碍标签名称。 | `string` | - |
| `disabled` | 是否禁用文本域。 | `boolean` | `undefined` |
| `readOnly` | 是否设为只读。 | `boolean` | `undefined` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 是否显示加载指示器。 | `boolean` | `false` |
| `loadingMode` | 加载指示样式。 | `'default' \| 'line'` | `'default'` |
| `editMode` | 编辑模式：原地直输或在移动端弹层中编辑草稿并确认提交。 | `'direct' \| 'popup'` | `'direct'` |
| `open` | 弹层编辑模式下的受控打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 弹层编辑模式下的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 提交守卫，接收 `({ value, previousValue }, done, { signal })`；可同步返回布尔值、返回 Promise 或调用 `done` 决定是否放行。 | `FormBeforeFieldCommit<string \| null>` | - |
| `readPretty` | 是否启用纯阅读展示态。 | `boolean` | `undefined` |
| `emptyText` | 阅读态下空值的占位文案。 | `string` | `'-'` |
| `instanceRef` | 绑定组件控制句柄（提供 `textareaRef` 及 `focus`、`select`、`blur` 方法）。 | `Ref<TextareaHandle>` | - |

### Textarea Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 字段前置内容节点。 |
| `suffix` | `ReactNode` | 字段后置内容节点。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮内容。 |
| `renderRead` | `(value: string \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Textarea Events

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

### Textarea Methods

组件 `ref`（类型 `TextareaInstance`）直接指向底层原生 `HTMLTextAreaElement`。通过 `instanceRef` 属性可获取封装句柄 `TextareaHandle`（同时包含只读属性 `textareaRef: HTMLTextAreaElement | null`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦原生文本域；弹层编辑未打开时会先请求打开编辑器再聚焦。 |
| `select` | `() => void` | 全选文本域内容；弹层编辑未打开时会先请求打开编辑器再全选。 |
| `blur` | `() => void` | 移出当前文本域焦点并清理挂起的延迟聚焦操作。 |

## Types

```ts
import {
  Textarea,
  type TextareaAutoSize,
  type TextareaEmits,
  type TextareaExpose,
  type TextareaHandle,
  type TextareaInstance,
  type TextareaMaxLength,
  type TextareaProps,
  type TextareaSlots,
  type TextareaVariant,
  type WordLength,
  type WordSlice,
} from '@maple-design/ui-react'
```

```ts
export type TextareaAutoSize = TextareaAutoSizeOptions
export type TextareaMaxLength = InputMaxLength
export type TextareaVariant = InputVariant
export type TextareaInstance = HTMLTextAreaElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-textarea-caret-color` | `var(--mp-field-caret-color)` | `caret-color` |
| `--mp-textarea-counter-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-textarea-counter-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-textarea-counter-margin-top` | `var(--mp-sys-space-2)` | `margin-block-start` |
| `--mp-textarea-font-size` | `16px` | `font-size` |
| `--mp-textarea-height` | `auto` | `height` |
| `--mp-textarea-line-height` | `1.5` | `line-height` |
| `--mp-textarea-min-height` | `96px` | `min-height` |
| `--mp-textarea-padding-horizontal` | `0px` | `padding`, `padding-inline-end` |
| `--mp-textarea-padding-vertical` | `var(--mp-field-content-padding-vertical)` | `padding` |
| `--mp-textarea-placeholder-color` | `var(--mp-sys-color-content-secondary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-textarea-caret-color: var(--mp-field-caret-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
