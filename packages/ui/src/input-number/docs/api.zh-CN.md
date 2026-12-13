## InputNumber API

从 `@maple-design/ui-react/input-number` 导入 `InputNumber`、`InputNumberProps`、`InputNumberHandle` 和 `InputNumberInstance`。样式入口为 `@maple-design/ui-react/input-number/style`。

### 属性

输入编辑期间允许保留中间过渡文本，提交时统一按生效的 `min`、`max` 边界和 `precision` 规范化。步进按钮使用输入框获得焦点后生效的当前数值与边界限制；长按连续步进跟踪发起该手势的指针，若外层原生 `fieldset` 被禁用会立即终止长按，重新启用后需再次按下。弹层延迟编辑模式下连续步进后立即确认，始终提交最新草稿。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number \| null` | - | 受控数值模型（`InputNumberValue` 支持数字、`null` 或 `undefined`）。 |
| `defaultValue` | `number` | - | 非受控初始数值。 |
| `min` | `number` | - | 提交允许的最小值下界。 |
| `max` | `number` | - | 提交允许的最大值上界。 |
| `step` | `number` | `1` | 每次增减步进的间隔值。 |
| `precision` | `number` | - | 提交与展示规范化的小数位数精度。 |
| `formatter` | `(text: string) => string` | - | 将数值文本格式化为展示文本；处理输入时若回调同步换值、锁定或卸载字段，当次编辑取消。 |
| `parser` | `(text: string) => string` | - | 将输入的展示文本还原为数值文本；处理输入时若回调同步换值、锁定或卸载字段，当次编辑取消。 |
| `mode` | `"embed" \| "button" \| "input"` | `"embed"` | 布局模式：`"embed"` 内嵌步进按钮，`"button"` 两侧独立步进按钮，`"input"` 纯输入框外观。 |
| `incrementButton` | `boolean` | `true` | 是否显示增加（加号）步进按钮。 |
| `decrementButton` | `boolean` | `true` | 是否显示减少（减号）步进按钮。 |
| `press` | `boolean` | `true` | 是否支持按住步进按钮连续触发增减。 |
| `disableInput` | `boolean` | `false` | 仅禁止键盘打字输入，保留步进按钮操作。 |
| `disableIncrement` | `boolean` | `false` | 单独禁用增加步进按钮。 |
| `disableDecrement` | `boolean` | `false` | 单独禁用减少步进按钮。 |
| `disabled` | `boolean` | - | 禁用整个数字输入字段。 |
| `readOnly` | `boolean` | - | 将字段设为只读。 |
| `clearable` | `boolean` | `false` | 是否显示清空按钮。 |
| `emptyValue` | `NumberModel \| (() => NumberModel)` | - | 清空操作写入的值（支持函数计算；直输清空时若该函数同步换值、锁定或卸载字段，当次清空取消）。 |
| `emptyValues` | `readonly unknown[]` | `[null, undefined]` | 判定为空值的列表。 |
| `modelEvent` | `"change" \| "input"` | `"change"` | 触发模型值更新的时机（失焦/步进提交 `"change"` 或每次键入 `"input"`）。 |
| `editMode` | `"direct" \| "popup"` | `"direct"` | 编辑模式：`"direct"` 原地编辑，`"popup"` 在弹层内编辑草稿并在确认后发布。 |
| `open` | `boolean` | - | 受控控制弹层编辑器显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控弹层编辑器初始显隐。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 弹层编辑器挂载目标容器。 |
| `beforeCommit` | `(payload: { value: NumberModel; previousValue: NumberModel }, done: BeforeHookDone, context: { signal: AbortSignal }) => BeforeHookResult` | - | 提交守卫，支持返回布尔值、Promise 或调用 `done`，被拒绝后可继续重试。 |
| `readPretty` | `boolean` | - | 是否启用只读阅读态展示。 |
| `emptyText` | `string` | `"-"` | 阅读态下值为空时的占位文本。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 字段尺寸。 |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | 字段外观变体。 |
| `hint` | `boolean` | `false` | 是否开启浮动提示线样式。 |
| `error` | `boolean` | - | 是否呈现错误状态外观。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `loading` | `boolean` | `false` | 是否展示加载状态。 |
| `loadingMode` | `"default" \| "line"` | `"default"` | 加载反馈模式。 |
| `instanceRef` | `Ref<InputNumberHandle>` | - | 获取 `InputNumberHandle` 控制实例。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 字段内部前置内容。 |
| `suffix` | `ReactNode` | 字段内部后置内容。 |
| `prepend` | `ReactNode` | 字段外壳左侧外部附加内容。 |
| `append` | `ReactNode` | 字段外壳右侧外部附加内容。 |
| `plus` | `ReactNode` | 自定义增加步进按钮内部图标或内容。 |
| `minus` | `ReactNode` | 自定义减少步进按钮内部图标或内容。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数，需透传 `scope.buttonProps`。 |
| `renderRead` | `(value: NumberModel, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: NumberModel) => void` | 模型数值更新时触发。 |
| `onChange` | `(value: NumberModel, event: Event) => void` | 模型数值更新时触发，同时传入触发事件。 |
| `onInput` | `(value: NumberModel, text: string, event: Event) => void` | 输入过程中触发，接收解析数值、当前展示文本与原生事件。 |
| `onCommit` | `(value: NumberModel, event: Event) => void` | 编辑最终确认提交时触发。 |
| `onStep` | `(value: number, direction: "add" \| "subtract", event: Event) => void` | 步进按钮成功增减后触发，附带新值、步进方向与事件。 |
| `onClear` | `(event: Event) => void` | 点击清空按钮时触发。 |
| `onCommitError` | `(error: unknown) => void` | 直输编辑模式下 `beforeCommit` 守卫抛出异常或拒绝时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐请求变化时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | 输入框失去焦点时触发。 |

### 实例方法

组件 `ref`（`InputNumberInstance`）指向底层原生 `HTMLInputElement`；通过 `instanceRef` 属性可获取 `InputNumberHandle` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦输入框（弹层收起时会请求打开弹层编辑器）。 |
| `blur` | `() => void` | 使输入框失焦。 |
| `select` | `() => void` | 选中输入框中的文本。 |
| `inputRef` | `readonly HTMLInputElement \| null` | 读取当前挂载的原生 `<input>` 元素引用。 |
