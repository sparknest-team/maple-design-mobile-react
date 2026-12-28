## API

Import `Date`, `DatePicker`, and their types (`DateProps`, `DatePickerProps`, `DateInstance`) from `@maple-design/ui-react/date`. Import `@maple-design/ui-react/date/style` for component styles.

Supplying the `value` prop on the field opts into controlled mode even when its value is `undefined`; omit `value` and pass `defaultValue` for uncontrolled usage. When `showTime` is enabled, changing only the date in the calendar or wheel preserves the existing hours, minutes, seconds, and milliseconds.

### Date Props

In direct mode, disabling an ancestor native `fieldset` closes the calendar popup and discards active calendar or typed drafts; controls inside the first `legend` follow the native HTML exception. Use `Date.setPropsDefaults()` to configure global defaults for `Date` and its hosted calendar (such as `defaultPickerValue` and `showNowButton`), with direct component props taking precedence.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled date value (`Date`, timestamp, formatted string, or array). | `DateSelection` | - |
| `defaultValue` | Initial uncontrolled date value. | `DateSelection` | - |
| `type` | Calendar selection granularity. | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` |
| `showTime` | Enables time-of-day selection alongside the date. | `boolean` | `false` |
| `range` | Enables range selection on `Date`. | `boolean` | `false` |
| `multiple` | Enables multiple date selection. | `boolean` | `false` |
| `format` | Display and typed-input format pattern or formatter. | `string \| ((date: Date) => string)` | - |
| `valueFormat` | Serialization pattern for emitted model values. | `string` | - |
| `timeZone` | IANA time zone identifier. `Date` objects and timestamps represent exact instants, whereas strings represent wall time in the chosen zone; nonexistent DST-gap times are rejected and ambiguous repeated times resolve to the earlier occurrence. | `string` | - |
| `min` | Minimum selectable date/time bound. | `string \| number \| Date` | - |
| `max` | Maximum selectable date/time bound. | `string \| number \| Date` | - |
| `disabledDate` | Predicate disabling individual calendar dates; receives the active endpoint. | `(date: Date, endpoint?: 0 \| 1) => boolean` | - |
| `disabledTime` | Callback disabling specific hours, minutes, or seconds. | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - |
| `editMode` | Editing mode (`"direct"` inline field + anchored popup or `"popup"` mobile modal editor). | `"direct" \| "popup"` | `"popup"` |
| `interactiveMode` | Panel interaction mode (`"scroll"` scrolling months, `"page"` paged months, `"line"` single week, or `"picker"` wheels), also available with `showTime`. | `DateInteractiveMode` | `"scroll"` |
| `useVirtualScroll` | Enables virtualized month scrolling when `interactiveMode="scroll"`. | `boolean` | `true` |
| `open` | Controlled visibility of the hosted editor/popup. | `boolean` | - |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Opens the picker from the whole field or only the trailing icon. | `"field" \| "icon"` | `"field"` |
| `inputEditable` | Allows direct text typing when `editMode="direct"`. | `boolean` | `true` |
| `popupContainer` | Portal mount container; takes precedence over `popupProps` (including `false` for inline mounting). On short viewports, direct popups scroll the panel body while keeping footer actions visible. | `string \| HTMLElement \| false` | - |
| `popupProps` | Appearance and positioning options for the direct popup (configure `open` and callbacks on `Date` itself). | `DatePopupOptions` | - |
| `datePickerProps` | Appearance, wheel, shortcut, and viewport options forwarded to the hosted panel. | `DatePickerOptions` | - |
| `beforeCommit` | Guard for explicit editor saves receiving `{ value, previousValue }`, `done`, and `{ signal, event }`. | `CommitGuard<DateSelection>` | - |
| `clearable` | Enables the clear button. | `boolean` | `true` |
| `emptyValue` | Value written when clearing; in direct mode, clearing is cancelled if an empty-value factory synchronously replaces the controlled value, locks an endpoint, or unmounts the field. | `DateEmptyValue` | - |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | - |
| `disabled` | Disables edits on the field or per endpoint. | `boolean \| boolean[]` | - |
| `readOnly` | Makes the field read-only. | `boolean` | - |
| `readPretty` | Switches to formatted read-pretty presentation. | `boolean` | - |
| `emptyText` | Fallback text displayed in `readPretty` mode when empty. | `string` | - |
| `placeholder` | Placeholder text. | `string` | - |
| `separator` | Separator between multiple or range text segments. | `string` | `", "` |
| `size` | Size applied to both the direct field and deferred popup trigger. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | Visual variant for the direct field. | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | Enables floating hint presentation on the direct field. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Displays loading feedback while keeping the editor trigger interactive. | `boolean` | `false` |
| `loadingMode` | Loading indicator style. | `"default" \| "line"` | `"default"` |

### Date Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderSelected` | `() => ReactNode` | Custom renderer for the selected value summary inside the field. |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | Custom trailing trigger icon renderer. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | Custom renderer for `readPretty` presentation. |
| `prefix` | `ReactNode` | Leading adornment on the direct field. |
| `suffix` | `ReactNode` | Trailing adornment on the direct field. |

### Date Events

Cancelling the popup editor discards trailing queued date-selection, shortcut, and calendar-navigation events. When committing typed input, synchronously replacing the controlled value or unmounting the field inside `onSelect` cancels that pending commit.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Fired when the committed model value updates. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when the committed value changes, along with parsed `Date` objects and formatted strings. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when a draft selection or typed candidate is chosen. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the editor requests to open or close. |
| `onClear` | `() => void` | Fired when the field is cleared. |

### Date Methods

Access `DateInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the field or range endpoint (`0` for start, `1` for end). |
| `blur` | `() => void` | Removes focus from the field. |

### DatePicker Props

Month pages, scrolling months, and the week line support arrow-key focus navigation that skips disabled dates, plus `Home` and `End` within the current row (moving focus alone does not alter selection). Configure standalone defaults via `DatePicker.setPropsDefaults()`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selection value. | `DateSelection` | - |
| `defaultValue` | Initial uncontrolled selection value. | `DateSelection` | - |
| `disableConfirm` | Commits valid selections immediately when `true`; pass `false` for explicit confirmation (if `onSelect` synchronously replaces the controlled value or switches to explicit confirmation, the original proposal does not auto-commit). | `boolean` | `true` |
| `type` | Selection granularity. | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` |
| `showTime` | Enables time selection. | `boolean` | `false` |
| `format` | Display format string or formatter. | `string \| ((date: Date) => string)` | - |
| `valueFormat` | Output serialization format string. | `string` | - |
| `timeZone` | IANA time zone identifier. | `string` | - |
| `interactiveMode` | Panel interaction mode (`"scroll"` scrolling months, `"page"` paged months, `"line"` single week, or `"picker"` wheels). | `DateInteractiveMode` | `"scroll"` |
| `useVirtualScroll` | Virtualizes scrolling months when `interactiveMode="scroll"`. | `boolean` | `true` |
| `dateFields` | Visible date wheel columns. | `readonly DatePickerField[]` | - |
| `timeFields` | Visible time wheel columns. | `readonly TimePickerField[]` | - |
| `pickerProps` | Sizing and column options forwarded to the underlying wheel `Picker`. | `Partial<PickerProps>` | - |
| `min` | Minimum selectable date/time. | `string \| number \| Date` | - |
| `max` | Maximum selectable date/time. | `string \| number \| Date` | - |
| `disabledDate` | Predicate disabling calendar dates. | `(date: Date, endpoint?: 0 \| 1) => boolean` | - |
| `disabledTime` | Callback disabling specific time values. | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - |
| `pickerValue` | Controlled visible calendar viewport page. | `DateSelection` | - |
| `defaultPickerValue` | Initial uncontrolled calendar viewport page (repeated arrow clicks advance from the latest uncontrolled viewport). | `DateSelection` | - |
| `shortcuts` | Quick-select date shortcuts. | `readonly DateShortcut[]` | `[]` |
| `shortcutsPosition` | Placement of the shortcut bar. | `DateShortcutsPosition` | `"bottom"` |
| `previewShortcut` | Previews shortcut dates on hover/focus. | `boolean` | `true` |
| `dayStartOfWeek` | First weekday (`0` for Sunday through `6` for Saturday). | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | Highlights the current date ("today") marker. | `boolean` | `true` |
| `showNowButton` | Renders the quick "Now / Today" action button. | `boolean` | `true` |
| `disabled` | Disables panel interaction. | `boolean \| boolean[]` | - |
| `readonly` | Makes the panel read-only. | `boolean` | `false` |
| `elevation` | Shadow elevation level. | `boolean \| number` | `false` |

### DatePicker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered above the footer actions. |
| `renderActions` | `(scope: DateActionScope) => ReactNode` | Custom footer action bar renderer. |
| `renderDate` | `(cell: CalendarCell) => ReactNode` | Custom day cell renderer. |
| `renderMonth` | `(cell: CalendarCell) => ReactNode` | Custom month cell renderer. |
| `renderYear` | `(cell: CalendarCell) => ReactNode` | Custom year cell renderer. |

### DatePicker Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Fired when the committed value updates. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when the committed value changes. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on draft selection; unmounting the picker synchronously inside `onSelect` cancels the uncommitted selection. |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when a valid selection is confirmed. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Fired first during viewport navigation with the proposed viewport date. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on viewport navigation with parsed dates and display text. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fired when a valid shortcut is selected. |

### DatePicker Methods

`ref` forwards to the root native `HTMLDivElement` of `DatePicker`.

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

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-date-calendar-disabled-opacity` | `0.4` | `opacity` |
| `--mp-date-calendar-line-height` | `60px` | `grid-auto-rows` |
| `--mp-date-calendar-month-height` | `320px` | `height` |
| `--mp-date-calendar-row-height` | `38px` | `grid-auto-rows`, `line-height` |
| `--mp-date-calendar-scroll-height` | `320px` | `height` |
| `--mp-date-calendar-background-color-selected` | `var(--mp-sys-color-action-primary)` | `background` |
| `--mp-date-calendar-color-selected` | `var(--mp-button-solid-text-color)` | `color` |
| `--mp-date-calendar-today-color` | `var(--mp-sys-color-content-brand)` | `background` |
| `--mp-date-input-trigger-outline-color` | `var(--mp-sys-color-action-primary)` | Component styling |
| `--mp-date-input-trigger-outline-offset` | `var(--mp-sys-space-1)` | Component styling |
| `--mp-date-input-trigger-outline-width` | `var(--mp-sys-space-1)` | Component styling |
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

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-date-calendar-background-color-selected: var(--mp-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
