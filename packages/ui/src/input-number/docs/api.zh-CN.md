## API

从 `@maple-design/ui-react/input-number` 导入 `InputNumber`、`InputNumberProps`、`InputNumberHandle` 和 `InputNumberInstance`。样式入口为 `@maple-design/ui-react/input-number/style`。

### InputNumber Props

输入编辑期间允许保留中间过渡文本，提交时统一按生效的 `min`、`max` 边界和 `precision` 规范化。步进按钮使用输入框获得焦点后生效的当前数值与边界限制；长按连续步进跟踪发起该手势的指针，若外层原生 `fieldset` 被禁用会立即终止长按，重新启用后需再次按下。弹层延迟编辑模式下连续步进后立即确认，始终提交最新草稿。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控数值模型（`InputNumberValue` 支持数字、`null` 或 `undefined`）。 | `number \| null` | - |
| `defaultValue` | 非受控初始数值。 | `number` | - |
| `min` | 提交允许的最小值下界。 | `number` | - |
| `max` | 提交允许的最大值上界。 | `number` | - |
| `step` | 每次增减步进的间隔值。 | `number` | `1` |
| `precision` | 提交与展示规范化的小数位数精度。 | `number` | - |
| `formatter` | 将数值文本格式化为展示文本；处理输入时若回调同步换值、锁定或卸载字段，当次编辑取消。 | `(text: string) => string` | - |
| `parser` | 将输入的展示文本还原为数值文本；处理输入时若回调同步换值、锁定或卸载字段，当次编辑取消。 | `(text: string) => string` | - |
| `mode` | 布局模式：`"embed"` 内嵌步进按钮，`"button"` 两侧独立步进按钮，`"input"` 纯输入框外观。 | `"embed" \| "button" \| "input"` | `"embed"` |
| `incrementButton` | 是否显示增加（加号）步进按钮。 | `boolean` | `true` |
| `decrementButton` | 是否显示减少（减号）步进按钮。 | `boolean` | `true` |
| `press` | 是否支持按住步进按钮连续触发增减。 | `boolean` | `true` |
| `disableInput` | 仅禁止键盘打字输入，保留步进按钮操作。 | `boolean` | `false` |
| `disableIncrement` | 单独禁用增加步进按钮。 | `boolean` | `false` |
| `disableDecrement` | 单独禁用减少步进按钮。 | `boolean` | `false` |
| `disabled` | 禁用整个数字输入字段。 | `boolean` | - |
| `readOnly` | 将字段设为只读。 | `boolean` | - |
| `clearable` | 是否显示清空按钮。 | `boolean` | `false` |
| `emptyValue` | 清空操作写入的值（支持函数计算；直输清空时若该函数同步换值、锁定或卸载字段，当次清空取消）。 | `NumberModel \| (() => NumberModel)` | - |
| `emptyValues` | 判定为空值的列表。 | `readonly unknown[]` | `[null, undefined]` |
| `modelEvent` | 触发模型值更新的时机（失焦/步进提交 `"change"` 或每次键入 `"input"`）。 | `"change" \| "input"` | `"change"` |
| `editMode` | 编辑模式：`"direct"` 原地编辑，`"popup"` 在弹层内编辑草稿并在确认后发布。 | `"direct" \| "popup"` | `"direct"` |
| `open` | 受控控制弹层编辑器显隐。 | `boolean` | - |
| `defaultOpen` | 非受控弹层编辑器初始显隐。 | `boolean` | `false` |
| `popupContainer` | 弹层编辑器挂载目标容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 提交守卫，支持返回布尔值、Promise 或调用 `done`，被拒绝后可继续重试。 | `(payload: { value: NumberModel; previousValue: NumberModel }, done: BeforeHookDone, context: { signal: AbortSignal }) => BeforeHookResult` | - |
| `readPretty` | 是否启用只读阅读态展示。 | `boolean` | - |
| `emptyText` | 阅读态下值为空时的占位文本。 | `string` | `"-"` |
| `size` | 字段尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | 字段外观变体。 | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | 是否开启浮动提示线样式。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 是否展示加载状态。 | `boolean` | `false` |
| `loadingMode` | 加载反馈模式。 | `"default" \| "line"` | `"default"` |
| `instanceRef` | 获取 `InputNumberHandle` 控制实例。 | `Ref<InputNumberHandle>` | - |

### InputNumber Slots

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

### InputNumber Events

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

### InputNumber Methods

组件 `ref`（`InputNumberInstance`）指向底层原生 `HTMLInputElement`；通过 `instanceRef` 属性可获取 `InputNumberHandle` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | 聚焦输入框（弹层收起时会请求打开弹层编辑器）。 |
| `blur` | `() => void` | 使输入框失焦。 |
| `select` | `() => void` | 选中输入框中的文本。 |
| `inputRef` | `readonly HTMLInputElement \| null` | 读取当前挂载的原生 `<input>` 元素引用。 |

## Types

```ts
import {
  InputNumber,
  inputNumberModelEvents,
  type InputNumberEmits,
  type InputNumberExpose,
  type InputNumberFormatter,
  type InputNumberHandle,
  type InputNumberInstance,
  type InputNumberMode,
  type InputNumberModelEvent,
  type InputNumberParser,
  type InputNumberProps,
  type InputNumberSize,
  type InputNumberSlots,
  type InputNumberValue,
  type InputNumberVariant,
} from '@maple-design/ui-react'
```

```ts
export type InputNumberHandle = InputHandle
export type InputNumberInstance = HTMLInputElement
export type InputNumberMode = NonNullable<InputNumberProps["mode"]>
export type InputNumberModelEvent = NonNullable<InputNumberProps["modelEvent"]>
export type InputNumberSize = NonNullable<InputNumberProps["size"]>
export type InputNumberVariant = NonNullable<InputNumberProps["variant"]>
export type InputNumberFormatter = NonNullable<InputNumberProps["formatter"]>
export type InputNumberParser = NonNullable<InputNumberProps["parser"]>
```

## CSS Variables

共享字段外观仍使用 FieldDecorator 的 `--mp-field-*` 变量。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-input-number-addon-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-input-number-addon-border-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-input-number-addon-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-input-number-border-radius` | `var(--mp-field-border-radius)` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--mp-input-number-border-width` | `1px` | `border`, `border-bottom`, `border-end-end-radius`, `border-end-start-radius`, `border-inline-end`, `border-inline-start`, `border-start-end-radius`, `border-start-start-radius`, `border-top`, `margin-inline-start` |
| `--mp-input-number-caret-color` | `var(--mp-field-caret-color)` | `caret-color` |
| `--mp-input-number-size-lg-step-button-width` | `var(--mp-sys-control-height-lg)` | `width` |
| `--mp-input-number-size-md-step-button-width` | `var(--mp-sys-control-height-md)` | `width` |
| `--mp-input-number-size-sm-step-button-width` | `var(--mp-sys-control-height-sm)` | `width` |
| `--mp-input-number-size-xl-step-button-width` | `var(--mp-sys-control-height-xl)` | `width` |
| `--mp-input-number-size-xs-step-button-width` | `var(--mp-sys-control-height-xs)` | `width` |
| `--mp-input-number-step-button-active-background-color` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-input-number-step-button-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-input-number-step-button-border-color` | `var(--mp-sys-color-border-subtle)` | `border-inline-end`, `border-inline-start`, `border-top` |
| `--mp-input-number-step-button-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-input-number-step-button-disabled-color` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-input-number-step-button-hover-background-color` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-input-number-step-button-icon-size` | `14px` | `font-size` |
| `--mp-input-number-step-button-transition-duration` | `0.2s` | `transition` |
| `--mp-input-number-step-button-width` | `var(--mp-sys-control-height-md)` | `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-input-number-addon-background-color: var(--mp-sys-color-surface-muted);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
