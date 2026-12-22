## API

从 `@maple-design/ui-react/form` 导入 `Form`、`FormItem`（或 `Form.Item`）和表单类型，从 `@maple-design/ui-react/form/style` 导入样式。

### Form Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `model` | 存放当前表单各字段值的模型对象，与各输入控件受控绑定。 | `Record<string, unknown>` | - |
| `rules` | 按字段路径配置的表单校验规则映射；`Form.Item` 自身配置的 `rules` 对该项优先。 | `FormRules` | - |
| `layout` | 表单项排布方式（横向、纵向或行内）。 | `"horizontal" \| "vertical" \| "inline"` | `"vertical"` |
| `size` | 后代字段控件默认继承的尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - |
| `itemDivider` | 是否在相邻表单项之间渲染分隔线。 | `boolean` | `false` |
| `labelAlign` | 标签文本对齐方式。 | `"start" \| "end"` | `"end"` |
| `contentAlign` | 控件内容区对齐方式。 | `"start" \| "center" \| "end"` | `"start"` |
| `autoLabelWidth` | 横向布局（`horizontal`）下是否自动对齐当前测量的最宽可见标签宽度。 | `boolean` | `false` |
| `labelColProps` | 标签列响应式栅格配置（`Form.Item` 可单独覆盖）。 | `FormColProps` | `{ span: 5, offset: 0 }` |
| `wrapperColProps` | 控件包装列响应式栅格配置（`Form.Item` 可单独覆盖）。 | `FormColProps` | `{ span: 19, offset: 0 }` |
| `labelColStyle` | 标签列行内样式（`Form.Item` 可单独覆盖）。 | `CSSProperties` | - |
| `wrapperColStyle` | 控件包装列行内样式（`Form.Item` 可单独覆盖）。 | `CSSProperties` | - |
| `labelColFlex` | 标签列固定宽度或 `flex` 值（`Form.Item` 可单独覆盖）。 | `number \| string` | - |
| `disabled` | 统一禁用后代字段（子字段或 `Form.Item` 显式传入的值可覆盖）。 | `boolean` | - |
| `readOnly` | 统一将后代字段设为只读（子字段或 `Form.Item` 可覆盖）。 | `boolean` | - |
| `readPretty` | 统一将后代字段切换为阅读态（子字段或 `Form.Item` 可覆盖）。 | `boolean` | - |
| `editMode` | 统一为后代字段设置原地直输（`"direct"`）或弹层编辑（`"popup"`）。 | `"direct" \| "popup"` | - |
| `emptyValues` | 用于阅读态空值判断与内置 `required` 校验的空值集合。 | `readonly unknown[]` | - |
| `emptyText` | 阅读态下字段值为空时统一展示的回退文案。 | `string` | - |
| `scrollToError` | 提交校验失败时自动滚动定位到 DOM 顺序中第一个（`"start"`）或最后一个（`"end"`）错误字段。 | `"start" \| "end"` | - |
| `scrollToErrorOffsetY` | 滚动定位错误字段时预留的顶部偏移空间（像素数字或 CSS 长度）。 | `number \| string` | `0` |

### Form Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 表单内部的 `Form.Item` 及操作按钮内容。 |

### Form Events

提交回调仅响应最新一次有效提交，并读取校验完成时最新一次渲染提交的处理器；存在未确认的打开草稿编辑器时返回 `field: "editing"` 错误。若在 `onSubmitSuccess` 或 `onSubmitFailed` 中再次触发提交，`onSubmit` 会在新提交完成后通知；回调内部的异步请求 Promise 由业务代码自行管理。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelChange` | `(model: Record<string, unknown>) => void` | 程序化重置（`resetFields`）或局部更新字段（`setFields`）后触发，用于将新模型同步回父组件状态。 |
| `onSubmit` | `(result: { values: Record<string, unknown>; errors: FormValidateErrors }, event: FormEvent<HTMLFormElement>) => void` | 表单提交校验完成后触发，无论通过或失败均收到汇总结果。 |
| `onSubmitSuccess` | `(values: Record<string, unknown>, event: FormEvent<HTMLFormElement>) => void` | 表单提交且全部字段校验通过时触发。 |
| `onSubmitFailed` | `(result: { values: Record<string, unknown>; errors: Record<string, FormSubmitError> }, event: FormEvent<HTMLFormElement>) => void` | 表单提交校验未通过或存在打开草稿时触发。 |
| `onReset` | `(event: FormEvent<HTMLFormElement>) => void` | 原生重置事件触发；点击原生 `reset` 按钮会先恢复已挂载字段记录的初值，再调用此回调。 |

### Form Methods

通过 `ref` 获取 `FormInstance` 实例（该实例本身即为扩展了以下控制方法的原生 `HTMLFormElement`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `validate` | `(callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | 校验整张表单的所有注册字段；全部通过解析为 `undefined`，失败解析为按字段路径索引的错误对象。 |
| `validateField` | `(field: string \| string[], callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | 校验单个或指定的一组字段路径；通过解析为 `undefined`，失败解析为错误对象。 |
| `clearValidate` | `(field?: string \| string[]) => void` | 清理指定字段（省略时为全部字段）的校验反馈，并作废这些字段正在进行中的异步校验结果。 |
| `resetFields` | `(field?: string \| string[]) => void` | 将指定字段（省略时为全部字段）恢复到各自首次注册记录的初始基线值，并取消打开中的编辑草稿（同一 `Form.Item` 动态切换 `field` 时按各路径独立记录初值）。 |
| `setFields` | `(data: Record<string, FormFieldData>) => void` | 通过 `FormFieldData`（`{ value?, status?, message? }`）批量写入指定字段的模型值、反馈状态或服务端校验提示。 |
| `scrollToField` | `(field: string) => void` | 在目标已注册字段所属的滚动容器中将其滚动至可见区域。 |

### FormItem Props

`Form.Item` 同时支持覆盖 `Form` 上的布局属性（`layout`、`labelAlign`、`contentAlign`、`labelColProps`、`wrapperColProps`、`labelColStyle`、`wrapperColStyle`、`labelColFlex`）与字段继承属性（`size`、`disabled`、`readOnly`、`readPretty`、`editMode`、`emptyValues`、`emptyText`）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `field` | 字段名、点号路径或数组路径（如 `"rows[0].name"`）；动态改绑 `field` 时自动切换注册路径并取消该项已开启的编辑器。 | `string` | `""` |
| `rules` | 当前表单项专属校验规则（支持函数校验器或带 `safeParseAsync` 的 Schema），优先于 `Form` 上的同名路径规则。 | `FormRule \| FormRule[]` | - |
| `htmlFor` | 与控件原生 `id` 配对以显式指定标签关联目标（显式关联滑块控件时，仅当原生事件路径经过标签元素的点击才会聚焦滑块）。 | `string` | - |
| `labelComponent` | 标签容器渲染元素标签（如为多控件组合命名时可改用 `"div"` 或 `"span"`）。 | `string` | `"label"` |
| `hideLabel` | 是否隐藏可见标签区域。 | `boolean` | `false` |
| `tooltip` | 标签旁渲染可键盘聚焦的问号提示气泡文案。 | `string` | - |
| `showColon` | 是否在标签文本后显示冒号。 | `boolean` | `false` |
| `required` | 开启内置必填校验并显示必填星号标记。 | `boolean` | `false` |
| `hideAsterisk` | 必填时是否隐藏视觉星号标记。 | `boolean` | `false` |
| `asteriskPosition` | 必填星号相对于标签文本的位置。 | `"start" \| "end"` | `"start"` |
| `validateTrigger` | 自动触发校验的事件时机，支持 `"change"`、`"input"`、`"focus"`、`"blur"`、`"clear"` 或其数组；传空数组 `[]` 表示仅在手动校验和表单提交时触发。 | `FormValidateTrigger \| readonly FormValidateTrigger[]` | `"change"` |
| `validateStatus` | 显式覆盖当前表单项展示的校验状态。 | `"success" \| "warning" \| "danger" \| "validating"` | - |
| `feedback` | 是否在支持的字段控件上启用校验状态反馈样式。 | `boolean` | `false` |
| `noStyle` | 仅注册字段上下文而不渲染外层表单项行结构，常用于在外层 `Form.Item` 内嵌套注册多个子字段。 | `boolean` | `false` |
| `rowProps` | 透传给表单项外层 `Row` 的栅格行属性。 | `RowProps` | - |
| `rowClass` | 表单项外层行自定义类名。 | `PopupClassValue` | - |
| `contentClass` | 控件内容区自定义类名。 | `PopupClassValue` | - |
| `contentFlex` | 控件内容容器是否默认启用 `flex` 排布。 | `boolean` | `true` |

### FormItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode` | 表单项可见标签文字或自定义节点。 |
| `help` | `ReactNode` | 自定义帮助说明文字或节点（当存在可见校验错误时，错误提示优先于 `help` 展示）。 |
| `extra` | `ReactNode` | 始终展示在字段下方的辅助说明内容。 |
| `children` | `ReactNode` | 表单项包裹的输入控件内容。 |

### FormItem Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValidate` | `(valid: boolean) => void` | 对该表单项执行显式校验完成时触发，传入当前是否通过。 |

### FormItem Methods

通过 `ref` 获取 `FormItemInstance` 实例（扩展自根部原生 `HTMLDivElement`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `validate` | `() => Promise<FormValidatedError \| undefined>` | 单独触发当前表单项校验。 |
| `clearValidate` | `() => void` | 清除当前表单项的校验提示与状态。 |
| `resetValidation` | `() => void` | 重置当前表单项的内部校验状态。 |
| `resetField` | `() => void` | 将当前字段值恢复为记录的初始基线值并清理校验反馈。 |
| `reset` | `() => void` | 同 `resetField()`，重置当前表单项字段值与校验状态。 |

### Form Hooks

| API | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `useFormItem` | `() => UseFormItemReturn` | 在自定义表单控件内部读取继承的字段状态（禁用、尺寸、错误等）并转发受支持的 `validateTrigger` 事件。 |
| `useFormErrorDescription` | `() => string \| undefined` | 获取当前可见校验错误或显式 `help` 元素的无障碍关联 `aria-describedby` ID。 |
| `Form.useForm` | `() => { form: FormProvider \| undefined }` | 读取外层最近的 `Form` 控制器上下文。 |
| `Form.useValidation` | `typeof useValidation` | 为自定义复合字段创建独立的校验作用域。 |
| `formProps` | `typeof formProps` | `Form` 运行时默认属性定义对象。 |
| `formItemProps` | `typeof formItemProps` | `Form.Item` 运行时默认属性定义对象。 |
| `Form.setPropsDefaults` | `(defaults: Partial<FormProps>) => void` | 修改当前组件库实例中 `Form` 的全局默认属性。 |
| `Form.Item.setPropsDefaults` | `(defaults: Partial<FormItemProps>) => void` | 修改当前组件库实例中 `Form.Item` 的全局默认属性。 |

## Types

```ts
import {
  mapValidateStatusToSemanticStatus,
  FormItem,
  Form,
  useFormErrorDescription,
  useFormItem,
  type FormBeforeFieldCommit,
  type FormColProps,
  type FormContentAlign,
  type FormEditingError,
  type FormEmits,
  type FormFieldController,
  type FormFieldData,
  type FormFieldEditMode,
  type FormInstance,
  type FormItemAsteriskPosition,
  type FormItemInstance,
  type FormItemProps,
  type FormItemSlots,
  type FormItemValidateStatus,
  type FormLabelAlign,
  type FormLabelFlex,
  type FormLayout,
  type FormLayoutProps,
  type FormProps,
  type FormProvider,
  type FormRule,
  type FormRuleContext,
  type FormRules,
  type FormSlots,
  type FormSubmitError,
  type FormValidatedError,
  type FormValidateErrors,
  type FormValidateTrigger,
  type UseFormItemOptions,
} from '@maple-design/ui-react'
```

```ts
export type FormItemAsteriskPosition = "start" | "end"
export type FormItemValidateStatus = "success" | "warning" | "danger" | "validating"
export type FormSubmitError = FormValidatedError | FormEditingError
export type FormLayout = "horizontal" | "vertical" | "inline"
export type FormFieldEditMode = NonNullable<FormProps["editMode"]>
export type FormBeforeFieldCommit = CommitGuard<unknown>
export type FormLabelAlign = "start" | "end"
export type FormContentAlign = "start" | "center" | "end"
export type FormColProps = ColProps
export type FormLabelFlex = string | number
export type FormRules = Record<string, FormRule | FormRule[]>
```

## 使用说明与边界行为

- 校验器同步抛错或返回被拒绝的 Promise 时，由失焦等事件触发的自动校验以及表单提交会通过所属窗口的 `reportError` 报告异常（环境不支持时回退到控制台），清理加载态后可再次校验或提交；主动调用 `validate()` 或 `validateField()` 时，由调用方自行处理返回 Promise 的拒绝。
- 校验执行期间，若模型中的嵌套字段值或校验规则发生变化（包括原地修改规则对象后触发重渲染），旧校验结果不会更新字段反馈或触发提交回调；提交校验期间打开任意字段的延迟编辑器会使当次提交立即失效（即使该编辑器在校验完成前关闭）。
- 提交与重置由接收事件的原生 `<form>` 处理：弹层内通过 React Portal 渲染的独立表单各自处理提交与重置，表单外部按钮可通过原生 `form` 属性按 `id` 关联目标表单。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-form-extra-margin-top` | `6px` | `margin-top` |
| `--mp-form-extra-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-form-extra-text-font-size` | `12px` | `font-size` |
| `--mp-form-help-line-height` | `1.4` | `line-height` |
| `--mp-form-item-asterisk-margin` | `4px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-form-item-label-gap` | `12px` | `margin-inline-end`, `padding-inline-end` |
| `--mp-form-item-label-width` | `88px` | `flex`, `width` |
| `--mp-form-label-line-height` | `1.4` | `line-height` |
| `--mp-form-label-min-height` | `24px` | `min-height` |
| `--mp-form-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-form-required-symbol-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-form-size-md-item-margin-bottom` | `16px` | `margin-bottom`, `padding-block-start` |
| `--mp-form-size-md-label-font-size` | `14px` | `font-size` |
| `--mp-form-tooltip-margin-left` | `var(--mp-sys-space-2)` | `padding-inline-start` |
| `--mp-form-tooltip-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-form-vertical-label-margin-bottom` | `8px` | `margin-bottom` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-form-extra-text-color: var(--mp-sys-color-content-secondary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
