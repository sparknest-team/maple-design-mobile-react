## API

从 `@maple-design/ui-react/verification-code` 导入 `VerificationCode`、`VerificationCodeProps` 和 `VerificationCodeInstance`。样式入口为 `@maple-design/ui-react/verification-code/style`。

### VerificationCode Props

需要保留前导零时始终使用字符串码值。所有原生输入格均自动声明 `autocomplete="off"`；通过 `ariaLabel` 或原生 `aria-label`、`aria-describedby` 为验证码组命名和说明时，每个单格的无障碍标签会自动包含其序号位置。弹层延迟编辑（`editMode="popup"`）关闭或取消后，紧随其后来自该编辑器的排队输入与粘贴事件也会被丢弃。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控字符串验证码值。 | `string \| null` | `undefined` |
| `defaultValue` | 非受控初始验证码字符串。 | `string` | `''` |
| `length` | 验证码输入格数量（正整数）。 | `number` | `6` |
| `type` | 允许输入的字符类别（纯数字、任意文本或字母数字）。 | `'digit' \| 'text' \| 'alphanumeric'` | `'digit'` |
| `formatter` | 单格输入字符格式化转换函数。 | `(character: string, index: number) => string` | - |
| `masked` | 是否遮蔽隐藏已输入的字符。 | `boolean` | `false` |
| `maskSymbol` | 开启 `masked` 时展示的遮蔽符号。 | `string` | `'•'` |
| `gutter` | 相邻输入格之间的间距（设为 `0` 或 `'0px'` 时启用紧凑叠边模式）。 | `number \| string` | - |
| `align` | 输入格组在容器内的对齐方式。 | `'start' \| 'center' \| 'end'` | `'center'` |
| `autoFocus` | 挂载后是否自动聚焦。 | `boolean` | `false` |
| `allowPaste` | 是否允许从剪贴板批量粘贴填入。 | `boolean` | `true` |
| `pasteTransform` | 粘贴文本在拆分填入前的预处理转换函数。 | `(text: string) => string` | - |
| `ariaLabel` | 验证码输入组的无障碍名称。 | `string` | - |
| `size` | 输入格尺寸档位。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 输入格边框与底色变体。 | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `disabled` | 禁用所有输入格。 | `boolean` | `undefined` |
| `readOnly` | 设为只读状态。 | `boolean` | `undefined` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `editMode` | 编辑模式：原地直输或通过弹层编辑草稿并在确认后发布。 | `'direct' \| 'popup'` | `'direct'` |
| `open` | 弹层编辑模式下的受控打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 弹层编辑模式下的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 弹层编辑器的挂载容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑提交守卫，接收 `({ value, previousValue }, done, { signal })`，可同步返回、返回 Promise 或调用 `done`。 | `FormBeforeFieldCommit<string \| null>` | - |
| `clearable` | 弹层编辑内是否显示清空动作。 | `boolean` | `false` |
| `emptyValue` | 弹层清空时写入的模型值或工厂函数。 | `string \| null \| (() => string \| null)` | `undefined` |
| `emptyValues` | 为阅读态和表单校验配置的判空值集合。 | `readonly unknown[]` | - |
| `readPretty` | 是否启用纯阅读态展示。 | `boolean` | `undefined` |
| `emptyText` | 纯阅读态为空时的占位文案。 | `string` | `'-'` |

### VerificationCode Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `separator` | `(index: number, character: string) => ReactNode` | 在第 `index` 格之后渲染自定义分隔节点，同时接收该格当前字符。 |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### VerificationCode Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | 验证码字符串请求更新时首先触发。 |
| `onChange` | `(value: string \| null) => void` | 验证码字符串变化时触发。 |
| `onInput` | `(character: string, index: number, event: Event) => void` | 单格输入字符时触发，接收输入字符、从 `0` 开始的格序号及原生事件。 |
| `onPaste` | `(value: string, event: ClipboardEvent) => void` | 粘贴文本处理时触发。 |
| `onFinish` | `(value: string) => void` | 填满全部 `length` 位且完整码值已被接受后触发（受控模式需父组件接受更新）。 |
| `onOpenChange` | `(open: boolean) => void` | 弹层编辑器请求打开或关闭时触发。 |

### VerificationCode Methods

通过 `ref` 获取 `VerificationCodeInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定从 `0` 开始的输入格；省略 `index` 时自动定位到第一个空白格，已填满时定位到最后一格。 |
| `blur` | `() => void` | 移出当前聚焦输入格或弹层编辑器的焦点。 |
| `reset` | `() => void` | 清空重置当前验证码草稿。 |

## Types

```ts
import {
  VerificationCode,
  type VerificationCodeAlign,
  type VerificationCodeEmits,
  type VerificationCodeExpose,
  type VerificationCodeFormatter,
  type VerificationCodeInstance,
  type VerificationCodeProps,
  type VerificationCodeSeparator,
  type VerificationCodeSlots,
  type VerificationCodeType,
  type VerificationCodeVariant,
} from '@maple-design/ui-react'
```

```ts
export type VerificationCodeAlign = "start" | "center" | "end"
export type VerificationCodeVariant = InputProps["variant"]
export type VerificationCodeInstance = VerificationCodeExpose
export type VerificationCodeType = "digit" | "text" | "alphanumeric"
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-verification-code-cell-background-color` | `var(--mp-field-variant-outline-background-color)` | `background` |
| `--mp-verification-code-cell-border-color` | `var(--mp-field-variant-outline-border-color)` | `border`, `border-color` |
| `--mp-verification-code-cell-border-radius` | `var(--mp-field-border-radius)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--mp-verification-code-cell-border-width` | `var(--mp-field-border-width)` | `border`, `border-bottom`, `margin-inline-start`, `margin-left`, `min-height`, `padding-inline-start` |
| `--mp-verification-code-cell-height` | `initial` | `height` |
| `--mp-verification-code-cell-max-width` | `initial` | `flex` |
| `--mp-verification-code-gutter` | `var(--mp-sys-space-2)` | `gap` |
| `--mp-verification-code-input-font-size` | `initial` | `font-size` |
| `--mp-verification-code-input-text-color` | `var(--mp-field-control-text-color)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-verification-code-cell-background-color: var(--mp-field-variant-outline-background-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
