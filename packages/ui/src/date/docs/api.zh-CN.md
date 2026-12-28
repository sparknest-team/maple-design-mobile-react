## API

从 `@maple-design/ui-react/date` 导入 `Date`、`DatePicker` 及其属性类型（`DateProps`、`DatePickerProps`、`DateInstance`），从 `@maple-design/ui-react/date/style` 导入组件样式。

字段只要显式传入 `value` 属性即进入受控模式（即使值为 `undefined`）；非受控用法需省略 `value` 并设置 `defaultValue`。启用 `showTime` 后，在日历或滚轮中仅更改日期时仍保留原有的时、分、秒与毫秒。

### Date Props

直输模式下，外层原生 `fieldset` 禁用时会关闭日历弹层并丢弃日历或文本草稿；首个 `legend` 内的控件遵循浏览器原生例外。可通过静态方法 `Date.setPropsDefaults()` 配置 `Date` 字段及其内嵌日历的全局默认属性（如 `defaultPickerValue`、`showNowButton`），组件上直接传入的属性优先级更高。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控日期值（支持 `Date`、时间戳、日期字符串或数组）。 | `DateSelection` | - |
| `defaultValue` | 非受控初始日期值。 | `DateSelection` | - |
| `type` | 日期选择粒度。 | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` |
| `showTime` | 是否同时选择具体时刻。 | `boolean` | `false` |
| `range` | 是否启用范围选择。 | `boolean` | `false` |
| `multiple` | 是否启用多日期选择。 | `boolean` | `false` |
| `format` | 显示与手输解析使用的日期格式。 | `string \| ((date: Date) => string)` | - |
| `valueFormat` | 输出模型值的序列化格式字符串。 | `string` | - |
| `timeZone` | IANA 时区标识：`Date` 对象与时间戳代表确定时刻，字符串按指定时区当地时间解释；夏令时跳过的不存在时间会被拒绝，重复出现的时间字符串取第一次出现时刻。 | `string` | - |
| `min` | 允许选择的最早日期/时刻下界。 | `string \| number \| Date` | - |
| `max` | 允许选择的最晚日期/时刻上界。 | `string \| number \| Date` | - |
| `disabledDate` | 禁用特定日期的判断回调，接收当前端点。 | `(date: Date, endpoint?: 0 \| 1) => boolean` | - |
| `disabledTime` | 禁用特定时分秒的判断回调。 | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - |
| `editMode` | 编辑模式：`"direct"` 原地输入加下拉面板，`"popup"` 移动端弹出编辑层。 | `"direct" \| "popup"` | `"popup"` |
| `interactiveMode` | 面板交互模式：连续滚动月历（`"scroll"`）、按月翻页（`"page"`）、单周行（`"line"`）或滚轮列（`"picker"`），开启 `showTime` 时同样支持切换。 | `DateInteractiveMode` | `"scroll"` |
| `useVirtualScroll` | `"scroll"` 模式下是否启用月份列表虚拟滚动。 | `boolean` | `true` |
| `open` | 受控控制编辑面板或弹层的打开状态。 | `boolean` | - |
| `defaultOpen` | 非受控初始打开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 点击字段整体或仅点击右侧图标时打开面板。 | `"field" \| "icon"` | `"field"` |
| `inputEditable` | 直输模式下是否允许键盘手动输入日期文本。 | `boolean` | `true` |
| `popupContainer` | 弹层挂载容器；顶层配置优先于 `popupProps`，传 `false` 在原位挂载。矮屏视口下直输弹层会自动滚动面板主体并保持底部操作按钮可见。 | `string \| HTMLElement \| false` | - |
| `popupProps` | 直输模式下下拉弹层的定位与外观配置（打开状态与回调请直接设置在字段上）。 | `DatePopupOptions` | - |
| `datePickerProps` | 透传给内嵌日历/滚轮面板的外观、滚轮列、快捷项或视口配置。 | `DatePickerOptions` | - |
| `beforeCommit` | 显式确认保存前的守卫，接收 `{ value, previousValue }`、`done` 完成回调及含 `signal` 的上下文。 | `CommitGuard<DateSelection>` | - |
| `clearable` | 是否显示清空控件。 | `boolean` | `true` |
| `emptyValue` | 清空操作写入的值；直输字段清空时，若空值工厂函数同步替换受控值、锁定端点或卸载字段，本次清空会取消。 | `DateEmptyValue` | - |
| `emptyValues` | 判定为空值的列表。 | `readonly unknown[]` | - |
| `disabled` | 是否禁用字段或指定端点。 | `boolean \| boolean[]` | - |
| `readOnly` | 是否设为只读。 | `boolean` | - |
| `readPretty` | 是否切换为格式化的纯阅读展示态。 | `boolean` | - |
| `emptyText` | 阅读态下值为空时的占位文案。 | `string` | - |
| `placeholder` | 输入占位提示文本。 | `string` | - |
| `separator` | 多选或范围文本展示时的分隔符。 | `string` | `", "` |
| `size` | 字段与延迟编辑触发器尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | 直输字段外观变体。 | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | 直输字段是否启用浮动提示标签。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | 显示加载反馈（编辑入口仍可正常打开）。 | `boolean` | `false` |
| `loadingMode` | 加载反馈样式。 | `"default" \| "line"` | `"default"` |

### Date Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderSelected` | `() => ReactNode` | 自定义字段内已选日期展示内容。 |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | 自定义字段尾部日历/展开图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空图标控件，需透传 `scope.buttonProps`。 |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |
| `prefix` | `ReactNode` | 直输字段前置装饰内容。 |
| `suffix` | `ReactNode` | 直输字段后置装饰内容。 |

### Date Events

取消弹层编辑后，随后到达的旧日期选择、快捷项和日历翻页事件会被丢弃。提交手输文本时，若在 `onSelect` 中同步替换受控值或卸载字段，旧草稿不会继续提交。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 已提交模型值变化时触发。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 已提交值发生变更时触发，同时提供解析后的 `Date` 对象与格式化字符串。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 面板内选择草稿变化或手输候选生效时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 编辑层请求展开或关闭时触发。 |
| `onClear` | `() => void` | 执行清空操作时触发。 |

### Date Methods

通过 `ref` 获取 `DateInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦字段输入或触发器；范围模式下 `0` 对应开始端，`1` 对应结束端。 |
| `blur` | `() => void` | 使当前字段失焦。 |

### DatePicker Props

月历翻页、滚动月份与单周栏均支持键盘方向键跳过禁用日期移动焦点，`Home` 与 `End` 在当前行内移动焦点（仅移动焦点不会直接改选日期）。独立日历的全局默认属性可通过 `DatePicker.setPropsDefaults()` 设置。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控日期值。 | `DateSelection` | - |
| `defaultValue` | 非受控初始日期值。 | `DateSelection` | - |
| `disableConfirm` | 为 `true` 时有效选择立即提交；设为 `false` 时显示确认按钮执行显式确认（若选择回调同步替换了受控值或动态切为显式确认，当次原提议不会立即提交）。 | `boolean` | `true` |
| `type` | 日历选择粒度。 | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` |
| `showTime` | 是否同时选择时刻。 | `boolean` | `false` |
| `format` | 显示格式化规则。 | `string \| ((date: Date) => string)` | - |
| `valueFormat` | 模型序列化格式字符串。 | `string` | - |
| `timeZone` | IANA 时区标识。 | `string` | - |
| `interactiveMode` | 面板交互模式：连续滚动月历（`"scroll"`）、按月翻页（`"page"`）、单周行（`"line"`）或滚轮列（`"picker"`）。 | `DateInteractiveMode` | `"scroll"` |
| `useVirtualScroll` | `"scroll"` 模式下是否启用虚拟滚动。 | `boolean` | `true` |
| `dateFields` | 滚轮视图可见的日期列集合。 | `readonly DatePickerField[]` | - |
| `timeFields` | 滚轮视图可见的时间列集合。 | `readonly TimePickerField[]` | - |
| `pickerProps` | 透传给底层滚轮 `Picker` 的尺寸与列配置。 | `Partial<PickerProps>` | - |
| `min` | 最早可选日期/时刻。 | `string \| number \| Date` | - |
| `max` | 最晚可选日期/时刻。 | `string \| number \| Date` | - |
| `disabledDate` | 禁用特定日期回调。 | `(date: Date, endpoint?: 0 \| 1) => boolean` | - |
| `disabledTime` | 禁用特定时刻回调。 | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - |
| `pickerValue` | 受控控制日历当前展示的视口月份/年份页。 | `DateSelection` | - |
| `defaultPickerValue` | 非受控日历初始视口日期（非受控模式下连续点击翻页箭头从最新视口继续前进）。 | `DateSelection` | - |
| `shortcuts` | 快捷日期选项列表。 | `readonly DateShortcut[]` | `[]` |
| `shortcutsPosition` | 快捷选项栏停靠位置。 | `DateShortcutsPosition` | `"bottom"` |
| `previewShortcut` | 悬停或聚焦快捷项时是否预览目标日期。 | `boolean` | `true` |
| `dayStartOfWeek` | 每周起始星期（`0` 为周日，`1` 为周一）。 | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | 是否高亮标记“今天”等当前时间节点。 | `boolean` | `true` |
| `showNowButton` | 是否显示“此刻 / 今天”快捷跳转按钮。 | `boolean` | `true` |
| `disabled` | 是否禁用面板交互。 | `boolean \| boolean[]` | - |
| `readonly` | 是否将面板设为只读。 | `boolean` | `false` |
| `elevation` | 面板阴影层级。 | `boolean \| number` | `false` |

### DatePicker Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | 自定义面板底部附加说明区内容。 |
| `renderActions` | `(scope: DateActionScope) => ReactNode` | 自定义面板底部操作按钮区域。 |
| `renderDate` | `(cell: CalendarCell) => ReactNode` | 自定义日视图单元格内容。 |
| `renderMonth` | `(cell: CalendarCell) => ReactNode` | 自定义月视图单元格内容。 |
| `renderYear` | `(cell: CalendarCell) => ReactNode` | 自定义年视图单元格内容。 |

### DatePicker Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | 模型值提交更新时触发。 |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 已提交值发生改变时触发。 |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 选择草稿变动时触发；若在回调内同步卸载选择器，尚未提交的选择会自动取消。 |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 有效确认提交完成时触发。 |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | 日历视口导航翻页时首先触发，传入拟展示的新视口值。 |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | 日历视口切换时触发，提供视口日期对象与格式化文本。 |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | 成功激活某个有效快捷项时触发。 |

### DatePicker Methods

`ref` 转发至 `DatePicker` 根部原生 `HTMLDivElement`。

## Types

```ts
import {
  DatePicker,
  Date,
  type DateInteractiveMode,
  type DateChangeArgs,
  type DateDisabledTime,
  type DateEmits,
  type DateEventPayload,
  type DateInstance,
  type DatePickerEmits,
  type DatePickerField,
  type DatePickerInstance,
  type DatePickerOptions,
  type DatePickerProps,
  type DatePickerType,
  type DatePopupOptions,
  type DateProps,
  type DateRules,
  type DateShortcut,
  type DateShortcutsPosition,
  type DateSide,
  type DateSuffixIconScope,
  type DateType,
  type DateValue,
  type DateValueOptions,
  type DateWeekStart,
  type DateWheelOptions,
} from '@maple-design/ui-react'
```

```ts
export type DateEventPayload = ReturnType<typeof dateEventPayload>
export type DateType = NonNullable<DateProps["type"]>
export type DatePickerType = NonNullable<DatePickerProps["type"]>
export type DatePickerInstance = HTMLDivElement
export type DateWheelOptions = NonNullable<DatePickerProps["pickerProps"]>
export type DatePickerField = NonNullable<DatePickerProps["dateFields"]>[number]
export type DateInteractiveMode = "scroll" | "page" | "line" | "picker"
export type DateWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6
export type DateShortcutsPosition = "left" | "bottom" | "right"
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-date-calendar-disabled-opacity` | `0.4` | `opacity` |
| `--mp-date-calendar-line-height` | `60px` | `grid-auto-rows` |
| `--mp-date-calendar-month-height` | `320px` | `height` |
| `--mp-date-calendar-row-height` | `38px` | `grid-auto-rows`, `line-height` |
| `--mp-date-calendar-scroll-height` | `320px` | `height` |
| `--mp-date-calendar-background-color-selected` | `var(--mp-sys-color-action-primary)` | `background` |
| `--mp-date-calendar-color-selected` | `var(--mp-button-solid-text-color)` | `color` |
| `--mp-date-calendar-today-color` | `var(--mp-sys-color-content-brand)` | `background` |
| `--mp-date-input-trigger-outline-color` | `var(--mp-sys-color-action-primary)` | 组件样式 |
| `--mp-date-input-trigger-outline-offset` | `var(--mp-sys-space-1)` | 组件样式 |
| `--mp-date-input-trigger-outline-width` | `var(--mp-sys-space-1)` | 组件样式 |
| `--mp-date-input-trigger-padding` | `0` | `padding` |
| `--mp-date-picker-actions-padding` | `0 8px 12px 8px` | `padding` |
| `--mp-date-picker-body-background-color` | `#fff` | `background`, `background-color` |
| `--mp-date-picker-body-height` | `280px` | `height`, `min-height` |
| `--mp-date-picker-body-padding` | `0` | `padding` |
| `--mp-date-picker-border-radius` | `4px` | `border-radius` |
| `--mp-date-picker-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-date-picker-header-arrow-filter` | `opacity(0.54)` | `filter` |
| `--mp-date-picker-header-color` | `#555` | `color` |
| `--mp-date-picker-header-padding` | `4px 16px` | `padding` |
| `--mp-date-picker-main-color` | `rgba(0, 0, 0, 0.87)` | `color` |
| `--mp-date-picker-min-width` | `290px` | `min-width` |
| `--mp-date-picker-panel-background-color` | `var(--mp-sys-color-surface-overlay)` | `background`, `box-shadow` |
| `--mp-date-picker-panel-border` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-date-picker-panel-date-width` | `265px` | `flex`, `min-width`, `width` |
| `--mp-date-picker-panel-preferred-width` | `var(--mp-date-picker-popover-width)` | `width` |
| `--mp-date-picker-panel-border-radius` | `8px` | `border-radius` |
| `--mp-date-picker-popover-gap` | `32px` | `max-height`, `max-width` |
| `--mp-date-picker-popover-max-height` | `calc(100dvh - var(--mp-date-picker-popover-gap))` | `max-height` |
| `--mp-date-picker-popover-width` | `calc(var(--mp-date-picker-panel-date-width) + 2px)` | `width` |
| `--mp-date-picker-range-background-color` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-date-picker-range-background-color-disabled` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-date-picker-range-preview-background-color` | `var(--mp-sys-color-fill-subtle)` | `background` |
| `--mp-date-picker-range-preview-outline` | `1px dashed var(--mp-sys-color-action-primary)` | `outline` |
| `--mp-date-picker-title-background-color` | `var(--mp-date-picker-body-background-color)` | `background` |
| `--mp-date-picker-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-date-picker-title-date-font-size` | `34px` | `font-size` |
| `--mp-date-picker-title-date-font-weight` | `500` | `font-weight` |
| `--mp-date-picker-title-date-height` | `48px` | `min-height` |
| `--mp-date-picker-title-date-justify-content` | `normal` | `justify-content` |
| `--mp-date-picker-title-date-range-font-size` | `20px` | `font-size` |
| `--mp-date-picker-title-height` | `105px` | `min-height` |
| `--mp-date-picker-title-hint-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-date-picker-title-hint-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-date-picker-title-padding` | `16px` | `padding` |
| `--mp-date-picker-title-year-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-date-picker-title-year-font-weight` | `500` | `font-weight` |
| `--mp-date-picker-title-year-margin-bottom` | `8px` | `margin-bottom` |
| `--mp-date-picker-title-year-min-height` | `21px` | `min-height` |
| `--mp-date-picker-wheel-font-size` | `5cqi` | `font-size` |
| `--mp-date-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-date-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-date-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-date-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |
| `--mp-day-picker-content-item-button-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-day-picker-content-item-button-height` | `32px` | `height`, `inset-inline-end`, `inset-inline-start`, `top`, `width` |
| `--mp-day-picker-content-item-button-width` | `32px` | `width` |
| `--mp-day-picker-content-item-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-day-picker-content-item-min-height` | `21px` | `min-height` |
| `--mp-day-picker-content-item-padding` | `2px 0` | `padding` |
| `--mp-day-picker-content-item-width` | `14.28%` | `width` |
| `--mp-day-picker-head-item-color` | `rgba(0, 0, 0, 0.38)` | `color` |
| `--mp-day-picker-head-item-font-weight` | `600` | `font-weight` |
| `--mp-day-picker-head-item-padding` | `8px 0` | `padding` |
| `--mp-month-picker-item-button-max-width` | `140px` | `max-width` |
| `--mp-month-picker-item-height` | `56px` | `height` |
| `--mp-month-picker-item-width` | `33%` | `width` |
| `--mp-month-picker-padding` | `0 12px` | `padding` |
| `--mp-year-picker-item-button-max-width` | `140px` | `max-width` |
| `--mp-year-picker-item-height` | `56px` | `height` |
| `--mp-year-picker-item-width` | `33%` | `width` |
| `--mp-year-picker-padding` | `0 12px` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-date-calendar-background-color-selected: var(--mp-sys-color-action-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
