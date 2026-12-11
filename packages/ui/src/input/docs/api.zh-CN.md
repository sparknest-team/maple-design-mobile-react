## API

从 `@maple-design/ui-react/input` 导入 `Input`、`InputPassword`（或 `Input.Password`）、`InputGroup`（或 `Input.Group`）、`InputGroupLabel`（或 `Input.GroupLabel`）及相关类型，从 `@maple-design/ui-react/input/style` 导入样式。

原生表单重置会丢弃正在进行中的输入法组字（IME）内容。外层原生 `fieldset` 禁用输入框期间，迟到的输入法结果不会改写当前值，同时正在打开的延迟编辑层会自动关闭并丢弃草稿、取消等待中的提交（首个 `legend` 内的控件遵循浏览器原生例外）。原生元数据属性（`name`、`id`、`aria-*`、`data-*`）透传至底层 `<input>` 元素，而 `className` 与 `style` 应用于外层包装节点；处于加载或等待提交状态时自动设置 `aria-busy`。

### Input 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | 受控输入值；省略时使用非受控模式。 |
| `defaultValue` | `string` | `""` | 非受控初始值。 |
| `type` | `"text" \| "password" \| "number" \| "tel" \| "email"` | `"text"` | 原生输入类型；`"number"` 类型依然发布字符串文本模型。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 字段尺寸（优先采用距离字段最近的配置）。 |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | 外观变体（优先采用距离字段最近的配置）。 |
| `disabled` | `boolean` | - | 是否禁用，依次读取 `Input`、`Input.Group`、`Form.Item` 和 `Form`；输入法组合期间切为禁用会丢弃未完成组字并保留已接受的值。 |
| `readOnly` | `boolean` | - | 是否只读（只读输入框仍可聚焦），依次读取 `Input`、`Input.Group`、`Form.Item` 和 `Form`；组合期间切为只读同样丢弃未完成组字。 |
| `error` | `boolean` | - | 是否展示错误状态外观。 |
| `hint` | `boolean` | `false` | 是否启用浮动提示标签。 |
| `line` | `boolean` | `true` | 是否显示聚焦底边线。 |
| `placeholder` | `string` | - | 原生输入占位提示。 |
| `autoFocus` | `boolean` | `false` | 挂载时是否请求初始焦点。 |
| `enterKeyHint` | `InputHTMLAttributes<HTMLInputElement>["enterKeyHint"]` | - | 软键盘回车键提示文案。 |
| `ariaLabel` | `string` | - | 输入元素无障碍名称。 |
| `textColor` | `string` | - | 字段文字颜色。 |
| `focusColor` | `string` | - | 聚焦时的字段主题色。 |
| `blurColor` | `string` | - | 未聚焦时的字段边框/边线色。 |
| `clearable` | `boolean` | `false` | 字段可编辑且非空时是否显示清空按钮。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | `""` | 清空操作写入的结果值。 |
| `emptyValues` | `readonly unknown[]` | - | 整体覆盖继承的判空值集合，用于阅读态空态与必填校验。 |
| `emptyText` | `string` | - | 阅读态下值为空时展示的文本。 |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | - | 正数限制输入最大长度；传入带 `errorOnly: true` 的对象时仅标记超长错误而不截断文本。 |
| `showWordLimit` | `boolean` | `false` | 是否显示字数统计。 |
| `wordLength` | `(value: string) => number` | - | 自定义字符计数函数；直输过程中若该函数同步换值、锁定或卸载输入框，当次编辑取消。 |
| `wordSlice` | `(value: string, maxLength: number) => string` | - | 与 `wordLength` 配套的自定义文本截断函数；直输过程中若同步换值、锁定或卸载输入框，当次编辑取消。 |
| `modelModifiers` | `{ trim?: boolean }` | - | 配置 `{ trim: true }` 时在模型更新与提交时统一裁剪首尾空白。 |
| `loading` | `boolean` | `false` | 显示加载等待反馈（输入框仍保持可编辑）。 |
| `loadingMode` | `"default" \| "line"` | `"default"` | 加载反馈样式（行内指示器或底部进度线）。 |
| `editMode` | `"direct" \| "popup"` | `"direct"` | 编辑方式：`"direct"` 原地编辑，`"popup"` 轻触打开延迟编辑弹层。 |
| `open` | `boolean` | - | 受控控制延迟编辑弹层显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控延迟编辑弹层初始显隐状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 延迟编辑弹层传送容器，传 `false` 在原地渲染。 |
| `beforeCommit` | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | - | 延迟编辑草稿提交守卫，可通过返回值或 `done(allowed)` 放行/拒绝，通过 `context.signal` 监听取消。 |
| `readPretty` | `boolean` | - | 是否切换为阅读态展示。 |
| `instanceRef` | `Ref<InputHandle>` | - | 获取 `InputHandle` 控制实例（见下方“Input 实例方法”）。 |

### Input 渲染属性

当 `prefix` 或 `suffix` 内容承担字段命名或补充说明职责时，请配合原生 `<label>` 或 ARIA 属性建立无障碍关联。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 原生输入框前置渲染内容。 |
| `suffix` | `ReactNode` | 原生输入框后置渲染内容。 |
| `loadingIcon` | `ReactNode` | 自定义行内加载指示器节点。 |
| `renderClearIcon` | `(scope: { clear: (event: MouseEvent<HTMLButtonElement>) => void; buttonProps: ButtonHTMLAttributes<HTMLButtonElement> }) => ReactNode` | 自定义清空按钮渲染函数，展开 `buttonProps` 可构建完整可访问按钮。 |
| `renderRead` | `(value: string \| null) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Input 事件回调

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

### Input 实例方法

组件 `ref`（类型 `InputInstance`）直接指向底层原生 `HTMLInputElement`；通过 `instanceRef` 属性可获取 `InputHandle` 控制实例（在延迟编辑弹层处于收起状态时同样可直接调用以请求打开并操作输入框）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦输入框（延迟编辑收起时会先请求打开编辑器再聚焦）。 |
| `blur` | `() => void` | 使当前输入框失焦。 |
| `select` | `() => void` | 选中输入框内的全部文本。 |
| `inputRef` | `readonly HTMLInputElement \| null` | 读取当前已挂载的原生 `<input>` 元素引用。 |

### InputPassword 属性

`InputPassword`（`Input.Password`）继承除 `type` 外的全部 `Input` 属性、渲染属性、事件与 `ref` / `instanceRef`（`type` 由密码组件内部管理）。外层 `fieldset` 禁用时，显隐切换按钮同样遵循原生禁用规则（含首个 `legend` 例外）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `visibility` | `boolean` | - | 受控控制明文密码是否可见。 |
| `defaultVisibility` | `boolean` | `false` | 非受控初始密码明文可见状态。 |
| `visibilityToggle` | `boolean` | `true` | 是否显示尾部密码显隐切换按钮。 |

### InputPassword 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onVisibilityChange` | `(visible: boolean) => void` | 点击显隐切换按钮时首先触发，报告拟切换的可见状态。 |
| `onVisibilityUpdate` | `(visible: boolean) => void` | 紧随 `onVisibilityChange` 触发，报告同一目标可见状态。 |

### InputGroup 与 InputGroupLabel

`InputGroup`（`Input.Group`）用于组合相邻输入控件，`ref`（`InputGroupInstance`）指向原生 `HTMLDivElement`；`InputGroupLabel`（`Input.GroupLabel`）用于渲染组标签文本或节点（用作字段名时请通过原生 `<label>` 或 ARIA 与实际输入控件建立关联，`ref` 指向 `HTMLSpanElement`）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - | 为组内子控件提供可覆盖的默认尺寸。 |
| `variant` | `"filled" \| "outline" \| "standard"` | - | 为组内子控件提供可覆盖的默认外观变体。 |
| `disabled` | `boolean` | - | 为组内子控件提供可覆盖的默认禁用状态。 |
| `readOnly` | `boolean` | - | 为组内子控件提供可覆盖的默认只读状态。 |
| `hint` | `boolean` | - | 为组内子控件提供可覆盖的默认浮动提示状态。 |

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-input-caret-color` | 覆盖 `Input` 输入光标颜色；默认引用共享变量 `--mp-field-caret-color`（其默认值为 `currentColor`）。 |
