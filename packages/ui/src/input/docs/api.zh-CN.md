## API

从 `@maple-design/ui-react/input` 导入 `Input`、`InputPassword`（或 `Input.Password`）、`InputGroup`（或 `Input.Group`）、`InputGroupLabel`（或 `Input.GroupLabel`）及相关类型，从 `@maple-design/ui-react/input/style` 导入样式。

原生表单重置会丢弃正在进行中的输入法组字（IME）内容。外层原生 `fieldset` 禁用输入框期间，迟到的输入法结果不会改写当前值，同时正在打开的延迟编辑层会自动关闭并丢弃草稿、取消等待中的提交（首个 `legend` 内的控件遵循浏览器原生例外）。原生元数据属性（`name`、`id`、`aria-*`、`data-*`）透传至底层 `<input>` 元素，而 `className` 与 `style` 应用于外层包装节点；处于加载或等待提交状态时自动设置 `aria-busy`。

### Input Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控输入值；省略时使用非受控模式。 | `string \| null` | - |
| `defaultValue` | 非受控初始值。 | `string` | `""` |
| `type` | 原生输入类型；`"number"` 类型依然发布字符串文本模型。 | `"text" \| "password" \| "number" \| "tel" \| "email"` | `"text"` |
| `size` | 字段尺寸（优先采用距离字段最近的配置）。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | 外观变体（优先采用距离字段最近的配置）。 | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `disabled` | 是否禁用，依次读取 `Input`、`Input.Group`、`Form.Item` 和 `Form`；输入法组合期间切为禁用会丢弃未完成组字并保留已接受的值。 | `boolean` | - |
| `readOnly` | 是否只读（只读输入框仍可聚焦），依次读取 `Input`、`Input.Group`、`Form.Item` 和 `Form`；组合期间切为只读同样丢弃未完成组字。 | `boolean` | - |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `hint` | 是否启用浮动提示标签。 | `boolean` | `false` |
| `placeholder` | 原生输入占位提示。 | `string` | - |
| `autoFocus` | 挂载时是否请求初始焦点。 | `boolean` | `false` |
| `enterKeyHint` | 软键盘回车键提示文案。 | `InputHTMLAttributes<HTMLInputElement>["enterKeyHint"]` | - |
| `ariaLabel` | 输入元素无障碍名称。 | `string` | - |
| `clearable` | 字段可编辑且非空时是否显示清空按钮。 | `boolean` | `false` |
| `emptyValue` | 清空操作写入的结果值。 | `string \| null \| (() => string \| null)` | `""` |
| `emptyValues` | 整体覆盖继承的判空值集合，用于阅读态空态与必填校验。 | `readonly unknown[]` | - |
| `emptyText` | 阅读态下值为空时展示的文本。 | `string` | - |
| `maxLength` | 正数限制输入最大长度；传入带 `errorOnly: true` 的对象时仅标记超长错误而不截断文本。 | `number \| { length: number; errorOnly?: boolean }` | - |
| `showWordLimit` | 是否显示字数统计。 | `boolean` | `false` |
| `wordLength` | 自定义字符计数函数；直输过程中若该函数同步换值、锁定或卸载输入框，当次编辑取消。 | `(value: string) => number` | - |
| `wordSlice` | 与 `wordLength` 配套的自定义文本截断函数；直输过程中若同步换值、锁定或卸载输入框，当次编辑取消。 | `(value: string, maxLength: number) => string` | - |
| `modelModifiers` | 配置 `{ trim: true }` 时在模型更新与提交时统一裁剪首尾空白。 | `{ trim?: boolean }` | - |
| `loading` | 显示加载等待反馈（输入框仍保持可编辑）。 | `boolean` | `false` |
| `loadingMode` | 加载反馈样式（行内指示器或底部进度线）。 | `"default" \| "line"` | `"default"` |
| `editMode` | 编辑方式：`"direct"` 原地编辑，`"popup"` 轻触打开延迟编辑弹层。 | `"direct" \| "popup"` | `"direct"` |
| `open` | 受控控制延迟编辑弹层显隐。 | `boolean` | - |
| `defaultOpen` | 非受控延迟编辑弹层初始显隐状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层传送容器，传 `false` 在原地渲染。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑草稿提交守卫，可通过返回值或 `done(allowed)` 放行/拒绝，通过 `context.signal` 监听取消。 | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | - |
| `readPretty` | 是否切换为阅读态展示。 | `boolean` | - |
| `instanceRef` | 获取 `InputHandle` 控制实例（见下方“Input 实例方法”）。 | `Ref<InputHandle>` | - |

### Input Slots

当 `prefix` 或 `suffix` 内容承担字段命名或补充说明职责时，请配合原生 `<label>` 或 ARIA 属性建立无障碍关联。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 原生输入框前置渲染内容。 |
| `suffix` | `ReactNode` | 原生输入框后置渲染内容。 |
| `loadingIcon` | `ReactNode` | 自定义行内加载指示器节点。 |
| `renderClearIcon` | `(scope: { clear: (event: MouseEvent<HTMLButtonElement>) => void; buttonProps: ButtonHTMLAttributes<HTMLButtonElement> }) => ReactNode` | 自定义清空按钮渲染函数，展开 `buttonProps` 可构建完整可访问按钮。 |
| `renderRead` | `(value: string \| null) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Input Events

取消弹层编辑后，该次会话中残留的输入、粘贴、按键及未完成的输入法组合事件均会被丢弃，不会继续触发回调。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 发布建议模型值（直输模式随文本修改实时发布，延迟编辑模式在确认后发布）。 |
| `onChange` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement \| HTMLButtonElement>) => void` | 通知同一次模型变更并附带 React 合成事件（清空或弹层确认事件可来自按钮）。 |
| `onCommit` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement \| HTMLButtonElement>) => void` | 通知已最终提交的值（包括修改后失焦、`Enter` 提交、清空或获准通过的延迟编辑草稿）。 |
| `onInput` | `(event: FormEvent<HTMLInputElement>) => void` | 原生输入事件触发。 |
| `onPressEnter` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 按下 `Enter` 键时专门触发。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | 原生键盘按下事件触发。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框失去焦点时触发。 |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | 点击清空按钮时触发；直输模式下若 `onClear` 或 `emptyValue` 函数同步换值、禁用、设为只读或卸载输入框，当次清空取消。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 在外层包装节点监听点击事件（可接收内部交互冒泡）。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层请求打开或关闭时触发。 |

### Input Methods

组件 `ref`（类型 `InputInstance`）直接指向底层原生 `HTMLInputElement`；通过 `instanceRef` 属性可获取 `InputHandle` 控制实例（在延迟编辑弹层处于收起状态时同样可直接调用以请求打开并操作输入框）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦输入框（延迟编辑收起时会先请求打开编辑器再聚焦）。 |
| `blur` | `() => void` | 使当前输入框失焦。 |
| `select` | `() => void` | 选中输入框内的全部文本。 |
| `inputRef` | `readonly HTMLInputElement \| null` | 读取当前已挂载的原生 `<input>` 元素引用。 |

### InputPassword Props

`InputPassword`（`Input.Password`）继承除 `type` 外的全部 `Input` 属性、渲染属性、事件与 `ref` / `instanceRef`（`type` 由密码组件内部管理）。外层 `fieldset` 禁用时，显隐切换按钮同样遵循原生禁用规则（含首个 `legend` 例外）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `visibility` | 受控控制明文密码是否可见。 | `boolean` | - |
| `defaultVisibility` | 非受控初始密码明文可见状态。 | `boolean` | `false` |
| `visibilityToggle` | 是否显示尾部密码显隐切换按钮。 | `boolean` | `true` |

### InputPassword Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onVisibilityChange` | `(visible: boolean) => void` | 点击显隐切换按钮时首先触发，报告拟切换的可见状态。 |
| `onVisibilityUpdate` | `(visible: boolean) => void` | 紧随 `onVisibilityChange` 触发，报告同一目标可见状态。 |

### InputGroup / InputGroupLabel Props

`InputGroup`（`Input.Group`）用于组合相邻输入控件，`ref`（`InputGroupInstance`）指向原生 `HTMLDivElement`；`InputGroupLabel`（`Input.GroupLabel`）用于渲染组标签文本或节点（用作字段名时请通过原生 `<label>` 或 ARIA 与实际输入控件建立关联，`ref` 指向 `HTMLSpanElement`）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 为组内子控件提供可覆盖的默认尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - |
| `variant` | 为组内子控件提供可覆盖的默认外观变体。 | `"filled" \| "outline" \| "standard"` | - |
| `disabled` | 为组内子控件提供可覆盖的默认禁用状态。 | `boolean` | - |
| `readOnly` | 为组内子控件提供可覆盖的默认只读状态。 | `boolean` | - |
| `hint` | 为组内子控件提供可覆盖的默认浮动提示状态。 | `boolean` | - |

## Types

```ts
import {
  InputPassword,
  InputGroup,
  InputGroupLabel,
  Input,
  type InputEmits,
  type InputExpose,
  type InputGroupInstance,
  type InputGroupLabelInstance,
  type InputGroupProps,
  type InputGroupSlots,
  type InputHandle,
  type InputInstance,
  type InputMaxLength,
  type InputPasswordEmits,
  type InputPasswordExpose,
  type InputPasswordInstance,
  type InputPasswordProps,
  type InputPasswordSlots,
  type InputProps,
  type InputSlots,
  type InputType,
  type InputVariant,
  type WordLength,
  type WordSlice,
} from '@maple-design/ui-react'

import {
  type InputClearIconScope,
} from '@maple-design/ui-react/input'
```

```ts
export type InputType = (typeof inputTypes)[number]
export type InputVariant = (typeof inputVariants)[number]
export type InputMaxLength = number | { length: number
export type WordLength = (value: string) => number
export type WordSlice = (value: string, maxLength: number) => string
export type InputInstance = HTMLInputElement
export type InputPasswordInstance = HTMLInputElement
export type InputGroupInstance = HTMLDivElement
export type InputGroupLabelInstance = HTMLSpanElement
export type InputPasswordSlots = InputSlots
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-input-caret-color` | `var(--mp-field-caret-color)` | `caret-color` |
| `--mp-input-control-font-size` | `inherit` | `font-size` |
| `--mp-input-control-height` | `auto` | `height` |
| `--mp-input-control-line-height` | `inherit` | `line-height` |
| `--mp-input-control-padding-horizontal` | `0` | `padding` |
| `--mp-input-counter-color` | `var(--mp-field-suffix-text-color)` | `color` |
| `--mp-input-counter-font-size` | `12px` | `font-size` |
| `--mp-input-feedback-danger-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-input-feedback-duration` | `1s` | `animation` |
| `--mp-input-feedback-success-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-input-feedback-validating-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-input-feedback-warning-color` | `var(--mp-sys-color-content-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-input-caret-color: var(--mp-field-caret-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 输入光标主题

统一光标色通过 `--mp-field-caret-color` 设置（默认 `currentColor`）；本组件可用 `--mp-input-caret-color` 单独覆盖，默认 `var(--mp-field-caret-color)`。
