## VerificationCode API

从 `@maple-design/ui-react/verification-code` 导入 `VerificationCode`、`VerificationCodeProps` 和 `VerificationCodeInstance`。样式入口为 `@maple-design/ui-react/verification-code/style`。

### 属性

需要保留前导零时始终使用字符串码值。所有原生输入格均自动声明 `autocomplete="off"`；通过 `ariaLabel` 或原生 `aria-label`、`aria-describedby` 为验证码组命名和说明时，每个单格的无障碍标签会自动包含其序号位置。弹层延迟编辑（`editMode="popup"`）关闭或取消后，紧随其后来自该编辑器的排队输入与粘贴事件也会被丢弃。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | `undefined` | 受控字符串验证码值。 |
| `defaultValue` | `string` | `''` | 非受控初始验证码字符串。 |
| `length` | `number` | `6` | 验证码输入格数量（正整数）。 |
| `type` | `'digit' \| 'text' \| 'alphanumeric'` | `'digit'` | 允许输入的字符类别（纯数字、任意文本或字母数字）。 |
| `formatter` | `(character: string, index: number) => string` | - | 单格输入字符格式化转换函数。 |
| `masked` | `boolean` | `false` | 是否遮蔽隐藏已输入的字符。 |
| `maskSymbol` | `string` | `'•'` | 开启 `masked` 时展示的遮蔽符号。 |
| `gutter` | `number \| string` | - | 相邻输入格之间的间距。 |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | 输入格组在容器内的对齐方式。 |
| `autoFocus` | `boolean` | `false` | 挂载后是否自动聚焦。 |
| `allowPaste` | `boolean` | `true` | 是否允许从剪贴板批量粘贴填入。 |
| `pasteTransform` | `(text: string) => string` | - | 粘贴文本在拆分填入前的预处理转换函数。 |
| `ariaLabel` | `string` | - | 验证码输入组的无障碍名称。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 输入格尺寸档位。 |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | 输入格边框与底色变体。 |
| `textColor` | `string` | - | 自定义输入字符颜色。 |
| `focusColor` | `string` | - | 自定义聚焦格高亮色。 |
| `blurColor` | `string` | - | 自定义未聚焦格边框色。 |
| `disabled` | `boolean` | `undefined` | 禁用所有输入格。 |
| `readOnly` | `boolean` | `undefined` | 设为只读状态。 |
| `error` | `boolean` | `undefined` | 展示错误校验样式。 |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | 编辑模式：原地直输或通过弹层编辑草稿并在确认后发布。 |
| `open` | `boolean` | `undefined` | 弹层编辑模式下的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的非受控初始打开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 弹层编辑器的挂载容器。 |
| `beforeCommit` | `BeforeFieldCommit<string \| null>` | - | 延迟编辑提交守卫，接收 `({ value, previousValue }, done, { signal })`，可同步返回、返回 Promise 或调用 `done`。 |
| `clearable` | `boolean` | `false` | 弹层编辑内是否显示清空动作。 |
| `emptyValue` | `string \| null \| (() => string \| null)` | `undefined` | 弹层清空时写入的模型值或工厂函数。 |
| `emptyValues` | `readonly unknown[]` | - | 为阅读态和表单校验配置的判空值集合。 |
| `readPretty` | `boolean` | `undefined` | 是否启用纯阅读态展示。 |
| `emptyText` | `string` | `'-'` | 纯阅读态为空时的占位文案。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `separator` | `(index: number, character: string) => ReactNode` | 在第 `index` 格之后渲染自定义分隔节点，同时接收该格当前字符。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 验证码字符串请求更新时首先触发。 |
| `onChange` | `(value: string \| null) => void` | 验证码字符串变化时触发。 |
| `onInput` | `(character: string, index: number, event: Event) => void` | 单格输入字符时触发，接收输入字符、从 `0` 开始的格序号及原生事件。 |
| `onPaste` | `(value: string, event: ClipboardEvent) => void` | 粘贴文本处理时触发。 |
| `onFinish` | `(value: string) => void` | 填满全部 `length` 位且完整码值已被接受后触发（受控模式需父组件接受更新）。 |
| `onOpenChange` | `(open: boolean) => void` | 弹层编辑器请求打开或关闭时触发。 |

### 实例方法

通过 `ref` 获取 `VerificationCodeInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定从 `0` 开始的输入格；省略 `index` 时自动定位到第一个空白格，已填满时定位到最后一格。 |
| `blur` | `() => void` | 移出当前聚焦输入格或弹层编辑器的焦点。 |
| `reset` | `() => void` | 清空重置当前验证码草稿。 |
