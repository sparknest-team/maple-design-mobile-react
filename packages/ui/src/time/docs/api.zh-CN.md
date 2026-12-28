## API

从 `@maple-design/ui-react/time` 导入 `Time`（含 `Time.Picker`）、`TimePicker` 及类型 `TimeProps`、`TimePickerProps`、`TimeInstance`、`TimePickerInstance`、`TimePickerActions`，从 `@maple-design/ui-react/time/style` 导入组件样式。

### Time Props

字段只要显式传入 `value` 属性即进入受控模式（即使值为 `undefined`）；非受控用法请省略 `value` 并设置 `defaultValue`。直输模式下，若 `emptyValue` 工厂函数或 `onClear` 同步替换值、禁用字段或卸载组件，本次清空会被取消；原生 `fieldset` 禁用时会关闭直输时间面板并丢弃未提交草稿（首个 `legend` 内的控件遵循原生例外）；空间受限时直输弹层内部可滚动并保持底部操作区可见。取消弹层编辑会终止滚轮动画并丢弃尚未发布的草稿选值；启用 `hideDisabledOptions` 隐藏禁用项后，滚轮保留键盘焦点且仍合法的当前值保持选中。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控时间值（支持格式化字符串、时间戳数值或 `Date`）。 | `TimeValue \| null \| undefined` | - |
| `defaultValue` | 非受控初始时间值。 | `TimeValue` | - |
| `format` | 时间展示与输出格式。 | `string` | `'HH:mm:ss'` |
| `use12Hours` | 是否启用十二小时制（AM/PM）滚轮与格式。 | `boolean` | `false` |
| `timeFields` | 显式指定面板可见的时间滚轮列。 | `readonly TimePickerField[]` | - |
| `step` | 配置时、分、秒各自的步进间隔。 | `TimeStep` | - |
| `min` | 允许选择的最早时间边界（含端点）。 | `string` | - |
| `max` | 允许选择的最晚时间边界（含端点）。 | `string` | - |
| `disabledHours` | 返回禁用小时列表的规则函数。 | `TimeDisabledRules['disabledHours']` | - |
| `disabledMinutes` | 返回禁用分钟列表的规则函数。 | `TimeDisabledRules['disabledMinutes']` | - |
| `disabledSeconds` | 返回禁用秒数列表的规则函数。 | `TimeDisabledRules['disabledSeconds']` | - |
| `hideDisabledOptions` | 是否在滚轮中直接隐藏被禁用的时、分、秒选项。 | `boolean` | `false` |
| `disableConfirm` | 面板内有效选择是否无需确认按钮立即提交。 | `boolean` | `false` |
| `showNowButton` | 面板底部是否显示“此刻”快捷操作。 | `boolean` | `true` |
| `editMode` | 编辑模式：移动端弹层或桌面端直输下拉面板。 | `'popup' \| 'direct'` | `'popup'` |
| `open` | 受控控制时间面板或弹层显隐。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始面板显隐状态。 | `boolean` | `false` |
| `openTriggerTarget` | 点击打开面板的区域：整个字段或仅尾部图标按钮。 | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | `editMode="direct"` 下是否允许在输入框内直接键入时间文本。 | `boolean` | `false` |
| `popupContainer` | 弹层挂载容器（优先级高于 `popupProps.popupContainer`，传 `false` 原位挂载）。 | `string \| HTMLElement \| false` | - |
| `popupProps` | 直输下拉浮层外观配置（可接收 `onOpen` 与 `onClose` 通知，开关状态请在字段顶层配置）。 | `TimePopupPresentationProps<Partial<TriggerProps>>` | - |
| `timePickerProps` | 内嵌 `TimePicker` 面板外观配置（模型、规则与事件由字段顶层提供）。 | `TimePanelPresentationProps<TimePickerProps>` | - |
| `pickerProps` | 透传给底层滚轮 `Picker` 的外观参数。 | `TimeWheelPresentationProps<PickerProps>` | - |
| `beforeCommit` | 显式保存前的异步守卫，接收 `({ value, previousValue }, done, { signal })`。 | `CommitGuard<TimeModelValue>` | - |
| `clearable` | 是否显示清空按钮。 | `boolean` | `false` |
| `emptyValue` | 清空时写入的模型值或工厂函数。 | `TimeModelValue \| (() => TimeModelValue)` | `undefined` |
| `emptyValues` | 判定为空值的列表。 | `readonly unknown[]` | `[null, undefined, '']` |
| `disabled` | 禁用字段编辑与弹层打开。 | `boolean` | `undefined` |
| `readOnly` | 设为只读状态。 | `boolean` | `undefined` |
| `readPretty` | 切换为格式化纯阅读文本展示。 | `boolean` | `undefined` |
| `emptyText` | 纯阅读态下空值的占位文案。 | `string` | `'-'` |
| `placeholder` | 未选择时间时的占位文案。 | `string` | - |
| `size` | 直输字段及延迟编辑触发入口尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 直输字段边框与底色变体。 | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `hint` | 直输字段是否启用浮动提示。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 显示加载反馈（编辑触发入口仍保持可打开）。 | `boolean` | `false` |
| `loadingMode` | 加载指示器形态。 | `'default' \| 'line'` | `'default'` |

### Time Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `prefix` | `ReactNode` | 字段前置内容节点。 |
| `suffix` | `ReactNode` | 字段后置附加内容节点。 |
| `renderSelected` | `() => ReactNode` | 自定义字段内已选时间值的展示内容。 |
| `renderSuffixIcon` | `(scope: TimeSuffixIconSlotProps) => ReactNode` | 自定义尾部时间触发图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮图标。 |
| `renderRead` | `(scope: { value: TimeModelValue; text: string }) => ReactNode` | 自定义 `readPretty` 纯阅读态展示内容。 |
| `renderExtra` | `() => ReactNode` | 自定义时间面板底部附加说明区。 |
| `renderActions` | `(actions: TimePickerActions) => ReactNode` | 自定义面板底部操作栏，可通过 `actions.canConfirm` 控制确认按钮禁用态。 |

### Time Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: TimeModelValue) => void` | 时间模型值提交更新时触发。 |
| `onChange` | `(value: TimeModelValue, date: Date \| undefined) => void` | 已提交的时间值发生变化时触发。 |
| `onSelect` | `(value: string, date: Date) => void` | 面板滚轮滚动产生草稿选择时触发。 |
| `onConfirm` | `(value: string, date: Date) => void` | 有效确认时间选择时触发。 |
| `onClear` | `() => void` | 执行清空操作时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 请求打开或关闭编辑器时触发。 |

### Time Methods

通过 `ref` 获取 `TimeInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦直输输入框或延迟编辑触发器（单时间字段忽略 `index`，范围字段 `0` 对应开始端、`1` 对应结束端）。 |
| `blur` | `() => void` | 移出焦点并在直输模式下收起下拉面板。 |

### TimePicker Props

独立面板 `TimePicker`（同 `Time.Picker`）在显式传入 `value={undefined}` 时同样保持受控空值状态。`ref`（类型 `TimePickerInstance`）指向面板根 `HTMLDivElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控时间值。 | `TimeValue` | - |
| `defaultValue` | 非受控初始时间值。 | `TimeValue` | - |
| `disableConfirm` | 设为 `true` 时有效滚轮选择立即提交；默认需点击确认提交。 | `boolean` | `false` |
| `format` | 时间格式字符串。 | `string` | `'HH:mm:ss'` |
| `use12Hours` | 是否使用十二小时制。 | `boolean` | `false` |
| `timeFields` | 显式控制可见的滚轮列。 | `readonly TimePickerField[]` | - |
| `step` | 时、分、秒步长配置。 | `TimeStep` | - |
| `min` | 包含端点的最小可选时间。 | `string` | - |
| `max` | 包含端点的最大可选时间。 | `string` | - |
| `disabledHours` | 禁用小时计算函数。 | `TimeDisabledRules['disabledHours']` | - |
| `disabledMinutes` | 禁用分钟计算函数。 | `TimeDisabledRules['disabledMinutes']` | - |
| `disabledSeconds` | 禁用秒数计算函数。 | `TimeDisabledRules['disabledSeconds']` | - |
| `hideDisabledOptions` | 是否从滚轮中隐藏禁用选项。 | `boolean` | `false` |
| `showNowButton` | 是否显示“此刻”快捷按钮。 | `boolean` | `true` |
| `disabled` | 是否禁用滚轮与操作按钮。 | `boolean` | `false` |
| `readOnly` | 是否将面板设为只读。 | `boolean` | `false` |
| `elevation` | 独立面板卡片阴影层级。 | `boolean \| number` | `false` |
| `pickerProps` | 底层滚轮外观配置。 | `TimeWheelPresentationProps<PickerProps>` | - |

### TimePicker Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | 面板底部自定义附加内容。 |
| `renderActions` | `(actions: TimePickerActions) => ReactNode` | 自定义底部操作按钮区（`actions` 提供 `value`、`canConfirm`、`nowDisabled`、`selectNow()`、`confirm()`）。 |

### TimePicker Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string) => void` | 时间模型提交变更时触发。 |
| `onSelect` | `(value: string, date: Date) => void` | 滚轮草稿选择变化时触发。 |
| `onChange` | `(value: string, date: Date) => void` | 已提交值发生改变时触发。 |
| `onConfirm` | `(value: string, date: Date) => void` | 确认提交有效时间时触发。 |

## Types

```ts
import {
  Time,
  TimePicker,
  type TimeActionsSlotProps,
  type TimeDisabledRules,
  type TimeEmits,
  type TimeExpose,
  type TimeInstance,
  type TimeModelValue,
  type TimePanelPresentationProps,
  type TimePickerActions,
  type TimePickerEmits,
  type TimePickerField,
  type TimePickerInstance,
  type TimePickerProps,
  type TimePickerSlots,
  type TimePopupPresentationProps,
  type TimeProps,
  type TimeReadSlotProps,
  type TimeSlots,
  type TimeStep,
  type TimeSuffixIconSlotProps,
  type TimeValue,
  type TimeWheelPresentationProps,
} from '@maple-design/ui-react'
```

```ts
export type TimeModelValue = TimeValue | null | undefined
export type TimePickerInstance = HTMLDivElement
export type TimeReadSlotProps = Parameters<NonNullable<TimeProps["renderRead"]>>[0]
export type TimeActionsSlotProps = Parameters<NonNullable<TimeProps["renderActions"]>>[0]
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-time-panel-actions-padding` | `8px` | `padding` |
| `--mp-time-panel-background-color` | `var(--mp-sys-color-surface-overlay)` | `background` |
| `--mp-time-panel-border` | `var(--mp-sys-color-border-default)` | `border`, `border-top` |
| `--mp-time-panel-border-radius` | `8px` | `border-radius` |
| `--mp-time-picker-actions-padding` | `0 8px 12px 8px` | `padding` |
| `--mp-time-picker-body-background-color` | `#fff` | `background` |
| `--mp-time-picker-border-radius` | `4px` | `border-radius` |
| `--mp-time-picker-column-label-height` | `var(--mp-internal-temporal-panel-column-label-height)` | `height` |
| `--mp-time-picker-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-time-picker-min-width` | `290px` | `min-width` |
| `--mp-time-popover-gap` | `32px` | `max-height`, `max-width` |
| `--mp-time-popover-max-height` | `calc(100dvh - var(--mp-time-popover-gap))` | `max-height` |
| `--mp-time-popover-width` | `320px` | `width` |
| `--mp-time-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-time-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-time-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-time-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-time-panel-actions-padding: 8px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
