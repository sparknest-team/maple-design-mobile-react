## API

从 `@maple-design/ui-react/date-range` 导入 `DateRange`、`DateRangePicker` 及其属性类型（`DateRangeProps`、`DateRangePickerProps`、`DateRangeInstance`），从 `@maple-design/ui-react/date-range/style` 导入组件样式。

字段只要显式传入 `value` 属性就进入受控模式（即使值为 `undefined`）；非受控用法省略 `value` 并设置 `defaultValue`。

同时设置 `rangeGrouping="endpoint"` 和 `showTime` 时，未选日期的空端点只显示「选择开始」或「选择结束」，为当前端点选定日期后底部按钮才显示该端点的时间；在 `part` 模式下日历底部按钮显示起止时间（无可显示时间时显示「选择时间」），进入时间视图后底部按钮显示对应日期，点击可保留选值并返回日历。弹层模式下，若结束时间早于开始时间，底部操作区上方会显示提示，修正范围后即可确认。

编辑其中一个端点时，另一个未修改的 `Date` 或时间戳端点会完整保留其实际时刻、毫秒数以及夏令时结束重复小时内的原时区偏移（无论使用系统本地时区还是显式 `timeZone`）；在同一重复小时内调整时间同样保留该端点原偏移，再次点击端点当前日期也保留原时刻与毫秒；仅更改日期时保留已有的时分秒与毫秒，若新日期的对应当地时刻因夏令时跳变不存在，则本次选择不改动草稿。

### DateRange Props

外层原生 `fieldset` 禁用时会关闭弹层编辑并将两个日期端点移出 `Tab` 顺序；直输模式下还会关闭日历并丢弃日历或文本草稿（首个 `legend` 内的控件遵循浏览器原生例外）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控日期范围元组。 | `DateSelection` | - |
| `defaultValue` | 非受控初始日期范围元组。 | `DateSelection` | - |
| `rangeGrouping` | 按逻辑分区（日期与时间，`"part"`）或按起止端点（`"endpoint"`）组织范围选择流程。 | `"part" \| "endpoint"` | `"part"` |
| `exchangeTime` | 起止顺序颠倒自动交换时是否一并交换时间部分。 | `boolean` | - |
| `type` | 日期范围选择粒度。 | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` |
| `showTime` | 是否同时选择具体时刻。 | `boolean` | `false` |
| `format` | 显示与手输解析格式。 | `string \| ((date: Date) => string)` | - |
| `valueFormat` | 模型值序列化输出格式。 | `string` | - |
| `timeZone` | IANA 时区标识。 | `string` | - |
| `min` | 允许选择的最早日期/时刻下界。 | `string \| number \| Date` | - |
| `max` | 允许选择的最晚日期/时刻上界。 | `string \| number \| Date` | - |
| `disabledDate` | 禁用特定日期回调，接收当前正在编辑的端点。 | `(date: Date, endpoint?: 0 \| 1) => boolean` | - |
| `disabledTime` | 禁用特定时刻回调，接收当前端点。 | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - |
| `editMode` | 编辑模式（原地直输或弹出编辑层）。 | `"direct" \| "popup"` | `"popup"` |
| `interactiveMode` | 范围面板交互模式：连续滚动月历（`"scroll"`）、按月翻页（`"page"`）、单周行（`"line"`）或滚轮列（`"picker"`）。 | `DateInteractiveMode` | `"scroll"` |
| `useVirtualScroll` | `"scroll"` 模式下是否开启月份虚拟化。 | `boolean` | `true` |
| `open` | 受控控制编辑层显隐。 | `boolean` | - |
| `defaultOpen` | 非受控初始显隐状态。 | `boolean` | `false` |
| `openTriggerTarget` | 点击字段整体或仅点击图标打开面板。 | `"field" \| "icon"` | `"field"` |
| `inputEditable` | 直输模式下是否允许手动输入文本。 | `boolean` | `true` |
| `popupContainer` | 弹层挂载容器（顶层配置优先，传 `false` 原位挂载；矮屏视口下直输弹层自动滚动面板内容并保持操作按钮可见）。 | `string \| HTMLElement \| false` | - |
| `popupProps` | 直输模式下下拉弹层的定位与外观配置。 | `DateRangePopupOptions` | - |
| `dateRangePickerProps` | 透传给内嵌 `DateRangePicker` 的外观、滚轮、快捷项或视口配置。 | `DateRangePickerOptions` | - |
| `datePickerProps` | 内嵌日历视图外观附加配置。 | `DateRangeCalendarOptions` | - |
| `beforeCommit` | 显式确认保存前的守卫，接收 `{ value, previousValue }`、`done` 与含取消 `signal` 的上下文。 | `CommitGuard<DateSelection>` | - |
| `clearable` | 是否显示清空入口。 | `boolean` | `true` |
| `emptyValue` | 清空时写入的值；直输清空时若空值工厂同步替换受控值、锁定端点或卸载字段，本次清空取消。 | `DateEmptyValue` | - |
| `emptyValues` | 视为为空值的集合。 | `readonly unknown[]` | - |
| `disabled` | 禁用整个范围字段，或通过二元布尔数组分别禁用开始/结束端点。 | `boolean \| boolean[]` | - |
| `readOnly` | 是否设为只读。 | `boolean` | - |
| `readPretty` | 是否渲染格式化的纯阅读展示内容。 | `boolean` | - |
| `emptyText` | 阅读态下值为空时的占位文本。 | `string` | - |
| `placeholder` | 统一占位提示或 `[开始占位, 结束占位]` 数组。 | `string \| readonly string[]` | - |
| `separator` | 起止日期之间的文本分隔符。 | `string` | `" ~ "` |
| `size` | 字段与延迟编辑入口尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | 直输字段外观变体。 | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | 直输字段浮动提示开关。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 显示加载反馈（编辑入口仍可打开）。 | `boolean` | `false` |
| `loadingMode` | 加载指示器模式。 | `"default" \| "line"` | `"default"` |

### DateRange Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderSeparator` | `() => ReactNode` | 自定义起止端点之间的分隔节点，优先级高于 `separator`。 |
| `renderSelected` | `() => ReactNode` | 自定义字段内已选范围的展示内容。 |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | 自定义尾部日历/展开图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空图标按钮，需透传 `scope.buttonProps`。 |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态渲染。 |
| `prefix` | `ReactNode` | 直输字段前置装饰节点。 |
| `suffix` | `ReactNode` | 直输字段后置装饰节点。 |

### DateRange Events

取消弹层编辑或禁用原生 `fieldset` 后，随后到达的旧日期选择、快捷项、日历翻页、端点切换及日期/时间视图切换事件都会被丢弃；提交手输值时若在 `onSelect` 内同步替换受控值或卸载字段，旧草稿不会继续提交。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 已提交范围模型值更新时触发。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 已提交范围值变化时触发。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 草稿端点选择变化时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 编辑层展开或关闭请求时触发。 |
| `onClear` | `() => void` | 清空范围字段时触发。 |

### DateRange Methods

通过 `ref` 获取 `DateRangeInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦范围字段端点（`0` 对应开始端，`1` 对应结束端）。 |
| `blur` | `() => void` | 使当前焦点端点失焦。 |

### DateRangePicker Props

按 `part` 分组时，连续选择周或季度会依次填入同一份草稿的起止值（即使两次点击被 React 批处理合并到同一次更新）。半小时快选按当前活动端点精确到毫秒校验每个候选时刻。月历、滚动月份和周栏支持方向键跳过禁用日期移动焦点，`Home` 与 `End` 在当前行内移动焦点而不改选日期。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控日期范围元组。 | `DateSelection` | - |
| `defaultValue` | 非受控初始日期范围元组。 | `DateSelection` | - |
| `rangeGrouping` | 范围选择分组方式。 | `"part" \| "endpoint"` | `"part"` |
| `exchangeTime` | 起止翻转时是否同步交换时间。 | `boolean` | - |
| `disableConfirm` | 有效范围完成时是否立即提交；设为 `false` 需显式确认（若选择回调同步替换受控值或切为显式确认，原提议不会立即提交）。 | `boolean` | `true` |
| `type` | 选择粒度。 | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` |
| `showTime` | 是否同时选择具体时刻。 | `boolean` | `false` |
| `format` | 显示格式化规则。 | `string \| ((date: Date) => string)` | - |
| `valueFormat` | 模型序列化格式字符串。 | `string` | - |
| `timeZone` | IANA 时区标识。 | `string` | - |
| `interactiveMode` | 独立范围面板交互模式：连续滚动月历（`"scroll"`）、按月翻页（`"page"`）、单周行（`"line"`）或滚轮列（`"picker"`）。 | `DateInteractiveMode` | `"scroll"` |
| `useVirtualScroll` | `"scroll"` 模式下是否开启虚拟化。 | `boolean` | `true` |
| `dateFields` | 滚轮可见日期列。 | `readonly DatePickerField[]` | - |
| `timeFields` | 滚轮可见时间列。 | `readonly TimePickerField[]` | - |
| `pickerProps` | 底层滚轮 `Picker` 配置。 | `Partial<PickerProps>` | - |
| `min` | 最早可选边界（精确到毫秒）。 | `string \| number \| Date` | - |
| `max` | 最晚可选边界（精确到毫秒）。 | `string \| number \| Date` | - |
| `disabledDate` | 禁用日期判断回调。 | `(date: Date, endpoint?: 0 \| 1) => boolean` | - |
| `disabledTime` | 禁用时刻判断回调。 | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - |
| `pickerValue` | 受控控制日历视口页面。 | `DateSelection` | - |
| `defaultPickerValue` | 非受控初始日历视口页面。 | `DateSelection` | - |
| `shortcuts` | 快捷范围项；函数型快捷值在每次点击时重新计算，无效结果保留当前预览与草稿，有效选择在需确认模式下等待确认。内置「今天」和「本周」从所配时区零点起算，「本周」遵循 `dayStartOfWeek`。 | `readonly DateShortcut[]` | `[]` |
| `previewShortcut` | 是否支持快捷项范围预览。 | `boolean` | `true` |
| `dayStartOfWeek` | 一周首日配置。 | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | 是否标记今天。 | `boolean` | `true` |
| `disabled` | 禁用面板或指定端点。 | `boolean \| boolean[]` | - |
| `readonly` | 是否设为只读。 | `boolean` | `false` |

### DateRangePicker Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | 自定义底部附加内容。 |
| `renderActions` | `(scope: DateActionScope) => ReactNode` | 自定义底部操作按钮区。 |

### DateRangePicker Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 已提交范围模型更新时触发。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 已提交范围值变化时触发。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 范围草稿选择变动时触发。 |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 有效范围确认提交时触发。 |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | 日历视口翻页时首先触发，报告拟展示视口日期。 |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 日历视口切换时触发，提供日期对象与显示文本。 |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | 成功激活某个有效快捷项时触发。 |

### DateRangePicker Methods

`ref` 转发至 `DateRangePicker` 根部原生 `HTMLDivElement`。

## Types

```ts
import {
  DateRangePicker,
  DateRange,
  type DateDisabledTime,
  type DateInteractiveMode,
  type DatePickerField,
  type DateRangeCalendarOptions,
  type DateRangeEditMode,
  type DateRangeEmits,
  type DateRangeInstance,
  type DateRangePickerEmits,
  type DateRangePickerInstance,
  type DateRangePickerOptions,
  type DateRangePickerProps,
  type DateRangePickerType,
  type DateRangePopupOptions,
  type DateRangeProps,
  type DateRangeType,
  type DateRules,
  type DateSide,
  type DateSuffixIconScope,
  type DateValue,
  type DateValueOptions,
  type DateWheelOptions,
} from '@maple-design/ui-react'
```

```ts
export type DateRangeType = NonNullable<DateRangeProps["type"]>
export type DateRangePickerType = NonNullable<DateRangePickerProps["type"]>
export type DateInteractiveMode = "scroll" | "page" | "line" | "picker"
export type DateRangeEditMode = NonNullable<DateRangeProps["editMode"]>
export type DateRangePickerInstance = HTMLDivElement
```

## CSS Variables

本页列出范围字段和范围面板的专用变量。日历行高、选中颜色和今天标记等共用样式见 [Date 的 CSS 变量](/zh-CN/components/date/#css-variables)。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-date-range-picker-background-color` | `var(--mp-sys-color-surface-overlay)` | `background`, `background-color`, `background-image` |
| `--mp-date-range-picker-border-radius` | `var(--mp-date-picker-border-radius, 4px)` | `border-radius` |
| `--mp-date-range-picker-column-label-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-date-range-picker-column-label-font-size` | `var(--mp-internal-temporal-panel-column-label-font-size)` | `font-size` |
| `--mp-date-range-picker-column-label-height` | `var(--mp-internal-temporal-panel-column-label-height)` | `height` |
| `--mp-date-range-picker-quick-time-width` | `calc(var(--mp-internal-temporal-panel-quick-time-width) - 20px)` | `flex`, `width` |
| `--mp-date-range-picker-summary-background-color-active` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-date-range-picker-summary-background-color` | `var(--mp-internal-temporal-panel-summary-background-color)` | `background` |
| `--mp-date-range-picker-summary-touch-height` | `var(--mp-internal-temporal-panel-touch-height)` | `min-height` |
| `--mp-date-range-picker-value-color-active` | `var(--mp-sys-color-content-brand)` | `background`, `color` |
| `--mp-date-range-picker-value-date-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-date-range-picker-values-font-weight` | `500` | `font-weight` |
| `--mp-date-range-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-date-range-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-date-range-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-date-range-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-date-range-picker-background-color: var(--mp-sys-color-surface-overlay);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
